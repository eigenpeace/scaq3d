/* Shared helpers used by every other script. Loaded right after config.js. */
(function () {
  "use strict";
  var C = window.SCAQ, U = { C: C };
  U.$ = function (s, r) { return (r || document).querySelector(s); };
  U.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  U.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  U.inr = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };
  U.slug = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  U.reduce = function () { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };

  /* the primary number is the one every WhatsApp button uses */
  U.primary = function () { var c = C.contacts[C.primary || 0]; return c && c.phone ? String(c.phone).replace(/\D/g, "") : ""; };
  C.whatsapp = U.primary();
  U.fmtPhone = function (d) { d = String(d).replace(/\D/g, ""); return /^91\d{10}$/.test(d) ? "+91 " + d.slice(2, 7) + " " + d.slice(7) : "+" + d; };
  U.waHref = function (text, phone) { var p = phone || U.primary(); return p ? "https://wa.me/" + p + "?text=" + encodeURIComponent(text) : ""; };
  U.ext = function (url, track) { return url ? 'href="' + U.esc(url) + '" target="_blank" rel="noopener"' + (track ? ' data-track="' + U.esc(track) + '"' : "") : 'aria-disabled="true"'; };
  U.igHandle = function () { var m = /instagram\.com\/([^/?#]+)/.exec(C.instagram || ""); return m ? "@" + m[1] : ""; };

  window.SCAQ_U = U;
})();
