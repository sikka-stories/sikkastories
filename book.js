(function () {
  var lang = App.getLang();
  var t = UI[lang];
  var u = UI2[lang];
  App.chrome(lang);
  var esc = App.esc;

  var qs = new URLSearchParams(location.search);
  var slug = qs.get("b");
  var book = null;
  BOOKS.forEach(function (b) { if (b.slug === slug && b.status === "live") book = b; });

  var $ = function (id) { return document.getElementById(id); };
  $("back").textContent = "← " + t.back;
  $("back").href = "index.html?lang=" + lang;

  if (!book) {
    $("book").innerHTML = "<p>" + esc(t.notfound) + "</p>";
    $("wa").hidden = true;
    return;
  }

  /* The share link carries no name, so a friend can enter their own. */
  var base = location.href.split("?")[0].replace(/[^\/]*$/, "");
  var shareUrl = base + "s/" + book.slug + ".html?lang=" + lang;
  $("wa").textContent = t.share;
  $("wa").href = "https://wa.me/?text=" + encodeURIComponent(((book.cardTitle && book.cardTitle[lang]) || book.title[lang].replace("{name}", "").trim()) + " " + shareUrl);
  $("print").textContent = t.print;
  $("print").addEventListener("click", function () { window.print(); });
  (function () {
    var row = $("pdfrow"), LN = [["en", "English"], ["hi", "हिन्दी"], ["mr", "मराठी"]];
    row.innerHTML = esc(t.pdfIn) + " " + LN.map(function (x) {
      return '<a class="btn small" href="book.html?b=' + encodeURIComponent(book.slug) + "&lang=" + x[0] + '&pdf=1" lang="' + x[0] + '">' + x[1] + "</a>";
    }).join(" ") + '<br><span class="pdfhint">' + esc(t.pdfHint) + "</span>";
    row.hidden = false;
  })();
  $("printws").textContent = t.printWs;
  /* On phones the four buttons and the PDF row become one "Save, print, share" menu (CSS shows it at 700 px and under). */
  var menuOpen = false;
  (function () {
    var wrap = $("savewrap"), btn = $("savebtn"), list = $("savelist");
    var LN = [["en", "English"], ["hi", "हिन्दी"], ["mr", "मराठी"]];
    btn.textContent = u.saveMenu;
    list.innerHTML = '<button type="button" class="btn" data-a="print">' + esc(t.print) + '</button><button type="button" class="btn" data-a="ws">' + esc(t.printWs) + "</button>" +
      LN.map(function (x) { return '<a class="btn" lang="' + x[0] + '" href="book.html?b=' + encodeURIComponent(book.slug) + "&lang=" + x[0] + '&pdf=1">' + esc(u.pdfAs.replace("{l}", x[1])) + "</a>"; }).join("") +
      '<a class="btn" target="_blank" rel="noopener" href="' + esc($("wa").href) + '">' + esc(t.share) + '</a><button type="button" class="btn" data-a="copy">' + esc(u.copyLink) + '</button><p class="copied" role="status"></p>';
    function setOpen(v, focusBtn) {
      menuOpen = v; list.hidden = !v; btn.setAttribute("aria-expanded", v ? "true" : "false");
      if (v) { var f = list.querySelector("button, a"); if (f) f.focus(); } else { list.querySelector(".copied").textContent = ""; if (focusBtn) btn.focus(); }
    }
    btn.addEventListener("click", function () { setOpen(!menuOpen, false); });
    list.addEventListener("click", function (e) {
      var el = e.target.closest("[data-a]"), a = el && el.getAttribute("data-a");
      if (a === "copy") {
        var link = "https://sikkastories.com/s/" + book.slug + ".html?lang=" + lang, msg = list.querySelector(".copied");
        var ok = function () { msg.textContent = u.copied; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, function () { window.prompt("", link); });
        else window.prompt("", link);
        return;
      }
      if (a === "print") { setOpen(false, true); setTimeout(function () { window.print(); }, 60); }
      else if (a === "ws") { setOpen(false, true); setTimeout(printWorksheet, 60); }
      else if (e.target.closest("a")) setOpen(false, false);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuOpen) { e.preventDefault(); setOpen(false, true); } });
    document.addEventListener("click", function (e) { if (menuOpen && !wrap.contains(e.target)) setOpen(false, false); });
    wrap.addEventListener("focusout", function (e) { if (menuOpen && e.relatedTarget && !wrap.contains(e.relatedTarget)) setOpen(false, false); });
  })();
  function printWorksheet() {
    document.body.classList.add("print-ws");
    var done = function () { document.body.classList.remove("print-ws"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    window.print();
  }
  $("printws").addEventListener("click", printWorksheet);

  /* The hero comes from the saved choice (asked once, used by every book).
     A link can also carry ?n=Name&g=b or g to override it for one visit. */
  var hero = App.readHero(lang);
  if (qs.get("n") && (qs.get("g") === "b" || qs.get("g") === "g")) hero = { name: qs.get("n"), g: qs.get("g") };
  function tpl(s) { return App.tpl(s, hero); }
  function forgetLinkName() {
    if (!qs.get("n")) return;
    var u = new URL(location.href); u.searchParams.delete("n"); u.searchParams.delete("g");
    history.replaceState(null, "", u.toString()); qs = new URLSearchParams(location.search);
  }

  /* Activity tracking, only for readers who chose to log in. It never slows or breaks reading. */
  var sent = {};
  function track(ev, data, once) {
    if (once) { if (sent[ev]) return; sent[ev] = 1; }
    if (!Acct.enabled || !Acct.hasStored()) return;
    Acct.init().then(function () { Acct.log(ev, slug, data); });
  }
  /* Saved answers: kept on this device for everyone, and on the account for logged-in readers. */
  var QKEY = "ss-quiz-" + slug, restoring = false;
  function readLocal() { try { var m = JSON.parse(localStorage.getItem(QKEY) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } }
  function writeLocal(m) { try { localStorage.setItem(QKEY, JSON.stringify(m)); } catch (e) {} }
  function saveLocal(sec, i, value, good) { var m = readLocal(); m[sec + ":" + i] = { v: value, ok: good ? 1 : 0 }; writeLocal(m); }
  function trackAnswer(sec, row, value, good) {
    var rows = row.parentNode.querySelectorAll("[data-row]");
    var i = Array.prototype.indexOf.call(rows, row);
    var prev = row._prev === undefined ? null : row._prev;
    row._prev = value;
    if (restoring) return;
    saveLocal(sec, i, value, good);
    track("answer", { s: sec, i: i, v: value, prev: prev, ok: good ? 1 : 0 });
  }

  /* ---------- First visit only: pick a name and a look ---------- */
  function showSetup() {
    $("book").innerHTML = "";
    $("print").hidden = true;
    $("printws").hidden = true;
    $("savewrap").hidden = true;
    $("herochip").innerHTML = "";
    $("setup").hidden = false;
    document.title = (book.cardTitle ? book.cardTitle[lang] : "") + " | " + SITE.name[lang];
    $("s-title").textContent = t.heroTitle;
    $("s-sub").textContent = t.heroSub;
    var input = App.heroForm($("s-form"), lang, null, function (h) { hero = h; forgetLinkName(); showBook(); });
    input.focus();
  }

  function mk0(tag, cls, html) { var x = document.createElement(tag); if (cls) x.className = cls; if (html) x.innerHTML = html; return x; }

  function showBook() {
    $("setup").hidden = true;
    $("print").hidden = false;
    $("printws").hidden = false;
    $("savewrap").hidden = false;
    if (qs.get("ws") === "1" && !window.__wsDone) {
      /* ?ws=1 (from the Teacher corner): print the worksheet pages as soon as the book has loaded */
      window.__wsDone = true;
      var gows = function () { setTimeout(printWorksheet, 500); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(gows); else gows();
    }
    if (qs.get("pdf") === "1" && !window.__pdfDone) {
      window.__pdfDone = true;
      var go = function () { setTimeout(function () { window.print(); }, 500); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    }
    App.heroChip($("herochip"), lang, function (h) { hero = h; forgetLinkName(); showBook(); });
    var title = tpl(book.title[lang]);
    document.title = title + " | " + SITE.name[lang];
    var root = $("book");
    root.innerHTML = "";

    /* The pages come from render.js (the same code the Teacher corner prints from). */
    var R = BookRender.render(root, book, lang, hero, { interactive: true, answerKey: true, onAnswer: trackAnswer });
    var p10 = R.p10, p12 = R.p12;

    /* Big idea and a jump bar (screen only, so the printed pages stay exactly as before) */
    var bigIdea = tpl(book.recap[lang].remember[0] || "");
    var intro = mk0("div", "intro no-print", '<p class="bigidea"><b>' + esc(u.bigIdea) + ":</b> " + esc(bigIdea) + '</p><nav class="jump" aria-label="' + esc(u.jStory + " / " + u.jQuiz + " / " + u.jPromise) + '"><button type="button" data-j="story">' + esc(u.jStory) + '</button><button type="button" data-j="quiz">' + esc(u.jQuiz) + '</button><button type="button" data-j="promise">' + esc(u.jPromise) + "</button></nav>");
    root.insertBefore(intro, R.spreads[0]);

    intro.querySelectorAll("[data-j]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-j");
        var target = k === "story" ? root.querySelector(".spread") : k === "quiz" ? p10 : p12.querySelector(".promise");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    var redrawFinish = function () {};
    var stampMsg = mk0("p", "stampmsg no-print");
    stampMsg.setAttribute("role", "status");
    function checkStamp() {
      var rows = root.querySelectorAll("[data-row]");
      var all = rows.length > 0;
      rows.forEach(function (r) { if (r.getAttribute("data-state") !== "1") all = false; });
      if (all) { App.addStamp(book.slug); if (!restoring) track("quiz_perfect", null, true); stampMsg.innerHTML = '<span class="stamp" aria-hidden="true">&#9733;</span> ' + esc(t.stampEarned); stampMsg.classList.add("show"); redrawFinish(); }
      else { stampMsg.classList.remove("show"); stampMsg.textContent = ""; }
    }
    var qsum = mk0("p", "qsum no-print"); qsum.setAttribute("role", "status"); qsum.hidden = true;
    intro.appendChild(qsum);
    function updateSummary() {
      var rows = root.querySelectorAll("[data-row]"), done = 0, right = 0;
      rows.forEach(function (x) { var st = x.getAttribute("data-state"); if (st !== null) done++; if (st === "1") right++; });
      if (!done) { qsum.hidden = true; return; }
      var where = Acct.enabled && Acct.user ? u.qAcc : (Acct.enabled ? u.qDev : "");
      qsum.textContent = u.qsum.replace("{n}", right).replace("{m}", rows.length) + (where ? " " + where : "");
      qsum.hidden = false;
    }
    root.addEventListener("click", function () { setTimeout(checkStamp, 0); setTimeout(updateSummary, 0); });
    root.addEventListener("change", function () { setTimeout(checkStamp, 0); setTimeout(updateSummary, 0); });
    function applySaved(map) {
      restoring = true;
      try {
        Object.keys(map || {}).forEach(function (key) {
          var m = key.split(":"), sec = root.querySelector('[data-sec="' + m[0] + '"]'); if (!sec) return;
          var row = sec.querySelectorAll("[data-row]")[+m[1]]; if (!row || row.getAttribute("data-state") !== null) return;
          var v = map[key] && map[key].v; if (v === undefined || v === null) return; v = String(v);
          var bt = null;
          row.querySelectorAll(".opt").forEach(function (x) { if (x.getAttribute("data-k") === v) bt = x; });
          if (bt) { bt.click(); row._prev = v; return; }
          if (row._set && row._set(v)) row._prev = v;
        });
      } finally { setTimeout(function () { restoring = false; updateSummary(); }, 80); }
    }
    applySaved(readLocal());
    if (Acct.enabled && Acct.hasStored()) {
      Acct.init().then(function () {
        if (!Acct.user) return;
        updateSummary();
        return Acct.progress().then(function (rows) {
          var me = (rows || []).filter(function (x) { return x.slug === slug; })[0];
          if (!me) return;
          if (me.perfect) sent.quiz_perfect = 1;
          applySaved(me.quiz);
          var loc = readLocal(), q = me.quiz || {};
          Object.keys(q).forEach(function (k) { if (!loc[k]) loc[k] = q[k]; });
          writeLocal(loc);
        });
      });
    }
    root.appendChild(stampMsg);
    var live = BOOKS.filter(function (b) { return b.status === "live"; });
    var idx = live.indexOf(book), next = live.length > 1 ? live[(idx + 1) % live.length] : null;
    var end = mk0("div", "endcap finish no-print");
    var pubUrl = "https://sikkastories.com/s/" + book.slug + ".html";
    var stampsNow = function () { return App.getStamps().filter(function (x) { return BOOKS.some(function (b) { return b.slug === x; }); }).length; };
    function drawFinish() {
      var got = App.getStamps().indexOf(book.slug) >= 0;
      var h = '<div class="bigstamp' + (got ? " got" : "") + '" aria-hidden="true">&#9733;</div><h2>' + esc(u.finTitle) + "</h2><p class=\"well\">" + esc(u.finWell.replace("{name}", function () { return hero.name; })) + "</p>" +
        '<p class="fst">' + esc(got ? u.finStampYes : u.finStampNo) + " " + esc(u.finCount.replace("{n}", stampsNow()).replace("{m}", BOOKS.length)) + "</p>";
      if (stampsNow() >= 5) h += '<p><a class="btn" href="certificate.html?lang=' + lang + '">' + esc(u.finCert) + "</a></p>";
      if (next) {
        var nt = App.tpl((next.cardTitle && next.cardTitle[lang]) || next.title[lang], hero);
        h += '<p class="nextline">' + esc(u.finNext) + ": " + esc(next.subtitle[lang]) + '</p><a class="btn primary big" href="book.html?b=' + next.slug + "&lang=" + lang + '">' + esc(nt) + " →</a>" +
          '<p><a class="btn" href="index.html?lang=' + lang + '">' + esc(t.more) + "</a></p>";
      } else {
        h += '<a class="btn primary big" href="index.html?lang=' + lang + '">' + esc(t.more) + "</a>";
      }
      h += '<div class="sharebox"><h3>' + esc(u.shareTitle) + '</h3><div class="sharerow"><button type="button" class="btn" data-sh="copy">' + esc(u.copyLink) + '</button><a class="btn" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(pubUrl + "?lang=" + lang) + "&text=" + encodeURIComponent((book.cardTitle && book.cardTitle[lang]) || "") + '">' + esc(u.telegram) + '</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(((book.cardTitle && book.cardTitle[lang]) || "") + " " + pubUrl + "?lang=" + lang) + '">WhatsApp</a></div>' +
        '<img class="qr" src="' + QRSRC(book.slug) + '" width="132" height="132" alt="' + esc(u.qrAlt) + '"><p class="qrnote">' + esc(u.qrNote) + '</p><p class="copied" role="status"></p></div>';
      end.innerHTML = h;
      var cb = end.querySelector('[data-sh="copy"]');
      cb.addEventListener("click", function () {
        var link = pubUrl + "?lang=" + lang, msg = end.querySelector(".copied");
        var ok = function () { msg.textContent = u.copied; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, function () { window.prompt("", link); });
        else window.prompt("", link);
      });
    }
    drawFinish();
    redrawFinish = drawFinish;
    root.appendChild(end);
    window.scrollTo(0, 0);
    track("book_open", null, true);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { track("book_read", null, true); App.addDay(); io.disconnect(); } });
      }, { threshold: 0.3 });
      io.observe(p10);
    }
  }

  if (hero) showBook(); else showSetup();
})();
