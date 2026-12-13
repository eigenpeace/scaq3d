/* Festival themes. The site picks a theme from today's date and changes colours, adds a greeting banner,
   and (on the home page) adds falling snow, confetti or sparkles and recolours the printing logo.

   To add a festival: add an entry in THEMES, then a window in WINDOWS ([days before, days after]),
   then its dates in FIXED (same every year) or MOVABLE (changes every year).
   Preview any theme by adding #theme-diwali (or any id below) to the page address. */
(function () {
  "use strict";
  var U = window.SCAQ_U, C = window.SCAQ;

  /* accent = button/banner colour (dark text sits on it), ink = accent text on light pages, inkDark = same on dark pages */
  var THEMES = {
    "new-year":         { name: "Happy New Year",        sub: "New year, new ideas. Let's print yours.",           accent: "#F5C542", ink: "#7A5C00", inkDark: "#FFD866", glow: "#4A3A00", fx: "sparkle",  colors: ["#F5C542", "#FFE08A", "#FFFFFF"], stripes: ["#F5C542", "#E8B923", "#F5C542", "#E8B923", "#F5C542", "#E8B923", "#F5C542"] },
    "sankranti":        { name: "Happy Sankranti",       sub: "Kites, colours and festive prints.",                accent: "#FFB000", ink: "#7A4F00", inkDark: "#FFC640", glow: "#4A3300", fx: "confetti", colors: ["#FFB000", "#E53935", "#1E88E5", "#43A047", "#8E24AA"], stripes: ["#FFB000", "#E53935", "#43A047", "#1E88E5", "#E8601C", "#8E24AA", "#FFB000"] },
    "republic-day":     { name: "Happy Republic Day",    sub: "Proudly printed in India.",                         accent: "#FF9933", ink: "#9A4A00", inkDark: "#FFA94D", glow: "#12300F", fx: "none",     colors: [], stripes: ["#FF9933", "#FF9933", "#F5F5F5", "#F5F5F5", "#138808", "#138808", "#138808"] },
    "holi":             { name: "Happy Holi",            sub: "Colours everywhere. Bring them home.",              accent: "#E91E8C", ink: "#A8105F", inkDark: "#FF6FB5", glow: "#3A1050", fx: "confetti", colors: ["#E91E8C", "#FFC107", "#00BCD4", "#7CB342", "#FF5722", "#7E57C2"], stripes: ["#E91E8C", "#FFC107", "#00BCD4", "#7CB342", "#FF5722", "#7E57C2", "#29B6F6"] },
    "eid":              { name: "Eid Mubarak",           sub: "Warm wishes from SCAQ3D.",                          accent: "#2EBD85", ink: "#0B7A52", inkDark: "#5FDDA9", glow: "#08341F", fx: "sparkle",  colors: ["#2EBD85", "#F5F5F5", "#FFD866"], stripes: ["#2EBD85", "#F5F5F5", "#2EBD85", "#F5F5F5", "#2EBD85", "#F5F5F5", "#2EBD85"] },
    "ugadi":            { name: "Happy Ugadi",           sub: "A fresh start with fresh ideas.",                   accent: "#8BC34A", ink: "#44700F", inkDark: "#A5D86B", glow: "#1E3308", fx: "confetti", colors: ["#8BC34A", "#FFEB3B", "#FF9800"], stripes: ["#8BC34A", "#FFEB3B", "#8BC34A", "#FF9800", "#8BC34A", "#FFEB3B", "#8BC34A"] },
    "raksha-bandhan":   { name: "Happy Raksha Bandhan",  sub: "Gifts that say it better. Order a custom print.",   accent: "#F06292", ink: "#AD1457", inkDark: "#FF8FB6", glow: "#4A1230", fx: "sparkle",  colors: ["#F06292", "#FFD54F", "#FFFFFF"], stripes: ["#F06292", "#FFD54F", "#F06292", "#FFD54F", "#F06292", "#FFD54F", "#F06292"] },
    "independence-day": { name: "Happy Independence Day", sub: "Proudly printed in India.",                        accent: "#FF9933", ink: "#9A4A00", inkDark: "#FFA94D", glow: "#12300F", fx: "none",     colors: [], stripes: ["#FF9933", "#FF9933", "#F5F5F5", "#F5F5F5", "#138808", "#138808", "#138808"] },
    "ganesh":           { name: "Happy Ganesh Chaturthi", sub: "Ganpati Bappa Morya.",                             accent: "#FF7A1A", ink: "#A84000", inkDark: "#FF9C52", glow: "#4A2205", fx: "sparkle",  colors: ["#FF7A1A", "#FFD54F", "#E53935"], stripes: ["#FF7A1A", "#FFB300", "#FF7A1A", "#FFB300", "#FF7A1A", "#FFB300", "#FF7A1A"] },
    "dussehra":         { name: "Happy Dussehra",        sub: "May good always win.",                              accent: "#FF5A4E", ink: "#B3261E", inkDark: "#FF8A80", glow: "#4A0F0F", fx: "sparkle",  colors: ["#FF5A4E", "#FFC107", "#FFFFFF"], stripes: ["#FF5A4E", "#FFC107", "#FF5A4E", "#FFC107", "#FF5A4E", "#FFC107", "#FF5A4E"] },
    "diwali":           { name: "Happy Diwali",          sub: "Light up your home with custom decor.",             accent: "#FFB300", ink: "#8A5800", inkDark: "#FFC933", glow: "#4A2E00", fx: "sparkle",  colors: ["#FFB300", "#FFD54F", "#FF8F00", "#FFFFFF"], stripes: ["#FFB300", "#FF8F00", "#FFD54F", "#FFB300", "#FF8F00", "#FFD54F", "#FFB300"] },
    "christmas":        { name: "Merry Christmas",       sub: "Snowflake ornaments and gifts, printed to order.",  accent: "#FF5A52", ink: "#B3261E", inkDark: "#FF8A84", glow: "#0F3A1F", fx: "snow",     colors: ["#FFFFFF"], stripes: ["#FF5A52", "#F5F5F5", "#2E9E5B", "#FF5A52", "#F5F5F5", "#2E9E5B", "#FF5A52"] }
  };

  /* [days before, days after] the festival date that the theme stays on */
  var WINDOWS = { "new-year": [3, 1], "sankranti": [2, 1], "republic-day": [2, 0], "holi": [2, 1], "eid": [2, 1], "ugadi": [2, 0], "raksha-bandhan": [3, 0], "independence-day": [2, 0], "ganesh": [4, 2], "dussehra": [3, 1], "diwali": [5, 2], "christmas": [8, 1] };

  /* same date every year: [month, day] */
  var FIXED = { "new-year": [1, 1], "sankranti": [1, 15], "republic-day": [1, 26], "independence-day": [8, 15], "christmas": [12, 25] };

  /* dates that move each year. Checked against published 2027 calendars.
     ADD NEXT YEAR'S DATES HERE before that year starts (format "YYYY-MM-DD").
     Eid al-Fitr falls back to an automatic Islamic-calendar estimate (can be a day off) if a year is missing. */
  var MOVABLE = {
    2027: { "holi": "2027-03-22", "eid": "2027-03-10", "ugadi": "2027-04-07", "raksha-bandhan": "2027-08-17", "ganesh": "2027-09-04", "dussehra": "2027-10-09", "diwali": "2027-10-29" }
  };

  function eidEstimate(year) {
    try {
      var f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric" });
      for (var d = new Date(year, 0, 1); d.getFullYear() === year; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
        var p = f.formatToParts(d), m = +p.filter(function (x) { return x.type === "month"; })[0].value, dd = +p.filter(function (x) { return x.type === "day"; })[0].value;
        if (m === 10 && dd === 1) return d;
      }
    } catch (e) { }
    return null;
  }
  function parse(s) { var a = s.split("-"); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function eventsFor(year) {
    var out = [];
    Object.keys(FIXED).forEach(function (id) { out.push({ id: id, date: new Date(year, FIXED[id][0] - 1, FIXED[id][1]) }); });
    var mv = MOVABLE[year] || {};
    Object.keys(mv).forEach(function (id) { out.push({ id: id, date: parse(mv[id]) }); });
    if (!mv.eid) { var e = eidEstimate(year); if (e) out.push({ id: "eid", date: e }); }
    return out;
  }
  function active(now) {
    var day = new Date(now.getFullYear(), now.getMonth(), now.getDate()), best = null;
    [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].forEach(function (y) {
      eventsFor(y).forEach(function (ev) {
        var diff = Math.round((day - ev.date) / 864e5), w = WINDOWS[ev.id];
        if (w && diff >= -w[0] && diff <= w[1] && (!best || Math.abs(diff) < best.abs)) best = { id: ev.id, abs: Math.abs(diff) };
      });
    });
    return best ? best.id : null;
  }

  function choose() {
    var h = (location.hash || "").replace("#theme-", "");
    if (/^#theme-/.test(location.hash || "") && THEMES[h]) return h;
    var mode = C.festival || "auto";
    if (mode === "off") return null;
    if (THEMES[mode]) return mode;
    return active(new Date());
  }

  function applyStyle(t) {
    var css = ":root{--accent:" + t.accent + ";--accent-ink:" + t.ink + ";--glow1:" + t.glow + ";}" +
      "@media (prefers-color-scheme: dark){:root:not([data-theme=\"light\"]){--accent-ink:" + t.inkDark + ";}}" +
      ":root[data-theme=\"dark\"]{--accent-ink:" + t.inkDark + ";}";
    var el = document.getElementById("festival-style") || document.head.appendChild(document.createElement("style"));
    el.id = "festival-style"; el.textContent = css;
  }

  function banner(id, t) {
    var host = document.getElementById("site-header"); if (!host) return;
    try { if (sessionStorage.getItem("scaq_fb_" + id)) return; } catch (e) { }
    var b = document.createElement("div");
    b.className = "festival-banner"; b.setAttribute("role", "note");
    b.innerHTML = '<div class="wrap festival-banner__in"><strong>' + U.esc(t.name) + " from SCAQ3D</strong><span>" + U.esc(t.sub) + '</span><a href="products.html" data-track="festival:' + id + '">See products</a><button type="button" aria-label="Dismiss greeting">×</button></div>';
    host.insertAdjacentElement("afterend", b);
    b.querySelector("button").addEventListener("click", function () { b.remove(); try { sessionStorage.setItem("scaq_fb_" + id, "1"); } catch (e) { } });
  }

  function particles(t) {
    var hero = U.$(".hero"); if (!hero || t.fx === "none" || U.reduce()) return;
    var box = document.createElement("div"); box.className = "fx fx--" + t.fx; box.setAttribute("aria-hidden", "true");
    var n = t.fx === "snow" ? 28 : 22, html = "";
    for (var i = 0; i < n; i++) {
      var size = t.fx === "snow" ? 3 + Math.random() * 5 : t.fx === "confetti" ? 6 + Math.random() * 6 : 3 + Math.random() * 4;
      var col = t.colors[i % t.colors.length];
      html += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (t.fx === "sparkle" ? (Math.random() * 100).toFixed(1) + "%" : "-14px") + ";width:" + size.toFixed(1) + "px;height:" + size.toFixed(1) + "px;background:" + col + ";animation-duration:" + (t.fx === "sparkle" ? 2 + Math.random() * 3 : 7 + Math.random() * 8).toFixed(1) + "s;animation-delay:-" + (Math.random() * 10).toFixed(1) + 's"></i>';
    }
    box.innerHTML = html; hero.insertBefore(box, hero.firstChild);
  }

  function init() {
    var id = choose(); if (!id) return null;
    var t = THEMES[id];
    document.documentElement.setAttribute("data-festival", id);
    applyStyle(t); banner(id, t); particles(t);
    return { id: id, theme: t };
  }

  window.SCAQ_FEST = { init: init, active: active, themes: THEMES };
})();
