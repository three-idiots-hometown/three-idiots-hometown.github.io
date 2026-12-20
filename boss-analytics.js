/* Boss Analytics — free auto visitor counter (Abacus counter service).
   Counts pageviews + once-per-day visitors per browser. No personal data,
   no cookies, nothing identifying is sent — only counter names. */
(function () {
  "use strict";
  var NS = "threeidiots-boss-7f3k9x";
  var API = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  try {
    if (location.protocol === "file:" || /^(localhost|127\.)/.test(location.hostname)) return;
    var slug = (location.pathname.split("/").pop() || "index").replace(/\.html?$/i, "") || "index";
    if (slug === "analytics" || slug === "admin") return; // dashboard/admin views don't count
    slug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").slice(0, 40);

    // Date in Asia/Dhaka so "today" matches Boss's day
    var parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    var today = parts; // YYYY-MM-DD
    var d = new Date(today + "T12:00:00Z");
    var monday = new Date(d); monday.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    var week = monday.toISOString().slice(0, 10);
    var month = today.slice(0, 7);

    function hit(key) {
      try { fetch(API + key, { keepalive: true, mode: "cors" }).catch(function () {}); } catch (e) {}
    }
    // Pageview (every page load)
    hit("p-" + today); hit("pw-" + week); hit("pm-" + month); hit("pg-" + slug);
    // Visitor (once per browser per day)
    var flag = "boss-visitor-" + NS;
    if (localStorage.getItem(flag) !== today) {
      localStorage.setItem(flag, today);
      hit("v-" + today); hit("vw-" + week); hit("vm-" + month);
      hit("dev-" + (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "desktop"));
      var r = document.referrer || "";
      hit("ref-" + (!r ? "direct" : /google|bing|duckduckgo|yahoo/.test(r) ? "search" : /facebook|youtube|tiktok|instagram|messenger/.test(r) ? "social" : "other"));
    }
  } catch (e) { /* analytics must never break the site */ }
})();
