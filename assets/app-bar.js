/* Download bar on phones and tablets: the game this page is about, with a link to the right store.
   Shows once you scroll, steps aside for the store buttons and the footer, and stays away for 30 days
   after you close it or tap it (only that date is kept, in this browser). Computers don't get it.
   Added to a page by site-i18n/winkellinks.py. */
(function () {
  try {
    var s = document.currentScript, d = document, ua = navigator.userAgent;
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (!ios && !/Android/.test(ua)) return;
    var KEY = "astos-app-bar", DAYS = 30;
    try { if (Date.now() - (+localStorage.getItem(KEY) || 0) < DAYS * 864e5) return; } catch (e) {}

    var G = {
      mh: { name: "Mob Holdout", icon: "/assets/mh/icon.webp", ios: "6835410212", android: "com.astosstudio.mobholdout" },
      of: { name: "Orbit Fuse", icon: "/assets/press/orbit-fuse/t-icon.webp", ios: "6845107022", android: "com.astosstudio.orbitfuse" }
    }[s.dataset.game];
    var url = ios
      ? "https://apps.apple.com/app/id" + G.ios + "?pt=" + s.dataset.pt + "&ct=site-bar&mt=8"
      : "https://play.google.com/store/apps/details?id=" + G.android + "&referrer=" +
        encodeURIComponent("utm_source=astosstudio.com&utm_medium=bar&utm_campaign=" + s.dataset.page);

    var css = d.createElement("style");
    css.textContent =
      ".app-bar{position:fixed;z-index:30;left:.75rem;right:.75rem;bottom:calc(.75rem + env(safe-area-inset-bottom,0px));max-width:30rem;margin-inline:auto;display:flex;align-items:center;gap:.7rem;padding:.6rem .35rem .6rem .65rem;" +
      "background:#111833;border:1px solid var(--line-2,#2F3A66);border-radius:18px;box-shadow:0 14px 36px rgba(0,0,0,.55);transform:translateY(150%);visibility:hidden;transition:transform .28s ease,visibility 0s .28s}" +
      ".app-bar.on{transform:none;visibility:visible;transition:transform .28s ease}" +
      ".app-bar.top{top:calc(4.25rem + .6rem);bottom:auto;transform:translateY(-250%)}.app-bar.top.on{transform:none}" +
      ".app-bar img{width:44px;height:44px;border-radius:11px;flex:none;display:block}" +
      ".app-bar p{flex:1;min-width:0;margin:0;line-height:1.25;font-size:.85rem;color:var(--muted,#98A2BF)}" +
      ".app-bar b{display:block;font-size:1rem;color:var(--ink,#EEF1FA)}" +
      ".app-bar a{flex:none;display:flex;align-items:center;min-height:44px;padding:0 1.15rem;border-radius:999px;background:#EEF1FA;color:#070A16;font-weight:700;font-size:.95rem;text-decoration:none}" +
      ".app-bar button{flex:none;width:44px;height:44px;margin:0;padding:0;border:0;background:none;color:var(--muted,#98A2BF);cursor:pointer;display:grid;place-items:center}" +
      ".app-bar svg{width:18px;height:18px}" +
      "@media (max-width:359px){.app-bar{left:.5rem;right:.5rem;gap:.5rem}.app-bar b{font-size:.92rem;white-space:nowrap}.app-bar p{font-size:.75rem}.app-bar a{padding:0 .85rem}.app-bar button{width:36px}}" +
      "@media (prefers-reduced-motion:reduce){.app-bar,.app-bar.on{transition:none}}@media print{.app-bar{display:none}}";
    d.head.appendChild(css);

    var bar = d.createElement("aside");
    bar.className = "app-bar" + (s.dataset.place === "top" ? " top" : "");
    bar.setAttribute("aria-label", "Get " + G.name);
    bar.innerHTML = '<img src="' + G.icon + '" width="44" height="44" alt=""><p><b>' + G.name + "</b>Free on " + (ios ? "the App Store" : "Google Play") +
      '</p><a target="_blank" rel="noopener">Get</a><button type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
    var link = bar.querySelector("a");
    link.href = url;
    link.setAttribute("aria-label", "Get " + G.name + " on " + (ios ? "the App Store" : "Google Play"));
    d.body.appendChild(bar);

    var done = false, seen = [], t = 0;
    function draw() { t = 0; bar.classList.toggle("on", !done && scrollY > 400 && !seen.length); }
    function away() { done = true; try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} draw(); }
    bar.querySelector("button").addEventListener("click", away);
    link.addEventListener("click", function () { setTimeout(away, 400); });
    addEventListener("scroll", function () { if (!t) t = requestAnimationFrame(draw); }, { passive: true });
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          seen = seen.filter(function (x) { return x !== e.target; });
          if (e.isIntersecting) seen.push(e.target);
        });
        draw();
      });
      d.querySelectorAll(".g-stores, body > footer").forEach(function (x) { io.observe(x); });
    }
    draw();
  } catch (e) {}
})();
