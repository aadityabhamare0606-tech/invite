/*! (c) OurMoment - https://our-moments.in/copyright - All rights reserved. */
/* Copy protection. Changes nothing visible on OurMoment's own site.
   - makes pictures harder to save (right click, drag, long press)
   - if the page is opened from a site that is not ours, adds a small
     "Design by OurMoment" link, so a copy points back to the original.
   A customer's paid invite can hide that link: add data-licensed to the tag. */
(function () {
  if (window.__omProtect) return;
  window.__omProtect = true;
  var d = document;
  var tag = d.currentScript;
  var licensed = !!(tag && tag.hasAttribute("data-licensed"));

  function isPicture(t) {
    return !!(t && t.nodeType === 1 && /^(IMG|PICTURE|VIDEO|CANVAS|image)$/i.test(t.tagName));
  }
  d.addEventListener("contextmenu", function (e) { if (isPicture(e.target)) e.preventDefault(); });
  d.addEventListener("dragstart", function (e) { if (isPicture(e.target)) e.preventDefault(); });
  var st = d.createElement("style");
  st.textContent = "img,video{-webkit-touch-callout:none}";
  (d.head || d.documentElement).appendChild(st);

  var h = location.hostname.toLowerCase();
  var ours =
    h === "" || h === "localhost" || h === "our-moments.in" || /\.our-moments\.in$/.test(h) ||
    /\.onrender\.com$/.test(h) || /^(127|10)\./.test(h) || /^192\.168\./.test(h);
  if (ours || licensed) return;

  function credit() {
    if (!d.body || d.getElementById("om-credit")) return;
    var a = d.createElement("a");
    a.id = "om-credit";
    a.href = "https://our-moments.in/";
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Design by OurMoment \u00b7 our-moments.in";
    a.style.cssText = "position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:2147483000;padding:7px 14px;border-radius:999px;background:rgba(20,10,16,.82);color:#fff;font:600 12px/1.3 system-ui,sans-serif;text-decoration:none;white-space:nowrap";
    d.body.appendChild(a);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", credit); else credit();
})();
