(function () {
  "use strict";
  var C = window.INVITE, $ = function (id) { return document.getElementById(id); }, all = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  var body = document.body, stage = $("stage"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- names, guest greeting, links ---------- */
  all("[data-bride]").forEach(function (e) { e.textContent = C.bride; });
  all("[data-groom]").forEach(function (e) { e.textContent = C.groom; });
  all("[data-venue]").forEach(function (e) { e.textContent = C.venue; });
  $("bp").textContent = C.brideParents; $("gp").textContent = C.groomParents;
  var guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 40);
  if (guest) { $("tagFor").textContent = "Dear " + guest + ", you are invited to the wedding of"; $("gname").value = guest; }
  $("mapBtn").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.mapQuery);
  $("endLine").append(C.day + ", " + C.date.join(" "), document.createElement("br"), C.venue + ", " + C.city);
  $("hashtag").textContent = C.hashtag;
  if (!C.whatsapp) $("demoNote").textContent = "This is a sample invite, so your reply is not sent to anyone.";
  function unit() { stage.style.setProperty("--u", stage.clientWidth / 100 + "px"); }
  unit();
  /* long names shrink to fit the space between the garlands */
  function fit() { [[".hero h1", ".62"], [".tag-names", ".52"], [".fam-a", ".6"], [".fam-b", ".6"]].forEach(function (q) { var box = document.querySelector(q[0]); box.style.setProperty("--fit", 1); var m = 0; [].forEach.call(box.querySelectorAll("[data-bride],[data-groom]"), function (e) { var g = document.createRange(); g.selectNodeContents(e); m = Math.max(m, g.getBoundingClientRect().width); }); box.style.setProperty("--fit", Math.min(1, stage.clientWidth * q[1] / (m || 1))); }); }
  fit(); if (document.fonts && document.fonts.load) document.fonts.load("40px Allura", C.bride + C.groom).then(function () { fit(); layout(true); }).catch(function () {}); addEventListener("load", fit);

  /* ---------- opening ---------- */
  var ov = $("openVideo"), lv = $("loopVideo"), started = false;
  function finish() { body.classList.add("open"); body.classList.remove("opening"); }
  function name() { body.classList.add("named"); body.classList.remove("closed"); setTimeout(layout, 60); }
  function still() { stage.querySelector(".hero-still").src = "assets/hero.webp"; body.classList.add("still-only"); name(); finish(); }
  $("openBtn").addEventListener("click", function () {
    if (started) return; started = true; play();
    if (calm) return still();
    body.classList.add("opening");
    var p = ov.play(), ok = false;
    ov.addEventListener("playing", function () { ok = true; }, { once: true });
    if (p && p.catch) p.catch(still);
    setTimeout(function () { if (!ok) still(); }, 3500);
    ov.addEventListener("timeupdate", function t() { if (ov.currentTime > 3.5) { ov.removeEventListener("timeupdate", t); name(); } });
    ov.addEventListener("ended", function () { finish(); var q = lv.play(); if (q && q.then) q.then(function () { lv.style.opacity = 1; }).catch(function () {}); }, { once: true });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { if (!body.classList.contains("open") || body.classList.contains("still-only")) return; if (e[0].isIntersecting) lv.play().catch(function () {}); else lv.pause(); }).observe($("hero"));

  /* ---------- music ---------- */
  var au = new Audio(); au.src = C.music; au.loop = true; au.preload = "none"; au.volume = .55;
  var mb = $("musicBtn"), wanted = false;
  function shown() { mb.setAttribute("aria-pressed", String(!au.paused)); mb.setAttribute("aria-label", au.paused ? "Play music" : "Pause music"); }
  function play() { wanted = true; var p = au.play(); if (p && p.catch) p.catch(shown); }
  au.addEventListener("play", shown); au.addEventListener("pause", shown);
  mb.addEventListener("click", function () { if (au.paused) play(); else { wanted = false; au.pause(); } });
  document.addEventListener("visibilitychange", function () { if (document.hidden) au.pause(); else if (wanted) play(); });

  /* ---------- the garland: real flower renders strung along a path ---------- */
  var S = {}, names = ["flower", "flower2", "bud", "mari"], left = names.length;
  names.forEach(function (n) { var i = new Image(); i.onload = function () { if (!--left) layout(); }; i.src = "assets/s-" + n + ".webp"; S[n] = i; });
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function stamp(g, n, x, y, s, r) {
    if (s <= 0) return; g.save(); g.translate(x, y);
    var h = g.createRadialGradient(s * .05, s * .10, s * .1, s * .05, s * .10, s * .52); h.addColorStop(0, "rgba(20,38,22,.30)"); h.addColorStop(1, "rgba(20,38,22,0)");
    g.fillStyle = h; g.beginPath(); g.arc(s * .05, s * .1, s * .52, 0, 7); g.fill();
    g.rotate(r); g.drawImage(S[n], -s / 2, -s / 2, s, s); g.restore();
  }
  function below(q) { var e = document.querySelector(q); return e.offsetTop + e.offsetHeight; }
  var SHAPES = {
    families: function (w, h) { var y = below(".fam-b"), k = y + 176; return [
      { d: [[w * .84, -40], [w * .90, 110], [w * .82, 250], [w * .90, y * .62], [w * .84, y - 40], [w * .74, y + 90], [w * .52, k]], every: 10, from: 0 },
      { d: [[-26, y + 34], [w * .12, y + 92], [w * .28, y + 146], [w * .48, k]], every: 9, from: .72 },
      { d: [[w * .49, k + 16], [w * .45, k + 60], [w * .40, k + 104]], every: 6, from: .93 }, { d: [[w * .51, k + 16], [w * .55, k + 60], [w * .60, k + 92]], every: 5, from: .93 }]; },
    swag: function (w) { return [{ d: [[-24, 26], [w * .22, 62], [w * .5, 76], [w * .78, 62], [w + 24, 26]], every: 8, from: 0 }]; },
    way: function (w) {
      var top = $("way").getBoundingClientRect().top, P = [], R = all(".route li").map(function (l) { var r = l.getBoundingClientRect(); return [r.top - top, r.bottom - top]; });
      R.forEach(function (r, i) { var x = w * (i % 2 ? .13 : .87), n = R[i + 1]; if (!i) P.push([w + 30, r[0] - 34]); P.push([x, r[0] + 14], [x, r[1] - 6]); if (n) P.push([w * .5, (r[1] + n[0]) / 2]); else P.push([w * .26, r[1] + 44], [w * .5, r[1] + 62]); });
      return [{ d: P, every: 9, from: 0 }]; }
  };
  function spline(P) {
    var o = [], i, k, t, a, b, c, d, f = function (a, b, c, d, t) { return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); };
    for (i = 0; i < P.length - 1; i++) { a = P[Math.max(i - 1, 0)]; b = P[i]; c = P[i + 1]; d = P[Math.min(i + 2, P.length - 1)]; for (k = 0; k < 24; k++) { t = k / 24; o.push([f(a[0], b[0], c[0], d[0], t), f(a[1], b[1], c[1], d[1], t)]); } }
    o.push(P[P.length - 1]); return o;
  }
  var gs = [];
  function Garland(cv) {
    var kind = cv.dataset.garland, w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!w || !h) return null; cv.width = w * dpr; cv.height = h * dpr;
    var g = cv.getContext("2d"), done = document.createElement("canvas"); done.width = cv.width; done.height = cv.height; var dg = done.getContext("2d");
    g.scale(dpr, dpr); dg.scale(dpr, dpr);
    var R = rnd(kind.length * 97 + 5), items = [], F = Math.min(w, 430) * (kind === "swag" ? .092 : .098);
    SHAPES[kind](w, h).forEach(function (sh) {
      var pts = spline(sh.d), len = [0], i; for (i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      var T = len[len.length - 1], s = 0, n = 0, j = 0;
      while (s < T) {
        while (len[j + 1] < s) j++; var u = (s - len[j]) / (len[j + 1] - len[j] || 1), x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u, a = Math.atan2(pts[j + 1][1] - pts[j][1], pts[j + 1][0] - pts[j][0]), nx = -Math.sin(a), ny = Math.cos(a), at = sh.from + (1 - sh.from) * s / T; n++;
        if (n % sh.every === Math.floor(sh.every / 2)) { items.push({ n: "mari", x: x, y: y, s: F * 1.62, r: R() * 6, at: at }); s += F * .86; continue; }
        [-1, 1, 0].forEach(function (k) { var q = k ? (R() < .22 ? "bud" : "flower2") : "flower"; items.push({ n: q, x: x + nx * k * F * .34 + (R() - .5) * 3, y: y + ny * k * F * .34 + (R() - .5) * 3, s: F * (q === "bud" ? .95 : 1.08 + R() * .16), r: q === "bud" ? a + (k > 0 ? 3.1 : 0) + (R() - .5) * .8 : R() * 6, at: at }); });
        s += F * .50;
      }
    });
    items.sort(function (a, b) { return a.at - b.at; });
    var o = { cv: cv, p: -1, fixed: 0, run: false };
    function frame(now) {
      g.clearRect(0, 0, w, h); var i, it, busy = false;
      for (i = o.fixed; i < items.length; i++) { it = items[i]; if (it.at > o.p) break; if (!it.t) it.t = now; if (now - it.t > 420 && i === o.fixed) { stamp(dg, it.n, it.x, it.y, it.s, it.r); o.fixed++; } }
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(done, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (i = o.fixed; i < items.length; i++) { it = items[i]; if (it.at > o.p) break; busy = true; var k = Math.min(1, (now - it.t) / 420), e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); stamp(g, it.n, it.x, it.y, it.s * Math.max(0, e), it.r + (1 - k) * 1.2); }
      if (busy) requestAnimationFrame(frame); else o.run = false;
    }
    o.to = function (p) { if (p <= o.p) return; o.p = calm ? 1 : p; if (!o.run) { o.run = true; requestAnimationFrame(frame); } };
    return o;
  }
  var laidW = 0;
  function layout(force) {
    unit(); if (left || body.classList.contains("closed")) return;
    if (!force && laidW === stage.clientWidth && gs.length) return; laidW = stage.clientWidth;
    gs = all("canvas[data-garland]").map(function (c) { return Garland(c); }).filter(Boolean); scroll(); drawThread();
  }
  var tick = false;
  function scroll() { tick = false; var vh = innerHeight; gs.forEach(function (g) { var r = g.cv.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 100) return; g.to(Math.max(0, Math.min(1.01, (vh * .84 - r.top) / r.height * (g.cv.dataset.garland === "swag" ? 1 : 1.24)))); }); }
  addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(scroll); } }, { passive: true });
  var rz; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (stage.clientWidth !== laidW) { layout(true); fit(); } }, 180); });
  addEventListener("load", function () { setTimeout(function () { layout(true); }, 100); });

  /* ---------- thread the date ---------- */
  var tc = $("threadCanvas"), nd = $("needle"), words = all(".dw"), stops = [22, 54, 85], hop = [0, 0, 0], tdone = false, trun = false;
  words.forEach(function (w, i) { w.textContent = C.date[i]; w.setAttribute("aria-hidden", "true"); });
  function drawThread() {
    var w = tc.clientWidth, h = tc.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!w || left) return;
    if (tc.width !== Math.round(w * d)) { tc.width = Math.round(w * d); tc.height = Math.round(h * d); }
    var g = tc.getContext("2d"), v = +nd.value, x = 26 + (w - 60) * v / 100, y = 44, busy = false; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    g.lineCap = "round"; g.strokeStyle = "rgba(251,252,244,.28)"; g.lineWidth = 1.5; g.setLineDash([2, 7]); g.beginPath(); g.moveTo(26, y); g.lineTo(w - 26, y); g.stroke(); g.setLineDash([]);
    g.strokeStyle = "#d9402f"; g.lineWidth = 3; g.beginPath(); g.moveTo(-6, y); g.lineTo(x, y); g.stroke();
    stops.forEach(function (s, i) { var on = v >= s; hop[i] += ((on ? 1 : 0) - hop[i]) * .2; if (Math.abs((on ? 1 : 0) - hop[i]) > .01) busy = true; var fx = 26 + (w - 60) * s / 100, fy = y + (1 - hop[i]) * 44 - Math.sin(hop[i] * Math.PI) * 16; stamp(g, i === 1 ? "mari" : "flower", fx, fy, i === 1 ? 66 : 60, hop[i] * 2 + i); words[i].classList.toggle("on", on); words[i].setAttribute("aria-hidden", String(!on)); });
    g.save(); g.translate(x, y); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 5; g.shadowOffsetY = 3; var m = g.createLinearGradient(0, -4, 0, 4); m.addColorStop(0, "#fff4cf"); m.addColorStop(.5, "#e2b04a"); m.addColorStop(1, "#8d641b"); g.fillStyle = m; g.beginPath(); g.moveTo(-6, -4.5); g.quadraticCurveTo(-12, 0, -6, 4.5); g.lineTo(14, 3.6); g.lineTo(44, 0); g.lineTo(14, -3.6); g.closePath(); g.fill(); g.restore();
    if (busy && !trun) { trun = true; requestAnimationFrame(function () { trun = false; drawThread(); }); }
    if (v >= 88 && !tdone) { tdone = true; $("threadHint").textContent = C.day + ", at " + C.venue + " in " + C.city; $("afterDate").hidden = false; tickCount(); setInterval(tickCount, 30000); }
  }
  nd.addEventListener("input", drawThread);
  nd.addEventListener("change", function () { if (tdone && +nd.value < 100) { nd.value = 100; drawThread(); } });
  function pl(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function tickCount() { var ms = new Date(C.weddingAt) - Date.now(), m = Math.floor(ms / 6e4); $("count").textContent = ms <= 0 ? "The garland is tied. Thank you for being there." : pl(Math.floor(m / 1440), "day") + ", " + pl(Math.floor(m % 1440 / 60), "hour") + " and " + pl(m % 60, "minute") + " to go"; }
  $("calBtn").addEventListener("click", function () {
    var s = new Date(C.weddingAt), e = new Date(+s + 4 * 36e5), z = function (d) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ""); };
    var t = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OurMoment//Varmala//EN", "BEGIN:VEVENT", "UID:varmala-" + (+s) + "@our-moments.in", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(s), "DTEND:" + z(e), "SUMMARY:" + C.bride + " & " + C.groom + "'s wedding", "LOCATION:" + C.venue + "\\, " + C.city, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/calendar" })); a.download = "wedding.ics"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });

  /* ---------- reply: a flower on the garland ---------- */
  var n = 2, form = $("form");
  $("minus").onclick = function () { n = Math.max(1, n - 1); $("cnt").textContent = n; }; $("plus").onclick = function () { n = Math.min(12, n + 1); $("cnt").textContent = n; };
  all('input[name="yn"]').forEach(function (r) { r.addEventListener("change", function () { $("yesOnly").hidden = form.yn.value === "no"; }); });
  function place(kind, who, fly) {
    var im = document.createElement("img"), box = $("ring").getBoundingClientRect().width, a = -1.57, x = box * (.5 + .372 * Math.cos(a)), y = box * (.5 + .408 * Math.sin(a)); im.src = "assets/s-" + kind + ".webp"; im.className = "newf"; im.alt = "";
    var end = "translate(" + x + "px," + y + "px) scale(1) rotate(200deg)";
    im.style.transform = fly && !calm ? "translate(" + box / 2 + "px," + box * 1.5 + "px) scale(3) rotate(0deg)" : end; $("ringFlowers").replaceChildren(im);
    if (fly && !calm) { im.getBoundingClientRect(); requestAnimationFrame(function () { im.style.transform = end; }); }
    var b = document.createElement("b"); b.textContent = who; $("ringText").replaceChildren(b, document.createTextNode("Your flower is on the garland."));
  }
  try { var sv = JSON.parse(localStorage.getItem("varmala-rsvp") || "null"); if (sv && sv.who) addEventListener("load", function () { setTimeout(function () { place(sv.kind, sv.who, false); }, 300); }); } catch (e) {}
  form.addEventListener("submit", function (ev) {
    ev.preventDefault(); var who = $("gname").value.trim(), yes = form.yn.value === "yes";
    if (!who) { $("err").textContent = "Please add your name so they know whose flower this is."; $("gname").focus(); return; }
    $("err").textContent = ""; var days = all(".chips input:checked").map(function (c) { return c.value; });
    if (yes && !days.length) { $("err").textContent = "Please choose at least one day."; return; }
    $("ring").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
    setTimeout(function () { place(form.fl.value, who, true); }, calm ? 0 : 520);
    try { localStorage.setItem("varmala-rsvp", JSON.stringify({ who: who, kind: form.fl.value })); } catch (e) {}
    if (C.whatsapp) { var msg = yes ? who + " will be there. Guests: " + n + ". Days: " + days.join(", ") + "." : who + " cannot come, and sends love."; window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener"); }
  });
  $("shareBtn").addEventListener("click", function () {
    var b = this, u = location.href.split("?")[0], t = C.bride + " & " + C.groom + " are getting married on " + C.date.join(" ") + ".";
    if (navigator.share) navigator.share({ title: C.bride + " & " + C.groom, text: t, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(t + " " + u).then(function () { b.textContent = "Link copied"; setTimeout(function () { b.textContent = "Share this invitation"; }, 2200); });
  });
})();
