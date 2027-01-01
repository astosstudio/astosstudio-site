/* Remembers which channel a link came from: /mob-holdout/?c=youtube puts "youtube" in the Mob Holdout store links on the
   page (App Store: ct, Google Play: utm_source), the download bar included, and in the links to the other Mob Holdout pages
   and languages. On /orbit/ it does the same for the Orbit Fuse store links,
   and /get/ passes the tag on to /mob/ and /orbit/. It lives in the address only: no cookies, nothing stored. Without a valid ?c= nothing changes.
   Added to a page by site-i18n/winkellinks.py, after app-bar.js. */
(function () {
  try {
    var c = new URLSearchParams(location.search).get("c") || "";
    if (!/^[a-z0-9-]{1,20}$/.test(c)) return;
    var OF = location.pathname.indexOf("/orbit/") === 0;
    var IOS = OF ? "/id6845107022" : "/id6835410212", ANDROID = OF ? "com.astosstudio.orbitfuse" : "com.astosstudio.mobholdout", NAME = OF ? "orbit-fuse" : "mob-holdout";
    var utm = "utm_source=" + c + "&utm_medium=" + (/^maker-/.test(c) ? "creator" : "social") + "&utm_campaign=" + NAME;
    document.querySelectorAll("a[href]").forEach(function (a) {
      var u = new URL(a.href);
      if (u.hostname === "apps.apple.com" && u.pathname.slice(-IOS.length) === IOS) {
        u.searchParams.set("ct", c);
        a.href = u.href;
      } else if (u.hostname === "play.google.com" && u.searchParams.get("id") === ANDROID) {
        a.href = "https://play.google.com/store/apps/details?id=" + ANDROID + "&referrer=" + encodeURIComponent(utm) +
          "&utm_source=" + c + "&utm_campaign=" + NAME;
      } else if (u.origin === location.origin && /^(\/[a-z]{2})?\/(mob|orbit|mob-holdout|news|patch-notes\/mob-holdout)\/([a-z0-9-]+\/)*$/.test(u.pathname)) {
        u.searchParams.set("c", c);
        a.href = u.href;
      }
    });
  } catch (e) {}
})();
