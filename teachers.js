/* Teacher corner: a 30 day class plan, every worksheet in one print job, class print where every child is the hero,
   and class certificates. The class list (names and choices) is kept in this browser only, under the key ss-class-list.
   Names are never sent anywhere, never put in a web address and never logged. */
(function () {
  var lang = App.getLang(), t = UI[lang], u = UI2[lang], esc = App.esc;
  App.chrome(lang);
  document.title = u.tTitle + " | " + SITE.name[lang];
  var $ = function (id) { return document.getElementById(id); };
  var LN = [["en", "English"], ["hi", "हिन्दी"], ["mr", "मराठी"]];
  var KEY = "ss-class-list", MAXN = 60, MAXLEN = 20;
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] !== undefined ? o[k] : m; }); }
  function cutName(s) {
    var a = Array.from(String(s)).slice(0, MAXLEN).join("");
    while (a.length > MAXLEN) a = a.slice(0, -1);
    return a;
  }
  function langOptions(sel) { return LN.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === sel ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join(""); }

  /* ---------- The class list, saved on this device only ---------- */
  function defaults() {
    return { v: 1, book: BOOKS[0].slug, lang: lang, what: "full", key: "none", teacher: true, setAll: "g", certTier: 0, certN: 5,
      rows: Array.apply(null, Array(10)).map(function () { return { n: "", g: "g" }; }) };
  }
  function load() {
    var d = defaults(), c = null;
    try { c = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!c || typeof c !== "object") return d;
    if (BOOKS.some(function (b) { return b.slug === c.book && b.status === "live"; })) d.book = c.book;
    if (LN.some(function (x) { return x[0] === c.lang; })) d.lang = c.lang;
    if (c.what === "quiz") d.what = "quiz";
    if (c.key === "all") d.key = "all";
    if (c.teacher === false) d.teacher = false;
    if (c.setAll === "b") d.setAll = "b";
    if (c.certTier >= 0 && c.certTier <= 3) d.certTier = c.certTier | 0;
    if (c.certN >= 5 && c.certN <= 30) d.certN = c.certN | 0;
    if (Array.isArray(c.rows) && c.rows.length) {
      d.rows = c.rows.slice(0, MAXN).map(function (r) { return { n: cutName(r && typeof r.n === "string" ? r.n : ""), g: r && r.g === "b" ? "b" : "g" }; });
    }
    return d;
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var friend = { name: t.autoG, g: "g" };
  var main = document.querySelector("main");
  var liveBooks = BOOKS.filter(function (b) { return b.status === "live"; });
  function plain(b, l) { return (b.cardTitle && b.cardTitle[l]) || b.title[l].replace("{name}", "").trim(); }

  /* ---------- Page ---------- */
  var planRows = liveBooks.map(function (b, i) {
    var fh = { name: t.autoG, g: "g" }, r = b.recap[lang];
    return "<tr><td data-label=\"" + esc(u.tDay) + "\">" + (i + 1) + "</td>" +
      '<td data-label="' + esc(u.tBook) + '"><b>' + (BOOKS.indexOf(b) + 1) + "</b> " + esc(plain(b, lang)) + "</td>" +
      '<td data-label="' + esc(u.tTopic) + '">' + esc(b.topic[lang]) + "</td>" +
      '<td data-label="' + esc(u.tIdea) + '">' + esc(App.tpl(r.remember[0] || "", fh)) + "</td>" +
      '<td data-label="' + esc(u.tTalk) + '">' + esc(App.tpl((r.think[0] && r.think[0].q) || "", fh)) + "</td>" +
      '<td class="pact"><a class="btn small" href="book.html?b=' + b.slug + "&lang=" + lang + '">' + esc(u.tRead) + '</a> <a class="btn small" href="book.html?b=' + b.slug + "&lang=" + lang + '&ws=1">' + esc(u.tWs) + "</a></td></tr>";
  }).join("");

  main.innerHTML =
    "<h1>" + esc(u.tTitle) + "</h1><p class=\"lead\">" + esc(u.tIntro) + "</p>" +
    '<section class="tsec" aria-labelledby="t-plan"><h2 id="t-plan">' + esc(u.tPlanT) + "</h2><p>" + esc(u.tPlanSub) + "</p>" +
    '<table class="plan"><thead><tr><th scope="col">' + esc(u.tDay) + '</th><th scope="col">' + esc(u.tBook) + '</th><th scope="col">' + esc(u.tTopic) + '</th><th scope="col">' + esc(u.tIdea) + '</th><th scope="col">' + esc(u.tTalk) + '</th><th scope="col"><span class="sr">' + esc(u.tRead) + "</span></th></tr></thead><tbody>" + planRows + "</tbody></table></section>" +

    '<section class="tsec" aria-labelledby="t-all"><h2 id="t-all">' + esc(u.tAllT) + "</h2><p>" + esc(u.tAllSub) + "</p>" +
    '<p class="trow"><label>' + esc(u.tLang) + ' <select id="alllang">' + langOptions(lang) + '</select></label> <button type="button" class="btn primary" id="allbtn">' + esc(u.tAllBtn) + '</button></p><p class="note" id="allstatus" role="status"></p></section>' +

    '<section class="tsec" aria-labelledby="t-class"><h2 id="t-class">' + esc(u.tClassT) + "</h2><p>" + esc(u.tClassSub) + "</p>" +
    '<div class="tform">' +
    '<label>' + esc(u.cpBook) + ' <select id="cpbook">' + liveBooks.map(function (b) { return '<option value="' + b.slug + '">' + (BOOKS.indexOf(b) + 1) + " · " + esc(plain(b, lang)) + "</option>"; }).join("") + "</select></label>" +
    '<label>' + esc(u.cpLang) + ' <select id="cplang">' + langOptions(S.lang) + "</select></label>" +
    '<fieldset><legend>' + esc(u.cpWhat) + '</legend><label class="rad"><input type="radio" name="cpwhat" value="full"> ' + esc(u.cpFull) + '</label><label class="rad"><input type="radio" name="cpwhat" value="quiz"> ' + esc(u.cpQuiz) + "</label></fieldset>" +
    '<label>' + esc(u.cpCount) + ' <input type="number" id="cpcount" min="1" max="' + MAXN + '" inputmode="numeric"></label>' +
    '<label>' + esc(u.cpPaste) + ' <textarea id="cppaste" rows="4"></textarea></label><p><button type="button" class="btn" id="cpuse">' + esc(u.cpUse) + '</button></p><p class="note" id="cppastenote" role="status"></p>' +
    '<div class="setall"><span>' + esc(u.cpSetAll) + '</span> <button type="button" class="btn small" data-all="g">' + esc(t.girl) + '</button> <button type="button" class="btn small" data-all="b">' + esc(t.boy) + "</button></div>" +
    '<h3>' + esc(u.cpRows) + '</h3><ol class="lrows" id="lrows"></ol>' +
    '<fieldset><legend>' + esc(u.cpKey) + '</legend><label class="rad"><input type="radio" name="cpkey" value="none"> ' + esc(u.cpKeyNo) + '</label><label class="rad"><input type="radio" name="cpkey" value="all"> ' + esc(u.cpKeyAll) + '</label><label class="rad"><input type="checkbox" id="cpteacher"> ' + esc(u.cpTeacher) + "</label></fieldset>" +
    '<p class="total" id="cptotal" role="status"></p><div id="cpgroups"></div><div class="warnbox" id="cpwarn" role="alert" hidden></div>' +
    '<p class="trow"><button type="button" class="btn primary big" id="cpprint">' + esc(u.cpPrint) + '</button> <button type="button" class="btn" id="cpclear">' + esc(u.cpClear) + '</button></p>' +
    '<p class="note" id="cpstatus" role="status"></p><p class="fine">' + esc(u.cpPrivacy) + "</p></div></section>" +

    '<section class="tsec" aria-labelledby="t-cert"><h2 id="t-cert">' + esc(u.ccT) + "</h2><p>" + esc(u.ccSub) + "</p>" +
    '<p class="trow"><label>' + esc(u.ccTier) + ' <select id="cctier">' + u.certTiers.map(function (x, i) { return '<option value="' + i + '">' + esc(x) + "</option>"; }).join("") + '</select></label> <label>' + esc(u.ccN) + ' <input type="number" id="ccn" min="5" max="30" inputmode="numeric"></label></p>' +
    '<p><button type="button" class="btn primary" id="ccprint">' + esc(u.ccPrint) + '</button></p><p class="note" id="ccstatus" role="status"></p></section>' +

    '<section class="tsec" aria-labelledby="t-fly"><h2 id="t-fly">' + esc(u.tFlyerT) + "</h2><p>" + esc(u.tFlyerSub) + '</p><p><a class="btn primary" href="flyer.html?lang=' + lang + '">' + esc(u.flyerLink) + "</a></p></section>";
  /* Section g, "Class code", arrives with Batch 2 (online classes). Until then it is not shown at all. */

  /* ---------- Printing: pages are built in small chunks so the page never freezes ---------- */
  var busy = false;
  function area() {
    var a = $("printarea");
    if (!a) { a = document.createElement("div"); a.id = "printarea"; document.body.appendChild(a); }
    return a;
  }
  function runPrint(count, makeOne, statusEl, prepText) {
    if (busy) return; busy = true;
    var a = area(); a.innerHTML = "";
    if (statusEl && prepText) statusEl.textContent = prepText;
    var i = 0;
    function step() {
      var t0 = performance.now();
      do { a.appendChild(makeOne(i)); i++; } while (i < count && performance.now() - t0 < 20);
      if (i < count) { requestAnimationFrame(step); return; }
      if (statusEl) statusEl.textContent = "";
      document.body.classList.add("print-class");
      var done = function () { document.body.classList.remove("print-class"); window.removeEventListener("afterprint", done); a.innerHTML = ""; };
      window.addEventListener("afterprint", done);
      busy = false;
      setTimeout(function () { window.print(); }, 60);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Print every worksheet ---------- */
  $("allbtn").addEventListener("click", function () {
    var wl = $("alllang").value, fh = { name: UI[wl].autoG, g: "g" };
    runPrint(liveBooks.length, function (i) {
      var host = document.createElement("div"); host.className = "classcopy";
      BookRender.render(host, liveBooks[i], wl, fh, { quizOnly: true, answerKey: true, interactive: false });
      return host;
    }, $("allstatus"), fmt(u.tPrep, { n: liveBooks.length }));
  });

  /* ---------- Class print form ---------- */
  var rowsEl = $("lrows");
  function drawRows() {
    var n = S.rows.length;
    while (rowsEl.children.length > n) rowsEl.removeChild(rowsEl.lastChild);
    for (var i = rowsEl.children.length; i < n; i++) addRow(i);
    $("cpcount").value = n;
    refresh();
  }
  function addRow(i) {
    var li = document.createElement("li"); li.className = "lrow";
    li.innerHTML = '<span class="ln" aria-hidden="true">' + (i + 1) + '</span><input type="text" maxlength="' + MAXLEN + '" autocomplete="off" aria-label="' + esc(fmt(u.rowN, { n: i + 1 })) + '">' +
      '<span class="gpick" role="group" aria-label="' + esc(fmt(u.rowN, { n: i + 1 })) + '">' +
      ["g", "b"].map(function (k) { return '<button type="button" class="gb" data-g="' + k + '" aria-pressed="false"><span class="gface" aria-hidden="true">' + Art.headshot(k, 36) + "</span><span>" + esc(k === "g" ? t.girl : t.boy) + "</span></button>"; }).join("") +
      '</span><small class="dupnote"></small>';
    var inp = li.querySelector("input");
    inp.value = S.rows[i].n;
    inp.addEventListener("input", function () { S.rows[i].n = cutName(inp.value); li.classList.remove("empty"); save(); refresh(); });
    li.querySelectorAll(".gb").forEach(function (b) {
      b.addEventListener("click", function () { S.rows[i].g = b.getAttribute("data-g"); save(); refresh(); });
    });
    rowsEl.appendChild(li);
  }
  function pagesPer() { return S.what === "full" ? 12 : 3; }
  function refresh() {
    var seen = {};
    Array.prototype.forEach.call(rowsEl.children, function (li, i) {
      var r = S.rows[i];
      li.querySelectorAll(".gb").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-g") === r.g)); });
      var key = r.n.trim().replace(/\s+/g, " ").toLowerCase(), note = li.querySelector(".dupnote");
      note.textContent = "";
      if (key) { if (seen[key]) note.textContent = fmt(u.cpDup, { n: seen[key] }); else seen[key] = i + 1; }
    });
    var n = S.rows.length, p = pagesPer(), tot = n * p;
    $("cptotal").textContent = fmt(u.cpTotal, { n: n, p: p, t: tot }) + (S.teacher ? fmt(u.cpTotalT, { p: p }) : "");
    var g = $("cpgroups"); g.innerHTML = "";
    if (tot + (S.teacher ? p : 0) > 120) {
      g.innerHTML = "<p>" + esc(u.cpGroupsNote) + "</p>";
      for (var a = 1; a <= n; a += 10) {
        (function (from, to) {
          var b = document.createElement("button"); b.type = "button"; b.className = "btn small";
          b.textContent = fmt(u.cpGroup, { a: from, b: to });
          b.addEventListener("click", function () { startClassPrint(from - 1, to, false); });
          g.appendChild(b); g.appendChild(document.createTextNode(" "));
        })(a, Math.min(n, a + 9));
      }
      if (S.teacher) g.insertAdjacentHTML("beforeend", '<p class="fine">' + esc(u.cpTeacherOnly) + "</p>");
    }
  }

  function setCount(n) {
    n = Math.max(1, Math.min(MAXN, n | 0));
    if (n < S.rows.length) {
      var filled = S.rows.slice(n).some(function (r) { return r.n.trim(); });
      if (filled && !window.confirm(u.cpShrinkAsk)) { $("cpcount").value = S.rows.length; return; }
      S.rows = S.rows.slice(0, n);
    } else { while (S.rows.length < n) S.rows.push({ n: "", g: S.setAll }); }
    save(); drawRows();
  }
  $("cpcount").addEventListener("change", function () { setCount(parseInt(this.value, 10) || 1); });
  $("cpbook").value = S.book;
  $("cpbook").addEventListener("change", function () { S.book = this.value; save(); });
  $("cplang").addEventListener("change", function () { S.lang = this.value; save(); });
  document.querySelectorAll('input[name="cpwhat"]').forEach(function (r) {
    r.checked = r.value === S.what;
    r.addEventListener("change", function () { if (r.checked) { S.what = r.value; save(); refresh(); } });
  });
  document.querySelectorAll('input[name="cpkey"]').forEach(function (r) {
    r.checked = r.value === S.key;
    r.addEventListener("change", function () { if (r.checked) { S.key = r.value; save(); } });
  });
  $("cpteacher").checked = S.teacher;
  $("cpteacher").addEventListener("change", function () { S.teacher = this.checked; save(); refresh(); });
  document.querySelectorAll("[data-all]").forEach(function (b) {
    b.addEventListener("click", function () {
      S.setAll = b.getAttribute("data-all");
      S.rows.forEach(function (r) { r.g = S.setAll; });
      save(); refresh();
    });
  });
  $("cpuse").addEventListener("click", function () {
    var raw = $("cppaste").value.split(/\r?\n/), names = [], longer = false;
    raw.forEach(function (l) {
      var n = l.replace(/\s+/g, " ").trim();
      if (!n) return;
      if (Array.from(n).length > MAXLEN || n.length > MAXLEN) longer = true;
      names.push(cutName(n));
    });
    if (!names.length) return;
    var note = [];
    if (names.length > MAXN) { names = names.slice(0, MAXN); note.push(u.cpPasteCut); }
    if (longer) note.push(u.cpPasteLong);
    S.rows = names.map(function (n) { return { n: n, g: S.setAll }; });
    save(); rowsEl.innerHTML = ""; drawRows();
    $("cppastenote").textContent = note.join(" ");
  });
  $("cpclear").addEventListener("click", function () {
    if (!window.confirm(u.cpClearAsk)) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    S = defaults(); $("cppaste").value = ""; $("cppastenote").textContent = ""; $("cpwarn").hidden = true;
    $("cpbook").value = S.book; $("cplang").value = S.lang; $("cpteacher").checked = S.teacher;
    document.querySelectorAll('input[name="cpwhat"]').forEach(function (r) { r.checked = r.value === S.what; });
    document.querySelectorAll('input[name="cpkey"]').forEach(function (r) { r.checked = r.value === S.key; });
    $("cctier").value = S.certTier; $("ccn").value = S.certN;
    rowsEl.innerHTML = ""; drawRows();
  });

  /* Empty names: highlight them and let the teacher fix them or print with the friendly word */
  function emptyRows() { var e = []; S.rows.forEach(function (r, i) { if (!r.n.trim()) e.push(i); }); return e; }
  function warnEmpty(list, go) {
    var w = $("cpwarn");
    list.forEach(function (i) { rowsEl.children[i].classList.add("empty"); });
    w.innerHTML = "<p>" + esc(fmt(u.cpEmptyWarn, { n: list.length })) + '</p><button type="button" class="btn" id="cpfix">' + esc(u.cpFix) + '</button> <button type="button" class="btn primary" id="cpfriend">' + esc(u.cpFriend) + "</button>";
    w.hidden = false;
    $("cpfix").addEventListener("click", function () { w.hidden = true; var f = rowsEl.children[list[0]]; if (f) f.querySelector("input").focus(); });
    $("cpfriend").addEventListener("click", function () { w.hidden = true; rowsEl.querySelectorAll(".empty").forEach(function (x) { x.classList.remove("empty"); }); go(); });
  }
  function nameOf(r, l) { var n = r.n.trim().replace(/\s+/g, " "); return n || (r.g === "g" ? UI[l].autoG : UI[l].autoB); }

  function startClassPrint(from, to, all) {
    var rows = S.rows.slice(from, to);
    var bad = emptyRows().filter(function (i) { return i >= from && i < to; });
    if (bad.length) { warnEmpty(bad, function () { doClassPrint(from, to); }); return; }
    $("cpwarn").hidden = true;
    doClassPrint(from, to);
  }
  function doClassPrint(from, to) {
    var book = liveBooks.filter(function (b) { return b.slug === S.book; })[0] || liveBooks[0], l = S.lang;
    var learners = S.rows.slice(from, to).map(function (r) { return { name: nameOf(r, l), g: r.g }; });
    var lastGroup = to >= S.rows.length;
    var copies = learners.length + (S.teacher && lastGroup ? 1 : 0);
    runPrint(copies, function (i) {
      var host = document.createElement("div"); host.className = "classcopy";
      if (i < learners.length) {
        BookRender.render(host, book, l, learners[i], { quizOnly: S.what === "quiz", answerKey: S.key === "all", interactive: false });
      } else {
        BookRender.render(host, book, l, { name: UI[l].autoG, g: "g" }, { quizOnly: S.what === "quiz", answerKey: true, interactive: false, label: UI2[l].cpTeacherLabel });
      }
      return host;
    }, $("cpstatus"), fmt(u.tPrep, { n: copies }));
  }
  $("cpprint").addEventListener("click", function () { startClassPrint(0, S.rows.length, true); });

  /* ---------- Class certificates ---------- */
  $("cctier").value = S.certTier; $("ccn").value = S.certN;
  $("ccn").addEventListener("change", function () {
    var n = Math.max(5, Math.min(30, parseInt(this.value, 10) || 5));
    this.value = n; S.certN = n; S.certTier = CertDraw.tierFor(n); $("cctier").value = S.certTier; save();
  });
  $("cctier").addEventListener("change", function () { S.certTier = +this.value; save(); });
  $("ccprint").addEventListener("click", function () {
    var go = function () {
      var l = S.lang, date = CertDraw.dateText(l);
      runPrint(S.rows.length, function (i) {
        var host = document.createElement("div");
        host.innerHTML = CertDraw.html(l, { name: nameOf(S.rows[i], l), tier: S.certTier, n: S.certN, date: date });
        return host.firstChild;
      }, $("ccstatus"), "");
    };
    var bad = emptyRows();
    if (bad.length) { warnEmpty(bad, go); $("cpwarn").scrollIntoView({ block: "center" }); return; }
    $("cpwarn").hidden = true;
    go();
  });

  drawRows();
})();
