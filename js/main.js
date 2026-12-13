/* Page behaviour. Each function is one component: header, footer, festival, categories, product catalog,
   portfolio, stores, contacts, bulk calculator, contact form, floating WhatsApp button, hero logo print.
   A page opts in by including the matching data-* placeholder. Load order: config, util, festivals, analytics, carousel, main. */
(function () {
  "use strict";
  var U = window.SCAQ_U, C = window.SCAQ, UI = window.SCAQ_UI;
  var $ = U.$, $$ = U.$$, esc = U.esc, inr = U.inr, waHref = U.waHref, ext = U.ext;
  var T = function () { return window.SCAQ_TRACK; };

  var ICONS = {
    keychains: '<circle cx="32" cy="14" r="8"/><path d="M32 22v8"/><rect x="18" y="30" width="28" height="24" rx="6"/><path d="M25 42h14"/>',
    frames: '<rect x="10" y="8" width="44" height="48" rx="3"/><rect x="18" y="16" width="28" height="32"/><path d="M18 40l9-9 7 7 5-5 7 7"/>',
    decor: '<path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"/><path d="M26 10l6 6 6-6M26 54l6-6 6 6"/>',
    electronics: '<rect x="18" y="18" width="28" height="28" rx="3"/><rect x="27" y="27" width="10" height="10"/><path d="M26 10v8M38 10v8M26 46v8M38 46v8M10 26h8M10 38h8M46 26h8M46 38h8"/>',
    keepsakes: '<rect x="14" y="8" width="36" height="48" rx="5"/><path d="M32 20l5 10-5 10-5-10z"/>'
  };
  var icon = function (cat) { return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[cat] || ICONS.decor) + "</svg>"; };
  var catName = function (id) { var c = C.categories.filter(function (x) { return x.id === id; })[0]; return c ? c.name : id; };
  var primary = U.primary();

  /* ---------- header ---------- */
  function header() {
    var el = $("#site-header"); if (!el) return;
    var page = document.body.getAttribute("data-page");
    var link = function (id, href, label) { return '<a href="' + href + '"' + (page === id ? ' aria-current="page"' : "") + ">" + label + "</a>"; };
    el.innerHTML =
      '<header class="site-header"><div class="wrap site-header__bar">' +
      '<a class="brand" href="index.html" aria-label="SCAQ3D home"><span class="brand__logo"><img src="assets/logo.png" alt="" width="40" height="40"></span><span class="brand__name">SCAQ3D</span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav" data-open="false" aria-label="Main">' +
      link("home", "index.html", "Home") + link("products", "products.html", "Products") + link("portfolio", "portfolio.html", "Portfolio") + link("contact", "contact.html", "Contact") +
      '<a class="btn btn--primary btn--sm" href="contact.html#bulk" data-track="nav:get-a-quote">Get a quote</a></nav></div><div class="print-progress" aria-hidden="true"><i></i></div></header>';
    var btn = $(".nav-toggle", el), nav = $("#nav", el);
    btn.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") !== "true";
      nav.setAttribute("data-open", open); btn.setAttribute("aria-expanded", open);
    });
  }

  /* ---------- footer ---------- */
  function footer() {
    var el = $("#site-footer"); if (!el) return;
    var items = [];
    C.contacts.forEach(function (c) { if (c.phone) items.push(esc(c.label) + ": " + esc(U.fmtPhone(c.phone))); });
    if (C.email) items.push(esc(C.email));
    if (C.instagram) items.push('<a href="' + esc(C.instagram) + '" target="_blank" rel="noopener" data-track="instagram:footer">Instagram ' + esc(U.igHandle()) + "</a>");
    if (!items.length) items.push("Add contact details in js/config.js");
    el.innerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="site-footer__grid">' +
      '<div><div class="brand"><span class="brand__logo"><img src="assets/logo.png" alt="" width="40" height="40"></span><span class="brand__name" style="color:var(--on-brand)">SCAQ3D</span></div><p class="site-footer__tag">Ideas into reality</p></div>' +
      '<div><h4>Pages</h4><ul><li><a href="index.html">Home</a></li><li><a href="products.html">Products</a></li><li><a href="portfolio.html">Portfolio</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
      '<div><h4>Buy on</h4><ul>' + C.stores.map(function (s) { return "<li>" + (s.url ? "<a " + ext(s.url, "store:" + U.slug(s.name) + ":footer") + ">" + esc(s.name) + "</a>" : esc(s.name) + " (soon)") + "</li>"; }).join("") + "</ul></div>" +
      '<div><h4>Contact</h4><ul>' + items.map(function (c) { return "<li>" + c + "</li>"; }).join("") + "</ul></div>" +
      '</div><div class="site-footer__legal">© ' + new Date().getFullYear() + " SCAQ3D. Bulk orders " + inr(C.pricing.bulkPerGram) + " per gram. We count visits and clicks anonymously to improve the shop. No names or phone numbers are collected.</div></div></footer>";
  }

  /* ---------- floating WhatsApp button ---------- */
  function fab() {
    if (!primary || document.body.getAttribute("data-page") === "dashboard") return;
    var a = document.createElement("a");
    a.className = "fab"; a.href = waHref("Hi SCAQ3D, I have a question."); a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-track", "wa:fab");
    a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5z"/></svg><span>Chat on WhatsApp</span>';
    document.body.appendChild(a);
  }

  /* ---------- categories ---------- */
  function categories() {
    var el = $("[data-categories]"); if (!el) return;
    el.innerHTML = C.categories.map(function (c) {
      return '<a class="tile" href="products.html#' + c.id + '" data-track="category:' + c.id + '">' + icon(c.id) + "<h3>" + esc(c.name) + "</h3><p>" + esc(c.text) + "</p></a>";
    }).join("");
  }

  /* ---------- product catalog ---------- */
  function card(p) {
    var id = "p-" + U.slug(p.name), slug = U.slug(p.name);
    var price = p.price ? esc(p.price) : "<small>From </small>" + inr(C.pricing.baseINR);
    var wa = waHref("Hi SCAQ3D, I'm interested in: " + p.name + ".");
    return '<article class="card" id="' + id + '" data-view="' + slug + '">' +
      '<div class="card__thumb">' + UI.carousel({ images: p.images, name: p.name, icon: icon(p.cat), id: id, page: "products.html" }) + "</div>" +
      '<div class="card__body"><div class="card__tag">' + esc(catName(p.cat)) + "</div><h3>" + esc(p.name) + "</h3><p>" + esc(p.text) + "</p>" +
      (p.spec ? '<div class="card__spec">' + esc(p.spec) + "</div>" : "") +
      '<div class="card__foot"><div class="price tabular">' + price + "</div>" +
      '<a class="btn btn--primary btn--sm" ' + (wa ? 'href="' + wa + '" target="_blank" rel="noopener" data-track="wa:' + slug + '"' : 'aria-disabled="true"') + ">Order on WhatsApp</a>" +
      '<div class="chips">' + C.stores.map(function (s) { return '<a class="chip" ' + ext(s.url, "store:" + U.slug(s.name) + ":" + slug) + ">" + esc(s.name) + "</a>"; }).join("") + "</div></div></div></article>";
  }
  function catalog() {
    var el = $("[data-catalog]"); if (!el) return;
    var limit = parseInt(el.getAttribute("data-limit"), 10) || 0, filters = $("[data-filters]"), current = "all";
    function draw() {
      var list = C.products.filter(function (p) { return current === "all" || p.cat === current; });
      if (limit) list = list.slice(0, limit);
      el.innerHTML = list.map(card).join("");
      if (filters) $$("button", filters).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === current); });
      UI.initCarousels(el); if (T()) T().observe(el);
    }
    if (filters) {
      filters.innerHTML = '<button class="pill" type="button" data-cat="all">All</button>' + C.categories.map(function (c) { return '<button class="pill" type="button" data-cat="' + c.id + '">' + esc(c.name) + "</button>"; }).join("");
      filters.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { current = b.getAttribute("data-cat"); if (T()) T().click("filter:" + current); draw(); } });
      var h = location.hash.slice(1);
      if (C.categories.some(function (c) { return c.id === h; })) current = h;
    }
    draw();
  }

  /* ---------- portfolio ---------- */
  function portfolio() {
    var el = $("[data-portfolio]"); if (!el) return;
    var limit = parseInt(el.getAttribute("data-limit"), 10) || 0, list = limit ? C.projects.slice(0, limit) : C.projects;
    el.innerHTML = list.map(function (p) {
      var id = "w-" + U.slug(p.title);
      return '<article class="project' + (p.wide && !limit ? " project--wide" : "") + '" id="' + id + '" data-view="' + id + '">' +
        '<div class="project__media">' + UI.carousel({ images: p.images, name: p.title, icon: icon(U.slug(p.tag)), id: id, page: "portfolio.html" }) + "</div>" +
        '<span class="project__tag">' + esc(p.tag) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p><ul>" + p.specs.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
    UI.initCarousels(el); if (T()) T().observe(el);
  }

  /* ---------- marketplaces ---------- */
  function stores() {
    var el = $("[data-stores]"); if (!el) return;
    el.innerHTML = C.stores.map(function (s) {
      return '<div class="store"><div><strong>' + esc(s.name) + "</strong><small>" + (s.url ? esc(s.note) : "Link coming soon") + '</small></div><a class="btn ' + (s.url ? "btn--primary " : "") + 'btn--sm" ' + ext(s.url, "store:" + U.slug(s.name) + ":list") + ">" + (s.url ? "Open store ↗" : "Not linked yet") + "</a></div>";
    }).join("");
  }

  /* ---------- contact numbers + Instagram ---------- */
  function contacts() {
    var el = $("[data-contacts]"); if (!el) return;
    var rows = C.contacts.filter(function (c) { return c.phone; }).map(function (c, i) {
      var wa = waHref("Hi SCAQ3D, I'd like to ask about an order.", String(c.phone).replace(/\D/g, ""));
      var isPrimary = C.contacts.indexOf(c) === (C.primary || 0);
      return '<li><span>' + esc(c.label) + (isPrimary ? " · main number" : "") + '</span><strong class="tabular">' + esc(U.fmtPhone(c.phone)) + '</strong><div class="row" style="margin-top:8px">' +
        '<a class="btn btn--primary btn--sm" href="' + wa + '" target="_blank" rel="noopener" data-track="wa:contact-' + U.slug(c.label) + '">WhatsApp</a>' +
        '<a class="btn btn--sm" href="tel:+' + esc(String(c.phone).replace(/\D/g, "")) + '" data-track="call:' + U.slug(c.label) + '">Call</a></div></li>';
    });
    if (C.instagram) rows.push('<li><span>Instagram</span><a href="' + esc(C.instagram) + '" target="_blank" rel="noopener" data-track="instagram:contact"><strong>' + esc(U.igHandle()) + "</strong></a></li>");
    if (C.email) rows.push("<li><span>Email</span><strong>" + esc(C.email) + "</strong></li>");
    el.innerHTML = rows.join("") || "<li>Add contact details in js/config.js</li>";
  }

  /* ---------- bulk calculator ---------- */
  function calc() {
    $$("[data-calc]").forEach(function (root) {
      root.innerHTML =
        '<form class="calc" novalidate>' +
        '<div class="calc__row"><label class="field">Weight of one piece (grams)<input data-g type="number" inputmode="decimal" min="1" max="5000" step="any" value="50"></label>' +
        '<label class="field">Quantity<input data-q type="number" inputmode="numeric" min="1" max="10000" step="1" value="20"></label></div>' +
        '<div class="field__err" data-err role="alert"></div>' +
        '<div class="calc__out"><div><div class="calc__note">Estimated price</div><div class="calc__total" data-total>—</div></div><div class="calc__note" data-detail></div></div>' +
        '<a class="btn btn--primary" data-quote aria-disabled="true">Request this quote on WhatsApp</a>' +
        '<div class="calc__note">Rate ₹' + C.pricing.bulkPerGram + " per gram. Orders start from " + inr(C.pricing.baseINR) + ". Final quote depends on design, colours and finishing.</div></form>";
      var g = $("[data-g]", root), q = $("[data-q]", root), err = $("[data-err]", root), total = $("[data-total]", root), detail = $("[data-detail]", root), quote = $("[data-quote]", root);
      function update() {
        var gv = parseFloat(g.value), qv = parseInt(q.value, 10);
        var gOk = gv >= 1 && gv <= 5000, qOk = qv >= 1 && qv <= 10000;
        g.setAttribute("aria-invalid", !gOk); q.setAttribute("aria-invalid", !qOk);
        if (!gOk || !qOk) { err.textContent = "Enter a weight of 1 to 5000 g and a quantity of 1 to 10000."; total.textContent = "—"; detail.textContent = ""; quote.setAttribute("aria-disabled", "true"); quote.removeAttribute("href"); quote.removeAttribute("data-track"); return; }
        err.textContent = "";
        var grams = gv * qv, price = Math.max(C.pricing.baseINR, grams * C.pricing.bulkPerGram);
        total.textContent = inr(price); detail.textContent = grams.toLocaleString("en-IN") + " g in total";
        var wa = waHref("Hi SCAQ3D, I'd like a bulk quote: " + qv + " pieces of about " + gv + " g each (" + grams + " g total). Estimate " + inr(price) + ".");
        if (wa) { quote.href = wa; quote.target = "_blank"; quote.rel = "noopener"; quote.setAttribute("data-track", "wa:bulk-quote"); quote.removeAttribute("aria-disabled"); }
        else { quote.setAttribute("aria-disabled", "true"); quote.removeAttribute("href"); }
      }
      root.addEventListener("input", update);
      root.addEventListener("submit", function (e) { e.preventDefault(); });
      quote.addEventListener("click", function (e) { if (!quote.getAttribute("href")) e.preventDefault(); });
      update();
    });
  }

  /* ---------- contact form (validated in the browser; opens WhatsApp) ---------- */
  function contactForm() {
    var form = $("[data-contact-form]"); if (!form) return;
    var clean = function (s) { return s.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim(); };
    var rules = {
      name: function (v) { return /^[\p{L}][\p{L} .'-]{1,59}$/u.test(v) ? "" : "Enter your name, 2 to 60 letters."; },
      phone: function (v) { if (!v) return ""; var d = v.replace(/\D/g, ""); return /^[0-9+ ()-]+$/.test(v) && d.length >= 8 && d.length <= 15 ? "" : "Enter a phone number with 8 to 15 digits, or leave it empty."; },
      topic: function (v) { return v ? "" : "Choose what you need."; },
      details: function (v) { return v.length >= 10 && v.length <= 600 ? "" : "Write 10 to 600 characters about what you need."; }
    };
    var topic = $("#topic", form);
    topic.innerHTML = '<option value="">Choose one</option>' + ["Custom 3D print", "Bulk order", "Photo lithophane or frame", "Custom electronics", "Something else"].map(function (t) { return "<option>" + esc(t) + "</option>"; }).join("");
    if (location.hash === "#bulk") topic.value = "Bulk order";
    var out = $("[data-result]", form), wa = $("[data-wa]", form), copy = $("[data-copy]", form);
    function values() { var v = {}; Object.keys(rules).forEach(function (k) { v[k] = clean($("#" + k, form).value); }); return v; }
    function check(k, show) {
      var el = $("#" + k, form), msg = rules[k](values()[k]);
      el.setAttribute("aria-invalid", msg ? "true" : "false"); $("#" + k + "-err", form).textContent = show ? msg : "";
      return !msg;
    }
    function message(v) { return "Hi SCAQ3D, I'm " + v.name + ". " + v.topic + ". " + v.details + (v.phone ? " My number: " + v.phone : ""); }
    Object.keys(rules).forEach(function (k) { $("#" + k, form).addEventListener("blur", function () { check(k, true); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = Object.keys(rules).map(function (k) { return check(k, true); }).every(Boolean);
      if (!ok) { out.textContent = "Fix the fields marked in red."; return; }
      var msg = message(values()), href = waHref(msg);
      if (T()) T().click("form:prepared");
      out.textContent = href ? "Looks good. Tap Send on WhatsApp." : "WhatsApp number not added yet. Copy the message and send it to us.";
      if (href) { wa.href = href; wa.target = "_blank"; wa.rel = "noopener"; wa.setAttribute("data-track", "wa:contact-form"); wa.removeAttribute("aria-disabled"); wa.hidden = false; }
      copy.hidden = false; copy.onclick = function () {
        navigator.clipboard.writeText(msg).then(function () { out.textContent = "Message copied."; }, function () { out.textContent = "Could not copy. Message: " + msg; });
      };
    });
  }

  /* ---------- scroll progress, drawn like a print-progress bar under the header ---------- */
  function progress() {
    var bar = $(".print-progress i"); if (!bar) return;
    function set() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ")";
    }
    window.addEventListener("scroll", set, { passive: true }); window.addEventListener("resize", set); set();
  }

  /* ---------- link to one product: page.html#p-name scrolls to it ---------- */
  function linked() {
    var h = location.hash.slice(1);
    if (!/^[pw]-/.test(h)) return;
    var el = document.getElementById(h); if (!el) return;
    el.classList.add("is-linked");
    setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 60);
  }

  /* ---------- hero: the logo prints itself ----------
     A nozzle draws the outline, then fills the layers from the bottom up, left to right then right to left.
     Press or tap the logo to replay. With reduced motion it just shows the finished logo.
     During a festival the layers take the festival colours. */
  function printHero(fest) {
    var root = $("[data-print]"); if (!root) return;
    var chev = $("[data-chev]", root), noz = $("[data-nozzle]", root), status = $("[data-status]", root);
    var rects = $$("[data-layer]", root);
    if (fest && fest.theme.stripes) rects.forEach(function (r, k) { r.style.fill = fest.theme.stripes[k % fest.theme.stripes.length]; });
    var layers = rects.map(function (r) {
      var yc = parseFloat(r.getAttribute("y")) + 2.5, half = (yc - 78) * (42 / 94);
      return { r: r, y: yc, left: 100 - half - 2, right: 100 + half + 2 };
    }).reverse();
    var L = chev.getTotalLength(), T1 = 1700, T2 = 340, TOTAL = T1 + layers.length * T2, running = false;
    var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
    function final() {
      chev.style.strokeDasharray = "none"; chev.style.strokeDashoffset = "0";
      layers.forEach(function (l) { l.r.setAttribute("x", 50); l.r.setAttribute("width", 100); });
      noz.setAttribute("opacity", 0); status.textContent = fest ? fest.theme.name : "SCAQ · print ready"; running = false;
    }
    function draw(el) {
      noz.setAttribute("opacity", 1);
      if (el < T1) {
        var p = ease(el / T1), pt = chev.getPointAtLength(L * p);
        chev.style.strokeDasharray = L; chev.style.strokeDashoffset = L * (1 - p);
        layers.forEach(function (l) { l.r.setAttribute("width", 0); });
        noz.setAttribute("transform", "translate(" + pt.x + "," + pt.y + ")");
        status.textContent = "Printing outline"; return;
      }
      chev.style.strokeDasharray = L; chev.style.strokeDashoffset = 0;
      var k = Math.min(layers.length - 1, Math.floor((el - T1) / T2)), p2 = ease(Math.min(1, ((el - T1) - k * T2) / T2));
      layers.forEach(function (l, i) {
        if (i < k) { l.r.setAttribute("x", 50); l.r.setAttribute("width", 100); } else if (i > k) { l.r.setAttribute("width", 0); }
      });
      var a = layers[k], w = (a.right - a.left) * p2, ltr = k % 2 === 0;
      a.r.setAttribute("x", ltr ? a.left : a.right - w); a.r.setAttribute("width", w);
      noz.setAttribute("transform", "translate(" + (ltr ? a.left + w : a.right - w) + "," + a.y + ")");
      status.textContent = "Printing layer " + (k + 1) + " / " + layers.length;
    }
    function run() {
      if (running) return; running = true;
      var start = null;
      function step(now) { if (start === null) start = now; var el = now - start; if (el >= TOTAL) { final(); return; } draw(el); requestAnimationFrame(step); }
      draw(0); requestAnimationFrame(step);
    }
    if (U.reduce()) { final(); return; }
    root.addEventListener("click", run);
    root.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(); } });
    run();
  }

  header();
  var fest = window.SCAQ_FEST ? window.SCAQ_FEST.init() : null;
  if (fest && T() && T().setFestival) T().setFestival(fest.id);
  footer(); fab(); progress(); categories(); catalog(); portfolio(); stores(); contacts(); calc(); contactForm(); linked(); printHero(fest);
  if (T()) T().observe(document);
})();
