/* The certificate drawing, shared by the single reader's certificate page and the Teacher corner's class certificates.
   CertDraw.html(lang, { name, tier, n, date }) returns the markup of one certificate (tier 0 to 3, n = stamps or books finished).
   CertDraw.tierFor(n) gives the tier for a number of books: 10, 20 and 30 are the steps. */
(function () {
  var esc = App.esc;
  function tierFor(n) { return n >= 30 ? 3 : n >= 20 ? 2 : n >= 10 ? 1 : 0; }
  function dateText(lang, d) {
    return (d || new Date()).toLocaleDateString(lang === "en" ? "en-IN" : lang + "-IN", { day: "numeric", month: "long", year: "numeric" });
  }
  function html(lang, c) {
    var u = UI2[lang];
    return '<section class="certificate" aria-label="' + esc(u.certTitle) + '"><div class="cin">' +
      '<div class="cseal" aria-hidden="true">&#9733;</div>' +
      "<h1>" + esc(u.certTitle) + "</h1>" +
      '<p class="ctier">' + esc(u.certTiers[c.tier]) + "</p>" +
      '<p class="cthis">' + esc(u.certThis) + "</p>" +
      '<p class="cname">' + esc(c.name) + "</p>" +
      '<p class="ctext">' + esc(u.certText.replace("{n}", c.n)) + "</p>" +
      '<p class="cdate">' + esc(u.certDate) + ": " + esc(c.date) + "</p>" +
      '<p class="cby">' + esc(SITE.name[lang]) + " &middot; " + esc(SITE.credit[lang] || "") + "</p>" +
      "</div></section>";
  }
  window.CertDraw = { html: html, tierFor: tierFor, dateText: dateText };
})();
