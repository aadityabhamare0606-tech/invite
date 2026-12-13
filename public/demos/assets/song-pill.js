/* SongPill — a small "now playing" widget for the wedding demos.
   SongPill.init({src,title,artist,cover,label,vol,theme:{bg,ink,soft,accent,accentInk,line}})
   Returns {toggle,play,pause,isPlaying,onChange(fn)}.
   To change the song: pass another src/title/artist/cover. Use a track you have the licence for. */
(function(){
  "use strict";
  var CSS = ".sg{position:fixed;z-index:56;left:clamp(12px,3vw,30px);bottom:calc(clamp(12px,3vw,28px) + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:flex-start;gap:10px;font-family:var(--sg-font,system-ui,sans-serif)}" +
  ".sg *{box-sizing:border-box}" +
  ".sg-pill{display:flex;align-items:center;gap:11px;height:56px;padding:6px 8px 6px 6px;border-radius:999px;border:1px solid var(--sg-line);background:var(--sg-bg);color:var(--sg-ink);cursor:pointer;text-align:left;-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 14px 38px rgba(60,20,35,.2);transition:transform .25s,box-shadow .25s;font:inherit}" +
  ".sg-pill:hover{transform:translateY(-2px);box-shadow:0 18px 44px rgba(60,20,35,.26)}" +
  ".sg-pill:focus-visible,.sg-toast button:focus-visible{outline:2px solid var(--sg-ac);outline-offset:3px}" +
  ".sg-disc{position:relative;flex:none;width:44px;height:44px;border-radius:50%;overflow:hidden;background:#222;box-shadow:0 0 0 2px var(--sg-ring,rgba(255,255,255,.7));animation:sgspin 9s linear infinite;animation-play-state:paused}" +
  ".sg.on .sg-disc{animation-play-state:running}" +
  ".sg-disc img{width:100%;height:100%;object-fit:cover;display:block}" +
  ".sg-disc::after{content:'';position:absolute;left:50%;top:50%;width:11px;height:11px;margin:-5.5px;border-radius:50%;background:var(--sg-bg);box-shadow:0 0 0 2px rgba(0,0,0,.18)}" +
  "@keyframes sgspin{to{transform:rotate(360deg)}}" +
  ".sg-txt{display:flex;flex-direction:column;min-width:0;max-width:150px;line-height:1.15}" +
  ".sg-txt small{font:700 9.5px var(--sg-font,system-ui,sans-serif);letter-spacing:.2em;text-transform:uppercase;color:var(--sg-soft)}" +
  ".sg-txt b{font:700 13.5px var(--sg-font,system-ui,sans-serif);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}" +
  ".sg-eq{display:flex;align-items:flex-end;gap:2.5px;height:18px;width:20px;flex:none}" +
  ".sg-eq i{display:block;width:3px;height:4px;border-radius:2px;background:var(--sg-ac);transition:height .3s}" +
  ".sg.on .sg-eq i{animation:sgeq 1s ease-in-out infinite}" +
  ".sg.on .sg-eq i:nth-child(2){animation-delay:-.25s;animation-duration:.8s}.sg.on .sg-eq i:nth-child(3){animation-delay:-.5s;animation-duration:1.15s}.sg.on .sg-eq i:nth-child(4){animation-delay:-.75s;animation-duration:.9s}" +
  "@keyframes sgeq{0%,100%{height:4px}50%{height:18px}}" +
  ".sg-pp{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--sg-ac);color:var(--sg-acink)}" +
  ".sg-pp svg{width:16px;height:16px;fill:currentColor}.sg-pp .pa{display:none}.sg.on .sg-pp .pl{display:none}.sg.on .sg-pp .pa{display:block}" +
  ".sg-toast{display:flex;align-items:center;gap:10px;max-width:min(330px,calc(100vw - 28px));padding:11px 12px 11px 16px;border-radius:20px;border:1px solid var(--sg-line);background:var(--sg-bg);color:var(--sg-ink);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 16px 40px rgba(60,20,35,.2);font:600 13px/1.3 var(--sg-font,system-ui,sans-serif);opacity:0;transform:translateY(10px) scale(.98);pointer-events:none;transition:opacity .45s,transform .45s}" +
  ".sg-toast.show{opacity:1;transform:none;pointer-events:auto}" +
  ".sg-toast span{flex:1;min-width:0}.sg-toast em{display:block;font-style:normal;font-weight:500;font-size:11.5px;color:var(--sg-soft);margin-top:1px}" +
  ".sg-toast .y{flex:none;border:0;border-radius:999px;padding:9px 16px;background:var(--sg-ac);color:var(--sg-acink);font:800 12px var(--sg-font,system-ui,sans-serif);cursor:pointer}" +
  ".sg-toast .n{flex:none;border:0;background:none;color:var(--sg-soft);width:28px;height:28px;border-radius:50%;font-size:14px;cursor:pointer}" +
  "@media(min-width:900px){.sg{left:50%;transform:translateX(-50%);align-items:center}}" +
  "@media(max-width:520px){.sg-txt,.sg-eq{display:none}.sg-pill{gap:8px;padding-right:6px}}" +
  "@media(prefers-reduced-motion:reduce){.sg-disc,.sg-eq i{animation:none!important}}";

  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

  window.SongPill = { init: function(o){
    o = o || {}; var th = o.theme || {}; var target = o.vol == null ? .55 : o.vol;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var audio = new Audio(); audio.src = o.src; audio.loop = true; audio.preload = "none";
    var root = el("div", "sg");
    root.style.cssText = "--sg-bg:" + (th.bg || "rgba(255,252,246,.88)") + ";--sg-ink:" + (th.ink || "#2c1f25") + ";--sg-soft:" + (th.soft || "#7b6770") + ";--sg-ac:" + (th.accent || "#8b1f45") + ";--sg-acink:" + (th.accentInk || "#fff") + ";--sg-line:" + (th.line || "rgba(60,30,40,.14)") + ";--sg-font:" + (th.font || "system-ui,sans-serif");
    var title = esc(o.title || "Our song"), sub = esc(o.artist || "");
    root.innerHTML =
      '<div class="sg-toast" role="status"><span>♪ ' + esc(o.invite || "Play our wedding song?") + '<em>' + title + (sub ? ' · ' + sub : '') + '</em></span><button class="y" type="button">Play</button><button class="n" type="button" aria-label="Dismiss">✕</button></div>' +
      '<button class="sg-pill" type="button" aria-pressed="false" aria-label="Play ' + title + '">' +
        '<span class="sg-disc">' + (o.cover ? '<img alt="" src="' + esc(o.cover) + '">' : '') + '</span>' +
        '<span class="sg-txt"><small>' + esc(o.label || "Our song") + '</small><b>' + title + '</b></span>' +
        '<span class="sg-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
        '<span class="sg-pp" aria-hidden="true"><svg class="pl" viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.5-6.5a1 1 0 0 0 0-1.8L9.500 4.600A1 1 0 0 0 8 5.500z"/></svg><svg class="pa" viewBox="0 0 24 24"><rect x="6" y="5" width="4.200" height="14" rx="1.200"/><rect x="13.800" y="5" width="4.200" height="14" rx="1.200"/></svg></span>' +
      '</button>';
    document.body.appendChild(root);
    var pill = root.querySelector(".sg-pill"), toast = root.querySelector(".sg-toast"), listeners = [], fade = 0, wasPlaying = false, tHide = 0;

    function ramp(to, done){
      clearInterval(fade);
      fade = setInterval(function(){
        var v = audio.volume, d = to - v;
        if (Math.abs(d) < .03){ audio.volume = Math.max(0, Math.min(1, to)); clearInterval(fade); if (done) done(); return; }
        audio.volume = Math.max(0, Math.min(1, v + (d > 0 ? .03 : -.04)));
      }, 40);
    }
    function paint(){
      var on = !audio.paused; root.classList.toggle("on", on);
      pill.setAttribute("aria-pressed", on ? "true" : "false");
      pill.setAttribute("aria-label", (on ? "Pause " : "Play ") + (o.title || "our song"));
      listeners.forEach(function(f){ try { f(on); } catch (e) {} });
    }
    function hideToast(){ clearTimeout(tHide); toast.classList.remove("show"); try { sessionStorage.setItem("sg-seen", "1"); } catch (e) {} }
    function play(){
      hideToast(); audio.volume = 0;
      var p = audio.play();
      if (p && p.then) p.then(function(){ ramp(target); paint(); }).catch(function(){ paint(); }); else { ramp(target); paint(); }
      paint();
    }
    function pause(){ ramp(0, function(){ audio.pause(); paint(); }); }
    function toggle(){ if (audio.paused) play(); else pause(); }
    pill.addEventListener("click", toggle);
    toast.querySelector(".y").addEventListener("click", play);
    toast.querySelector(".n").addEventListener("click", hideToast);
    audio.addEventListener("play", paint); audio.addEventListener("pause", paint);
    document.addEventListener("visibilitychange", function(){
      if (document.hidden){ wasPlaying = !audio.paused; if (wasPlaying){ audio.pause(); } }
      else if (wasPlaying){ wasPlaying = false; audio.play().then(function(){ ramp(target); }).catch(function(){}); }
    });
    var seen = false; try { seen = sessionStorage.getItem("sg-seen") === "1"; } catch (e) {}
    if (!seen){
      setTimeout(function(){ if (audio.paused){ toast.classList.add("show"); tHide = setTimeout(hideToast, 11000); } }, o.inviteDelay == null ? 2600 : o.inviteDelay);
    }
    return { toggle: toggle, play: play, pause: pause, isPlaying: function(){ return !audio.paused; }, onChange: function(f){ listeners.push(f); }, audio: audio };
  }};
})();
