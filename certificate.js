(function () {
  var lang = App.getLang(), t = UI[lang], u = UI2[lang], esc = App.esc;
  App.chrome(lang);
  document.title = u.certTitle + " | " + SITE.name[lang];
  var n = App.getStamps().filter(function (s) { return BOOKS.some(function (b) { return b.slug === s; }); }).length;
  var host = document.getElementById("cert");
  document.getElementById("cprint").textContent = u.certBtn;
  document.getElementById("cprint").addEventListener("click", function () { window.print(); });
  document.getElementById("cback").textContent = "← " + u.certBack;
  document.getElementById("cback").href = "index.html?lang=" + lang;
  if (n < 5) {
    host.innerHTML = "<h1>" + esc(u.certTitle) + "</h1><p>" + esc(u.certNone) + "</p>";
    document.getElementById("cprint").hidden = true;
    return;
  }
  var hero = App.readHero(lang);
  host.innerHTML = CertDraw.html(lang, { name: hero ? hero.name : u.friend, tier: CertDraw.tierFor(n), n: n, date: CertDraw.dateText(lang) });
})();
