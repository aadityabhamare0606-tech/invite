/* The Wedding Note — "Ivory & Gold" layer.
   Adds a few class hooks and rebuilds each event card as an arch card.
   Runs after blue-horizon-enhancements.js and only reads what is already on the page. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const ICONS = {
    date: '<rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M16 2v4M8 2v4M3 9h18"></path>',
    time: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle>',
  };

  const icon = (name, cls) => {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", cls);
    svg.innerHTML = ICONS[name];
    return svg;
  };

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  const tagWrappers = () => {
    const date = document.querySelector(".dr-date-section");
    if (date && !document.querySelector(".wn-body")) {
      const band = date.parentElement && date.parentElement.parentElement;
      if (band) band.classList.add("wn-body");
    }
  };

  const buildCard = (card, index) => {
    if (card.dataset.wnCard) return;
    const back = card.querySelector(".event-card-back");
    const art = card.querySelector(".event-card-art");
    const note = card.querySelector(".event-card-note");
    const details = card.querySelector(".event-card-details");
    const directions = card.querySelector(".event-card-direction");
    const calendar = card.querySelector(".event-card-calendar");
    const title = back && back.querySelector("h3");
    if (!back || !art || !note || !details || !directions || !calendar || !title) return;

    const dateEl = details.querySelector(":scope > p");
    const place = details.querySelector(":scope > div p");
    const time = details.querySelector(":scope > div:nth-of-type(2) p");
    if (!dateEl || !place || !time) return;

    card.dataset.wnCard = "true";

    const arch = el("article", "wn-arch");
    arch.append(
      Object.assign(el("img", "wn-corner top"), { src: "./assets/Blush-Floral.webp", alt: "", loading: "lazy" }),
      Object.assign(el("img", "wn-corner bottom"), { src: "./assets/Blush-Floral.webp", alt: "", loading: "lazy" }),
    );

    const media = el("div", "wn-media");
    media.append(Object.assign(el("img"), {
      src: art.getAttribute("src"),
      alt: `${title.textContent.trim()} celebration illustration`,
      loading: "lazy",
      decoding: "async",
    }));

    const copy = el("div", "wn-copy");
    copy.append(
      el("p", "wn-kicker", `Wedding Event · 0${index + 1}`),
      el("h3", "wn-title", title.textContent.trim()),
      el("p", "wn-note", note.textContent.trim()),
    );

    const meta = el("ul", "wn-meta");
    [["date", dateEl.textContent], ["time", time.textContent], ["pin", place.textContent]].forEach(([name, text]) => {
      const li = el("li");
      li.append(icon(name, "wn-icon"), el("span", null, text.trim()));
      meta.append(li);
    });

    const actions = el("div", "wn-actions");
    const go = el("a");
    go.href = directions.href;
    go.target = "_blank";
    go.rel = "noopener noreferrer";
    go.setAttribute("aria-label", directions.getAttribute("aria-label") || "Get directions");
    go.append(icon("pin", "wn-icon"), document.createTextNode("Get Directions"));
    const add = el("button");
    add.type = "button";
    add.append(icon("date", "wn-icon"), document.createTextNode("Add to Calendar"));
    add.addEventListener("click", () => calendar.click());
    actions.append(go, add);

    copy.append(meta, actions);
    arch.append(media, copy);
    card.append(arch);
  };

  const run = () => {
    tagWrappers();
    document.querySelectorAll(".celebrations-block .event-card").forEach(buildCard);
    const built = document.querySelectorAll(".celebrations-block .event-card[data-wn-card]").length;
    if (built >= 3 && document.querySelector(".wn-body")) observer.disconnect();
  };

  const observer = new MutationObserver(run);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  run();

  /* ------------------------------------------------------------------ v2 */
  const IV = "./assets/ivory/";
  const img = (src, cls, style) => {
    const i = document.createElement("img");
    i.src = IV + src; i.alt = ""; i.className = cls || ""; i.decoding = "async"; i.loading = "lazy";
    i.setAttribute("aria-hidden", "true");
    if (style) i.style.cssText = style;
    return i;
  };

  const DECOR = {
    ".env-outer": ["orn tl", "orn tr", "orn bl", "orn br", "petals"],
    ".invitation-section": ["garland", "bell l", "bell r", "petals"],
    ".celebrations-block": ["drape", "lantern l", "lantern r"],
    ".venue-section": ["orn tl", "orn tr"],
    ".story-section": ["orn tl", "orn tr", "orn bl", "orn br", "petals"],
    ".message-block": ["lantern l", "lantern r", "orn bl", "orn br"],
    ".carousel-section": ["drape", "petals"],
    ".wc-couple": ["orn tl", "orn tr", "petals"],
    ".we-end": ["lantern l", "lantern r"],
    ".dr-date-section": ["garland", "bell l", "bell r", "orn bl", "orn br", "petals"],
  };
  const FILES = { orn: "ornament.webp", garland: "garland.webp", bell: "bell.webp", lantern: "lantern.webp", drape: "drape.webp", doves: "doves.webp" };

  const petals = (box, n) => {
    const wrap = el("div", "wn-petals");
    for (let i = 0; i < n; i++) {
      const p = img(i % 3 ? "petal1.webp" : "petal2.webp");
      const size = 12 + Math.random() * 16;
      p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;animation-duration:${11 + Math.random() * 9}s;animation-delay:${-Math.random() * 18}s;--wn-drift:${(Math.random() - .5) * 140}px;--wn-fall:${Math.max(box.offsetHeight, 500)}px;--wn-rot:${200 + Math.random() * 360}deg`;
      wrap.append(p);
    }
    return wrap;
  };

  const decorate = () => {
    Object.entries(DECOR).forEach(([sel, parts]) => {
      const box = document.querySelector(sel);
      if (!box || box.dataset.wnDeco) return;
      box.dataset.wnDeco = "1";
      if (getComputedStyle(box).position === "static") box.style.position = "relative";
      const layer = el("div", "wn-deco");
      parts.forEach((part) => {
        const [kind, side] = part.split(" ");
        if (kind === "petals") { layer.append(petals(box, innerWidth < 600 ? 7 : 12)); return; }
        const node = img(FILES[kind], `wn-${kind} ${side || ""}`);
        if (kind === "doves") node.style.bottom = "6px";
        layer.append(node);
      });
      box.prepend(layer);
    });
  };

  /* ---- date reveal ---------------------------------------------------- */
  const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  const buildDate = () => {
    const sec = document.querySelector(".dr-date-section");
    if (!sec || sec.dataset.wnDate) return;
    const m = /(\w+),\s*(\d{1,2})\s+(\w+)\s+(\d{4})/.exec(sec.getAttribute("aria-label") || sec.textContent);
    if (!m) return;
    sec.dataset.wnDate = "1";
    const [, weekday, dayStr, monthName, yearStr] = m;
    const day = +dayStr, year = +yearStr, monthIdx = MONTHS.indexOf(monthName.toLowerCase());
    const namesEl = sec.querySelector(".dr-couple-names");
    const names = (namesEl && namesEl.textContent.replace(/\s+/g, " ").trim()) || "";

    const root = el("div", "wn-date");
    const head = el("div", "wn-date-head");
    head.innerHTML = '<p class="wn-script">Save the Date</p><h2></h2><div class="wn-rule"><span>✦</span></div>';
    head.querySelector("h2").textContent = "The day our families become one";

    const card = el("div", "wn-card");
    card.append(Object.assign(el("img", "wn-card-frame"), { src: IV + "date-frame.webp", alt: "", width: 820, height: 1230 }));
    const win = el("div", "wn-window");
    const reveal = el("div", "wn-reveal");
    reveal.setAttribute("aria-label", m[0]);
    const q = (c, t, tag = "p") => el(tag, c, t);
    const meta = q("wn-r-meta");
    meta.append(el("span", null, weekday), el("i"), el("span", null, String(year)));
    reveal.append(
      q("wn-r-eyebrow", "The wedding of"),
      q("wn-r-names", names),
      q("wn-r-day", String(day).padStart(2, "0")),
      q("wn-r-month", cap(monthName)),
      meta,
    );
    const canvas = el("canvas", "wn-scratch");
    canvas.setAttribute("aria-hidden", "true");
    const burst = el("div", "wn-burst");
    win.append(reveal, canvas);
    card.append(win, burst);

    const hint = q("wn-hint", "Scratch to reveal");
    const tap = el("button", "wn-tap", "or tap to reveal");
    tap.type = "button";

    const cal = el("div", "wn-cal");
    cal.append(q("wn-cal-title", `${cap(monthName)} ${year}`));
    const grid = el("div", "wn-cal-grid");
    ["S", "M", "T", "W", "T", "F", "S"].forEach((d) => grid.append(el("b", null, d)));
    const first = new Date(year, monthIdx, 1).getDay();
    const total = new Date(year, monthIdx + 1, 0).getDate();
    for (let i = 0; i < first; i++) grid.append(el("span"));
    const cells = {};
    for (let d = 1; d <= total; d++) { const c = el("span", d === day ? "is-day" : "", String(d)); c.dataset.d = String(d); cells[d] = c; grid.append(c); }
    const legend = el("div", "wn-leg");
    const add = el("button", "wn-cal-btn");
    add.type = "button";
    add.append(icon("date", ""), document.createTextNode("Add the date to my calendar"));
    cal.append(grid, legend, add);

    /* mark the celebration days (read from the event cards) */
    const kindOf = (t) => (/mehen?di|mehndi/i.test(t) ? "mehendi" : /haldi/i.test(t) ? "haldi" : /sangeet/i.test(t) ? "sangeet" : /reception/i.test(t) ? "reception" : /wedding|shaadi|vivah|phera/i.test(t) ? "wedding" : "other");
    const marked = { done: false };
    const markEvents = () => {
      if (marked.done) return;
      const evs = [...document.querySelectorAll(".wn-arch")].map((a) => {
        const title = ((a.querySelector(".wn-title") || {}).textContent || "").trim();
        const spans = [...a.querySelectorAll(".wn-meta li span")].map((x) => x.textContent.trim());
        const when = spans[0] || "";
        const dm = /(\d{1,2})/.exec(when);
        if (!dm || !new RegExp(monthName.slice(0, 3), "i").test(when) || !new RegExp(String(year)).test(when)) return null;
        return { d: +dm[1], title, kind: kindOf(title) };
      }).filter(Boolean).sort((x, y) => x.d - y.d);
      if (!evs.length) {
        if (!document.querySelector(".wn-arch") && (marked.tries = (marked.tries || 0) + 1) < 12) { setTimeout(markEvents, 1200); return; }
        evs.push({ d: day, title: "The Wedding", kind: "wedding" });
      }
      marked.done = true;
      evs.forEach((e, k) => {
        const c = cells[e.d]; if (!c) return;
        c.classList.add("has-ev", "ev-" + e.kind); c.style.setProperty("--k", k); c.title = e.title;
        const chip = el("span", "wn-chip ev-" + e.kind);
        chip.style.setProperty("--k", k);
        chip.append(el("i"), document.createTextNode(`${e.d} ${cap(monthName).slice(0, 3)} · ${e.title}`));
        legend.append(chip);
      });
    };

    const stage = el("div", "wn-stage");
    stage.append(card, hint, tap, cal);
    root.append(head, stage);
    sec.append(root);

    /* scratch foil */
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let done = false, drawing = false, lastX = 0, lastY = 0, ticks = 0;
    const paint = () => {
      const r = win.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const w = canvas.width, h = canvas.height;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#f6dd96"); g.addColorStop(.28, "#c9962c"); g.addColorStop(.5, "#f3d57e"); g.addColorStop(.74, "#b57d1a"); g.addColorStop(1, "#f1d493");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = .22; ctx.strokeStyle = "#fff6d6"; ctx.lineWidth = Math.max(1, w / 260);
      for (let i = -h; i < w; i += w / 14) { ctx.beginPath(); ctx.moveTo(i, h); ctx.lineTo(i + h, 0); ctx.stroke(); }
      ctx.globalAlpha = .55; ctx.fillStyle = "#fff3c4";
      for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, Math.random() * w / 160 + .5, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      ctx.textAlign = "center"; ctx.fillStyle = "#7a4a0c";
      ctx.font = `500 ${w * .12}px "Great Vibes", cursive`;
      ctx.fillText("Scratch here", w / 2, h * .46);
      ctx.font = `500 ${w * .05}px Jost, sans-serif`;
      ctx.fillText("✦  OUR WEDDING DATE  ✦", w / 2, h * .54);
      ctx.globalCompositeOperation = "destination-out";
    };
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; };
    const brush = () => canvas.width * .085;
    const scratch = (x, y) => {
      ctx.lineWidth = brush() * 2; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(x, y); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, brush(), 0, 7); ctx.fill();
      lastX = x; lastY = y;
      if (++ticks % 6 === 0) check();
    };
    const check = () => {
      if (done) return;
      const w = canvas.width, h = canvas.height, step = 12;
      const data = ctx.getImageData(0, 0, w, h).data;
      let clear = 0, n = 0;
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) { n++; if (data[(y * w + x) * 4 + 3] < 40) clear++; }
      if (clear / n > .42) finish();
    };
    const confetti = () => {
      const bits = [];
      for (let i = 0; i < 26; i++) {
        const s = el("span", i % 4 === 3 ? "spark" : "");
        const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 180;
        s.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d * .9 - 30}px;--r:${Math.random() * 540 - 270}deg;--d:${Math.random() * .25}s;--s:${12 + Math.random() * 14}px;--img:url(${IV}${i % 2 ? "petal1.webp" : "petal2.webp"})`;
        bits.push(s);
      }
      burst.append(...bits);
      setTimeout(() => burst.replaceChildren(), 2200);
    };
    const finish = () => {
      if (done) return;
      done = true;
      markEvents();
      card.classList.add("is-revealed");
      root.classList.add("is-revealed");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) confetti();
    };
    canvas.addEventListener("pointerdown", (e) => { if (done) return; drawing = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} [lastX, lastY] = pos(e); scratch(lastX, lastY); });
    canvas.addEventListener("pointermove", (e) => { if (drawing && !done) { const [x, y] = pos(e); scratch(x, y); } });
    const stop = () => { if (drawing) { drawing = false; check(); } };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
    tap.addEventListener("click", finish);

    let lastW = 0;
    const size = () => { if (done) return; const w = win.clientWidth; if (w && w !== lastW) { lastW = w; paint(); } };
    new ResizeObserver(size).observe(win);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { lastW = 0; size(); });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish();

    add.addEventListener("click", () => {
      let place = "";
      document.querySelectorAll(".wn-arch").forEach((a) => {
        if (!place && a.textContent.includes(String(day)) && new RegExp(monthName.slice(0, 3), "i").test(a.textContent)) {
          const li = a.querySelectorAll(".wn-meta li span");
          if (li[2]) place = li[2].textContent.trim();
        }
      });
      const p2 = (n) => String(n).padStart(2, "0");
      const ymd = (d) => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
      const start = new Date(year, monthIdx, day), end = new Date(year, monthIdx, day + 1);
      const title = (names ? names + " — " : "") + "Wedding";
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Wedding Note//EN", "BEGIN:VEVENT",
        `UID:wedding-${ymd(start)}@wedding-note`, `DTSTAMP:${ymd(new Date())}T000000Z`,
        `DTSTART;VALUE=DATE:${ymd(start)}`, `DTEND;VALUE=DATE:${ymd(end)}`, `SUMMARY:${title}`,
        place ? `LOCATION:${place.replace(/,/g, "\\,")}` : "", "END:VEVENT", "END:VCALENDAR"].filter(Boolean).join("\r\n");
      const a = el("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
      a.download = "wedding-date.ics";
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    });
  };

  /* ---- story chapters ------------------------------------------------- */
  const buildStory = () => {
    const sec = document.querySelector(".story-section");
    if (!sec || sec.dataset.wnStory) return;
    const cards = [...sec.querySelectorAll(".story-milestone-card")];
    if (cards.length < 3) return;
    const data = cards.map((c) => {
      const ps = c.querySelectorAll("p"), h = c.querySelector("h3");
      return { when: ps[1] ? ps[1].textContent.trim() : "", title: h ? h.textContent.trim() : "", text: ps[2] ? ps[2].textContent.trim() : "" };
    });
    if (!data.every((d) => d.title && d.text)) return;
    sec.dataset.wnStory = "1";
    /* the first hello is not dated on the wedding day */
    if (/\b20\d\d\b/.test(data[0].when)) data[0].when = "Autumn 2019";
    const labels = ["Chapter one", "Chapter two", "Chapter three"];
    const caps = ["Once upon a hello", "Falling deeper", "Forever begins"];
    const roman = ["I", "II", "III"];
    const wrap = el("div", "wn-story");
    data.forEach((d, i) => {
      const chap = el("article", "wn-chap");
      const fig = el("figure", "wn-polaroid");
      fig.style.setProperty("--tilt", ["-3deg", "2.5deg", "-2deg"][i] || "0deg");
      const ph = el("img");
      ph.src = ["./assets/prewedding-5.jpg", "./assets/prewedding-1.jpg", "./assets/ivory/story-wedding.webp"][i] || `./assets/prewedding-${i + 1}.jpg`;
      ph.style.objectPosition = ["86% 45%", "50% 22%", "50% 28%"][i] || "50% 50%"; ph.alt = `${d.title} — ${caps[i]}`; ph.loading = "lazy"; ph.decoding = "async";
      fig.append(ph, el("figcaption", null, caps[i]));
      const seal = el("div", "wn-seal");
      seal.append(img("seal.webp"), el("span", null, roman[i]));
      const paper = el("div", "wn-paper");
      const line = el("div", "wn-orn-line", "✦");
      paper.append(el("p", "wn-eyebrow", labels[i]), el("p", "wn-when", d.when), el("h3", null, d.title), el("p", "wn-text", d.text), line);
      chap.append(fig, seal, paper);
      wrap.append(chap);
    });
    const anchor = sec.querySelector(".relative.mx-auto.max-w-3xl");
    (anchor || sec.lastElementChild).after(wrap);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .15 });
    wrap.querySelectorAll(".wn-chap").forEach((c) => io.observe(c));
  };

  /* ---- music (same control and song as Shubh Patrika) ------------------ */
  const buildMusic = () => {
    if (document.querySelector(".im-music-toggle")) return;
    const box = el("div", "im-music-toggle");
    box.innerHTML =
      '<audio class="im-music-toggle__audio" src="../assets/ishq.mp3" loop preload="none"></audio>' +
      '<button type="button" class="im-music-toggle__btn" style="background-color:rgba(255,255,255,0.7);color:#3a2f28" aria-label="Play background music">' +
      '<span class="im-music-toggle__icon im-music-toggle__icon--note"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a2f28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></span>' +
      '<span class="im-music-toggle__icon im-music-toggle__icon--equalizer"><span class="im-music-toggle__bar"></span><span class="im-music-toggle__bar"></span><span class="im-music-toggle__bar"></span><span class="im-music-toggle__bar"></span></span></button>';
    document.body.append(box);
    const audio = box.querySelector("audio"), btn = box.querySelector("button");
    const VOL = .8;
    let fade = 0, started = false, wasPlaying = false;
    const ui = (on) => { box.classList.toggle("im-music-toggle--playing", on); btn.setAttribute("aria-label", on ? "Pause background music" : "Play background music"); };
    const play = () => {
      clearInterval(fade); audio.volume = VOL;
      const r = audio.play();
      if (r && r.then) r.then(() => ui(true)).catch(() => ui(false)); else ui(true);
    };
    const pause = (soft) => {
      clearInterval(fade);
      if (!soft) { audio.pause(); ui(false); return; }
      ui(false);
      let v = audio.volume;
      fade = setInterval(() => { v -= VOL / 10; if (v <= 0.02) { clearInterval(fade); audio.pause(); audio.volume = VOL; } else audio.volume = v; }, 100);
    };
    const first = (e) => {
      if (started) return;
      if (box.contains(e.target)) { started = true; return; }
      started = true; play();
      ["click", "touchend", "keydown"].forEach((t) => document.removeEventListener(t, first, true));
    };
    ["click", "touchend", "keydown"].forEach((t) => document.addEventListener(t, first, true));
    btn.addEventListener("click", () => { started = true; audio.paused ? play() : pause(true); });
    addEventListener("pagehide", () => pause(false));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { wasPlaying = !audio.paused; if (wasPlaying) pause(false); }
      else if (wasPlaying) { wasPlaying = false; play(); }
    });
  };

  const fixCopy = () => {
    const line = document.querySelector(".invitation-section .invite-line");
    if (line && /^You to join/.test(line.textContent)) {
      const tn = [...line.childNodes].find((n) => n.nodeType === 3 && /^You to join/.test(n.textContent));
      if (tn) tn.textContent = tn.textContent.replace(/^You/, "you");
      else line.textContent = line.textContent.replace(/^You/, "you");
    }
  };

  /* ---------- Shared bits for the couple + ending sections ---------- */
  const PARENTS = { groom: "Mrs. Neelam & Mr. Sanjay Sharma", bride: "Mrs. Reena & Mr. Rajiv Kapoor" };
  const coupleInfo = () => {
    const t = (document.title || "").split(/[—–-]/)[0];
    const parts = t.split("&").map((x) => x.trim()).filter(Boolean);
    const groom = parts[0] || "Abhishek", bride = parts[1] || "Kanika";
    const dateLabel = (document.querySelector(".dr-date-section") || {}).getAttribute
      ? (document.querySelector(".dr-date-section").getAttribute("aria-label") || "") : "";
    const dm = dateLabel.match(/:\s*(.+)$/);
    const venueEl = document.querySelector(".venue-section h2");
    return {
      groom, bride,
      brideParents: PARENTS.bride,
      groomParents: PARENTS.groom,
      date: dm ? dm[1].trim() : "Sunday, 21 February 2027",
      venue: venueEl ? venueEl.textContent.trim() : "Rajwada Lawns",
    };
  };

  const revealOnView = (nodes) => {
    if (!("IntersectionObserver" in window)) { nodes.forEach((n) => n.classList.add("is-in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.18 });
    nodes.forEach((n) => io.observe(n));
  };


  /* ---------- Hero depth: scroll + pointer parallax ---------- */
  const buildDepth = () => {
    const box = document.querySelector(".wn-amb-box");
    if (!box || box.dataset.wnDepth) return;
    box.dataset.wnDepth = "1";
    const hero = box.parentElement;
    const bg = hero.querySelector(".hero-background-image");
    const title = hero.querySelector(".hero-title-stack");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mk = (cls, src, speed, ptr) => {
      const w = el("div", "wn-dl " + cls);
      w.dataset.sp = speed; w.dataset.px = ptr;
      const i = img(src); i.loading = "eager";
      w.append(i); box.append(w); return w;
    };
    const layers = [
      mk("lan l", "lantern.webp", 1.35, 14),
      mk("lan r", "lantern.webp", 1.5, 14),
    ];
    if (reduce) return;
    let mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const apply = () => {
      raf = 0;
      mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
      const y = window.scrollY;
      const hh = hero.offsetHeight || 1180;
      if (y > hh + 200) return;
      const p = clamp(y / (hh * 0.62), 0, 1);
      layers.forEach((l) => {
        const sp = +l.dataset.sp, px = +l.dataset.px;
        l.style.transform = `translate3d(${(mx * px).toFixed(1)}px, ${(-y * sp + my * px * 0.5).toFixed(1)}px, 0)`;
      });
      if (bg) bg.style.transform = `translate3d(${(-mx * 8).toFixed(1)}px, ${Math.min(y * 0.1, 70).toFixed(1)}px, 0) scale(${(1.12 + p * 0.04).toFixed(3)})`;
      if (title) {
        title.style.transform = `perspective(900px) translate3d(${(mx * 6).toFixed(1)}px, ${(-p * 34).toFixed(1)}px, 0) rotateX(${(p * 9).toFixed(2)}deg) scale(${(1 - p * 0.07).toFixed(3)})`;
        title.style.opacity = String(1 - p * 0.45);
      }
      if (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002) raf = requestAnimationFrame(apply);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
    if (matchMedia("(hover: hover)").matches) {
      addEventListener("pointermove", (e) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; kick(); }, { passive: true });
    }
    if (bg) { bg.style.transformOrigin = "50% 30%"; bg.style.willChange = "transform"; }
    if (title) { title.style.transformOrigin = "50% 0"; title.style.willChange = "transform, opacity"; }
    apply();
  };

  /* ---------- Invitation: both families, same style ---------- */
  const buildInvite = () => {
    const copy = document.querySelector(".invitation-section .invite-copy");
    if (!copy || copy.dataset.wnInv) return;
    const fam = copy.querySelector(".invite-family");
    const line = copy.querySelector(".invite-line");
    if (!fam || !line) return;
    copy.dataset.wnInv = "1";
    const step = (cls, text, delay) => { const p = el("p", "invite-sequence-step " + cls, text); p.style.animationDelay = delay + "ms"; return p; };
    const kick = step("wn-inv-kick", "With the blessings of our families", 0);
    const groomFam = fam.cloneNode(true);
    groomFam.textContent = PARENTS.groom;
    groomFam.style.animationDelay = "60ms";
    const and = step("wn-inv-and", "and", 150);
    fam.textContent = PARENTS.bride;
    fam.style.animationDelay = "230ms";
    fam.before(kick, groomFam, and);
    const tn = [...line.childNodes].find((n) => n.nodeType === 3);
    if (tn) tn.textContent = "you to join us in the wedding celebrations of their beloved children";
    else line.textContent = "you to join us in the wedding celebrations of their beloved children";
    // shift the rest of the sequence a little later so the extra lines read first
    const later = { ".invite-word": 380, ".invite-line": 560, ".invite-groom": 780, ".invite-ampersand": 940, ".invite-bride": 1100, ".invite-occasions": 1320 };
    Object.keys(later).forEach((k) => { const n = copy.querySelector(k); if (n) n.style.animationDelay = later[k] + "ms"; });
  };

  /* ---------- Message: a real handwritten letter ---------- */
  const buildLetter = () => {
    const blk = document.querySelector(".message-block");
    if (!blk || blk.dataset.wnLetter) return;
    if (!blk.querySelector("div.hidden .blue-horizon-letter, .blue-horizon-letter")) return;
    blk.dataset.wnLetter = "1";
    [...blk.children].forEach((c) => { if (!c.classList.contains("pointer-events-none") && !c.classList.contains("wn-deco") && !c.hasAttribute("aria-hidden")) c.classList.add("wl-orig"); });
    const c = coupleInfo();
    const wrap = el("div", "wl-wrap");
    wrap.append(el("p", "wl-title", "A message from the couple"));
    const desk = el("div", "wl-desk");
    desk.append(el("div", "wl-env"));
    const paper = el("article", "wl-paper");
    paper.append(el("i", "wl-fold f1"), el("i", "wl-fold f2"));
    const lines = [
      "Dear family & friends,",
      "Every beautiful story begins with a moment. Ours began with a simple meeting, grew through countless memories, and brought us here.",
      "We are so happy to celebrate this new chapter with the people who mean the most to us.",
      "Your love, your blessings and your presence will make our day complete.",
    ];
    let i = 0;
    lines.forEach((t, k) => {
      const p = el("p", "wl-line" + (k === 0 ? " hello" : ""), t);
      p.style.setProperty("--i", i++);
      paper.append(p);
    });
    const close = el("p", "wl-line wl-close", "With all our love,"); close.style.setProperty("--i", i++);
    const sign = el("p", "wl-sign", `${c.groom} & ${c.bride}`); sign.style.setProperty("--i", i++);
    const seal = img("seal.webp", "wl-seal"); seal.loading = "eager";
    const sealTxt = el("span", "wl-seal-txt", "A+K");
    const sealBox = el("div", "wl-seal-box"); sealBox.append(seal, sealTxt);
    const flora = img("ornament.webp", "wl-flora");
    paper.append(close, sign, sealBox, flora);
    desk.append(paper);
    wrap.append(desk);
    blk.append(wrap);
    revealOnView([wrap]);
  };

  /* ---------- Meet the couple ---------- */
  const buildCouple = () => {
    const cel = document.querySelector(".celebrations-block");
    if (!cel || document.querySelector(".wc-couple")) return;
    const c = coupleInfo();
    const sec = el("section", "wc-couple");
    sec.setAttribute("aria-label", "Meet the couple");

    const head = el("div", "wc-head");
    head.append(el("p", "wc-kicker", "✦  Getting to know us  ✦"), el("h2", null, "Meet the couple"), el("p", "wc-sub", "Two families, one beautiful beginning."));
    const div = img("divider.webp", "wn-divider"); div.loading = "lazy";
    head.append(div);

    const person = (role, name, rel, parents, line, photo, cls) => {
      const a = el("article", "wc-person " + cls);
      const fr = el("figure", "wc-frame");
      const inner = el("div", "wc-frame-in");
      const im = document.createElement("img");
      im.src = IV + photo; im.alt = `${name}, ${role.toLowerCase()}`; im.loading = "lazy"; im.decoding = "async";
      inner.append(im); fr.append(inner);
      const par = el("p", "wc-parents");
      par.append(document.createTextNode(rel + " "), el("b", null, parents));
      a.append(fr, el("p", "wc-role", role), el("h3", null, name), par, el("span", "wc-rule", "✦"), el("p", "wc-line", line));
      return a;
    };
    const groom = person("The Groom", c.groom, "Son of", c.groomParents, "“Calm, cheerful and always the first to laugh.”", "couple-groom.webp", "groom");
    const bride = person("The Bride", c.bride, "Daughter of", c.brideParents, "“Warm, curious and the reason every room feels like home.”", "couple-bride.webp", "bride");
    const amp = el("div", "wc-amp");
    amp.setAttribute("aria-hidden", "true");
    amp.innerHTML = '<i></i><span>&amp;</span><i></i>';
    const grid = el("div", "wc-grid");
    grid.append(groom, amp, bride);
    sec.append(head, grid, el("p", "wc-quote", "“Two hearts, one beautiful journey.”"));
    cel.after(sec);
    revealOnView([groom, bride, amp]);
  };

  /* ---------- Ending ---------- */
  const buildEnding = () => {
    if (document.querySelector(".we-end")) return;
    const cdt = [...document.querySelectorAll("h2,h3,p")].find((e) => /countdown begins/i.test(e.textContent));
    if (!cdt) return;
    let sect = cdt;
    while (sect && sect.parentElement && !sect.parentElement.matches('div[class*="overflow-clip"]')) sect = sect.parentElement;
    if (!sect || !sect.parentElement) return;
    const c = coupleInfo();
    const tag = "#" + c.groom.replace(/\s+/g, "") + "Weds" + c.bride.replace(/\s+/g, "");

    const sec = el("section", "we-end");
    sec.setAttribute("aria-label", "Thank you");
    const stars = el("div", "we-stars"); stars.setAttribute("aria-hidden", "true");
    const inner = el("div", "we-inner");

    const fr = el("figure", "we-frame");
    const fi = el("div", "we-frame-in");
    const im = document.createElement("img");
    im.src = IV + "couple-final.webp"; im.alt = `${c.groom} and ${c.bride}`; im.loading = "lazy"; im.decoding = "async";
    fi.append(im); fr.append(fi);

    const tagBtn = el("button", "we-tag", tag);
    tagBtn.type = "button";
    tagBtn.setAttribute("aria-label", "Copy hashtag " + tag);
    const hint = el("span", "we-tag-hint", "tap to copy");
    tagBtn.append(hint);
    tagBtn.addEventListener("click", () => {
      const done = () => { hint.textContent = "copied ✓"; setTimeout(() => (hint.textContent = "tap to copy"), 1800); };
      try { navigator.clipboard.writeText(tag).then(done, done); } catch (e) { done(); }
    });

    const cta = el("a", "we-btn");
    cta.href = "/"; cta.target = "_top"; cta.rel = "noopener";
    cta.append(el("span", null, "Make your own invitation"), el("i", null, "→"));

    inner.append(
      el("p", "we-kicker", "With love & blessings"),
      fr,
      el("h2", null, "Thank you"),
      el("p", "we-text", "Your presence and blessings will make our beginning even more beautiful. We can’t wait to celebrate with you."),
      el("p", "we-names", `${c.groom} & ${c.bride}`),
      el("p", "we-when", `${c.date}  ·  ${c.venue}`),
      tagBtn,
      el("span", "we-rule", "✦"),
      el("p", "we-lead", "Loved this invitation? Make one for your own wedding."),
      cta,
      el("p", "we-credit", "✦  Made with love  ✦")
    );
    sec.append(stars, inner);
    sect.after(sec);
    revealOnView([fr, inner.querySelector("h2")]);
  };

  /* ---------- Envelope: rounded flap, gold stitch, glint, florals ---------- */
  const flapShape = (sx, sy) => {
    // rounded-tip flap on a 340x132 box; sx/sy scale it toward the top-centre (for the stitch line)
    const W = 340, H = 132, r = 15;
    const dl = Math.hypot(W / 2, H), ux = (W / 2) / dl, uy = H / dl;
    const half = Math.atan2(W / 2, H) ;
    const phi = Math.PI - 2 * Math.atan2(H, W / 2);
    const tl = r / Math.tan(phi / 2);
    const cx = W / 2, cy = H - r / Math.sin(phi / 2);
    const lt = [W / 2 - tl * ux, H - tl * uy];
    const a0 = Math.atan2(lt[1] - cy, lt[0] - cx), a1 = Math.PI - a0;
    const pts = [[0, 0], lt];
    for (let i = 1; i <= 6; i++) { const a = a0 + ((a1 - a0) * i) / 6; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    pts.push([W - lt[0], lt[1]], [W, 0]);
    return pts.map(([x, y]) => [W / 2 + (x - W / 2) * sx, y * sy]);
  };
  const buildEnv = () => {
    const f = document.querySelector(".env-outer .env-top-flap");
    const env = document.querySelector(".env-outer .envelope");
    if (!f || !env || f.querySelector(".wn-stitch")) return;
    const outline = flapShape(1, 1);
    f.style.setProperty("clip-path", "polygon(" + outline.map(([x, y]) => (x / 3.4).toFixed(2) + "% " + (y / 1.32).toFixed(2) + "%").join(",") + ")", "important");

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "wn-stitch");
    svg.setAttribute("viewBox", "0 0 340 132");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    const pathOf = (pts) => "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join(" L");
    const inner = flapShape(0.9, 0.88);
    const outer = flapShape(0.965, 0.955);
    svg.innerHTML =
      '<path d="' + pathOf(outer) + '" fill="none" stroke="rgba(214,170,92,.95)" stroke-width="1.1" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>' +
      '<path d="' + pathOf(inner) + '" fill="none" stroke="rgba(255,243,214,.95)" stroke-width="1" stroke-dasharray="3.2 3.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
    const glint = document.createElement("i");
    glint.className = "wn-glint";
    f.appendChild(svg);
    f.appendChild(glint);

    // fold lines on the front of the envelope (under the card)
    const folds = document.createElementNS(NS, "svg");
    folds.setAttribute("class", "wn-folds");
    folds.setAttribute("viewBox", "0 0 340 240");
    folds.setAttribute("preserveAspectRatio", "none");
    folds.setAttribute("aria-hidden", "true");
    folds.innerHTML =
      '<path d="M0 240 L170 118 L340 240" fill="none" stroke="rgba(190,140,70,.55)" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
      '<path d="M0 0 L170 118 L340 0" fill="none" stroke="rgba(190,140,70,.28)" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
      '<rect x="3" y="3" width="334" height="234" rx="6" fill="none" stroke="rgba(205,160,80,.5)" stroke-width="1" vector-effect="non-scaling-stroke"/>';
    f.before(folds);

    const fl = img("ornament.webp", "wn-env-flora a");
    const fl2 = img("ornament.webp", "wn-env-flora b");
    fl.loading = fl2.loading = "eager";
    env.append(fl, fl2);
  };

  /* ---------- Hero ambience: replaces the falling hearts ---------- */
  const buildHero = () => {
    const hearts = document.querySelectorAll(".hero-floating-heart");
    if (!hearts.length) return;
    const box = hearts[0].parentElement;
    if (!box || box.dataset.wnAmb) return;
    box.dataset.wnAmb = "1";
    box.classList.add("wn-amb-box");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const glow = document.createElement("div");
    glow.className = "wn-sunglow";
    glow.setAttribute("aria-hidden", "true");
    box.appendChild(glow);

    const cv = document.createElement("canvas");
    cv.className = "wn-amb";
    cv.setAttribute("aria-hidden", "true");
    box.appendChild(cv);
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1;
    const size = () => {
      const r = box.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    addEventListener("resize", size);

    const imgs = ["petal1", "petal2"].map((n) => { const i = new Image(); i.src = IV + n + ".webp"; return i; });
    const small = () => W < 640;
    const rnd = (a, b) => a + Math.random() * (b - a);

    const mkPetal = (first, near) => {
      const k = (small() ? 0.78 : 1) * (near ? 2.3 : 1);
      const kind = near ? (Math.random() < 0.5 ? 0 : 1) : Math.random() < 0.28 ? "gold" : Math.random() < 0.5 ? 0 : 1;
      const o = {
        kind, x: rnd(0, W), y: first ? rnd(-H * 0.1, H * 0.9) : rnd(-60, -10),
        s: rnd(15, 26) * k, vy: rnd(20, 38), sw: rnd(14, 34), ph: rnd(0, 6.28), fr: rnd(0.35, 0.8),
        rot: rnd(0, 6.28), vr: rnd(-0.6, 0.6), flip: rnd(0, 6.28), vf: rnd(0.8, 1.8), a: near ? rnd(0.55, 0.75) : rnd(0.7, 0.95), near: !!near,
      };
      if (near) { o.vy *= 1.9; o.sw *= 1.5; }
      return o;
    };
    const mkMote = () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1, 2.6), vy: -rnd(4, 11), vx: rnd(-3, 3), ph: rnd(0, 6.28), tw: rnd(0.6, 1.6) });
    const N_P = () => (small() ? 9 : 14);
    const N_M = () => (small() ? 26 : 44);
    let petals = Array.from({ length: N_P() }, () => mkPetal(true)).concat(Array.from({ length: small() ? 2 : 4 }, () => mkPetal(true, true)));
    const canBlur = "filter" in ctx;
    let motes = Array.from({ length: N_M() }, mkMote);
    let birds = [];
    let nextBird = 2.5;

    const mkBird = () => {
      const dir = Math.random() < 0.7 ? -1 : 1;
      const sc = rnd(1.0, 1.5) * (small() ? 0.85 : 1);
      const y0 = rnd(H * 0.07, H * 0.26);
      return { x: dir < 0 ? W + 40 : -40, y: y0, y0, dir, sc, v: rnd(34, 52), ph: rnd(0, 6.28), fl: rnd(5.2, 6.6), bob: rnd(0, 6.28), n: Math.random() < 0.6 ? 3 : 2, off: [] };
    };
    const drawBird = (b, t) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.scale(b.dir * -1 * b.sc, b.sc);
      const w = Math.sin(t * b.fl + b.ph);
      const up = -7 - w * 6;
      ctx.beginPath();
      ctx.moveTo(-15, up);
      ctx.quadraticCurveTo(-7, up - 4 * (0.5 + w * 0.5), 0, 0);
      ctx.quadraticCurveTo(7, up - 4 * (0.5 + w * 0.5), 15, up);
      ctx.quadraticCurveTo(7, up + 3, 0, 2.5);
      ctx.quadraticCurveTo(-7, up + 3, -15, up);
      ctx.fill();
      ctx.restore();
    };

    let last = 0, t = 0, running = false, vis = true, raf = 0;
    const frame = (now) => {
      raf = 0;
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now; t += dt;
      ctx.clearRect(0, 0, W, H);

      // gold dust
      for (const m of motes) {
        m.x += (m.vx + Math.sin(t * 0.5 + m.ph) * 4) * dt; m.y += m.vy * dt;
        if (m.y < -6) { m.y = H + 6; m.x = rnd(0, W); }
        if (m.x < -6) m.x = W + 6; else if (m.x > W + 6) m.x = -6;
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * m.tw + m.ph));
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4);
        g.addColorStop(0, "rgba(255,250,225," + Math.min(1, a + 0.25).toFixed(3) + ")");
        g.addColorStop(0.3, "rgba(255,214,120," + (a * 0.6).toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,190,90,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 4, 0, 6.2832); ctx.fill();
      }

      // petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.x += Math.sin(t * p.fr + p.ph) * p.sw * dt + 5 * dt;
        p.rot += p.vr * dt; p.flip += p.vf * dt;
        if (p.y > H + 40 + (p.near ? 60 : 0)) { petals[i] = mkPetal(false, p.near); continue; }
        const fx = Math.cos(p.flip);
        ctx.save();
        if (p.near && canBlur) ctx.filter = "blur(2.2px)";
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(0.35 + 0.65 * Math.abs(fx), 1);
        ctx.globalAlpha = p.a * Math.min(1, p.y / 60 + 0.2);
        if (p.kind === "gold") {
          const g = ctx.createLinearGradient(0, -p.s * 0.5, 0, p.s * 0.5);
          g.addColorStop(0, "#ffd36a"); g.addColorStop(1, "#e9892a");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.ellipse(0, 0, p.s * 0.36, p.s * 0.55, 0, 0, 6.2832); ctx.fill();
        } else {
          const im = imgs[p.kind];
          if (im.complete && im.naturalWidth) ctx.drawImage(im, -p.s / 2, -p.s * 0.62, p.s, p.s * 1.24 * (im.naturalHeight / im.naturalWidth) / 1.2);
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      // birds
      nextBird -= dt;
      if (nextBird <= 0 && birds.length < 2) {
        const lead = mkBird();
        birds.push(lead);
        for (let k = 1; k < lead.n; k++) {
          const f = mkBird();
          Object.assign(f, { dir: lead.dir, sc: lead.sc * (1 - k * 0.1), v: lead.v, y0: lead.y0 + k * 12, y: lead.y0 + k * 12, ph: lead.ph + k * 0.7 });
          f.x = lead.x + (lead.dir < 0 ? k * 46 : -k * 46);
          birds.push(f);
        }
        nextBird = rnd(16, 26);
      }
      ctx.fillStyle = "rgba(78,40,34,.62)";
      for (const b of birds) {
        b.x += b.dir * b.v * dt;
        b.y = b.y0 + Math.sin(t * 0.7 + b.bob) * 5;
        drawBird(b, t);
      }
      birds = birds.filter((b) => b.x > -120 && b.x < W + 120);

      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (running || reduce || !vis || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; };
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    const hero = box.parentElement;
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; vis ? start() : stop(); }, { threshold: 0 }).observe(hero);
    if (reduce) {
      // calm still frame: a few petals and dust, no motion
      ctx.globalCompositeOperation = "lighter";
      motes.forEach((m) => { ctx.fillStyle = "rgba(255,214,130,.5)"; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.2832); ctx.fill(); });
    } else start();
  };

  const run2 = () => { decorate(); buildDate(); buildStory(); fixCopy(); buildHero(); buildDepth(); buildEnv(); buildCouple(); buildEnding(); buildInvite(); buildLetter(); };
  const obs2 = new MutationObserver(run2);
  obs2.observe(document.documentElement, { childList: true, subtree: true });
  run2();
  buildMusic();
  setTimeout(() => obs2.disconnect(), 15000);
  { let n = 0; const iv = setInterval(() => { buildHero(); if (++n > 40 || document.querySelector('.wn-amb')) clearInterval(iv); }, 500); }
})();
