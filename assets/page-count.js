/* How far a page is scrolled and taps on the store buttons, counted as totals per page per day.
   No cookies, nothing about you or your device is stored. See /privacy/.
   Added to a page by site-i18n/winkellinks.py, next to the page view counter on the page itself. */
(function () {
  try {
    if (location.hostname !== "www.astosstudio.com") return;
    if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true || navigator.webdriver) return;
    if (/bot|crawl|spider|slurp|preview|headless|lighthouse/i.test(navigator.userAgent)) return;
    try { if (localStorage.getItem("astos-no-count") === "1") return; } catch (e) {}

    var d = document, main = d.querySelector("main") || d.body, deep = 0, sent = null, t = 0;
    /* A plain form post with the public key in the address: no extra check request first, so it still goes out while the page closes */
    function send(o) {
      o.p_path = location.pathname;
      fetch("https://cknpnmkmtjtoaibxdubh.supabase.co/rest/v1/rpc/site_count?apikey=sb_publishable_icTGZDW0YhR2ifZ92ALdWw_pDsPKAIY", {
        method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer", body: new URLSearchParams(o)
      }).catch(function () {});
    }

    /* The deepest quarter of the page itself (without the footer) that was in view */
    function look() {
      t = 0;
      var r = main.getBoundingClientRect(), p = r.height > 0 ? (innerHeight - r.top) / r.height * 100 : 0;
      deep = Math.max(deep, Math.min(100, Math.floor((p + 0.5) / 25) * 25));
    }
    /* Sent when you leave or switch away; if you come back and read on, only the extra part is sent */
    function flush() {
      if (sent !== null && deep <= sent) return;
      var o = { p_kind: "depth", p_val: deep };
      if (sent !== null) o.p_prev = sent;
      send(o);
      sent = deep;
    }
    addEventListener("scroll", function () { if (!t) t = requestAnimationFrame(look); }, { passive: true });
    d.addEventListener("visibilitychange", function () { if (d.visibilityState === "hidden") flush(); else look(); });
    addEventListener("pagehide", flush);
    if (d.visibilityState !== "hidden") look();

    var GAMES = { "6835410212": "mh", "com.astosstudio.mobholdout": "mh", "6845107022": "of", "com.astosstudio.orbitfuse": "of" };
    d.addEventListener("click", function (e) {
      var x = e.target.closest && e.target.closest("a[href], .app-bar button"); if (!x) return;
      var bar = x.closest(".app-bar"), a = x.tagName === "A" ? x : bar.querySelector("a");
      var m = /^https:\/\/(?:apps\.apple\.com\/.*\bid(\d+)|play\.google\.com\/store\/apps\/details\?id=([a-z.]+))/.exec(a.href);
      var g = m && GAMES[m[1] || m[2]]; if (!g) return;
      send({ p_kind: "tap", p_what: g + ":" + (x !== a ? "close:bar" : (m[1] ? "ios" : "android") + ":" + (bar ? "bar" : "page")) });
    }, true);
  } catch (e) {}
})();
