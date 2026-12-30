"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { formatDate, MAX_PHOTOS, PHOTO_LIMIT_CEILING, THEMES, type BoothEvent, type ThemeId } from "@/lib/photo-booth";
import { SampleStrip, themeVars } from "./PhotoBoothArt";
import s from "./photo-booth.module.css";

type Booth = BoothEvent & { hostKey: string };

/** Team page: make a booth for a customer and send them their links. */
export default function PhotoBoothOwner() {
  const [key, setKey] = useState("");
  const [booths, setBooths] = useState<Booth[] | null>(null);
  const [theme, setTheme] = useState<ThemeId>("studio");
  const [names, setNames] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (candidate: string) => {
    const res = await fetch("/api/photo-booth/create", { headers: { "x-owner-key": candidate } }).catch(() => null);
    const data = await res?.json().catch(() => null);
    if (!res?.ok) return data?.error ?? "Could not connect.";
    setKey(candidate);
    setBooths(data.events);
    try {
      sessionStorage.setItem("photo-booth-owner", candidate);
    } catch {
      /* ignore */
    }
    return "";
  }, []);

  useEffect(() => {
    let saved = "";
    try {
      saved = sessionStorage.getItem("photo-booth-owner") ?? "";
    } catch {
      /* ignore */
    }
    void (async () => load(saved))();
  }, [load]);

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNote(await load(String(new FormData(e.currentTarget).get("key") ?? "")));
  };

  const create = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setNote("");
    const res = await fetch("/api/photo-booth/create", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-owner-key": key },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), theme }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);
    setBusy(false);
    if (!res?.ok) return setNote(data?.error ?? "Could not connect. Please try again.");
    setBooths((b) => [data.event, ...(b ?? [])]);
    setNames("");
    setDate("");
    form.reset();
    setNote("Booth ready. Send the couple their link below.");
  };

  if (!booths) {
    return (
      <main className={`${s.booth} ${s.gate}`} style={themeVars("studio")}>
        <h1>Photo booth desk</h1>
        <form onSubmit={signIn}>
          <label className={s.field}>
            Owner key
            <input name="key" type="password" required autoComplete="current-password" />
          </label>
          <button className={s.primary}>Open</button>
          {note && <p role="alert" className={s.note}>{note}</p>}
        </form>
      </main>
    );
  }

  const hostLink = (b: Booth) => `${location.origin}/photo-booth/${b.id}/admin#key=${b.hostKey}`;
  const message = (b: Booth) =>
    `Hi! Your photo booth is ready.\n\nYour private album and table card (please keep this link to yourselves):\n${hostLink(b)}\n\nFor your guests:\n${location.origin}/photo-booth/${b.id}`;

  return (
    <main className={`${s.booth} ${s.desk}`} style={themeVars(theme)}>
      <section>
        <h1>New photo booth</h1>
        <form onSubmit={create}>
          <label className={s.field}>
            Couple&rsquo;s names
            <input name="coupleNames" required maxLength={60} value={names} onChange={(e) => setNames(e.target.value)} placeholder="Aarav & Priya" />
          </label>
          <div className={s.pair}>
            <label className={s.field}>
              Wedding date
              <input name="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label className={s.field}>
              City
              <input name="city" maxLength={40} />
            </label>
          </div>
          <label className={s.field}>
            Photo limit
            <input name="maxPhotos" type="number" min={1} max={PHOTO_LIMIT_CEILING} defaultValue={MAX_PHOTOS} />
          </label>
          <fieldset className={s.themePick}>
            <legend>Design</legend>
            {Object.values(THEMES).map((t) => (
              <button key={t.id} type="button" aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}>
                <i style={{ background: t.curtain }} /> {t.name}
              </button>
            ))}
          </fieldset>
          <button className={s.primary} disabled={busy}>{busy ? "Making it" : "Make the booth"}</button>
          {note && <p role="status" className={s.note}>{note}</p>}
        </form>
      </section>

      <SampleStrip
        theme={theme}
        className={s.deskStrip}
        event={{ id: "", coupleNames: names || "Aarav & Priya", date, city: "", theme, maxPhotos: MAX_PHOTOS }}
      />

      {booths.length > 0 && (
        <section className={s.booths}>
          <h2>Your booths</h2>
          <ul>
            {booths.map((b) => (
              <li key={b.id}>
                <div>
                  <b>{b.coupleNames}</b>
                  <span>{[formatDate(b.date), b.city, `${b.maxPhotos} photos`].filter(Boolean).join(", ")}</span>
                </div>
                <a className={s.secondary} href={`https://wa.me/?text=${encodeURIComponent(message(b))}`} target="_blank" rel="noreferrer">Send to couple</a>
                <a className={s.secondary} href={hostLink(b)} target="_blank" rel="noreferrer">Open</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
