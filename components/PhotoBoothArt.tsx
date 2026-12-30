import type { CSSProperties, ReactNode } from "react";
import { formatDate, THEMES, type BoothEvent, type ThemeId } from "@/lib/photo-booth";
import s from "./photo-booth.module.css";

/** Theme colours as CSS variables. */
export function themeVars(id: ThemeId): CSSProperties {
  const t = THEMES[id];
  return {
    "--curtain": t.curtain,
    "--curtain-dark": t.curtainDark,
    "--ground": t.ground,
    "--paper": t.paper,
    "--ink": t.ink,
    "--accent": t.accent,
  } as CSSProperties;
}

/** Marathi and Hindi names need a real Devanagari font. */
export function DevanagariFont() {
  return (
    <link
      rel="stylesheet"
      precedence="default"
      href="https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Marathi&display=swap"
    />
  );
}

/** Two halves of a studio curtain with whatever is behind them. */
export function Curtain({ open, children }: { open: boolean; children?: ReactNode }) {
  return (
    <div className={`${s.curtainBox} ${open ? s.isOpen : ""}`}>
      <div className={s.behind}>{children}</div>
      <div className={`${s.drape} ${s.drapeLeft}`} aria-hidden="true" />
      <div className={`${s.drape} ${s.drapeRight}`} aria-hidden="true" />
      <div className={s.pelmet} aria-hidden="true" />
    </div>
  );
}

/* ── Drawn guests for sample strips, so no real person's photo is used ── */

type Look = "pheta" | "bun" | "aaji" | "shades" | "curls" | "uncle";

const SKIN = ["#c98a5e", "#a86a42", "#dba577", "#8c5534"];

function Person({ look, x, y = 0, tone, cloth, mood = 0 }: { look: Look; x: number; y?: number; tone: number; cloth: string; mood?: number }) {
  const skin = SKIN[tone % SKIN.length];
  const hair = look === "aaji" ? "#d9d6cf" : "#231815";
  return (
    <g transform={`translate(${x} ${y}) rotate(${mood === 2 ? -7 : mood === 1 ? 5 : 0} 0 120)`}>
      {look === "curls" && <path d="M-30 62c-14 30-8 62 2 74h56c10-12 16-44 2-74z" fill={hair} />}
      <path d="M-56 190c0-44 20-62 56-62s56 18 56 62z" fill={cloth} />
      {(look === "bun" || look === "aaji") && <path d="M-34 134c14 16 26 34 32 56h-54c0-26 6-46 22-56z" fill="#fff" opacity=".28" />}
      {(look === "pheta" || look === "uncle") && <path d="M-12 128 0 146l12-18v62h-24z" fill="#fff" opacity=".3" />}
      <rect x="-11" y="104" width="22" height="32" rx="10" fill={skin} />
      <ellipse cx="0" cy="84" rx="27" ry="32" fill={skin} />
      {look === "bun" && (
        <>
          <circle cx="24" cy="50" r="14" fill={hair} />
          <path d="M-28 82c-4-30 10-42 28-42s32 12 28 42c-6-14-14-22-28-26-14 4-22 12-28 26z" fill={hair} />
          <circle cx="0" cy="69" r="2.6" fill="#a3142f" />
        </>
      )}
      {look === "aaji" && (
        <>
          <path d="M-28 80c-2-26 10-38 28-38s30 12 28 38c-6-12-14-18-28-20-14 2-22 8-28 20z" fill={hair} />
          <circle cx="0" cy="69" r="3.2" fill="#a3142f" />
          <g fill="none" stroke="#3a2a22" strokeWidth="2"><circle cx="-10" cy="83" r="7.5" /><circle cx="10" cy="83" r="7.5" /></g>
        </>
      )}
      {look === "curls" && <path d="M-29 86c-6-34 12-46 29-46s35 12 29 46c-4-16-16-24-34-28-8 6-18 12-24 28z" fill={hair} />}
      {(look === "shades" || look === "uncle") && <path d="M-28 76c-2-26 12-36 28-36s30 10 28 36c-6-10-10-16-28-16s-22 6-28 16z" fill={hair} />}
      {look === "pheta" && (
        <>
          <path d="M-33 66c-2-28 14-38 34-38s34 14 32 38c-20-10-46-10-66 0z" fill="#e2602c" />
          <path d="M-32 60c18-16 42-22 62-14M-28 48c14-12 34-16 52-10" stroke="#f7b23b" strokeWidth="4" fill="none" />
          <path d="M22 34c4-18 16-20 20-14-4 4-8 14-8 22z" fill="#f7b23b" />
        </>
      )}
      {look === "shades" ? (
        <path d="M-22 77h44v5c0 8-16 9-18 0h-8c-2 9-18 8-18 0z" fill="#17120f" />
      ) : mood === 1 ? (
        <path d="M-15 84q5-6 10 0M5 84q5-6 10 0" stroke="#231815" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      ) : (
        <g fill="#231815"><circle cx="-10" cy="83" r="2.8" /><circle cx="10" cy="83" r="2.8" /></g>
      )}
      {look === "uncle" && <path d="M-15 97q7-8 15-2 8-6 15 2-8 3-15-1-7 4-15 1z" fill="#231815" />}
      {mood === 2 ? (
        <ellipse cx="0" cy="104" rx="5" ry="6" fill="#6d1f22" />
      ) : look === "uncle" ? null : (
        <path d="M-10 98q10 13 20 0z" fill="#fff" stroke="#6d1f22" strokeWidth="1.6" />
      )}
    </g>
  );
}

type Shot = { bg: string; people: { look: Look; x: number; y?: number; tone: number; cloth: string; mood?: number }[] };

const SHOTS: Record<ThemeId, Shot[]> = {
  studio: [
    { bg: "#d9b98a", people: [{ look: "pheta", x: 84, tone: 0, cloth: "#24564f" }, { look: "bun", x: 160, tone: 2, cloth: "#b84a25", mood: 1 }] },
    { bg: "#cfa977", people: [{ look: "bun", x: 74, y: 8, tone: 2, cloth: "#b84a25", mood: 2 }, { look: "pheta", x: 158, tone: 0, cloth: "#24564f", mood: 1 }] },
    { bg: "#d9b98a", people: [{ look: "pheta", x: 92, y: 14, tone: 0, cloth: "#24564f", mood: 2 }, { look: "bun", x: 150, y: 4, tone: 2, cloth: "#b84a25", mood: 2 }] },
  ],
  rose: [
    { bg: "#e9b9b1", people: [{ look: "curls", x: 66, y: 6, tone: 2, cloth: "#681c34" }, { look: "aaji", x: 128, y: 18, tone: 0, cloth: "#fff3e8", mood: 1 }, { look: "bun", x: 188, tone: 1, cloth: "#c96b3c" }] },
    { bg: "#dfa49f", people: [{ look: "aaji", x: 80, y: 14, tone: 0, cloth: "#fff3e8", mood: 2 }, { look: "curls", x: 160, tone: 2, cloth: "#681c34", mood: 1 }] },
    { bg: "#e9b9b1", people: [{ look: "bun", x: 60, tone: 1, cloth: "#c96b3c", mood: 1 }, { look: "aaji", x: 120, y: 16, tone: 0, cloth: "#fff3e8" }, { look: "curls", x: 182, y: 4, tone: 2, cloth: "#681c34", mood: 2 }] },
  ],
  gold: [
    { bg: "#e8c274", people: [{ look: "shades", x: 80, tone: 1, cloth: "#7a2f14" }, { look: "uncle", x: 162, y: 4, tone: 0, cloth: "#f5efe0" }] },
    { bg: "#ddb25c", people: [{ look: "uncle", x: 82, tone: 0, cloth: "#f5efe0", mood: 2 }, { look: "shades", x: 160, y: 10, tone: 1, cloth: "#7a2f14", mood: 1 }] },
    { bg: "#e8c274", people: [{ look: "shades", x: 72, y: 8, tone: 1, cloth: "#7a2f14", mood: 2 }, { look: "pheta", x: 124, y: 22, tone: 3, cloth: "#4f6b2c" }, { look: "uncle", x: 184, tone: 0, cloth: "#f5efe0", mood: 1 }] },
  ],
};

/** A printed strip with drawn guests, used on the sales page. */
export function SampleStrip({ theme, event, className = "" }: { theme: ThemeId; event: BoothEvent; className?: string }) {
  return (
    <div className={`${s.strip} ${className}`} style={themeVars(theme)} role="img" aria-label={`Sample photo strip in the ${THEMES[theme].name} design`}>
      {SHOTS[theme].map((shot, i) => (
        <svg key={i} viewBox="0 0 240 180" aria-hidden="true">
          <rect width="240" height="180" fill={shot.bg} />
          <ellipse cx="120" cy="60" rx="120" ry="80" fill="#fff" opacity=".22" />
          {shot.people.map((p, j) => <Person key={j} {...p} />)}
        </svg>
      ))}
      <div className={`${s.stripRule} ${s[theme]}`} />
      <strong>{event.coupleNames}</strong>
      <small>{formatDate(event.date)}</small>
    </div>
  );
}
