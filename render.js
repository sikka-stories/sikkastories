/* Book renderer: builds the 12 pages of one book for one reader.
   Pages: 1 cover, 2 to 9 four story spreads (text page, then picture page), 10 remember and fill in the blanks,
   11 sort and true or false, 12 think it through, promise and the answer key.

   Used by book.js (the live book) and teachers.js (class print and worksheets).

   RECORDED AUDIO (optional, for the Listen button on each story page)
   Record each of the four story pages and upload the files to the audio folder of the repository:
       audio/{slug}/{lang}-{page}.mp3
   where slug is the book's slug (for example money-swap), lang is en, hi or mr, and page is 1 to 4
   (the four story text pages, in order). Example: audio/money-swap/hi-3.mp3 is the third page of The Great Swap in Hindi.
   The file is looked for only when a child taps Listen. If it is not there (or there is no internet), the
   browser's own voice reads the page instead, exactly as before. The service worker never saves .mp3 files.

   BookRender.render(host, book, lang, hero, options) appends the pages to host and returns
   { cover, spreads, p10, p11, p12, pages, sections }.
   options:
     quizOnly     true = only pages 10 to 12
     answerKey    false = leave the answer key off page 12 (default true)
     interactive  true = answers can be tapped, Listen buttons are added (book.html); false = a plain copy for printing
     onAnswer     function (section, row, value, good) called when a reader answers (interactive only)
     label        text for the cover instead of "Starring: name" (used for the teacher copy) */
(function () {
  var esc = App.esc;

  function mk(tag, cls, html) { var x = document.createElement(tag); if (cls) x.className = cls; if (html) x.innerHTML = html; return x; }

  /* ---------- Listen: a recording if there is one, otherwise the browser's own voice ---------- */
  var SPEAK = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };
  var cur = null; /* { btn, audio, lang, label } */
  function resetBtn(c) { if (c && c.btn) { c.btn.classList.remove("on"); c.btn.textContent = "🔊 " + c.label; } }
  function stopListening() {
    var c = cur; cur = null;
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (c && c.audio) { try { c.audio.pause(); c.audio.removeAttribute("src"); c.audio.load(); } catch (e) {} }
    resetBtn(c);
  }
  function haveVoice(lang) {
    var vs = window.speechSynthesis.getVoices();
    if (!vs.length) return true;
    return vs.some(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lang) === 0; });
  }
  function listenBtn(book, lang, page, text) {
    var u = UI2[lang];
    var b = mk("button", "btn listen no-print", "🔊 " + esc(u.listen));
    b.type = "button";
    b.addEventListener("click", function () {
      if (cur && cur.btn === b) { stopListening(); return; }
      stopListening();
      var me = { btn: b, audio: null, lang: lang, label: u.listen };
      cur = me;
      b.classList.add("on"); b.textContent = "⏹ " + u.stopListen;
      function voice() {
        if (cur !== me) return;
        me.audio = null;
        if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined" || !haveVoice(lang)) { cur = null; b.classList.remove("on"); b.textContent = u.noVoice; return; }
        var ut = new SpeechSynthesisUtterance(text);
        ut.lang = SPEAK[lang] || "en-IN"; ut.rate = 0.9;
        ut.onend = ut.onerror = function () { if (cur === me) stopListening(); };
        window.speechSynthesis.speak(ut);
      }
      /* Look for the recording only now, because the child asked to listen. */
      if (typeof Audio === "undefined") { voice(); return; }
      var a = new Audio(), fell = false;
      me.audio = a;
      function fall() { if (fell) return; fell = true; voice(); }
      a.addEventListener("error", fall);
      a.addEventListener("ended", function () { if (cur === me) stopListening(); });
      a.src = "audio/" + encodeURIComponent(book.slug) + "/" + lang + "-" + page + ".mp3";
      var p = a.play();
      if (p && p.catch) p.catch(function (e) { if (e && e.name === "AbortError") return; fall(); });
    });
    return b;
  }
  window.addEventListener("pagehide", stopListening);

  function render(host, book, lang, hero, o) {
    o = o || {};
    var t = UI[lang], u = UI2[lang], r = book.recap[lang];
    var interactive = !!o.interactive, SKY = Art.sky(book.slug);
    function tpl(s) { return App.tpl(s, hero); }
    function answered(sec, row, value, good) { if (interactive && o.onAnswer) o.onAnswer(sec, row, value, good); }
    var out = { cover: null, spreads: [], p10: null, p11: null, p12: null, pages: [], sections: {} };

    function trail(i) {
      var stops = book.stops[lang];
      return '<ol class="trail" aria-label="' + esc(t.trail) + '">' + stops.map(function (s, k) {
        return '<li class="' + (k < i ? "done" : k === i ? "now" : "") + '"><i></i><span>' + esc(s) + "</span></li>";
      }).join("") + "</ol>";
    }
    function art(n) {
      var a = mk("div", "pg art");
      a.style.background = SKY[n];
      a.setAttribute("role", "img");
      a.setAttribute("aria-label", n ? (lang === "en" ? book.scenes[n - 1] : t.art + " " + n + ": " + book.stops[lang][n - 1]) : tpl(book.title[lang]));
      a.innerHTML = Art.scene(n, hero.g, book.slug);
      return a;
    }

    if (!o.quizOnly) {
      /* Page 1: cover, personalised */
      var title = tpl(book.title[lang]), rt = App.readTime(book, lang);
      var cover = mk("section", "pg cover");
      cover.style.background = book.color;
      cover.innerHTML = '<p class="starring">' + (o.label ? esc(o.label) : esc(t.starring) + ": " + esc(hero.name)) + "</p><h1>" + esc(title) + '</h1><p class="sub">' + esc(book.subtitle[lang]) + '</p><div class="coverart"></div><p class="time">' + esc(t.timeLine.replace("{t}", rt.total).replace("{s}", rt.story).replace("{q}", rt.quiz)) + '</p><p class="by">' + esc(SITE.credit[lang] || "") + '</p><span class="pn">1</span>';
      cover.querySelector(".coverart").style.background = SKY[0];
      cover.querySelector(".coverart").innerHTML = Art.scene(0, hero.g, book.slug);
      host.appendChild(cover); out.cover = cover; out.pages.push(cover);

      /* Pages 2 to 9: four story spreads (text page, then picture page) */
      book.story[lang].forEach(function (text, i) {
        var s = mk("div", "spread"), tp = mk("section", "pg text");
        var full = tpl(text), lm = full.match(/\s(Beyond money:|पैसों से आगे:|पैशांच्या पलीकडे:)\s/), body = full, life = "";
        if (lm) { body = full.slice(0, lm.index); life = full.slice(lm.index + 1); }
        tp.innerHTML = trail(i) + "<p>" + esc(body) + "</p>" + (life ? '<p class="life">' + esc(life) + "</p>" : "") + '<span class="pn">' + (2 + i * 2) + "</span>";
        if (interactive) tp.appendChild(listenBtn(book, lang, i + 1, tpl(text)));
        var ap = art(i + 1), pn = mk("span", "pn"); pn.textContent = String(3 + i * 2);
        ap.appendChild(pn);
        s.appendChild(tp); s.appendChild(ap);
        host.appendChild(s); out.spreads.push(s); out.pages.push(tp, ap);
      });
    }

    function section(title, key) {
      var sec = mk("div", "qsec", "<h2>" + esc(title) + '</h2><span class="score no-print"></span>');
      sec.setAttribute("data-sec", key);
      sec.update = function () {
        var rows = sec.querySelectorAll("[data-row]"), ok = sec.querySelectorAll('[data-row][data-state="1"]');
        sec.querySelector(".score").textContent = t.score + ": " + ok.length + "/" + rows.length;
      };
      out.sections[key] = sec;
      return sec;
    }

    /* A row with several buttons, one of them correct */
    function choiceRow(labelHtml, opts, ans) {
      var row = mk("div", "crow", '<div class="clabel">' + labelHtml + '</div><div class="copts"></div><span class="mark" aria-live="polite"></span>');
      row.setAttribute("data-row", "1");
      opts.forEach(function (op) {
        var bt = mk("button", "opt"); bt.type = "button"; bt.textContent = op.t; bt.setAttribute("data-k", String(op.k));
        if (interactive) bt.addEventListener("click", function () {
          var good = op.k === ans;
          row.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("ok", "bad"); });
          bt.classList.add(good ? "ok" : "bad");
          row.setAttribute("data-state", good ? "1" : "0");
          row.querySelector(".mark").textContent = good ? "✓ " + t.correct : "✗ " + t.tryagain;
          row.querySelector(".mark").className = "mark " + (good ? "good" : "no");
          row.parentNode.update && row.parentNode.update();
          answered(row.parentNode.getAttribute("data-sec"), row, String(op.k), good);
        });
        row.querySelector(".copts").appendChild(bt);
      });
      return row;
    }

    /* Page 10: remember + fill in the blanks (tap a word to fill the active blank) */
    var p10 = mk("section", "pg recap");
    p10.appendChild(mk("h2", "", esc(t.remember)));
    p10.appendChild(mk("ul", "", r.remember.map(function (x) { return "<li>" + esc(tpl(x)) + "</li>"; }).join("")));
    var fs = section(t.fillT, "fill"), blanks = [], active = null;
    var bank = mk("p", "bank", "<b>" + esc(t.bankT) + ":</b> ");
    var wordBtns = r.fill.bank.map(function (w) {
      var wb = mk("button", "wbtn"); wb.type = "button"; wb.textContent = w; wb.setAttribute("data-w", w);
      bank.appendChild(wb);
      return wb;
    });
    fs.appendChild(bank);
    function firstEmpty(from) {
      for (var k = 0; k < blanks.length; k++) { var b = blanks[(from + k) % blanks.length]; if (!b.value) return b; }
      return null;
    }
    function setActive(b) {
      active = b;
      blanks.forEach(function (x) { var on = x === b; x.btn.classList.toggle("on", on); x.btn.setAttribute("aria-pressed", on ? "true" : "false"); });
    }
    function shown(b) { return b.value ? (b.start ? b.value.charAt(0).toUpperCase() + b.value.slice(1) : b.value) : ""; }
    function paint(b) {
      b.btn.textContent = b.value ? shown(b) : "        ";
      b.btn.setAttribute("aria-label", t.choose + ": " + u.blankN.replace("{n}", b.n) + (b.value ? ", " + shown(b) : ""));
      b.btn.classList.remove("ok", "bad");
      if (!b.value) { b.row.removeAttribute("data-state"); b.mark.textContent = ""; b.mark.className = "mark"; return; }
      var good = b.value === b.answer;
      b.btn.classList.add(good ? "ok" : "bad");
      b.row.setAttribute("data-state", good ? "1" : "0");
      b.mark.textContent = good ? "✓" : "✗ " + t.tryagain;
      b.mark.className = "mark " + (good ? "good" : "no");
    }
    function setValue(b, w) {
      b.value = w || "";
      paint(b); fs.update();
      if (b.value) answered("fill", b.row, b.value, b.value === b.answer);
    }
    r.fill.items.forEach(function (it, idx) {
      var parts = tpl(it[0]).split("@@");
      var row = mk("div", "frow"); row.setAttribute("data-row", "1");
      var btn = mk("button", "blank"); btn.type = "button"; btn.setAttribute("aria-pressed", "false");
      var mark = mk("span", "mark"); mark.setAttribute("aria-live", "polite");
      var b = { row: row, btn: btn, mark: mark, n: idx + 1, answer: it[1], value: "", start: !/\S/.test(parts[0]) };
      blanks.push(b);
      paint(b);
      if (interactive) btn.addEventListener("click", function () {
        if (b.value) setValue(b, "");
        setActive(b);
      });
      /* Used when saved answers are put back: accepts the word in any letter case */
      row._set = function (v) {
        var hit = null;
        r.fill.bank.forEach(function (w) { if (w.toLowerCase() === String(v).toLowerCase()) hit = w; });
        if (hit === null) return false;
        setValue(b, hit); return true;
      };
      row.appendChild(mk("span", "", esc(parts[0])));
      row.appendChild(btn);
      row.appendChild(mk("span", "bl", "__________"));
      row.appendChild(mk("span", "", esc(parts[1] || "")));
      row.appendChild(mark);
      fs.appendChild(row);
    });
    if (interactive) {
      wordBtns.forEach(function (wb) {
        wb.addEventListener("click", function () {
          if (!active || active.value) active = firstEmpty(blanks.indexOf(active || blanks[0]));
          if (!active) return;
          var done = active;
          setValue(done, wb.getAttribute("data-w"));
          setActive(firstEmpty(blanks.indexOf(done) + 1));
        });
      });
      setActive(firstEmpty(0));
    }
    p10.appendChild(fs); fs.update();
    p10.appendChild(mk("span", "pn", "10"));
    host.appendChild(p10); out.p10 = p10; out.pages.push(p10);

    /* Page 11: sorting quiz + true or false */
    var p11 = mk("section", "pg recap");
    var sortOpts = r.sortOpts || [{ k: "need", t: t.need }, { k: "want", t: t.want }];
    var ss = section(r.sortTitle || t.sortT, "sort");
    r.sort.forEach(function (it) {
      ss.appendChild(choiceRow((it.icon ? Art.prop(it.icon) : "") + "<span>" + esc(tpl(it.label)) + "</span>", sortOpts, it.a));
    });
    p11.appendChild(ss); ss.update();
    var ts = section(t.tfT, "tf");
    r.tf.forEach(function (it) {
      ts.appendChild(choiceRow("<span>" + esc(tpl(it.q)) + "</span>", [{ k: "t", t: t.tru }, { k: "f", t: t.fls }], it.a ? "t" : "f"));
    });
    p11.appendChild(ts); ts.update();
    p11.appendChild(mk("span", "pn", "11"));
    host.appendChild(p11); out.p11 = p11; out.pages.push(p11);

    /* Page 12: think it through + promise + answer key (the key shows on paper only) */
    var p12 = mk("section", "pg recap");
    var hs = section(t.thinkT, "think");
    r.think.forEach(function (it) {
      hs.appendChild(choiceRow("<span>" + esc(tpl(it.q)) + "</span>", it.opts.map(function (op, i) { return { k: i, t: tpl(op) }; }), it.a));
    });
    p12.appendChild(hs); hs.update();
    p12.appendChild(mk("div", "promise", "<h2>" + esc(t.promise) + "</h2><p>" + esc(tpl(r.promise)) + '</p><p class="psig">' + esc(t.sign) + ": ____________ &nbsp; " + esc(t.date) + ": ________</p>"));
    function optText(k) { var f = sortOpts.filter(function (x) { return x.k === k; })[0]; return f ? f.t : k; }
    if (o.answerKey !== false) {
      var key = [
        t.fillT + ": " + r.fill.items.map(function (i) { return i[1]; }).join(", "),
        (r.sortTitle || t.sortT) + " " + r.sort.map(function (i) { return optText(i.a); }).join(", "),
        t.tfT + " " + r.tf.map(function (i) { return i.a ? t.tru : t.fls; }).join(", "),
        t.thinkT + ": " + r.think.map(function (i) { return tpl(i.opts[i.a]); }).join(", ")
      ];
      p12.appendChild(mk("p", "key", "<b>" + esc(t.answers) + "</b><br>" + key.map(esc).join("<br>")));
    }
    p12.appendChild(mk("p", "by", esc(SITE.name[lang]) + " · " + esc(SITE.credit[lang] || "") + (/^https?:$/.test(location.protocol) ? "<br>" + esc(location.host + location.pathname.replace(/[^\/]*$/, "").replace(/\/$/, "")) : "")));
    p12.appendChild(mk("span", "pn", "12"));
    host.appendChild(p12); out.p12 = p12; out.pages.push(p12);
    return out;
  }

  window.BookRender = { render: render, stopListening: stopListening };
})();
