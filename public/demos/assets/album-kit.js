/*!
 * OurMoment AlbumKit — guest photo uploads + admin console for the Wedding Memories demos.
 * Demo storage: photos live in this browser (IndexedDB). For a real, shared album replace the
 * four functions in the "STORAGE" block with calls to your own backend (Supabase / Firebase / S3).
 * Demo admin login: admin / 1111   (change ADMIN below)
 */
(function () {
  "use strict";

  var ADMIN = { user: "admin", pass: "1111", showHint: true };
  var MAX_FILES = 20, MAX_BYTES = 40 * 1024 * 1024, FULL_EDGE = 2000, THUMB_EDGE = 640;

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "tab"; }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } }

  function init(opts) {
    opts = opts || {};
    var key = opts.key || "album";
    var title = opts.title || "Our wedding";
    var theme = opts.theme || {};
    var onChange = typeof opts.onChange === "function" ? opts.onChange : function () {};
    var memory = {};

    /* ───────────── STORAGE ───────────── */
    var DB_NAME = "ourmoment-album-" + key, STORE = "photos", dbPromise = null;
    function db() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise(function (resolve, reject) {
        if (!window.indexedDB) { reject(new Error("This browser cannot store photos privately (IndexedDB missing).")); return; }
        var req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function () { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: "id" }); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error("Could not open photo storage.")); };
      });
      return dbPromise;
    }
    function tx(mode, fn) {
      return db().then(function (d) {
        return new Promise(function (resolve, reject) {
          var t = d.transaction(STORE, mode), r = fn(t.objectStore(STORE));
          t.oncomplete = function () { resolve(r && r.result); };
          t.onerror = t.onabort = function () { reject(t.error || new Error("Storage error")); };
        });
      });
    }
    function dbAll() { return tx("readonly", function (s) { return s.getAll(); }).then(function (a) { return a || []; }); }
    function dbPut(rec) { return tx("readwrite", function (s) { return s.put(rec); }); }
    function dbDelete(id) { return tx("readwrite", function (s) { return s.delete(id); }); }

    var CFG_KEY = "om-album-cfg-" + key;
    function loadCfg() {
      var c = null;
      try { c = JSON.parse(localStorage.getItem(CFG_KEY) || "null"); } catch (e) { c = memory.cfg || null; }
      if (!c || !c.albums || !c.albums.length) c = { albums: (opts.albums || [{ id: "all", label: "Moments" }]).map(function (a) { return { id: a.id, label: a.label }; }), autoPublish: true };
      return c;
    }
    var cfg = loadCfg();
    function saveCfg() { memory.cfg = cfg; try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) {} }

    /* ───────────── IMAGE PROCESSING ───────────── */
    function loadImage(file) {
      if (window.createImageBitmap) {
        return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (b) { return { src: b, w: b.width, h: b.height }; }).catch(function () { return viaImg(file); });
      }
      return viaImg(file);
    }
    function viaImg(file) {
      return new Promise(function (resolve, reject) {
        var u = URL.createObjectURL(file), im = new Image();
        im.onload = function () { resolve({ src: im, w: im.naturalWidth, h: im.naturalHeight, done: function () { URL.revokeObjectURL(u); } }); };
        im.onerror = function () { URL.revokeObjectURL(u); reject(new Error("unsupported")); };
        im.src = u;
      });
    }
    function toBlob(img, edge, q) {
      var s = Math.min(1, edge / Math.max(img.w, img.h)), w = Math.max(1, Math.round(img.w * s)), h = Math.max(1, Math.round(img.h * s));
      var c = document.createElement("canvas"); c.width = w; c.height = h;
      var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(img.src, 0, 0, w, h);
      return new Promise(function (resolve, reject) { c.toBlob(function (b) { b ? resolve({ blob: b, w: w, h: h }) : reject(new Error("encode")); }, "image/jpeg", q); });
    }
    function processFile(file) {
      if (!/^image\//.test(file.type) && !/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name)) return Promise.reject(new Error("Only photos can be added."));
      if (file.size > MAX_BYTES) return Promise.reject(new Error("That photo is larger than 40 MB."));
      return loadImage(file).then(function (img) {
        return toBlob(img, FULL_EDGE, 0.86).then(function (full) {
          return toBlob(img, THUMB_EDGE, 0.8).then(function (th) {
            if (img.done) img.done();
            return { blob: full.blob, thumb: th.blob, w: full.w, h: full.h };
          });
        });
      }).catch(function () { throw new Error("We couldn't read “" + file.name + "”. Try a JPG or PNG."); });
    }
    function saveFiles(files, meta, progress) {
      var done = 0, failed = [];
      var chain = Promise.resolve();
      files.forEach(function (f, i) {
        chain = chain.then(function () {
          if (progress) progress(i + 1, files.length);
          return processFile(f).then(function (p) {
            var rec = { id: uid(), album: meta.album, name: meta.name || "A guest", note: meta.note || "", blob: p.blob, thumb: p.thumb, w: p.w, h: p.h, fileName: f.name || "photo.jpg", createdAt: new Date().toISOString(), status: meta.status, by: meta.by };
            return dbPut(rec).then(function () { done++; });
          }).catch(function (e) { failed.push(e.message); });
        });
      });
      return chain.then(function () { return { done: done, failed: failed }; });
    }

    /* ───────────── PUBLIC DATA ───────────── */
    var liveUrls = [];
    function live() {
      liveUrls.forEach(function (u) { URL.revokeObjectURL(u); }); liveUrls = [];
      return dbAll().then(function (rows) {
        return rows.filter(function (r) { return r.status !== "hidden"; })
          .sort(function (a, b) { return b.createdAt < a.createdAt ? -1 : 1; })
          .map(function (r) {
            var u = URL.createObjectURL(r.blob), t = r.thumb ? URL.createObjectURL(r.thumb) : u; liveUrls.push(u, t);
            return { id: r.id, album: r.album, name: r.name, note: r.note, src: u, thumb: t, w: r.w, h: r.h, createdAt: r.createdAt, uploaded: true };
          });
      }).catch(function () { return []; });
    }
    function changed() { try { onChange(); } catch (e) {} }

    /* ───────────── STYLES ───────────── */
    var css = document.createElement("style");
    var T = {
      accent: theme.accent || "#8b1f45", accentInk: theme.accentInk || "#fff", bg: theme.bg || "#fffaf5", card: theme.card || "#fff",
      ink: theme.ink || "#2c1f25", soft: theme.soft || "#7b6770", line: theme.line || "rgba(60,30,40,.13)", tint: theme.tint || "rgba(139,31,69,.07)",
      font: theme.font || "system-ui,-apple-system,'Segoe UI',sans-serif", display: theme.display || "Georgia,serif", backdrop: theme.backdrop || "rgba(25,12,18,.66)"
    };
    css.textContent =
      ".ak-dlg{--a:" + T.accent + ";--ai:" + T.accentInk + ";--bg:" + T.bg + ";--card:" + T.card + ";--ink:" + T.ink + ";--soft:" + T.soft + ";--line:" + T.line + ";--tint:" + T.tint + ";font-family:" + T.font + ";color:var(--ink);background:var(--bg);border:1px solid var(--line);padding:0;border-radius:24px;box-shadow:0 40px 120px rgba(0,0,0,.45);max-width:none;margin:auto}" +
      ".ak-dlg::backdrop{background:" + T.backdrop + ";backdrop-filter:blur(8px)}" +
      ".ak-dlg *{box-sizing:border-box}.ak-dlg button{font-family:inherit;cursor:pointer}" +
      ".ak-up{width:min(560px,calc(100vw - 20px));max-height:calc(100svh - 20px);overflow:auto}" +
      ".ak-pad{padding:26px 26px 22px}.ak-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:20px;line-height:1;z-index:3}" +
      ".ak-h{font:500 34px/1.02 " + T.display + ";letter-spacing:-.01em;padding-right:44px}.ak-sub{margin-top:8px;color:var(--soft);font-size:13px;line-height:1.55}" +
      ".ak-lab{display:block;margin:18px 0 8px;font:700 10px " + T.font + ";letter-spacing:.16em;text-transform:uppercase;color:var(--soft)}" +
      ".ak-chips{display:flex;flex-wrap:wrap;gap:7px}.ak-chip{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;transition:.18s}" +
      ".ak-chip[aria-pressed=true]{background:var(--a);border-color:var(--a);color:var(--ai)}" +
      ".ak-in,.ak-ta,.ak-sel{width:100%;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);padding:12px 13px;font:15px " + T.font + ";outline:none}.ak-in:focus,.ak-ta:focus,.ak-sel:focus{border-color:var(--a);box-shadow:0 0 0 3px var(--tint)}.ak-ta{min-height:70px;resize:vertical}" +
      ".ak-drop{margin-top:4px;border:1.5px dashed color-mix(in srgb,var(--a) 45%,transparent);border-radius:18px;background:var(--tint);padding:22px 16px;text-align:center;transition:.2s}.ak-drop.over{background:color-mix(in srgb,var(--a) 14%,transparent);transform:scale(1.01)}" +
      ".ak-drop b{display:block;font:500 22px " + T.display + "}.ak-drop span{display:block;margin-top:3px;color:var(--soft);font-size:12.5px}" +
      ".ak-btns{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin-top:14px}" +
      ".ak-btn{border:1px solid var(--a);background:transparent;color:var(--a);border-radius:999px;padding:11px 18px;font-size:13.5px;font-weight:700;transition:.18s}.ak-btn:hover{background:var(--tint)}" +
      ".ak-btn.pri{background:var(--a);color:var(--ai);box-shadow:0 10px 24px color-mix(in srgb,var(--a) 30%,transparent)}.ak-btn.pri:hover{filter:brightness(1.08)}.ak-btn[disabled]{opacity:.5;pointer-events:none}.ak-btn.sm{padding:7px 12px;font-size:12px}.ak-btn.dng{border-color:#c0392b;color:#c0392b}" +
      ".ak-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px;margin-top:14px}.ak-th{position:relative;aspect-ratio:1;border-radius:11px;overflow:hidden;background:var(--tint)}.ak-th img{width:100%;height:100%;object-fit:cover}" +
      ".ak-th button{position:absolute;top:4px;right:4px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(0,0,0,.62);color:#fff;font-size:14px;line-height:1}" +
      ".ak-go{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:14px;position:sticky;bottom:-22px;padding:16px 0 4px;background:linear-gradient(transparent,var(--bg) 32%)}.ak-go .ak-btn{flex:1}" +
      ".ak-msg{min-height:18px;margin-top:10px;font-size:12.5px;color:var(--soft)}.ak-msg.err{color:#c0392b}" +
      ".ak-fine{margin-top:14px;color:var(--soft);font-size:11px;line-height:1.6;text-align:center}" +
      ".ak-ok{text-align:center;padding:30px 10px 10px}.ak-ok i{display:grid;place-items:center;width:68px;height:68px;margin:0 auto 14px;border-radius:50%;background:var(--tint);color:var(--a);font:normal 30px/1 " + T.display + "}" +
      ".ak-bar{height:5px;border-radius:9px;background:var(--tint);overflow:hidden;margin-top:12px}.ak-bar i{display:block;height:100%;width:0;background:var(--a);transition:width .25s}" +
      /* admin */
      ".ak-adm{width:min(1120px,calc(100vw - 20px));height:min(780px,calc(100svh - 20px));display:flex;flex-direction:column;overflow:hidden}" +
      ".ak-login{margin:auto;width:min(380px,92%);padding:30px 6px}.ak-login .ak-in{margin-bottom:10px}" +
      ".ak-top{display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid var(--line);flex:none}.ak-top h2{font:500 26px/1 " + T.display + "}.ak-top small{display:block;margin-top:3px;color:var(--soft);font:12px " + T.font + "}.ak-sp{flex:1}" +
      ".ak-cols{display:grid;grid-template-columns:250px 1fr;flex:1;min-height:0}" +
      ".ak-side{border-right:1px solid var(--line);padding:16px 14px;overflow:auto;background:color-mix(in srgb,var(--bg) 92%,var(--a))}" +
      ".ak-side h3,.ak-main h3{font:700 10px " + T.font + ";letter-spacing:.16em;text-transform:uppercase;color:var(--soft);margin:0 6px 10px}" +
      ".ak-tab{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;color:var(--ink);border-radius:12px;padding:10px 10px;text-align:left;font-size:14px;font-weight:600}.ak-tab:hover{background:var(--tint)}" +
      ".ak-tab.on{background:var(--a);color:var(--ai)}.ak-tab .n{margin-left:auto;font-size:11px;opacity:.75;font-weight:700}" +
      ".ak-tabrow{display:flex;align-items:center;gap:4px}.ak-tabrow .ak-tab{flex:1;min-width:0}.ak-tabrow .ak-tab span.l{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ak-ico{flex:none;width:28px;height:28px;border-radius:8px;border:0;background:transparent;color:var(--soft);font-size:13px}.ak-ico:hover{background:var(--tint);color:var(--a)}" +
      ".ak-new{display:flex;gap:6px;margin:14px 0 6px}.ak-new .ak-in{padding:10px 11px;font-size:13.5px;min-width:0}.ak-new .ak-btn{padding:9px 14px;white-space:nowrap;border-radius:12px;flex:none}" +
      ".ak-set{margin:16px 6px 0;padding-top:14px;border-top:1px solid var(--line);font-size:12.5px;color:var(--soft);line-height:1.5}.ak-set label{display:flex;gap:9px;align-items:flex-start;cursor:pointer}.ak-set input{margin-top:2px;accent-color:var(--a);width:16px;height:16px}" +
      ".ak-main{display:flex;flex-direction:column;min-width:0;min-height:0;padding:16px 18px 0}" +
      ".ak-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-bottom:12px;border-bottom:1px solid var(--line)}.ak-tools .ak-sel{width:auto;padding:8px 10px;font-size:13px}.ak-tools label{display:flex;gap:7px;align-items:center;font-size:13px;color:var(--soft)}.ak-tools input[type=checkbox]{accent-color:var(--a);width:17px;height:17px}" +
      ".ak-list{flex:1;overflow:auto;padding:6px 0 18px}" +
      ".ak-row{display:grid;grid-template-columns:22px 84px 1fr;gap:14px;align-items:center;padding:12px 4px;border-bottom:1px solid var(--line)}.ak-row.hid{opacity:.6}" +
      ".ak-row input[type=checkbox]{accent-color:var(--a);width:18px;height:18px}" +
      ".ak-rt{width:84px;height:84px;border-radius:12px;overflow:hidden;border:0;padding:0;background:var(--tint)}.ak-rt img{width:100%;height:100%;object-fit:cover;display:block}" +
      ".ak-rb b{font-size:14.5px}.ak-rb em{display:block;margin-top:2px;font:italic 14px " + T.display + ";color:var(--soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.ak-rb small{color:var(--soft);font-size:11.5px;margin-left:6px}" +
      ".ak-ra{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-top:9px}.ak-ra .ak-sel{width:auto;padding:7px 9px;font-size:12.5px;border-radius:10px}" +
      ".ak-pill{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:6px 11px;font-size:11.5px;font-weight:700;color:var(--soft)}.ak-pill.live{background:#e9f7ee;border-color:#bfe4cb;color:#1d7a43}" +
      ".ak-empty{margin:54px auto;max-width:360px;text-align:center;color:var(--soft);font-size:14px;line-height:1.7}.ak-empty b{display:block;margin-bottom:6px;font:500 26px " + T.display + ";color:var(--ink)}" +
      ".ak-zoom{position:fixed;inset:0;z-index:5;display:grid;place-items:center;background:rgba(10,6,8,.9);padding:20px}.ak-zoom img{max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 30px 90px rgba(0,0,0,.6)}.ak-zoom .ak-x{top:16px;right:16px;background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.3)}" +
      "@media(max-width:760px){.ak-dlg{border-radius:20px}.ak-pad{padding:22px 18px 18px}.ak-h{font-size:30px}" +
      ".ak-adm{width:calc(100vw - 12px);height:calc(100svh - 12px)}.ak-top{padding:12px 14px;flex-wrap:wrap}.ak-top h2{font-size:22px}" +
      ".ak-cols{grid-template-columns:1fr;grid-template-rows:auto 1fr}.ak-side{border-right:0;border-bottom:1px solid var(--line);padding:10px 12px;max-height:44svh}" +
      ".ak-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}.ak-tabs::-webkit-scrollbar{display:none}.ak-tabrow{flex:none}.ak-tab{width:auto;white-space:nowrap}.ak-side h3{display:none}" +
      ".ak-tabrow .ak-ico{display:none}.ak-tabrow:has(.on) .ak-ico{display:grid}.ak-set small{display:none}.ak-main{padding:12px 12px 0}.ak-row{grid-template-columns:20px 68px 1fr;gap:10px}.ak-rt{width:68px;height:68px}}" +
      "@media(prefers-reduced-motion:reduce){.ak-dlg *{transition:none!important}}";
    document.head.appendChild(css);

    /* ───────────── DOM HELPERS ───────────── */
    function mkDialog(cls) {
      var d = document.createElement("dialog"); d.className = "ak-dlg " + cls; document.body.appendChild(d);
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
      return d;
    }
    function albumLabel(id) { for (var i = 0; i < cfg.albums.length; i++) if (cfg.albums[i].id === id) return cfg.albums[i].label; return "Unsorted"; }

    /* ───────────── GUEST UPLOAD ───────────── */
    var upDlg = null, up = null;
    function openUpload(albumId) {
      if (!upDlg) upDlg = mkDialog("ak-up");
      up = { album: albumId && albumId !== "all" ? albumId : cfg.albums[0].id, files: [], busy: false, done: null };
      renderUpload();
      if (!upDlg.open) upDlg.showModal();
    }
    function renderUpload() {
      if (up.done) {
        upDlg.innerHTML = '<button class="ak-x" aria-label="Close" data-close>×</button><div class="ak-pad"><div class="ak-ok"><i>♡</i><div class="ak-h" style="padding:0">Thank you!</div>' +
          '<p class="ak-sub">' + up.done.done + ' photo' + (up.done.done === 1 ? "" : "s") + ' added to <b>' + esc(albumLabel(up.album)) + '</b>.' + (cfg.autoPublish ? " It is in the album now." : " It will appear once the couple approves it.") + '</p>' +
          (up.done.failed.length ? '<p class="ak-msg err">' + esc(up.done.failed.join(" ")) + '</p>' : "") +
          '<div class="ak-btns"><button class="ak-btn" data-more>Add more</button><button class="ak-btn pri" data-close>See the album</button></div></div></div>';
        upDlg.querySelectorAll("[data-close]").forEach(function (b) { b.onclick = function () { upDlg.close(); }; });
        upDlg.querySelector("[data-more]").onclick = function () { up = { album: up.album, files: [], busy: false, done: null }; renderUpload(); };
        return;
      }
      var touch = window.matchMedia && matchMedia("(pointer:coarse)").matches;
      upDlg.innerHTML = '<button class="ak-x" aria-label="Close" data-close>×</button><div class="ak-pad">' +
        '<div class="ak-h">Add your photos</div><p class="ak-sub">Share your pictures from ' + esc(title) + '’s wedding. They will appear in the album.</p>' +
        '<span class="ak-lab">Which celebration?</span><div class="ak-chips" role="group" aria-label="Celebration">' +
        cfg.albums.map(function (a) { return '<button type="button" class="ak-chip" data-album="' + esc(a.id) + '" aria-pressed="' + (a.id === up.album) + '">' + esc(a.label) + '</button>'; }).join("") + '</div>' +
        '<span class="ak-lab">Your photos</span>' +
        '<div class="ak-drop" data-drop><b>' + (touch ? "Tap to add photos" : "Drop photos here") + '</b><span>JPG, PNG or WebP · up to ' + MAX_FILES + ' at a time</span>' +
        '<div class="ak-btns">' + (touch ? '<button type="button" class="ak-btn pri" data-cam>📷 Take a photo</button>' : "") +
        '<button type="button" class="ak-btn' + (touch ? "" : " pri") + '" data-pick>' + (touch ? "🖼 Choose from gallery" : "Choose photos") + '</button></div></div>' +
        '<input type="file" accept="image/*" multiple hidden data-fpick><input type="file" accept="image/*" capture="environment" hidden data-fcam>' +
        '<div class="ak-thumbs" data-thumbs></div>' +
        '<span class="ak-lab">Your name</span><input class="ak-in" data-name maxlength="40" placeholder="e.g. Meera Aunty" autocomplete="name">' +
        '<span class="ak-lab">A line for the couple <span style="text-transform:none;letter-spacing:0;font-weight:500">(optional)</span></span><textarea class="ak-ta" data-note maxlength="180" placeholder="Write a wish or a memory…"></textarea>' +
        '<div class="ak-msg" data-msg role="status" aria-live="polite"></div><div class="ak-bar" data-bar hidden><i></i></div>' +
        '<div class="ak-go"><button class="ak-btn pri" type="button" data-send disabled>Share photos</button></div>' +
        '<p class="ak-fine">Demo preview · photos you add are saved in this browser only.</p></div>';
      var $ = function (s) { return upDlg.querySelector(s); };
      upDlg.querySelectorAll("[data-close]").forEach(function (b) { b.onclick = function () { upDlg.close(); }; });
      upDlg.querySelectorAll("[data-album]").forEach(function (b) { b.onclick = function () { up.album = b.dataset.album; upDlg.querySelectorAll("[data-album]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); }; });
      var nameEl = $("[data-name]"), noteEl = $("[data-note]");
      try { nameEl.value = sessionStorage.getItem("om-guest-name") || ""; } catch (e) {}
      function addFiles(list) {
        var arr = Array.prototype.slice.call(list || []).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(f.name); });
        arr.forEach(function (f) { if (up.files.length < MAX_FILES) up.files.push(f); });
        paint();
      }
      function paint() {
        var box = $("[data-thumbs]"); box.innerHTML = "";
        up.files.forEach(function (f, i) {
          var d = document.createElement("div"); d.className = "ak-th";
          var im = document.createElement("img"); im.alt = ""; var u = URL.createObjectURL(f); im.src = u; im.onload = function () { URL.revokeObjectURL(u); };
          var x = document.createElement("button"); x.type = "button"; x.setAttribute("aria-label", "Remove photo"); x.textContent = "×"; x.onclick = function () { up.files.splice(i, 1); paint(); };
          d.appendChild(im); d.appendChild(x); box.appendChild(d);
        });
        var s = $("[data-send]"); s.disabled = !up.files.length || up.busy;
        s.textContent = up.files.length ? "Share " + up.files.length + " photo" + (up.files.length === 1 ? "" : "s") : "Share photos";
      }
      $("[data-pick]").onclick = function () { $("[data-fpick]").click(); };
      var cam = $("[data-cam]"); if (cam) cam.onclick = function () { $("[data-fcam]").click(); };
      $("[data-fpick]").onchange = function (e) { addFiles(e.target.files); e.target.value = ""; };
      $("[data-fcam]").onchange = function (e) { addFiles(e.target.files); e.target.value = ""; };
      var drop = $("[data-drop]");
      ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("over"); }); });
      ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("over"); }); });
      drop.addEventListener("drop", function (e) { addFiles(e.dataTransfer && e.dataTransfer.files); });
      $("[data-send]").onclick = function () {
        if (!up.files.length || up.busy) return;
        up.busy = true; var msg = $("[data-msg]"), bar = $("[data-bar]"); bar.hidden = false; msg.className = "ak-msg"; $("[data-send]").disabled = true;
        var nm = nameEl.value.trim(); try { sessionStorage.setItem("om-guest-name", nm); } catch (e) {}
        saveFiles(up.files, { album: up.album, name: nm, note: noteEl.value.trim(), status: cfg.autoPublish ? "live" : "hidden", by: "guest" }, function (i, n) {
          msg.textContent = "Saving photo " + i + " of " + n + "…"; bar.firstChild.style.width = Math.round((i - 1) / n * 100) + "%";
        }).then(function (r) {
          up.busy = false;
          if (!r.done) { msg.className = "ak-msg err"; msg.textContent = r.failed.join(" ") || "Nothing could be saved."; bar.hidden = true; paint(); return; }
          up.done = r; changed(); renderUpload();
        }).catch(function (e) { up.busy = false; msg.className = "ak-msg err"; msg.textContent = e.message; bar.hidden = true; paint(); });
      };
      paint();
    }

    /* ───────────── ADMIN ───────────── */
    var adDlg = null, ad = null, adUrls = [];
    function isAuthed() { try { return sessionStorage.getItem("om-admin-" + key) === "1"; } catch (e) { return !!memory.auth; } }
    function setAuthed(v) { memory.auth = v; try { v ? sessionStorage.setItem("om-admin-" + key, "1") : sessionStorage.removeItem("om-admin-" + key); } catch (e) {} }
    function openAdmin() {
      if (!adDlg) adDlg = mkDialog("ak-adm");
      ad = { tab: "all", sel: {}, rows: [] };
      isAuthed() ? renderAdmin() : renderLogin();
      if (!adDlg.open) adDlg.showModal();
    }
    function renderLogin() {
      adDlg.innerHTML = '<button class="ak-x" aria-label="Close" data-close>×</button><form class="ak-login" data-form autocomplete="off"><div class="ak-h" style="padding:0">Album admin</div><p class="ak-sub">Sign in to manage ' + esc(title) + '’s photos, tabs and folders.</p>' +
        '<span class="ak-lab">Username</span><input class="ak-in" name="u" autocomplete="username" autocapitalize="none" required>' +
        '<span class="ak-lab">Password</span><input class="ak-in" name="p" type="password" autocomplete="current-password" required>' +
        '<div class="ak-msg" data-msg role="alert"></div><div class="ak-go"><button class="ak-btn pri" type="submit">Sign in</button></div>' +
        (ADMIN.showHint ? '<p class="ak-fine">Demo access · username <b>' + esc(ADMIN.user) + '</b> · password <b>' + esc(ADMIN.pass) + '</b></p>' : "") + '</form>';
      adDlg.querySelector("[data-close]").onclick = function () { adDlg.close(); };
      adDlg.querySelector("[data-form]").onsubmit = function (e) {
        e.preventDefault(); var f = e.currentTarget;
        if (f.u.value.trim() === ADMIN.user && f.p.value === ADMIN.pass) { setAuthed(true); renderAdmin(); }
        else { var m = adDlg.querySelector("[data-msg]"); m.className = "ak-msg err"; m.textContent = "That username or password is not right."; }
      };
    }
    function renderAdmin() {
      adDlg.innerHTML = '<button class="ak-x" style="display:none" data-x></button>' +
        '<div class="ak-top"><div><h2>Album admin</h2><small>' + esc(title) + ' · uploaded photos</small></div><span class="ak-sp"></span>' +
        '<button class="ak-btn pri sm" data-add>+ Add photos</button><button class="ak-btn sm" data-out>Sign out</button><button class="ak-btn sm" data-close>Close</button></div>' +
        '<div class="ak-cols"><aside class="ak-side"><h3>Tabs &amp; folders</h3><div class="ak-tabs" data-tabs></div>' +
        '<form class="ak-new" data-new><input class="ak-in" maxlength="24" placeholder="New tab name" aria-label="New tab name"><button class="ak-btn pri sm" type="submit">Add tab</button></form>' +
        '<div class="ak-set"><label><input type="checkbox" data-auto ' + (cfg.autoPublish ? "checked" : "") + '><span>Publish guest photos instantly<br><small>Off = new uploads stay hidden until you switch them Live.</small></span></label></div></aside>' +
        '<main class="ak-main"><div class="ak-tools" data-tools></div><div class="ak-list" data-list></div></main></div>' +
        '<input type="file" accept="image/*" multiple hidden data-afile>';
      var $ = function (s) { return adDlg.querySelector(s); };
      $("[data-close]").onclick = function () { adDlg.close(); };
      $("[data-out]").onclick = function () { setAuthed(false); renderLogin(); };
      $("[data-add]").onclick = function () { $("[data-afile]").click(); };
      $("[data-afile]").onchange = function (e) {
        var files = Array.prototype.slice.call(e.target.files || []); e.target.value = ""; if (!files.length) return;
        var album = ad.tab === "all" ? cfg.albums[0].id : ad.tab;
        var btn = $("[data-add]"); btn.disabled = true;
        saveFiles(files.slice(0, MAX_FILES), { album: album, name: "Couple", note: "", status: "live", by: "admin" }, function (i, n) { btn.textContent = "Saving " + i + "/" + n + "…"; })
          .then(function (r) { btn.disabled = false; btn.textContent = "+ Add photos"; if (r.failed.length) alert(r.failed.join("\n")); changed(); loadRows(); });
      };
      $("[data-auto]").onchange = function (e) { cfg.autoPublish = e.target.checked; saveCfg(); };
      $("[data-new]").onsubmit = function (e) {
        e.preventDefault(); var inp = e.currentTarget.querySelector("input"), label = inp.value.trim(); if (!label) return;
        var id = slug(label), base = id, n = 2; while (cfg.albums.some(function (a) { return a.id === id; })) id = base + "-" + (n++);
        cfg.albums.push({ id: id, label: label }); saveCfg(); inp.value = ""; ad.tab = id; changed(); paintAdmin();
      };
      loadRows();
    }
    function loadRows() {
      dbAll().then(function (rows) { ad.rows = rows.sort(function (a, b) { return b.createdAt < a.createdAt ? -1 : 1; }); paintAdmin(); }).catch(function (e) { adDlg.querySelector("[data-list]").innerHTML = '<div class="ak-empty"><b>Storage unavailable</b>' + esc(e.message) + "</div>"; });
    }
    function count(id) { return ad.rows.filter(function (r) { return id === "all" || r.album === id; }).length; }
    function paintAdmin() {
      var $ = function (s) { return adDlg.querySelector(s); };
      adUrls.forEach(function (u) { URL.revokeObjectURL(u); }); adUrls = [];
      /* tabs */
      var tabs = $("[data-tabs]"); tabs.innerHTML = "";
      function tabBtn(id, label, editable) {
        var row = document.createElement("div"); row.className = "ak-tabrow";
        var b = document.createElement("button"); b.type = "button"; b.className = "ak-tab" + (ad.tab === id ? " on" : "");
        b.innerHTML = '<span class="l">' + esc(label) + '</span><span class="n">' + count(id) + "</span>";
        b.onclick = function () { ad.tab = id; ad.sel = {}; paintAdmin(); }; row.appendChild(b);
        if (editable) {
          var ed = document.createElement("button"); ed.type = "button"; ed.className = "ak-ico"; ed.title = "Rename tab"; ed.setAttribute("aria-label", "Rename " + label); ed.textContent = "✎";
          ed.onclick = function () {
            var inp = document.createElement("input"); inp.className = "ak-in"; inp.value = label; inp.maxLength = 24; inp.style.cssText = "padding:8px 10px;font-size:13.5px";
            row.innerHTML = ""; row.appendChild(inp); inp.focus(); inp.select();
            var fin = function (ok) { var v = inp.value.trim(); if (ok && v) { cfg.albums.forEach(function (a) { if (a.id === id) a.label = v; }); saveCfg(); changed(); } paintAdmin(); };
            inp.onkeydown = function (e) { if (e.key === "Enter") fin(true); if (e.key === "Escape") fin(false); }; inp.onblur = function () { fin(true); };
          };
          var del = document.createElement("button"); del.type = "button"; del.className = "ak-ico"; del.title = "Delete tab"; del.setAttribute("aria-label", "Delete " + label); del.textContent = "🗑";
          del.onclick = function () {
            if (cfg.albums.length < 2) { alert("Keep at least one tab."); return; }
            var n = count(id), target = cfg.albums.filter(function (a) { return a.id !== id; })[0];
            if (!confirm("Delete the “" + label + "” tab?" + (n ? "\n" + n + " photo" + (n === 1 ? "" : "s") + " will move to “" + target.label + "”." : ""))) return;
            Promise.all(ad.rows.filter(function (r) { return r.album === id; }).map(function (r) { r.album = target.id; return dbPut(r); })).then(function () {
              cfg.albums = cfg.albums.filter(function (a) { return a.id !== id; }); saveCfg(); ad.tab = "all"; changed(); loadRows();
            });
          };
          row.appendChild(ed); row.appendChild(del);
        }
        tabs.appendChild(row);
      }
      tabBtn("all", "All photos", false);
      cfg.albums.forEach(function (a) { tabBtn(a.id, a.label, true); });
      /* list */
      var rows = ad.rows.filter(function (r) { return ad.tab === "all" || r.album === ad.tab; });
      var selIds = Object.keys(ad.sel).filter(function (k) { return ad.sel[k]; });
      var opts = cfg.albums.map(function (a) { return '<option value="' + esc(a.id) + '">' + esc(a.label) + "</option>"; }).join("");
      $("[data-tools]").innerHTML = '<label><input type="checkbox" data-all ' + (rows.length && selIds.length === rows.length ? "checked" : "") + '> Select all</label>' +
        '<span style="flex:1"></span>' + (selIds.length ? '<span style="font-size:13px;color:var(--soft)">' + selIds.length + ' selected</span><select class="ak-sel" data-moveto aria-label="Move selected to"><option value="">Move to…</option>' + opts + '</select><button class="ak-btn sm" data-hide>Hide</button><button class="ak-btn sm" data-show>Make live</button><button class="ak-btn sm dng" data-delsel>Delete</button>' :
          '<span style="font-size:13px;color:var(--soft)">' + rows.length + " photo" + (rows.length === 1 ? "" : "s") + (ad.tab === "all" ? "" : " in " + esc(albumLabel(ad.tab))) + "</span>");
      var all = $("[data-all]"); all.onchange = function () { ad.sel = {}; if (all.checked) rows.forEach(function (r) { ad.sel[r.id] = true; }); paintAdmin(); };
      function bulk(fn) { Promise.all(selIds.map(function (id) { var r = ad.rows.filter(function (x) { return x.id === id; })[0]; return r ? fn(r) : null; })).then(function () { ad.sel = {}; changed(); loadRows(); }); }
      var mv = $("[data-moveto]"); if (mv) mv.onchange = function () { if (mv.value) bulk(function (r) { r.album = mv.value; return dbPut(r); }); };
      var hb = $("[data-hide]"); if (hb) hb.onclick = function () { bulk(function (r) { r.status = "hidden"; return dbPut(r); }); };
      var sb = $("[data-show]"); if (sb) sb.onclick = function () { bulk(function (r) { r.status = "live"; return dbPut(r); }); };
      var db_ = $("[data-delsel]"); if (db_) db_.onclick = function () { if (confirm("Delete " + selIds.length + " selected photo" + (selIds.length === 1 ? "" : "s") + "? This cannot be undone.")) bulk(function (r) { return dbDelete(r.id); }); };
      var list = $("[data-list]"); list.innerHTML = "";
      if (!rows.length) { list.innerHTML = '<div class="ak-empty"><b>No photos here yet</b>Photos that guests upload show up in this list. Pick a folder for each one, or tap “+ Add photos” to upload your own.</div>'; return; }
      rows.forEach(function (r) {
        var u = URL.createObjectURL(r.thumb || r.blob); adUrls.push(u);
        var el = document.createElement("div"); el.className = "ak-row" + (r.status === "hidden" ? " hid" : "");
        el.innerHTML = '<input type="checkbox" aria-label="Select photo" ' + (ad.sel[r.id] ? "checked" : "") + '><button class="ak-rt" aria-label="View photo"><img alt="" src="' + u + '"></button>' +
          '<div class="ak-rb"><b>' + esc(r.name) + '</b><small>' + fmtDate(r.createdAt) + (r.by === "admin" ? " · by you" : "") + "</small>" + (r.note ? "<em>“" + esc(r.note) + "”</em>" : "") +
          '<div class="ak-ra"><select class="ak-sel" aria-label="Folder">' + opts + '</select><button class="ak-pill ' + (r.status === "hidden" ? "" : "live") + '" data-st>' + (r.status === "hidden" ? "Hidden" : "● Live") + '</button><button class="ak-btn sm" data-dl>Download</button><button class="ak-btn sm dng" data-del>Delete</button></div></div>';
        el.querySelector("select").value = r.album;
        el.querySelector("input").onchange = function (e) { ad.sel[r.id] = e.target.checked; paintAdmin(); };
        el.querySelector(".ak-rt").onclick = function () {
          var z = document.createElement("div"); z.className = "ak-zoom"; var zu = URL.createObjectURL(r.blob);
          z.innerHTML = '<button class="ak-x" aria-label="Close">×</button><img alt="" src="' + zu + '">'; adDlg.appendChild(z);
          z.onclick = function () { URL.revokeObjectURL(zu); z.remove(); };
        };
        el.querySelector("select").onchange = function (e) { r.album = e.target.value; dbPut(r).then(function () { changed(); loadRows(); }); };
        el.querySelector("[data-st]").onclick = function () { r.status = r.status === "hidden" ? "live" : "hidden"; dbPut(r).then(function () { changed(); loadRows(); }); };
        el.querySelector("[data-dl]").onclick = function () { var du = URL.createObjectURL(r.blob), a = document.createElement("a"); a.href = du; a.download = (r.fileName || "photo").replace(/\.[a-z0-9]+$/i, "") + ".jpg"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(du); }, 4000); };
        el.querySelector("[data-del]").onclick = function () { if (confirm("Delete this photo? This cannot be undone.")) dbDelete(r.id).then(function () { changed(); loadRows(); }); };
        list.appendChild(el);
      });
    }

    return {
      albums: function () { return cfg.albums.map(function (a) { return { id: a.id, label: a.label }; }); },
      live: live, openUpload: openUpload, openAdmin: openAdmin
    };
  }

  window.AlbumKit = { init: init };
})();
