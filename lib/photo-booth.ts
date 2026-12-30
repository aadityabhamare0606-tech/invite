/**
 * Photo booth: shared types, themes and small helpers.
 * Safe to import in the browser. File and storage code lives in
 * photo-booth-store.ts, which must only be imported on the server.
 */

/** Default number of photos in one album. Can be raised per wedding on /photo-booth/new. */
export const MAX_PHOTOS = 25;
export const PHOTO_LIMIT_CEILING = 500;
export const BOOTH_PRICE = "₹1,899";

export type PhotoSide = "ladki" | "ladke";
export type PhotoKind = "strip" | "photo";
export type ThemeId = "studio" | "rose" | "gold";

export const SIDE_LABEL: Record<PhotoSide, string> = {
  ladki: "Ladkiwale",
  ladke: "Ladkewale",
};

export interface BoothPhoto {
  id: string;
  side: PhotoSide;
  kind: PhotoKind;
  guest: string;
  url: string;
  at: number;
}

export interface BoothEvent {
  id: string;
  coupleNames: string;
  date: string;
  city: string;
  theme: ThemeId;
  maxPhotos: number;
}

export interface BoothTheme {
  id: ThemeId;
  name: string;
  curtain: string;
  curtainDark: string;
  ground: string;
  paper: string;
  ink: string;
  accent: string;
}

export const THEMES: Record<ThemeId, BoothTheme> = {
  studio: {
    id: "studio",
    name: "Old Studio",
    curtain: "#24564f",
    curtainDark: "#143732",
    ground: "#e4e3d2",
    paper: "#f8f4e7",
    ink: "#18302c",
    accent: "#b84a25",
  },
  rose: {
    id: "rose",
    name: "Rose",
    curtain: "#a13455",
    curtainDark: "#681c34",
    ground: "#f5e1dc",
    paper: "#fff9f5",
    ink: "#46121f",
    accent: "#a13455",
  },
  gold: {
    id: "gold",
    name: "Gold",
    curtain: "#cf8f1f",
    curtainDark: "#8a5608",
    ground: "#fbeecb",
    paper: "#fffaeb",
    ink: "#43230b",
    accent: "#9a4a0c",
  },
};

export function toTheme(value: unknown): ThemeId {
  return typeof value === "string" && value in THEMES ? (value as ThemeId) : "studio";
}

export const POSES = [
  "Full filmy pose",
  "Nobody smiles",
  "Show your best thumka",
  "Blow a kiss to the couple",
  "Pose like the strictest uncle",
  "Look shocked by the bill",
  "Hands folded, very sanskari",
  "Hero entry, slow motion",
  "Everyone point at the hungriest one",
];

export function formatDate(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const DEMO_EVENT: BoothEvent = {
  id: "demo",
  coupleNames: "Aarav & Priya",
  date: "2027-02-14",
  city: "Udaipur",
  theme: "studio",
  maxPhotos: MAX_PHOTOS,
};
