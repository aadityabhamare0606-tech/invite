"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import QRCode from "qrcode";
import { formatDate, SIDE_LABEL, THEMES, type BoothEvent, type BoothPhoto } from "@/lib/photo-booth";
import { DevanagariFont, themeVars } from "./PhotoBoothArt";
import { makeZip, saveBlob } from "./photo-booth-strip";
import { Score, Viewer, Wall } from "./PhotoBoothGuest";
import s from "./photo-booth.module.css";

/** The couple's private page. The key arrives after # in the link, which is never sent to a server log. */
export default function PhotoBoothAdmin({ event }: { event: BoothEvent }) {
  const [key, setKey] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [photos, setPhotos] = useState<BoothPhoto[]>([]);
  const [viewing, setViewing] = useState<BoothPhoto | null>(null);
  const [qr, setQr] = useState("");
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState("");
  const slot = `photo-booth-host-${event.id}`;

  const load = useCallback(
    async (candidate: string) => {
      const res = await fetch(`/api/photo-booth/${event.id}`, { headers: { "x-host-key": candidate } }).catch(() => null);
      const data = await res?.json().catch(() => null);
      if (!res?.ok) return setNote(data?.error ?? "No internet right now. Please try again.");
      setPhotos(data.photos);
      setKey(candidate);
      setNote("");
      try {
        localStorage.setItem(slot, candidate);
      } catch {
        /* private browsing: the link still works each time */
      }
    },
    [event.id, slot],
  );

  useEffect(() => {
    const url = `${location.origin}/photo-booth/${event.id}`;
    let saved = new URLSearchParams(location.hash.slice(1)).get("key") ?? "";
    if (saved) history.replaceState(null, "", location.pathname);
    try {
      saved ||= localStorage.getItem(slot) ?? "";
    } catch {
      /* ignore */
    }
    (async () => {
      setLink(url);
      setQr(await QRCode.toDataURL(url, { width: 900, margin: 1, errorCorrectionLevel: "M", color: { dark: THEMES[event.theme].ink, light: "#ffffff" } }));
      if (saved) await load(saved);
      setReady(true);
    })();
  }, [event.id, event.theme, load, slot]);

  useEffect(() => {
    if (!key) return;
    const timer = setInterval(() => !document.hidden && load(key), 20_000);
    return () => clearInterval(timer);
  }, [key, load]);

  const signIn = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("key") ?? "").trim();
    void load(value.includes("key=") ? value.split("key=")[1] : value);
  };

  const remove = async (photo: BoothPhoto) => {
    const res = await fetch(`/api/photo-booth/${event.id}?photoId=${encodeURIComponent(photo.id)}`, {
      method: "DELETE",
      headers: { "x-host-key": key! },
    }).catch(() => null);
    setViewing(null);
    if (!res?.ok) return setNote("That photo was not deleted. Please try again.");
    setPhotos((p) => p.filter((x) => x.id !== photo.id));
    setNote("Photo deleted.");
  };

  const downloadAll = async () => {
    try {
      const files = [];
      for (const [i, p] of photos.entries()) {
        setBusy(`Packing ${i + 1} of ${photos.length}`);
        const res = await fetch(p.url);
        if (!res.ok) throw new Error();
        const who = p.guest.replace(/[\\/:*?"<>|]+/g, "").trim();
        files.push({
          name: `${SIDE_LABEL[p.side]}/${String(i + 1).padStart(3, "0")}${who ? ` ${who}` : ""}.jpg`,
          data: new Uint8Array(await res.arrayBuffer()),
        });
      }
      saveBlob(makeZip(files), "wedding-photo-booth.zip");
      setNote("");
    } catch {
      setNote("The download stopped. Please check your internet and try again.");
    } finally {
      setBusy("");
    }
  };

  const copy = async () => {
    const ok = await navigator.clipboard?.writeText(link).then(() => true, () => false);
    setNote(ok ? "Guest link copied." : `Copy this link: ${link}`);
  };

  if (!key) {
    return (
      <main className={`${s.booth} ${s.gate}`} style={themeVars(event.theme)}>
        <DevanagariFont />
        <h1>{event.coupleNames}</h1>
        {ready ? (
          <form onSubmit={signIn}>
            <label className={s.field}>
              Paste your private link or key
              <input name="key" required autoComplete="off" />
            </label>
            <button className={s.primary}>Open our album</button>
            {note && <p role="alert" className={s.note}>{note}</p>}
          </form>
        ) : (
          <p>Opening your album</p>
        )}
      </main>
    );
  }

  return (
    <main className={`${s.booth} ${s.host}`} style={themeVars(event.theme)}>
      <DevanagariFont />
      <section className={s.card} aria-label="Table card">
        <h2>{event.coupleNames}</h2>
        {event.date && <p>{formatDate(event.date)}</p>}
        {/* eslint-disable-next-line @next/next/no-img-element -- QR made in the browser */}
        {qr && <img src={qr} alt="QR code for the guest photo booth" />}
        <strong>Step into our photo booth</strong>
        <p>Open your phone camera and point it here</p>
      </section>

      <section className={s.album}>
        <header>
          <h1>Your album</h1>
          <button type="button" className={s.secondary} disabled={!photos.length || !!busy} onClick={downloadAll}>
            {busy || "Download all"}
          </button>
        </header>
        <div className={s.hostActions}>
          <button type="button" className={s.primary} onClick={() => window.print()}>Print the table card</button>
          <button type="button" className={s.secondary} onClick={copy}>Copy guest link</button>
          <a className={s.secondary} href={link} target="_blank" rel="noreferrer">See the guest page</a>
        </div>
        {note && <p role="status" className={s.note}>{note}</p>}
        <Score photos={photos} />
        <p className={s.used}>{photos.length} of {event.maxPhotos} photos used</p>
        {photos.length ? (
          <Wall photos={photos} onOpen={setViewing} />
        ) : (
          <p className={s.empty}>Photos appear here as soon as guests add them.</p>
        )}
      </section>

      {viewing && (
        <Viewer
          photo={viewing}
          fileName="wedding-photo-booth.jpg"
          shareText={`From ${event.coupleNames}'s photo booth`}
          onClose={() => setViewing(null)}
          onDelete={() => remove(viewing)}
        />
      )}
    </main>
  );
}
