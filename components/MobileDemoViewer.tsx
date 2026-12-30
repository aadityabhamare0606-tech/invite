"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import WhatsAppButton from "@/components/WhatsAppButton";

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
  /** Accepted for compatibility; the viewer now shows a loading icon instead. */
  poster?: string;
  onClose: () => void;
}

function initialFit() {
  if (typeof window === "undefined") return { scale: 1, fullscreen: false };
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w < 520) return { scale: 1, fullscreen: true };
  const s = Math.min((h - 88) / FRAME_H, (w - 130) / FRAME_W, 1);
  return { scale: Math.max(0.35, Number(s.toFixed(3))), fullscreen: false };
}

const prefetched = new Set<string>();

/** Warm the demo's HTML on hover / touch so it opens faster. */
export function prefetchDemo(src: string) {
  if (typeof document === "undefined" || prefetched.has(src)) return;
  prefetched.add(src);
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = src;
  link.as = "document";
  document.head.appendChild(link);
}

export default function MobileDemoViewer({ src, title, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [domReady, setDomReady] = useState(false);
  const [minTime, setMinTime] = useState(false);
  /* Sized from the window on the very first render, so the phone appears at
     its final size instead of jumping from full size to fitted size. */
  const [scale, setScale] = useState(() => initialFit().scale);
  const [fullscreen, setFullscreen] = useState(() => initialFit().fullscreen);
  const closeRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  /* Show the loading icon for at least half a second. */
  useEffect(() => {
    const t = window.setTimeout(() => setMinTime(true), 500);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (domReady && minTime) {
      /* a tiny pause lets the demo paint its first frame before the reveal */
      const t = window.setTimeout(() => setLoaded(true), 120);
      return () => window.clearTimeout(t);
    }
  }, [domReady, minTime]);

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

  /* Hide the demo's own scrollbar (scrolling itself still works). The demo is
     same-origin, so the rule is injected as soon as its document exists
     rather than after it has fully loaded — no flash of a scrollbar. */
  const hideScrollbar = useCallback(() => {
    try {
      const doc = frameRef.current?.contentDocument;
      if (!doc || !doc.head || doc.getElementById("mdv-noscroll")) return;
      const st = doc.createElement("style");
      st.id = "mdv-noscroll";
      st.textContent =
        "html,body{scrollbar-width:none!important;-ms-overflow-style:none!important}" +
        "html::-webkit-scrollbar,body::-webkit-scrollbar,*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}";
      doc.head.appendChild(st);
    } catch {
      /* cross-origin or not ready yet — ignore */
    }
  }, []);
  useEffect(() => {
    if (loaded) return;
    const started = Date.now();
    let interactiveAt = 0;
    const id = window.setInterval(() => {
      hideScrollbar();
      /* Don't wait for every last image and video (the page's `load` event):
         once the page structure is ready and has had a moment to paint, show it.
         A hard cap of 3 s stops the icon from ever spinning forever. */
      try {
        const d = frameRef.current?.contentDocument;
        /* the iframe starts as about:blank (already "complete") — skip that */
        const rs = d && d.URL && d.URL !== "about:blank" ? d.readyState : undefined;
        if (rs === "complete") setDomReady(true);
        else if (rs === "interactive") {
          if (!interactiveAt) interactiveAt = Date.now();
          if (Date.now() - interactiveAt > 500) setDomReady(true);
        }
      } catch {
        /* ignore */
      }
      if (Date.now() - started > 3000) setDomReady(true);
    }, 30);
    return () => window.clearInterval(id);
  }, [loaded, hideScrollbar]);

  if (!mounted) return null;

  const iframe = (
    <iframe
      ref={frameRef}
      src={src}
      title={`${title} — live mobile preview`}
      onLoad={() => {
        hideScrollbar();
        setDomReady(true);
      }}
      allow="autoplay; fullscreen"
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      style={{
        width: fullscreen ? "100%" : PHONE_W,
        height: fullscreen ? "100%" : PHONE_H,
        border: 0,
        display: "block",
        background: "#fff",
      }}
    />
  );

  /* A short loading icon over a plain background (0.5 s minimum). The demo
     loads underneath it, and is revealed once it is ready — never earlier. */
  const spinner = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 3,
        display: "grid",
        placeItems: "center",
        background: "#fff7fa",
        opacity: loaded ? 0 : 1,
        visibility: loaded ? "hidden" : "visible",
        transition: "opacity .3s ease, visibility 0s linear .3s",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          width: 38,
          height: 38,
          borderRadius: "50%",
          border: "3px solid #f3c6d8",
          borderTopColor: "#c2185b",
          animation: "mdv-spin .7s linear infinite",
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

  /* Order button for the design being viewed, kept clear of the demo's own
     controls. On large screens it stands beside the phone instead. */
  const orderPill = loaded && (
    <div style={{ position: "absolute", left: 12, bottom: "max(16px, env(safe-area-inset-bottom))", zIndex: 5, animation: "mdv-fade .3s ease-out" }}>
      <WhatsAppButton design={title} occasion="wedding" className="px-4 py-3 text-[13px]">I want this design</WhatsAppButton>
    </div>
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
        @keyframes mdv-bar{from{transform:scaleX(.04)}60%{transform:scaleX(.7)}to{transform:scaleX(.92)}}
        @keyframes mdv-fade{from{opacity:0}to{opacity:1}}
        @keyframes mdv-rise{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){[data-mdv]{animation:none!important}}
      `}</style>

      {fullscreen ? (
        <div data-mdv style={{ position: "absolute", inset: 0, background: "#fff", animation: "mdv-rise .28s ease-out" }}>
          {spinner}
          {iframe}
          {orderPill}
          {closeBtn}
        </div>
      ) : (
        <div
          data-mdv
          style={{ width: FRAME_W * scale, height: FRAME_H * scale, position: "relative", animation: "mdv-rise .3s ease-out" }}
        >
          <div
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
              <div className="lg:hidden">{orderPill}</div>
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
          <div className="hidden lg:block" style={{ position: "absolute", left: "100%", bottom: 24, marginLeft: 20 }}>
            <WhatsAppButton design={title} occasion="wedding" className="px-5 py-3.5 text-sm">I want this design</WhatsAppButton>
          </div>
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
