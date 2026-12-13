/* Photo carousel with small dots, swipe, and share button.
   - Swipe or scroll sideways (it is a native scroll-snap strip), use the arrows, or tap a dot.
   - It advances by itself. It pauses while the mouse is over it, while a finger is held on it, and when you tap it
     (tap again to play). It never autoplays for visitors who ask for reduced motion, or while off screen.
   - Share button opens a sheet with WhatsApp, Facebook, X, Telegram and a copy-link box. */
(function () {
  "use strict";
  var U = window.SCAQ_U, C = window.SCAQ, esc = U.esc;

  var SHARE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';

  /* images: array of file paths (may be empty), iconSvg: shown on placeholder slides */
  function html(o) {
    var imgs = o.images && o.images.length ? o.images : [null, null, null];
    var slides = imgs.map(function (src, i) {
      return src
        ? '<div class="car__slide"><img src="' + esc(src) + '" alt="' + esc(o.name) + ', photo ' + (i + 1) + '" loading="lazy" draggable="false"></div>'
        : '<div class="car__slide car__slide--ph">' + (o.icon || "") + "<span>Add photo " + (i + 1) + "</span></div>";
    }).join("");
    var dots = imgs.length > 1 ? imgs.map(function (_, i) { return '<button class="car__dot" type="button" aria-label="Photo ' + (i + 1) + ' of ' + imgs.length + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>"; }).join("") : "";
    return '<div class="car" data-car>' +
      '<div class="car__track" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Photos of ' + esc(o.name) + '">' + slides + "</div>" +
      (imgs.length > 1 ? '<button class="car__nav car__nav--prev" type="button" aria-label="Previous photo">‹</button><button class="car__nav car__nav--next" type="button" aria-label="Next photo">›</button>' : "") +
      (dots ? '<div class="car__dots">' + dots + "</div>" : "") +
      '<span class="car__state" hidden>Paused</span>' +
      '<button class="car__share" type="button" aria-label="Share ' + esc(o.name) + '" data-share data-name="' + esc(o.name) + '" data-href="' + esc(o.page + "#" + o.id) + '">' + SHARE_ICON + "</button>" +
      "</div>";
  }

  function initOne(el) {
    if (el.__car) return; el.__car = true;
    var track = U.$(".car__track", el), n = track.children.length, dots = U.$$(".car__dot", el), badge = U.$(".car__state", el);
    var i = 0, hover = false, focus = false, hold = false, locked = false, visible = true, raf = 0, down = null;
    var width = function () { return track.clientWidth || 1; };
    function paint() { dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); }); }
    function badgeUpdate() {
      var show = locked || hover || hold;
      badge.hidden = !show; badge.textContent = locked ? "Paused · tap to play" : "Paused";
    }
    function go(k, smooth) {
      i = (k + n) % n;
      track.scrollTo({ left: i * width(), behavior: smooth && !U.reduce() ? "smooth" : "auto" });
      paint();
    }
    track.addEventListener("scroll", function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; var k = Math.round(track.scrollLeft / width()); k = Math.max(0, Math.min(n - 1, k)); if (k !== i) { i = k; paint(); } });
    }, { passive: true });
    dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k, true); }); });
    var prev = U.$(".car__nav--prev", el), next = U.$(".car__nav--next", el);
    if (prev) prev.addEventListener("click", function () { go(i - 1, true); });
    if (next) next.addEventListener("click", function () { go(i + 1, true); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, true); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1, true); }
    });

    /* pause rules */
    el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hover = true; badgeUpdate(); } });
    el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hover = false; badgeUpdate(); } });
    el.addEventListener("focusin", function (e) { try { focus = e.target.matches(":focus-visible"); } catch (x) { focus = false; } });
    el.addEventListener("focusout", function () { focus = false; });
    el.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      down = { x: e.clientX, y: e.clientY, t: Date.now() };
      if (e.pointerType !== "mouse") { hold = true; badgeUpdate(); }
    });
    function release() { hold = false; badgeUpdate(); }
    el.addEventListener("pointercancel", function () { down = null; release(); });
    el.addEventListener("pointerup", function (e) {
      release();
      if (!down) return;
      var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y), dt = Date.now() - down.t;
      down = null;
      if (moved < 8 && dt < 500 && !e.target.closest("button")) { locked = !locked; badgeUpdate(); }
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(el);

    /* autoplay */
    if (n > 1 && !U.reduce()) {
      setInterval(function () {
        if (hover || focus || hold || locked || !visible || document.hidden) return;
        go(i + 1 >= n ? 0 : i + 1, i + 1 < n);
      }, 3400 + Math.floor(Math.random() * 900));
    }
    window.addEventListener("resize", function () { track.scrollTo({ left: i * width(), behavior: "auto" }); });
  }
  function init(root) { U.$$("[data-car]", root || document).forEach(initOne); }

  /* ---- share sheet (one shared element) ---- */
  var sheet = null, lastBtn = null;
  function shareUrl(href) { try { return new URL(href, C.siteUrl || location.href).href; } catch (e) { return href; } }
  function build() {
    sheet = document.createElement("div");
    sheet.className = "share"; sheet.hidden = true;
    sheet.innerHTML = '<div class="share__scrim" data-close></div><div class="share__box" role="dialog" aria-modal="true" aria-labelledby="share-title">' +
      '<div class="share__head"><strong id="share-title">Share</strong><button type="button" class="share__x" data-close aria-label="Close">×</button></div>' +
      '<div class="share__links"></div><label class="field">Link<input class="share__url" readonly></label>' +
      '<div class="row"><button type="button" class="btn btn--sm" data-copy>Copy link</button><button type="button" class="btn btn--sm" data-native hidden>More…</button></div><div class="hint share__msg" role="status"></div></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) close();
      var c = e.target.closest("[data-copy]");
      if (c) {
        var u = U.$(".share__url", sheet), m = U.$(".share__msg", sheet);
        var done = function () { m.textContent = "Link copied."; };
        var fail = function () { u.focus(); u.select(); m.textContent = "Press Ctrl+C (or hold and copy) to copy the link."; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u.value).then(done, fail); else fail();
        if (window.SCAQ_TRACK) window.SCAQ_TRACK.click("share:copy");
      }
      var nat = e.target.closest("[data-native]");
      if (nat && navigator.share) navigator.share({ title: sheet.__name, text: sheet.__text, url: sheet.__url }).catch(function () { });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) close(); });
  }
  function open(btn) {
    if (!sheet) build();
    lastBtn = btn;
    var name = btn.getAttribute("data-name"), url = shareUrl(btn.getAttribute("data-href")), text = name + " by SCAQ3D";
    sheet.__name = name; sheet.__url = url; sheet.__text = text;
    U.$("#share-title", sheet).textContent = "Share " + name;
    U.$(".share__url", sheet).value = url; U.$(".share__msg", sheet).textContent = "";
    var u = encodeURIComponent(url), t = encodeURIComponent(text);
    var links = [
      ["WhatsApp", "https://wa.me/?text=" + encodeURIComponent(text + " " + url), "whatsapp"],
      ["Facebook", "https://www.facebook.com/sharer/sharer.php?u=" + u, "facebook"],
      ["X", "https://twitter.com/intent/tweet?text=" + t + "&url=" + u, "x"],
      ["Telegram", "https://t.me/share/url?url=" + u + "&text=" + t, "telegram"]
    ];
    U.$(".share__links", sheet).innerHTML = links.map(function (l) { return '<a class="btn btn--sm" href="' + esc(l[1]) + '" target="_blank" rel="noopener" data-track="share:' + l[2] + '">' + l[0] + "</a>"; }).join("");
    U.$("[data-native]", sheet).hidden = !navigator.share;
    sheet.hidden = false; document.documentElement.classList.add("share-open");
    U.$(".share__x", sheet).focus();
    if (window.SCAQ_TRACK) window.SCAQ_TRACK.click("share-open:" + U.slug(name));
  }
  function close() { if (!sheet) return; sheet.hidden = true; document.documentElement.classList.remove("share-open"); if (lastBtn) lastBtn.focus(); }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-share]"); if (b) { e.preventDefault(); open(b); } });

  window.SCAQ_UI = { carousel: html, initCarousels: init };
})();
