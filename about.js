(function () {
  var lang = App.getLang(), t = UI[lang];
  App.chrome(lang);
  var a = { title: t.about.title, items: t.about.items.slice() };
  /* The accounts paragraph is shown only when online features are switched on, so the page always tells the truth. */
  if (window.Acct && Acct.enabled && t.aboutAcct) a.items.splice(3, 0, t.aboutAcct);
  /* The visit counter sentence is added to "Your privacy" only when the online features are on, so the page only says it when it is true. */
  if (window.Acct && Acct.enabled && UI2[lang].aboutViews && a.items[2]) a.items[2] = [a.items[2][0], a.items[2][1] + " " + UI2[lang].aboutViews];
  document.title = a.title + " | " + SITE.name[lang];
  document.getElementById("about").innerHTML = "<h1>" + App.esc(a.title) + "</h1>" + a.items.map(function (it) {
    return "<h2>" + App.esc(it[0]) + "</h2><p>" + App.esc(it[1]) + "</p>";
  }).join("");
  var fb = SITE.feedback; fb = (fb && typeof fb === "object" ? (fb[lang] || fb.en) : fb) || "";
  if (/^https?:\/\//.test(fb)) {
    var last = document.querySelector("#about p:last-child");
    last.innerHTML += ' <a href="' + App.esc(fb) + '" target="_blank" rel="noopener">' + App.esc(t.feedbackLink) + "</a>";
  }
  var fp = document.createElement("p");
  fp.innerHTML = '<a class="btn" href="flyer.html?lang=' + lang + '">' + App.esc(UI2[lang].flyerLink) + "</a>";
  document.getElementById("about").appendChild(fp);
  var sg = document.createElement("div"); sg.className = "aboutsig"; sg.innerHTML = App.sigHtml(lang, true);
  var fs = document.querySelector("#foot .sigwrap"); if (fs) fs.remove(); /* one signature per page: the larger one here replaces the footer copy */
  document.getElementById("about").appendChild(sg);
  document.getElementById("back").textContent = "← " + t.back;
  document.getElementById("back").href = "index.html?lang=" + lang;
})();
