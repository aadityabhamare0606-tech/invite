"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Mobile-only live preview.
 *
 * Opens the demo inside a phone screen, on top of the page, with the page
 * blurred behind it — no new tab. The demo runs in an iframe that is exactly
 * 390 px wide, so it always renders its mobile layout.
 *
 *  - Wide screens (desktop / tablet): the demo sits inside a phone frame that
 *    scales to fit the window.
 *  - Real phones (narrow screens): the demo fills the screen edge to edge —
 *    a phone frame inside a phone would only waste space.
 *
 * Rendered through a portal into <body>, because the cards sit inside
 * transformed "reveal" wrappers that would otherwise trap a fixed overlay.
 */

const PHONE_W = 390;
const PHONE_H = 844;
const BEZEL = 10;
const FRAME_W = PHONE_W + BEZEL * 2;
const FRAME_H = PHONE_H + BEZEL * 2;

interface Props {
  src: string;
  title: string;
  onClose: () => void;
}

export default function MobileDemoViewer({ src, title, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  /* Lock page scroll while open. */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  /* Keyboard: Escape closes; focus returns to the button that opened it. */
  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      restoreRef.current?.focus?.();
    };
  }, [onClose]);

  /* Fit the phone to the window; go edge-to-edge on real phones. */
  const measure = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const small = w < 520;
    setFullscreen(small);
    if (!small) {
      const s = Math.min((h - 88) / FRAME_H, (w - 130) / FRAME_W, 1);
      setScale(Math.max(0.35, Number(s.toFixed(3))));
    }
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  if (!mounted) return null;

  const iframe = (
    <iframe
      src={src}
      title={`${title} — live mobile preview`}
      onLoad={() => setLoaded(true)}
      allow="autoplay; fullscreen"
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      style={{
        width: fullscreen ? "100%" : PHONE_W,
        height: fullscreen ? "100%" : PHONE_H,
        border: 0,
        display: "block",
        background: "#fff",
        opacity: loaded ? 1 : 0,
        transition: "opacity .35s ease",
      }}
    />
  );

  const spinner = !loaded && (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        placeItems: "center",
        background: "#fff7fa",
      }}
    >
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "3px solid #f3c6d8",
          borderTopColor: "#c2185b",
          animation: "mdv-spin .8s linear infinite",
        }}
      />
    </div>
  );

  const closeBtn = (
    <button
      ref={closeRef}
      type="button"
      onClick={onClose}
      aria-label="Close preview"
      style={{
        position: "absolute",
        top: fullscreen ? "max(12px, env(safe-area-inset-top))" : 14,
        right: fullscreen ? 12 : 14,
        zIndex: 5,
        width: 40,
        height: 40,
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,.35)",
        background: "rgba(20,10,16,.62)",
        color: "#fff",
        display: "grid",
        placeItems: "center",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        cursor: "pointer",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 3l10 10M13 3L3 13" />
      </svg>
    </button>
  );

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — live mobile preview`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "grid",
        placeItems: "center",
        /* The page stays visible behind, softly blurred. */
        background: "rgba(18,8,14,.52)",
        backdropFilter: "blur(14px) saturate(1.1)",
        WebkitBackdropFilter: "blur(14px) saturate(1.1)",
        animation: "mdv-fade .22s ease-out",
      }}
    >
      <style>{`
        @keyframes mdv-spin{to{transform:rotate(360deg)}}
        @keyframes mdv-fade{from{opacity:0}to{opacity:1}}
        @keyframes mdv-rise{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){[data-mdv]{animation:none!important}}
      `}</style>

      {fullscreen ? (
        <div data-mdv style={{ position: "absolute", inset: 0, background: "#fff", animation: "mdv-rise .28s ease-out" }}>
          {spinner}
          {iframe}
          {closeBtn}
        </div>
      ) : (
        <div style={{ width: FRAME_W * scale, height: FRAME_H * scale, position: "relative" }}>
          <div
            data-mdv
            style={{
              width: FRAME_W,
              height: FRAME_H,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              position: "absolute",
              top: 0,
              left: 0,
              borderRadius: 58,
              padding: BEZEL,
              boxSizing: "border-box",
              background: "linear-gradient(160deg,#2c2c31 0%,#1a1a1d 35%,#3a3a40 60%,#1a1a1d 100%)",
              boxShadow:
                "0 0 0 1.5px rgba(255,255,255,.12) inset, 0 40px 90px rgba(0,0,0,.55), 0 10px 26px rgba(0,0,0,.4)",
              animation: "mdv-rise .3s ease-out",
            }}
          >
            <div
              style={{
                position: "relative",
                width: PHONE_W,
                height: PHONE_H,
                borderRadius: 48,
                overflow: "hidden",
                background: "#050507",
              }}
            >
              {spinner}
              {iframe}
              {/* Dynamic island */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 11,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 118,
                  height: 33,
                  borderRadius: 20,
                  background: "#050507",
                  zIndex: 4,
                  pointerEvents: "none",
                }}
              />
              {/* Home indicator */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 9,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 128,
                  height: 5,
                  borderRadius: 999,
                  background: "rgba(0,0,0,.28)",
                  zIndex: 4,
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>
          {/* Close sits just outside the phone so it never covers the demo. */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            style={{
              position: "absolute",
              top: 0,
              left: "100%",
              marginLeft: 14,
              width: 42,
              height: 42,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,.4)",
              background: "rgba(20,10,16,.55)",
              color: "#fff",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
          <p
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              marginTop: 10,
              textAlign: "center",
              fontSize: 12,
              color: "rgba(255,255,255,.7)",
              whiteSpace: "nowrap",
            }}
          >
            {title} · mobile view · Esc to close
          </p>
        </div>
      )}
    </div>,
    document.body,
  );
}
