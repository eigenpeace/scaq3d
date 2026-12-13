/* Visitor analytics. Counts visits, returning visitors, product views and clicks. Anonymous: no names or numbers.
   Where the data goes:
   1. Google Analytics 4, when you paste a Measurement ID in config.js (use this on your own domain; it works for every customer).
   2. The artifact database, when the site is open as a Claude artifact. Only signed-in people with write access can save there,
      so on that copy it mostly records your own test visits. Read it on dashboard.html. */
(function () {
  "use strict";
  var U = window.SCAQ_U, C = window.SCAQ;
  var KEY = "scaq_v1", st = null, dirty = false, writing = false, timer = null, dbRef = null;
  var page = document.body.getAttribute("data-page") || "home";
  var today = function () { return new Date().toISOString().slice(0, 10); };
  var clean = function (k) { return String(k).toLowerCase().replace(/[^a-z0-9:_-]+/g, "-").slice(0, 60); };

  function fresh() {
    return { vid: "v" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36), firstSeen: today(), lastSeen: today(), visits: 0, days: [], pages: {}, views: {}, clicks: {} };
  }
  function load() {
    try { var s = localStorage.getItem(KEY); if (s) st = JSON.parse(s); } catch (e) { }
    if (!st || !st.vid) st = fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  function newSession() {
    try { if (sessionStorage.getItem("scaq_s")) return false; sessionStorage.setItem("scaq_s", "1"); } catch (e) { }
    return true;
  }
  function touch() { dirty = true; save(); clearTimeout(timer); timer = setTimeout(flush, 4000); }
  function flush() {
    if (!dbRef || !dirty || writing) return;
    dirty = false; writing = true;
    dbRef.set(st).then(function () { writing = false; }, function () { writing = false; });
  }
  function bump(map, key) { key = clean(key); st[map][key] = (st[map][key] || 0) + 1; touch(); }
  function ga(name, key) { if (typeof window.gtag === "function") window.gtag("event", name, { item: key, page: page }); }

  var track = {
    view: function (id) { bump("views", id); ga("view_item", id); },
    click: function (key) { bump("clicks", key); ga("click_" + clean(key).split(":")[0], key); },
    setFestival: function (id) { st.festival = id; touch(); },
    observe: function (root) {
      if (!("IntersectionObserver" in window)) return;
      var seen = track._seen = track._seen || {};
      var io = track._io = track._io || new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var id = e.target.getAttribute("data-view");
          if (!seen[id]) { seen[id] = 1; track.view(id); }
          io.unobserve(e.target);
        });
      }, { threshold: 0.5 });
      U.$$("[data-view]", root).forEach(function (el) { io.observe(el); });
    }
  };

  function startGA() {
    var id = C.analytics && C.analytics.ga4; if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + id; document.head.appendChild(s);
    window.gtag("js", new Date()); window.gtag("config", id);
  }

  function startDb() {
    try {
      if (!window.claude || !window.claude.use) return;
      Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (r) {
        if (!r[0] || !r[1]) return;
        return r[1].id().then(function (uid) {
          if (!uid) return;
          dbRef = r[0].collection("visitors").doc(String(uid));
          dirty = true; flush();
        });
      }).catch(function () { });
    } catch (e) { }
  }

  load();
  if (newSession()) { st.visits++; st.days.push(today()); if (st.days.length > 200) st.days = st.days.slice(-200); }
  st.lastSeen = today(); st.pages[page] = (st.pages[page] || 0) + 1;
  var f = document.documentElement.getAttribute("data-festival"); if (f) st.festival = f;
  save(); dirty = true;
  startGA(); startDb();
  ga("page_view_custom", page);

  /* any element with data-track="..." is counted when clicked */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-track]") : null;
    if (t && t.getAttribute("aria-disabled") !== "true") track.click(t.getAttribute("data-track"));
  });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("pagehide", flush);

  window.SCAQ_TRACK = track;
})();
