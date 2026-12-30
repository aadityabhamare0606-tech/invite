import "server-only";
import { randomBytes, timingSafeEqual } from "crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "fs/promises";
import { dirname, join } from "path";
import {
  MAX_PHOTOS,
  PHOTO_LIMIT_CEILING,
  toTheme,
  type BoothEvent,
  type BoothPhoto,
  type PhotoKind,
  type PhotoSide,
} from "@/lib/photo-booth";

/**
 * Storage for the photo booth.
 *
 *   events/<id>.json          one wedding
 *   photos/<id>/<name>.jpg    one file per photo
 *
 * Side, kind, time and guest name are kept in the photo's file name, so there
 * is no shared list to update. Fifty guests can upload in the same second and
 * nobody's photo is overwritten.
 *
 * With SUPABASE_URL and SUPABASE_SERVICE_KEY set, files go to a private
 * Supabase Storage bucket. Without them they go to .data/ on this computer,
 * or to PHOTO_BOOTH_DATA_DIR if you have a permanent disk.
 */

interface StoredEvent extends BoothEvent {
  hostKey: string;
  createdAt: string;
}

export class BoothError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/* ── Backends ─────────────────────────────────────────────────────────── */

interface Backend {
  put(path: string, data: Buffer, type: string): Promise<void>;
  get(path: string): Promise<Buffer | null>;
  list(folder: string): Promise<string[]>;
  remove(path: string): Promise<void>;
}

const DATA_DIR = process.env.PHOTO_BOOTH_DATA_DIR || join(process.cwd(), ".data", "photo-booth");

const disk: Backend = {
  async put(path, data) {
    const file = join(DATA_DIR, path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, data);
  },
  async get(path) {
    return readFile(join(DATA_DIR, path)).catch((e: NodeJS.ErrnoException) => {
      if (e.code === "ENOENT") return null;
      throw e;
    });
  },
  async list(folder) {
    return readdir(join(DATA_DIR, folder)).catch((e: NodeJS.ErrnoException) => {
      if (e.code === "ENOENT") return [];
      throw e;
    });
  },
  async remove(path) {
    await rm(join(DATA_DIR, path), { force: true });
  },
};

function supabase(url: string, key: string): Backend {
  const bucket = process.env.SUPABASE_BUCKET || "photo-booth";
  const base = `${url.replace(/\/$/, "")}/storage/v1`;
  const auth = { Authorization: `Bearer ${key}`, apikey: key };

  const call = (path: string, init: RequestInit = {}) =>
    fetch(`${base}${path}`, {
      ...init,
      cache: "no-store",
      headers: { ...auth, ...(init.headers as Record<string, string>) },
    });
  const fail = async (what: string, res: Response): Promise<never> => {
    throw new Error(`Supabase ${what} failed (${res.status}): ${await res.text()}`);
  };

  return {
    async put(path, data, type) {
      const res = await call(`/object/${bucket}/${path}`, {
        method: "POST",
        headers: { "Content-Type": type, "x-upsert": "true" },
        body: new Uint8Array(data),
      });
      if (!res.ok) await fail("upload", res);
    },
    async get(path) {
      const res = await call(`/object/${bucket}/${path}`);
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      const text = await res.text();
      if (res.status === 404 || /not.?found/i.test(text)) return null;
      throw new Error(`Supabase download failed (${res.status}): ${text}`);
    },
    async list(folder) {
      const res = await call(`/object/list/${bucket}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefix: folder, limit: 1000, offset: 0 }),
      });
      if (!res.ok) await fail("list", res);
      const rows = (await res.json()) as { name: string; id: string | null }[];
      return rows.filter((r) => r.id).map((r) => r.name);
    },
    async remove(path) {
      const res = await call(`/object/${bucket}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefixes: [path] }),
      });
      if (!res.ok) await fail("delete", res);
    },
  };
}

function store(): Backend {
  const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
  if (SUPABASE_URL && SUPABASE_SERVICE_KEY) return supabase(SUPABASE_URL, SUPABASE_SERVICE_KEY);
  /* These hosts wipe their disk on every deploy, which would lose the wedding. */
  const { VERCEL, NETLIFY, RENDER, PHOTO_BOOTH_DATA_DIR } = process.env;
  if ((VERCEL || NETLIFY || RENDER) && !PHOTO_BOOTH_DATA_DIR) {
    throw new BoothError("Photo storage is not set up yet. Add the Supabase keys.", 503);
  }
  return disk;
}

/* ── Keys ─────────────────────────────────────────────────────────────── */

function sameKey(given: string | null, expected: string): boolean {
  if (!given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Only the OurMoment team may create weddings. Open on localhost, closed online until a key is set. */
export function requireOwner(req: Request) {
  const expected = process.env.PHOTO_BOOTH_OWNER_KEY;
  if (!expected) {
    if (process.env.NODE_ENV !== "production") return;
    throw new BoothError("Set PHOTO_BOOTH_OWNER_KEY first.", 503);
  }
  if (!sameKey(req.headers.get("x-owner-key"), expected)) {
    throw new BoothError("That owner key is not right.", 401);
  }
}

/* ── Events ───────────────────────────────────────────────────────────── */

const EVENT_ID = /^[a-z0-9]{10}$/;
const PHOTO_NAME = /^(\d{13})-(ladki|ladke)-(strip|photo)-([a-z0-9]{6})-([A-Za-z0-9_-]*)\.jpg$/;

function randomId(length: number): string {
  const letters = "abcdefghijkmnpqrstuvwxyz23456789";
  return Array.from(randomBytes(length), (b) => letters[b % letters.length]).join("");
}

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

async function readEvent(id: string): Promise<StoredEvent | null> {
  if (!EVENT_ID.test(id)) return null;
  const data = await store().get(`events/${id}.json`);
  return data ? (JSON.parse(data.toString("utf8")) as StoredEvent) : null;
}

const toPublic = (e: StoredEvent): BoothEvent => ({
  id: e.id,
  coupleNames: e.coupleNames,
  date: e.date,
  city: e.city,
  theme: e.theme,
  maxPhotos: e.maxPhotos,
});

export async function createEvent(input: Record<string, unknown>): Promise<StoredEvent> {
  const coupleNames = clean(input.coupleNames, 60);
  if (!coupleNames) throw new BoothError("Please add the couple's names.", 400);
  const date = clean(input.date, 10);
  const limit = Math.round(Number(input.maxPhotos)) || MAX_PHOTOS;
  const event: StoredEvent = {
    id: randomId(10),
    coupleNames,
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "",
    city: clean(input.city, 40),
    theme: toTheme(input.theme),
    maxPhotos: Math.min(PHOTO_LIMIT_CEILING, Math.max(1, limit)),
    hostKey: randomId(20),
    createdAt: new Date().toISOString(),
  };
  await store().put(`events/${event.id}.json`, Buffer.from(JSON.stringify(event, null, 2)), "application/json");
  return event;
}

export async function listEvents(): Promise<StoredEvent[]> {
  const files = await store().list("events");
  const events = await Promise.all(files.map((f) => readEvent(f.replace(/\.json$/, ""))));
  return events
    .filter((e): e is StoredEvent => e !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getEvent(id: string): Promise<BoothEvent | null> {
  const event = await readEvent(id);
  return event && toPublic(event);
}

export async function isHost(id: string, key: string | null): Promise<boolean> {
  const event = await readEvent(id);
  return event !== null && sameKey(key, event.hostKey);
}

/* ── Photos ───────────────────────────────────────────────────────────── */

function parsePhoto(eventId: string, name: string): BoothPhoto | null {
  const m = PHOTO_NAME.exec(name);
  if (!m) return null;
  return {
    id: name,
    at: Number(m[1]),
    side: m[2] as PhotoSide,
    kind: m[3] as PhotoKind,
    guest: Buffer.from(m[5], "base64url").toString("utf8"),
    url: `/api/photo-booth/${eventId}/photo/${name}`,
  };
}

/** Newest first. */
export async function listPhotos(eventId: string): Promise<BoothPhoto[]> {
  if (!EVENT_ID.test(eventId)) return [];
  const names = await store().list(`photos/${eventId}`);
  return names
    .map((n) => parsePhoto(eventId, n))
    .filter((p): p is BoothPhoto => p !== null)
    .sort((a, b) => b.at - a.at);
}

export async function addPhoto(
  eventId: string,
  input: { data: Buffer; side: unknown; kind: unknown; guest: unknown },
): Promise<BoothPhoto> {
  const event = await readEvent(eventId);
  if (!event) throw new BoothError("This photo booth was not found.", 404);
  if (input.side !== "ladki" && input.side !== "ladke") throw new BoothError("Pick a side first.", 400);
  /* The browser always sends JPEG, so check the real bytes, not the label. */
  if (input.data[0] !== 0xff || input.data[1] !== 0xd8 || input.data[2] !== 0xff) {
    throw new BoothError("That file is not a photo.", 400);
  }
  if ((await listPhotos(eventId)).length >= event.maxPhotos) {
    throw new BoothError("The album is full. You can still save your strip.", 409);
  }
  const kind: PhotoKind = input.kind === "strip" ? "strip" : "photo";
  const guest = Buffer.from(clean(input.guest, 24)).toString("base64url");
  const name = `${Date.now()}-${input.side}-${kind}-${randomId(6)}-${guest}.jpg`;
  await store().put(`photos/${eventId}/${name}`, input.data, "image/jpeg");
  return parsePhoto(eventId, name)!;
}

export async function readPhoto(eventId: string, name: string): Promise<Buffer | null> {
  if (!EVENT_ID.test(eventId) || !PHOTO_NAME.test(name)) return null;
  return store().get(`photos/${eventId}/${name}`);
}

export async function deletePhoto(eventId: string, name: string) {
  if (!EVENT_ID.test(eventId) || !PHOTO_NAME.test(name)) throw new BoothError("Photo not found.", 404);
  await store().remove(`photos/${eventId}/${name}`);
}

/* ── Errors ───────────────────────────────────────────────────────────── */

export function errorResponse(err: unknown): Response {
  if (err instanceof BoothError) return Response.json({ error: err.message }, { status: err.status });
  console.error("[photo-booth]", err);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}
