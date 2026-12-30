/* Ladkiwale vs Ladkewale: rules, points, photo sheet and winner screen for both designs.
   Demo only. Photos the visitor adds stay in this browser tab. */
window.Battle = (function () {
  "use strict";
  var NAMES = { ladki: "Ladkiwale", ladke: "Ladkewale" }, PHOTO = 10, BONUS = 20, SLOTS = 3;
  var W = "../wedding-invite-7/assets/", D = "../demo-3/assets/", S = "../shubh-aarambh/images/", V = "../varmala/assets/", G = "../divine-wedding/images/";
  var CATS = [{ id: "filmy", label: "Filmy" }, { id: "masti", label: "Full masti" }, { id: "night", label: "After 11 pm" }, { id: "dance", label: "Dance floor" }, { id: "family", label: "Family" }];
  /* id, group, name, what to do */
  var CH = [
    ["hero", "filmy", "Hero entry", "Slow motion walk, wind in the hair."],
    ["pose", "filmy", "Copy the couple", "Pick a pose from the couple’s album and copy it."],
    ["palat", "filmy", "Palat!", "Backs to the camera. Everyone turns on three."],
    ["villain", "filmy", "Villain look", "No smiles. One eyebrow up."],
    ["band", "filmy", "90s album cover", "You are a band. Nobody looks at the camera."],

    ["laugh", "masti", "Caught laughing", "No posing. Someone has to tell a joke first."],
    ["face", "masti", "Ugliest face wins", "Best outfit, worst face."],
    ["ladoo", "masti", "One ladoo, no hands", "Two people. One ladoo. Good luck."],
    ["buffet", "masti", "Uncle at the buffet", "Guard the paneer like it is family gold."],
    ["rona", "masti", "Fake vidaai crying", "Full drama. Real tears are cheating."],

    ["lights", "night", "Under the lights", "Find the prettiest lights and stand there."],
    ["shades", "night", "Sunglasses at night", "Dark glasses, dark sky, full attitude."],
    ["torch", "night", "Phone torch disco", "All torches up. Somebody dances in the middle."],
    ["tie", "night", "Tie on the head", "Dupatta works too. Now dance."],
    ["last", "night", "Last ones standing", "Still dancing when the DJ starts packing."],

    ["lift", "dance", "The big lift", "Pick someone up. Put them back gently."],
    ["nagin", "dance", "Nagin and been", "One is the snake, one plays the been."],
    ["bhangra", "dance", "Bhangra jump", "Every foot off the ground in one photo."],
    ["aunty", "dance", "Follow that aunty", "She leads. The whole group copies her step."],
    ["statue", "dance", "Music stop, statue", "Freeze in your craziest step."],

    ["dressed", "family", "Best dressed", "Full outfit, full attitude."],
    ["three", "family", "Three generations", "Aaji decides where everyone stands."],
    ["joota", "family", "The stolen joota", "Guard it or steal it. Get proof."],
    ["twin", "family", "Twinning", "Same colour, same pose, different people."],
    ["swap", "family", "Dosti photo", "Bring one person from the other side."]
  ].map(function (c) { return { id: c[0], cat: c[1], label: c[2], hint: c[3] }; });
  /* Sample photos: file, width / height, guest, comment. Real photos of each challenge can go here. */
  var PHOTOS = {
    hero: { ladki: [[D + "photo-gallery-3.jpg", 1.71, "Simran", "The wind came on time."], [W + "prewedding-4.jpg", .67, "Anjali", "Very nineties. No regrets."]],
            ladke: [[W + "couple-3.webp", .86, "Arjun", "He is still on that knee."], [D + "photo-gallery-1.jpg", .8, "Dev", "Interval scene."], [W + "prewedding-3.jpg", .75, "Nikhil", "Director said look away."]] },
    pose: { ladki: [[V + "photo-3.webp", 1.29, "Meera Aunty", "Forty years of practice."], [W + "prewedding-2.jpg", .67, "Pooja", "We held this for ten whole minutes."]],
            ladke: [[W + "couple-4.webp", .8, "Kabir", "Ours is better and you know it."], [W + "prewedding-1.jpg", .67, "Karan", "Took us eleven tries."]] },
    laugh: { ladki: [[W + "couple-1.webp", .8, "Mausi", "Nobody was ready for this one."], [V + "photo-1.webp", .83, "Kavya", "The joke was about the jijaji."], [D + "photo-gallery-4.jpg", 1.5, "College gang", "We were laughing at the balloons."]],
             ladke: [[W + "prewedding-5.jpg", 1.51, "Siddharth", "She said cheese. In Marathi."], [W + "couple-5.webp", .8, "Yash", "Right after the joota deal."]] },
    lights: { ladki: [[S + "gallery-5.webp", .8, "Sunita", "The lights were jealous."], [S + "gallery-3.webp", .8, "Neha", "Best corner of the lawn."], [S + "gallery-2.webp", .67, "Bua ji", "They asked who the bride was."]],
              ladke: [[S + "gallery-6.webp", .8, "Rohan", "Palace lights helped. A little."], [S + "gallery-4.webp", .8, "Mama ji", "Best photo of the night."], [S + "gallery-1.webp", 1.25, "Vikram", "Matching was not an accident."]] },
    lift: { ladki: [[D + "photo-gallery-2.jpg", .8, "Riya", "Landed safely. Both of us."]], ladke: [] },
    dressed: { ladki: [[G + "bride-red-lehenga-portrait.jpg", .67, "Tina", "Four hours of getting ready. Worth it."]],
               ladke: [[G + "groom-smiling-portrait.jpg", .67, "Chacha ji", "The pheta wins. Case closed."], [V + "photo-2.webp", 1.29, "Aman", "Blue was the right call."]] }
  };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var me = null, state = {}, picked = [], active = null, listeners = [], timer = 0, back = null;
  var $ = function (s) { return document.querySelector(s); };
  var other = function (s) { return s === "ladki" ? "ladke" : "ladki"; };
  var find = function (id) { return CH.filter(function (c) { return c.id === id; })[0]; };

  function entry(p, c, side, i) {
    return { id: c.id + "-" + side + "-" + i, src: p[0], thumb: p[0], r: p[1], name: p[2], note: p[3], album: c.id, side: side, city: NAMES[side], base: 4 + (i * 7 + p[2].length * 3) % 23 };
  }
  /* The challenge's own photo if there is one, else the photo of this side used least so far. */
  function sample(c, side, i) {
    var own = PHOTOS[c.id] && PHOTOS[c.id][side][i]; if (own) return entry(own, c, side, i);
    var used = items().concat(picked).map(function (x) { return x.src; }), pool = [];
    Object.keys(PHOTOS).forEach(function (k) { pool = pool.concat(PHOTOS[k][side]); });
    var n = function (p) { return used.filter(function (u) { return u === p[0]; }).length; };
    var best = pool.slice().sort(function (a, b) { return n(a) - n(b); })[0], out = entry(best, c, side, i); out.note = ""; return out;
  }
  function reset() {
    CH.forEach(function (c) {
      state[c.id] = { ladki: [], ladke: [] };
      if (PHOTOS[c.id]) ["ladki", "ladke"].forEach(function (s) { PHOTOS[c.id][s].forEach(function (p, i) { state[c.id][s].push(entry(p, c, s, i)); }); });
    });
  }
  function points(list) { return list.length * PHOTO + (list.length === SLOTS ? BONUS : 0); }
  function score(side) { return CH.reduce(function (n, c) { return n + points(state[c.id][side]); }, 0); }
  function items() { return CH.reduce(function (l, c) { return l.concat(state[c.id].ladki, state[c.id].ladke); }, []).sort(function (a, b) { return (b.at || 0) - (a.at || 0); }); }

  function changed() {
    var a = score("ladki"), b = score("ladke"), root = document.documentElement;
    root.style.setProperty("--lead", Math.max(-1, Math.min(1, (a - b) / 100)));
    root.dataset.leader = a === b ? "tie" : a > b ? "ladki" : "ladke";
    document.querySelectorAll("[data-score]").forEach(function (el) { count(el, score(el.dataset.score)); });
    document.querySelectorAll("[data-lead]").forEach(function (el) { el.textContent = a === b ? "Neck and neck" : NAMES[a > b ? "ladki" : "ladke"] + " lead by " + Math.abs(a - b); });
    listeners.forEach(function (f) { f(); });
  }
  function count(el, to) {
    var from = Number(el.dataset.now || 0), t0 = performance.now(); el.dataset.now = to;
    if (reduced || document.hidden) { el.textContent = to; return; }
    requestAnimationFrame(function step(now) {
      if (Number(el.dataset.now) !== to) return;
      var t = Math.max(0, Math.min(1, (now - t0) / 1000)); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    });
  }

  /* ── Sheet and winner screen ── */
  document.body.insertAdjacentHTML("beforeend",
    '<dialog class="bt" id="btSheet" aria-labelledby="btTitle"><form method="dialog"><button class="bt-x" aria-label="Close">&times;</button></form>' +
      '<div id="btSide"><h2>Whose side are you on?</h2><div class="bt-sides">' + ["ladki", "ladke"].map(function (s) {
        return '<button type="button" data-side="' + s + '"><img src="' + S + (s === "ladki" ? "bride" : "groom") + '.webp" alt=""><b>' + NAMES[s] + "</b></button>"; }).join("") + "</div></div>" +
      '<div id="btPlay"><h2 id="btTitle"></h2><p id="btHint"></p><div class="bt-ch" id="btCh" role="group" aria-label="Challenge"></div><ol class="bt-slots" id="btSlots"></ol><p class="bt-err" id="btErr" role="alert"></p>' +
      '<div class="bt-row"><label class="btn" id="btAdd">Choose photos<input type="file" id="btFile" accept="image/*" multiple></label><button type="button" class="btn" id="btSample">Use sample photos</button></div>' +
      '<button type="button" class="btn pri" id="btSend"></button><button type="button" class="bt-link" id="btNext">Give me another challenge</button><button type="button" class="bt-link" id="btSwitch"></button></div></dialog>' +
    '<dialog class="bt bt-win" id="btWin" aria-labelledby="btWinner"><form method="dialog"><button class="bt-x" aria-label="Close">&times;</button></form><div class="bt-photo"><img id="btWinImg" alt=""></div><div><h2 id="btWinner"></h2><p class="bt-final"><span id="btA"></span> to <span id="btB"></span></p><p id="btForfeit"></p>' +
      '<a class="btn pri" target="_blank" rel="noopener" href="https://wa.me/919185140660?text=' + encodeURIComponent("Hi OurMoment, I played the " + document.title.split(":")[0] + " demo. We want Ladkiwale vs Ladkewale at our wedding. Please share the details.") + '">Get this for our wedding</a><button type="button" class="bt-link" id="btAgain">Start again</button></div></dialog>' +
    '<div class="bt-toast" id="btToast" role="status"></div>');

  function toast(t) { var el = $("#btToast"); el.textContent = t; el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); }
  function room() { return SLOTS - state[active.id][me].length; }
  function open_() { return CH.filter(function (c) { return state[c.id][me].length < SLOTS; }); }
  function surprise() { var l = open_().filter(function (c) { return c !== active; }), fresh = l.filter(function (c) { return !state[c.id][me].length; }); l = fresh.length ? fresh : l; return l[Math.floor(Math.random() * l.length)] || open_()[0]; }
  function clearPicked() { picked.forEach(function (p) { if (p.own) URL.revokeObjectURL(p.src); }); picked = []; }

  function play(id, side) {
    back = document.activeElement; active = find(id) || null; clearPicked();
    if (side) setSide(side);
    if (!$("#btSheet").open) $("#btSheet").showModal(); paint();
  }
  function setSide(s) { me = s; document.documentElement.dataset.side = s; }
  function paint() {
    $("#btSide").hidden = !!me; $("#btPlay").hidden = !me; if (!me) return;
    if (!active || room() < 1) active = surprise();
    if (!active) { $("#btSheet").close(); return finish(); }
    $("#btTitle").textContent = active.label; $("#btHint").textContent = active.hint;
    $("#btCh").innerHTML = CH.filter(function (c) { return c.cat === active.cat; }).map(function (c) { var n = state[c.id][me].length; return '<button type="button" data-ch="' + c.id + '" aria-pressed="' + (c === active) + '"' + (n === SLOTS ? " disabled" : "") + ">" + c.label + " <small>" + n + "/3</small></button>"; }).join("");
    var chips = $("#btCh"), on = chips.querySelector("[aria-pressed=true]"); chips.scrollLeft = on.offsetLeft - chips.offsetLeft - 24;
    var old = state[active.id][me], list = old.concat(picked), h = "";
    for (var i = 0; i < SLOTS; i++) h += list[i] ? '<li class="on"><img src="' + list[i].src + '" alt="Photo ' + (i + 1) + '">' + (i >= old.length ? '<button type="button" data-drop="' + (i - old.length) + '" aria-label="Remove photo ' + (i + 1) + '">&times;</button>' : "") + "</li>" : "<li>" + (i + 1) + "</li>";
    $("#btSlots").innerHTML = h;
    var full = picked.length >= room(); $(".bt-row").hidden = full;
    $("#btSend").disabled = !picked.length;
    $("#btSend").textContent = picked.length ? "Send for " + (picked.length * PHOTO + (full ? BONUS : 0)) + " points" : "Add up to " + room() + (room() === 1 ? " photo" : " photos");
    $("#btSwitch").textContent = "Playing for " + NAMES[me] + ". Switch side";
  }
  /* The other family answers the challenge you just finished. */
  function rival(id) {
    var side = other(me), c = find(id);
    if (state[c.id][side].length >= SLOTS || $("dialog[open]")) return;
    var p = sample(c, side, state[c.id][side].length); p.fresh = true; p.at = Date.now(); state[c.id][side].push(p);
    changed(); toast(p.name + " added a photo for " + NAMES[side]);
  }
  function finish() {
    clearTimeout(timer);
    var a = score("ladki"), b = score("ladke"), w = a === b ? null : a > b ? "ladki" : "ladke";
    $("#btWinner").innerHTML = w ? NAMES[w] + " <em>win</em>" : "It’s <em>a tie</em>";
    $("#btWinImg").src = w ? S + (w === "ladki" ? "bride" : "groom") + ".webp" : S + "gallery-4.webp";
    $("#btA").textContent = a; $("#btB").textContent = b;
    $("#btForfeit").textContent = w ? NAMES[other(w)] + " now dance to any song the winners pick." : "Both families on the dance floor. Now.";
    $("#btWin").showModal();
  }

  $("#btSheet").addEventListener("click", function (e) {
    if (e.target === this) return this.close();
    var t = e.target.closest("[data-side],[data-ch],[data-drop]"); if (!t) return;
    if (t.dataset.side) setSide(t.dataset.side);
    else if (t.dataset.ch) { active = find(t.dataset.ch); clearPicked(); $("#btErr").textContent = ""; }
    else { var x = picked.splice(+t.dataset.drop, 1)[0]; if (x.own) URL.revokeObjectURL(x.src); }
    paint();
  });
  $("#btSheet").addEventListener("close", function () { $("#btErr").textContent = ""; if (back && back.isConnected) back.focus({ preventScroll: true }); });
  $("#btNext").onclick = function () { active = surprise(); clearPicked(); $("#btErr").textContent = ""; paint(); };
  $("#btSwitch").onclick = function () { me = null; clearPicked(); paint(); };
  $("#btFile").onchange = function (e) {
    var files = Array.from(e.target.files), free = room() - picked.length; e.target.value = "";
    var ok = files.filter(function (f) { return /^image\//.test(f.type); });
    $("#btErr").textContent = ok.length > free ? "Three photos per challenge. The extra ones were left out." : ok.length < files.length ? "Only photos can be added." : "";
    Promise.all(ok.slice(0, free).map(function (f) {
      return new Promise(function (done) {
        var im = new Image(), u = URL.createObjectURL(f);
        im.onload = function () { done({ src: u, thumb: u, r: im.naturalWidth / im.naturalHeight, own: true }); };
        im.onerror = function () { URL.revokeObjectURL(u); $("#btErr").textContent = "One photo would not open. Try another one."; done(null); };
        im.src = u;
      });
    })).then(function (l) { picked = picked.concat(l.filter(Boolean)).slice(0, room()); paint(); });
  };
  $("#btSample").onclick = function () { var n = state[active.id][me].length; while (picked.length < room()) picked.push(sample(active, me, n + picked.length)); paint(); };
  $("#btSend").onclick = function () {
    var id = active.id, gain = picked.length * PHOTO + (picked.length === room() ? BONUS : 0), now = Date.now();
    picked.forEach(function (p, i) { state[id][me].push({ id: "me" + now + i, src: p.src, thumb: p.thumb, r: p.r, name: p.own ? "You" : p.name, note: p.note || "", album: id, side: me, city: NAMES[me], base: 0, fresh: true, at: now }); });
    picked = []; $("#btSheet").close(); changed(); toast("+" + gain + " for " + NAMES[me]);
    clearTimeout(timer); timer = setTimeout(open_().length ? function () { rival(id); } : finish, open_().length ? 4500 : 2200);
    document.dispatchEvent(new CustomEvent("battle:sent", { detail: id }));
  };
  $("#btAgain").onclick = function () { $("#btWin").close(); me = null; delete document.documentElement.dataset.side; reset(); changed(); window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); };
  $("#btWin").addEventListener("click", function (e) { if (e.target === this) this.close(); });
  document.addEventListener("click", function (e) {
    var p = e.target.closest("[data-play]"), f = e.target.closest("[data-finish]");
    if (p) play(p.dataset.play, p.dataset.for); else if (f) finish();
  });
  /* A list of challenges to pick from, shared by both designs. */
  function rows(list) {
    return '<ul class="ideas">' + list.map(function (c) {
      return '<li id="i-' + c.id + '"><div><h3>' + c.label + "</h3><p>" + c.hint + "</p></div><span>" + ["ladki", "ladke"].map(function (s) {
        var n = state[c.id][s].length;
        return '<button type="button" class="' + s + (n === SLOTS ? " full" : "") + '" data-play="' + c.id + '" data-for="' + s + '"' + (n === SLOTS ? " disabled" : "") + ">" + NAMES[s] + " <b>" + n + "/3</b></button>";
      }).join("") + "</span></li>";
    }).join("") + "</ul>";
  }
  reset();
  return { CATS: CATS, find: find, rows: rows, CH: CH, NAMES: NAMES, SLOTS: SLOTS, items: items, list: function (id, side) { return state[id][side]; }, points: points, play: play, onChange: function (f) { listeners.push(f); }, start: changed };
})();
