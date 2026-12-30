"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import { formatDate, POSES, SIDE_LABEL, type BoothEvent, type BoothPhoto, type PhotoSide } from "@/lib/photo-booth";
import { Curtain, DevanagariFont, themeVars } from "./PhotoBoothArt";
import {
  drawCover,
  drawStrip,
  fileToShot,
  makeCanvas,
  saveBlob,
  shareBlob,
  SHOT_H,
  SHOT_W,
  shrink,
  toJpeg,
} from "./photo-booth-strip";
import WhatsAppButton from "./WhatsAppButton";
import s from "./photo-booth.module.css";

type Step = "door" | "side" | "camera" | "strip" | "album";

const SHOTS = 3;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function pickPoses(): string[] {
  const left = [...POSES];
  return Array.from({ length: SHOTS }, () => left.splice(Math.floor(Math.random() * left.length), 1)[0]);
}

interface Props {
  event: BoothEvent;
  initialPhotos: BoothPhoto[];
  /** Demo: everything works, but nothing leaves the visitor's phone. */
  demo?: boolean;
}

export default function PhotoBoothGuest({ event, initialPhotos, demo = false }: Props) {
  const [step, setStep] = useState<Step>("door");
  const [opening, setOpening] = useState(false);
  const [side, setSide] = useState<PhotoSide | null>(null);
  const [guest, setGuest] = useState("");
  const [photos, setPhotos] = useState(initialPhotos);
  const [strip, setStrip] = useState<{ blob: Blob; url: string } | null>(null);
  const [added, setAdded] = useState(false);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const [viewing, setViewing] = useState<BoothPhoto | null>(null);

  const full = photos.length >= event.maxPhotos;
  const fileName = `${event.coupleNames.replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, "-")}-photo-booth.jpg`;
  const shareText = `From ${event.coupleNames}'s photo booth`;

  /* Show other guests' photos while the album is open. */
  const refresh = useCallback(async () => {
    if (demo || document.hidden) return;
    const res = await fetch(`/api/photo-booth/${event.id}`).catch(() => null);
    if (res?.ok) setPhotos((await res.json()).photos);
  }, [demo, event.id]);

  useEffect(() => {
    if (step !== "album") return;
    const timer = setInterval(refresh, 15_000);
    return () => clearInterval(timer);
  }, [step, refresh]);

  /* Braces matter: newer Chrome returns a promise here, and React would call it as a cleanup. */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);

  const go = (next: Step) => {
    setNote("");
    setStep(next);
    if (next === "album") void refresh();
  };

  const enter = async () => {
    setOpening(true);
    await wait(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1000);
    go("side");
  };

  const finish = useCallback(
    async (shots: HTMLCanvasElement[]) => {
      const blob = await toJpeg(await drawStrip(shots, event));
      setStrip((old) => {
        if (old) URL.revokeObjectURL(old.url);
        return { blob, url: URL.createObjectURL(blob) };
      });
      setAdded(false);
      setNote("");
      setStep("strip");
    },
    [event],
  );

  const send = async (blob: Blob, kind: BoothPhoto["kind"], as: PhotoSide) => {
    if (demo) {
      const id = String(Date.now() + Math.random());
      setPhotos((p) => [{ id, side: as, kind, guest, url: URL.createObjectURL(blob), at: Date.now() }, ...p]);
      return;
    }
    const form = new FormData();
    form.set("eventId", event.id);
    form.set("side", as);
    form.set("kind", kind);
    form.set("guest", guest);
    form.set("file", new File([blob], "photo.jpg", { type: "image/jpeg" }));
    const res = await fetch("/api/photo-booth/upload", { method: "POST", body: form }).catch(() => null);
    if (!res) throw new Error("No internet right now. Your photo is safe here, so try again in a moment.");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "That did not go through. Please try again.");
    setPhotos((p) => [data.photo, ...p]);
  };

  const addStrip = async () => {
    if (!strip || !side || busy) return;
    setBusy("Adding");
    setNote("");
    try {
      await send(strip.blob, "strip", side);
      setAdded(true);
      go("album");
    } catch (err) {
      setNote((err as Error).message);
    } finally {
      setBusy("");
    }
  };

  const addFromPhone = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length || !side) return;
    const room = event.maxPhotos - photos.length;
    const chosen = files.slice(0, room);
    setNote("");
    let done = 0;
    try {
      for (const file of chosen) {
        setBusy(`Adding ${done + 1} of ${chosen.length}`);
        await send(await shrink(file), "photo", side);
        done++;
      }
      setNote(
        files.length > room
          ? `Added ${done}. The album had room for ${room} more.`
          : `Added ${done} ${done === 1 ? "photo" : "photos"} for ${SIDE_LABEL[side]}.`,
      );
    } catch (err) {
      setNote(`${done ? `Added ${done}. ` : ""}${(err as Error).message}`);
    } finally {
      setBusy("");
    }
  };

  const date = [formatDate(event.date), event.city].filter(Boolean).join(", ");

  return (
    <main className={s.booth} style={themeVars(event.theme)}>
      <DevanagariFont />

      {(step === "door" || step === "side") && (
        <Curtain open={opening || step === "side"}>
          <section className={s.sides} inert={step === "door"}>
            <h2>Whose side are you on?</h2>
            <div className={s.sidePick}>
              {(["ladki", "ladke"] as const).map((id) => (
                <button key={id} type="button" aria-pressed={side === id} onClick={() => setSide(id)}>
                  {SIDE_LABEL[id]}
                </button>
              ))}
            </div>
            <label className={s.field}>
              Your name (optional)
              <input value={guest} onChange={(e) => setGuest(e.target.value)} maxLength={24} autoComplete="given-name" />
            </label>
            <button type="button" className={s.primary} disabled={!side} onClick={() => go("camera")}>
              Take my strip
            </button>
            <button type="button" className={s.link} disabled={!side} onClick={() => go("album")}>
              I only want to add photos
            </button>
          </section>
        </Curtain>
      )}

      {step === "door" && (
        <section className={`${s.door} ${opening ? s.leaving : ""}`}>
          <h1>{event.coupleNames}</h1>
          {date && <p>{date}</p>}
          <button type="button" className={s.enter} onClick={enter} disabled={opening}>
            Step into the booth
          </button>
          <button type="button" className={s.doorLink} onClick={() => go("album")}>
            See the album
          </button>
        </section>
      )}

      {step === "camera" && <Camera onDone={finish} onBack={() => go("side")} />}

      {step === "strip" && strip && (
        <section className={s.result}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a photo made on this phone */}
          <img className={s.dropped} src={strip.url} alt="Your photo strip" />
          <div className={s.actions}>
            {added ? (
              <button type="button" className={s.primary} onClick={() => go("album")}>See it in the album</button>
            ) : (
              <button type="button" className={s.primary} onClick={addStrip} disabled={!!busy || full}>
                {busy || (full ? "The album is full" : "Add to the wedding album")}
              </button>
            )}
            <div className={s.pair}>
              <button type="button" className={s.secondary} onClick={() => shareBlob(strip.blob, fileName, shareText)}>Share</button>
              <button type="button" className={s.secondary} onClick={() => saveBlob(strip.blob, fileName)}>Save</button>
            </div>
            <button type="button" className={s.link} onClick={() => go("camera")}>Take it again</button>
            {note && <p role="alert" className={s.note}>{note}</p>}
          </div>
        </section>
      )}

      {step === "album" && (
        <section className={s.album}>
          <header>
            <h1>{event.coupleNames}</h1>
            <button type="button" className={s.secondary} onClick={() => go(side ? "camera" : "side")}>
              {side ? "New strip" : "Take a strip"}
            </button>
          </header>

          <Score photos={photos} />

          <div className={s.addRow}>
            {!full && (
              <>
                {!side ? (
                  <div className={s.sidePick}>
                    {(["ladki", "ladke"] as const).map((id) => (
                      <button key={id} type="button" onClick={() => setSide(id)}>Add for {SIDE_LABEL[id]}</button>
                    ))}
                  </div>
                ) : (
                  <label className={`${s.primary} ${busy ? s.off : ""}`}>
                    {busy || "Add photos from my phone"}
                    <input type="file" accept="image/*" multiple disabled={!!busy} onChange={addFromPhone} />
                  </label>
                )}
              </>
            )}
            <p>{full ? "The album is full. Thank you!" : `Room for ${event.maxPhotos - photos.length} more`}</p>
            {note && <p role="status" className={s.note}>{note}</p>}
          </div>

          {photos.length === 0 ? (
            <p className={s.empty}>No photos yet. The first strip on this wall could be yours.</p>
          ) : (
            <Wall photos={photos} onOpen={setViewing} />
          )}

          {demo && (
            <aside className={s.demoNote}>
              <p>This is a demo, so your photos never left this phone. At your wedding, everyone sees the same album.</p>
              <WhatsAppButton design="Photo Booth" occasion="wedding" className="px-6 py-3 text-[15px]">
                Get this for our wedding
              </WhatsAppButton>
            </aside>
          )}
        </section>
      )}

      {viewing && <Viewer photo={viewing} fileName={fileName} shareText={shareText} onClose={() => setViewing(null)} />}
    </main>
  );
}

/* ── Camera ───────────────────────────────────────────────────────────── */

function Camera({ onDone, onBack }: { onDone: (shots: HTMLCanvasElement[]) => Promise<void>; onBack: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const alive = useRef(true);
  const [facing, setFacing] = useState<"user" | "environment">("user");
  const [state, setState] = useState<"starting" | "ready" | "shooting" | "making" | "none">("starting");
  const [poses] = useState(pickPoses);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [flash, setFlash] = useState(0);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  useEffect(() => {
    let stream: MediaStream | undefined;
    let cancelled = false;
    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error("no camera");
        const got = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 960 } },
        });
        if (cancelled) return got.getTracks().forEach((t) => t.stop());
        stream = got;
        const el = video.current!;
        el.srcObject = got;
        await el.play();
        if (!cancelled) setState("ready");
      } catch {
        if (!cancelled) setState("none");
      }
    })();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [facing]);

  const shoot = async () => {
    setState("shooting");
    const shots: HTMLCanvasElement[] = [];
    for (let i = 0; i < SHOTS; i++) {
      setCurrent(i);
      await wait(i ? 900 : 300);
      for (let n = 3; n > 0; n--) {
        if (!alive.current) return;
        setCount(n);
        await wait(850);
      }
      const el = video.current;
      if (!alive.current || !el) return;
      setCount(0);
      setFlash((f) => f + 1);
      const { canvas, ctx } = makeCanvas(SHOT_W, SHOT_H);
      if (facing === "user") {
        ctx.translate(SHOT_W, 0);
        ctx.scale(-1, 1);
      }
      drawCover(ctx, el, el.videoWidth, el.videoHeight, 0, 0, SHOT_W, SHOT_H);
      shots.push(canvas);
      setThumbs((t) => [...t, canvas.toDataURL("image/jpeg", 0.5)]);
    }
    await wait(500);
    if (!alive.current) return;
    setState("making");
    await onDone(shots);
  };

  const fromFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, SHOTS);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    try {
      const shots = await Promise.all(files.map(fileToShot));
      await onDone(shots);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const idle = state !== "shooting" && state !== "making";

  return (
    <section className={s.camera}>
      <p className={s.pose} aria-live="polite">
        {state === "none"
          ? "No camera here"
          : state === "making"
            ? "Printing your strip"
            : state === "shooting"
              ? poses[current]
              : "Three poses. Get ready."}
      </p>

      <div className={s.lens}>
        {state === "none" ? (
          <p>The camera is blocked or missing. Pick up to 3 photos and we will print the strip from those.</p>
        ) : (
          <video ref={video} playsInline muted className={facing === "user" ? s.mirror : ""} />
        )}
        {count > 0 && <span key={`${current}-${count}`} className={s.count}>{count}</span>}
        {flash > 0 && <span key={flash} className={s.flash} />}
      </div>

      <ol className={s.thumbs} aria-label={`${thumbs.length} of ${SHOTS} photos taken`}>
        {Array.from({ length: SHOTS }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- frame taken just now
          <li key={i}>{thumbs[i] && <img src={thumbs[i]} alt="" />}</li>
        ))}
      </ol>

      <div className={s.actions}>
        {state !== "none" && (
          <button type="button" className={s.primary} disabled={state !== "ready"} onClick={shoot}>
            {state === "starting" ? "Waking the camera" : state === "ready" ? "Start" : "Hold that pose"}
          </button>
        )}
        {idle && (
          <>
            <label className={state === "none" ? s.primary : s.link}>
              {state === "none" ? "Choose photos" : "Use photos from my phone"}
              <input type="file" accept="image/*" multiple onChange={fromFiles} />
            </label>
            <div className={s.pair}>
              <button type="button" className={s.link} onClick={onBack}>Back</button>
              {state !== "none" && (
                <button
                  type="button"
                  className={s.link}
                  onClick={() => {
                    setState("starting");
                    setFacing((f) => (f === "user" ? "environment" : "user"));
                  }}
                >
                  Flip camera
                </button>
              )}
            </div>
          </>
        )}
        {error && <p role="alert" className={s.note}>{error}</p>}
      </div>
    </section>
  );
}

/* ── Album pieces, also used on the couple's page ─────────────────────── */

export function Score({ photos }: { photos: Pick<BoothPhoto, "side">[] }) {
  const ladki = photos.filter((p) => p.side === "ladki").length;
  const ladke = photos.length - ladki;
  const share = photos.length ? (ladki / photos.length) * 100 : 50;
  return (
    <div className={s.score}>
      <div><b>{ladki}</b> {SIDE_LABEL.ladki}</div>
      <div>{SIDE_LABEL.ladke} <b>{ladke}</b></div>
      <span aria-hidden="true"><i style={{ width: `${Math.min(92, Math.max(8, share))}%` }} /></span>
    </div>
  );
}

export function Wall({ photos, onOpen }: { photos: BoothPhoto[]; onOpen: (p: BoothPhoto) => void }) {
  return (
    <ul className={s.wall}>
      {photos.map((p) => (
        <li key={p.id}>
          <button type="button" onClick={() => onOpen(p)} aria-label={`Open photo from ${p.guest || SIDE_LABEL[p.side]}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- private guest photo, not for the image cache */}
            <img src={p.url} alt="" loading="lazy" />
          </button>
          <p>{p.guest || SIDE_LABEL[p.side]}</p>
        </li>
      ))}
    </ul>
  );
}

export function Viewer({
  photo,
  fileName,
  shareText,
  onClose,
  onDelete,
}: {
  photo: BoothPhoto;
  fileName: string;
  shareText: string;
  onClose: () => void;
  onDelete?: () => Promise<void>;
}) {
  const box = useRef<HTMLDialogElement>(null);
  const [sure, setSure] = useState(false);
  const blob = async () => (await fetch(photo.url)).blob();

  useEffect(() => {
    const el = box.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  return (
    <dialog ref={box} className={s.viewer} aria-label="Photo" onCancel={onClose} onClick={(e) => e.target === box.current && onClose()}>
      {/* eslint-disable-next-line @next/next/no-img-element -- private guest photo */}
      <img src={photo.url} alt={`From ${photo.guest || SIDE_LABEL[photo.side]}`} />
      <div className={s.viewerBar}>
        <button type="button" onClick={async () => shareBlob(await blob(), fileName, shareText)}>Share</button>
        <button type="button" onClick={async () => saveBlob(await blob(), fileName)}>Save</button>
        {onDelete && (
          <button type="button" onClick={() => (sure ? onDelete() : setSure(true))}>{sure ? "Yes, delete it" : "Delete"}</button>
        )}
        <button type="button" onClick={onClose}>Close</button>
      </div>
    </dialog>
  );
}
