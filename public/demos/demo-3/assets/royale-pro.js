/* Rajwada Royale — design layer v2
   damask backgrounds · ornaments · card frames · scratch-to-reveal date · venue · couple · ending · music.
   Loaded after the demo's own bundle; every builder is idempotent. */
(() => {
  "use strict";
  const A = "./assets/royale/";

  /* ── EDIT PER COUPLE ─────────────────────────────────────────────── */
  const COUPLE = {
    groom: "Rahul", bride: "Namita",
    groomParents: "Mrs. Neelam & Mr. Sanjay Sharma",
    brideParents: "Mrs. Reena & Mr. Rajiv Kapoor",
    venue: "Rajwada Lawns",
    mapQuery: "Rambagh Palace, Jaipur",
    /* real venue photo: a remote image, or a file in assets/royale/ (e.g. "venue-real.webp"). Falls back to venue.webp if it can't load. */
    venueImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Rambagh_Palace_view_from_garden%2C_July_2016.jpg/960px-Rambagh_Palace_view_from_garden%2C_July_2016.jpg",
    venueCredit: "Photo: Wikimedia Commons · CC BY-SA 4.0",
    groomLine: "Calm, kind and always the first to laugh.",
    brideLine: "Warm, bright and the heart of every room.",
    /* the three story chapters: photo (file in ./assets/), focus point, caption; "when" replaces the date line if set */
    story: [
      { photo: "photo-gallery-2.jpg", pos: "50% 42%", cap: "Once upon a hello", when: "Autumn 2019" },
      { photo: "photo-gallery-1.jpg", pos: "50% 40%", cap: "Falling deeper" },
      { photo: "photo-gallery-4.jpg", pos: "50% 55%", cap: "Forever begins" }
    ],
    /* the couple's letter, one string per paragraph */
    letter: [
      "When we look back, it feels as if every road we took was quietly leading us to each other. A simple hello became long conversations, and those conversations became a lifetime of promises.",
      "Our hearts are full today because you have been part of this journey, with your blessings, your laughter and your love. Now we begin the most beautiful chapter of our lives, and there is no one we would rather have beside us than you.",
      "Please come, bless us, and celebrate with us."
    ],
  };
  const NAMES = COUPLE.groom + " & " + COUPLE.bride;

  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const img = (src, c, eager) => { const i = new Image(); i.src = A + src; i.alt = ""; i.className = c || ""; i.decoding = "async"; if (!eager) i.loading = "lazy"; i.setAttribute("aria-hidden", "true"); return i; };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  /* ───────── damask + ornaments on the existing sections ───────── */
  const TONE = {
    ".invitation-section": "rose", ".celebrations-section": "sand",
    ".story-section": "sage", ".message-section": "rose",
    ".photo-section": "sand", ".countdown-section": "blue"
  };
  const DECOR = {
    ".invitation-section": [["rr-garland", "garland.webp"]],
    ".celebrations-section": [["rr-lantern l", "lantern.webp"], ["rr-lantern r", "lantern.webp"], ["rr-orn tl small", "ornament.webp"], ["rr-orn tr small", "ornament.webp"]],
    ".story-section": [["rr-orn tl small", "ornament.webp"], ["rr-orn tr small", "ornament.webp"]],
    ".message-section": [["rr-orn tl small", "ornament.webp"], ["rr-orn br small", "ornament.webp"]],
    ".photo-section": [["rr-orn tl small", "ornament.webp"], ["rr-orn tr small", "ornament.webp"]],
    ".countdown-section": [["rr-orn tl small", "ornament.webp"], ["rr-orn tr small", "ornament.webp"]]
  };
  function sections() {
    for (const sel of Object.keys(TONE)) {
      const sec = document.querySelector(sel);
      if (!sec) continue;
      if (!sec.querySelector(":scope > .rr-pat")) {
        const p = el("div", "rr-pat rr-" + TONE[sel]); p.setAttribute("aria-hidden", "true");
        sec.prepend(p);
      }
      if (!sec.querySelector(":scope > .rr-deco")) {
        const d = el("div", "rr-deco"); d.setAttribute("aria-hidden", "true");
        for (const [cls, src] of DECOR[sel] || []) d.append(img(src, cls));
        sec.prepend(d);
      }
      sec.classList.add("rr-sec");
    }
  }

  function corners(card, cls) {
    if (!card || card.querySelector(":scope > .rr-corner")) return;
    for (const pos of ["tl", "tr", "bl", "br"]) card.append(el("span", "rr-corner " + pos + (cls ? " " + cls : "")));
  }
  function cards() {
    document.querySelectorAll(".celebrations-section .event-card").forEach((c) => corners(c));
    document.querySelectorAll(".story-section .story-sign").forEach((c) => corners(c, "sm"));
    const inv = document.querySelector(".invitation-section > .relative.z-10");
    if (inv) { inv.classList.add("rr-invcard"); corners(inv, "lg"); }
  }
  function kickers() {
    for (const sel of [".celebrations-section", ".story-section", ".message-section", ".photo-section", ".countdown-section"]) {
      const sec = document.querySelector(sel);
      const p = sec && sec.querySelector("p.font-manrope");
      if (p && !p.classList.contains("rr-kick")) p.classList.add("rr-kick");
    }
  }

  /* invitation: type roles, formal block, and a scroll that unrolls */
  let invOpen = false, invDone = false;
  function invite() {
    const sec = document.querySelector(".invitation-section");
    if (!sec) return;
    const ps = sec.querySelectorAll('p[class*="min-h-"]');
    ["rr-inv-lead", "rr-inv-name", "rr-inv-sep", "rr-inv-name"].forEach((c, i) => ps[i] && ps[i].classList.add(...c.split(" ")));
    const inviteP = sec.querySelector(".invite-shimmer");
    if (inviteP && !sec.querySelector(".rr-invite-block")) {
      const host = inviteP.closest(".mb-6") || inviteP.parentElement;
      const blk = el("div", "rr-invite-block");
      blk.innerHTML =
        '<p class="rr-ib-l">Together with their families</p><p class="rr-ib-n"></p>' +
        '<p class="rr-ib-t">request the pleasure of your company<br>at the celebration of their wedding</p>';
      blk.querySelector(".rr-ib-n").innerHTML = COUPLE.groom + ' <i>&amp;</i> ' + COUPLE.bride;
      host.after(blk);
    }
    const card = sec.querySelector(".rr-invcard");
    if (!card) return;
    card.classList.add("rr-scroll");                       /* React can reset className, so re-assert every pass */
    if (invOpen) card.classList.add("rr-open", ...(reduce ? ["rr-instant"] : []));
    if (invDone) card.classList.add("rr-done");
    if (!card.dataset.scroll) {
      card.dataset.scroll = "1";
      card.append(el("i", "rr-rod t"), el("i", "rr-rod b"));
      card.addEventListener("animationend", (e) => { if (e.target === card) { invDone = true; card.classList.add("rr-done"); } });
      const open = () => { invOpen = true; card.classList.add("rr-open"); };
      const synced = !!(window.CSS && CSS.registerProperty);   /* the unroll animates one registered variable so clip + rods stay in step */
      if (reduce || !synced || !("IntersectionObserver" in window)) { card.classList.add("rr-instant"); open(); }
      else {
        const o = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { open(); o.disconnect(); } }, { threshold: .28 });
        o.observe(sec);
        setTimeout(open, 15000);
      }
    }
  }

  /* intro: gold frame + flora behind the envelope, real wax seal */
  function intro() {
    const e = document.getElementById("rjEntrance");
    if (!e) return;
    if (!e.querySelector(":scope > .rr-intro-deco")) {
      const d = el("div", "rr-intro-deco"); d.setAttribute("aria-hidden", "true");
      d.append(el("i", "rr-frame"), el("i", "rr-frame in"));
      for (const c of ["tl", "tr", "bl", "br"]) d.append(el("span", "rr-corner lg " + c));
      d.append(img("ornament.webp", "rr-orn tl", 1), img("ornament.webp", "rr-orn tr", 1), img("ornament.webp", "rr-orn bl", 1), img("ornament.webp", "rr-orn br", 1));
      e.insertBefore(d, e.querySelector(".rj-pre-arch") || e.firstChild);
    }
    for (const sel of [".rj-pre-face", ".rj-pre-flap"]) {
      const t = e.querySelector(sel);
      if (t && !t.querySelector(":scope > .rr-env-pat")) t.prepend(el("i", "rr-env-pat"));
    }
    const card = e.querySelector(".rj-pre-card");
    if (card) corners(card, "sm");
    const seal = e.querySelector(".rj-pre-seal");
    if (seal && !seal.querySelector(".rr-seal-t")) seal.append(el("span", "rr-seal-t", COUPLE.groom[0] + COUPLE.bride[0]));
    const mini = e.querySelector(".rj-pre-miniseal");
    if (mini) { mini.textContent = ""; if (!mini.querySelector("b")) mini.append(el("b", null, COUPLE.groom[0] + COUPLE.bride[0])); }
    const st = e.querySelector(".rj-pre-stamp i");
    if (st) st.textContent = "";
  }

  /* gold-and-wine medallion, drawn in code */
  /* the date card: an ivory-and-gold arch (mehrab) on a wine plate. Window geometry is shared by the frame, clip and foil. */
  const ARCH = { x: 28, y: 28, w: 344, h: 464 };   /* the foil window inside the 400×520 card */
  const flowerSVG = (cx, cy, r, fill) => { let h = `<g transform="translate(${cx} ${cy})">`;
    for (let i = 0; i < 8; i++) h += `<ellipse cy="${-r * .62}" rx="${r * .27}" ry="${r * .5}" transform="rotate(${i * 45})" fill="${fill}" stroke="#7a5416" stroke-width=".6"/>`;
    return h + `<circle r="${r * .24}" fill="#f6dd96" stroke="#8f6724" stroke-width=".8"/></g>`; };
  function archFrame() {
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 400 520"); svg.setAttribute("class", "rk-frame"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<defs><linearGradient id="rkG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4d985"/><stop offset=".35" stop-color="#c8962c"/><stop offset=".55" stop-color="#f9e6a6"/><stop offset="1" stop-color="#b8851f"/></linearGradient>' +
      '<linearGradient id="rkI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#f7ead2"/></linearGradient></defs>' +
      '<rect x="2" y="2" width="396" height="516" rx="26" fill="url(#rkI)" stroke="url(#rkG)" stroke-width="3"/>' +
      '<rect x="12" y="12" width="376" height="496" rx="18" fill="none" stroke="#d9b45a" stroke-width="1" opacity=".75"/>';
    return svg;
  }
  function archRim() {
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 400 520"); svg.setAttribute("class", "rk-rim"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<rect x="28" y="28" width="344" height="464" rx="14" fill="none" stroke="url(#rkG)" stroke-width="3.5"/>';
    return svg;
  }

  /* ───────── SAVE THE DATE — scratch to reveal + calendar ───────── */
  function buildDate() {
    const sec = document.querySelector(".rj-date-section");
    if (sec && sec.dataset.rd) sec.classList.add("rd-sec");
    if (!sec || sec.dataset.rd) return;
    const dayT = (sec.querySelector(".rj-date-day") || {}).textContent, monT = (sec.querySelector(".rj-date-month") || {}).textContent, yrT = (sec.querySelector(".rj-date-year") || {}).textContent;
    if (!dayT || !monT || !yrT) return;
    sec.dataset.rd = "1";
    const day = +dayT, year = +yrT, mi = MONTHS.indexOf(monT.trim().toLowerCase()), monthName = cap(MONTHS[mi] || monT.trim().toLowerCase());
    const weekday = WEEK[new Date(year, mi, day).getDay()];
    sec.classList.add("rd-sec");

    const root = el("div", "rd-date");
    const head = el("div", "rd-head");
    head.innerHTML = '<p class="rd-script">Save the Date</p><h2>The day our families become one</h2><div class="rd-rule"><span>✦</span></div>';
    const card = el("div", "rk-card");
    card.append(archFrame());
    const win = el("div", "rk-window");
    const reveal = el("div", "rk-reveal");
    const meta = el("p", "rk-r-meta"); meta.append(el("span", null, weekday), el("i"), el("span", null, String(year)));
    const lotus = document.createElementNS("http://www.w3.org/2000/svg", "svg"); lotus.setAttribute("viewBox", "-20 -20 40 40"); lotus.setAttribute("class", "rk-lotus"); lotus.innerHTML = flowerSVG(0, 0, 18, "#b8893c");
    reveal.append(lotus, el("p", "rk-r-eyebrow", "The wedding of"), el("p", "rk-r-names", NAMES), el("p", "rk-r-day", String(day).padStart(2, "0")), el("p", "rk-r-month", monthName), meta);
    const canvas = el("canvas", "rk-scratch");
    canvas.tabIndex = 0; canvas.setAttribute("role", "button"); canvas.setAttribute("aria-label", "Scratch the gold foil to reveal the wedding date (press Enter to reveal)");
    const hintDot = el("div", "rk-hint"); hintDot.setAttribute("aria-hidden", "true"); hintDot.append(el("i"));
    const burst = el("div", "rd-burst");
    win.append(reveal, canvas, hintDot); card.append(win, archRim(), burst);

    const cal = el("div", "rd-cal");
    cal.append(el("p", "rd-cal-title", monthName + " " + year));
    const grid = el("div", "rd-cal-grid");
    ["S", "M", "T", "W", "T", "F", "S"].forEach((d) => grid.append(el("b", null, d)));
    const first = new Date(year, mi, 1).getDay(), total = new Date(year, mi + 1, 0).getDate();
    for (let i = 0; i < first; i++) grid.append(el("span"));
    const cells = {};
    for (let d = 1; d <= total; d++) { const c = el("span", d === day ? "is-day" : "", String(d)); cells[d] = c; grid.append(c); }
    const legend = el("div", "rd-leg");
    const add = el("button", "rd-cal-btn"); add.type = "button";
    add.textContent = "Add the date to my calendar";
    cal.append(grid, legend, add);

    const stage = el("div", "rd-stage"); stage.append(card, cal);
    root.append(head, stage);
    sec.append(root);

    const kindOf = (t) => (/mehen?di/i.test(t) ? "mehendi" : /haldi/i.test(t) ? "haldi" : /sangeet/i.test(t) ? "sangeet" : /reception/i.test(t) ? "reception" : "wedding");
    let marked = false;
    const markEvents = () => {
      if (marked) return; marked = true;
      const evs = [...document.querySelectorAll(".event-card")].map((c) => {
        const title = ((c.querySelector(".event-card-title") || {}).textContent || "").trim();
        const when = ((c.querySelector(".event-card-details span") || {}).textContent || "");
        const dm = /(\d{1,2})\s+([A-Za-z]+)/.exec(when);
        if (!dm || dm[2].slice(0, 3).toLowerCase() !== monthName.slice(0, 3).toLowerCase()) return null;
        return { d: +dm[1], title, kind: kindOf(title) };
      }).filter(Boolean);
      if (!evs.some((e) => e.d === day)) evs.push({ d: day, title: "The Wedding", kind: "wedding" });
      evs.sort((a, b) => a.d - b.d).forEach((e, k) => {
        const c = cells[e.d]; if (!c) return;
        c.classList.add("has-ev", "ev-" + e.kind); c.style.setProperty("--k", k);
        const chip = el("span", "rd-chip ev-" + e.kind); chip.style.setProperty("--k", k);
        chip.append(el("i"), document.createTextNode(e.d + " " + monthName.slice(0, 3) + " · " + e.title));
        legend.append(chip);
      });
    };

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let done = false, drawing = false, lastX = 0, lastY = 0, ticks = 0, lastW = 0;
    let mask = [];
    const paint = () => {
      const r = win.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      const w = canvas.width, h = canvas.height;
      ctx.globalCompositeOperation = "source-over"; ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#f3d68a"); g.addColorStop(.3, "#d2a443"); g.addColorStop(.52, "#f7e2a0"); g.addColorStop(.78, "#c4922e"); g.addColorStop(1, "#ecd07c");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const sh = ctx.createLinearGradient(0, h * .15, w, h * .55); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(.5, "rgba(255,255,255,.3)"); sh.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sh; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,246,214,.8)";
      for (let i = 0; i < 34; i++) { ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, Math.random() * w / 150 + .6, 0, 7); ctx.fill(); }
      const data = ctx.getImageData(0, 0, w, h).data; mask = [];
      for (let y = 0; y < h; y += 12) for (let x = 0; x < w; x += 12) mask.push((y * w + x) * 4 + 3);
      ctx.globalCompositeOperation = "destination-out";
    };
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; };
    const brush = () => canvas.width * .085;
    const scratch = (x, y) => {
      ctx.lineWidth = brush() * 2; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(x, y); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, brush(), 0, 7); ctx.fill();
      lastX = x; lastY = y; if (++ticks % 6 === 0) check();
    };
    const check = () => {
      if (done || !mask.length) return;
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let clear = 0;
      for (let k = 0; k < mask.length; k++) if (data[mask[k]] < 40) clear++;
      if (clear / mask.length > .5) finish();
    };
    const confetti = () => {
      const bits = [];
      for (let i = 0; i < 26; i++) {
        const s = el("span", i % 4 === 3 ? "spark" : ""), a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 180;
        s.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d * .9 - 30}px;--r:${Math.random() * 540 - 270}deg;--d:${Math.random() * .25}s;--s:${12 + Math.random() * 14}px;--img:url(${A}${i % 2 ? "petal1.webp" : "petal2.webp"})`;
        bits.push(s);
      }
      burst.append(...bits); setTimeout(() => burst.replaceChildren(), 2200);
    };
    const finish = () => {
      if (done) return; done = true; markEvents();
      card.classList.add("is-revealed"); root.classList.add("is-revealed"); canvas.tabIndex = -1;
      if (!reduce) confetti();
    };
    canvas.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); } });
    canvas.addEventListener("pointerdown", (e) => { if (done) return; card.classList.add("touched"); drawing = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} [lastX, lastY] = pos(e); scratch(lastX, lastY); });
    canvas.addEventListener("pointermove", (e) => { if (drawing && !done) { const [x, y] = pos(e); scratch(x, y); } });
    const stop = () => { if (drawing) { drawing = false; check(); } };
    canvas.addEventListener("pointerup", stop); canvas.addEventListener("pointercancel", stop);
    const size = () => { if (done) return; const w = win.clientWidth; if (w && w !== lastW) { lastW = w; paint(); } };
    new ResizeObserver(size).observe(win);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { lastW = 0; size(); });
    if (reduce) finish();

    add.addEventListener("click", () => {
      const p2 = (n) => String(n).padStart(2, "0"), ymd = (d) => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
      const s = new Date(year, mi, day), e2 = new Date(year, mi, day + 1);
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rajwada Royale//EN", "BEGIN:VEVENT", `UID:wedding-${ymd(s)}@rajwada-royale`, `DTSTAMP:${ymd(new Date())}T000000Z`,
        `DTSTART;VALUE=DATE:${ymd(s)}`, `DTEND;VALUE=DATE:${ymd(e2)}`, `SUMMARY:${NAMES} — Wedding`, `LOCATION:${COUPLE.venue}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = el("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "wedding-save-the-date.ics";
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    });
  }

  /* ───────── VENUE — palace arch + illustrated route map on midnight blue ───────── */
  function mapSVG() {
    return '<svg viewBox="0 0 320 190" class="rv2-svg" role="img" aria-label="Route map to the venue">' +
      '<defs><pattern id="rvG" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14H14M14 0V14" stroke="#e4d6bb" stroke-width=".6" fill="none"/></pattern></defs>' +
      '<rect width="320" height="190" fill="#f4ead6"/><rect width="320" height="190" fill="url(#rvG)"/>' +
      '<path d="M-10 150 C 60 120 90 175 160 150 S 280 110 340 140 L340 200 L-10 200Z" fill="#cfe0ea"/><path d="M-10 150 C 60 120 90 175 160 150 S 280 110 340 140" fill="none" stroke="#b5ccda" stroke-width="2"/>' +
      '<rect x="206" y="20" width="84" height="50" rx="10" fill="#d4e2bd"/><rect x="26" y="26" width="64" height="40" rx="9" fill="#d4e2bd"/>' +
      '<g fill="#eadcc0" stroke="#dccaa5" stroke-width=".8"><rect x="104" y="22" width="34" height="26" rx="3"/><rect x="148" y="22" width="40" height="26" rx="3"/><rect x="104" y="58" width="34" height="22" rx="3"/><rect x="26" y="80" width="38" height="26" rx="3"/><rect x="226" y="86" width="44" height="22" rx="3"/></g>' +
      '<g fill="none" stroke="#fffaf0" stroke-linecap="round"><path d="M0 84H320" stroke-width="9"/><path d="M96 0V150" stroke-width="9"/><path d="M196 0V140" stroke-width="7"/><path d="M0 120C70 110 120 126 200 112S300 96 320 100" stroke-width="6"/></g>' +
      '<g fill="none" stroke="#e8d8b4" stroke-width="1" stroke-dasharray="3 5"><path d="M0 84H320"/><path d="M96 0V150"/></g>' +
      '<path class="rv2-route" d="M30 176 C 60 150 64 98 96 88 S 172 84 196 78 S 240 58 252 52" fill="none" stroke="#8a2a3a" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 8"/>' +
      '<circle cx="30" cy="176" r="6" fill="#fff" stroke="#8a2a3a" stroke-width="3"/>' +
      '<g class="rv2-pin" transform="translate(252 52)"><circle class="rv2-pulse" r="16" fill="#b8893c" opacity=".35"/><path d="M0 0C-12-14-15-21-15-28a15 15 0 0 1 30 0c0 7-3 14-15 28z" transform="translate(0 -2)" fill="#8a2a3a" stroke="#f6dd96" stroke-width="2"/><circle cy="-30" r="6" fill="#f6dd96"/></g>' +
      '<g transform="translate(292 160)" fill="#8a6a2a" font-family="Jost,sans-serif" font-size="9" text-anchor="middle"><circle r="14" fill="#fffaf0" stroke="#d9b45a"/><path d="M0-10L3 0H-3Z" fill="#8a2a3a"/><path d="M0 10L3 0H-3Z" fill="#c9b27a"/><text y="-15" font-size="8">N</text></g></svg>';
  }
  function buildVenue() {
    const sec = document.querySelector(".venue-section");
    if (sec && sec.dataset.rv) sec.classList.add("rv-sec");
    if (!sec || sec.dataset.rv) return;
    sec.dataset.rv = "1"; sec.classList.add("rv-sec");
    const wrap = el("div", "rv2 rr-rev");
    const mapSrc = "https://maps.google.com/maps?q=" + encodeURIComponent(COUPLE.mapQuery) + "&z=15&output=embed";
    wrap.innerHTML =
      '<p class="rv2-k">The gathering place</p><h2 class="rv2-script">Where we celebrate</h2><div class="rd-rule"><span>✦</span></div>' +
      '<div class="rv2-grid"><div class="rv2-photo"><img class="rv2-lan l" alt="" src="' + A + 'lantern.webp"><img class="rv2-lan r" alt="" src="' + A + 'lantern.webp">' +
      '<div class="rv2-pic"><img class="rv2-ph" alt="" decoding="async" referrerpolicy="no-referrer"><span class="rv2-tag">Wedding venue</span></div><p class="rv2-credit"></p></div>' +
      '<div class="rv2-card"><h3 class="rv2-name"></h3><p class="rv2-line">A beautiful place to begin forever.</p>' +
      '<div class="rv2-map"><div class="rv2-mapbg">' + mapSVG() + '</div><iframe class="rv2-frame" title="Map to the venue" loading="lazy" tabindex="-1" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      '<a class="rv2-maplink" target="_blank" rel="noopener" aria-label="Open the venue in Google Maps"><span>Open in Maps ↗</span></a></div>' +
      '<div class="rv2-btns"><a class="rv2-btn main" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/></svg>Get directions</a>' +
      '<button type="button" class="rv2-btn ghost"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg><span>Share location</span></button></div></div></div>';
    wrap.querySelector(".rv2-name").textContent = COUPLE.venue;
    const ph = wrap.querySelector(".rv2-ph"), credit = wrap.querySelector(".rv2-credit");
    credit.textContent = COUPLE.venueCredit || ""; credit.hidden = !COUPLE.venueCredit;
    ph.onerror = () => { ph.onerror = null; ph.src = A + "venue.webp"; credit.hidden = true; };
    ph.src = /^https?:|^\.?\//.test(COUPLE.venueImg) ? COUPLE.venueImg : A + COUPLE.venueImg;
    const fr = wrap.querySelector(".rv2-frame"); fr.addEventListener("load", () => fr.classList.add("is-ready")); fr.src = mapSrc;
    const url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(COUPLE.mapQuery);
    wrap.querySelector(".rv2-btn.main").href = url; wrap.querySelector(".rv2-maplink").href = url;
    const sh = wrap.querySelector(".rv2-btn.ghost");
    sh.addEventListener("click", async () => {
      try { if (navigator.share) await navigator.share({ title: COUPLE.venue, text: "Wedding venue — " + COUPLE.venue, url }); else { await navigator.clipboard.writeText(url); sh.querySelector("span").textContent = "Link copied"; setTimeout(() => (sh.querySelector("span").textContent = "Share location"), 2200); } } catch (_) {}
    });
    sec.append(wrap);
  }

  /* ───────── MEET THE COUPLE ───────── */
  function buildCouple() {
    if (document.querySelector(".rc-sec")) return;
    const story = document.querySelector(".invitation-section");
    if (!story) return;
    const sec = el("section", "rc-sec rr-sec");
    const pat = el("div", "rr-pat rr-sand"); pat.setAttribute("aria-hidden", "true");
    const deco = el("div", "rr-deco"); deco.append(img("ornament.webp", "rr-orn tl small"), img("ornament.webp", "rr-orn br small")); deco.setAttribute("aria-hidden", "true");
    const person = (role, name, photo, line, parents, mark) =>
      `<article class="rc-card rr-rev"><div class="rc-arch"><img alt="${name}" loading="lazy" decoding="async" src="${A}${photo}"></div>` +
      `<div class="rc-seal"><img alt="" src="${A}seal.webp"><span>${mark}</span></div>` +
      `<p class="rc-role">${role}</p><h3 class="rc-name">${name}</h3><p class="rc-line">${line}</p><p class="rc-par">${parents}</p></article>`;
    const inner = el("div", "rc rr-rev");
    inner.innerHTML = '<p class="rr-kick rc-k">Meet the couple</p><h2 class="rc-title">Two hearts, one story</h2><div class="rd-rule dark"><span>✦</span></div>' +
      '<div class="rc-row">' +
      person("The Groom", COUPLE.groom, "couple-groom.webp", COUPLE.groomLine, "Son of " + COUPLE.groomParents, COUPLE.groom[0]) +
      '<div class="rc-amp" aria-hidden="true"><span>&amp;</span></div>' +
      person("The Bride", COUPLE.bride, "couple-bride.webp", COUPLE.brideLine, "Daughter of " + COUPLE.brideParents, COUPLE.bride[0]) +
      "</div>";
    sec.append(pat, deco, inner);
    story.after(sec);
  }

  /* ───────── FINALE: countdown + thank you in one wine-red section ───────── */
  function buildFinale() {
    const sec = document.querySelector(".countdown-section");
    if (!sec) return;
    let rf = sec.querySelector(":scope > .rf");
    if (rf) sec.classList.add("rf-sec");
    if (!rf) {
      sec.classList.add("rf-sec");
      rf = el("div", "rf");
      const head = el("div", "rf-head rr-rev");
      head.innerHTML = '<p class="rf-k">Counting down to</p><h2 class="rf-script">Our big day</h2><div class="rd-rule"><span>✦</span></div>';
      const slot = el("div", "rf-slot");
      const thanks = el("div", "re rr-rev");
      thanks.append(img("doves.webp", "re-doves"));
      thanks.insertAdjacentHTML("beforeend",
        '<h2 class="re-script">Thank you</h2><div class="rd-rule"><span>✦</span></div>' +
        '<div class="re-frame"><div class="re-arch"><img alt="" loading="lazy" decoding="async" src="' + A + 'couple-final.webp"></div></div>' +
        '<p class="re-line">Your love and blessings are the most beautiful gift.<br>We cannot wait to celebrate with you.</p>' +
        '<p class="re-with">With love,</p><p class="re-sign"></p>');
      thanks.querySelector(".re-sign").textContent = NAMES;
      corners(thanks.querySelector(".re-frame"), "lg");
      rf.append(head, slot, thanks); sec.append(rf);
    }
    const slot = rf.querySelector(".rf-slot"), fc = sec.querySelector(".fc");
    if (fc && fc.parentElement !== slot) slot.append(fc);
  }


  /* ───────── OUR STORY: zigzag with a photo per chapter on laptops, tap-to-flip photo / story cards on phones ───────── */
  function story() {
    const sec = document.querySelector(".story-section");
    if (sec && sec.dataset.rs) { sec.classList.add("rs-sec"); const g = sec.querySelector(".story-sign"); if (g && g.parentElement) g.parentElement.classList.add("rs-orig"); }
    if (!sec || sec.dataset.rs) return;
    const cards = [...sec.querySelectorAll(".story-sign")];
    if (cards.length < 3) return;
    const data = cards.slice(0, 3).map((c) => { const ps = c.querySelectorAll("p"); return { when: ps[1] ? ps[1].textContent.trim() : "", title: ps[2] ? ps[2].textContent.trim() : "", text: ps[3] ? ps[3].textContent.trim() : "" }; });
    if (!data.every((d) => d.title && d.text)) return;
    sec.dataset.rs = "1"; sec.classList.add("rs-sec");
    const grid = cards[0].parentElement; grid.classList.add("rs-orig");
    const words = ["Chapter one", "Chapter two", "Chapter three"], roman = ["I", "II", "III"];
    const rs = el("div", "rs"), desk = el("div", "rs-desk"), mob = el("div", "rs-mob");
    const photo = (S, d) => { const im = new Image(); im.src = "./assets/" + S.photo; im.alt = d.title; im.loading = "lazy"; im.decoding = "async"; im.style.objectPosition = S.pos || "50% 50%"; return im; };
    const body = (d, when, i) => { const f = document.createDocumentFragment(); f.append(el("p", "rs-eyebrow", words[i]), el("p", "rs-when", when), el("h3", "rs-title", d.title), el("p", "rs-text", d.text), el("div", "rs-orn", "✦")); return f; };
    data.forEach((d, i) => {
      const S = COUPLE.story[i] || COUPLE.story[0], when = S.when || d.when;
      const row = el("article", "rs-row rr-rev" + (i % 2 ? " alt" : ""));
      const fig = el("figure", "rs-pic"); fig.append(photo(S, d), el("figcaption", null, S.cap));
      const seal = el("div", "rs-seal"); seal.append(img("seal.webp"), el("span", null, roman[i]));
      const paper = el("div", "rs-paper"); paper.append(body(d, when, i)); corners(paper, "sm");
      row.append(fig, seal, paper); desk.append(row);

      const fc = el("div", "rs-flipcard rr-rev"); fc.tabIndex = 0; fc.setAttribute("role", "button"); fc.setAttribute("aria-pressed", "false"); fc.setAttribute("aria-label", d.title + " — touch to flip the card");
      const fi = el("div", "rs-fi");
      const front = el("div", "rs-face front"); front.append(photo(S, d));
      const cap = el("div", "rs-cap"); const badge = el("span", "rs-badge"); badge.append(img("seal.webp"), el("i", null, roman[i]));
      cap.append(badge, el("p", "rs-capt", S.cap), el("span", "rs-pill", "Touch to flip"));
      front.append(cap);
      const back = el("div", "rs-face back"); const bp = el("div", "rs-paper in"); bp.append(body(d, when, i)); corners(bp, "sm"); back.append(bp, el("span", "rs-pill dark", "Touch to flip back"));
      fi.append(front, back); fc.append(fi);
      const flip = () => { const on = fc.classList.toggle("is-flipped"); fc.setAttribute("aria-pressed", String(on)); };
      fc.addEventListener("click", flip);
      fc.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      mob.append(fc);
    });
    rs.append(desk, mob); grid.after(rs);
  }

  /* the couple's message: a flowing handwritten letter that writes itself */
  function letterText() {
    const paper = document.querySelector(".message-paper.rl-paper");
    if (!paper || paper.querySelector(".rl-body")) return;
    const dear = paper.querySelector(".rl-dear"); if (!dear) return;
    const body = el("div", "rl-body"), items = [];
    const add = (cls, text) => { const p = el("p", cls), on = el("span", "on"), off = el("span", "off", text); p.append(on, off); body.append(p); items.push({ p, on, off, text }); };
    COUPLE.letter.forEach((t) => add("rl-p", t));
    add("rl-p rl-with", "With all our love,"); add("rl-p rl-sign", NAMES);
    dear.after(body);
    const showAll = () => items.forEach((it) => { it.on.textContent = it.text; it.off.textContent = ""; });
    if (reduce || !("IntersectionObserver" in window)) { showAll(); return; }
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let started = false;
    const type = async () => {
      for (const it of items) {
        it.p.classList.add("typing");
        for (let i = 0; i < it.text.length; i++) {
          it.on.textContent = it.text.slice(0, i + 1); it.off.textContent = it.text.slice(i + 1);
          const ch = it.text[i];
          await wait(/[.!?]/.test(ch) ? 280 : /[,;]/.test(ch) ? 150 : ch === " " ? 34 : 20 + Math.random() * 22);
        }
        it.p.classList.remove("typing"); await wait(it.p.classList.contains("rl-with") ? 200 : 420);
      }
    };
    const o = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting) && !started) { started = true; o.disconnect(); type(); } }, { threshold: .35 });
    o.observe(paper);
    setTimeout(() => { if (!started) { started = true; o.disconnect(); showAll(); } }, 40000);
  }

  /* event times: tag each card so the time reads clearly */
  function eventTimes() {
    document.querySelectorAll(".celebrations-section .event-card").forEach((c) => {
      if (c.dataset.ev) return;
      const t = ((c.querySelector(".event-card-title") || {}).textContent || "").toLowerCase();
      c.dataset.ev = /mehen?di/.test(t) ? "mehendi" : /haldi/.test(t) ? "haldi" : /sangeet/.test(t) ? "sangeet" : /reception/.test(t) ? "reception" : "wedding";
    });
  }

  /* message from the couple: a real handwritten letter */
  function letter() {
    const p = document.querySelector(".message-section .message-paper");
    if (!p) return;
    p.classList.add("rl-paper");
    if (p.dataset.rl) return;
    p.dataset.rl = "1";
    p.prepend(el("p", "rl-dear", "Dear family & friends,"));
    p.append(el("i", "rl-fold f1"), el("i", "rl-fold f2"), el("i", "rl-margin"), el("i", "rl-clip"));
    const s = el("div", "rl-seal"); s.append(img("seal.webp"), el("span", null, COUPLE.groom[0] + COUPLE.bride[0])); p.append(s);
  }

  /* countdown: 3D flip clock fed by the page's own timer */
  function flip() {
    const sec = document.querySelector(".countdown-section");
    if (!sec || sec.dataset.fc) return;
    const grid = sec.querySelector(".grid.grid-cols-4");
    const units = grid ? [...grid.querySelectorAll(".countdown-unit")] : [];
    if (units.length < 4) return;
    sec.dataset.fc = "1";
    const mk = () => {
      const d = el("div", "fc-d");
      d.innerHTML = '<div class="fc-h fc-top"><span></span></div><div class="fc-h fc-bot"><span></span></div><div class="fc-h fc-ftop"><span></span></div><div class="fc-h fc-fbot"><span></span></div>';
      const q = (c) => d.querySelector("." + c + " span");
      let cur = "";
      const set = (v) => {
        if (v === cur) return;
        if (!cur || reduce) { ["fc-top", "fc-bot", "fc-ftop", "fc-fbot"].forEach((c) => (q(c).textContent = v)); cur = v; return; }
        q("fc-ftop").textContent = cur; q("fc-top").textContent = v; q("fc-fbot").textContent = v;
        d.classList.remove("go"); void d.offsetWidth; d.classList.add("go");
        const old = cur; cur = v;
        setTimeout(() => { if (cur === v) { q("fc-bot").textContent = v; q("fc-ftop").textContent = v; d.classList.remove("go"); } }, 640);
        void old;
      };
      return { node: d, set };
    };
    const wrap = el("div", "fc rr-rev"), row = el("div", "fc-row");
    const LAB = ["Days", "Hours", "Minutes", "Seconds"], parts = [];
    units.slice(0, 4).forEach((u, i) => {
      const txt = ((u.querySelector(".tabular-nums") || {}).textContent || "00").trim();
      const n = Math.max(2, txt.length), digits = [];
      const plate = el("div", "fc-unit"), pair = el("div", "fc-pair");
      for (let k = 0; k < n; k++) { const d = mk(); digits.push(d); pair.append(d.node); }
      plate.append(pair, el("span", "fc-lab", LAB[i]));
      row.append(plate); parts.push({ u, digits });
    });
    wrap.append(row);
    grid.before(wrap);
    const read = () => parts.forEach(({ u, digits }) => {
      let t = ((u.querySelector(".tabular-nums") || {}).textContent || "").trim().replace(/\D/g, "");
      if (!t) return; t = t.padStart(digits.length, "0").slice(-digits.length);
      digits.forEach((d, k) => d.set(t[k]));
    });
    read(); setInterval(read, 400);
  }

  /* ───────── music: same control as The Wedding Note ───────── */
  function music() {
    /* silence the demo's own player so only one track can play */
    document.querySelectorAll("audio:not(.im-music-toggle__audio)").forEach((a) => { try { a.pause(); a.removeAttribute("src"); a.load(); } catch (_) {} a.remove(); });
    if (document.querySelector(".im-music-toggle")) return;
    const box = el("div", "im-music-toggle");
    box.innerHTML = '<audio class="im-music-toggle__audio" src="../assets/ishq.mp3" loop preload="none"></audio>' +
      '<button type="button" class="im-music-toggle__btn" style="background-color:rgba(255,255,255,0.78);color:#5e2535" aria-label="Play background music">' +
      '<span class="im-music-toggle__icon im-music-toggle__icon--note"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5e2535" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></span>' +
      '<span class="im-music-toggle__icon im-music-toggle__icon--equalizer"><span class="im-music-toggle__bar"></span><span class="im-music-toggle__bar"></span><span class="im-music-toggle__bar"></span><span class="im-music-toggle__bar"></span></span></button>';
    document.body.append(box);
    const audio = box.querySelector("audio"), btn = box.querySelector("button"), VOL = .8;
    let fade = 0, started = false, wasPlaying = false;
    const ui = (on) => { box.classList.toggle("im-music-toggle--playing", on); btn.setAttribute("aria-label", on ? "Pause background music" : "Play background music"); };
    const play = () => { clearInterval(fade); audio.volume = VOL; const r = audio.play(); if (r && r.then) r.then(() => ui(true)).catch(() => ui(false)); else ui(true); };
    const pause = (soft) => {
      clearInterval(fade);
      if (!soft) { audio.pause(); ui(false); return; }
      ui(false); let v = audio.volume;
      fade = setInterval(() => { v -= VOL / 10; if (v <= .02) { clearInterval(fade); audio.pause(); audio.volume = VOL; } else audio.volume = v; }, 100);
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
  }

  /* gentle reveal on scroll for the blocks we add */
  let io;
  function reveals() {
    if (!("IntersectionObserver" in window)) { document.querySelectorAll(".rr-rev").forEach((n) => n.classList.add("is-in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".rr-rev:not(.is-seen)").forEach((n) => { n.classList.add("is-seen"); io.observe(n); });
  }

  const run = () => { sections(); cards(); kickers(); invite(); eventTimes(); intro(); buildDate(); buildVenue(); buildCouple(); letter(); letterText(); story(); flip(); buildFinale(); music(); reveals(); };
  run();
  let n = 0;
  const iv = setInterval(() => { run(); if (++n > 40) clearInterval(iv); }, 500);
  try {
    let raf = 0;
    const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; run(); }); });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => mo.disconnect(), 20000);
    /* React can rewrite a className at any time (e.g. when a block scrolls into view): a light guard re-runs the builders only when one of my markers has been lost */
    const LOST = ".message-paper:not(.rl-paper), .countdown-section:not(.rf-sec), .venue-section:not(.rv-sec), .rj-date-section:not(.rd-sec), .story-section:not(.rs-sec), .invitation-section > .relative.z-10:not(.rr-invcard), .rr-invcard:not(.rr-scroll)";
    let gt = 0;
    new MutationObserver(() => { if (gt) return; gt = setTimeout(() => { gt = 0; try { if (document.querySelector(LOST)) run(); } catch (_) {} }, 120); })
      .observe(document.body, { attributes: true, attributeFilter: ["class"], subtree: true });
  } catch (e) { /* ignore */ }
})();
