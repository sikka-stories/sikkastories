(function () {
  var lang = App.getLang();
  var t = UI[lang];
  var u = UI2[lang];
  App.chrome(lang);
  var $ = function (id) { return document.getElementById(id); };
  document.title = SITE.name[lang];
  $("h1").textContent = SITE.name[lang];
  $("tag").textContent = t.tagline;
  $("month").textContent = u.month;
  /* The creator's name is already in the top right and in the footer, so it is not repeated here. */
  $("byline").textContent = "";
  $("lib").textContent = t.library;
  $("how-t").textContent = t.howT;
  $("about-t").textContent = t.aboutT;
  $("about-p").textContent = t.aboutP;

  var ready = BOOKS.filter(function (b) { return b.status === "live"; }).length;
  $("count").textContent = t.ready.replace("{n}", ready);
  $("order").textContent = t.orderNote;
  $("q").placeholder = t.search;
  $("q").setAttribute("aria-label", t.search);

  $("steps").innerHTML = [t.s1, t.s2, t.s3].map(function (s, i) {
    return "<li><b>" + (i + 1) + "</b><span>" + App.esc(s) + "</span></li>";
  }).join("");

  $("peek-t").textContent = u.peekT;
  (function () { var pr = document.querySelector(".peekrow"); if (pr) { pr.setAttribute("tabindex", "0"); } })();
  document.querySelectorAll(".peek img").forEach(function (im, k) { im.alt = u["peekA" + (k + 1)]; });
  [u.peek1, u.peek2, u.peek3].forEach(function (c, i) { $("peekc" + (i + 1)).textContent = c; });
  var hero = App.readHero(lang);

  /* Hero picture: the first book's cover, with the reader's own look */
  function drawHeroArt() {
    var h = $("heroart");
    h.style.background = Art.sky("money-swap")[0];
    h.innerHTML = Art.scene(0, hero ? hero.g : "g", "money-swap");
  }

  /* Section filter: All, plus the four sections of the library (book numbers 1 to 6, 7 to 13, 14 to 20, 21 to 30) */
  var SECT = [[0, 6], [6, 13], [13, 20], [20, 30]], SECT_NAMES = [u.g1, u.g2, u.g3, u.g4];
  var current = "", query = "";
  function drawChips() {
    $("chips").innerHTML = [["", t.all]].concat(SECT_NAMES.map(function (n, i) { return [String(i), n]; })).map(function (x) {
      return '<button type="button" data-k="' + x[0] + '" aria-pressed="' + (x[0] === current) + '">' + App.esc(x[1]) + "</button>";
    }).join("");
    document.querySelectorAll("#chips button").forEach(function (b) {
      b.addEventListener("click", function () { current = b.getAttribute("data-k"); drawChips(); drawGrid(); });
    });
  }

  function lvl(b) { return Math.min(5, Math.floor(BOOKS.indexOf(b) / 6) + 1); }
  function dots5(n) { var o = ""; for (var i = 1; i <= 5; i++) o += i <= n ? "\u25CF" : "\u25CB"; return o; }

  /* Cards show the reader's own name in the title and their own look on the cover */
  function drawGrid() {
    var stamps = App.getStamps();
    var shown = BOOKS.filter(function (b) {
      if (current !== "") { var ix = BOOKS.indexOf(b), r = SECT[+current]; if (ix < r[0] || ix >= r[1]) return false; }
      if (!query) return true;
      var hay = [b.topic[lang], b.cardTitle && b.cardTitle[lang], b.subtitle && b.subtitle[lang], b.title[lang].replace("{name}", "")].join(" ").toLowerCase();
      return hay.indexOf(query) >= 0;
    });
    if (!shown.length) { $("grid").innerHTML = '<p class="none">' + App.esc(t.noResults) + "</p>"; return; }
    var grouped = !query && current === "";
    var GROUPS = [[0, u.g1], [6, u.g2], [13, u.g3], [20, u.g4]];
    $("grid").innerHTML = shown.map(function (b) {
      var live = b.status === "live";
      var plain = (b.cardTitle && b.cardTitle[lang]) || b.title[lang].replace("{name}", "").trim();
      var title = live && hero ? App.tpl(b.title[lang], hero) : plain;
      var thumb = live
        ? '<div class="thumb art" style="background:' + Art.sky(b.slug)[0] + '" aria-hidden="true">' + Art.scene(0, hero ? hero.g : "g", b.slug) + "</div>"
        : '<div class="thumb" style="background:' + b.color + '" aria-hidden="true">✏️</div>';
      var inner = thumb +
        '<div class="body"><span class="tag"><b class="num">' + (BOOKS.indexOf(b) + 1) + "</b> · " + App.esc(b.topic[lang]) + "</span>" +
        '<span class="name">' + App.esc(title) + "</span>" +
        (live ? (stamps.indexOf(b.slug) >= 0 ? '<span class="pill done">&#10003; ' + App.esc(t.stampDone) + "</span>" : '<span class="pill">' + App.esc(t.read) + "</span>") : '<span class="pill grey">' + App.esc(t.soon) + "</span>") +
        '<span class="meta">' + App.esc(t.minShort.replace("{n}", App.readTime(b, lang).total)) + " · " + App.esc(t.pages) + (live ? ' · <span class="lvl" role="img" aria-label="' + App.esc(u.level.replace("{n}", lvl(b))) + '">' + dots5(lvl(b)) + "</span>" : "") + "</span></div>";
      var head = "";
      if (grouped) GROUPS.forEach(function (g) { if (BOOKS.indexOf(b) === g[0]) head = '<h3 class="grp">' + App.esc(g[1]) + "</h3>"; });
      return head + (live
        ? '<a class="card" href="book.html?b=' + b.slug + "&lang=" + lang + '">' + inner + "</a>"
        : '<div class="card soon">' + inner + "</div>");
    }).join("");
  }

  /* Start here / Continue, and the stamp strip */
  function drawProgress() {
    var stamps = App.getStamps().filter(function (s) { return BOOKS.some(function (b) { return b.slug === s; }); });
    var firstLeft = null;
    BOOKS.forEach(function (b, i) { if (!firstLeft && b.status === "live" && stamps.indexOf(b.slug) < 0) firstLeft = { b: b, n: i + 1 }; });
    var st = $("start");
    if (!stamps.length) { st.textContent = t.startBook; st.href = "book.html?b=" + BOOKS[0].slug + "&lang=" + lang; }
    else if (firstLeft) { st.textContent = t.continueBook.replace("{n}", firstLeft.n); st.href = "book.html?b=" + firstLeft.b.slug + "&lang=" + lang; }
    else { st.textContent = t.allDone.replace("{n}", BOOKS.length); st.href = "#lib"; }
    var bar = $("stampsbar");
    bar.hidden = false;
    var days = Math.min(30, App.getDays().length);
    var dots = BOOKS.map(function (b) { return '<i class="' + (stamps.indexOf(b.slug) >= 0 ? "on" : "") + '"></i>'; }).join("");
    bar.innerHTML = "<b>" + App.esc(t.stampsT) + ": " + stamps.length + " / " + BOOKS.length + '</b><span class="dots" aria-hidden="true">' + dots + "</span>" + (days ? '<span class="dayline">' + App.esc(u.dayOf.replace("{n}", days)) + "</span>" : "") + "<small>" + App.esc(stamps.length ? t.stampNote : u.stampZero) + "</small>" + (stamps.length >= 5 ? '<a class="btn certlink" href="certificate.html?lang=' + lang + '">' + App.esc(u.certBtn) + "</a>" : "");
    /* Welcome back: only for a reader who saved a name and has at least one stamp */
    var wl = $("welcome");
    if (hero && !hero.auto && stamps.length) { wl.textContent = u.welcome.replace("{name}", function () { return hero.name; }); wl.hidden = false; }
    else { wl.textContent = ""; wl.hidden = true; }
  }
  $("q").addEventListener("input", function () { query = this.value.trim().toLowerCase(); drawGrid(); });

  /* Book of the week and this week's challenge (chosen in books.js, see SITE.weekly) */
  function drawBotw() {
    var wk = App.thisWeek(), bk = BOOKS.filter(function (b) { return b.slug === wk.book; })[0], box = $("botw"), strip = $("playstrip");
    if (!bk) { box.hidden = true; strip.hidden = true; return; }
    var plain = (bk.cardTitle && bk.cardTitle[lang]) || bk.title[lang].replace("{name}", "").trim();
    var done = App.getStamps().indexOf(bk.slug) >= 0, g = hero ? hero.g : "g";
    var game = u.games[wk.game], playUrl = "play.html?lang=" + lang + "&g=" + wk.game;
    var nx = SITE.next, nextLine = "";
    if (nx && /^\d{4}-\d{2}-\d{2}$/.test(nx.date || "") && nx.title && nx.title[lang] && App.todayIST() <= nx.date) {
      nextLine = u.comingNext + ": " + nx.title[lang] + " (" + App.dateLabel(lang, nx.date) + ")";
    }
    box.innerHTML =
      '<div class="bthumb" style="background:' + Art.sky(bk.slug)[0] + '" aria-hidden="true">' + Art.scene(0, g, bk.slug) + "</div>" +
      '<div class="bmain"><h2 class="blab" id="botw-t">' + App.esc(u.botwT) + ' <span class="bdates">&middot; ' + App.esc(App.weekLabel(lang, wk)) + "</span></h2>" +
      '<p class="btitle"><b class="num">' + (BOOKS.indexOf(bk) + 1) + "</b> " + App.esc(plain) + (done ? ' <span class="pill done">&#10003; ' + App.esc(t.stampDone) + "</span>" : "") + "</p>" +
      '<p class="bsub">' + App.esc(bk.subtitle[lang]) + "</p></div>" +
      '<div class="bbtns"><a class="btn primary big" href="book.html?b=' + bk.slug + "&lang=" + lang + '">' + App.esc(u.botwRead) + '</a><a class="btn" href="' + playUrl + '">' + App.esc(u.botwChal) + "</a></div>" +
      (nextLine ? '<p class="bnext">' + App.esc(nextLine) + "</p>" : "");
    box.hidden = false;
    strip.setAttribute("aria-label", u.playStripT);
    strip.innerHTML = "<b>" + App.esc(u.playStripT) + "</b><span>" + (game ? '<span aria-hidden="true">' + game[2] + "</span> " + App.esc(game[0]) : "") + '</span><a class="btn primary" href="' + playUrl + '">' + App.esc(u.playNow) + "</a>";
    strip.hidden = false;
  }

  /* Save Sikka Stories to the phone: the browser's install prompt on Android, a short how-to on iPhone, nothing when installed */
  var iosOpen = false;
  function drawInstall() {
    var row = $("installrow"), mode = App.install.mode();
    if (!mode) { row.hidden = true; return; }
    row.hidden = false;
    $("installbtn").textContent = "📲 " + u.installBtn;
    $("installnote").textContent = u.installNote;
    $("iosnote").textContent = u.installIos;
    $("iosnote").hidden = !(mode === "ios" && iosOpen);
    $("installbtn").setAttribute("aria-expanded", mode === "ios" ? String(iosOpen) : "false");
  }
  $("installbtn").addEventListener("click", function () {
    var mode = App.install.mode();
    if (mode === "prompt") App.install.prompt().then(drawInstall);
    else if (mode === "ios") { iosOpen = !iosOpen; drawInstall(); }
  });
  App.install.onChange(drawInstall);

  App.heroChip($("herochip"), lang, function (h) { hero = h; drawHeroArt(); drawGrid(); drawProgress(); drawBotw(); });
  drawHeroArt(); drawChips(); drawGrid(); drawProgress(); drawBotw(); drawInstall();
})();
