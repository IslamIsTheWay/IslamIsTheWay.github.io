/* ============================================================
   EVERY VERSE EXPLAINED — the one box under a verse, and what is in it
   ============================================================
   The owner, 29 December 2026: explain all the verses, in words we can
   understand; explain a verse by the verses connected to it; and say what
   exactly the verse asks us to do, with an example.

   ONE BUTTON, ONE BOX. Under every verse js/quran.js draws a 🧠 button and an
   empty box (iitwExplainAyahHtml). The box is filled when it is first opened,
   and everything that explains the verse is inside it, in this order:

     💬 what this verse says, in simple words   (every verse has its own; a
                                                 surah not told yet shows the
                                                 tadabbur's, js/quran.js)
     📖 the story behind it, 💡 a fact that helps
     ☀️ an example from your day: ❌ and ✅
     🌱 what it asks of you                     (and the way to its card in
                                                 The Quran in Your Life)
     ↕ the verse before it and the one after it, in simple words
     📚 its hard words                          (Arabic page)
     📝 a translator's notes                    (English page, where the
                                                 tadabbur has not reached)
     🔗 the verses that explain it
     🧠 why this verse, and why these words     (the tadabbur, js/quran.js)
     📜 ar-Raghib al-Isfahani                   (js/raghib.js)

   Never a second box, button or list for one of them: the owner, 22 December
   2026, about two panels that "separate the two and do not deliver the whole
   meaning". Until 29 December the 🌱 note had a button and a panel of its own
   under 1,026 verses; it is inside the box now, on every verse.

   THE OWNER, 30 December 2026, after reading the box on 4:77-78: "it tells
   me what it wants from the whole passage, but not what THIS verse says… I
   did not understand what came before it, so how can I understand what comes
   after?" So what a verse says stands first, on its own, with the story, an
   example that shows the wrong and the right, and the verses around it.

   The 🧠 button at the top of the surah opens every box at once. A passage's
   note is then printed once, under its first verse (.xp-again, .xp-see); a
   verse opened alone shows it whole.

   THE FILES are written by tools/build-explain.py, which says what each part
   is and where it comes from: js/explain/<ar|en>/<surah>.js and
   js/tadabbur/<surah>.js, fetched when a box is first opened. */

(function () {
  "use strict";

  var STAMP = "";
  try {
    var me = (document.currentScript && document.currentScript.src) || "";
    if (me.indexOf("?") >= 0) STAMP = me.slice(me.indexOf("?"));
  } catch (e) {}

  var BOOKS = {
    k: ["Ibn Kathir", "ابن كثير"], s: ["ash-Shanqiti", "الشنقيطي"],
    w: ["Tantawi", "طنطاوي"], b: ["al-Baghawi", "البغوي"]
  };
  var QE = "https://quranenc.com/";

  function lang() { return document.documentElement.classList.contains("lang-ar") ? "ar" : "en"; }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function num(n) { return lang() === "ar" ? toArabicDigits(n) : String(n); }
  function both(en, ar) { return '<span class="en-only">' + en + '</span><span class="ar-only" dir="rtl">' + ar + '</span>'; }
  function meta(s) { return (typeof SURAHS !== "undefined" && SURAHS.filter(function (x) { return x.n === +s; })[0]) || { n: s, name: String(s), arabic: String(s) }; }
  function data(s) { return (window.EXPLAIN || {})[lang() + s] || null; }

  /* "1-3,7" -> has(2)? */
  function inRuns(runs, a) {
    return String(runs || "").split(",").some(function (r) {
      var p = r.split("-");
      return p[0] && a >= +p[0] && a <= +(p[1] || p[0]);
    });
  }
  function listOf(runs) {
    var out = [];
    String(runs || "").split(",").forEach(function (r) {
      var p = r.split("-");
      if (p[0]) for (var v = +p[0]; v <= +(p[1] || p[0]); v++) out.push(v);
    });
    return out;
  }

  /* ---------- fetching ---------- */
  var loading = {};
  function load(src, ready) {
    if (ready()) return Promise.resolve(true);
    if (loading[src]) return loading[src];
    loading[src] = new Promise(function (resolve) {
      var el = document.createElement("script");
      var done = function () { var ok = !!ready(); if (!ok) delete loading[src]; resolve(ok); };
      el.src = src + STAMP;
      el.async = true;
      el.onload = done;
      el.onerror = done;
      document.head.appendChild(el);
    });
    return loading[src];
  }
  /* Everything the boxes of surah s need, in the page's language. Resolves to
     false when a file could not be had: what is there is still shown. */
  function need(s) {
    var L = lang();
    return Promise.all([
      load("js/explain/" + L + "/" + s + ".js", function () { return (window.EXPLAIN || {})[L + s]; }),
      load("js/tadabbur/" + s + ".js", function () { return (window.TADABBUR || {})[s]; })
    ]).then(function (r) { return r[0] && r[1]; });
  }

  /* ---------- the parts ---------- */
  function wordsHtml(x, s, a) {
    var t = x.w && x.w[a];
    if (!t) return "";
    return '<div class="xp-sec xp-words"><div class="xp-label">📚 ' + 'معاني الكلمات' + '</div><ul>' +
      t.split("\n").filter(function (l) { return l.trim(); }).map(function (l) {
        var i = l.indexOf(":");
        return "<li>" + (i > 0 ? "<b>" + esc(l.slice(0, i)) + "</b>:" + esc(l.slice(i + 1)) : esc(l)) + "</li>";
      }).join("") + '</ul>' +
      '<div class="xp-src">بنصّها من <a href="' + QE + 'ar/browse/arabic_seraj/' + s + '" target="_blank" rel="noopener">موسوعة القرآن الكريم QuranEnc.com</a>، الإصدار ١٫٠٫١</div></div>';
  }

  /* What this verse says. "" for a surah that is not told in simple words yet. */
  function saysHtml(x, a) {
    var ar = lang() === "ar";
    if (!x.p || !x.p[a]) return "";
    return '<div class="xp-sec xp-says"><div class="xp-label">💬 ' + (ar ? "ماذا تقول الآية بكلامٍ بسيط" : "What this verse says, in simple words") +
      '</div><p>' + x.p[a] + '</p></div>';
  }

  function onIt(rows, a) { return (rows || []).filter(function (r) { return a >= r[0] && a <= r[1]; }); }

  /* With every box open, a story is printed under the first of its verses and
     an example under the last, where the reader has read them all. */
  function storyHtml(x, a) {
    var ar = lang() === "ar";
    return onIt(x.y, a).map(function (r) {
      var many = r[1] > r[0], range = num(r[0]) + "–" + num(r[1]);
      var label = r[4] ? "💡 " + (ar ? "معلومةٌ تساعدك" : "Good to know")
        : "📖 " + (many ? (ar ? "القصّة وراء الآيات " + range : "The story behind verses " + range) : (ar ? "القصّة وراء الآية" : "The story behind this verse"));
      return '<div class="xp-sec xp-story' + (many && a !== r[0] ? " xp-again" : "") + '"><div class="xp-label">' + label + '</div><p>' + r[2] +
        '</p><div class="tad-ref">' + r[3] + '</div></div>';
    }).join("");
  }

  function dayHtml(x, a) {
    var ar = lang() === "ar";
    return onIt(x.x, a).map(function (r) {
      return '<div class="xp-sec xp-day' + (r[1] > r[0] && a !== r[1] ? " xp-again" : "") + '"><div class="xp-label">☀️ ' +
        (ar ? "مثالٌ من يومك" : "An example from your day") + '</div><p>' + r[2] + '</p>' +
        '<p class="xp-no"><b>❌ ' + (ar ? "الخطأ:" : "Wrong:") + '</b> ' + r[3] + '</p>' +
        '<p class="xp-yes"><b>✅ ' + (ar ? "الصواب:" : "Right:") + '</b> ' + r[4] + '</p></div>';
    }).join("");
  }

  /* The verse before and the verse after: many a verse answers the one before
     it. Not when the whole surah is open: they stand above and below then. */
  function nearHtml(x, a) {
    var ar = lang() === "ar", h = "";
    if (!x.p || x.p.length < 3) return "";
    [a - 1, a + 1].forEach(function (v) {
      if (v < 1 || !x.p[v]) return;
      h += '<p><b>' + (v < a ? (ar ? "قبلها، الآية " : "Before it, verse ") : (ar ? "بعدها، الآية " : "After it, verse ")) + num(v) + ":</b> " + x.p[v] + '</p>';
    });
    return '<details class="xp-sec xp-near"><summary>↕ ' + (ar ? "الآية التي قبلها والتي بعدها، بكلامٍ بسيط" : "The verse before it and the one after it, in simple words") +
      '</summary>' + h + '</details>';
  }

  function askOf(x, a) { return (x.a || []).filter(function (r) { return a >= r[0] && a <= r[1]; })[0] || null; }

  function askHtml(x, s, a) {
    var ar = lang() === "ar", r = askOf(x, a), cards = (x.l && x.l[a]) || [];
    if (!r && !cards.length) return "";
    var many = r && r[1] > r[0], range = many ? num(r[0]) + "–" + num(r[1]) : "";
    var label = many ? (ar ? "ماذا تطلب منك الآيات " + range : "What verses " + range + " ask of you")
                     : (ar ? "ماذا تطلب منك الآية" : "What this verse asks of you");
    var again = many && a !== r[0];
    var h = '<div class="xp-sec xp-ask' + (again ? " xp-again" : "") + '"><div class="xp-label">🌱 ' + label + '</div>';
    if (r) h += '<p>' + r[2] + '</p>' + (r[3] && !onIt(x.x, a).length ? '<p class="xp-ex"><b>' + (ar ? "مثال:" : "For example:") + '</b> ' + r[3] + '</p>' : "");
    cards.forEach(function (c) {
      h += '<a class="xp-life" href="life/' + c[0] + '.html#' + c[1] + '">' +
        (ar ? "أمثلةٌ وأحاديث أكثر في «القرآن في حياتك»: " + c[2] + " ←" : "More examples, and hadith, in The Quran in Your Life: " + c[2] + " →") + '</a>';
    });
    h += '</div>';
    if (again) h += '<button type="button" class="xp-see" onclick="iitwJumpToTadabburVerse(' + r[0] + ')">🌱 ' +
      (ar ? "ما تطلبه الآيات " + range + " منك تحت الآية " + num(r[0]) + " ↑" : "What verses " + range + " ask of you is under verse " + r[0] + " ↑") + '</button>';
    return h;
  }

  function noteHtml(x, s, a) {
    var n = x.n && x.n[a];
    if (!n) return "";
    var para = function (t) { return esc(t).split("\n").filter(Boolean).map(function (p) { return "<p>" + p + "</p>"; }).join(""); };
    return '<details class="xp-sec xp-note"' + (askOf(x, a) ? "" : " open") + '><summary>📝 A translator’s notes on this verse</summary>' +
      '<div class="xp-note-verse">' + para(n[0]) + '</div>' + para(n[1]) +
      '<div class="xp-src">Abdullah Hasan Yaqoub’s translation and notes, word for word from <a href="' + QE + 'en/browse/english_yacob/' + s +
      '" target="_blank" rel="noopener">QuranEnc.com</a>, version ' + '1.0.2' + '</div></details>';
  }

  /* The verses that explain this one, but not one the tadabbur below already
     quotes and explains. */
  function tiesHtml(x, entry, s, a) {
    var ar = lang() === "ar", has = {};
    ((entry && entry.links) || []).forEach(function (l) {
      var m = /(\d+):(\d+)/.exec(l.ref || "");
      if (m) has[m[1] + ":" + m[2]] = 1;
    });
    var rows = ((x.r && x.r[a]) || []).filter(function (r) { return !has[r[0].split("-")[0]]; });
    if (!rows.length) return "";
    var one = function (r) {
      var m = r[0].split(":"), sm = meta(m[0]);
      var by = r[1].split("").map(function (k) { return (BOOKS[k] || ["", ""])[ar ? 1 : 0]; });
      var ref = ar ? "سورة " + sm.arabic + " (" + toArabicDigits(m[0]) + ":" + toArabicDigits(m[1]) + ")" : "Surah " + sm.name + " (" + r[0] + ")";
      return '<div class="xp-tie">' +
        (ar ? '<div class="xp-tie-ar" dir="rtl"><span class="q-hafs">﴿' + r[2] + '﴾</span></div>' : '<div class="xp-tie-en">“' + esc(r[2]) + '”</div>') +
        '<div class="tad-ref">' + ref + '</div>' +
        '<div class="xp-by">' + (ar ? "استشهد بها هنا: " + by.join("، و") : "Quoted here by " + by.join(" and ")) + '</div></div>';
    };
    return '<div class="xp-sec xp-ties"><div class="xp-label">🔗 ' +
      (ar ? (rows.length > 1 ? "آياتٌ تشرح هذه الآية" : "آيةٌ تشرح هذه الآية") : (rows.length > 1 ? "Verses that explain this one" : "A verse that explains this one")) + '</div>' +
      rows.slice(0, 2).map(one).join("") +
      (rows.length > 2 ? '<details class="xp-more"><summary>' + (ar ? "آياتٌ أخرى تشرحها (" + num(rows.length - 2) + ")" : (rows.length - 2) + " more") + '</summary>' + rows.slice(2).map(one).join("") + '</details>' : "") + '</div>';
  }

  /* The tadabbur's entry on verse a; or, inside a passage it explains as one,
     the verse its box stands under. */
  function entryOf(s, a) {
    var t = (window.TADABBUR || {})[s], out = { entry: null, under: 0 };
    ((t && t.ayat) || []).forEach(function (e) {
      if (e.n === a) out.entry = e;
      else if (a > e.n && a < e.n + String(e.ar || "").split(" \u2022 ").length) out.under = e.n;
    });
    if (out.entry) out.under = 0;
    return out;
  }

  /* The parts in the page's language. Switching language adds the other
     language's beside it; the one not being read is hidden by the page's own
     .en-only / .ar-only rule. */
  function xpHtml(s, a) {
    var L = lang(), x = data(s);
    if (!x) return "";
    var e = entryOf(s, a).entry;
    var says = saysHtml(x, a), words = L === "ar" ? wordsHtml(x, s, a) : "";
    var inner = (says ? says + storyHtml(x, a) + dayHtml(x, a) + askHtml(x, s, a) + nearHtml(x, a) + words : words + askHtml(x, s, a)) +
      (L === "en" ? noteHtml(x, s, a) : "") + tiesHtml(x, e, s, a);
    return '<div class="xp ' + L + '-only" data-xp="' + L + '"' + (L === "ar" ? ' dir="rtl" lang="ar"' : ' dir="ltr" lang="en"') + '>' + inner + '</div>';
  }

  function headHtml(s, a) {
    var sm = meta(s);
    return '<div class="tad-ayah-head">🧠 ' + both("Surah " + sm.name + ", verse " + a + " (" + s + ":" + a + ")",
      "سورة " + sm.arabic + "، الآية " + toArabicDigits(a) + " (" + toArabicDigits(s) + ":" + toArabicDigits(a) + ")") + '</div>';
  }

  /* A verse that has a card of its own in js/miracles.js: the way to it. The
     words are the verse pages' (miracle_html in tools/build-verse-pages.py). */
  function mirHtml(s, a) {
    var list = (typeof MIRACLES !== "undefined" && MIRACLES[s]) || [];
    return list.filter(function (c) {
      var r = c.v.split(":")[1].split("-");
      return a >= +r[0] && a <= +(r[1] || r[0]);
    }).map(function (c) {
      var no = c.grade === "not-established", to = ' <a href="miracles/' + c.slug + '.html">';
      return '<p class="vp-miracle">🔬 ' + both(
        (no ? "What people say about this verse:" : "This verse and what science found:") + to + c.title + " →</a>",
        (no ? "ممّا يُقال عن هذه الآية:" : "هذه الآية وما اكتشفه العلم:") + to + c.titleAr + " ←</a>") + '</p>';
    }).join("");
  }

  function fill(box, s, a, ok) {
    var under = entryOf(s, a).under;
    var t = (typeof iitwTadabburFor === "function") ? iitwTadabburFor(s) : null;
    var told = (data(s) || {}).p;
    box.innerHTML = headHtml(s, a) + (t && !told ? iitwTadPlainHtml(t, a) : "") + '<div class="xp-all">' + xpHtml(s, a) + '</div>' +
      (t ? iitwTadabburAyahHtml(t, a) : "") +
      (under ? '<button type="button" class="xp-under" onclick="iitwJumpToTadabburVerse(' + under + ')">🧠 ' +
        both("Explained word by word together with verse " + under + " ↑", "شُرحت كلمةً كلمةً مع الآية " + toArabicDigits(under) + " ↑") + '</button>' : "") +
      (typeof iitwRaghibAyahHtml === "function" ? iitwRaghibAyahHtml(s, a) : "") +
      mirHtml(s, a) +
      (ok ? "" : failHtml()) +
      /* Its own page (verse/<surah>-<ayah>.html, tools/build-verse-pages.py;
         every verse has one): the address to share, and the one search
         engines list. */
      '<a class="tad-ownpage" href="verse/' + s + '-' + a + '.html">' +
        both("This verse on its own page — to share or keep", "هذه الآية في صفحةٍ مستقلّة — للمشاركة أو الحفظ") + '</a>';
    box.setAttribute("data-full", ok ? "1" : "0");
  }

  function failHtml() {
    return '<button type="button" class="rg-retry" onclick="iitwExplainRetry()">' +
      both("Part of the explanation could not be loaded — tap to try again", "تعذّر تحميل جزءٍ من الشرح — اضغط لإعادة المحاولة") + '</button>';
  }
  var WAIT = '<div class="xp-wait">' + both("Loading the explanation…", "جارٍ تحميل الشرح…") + '</div>';

  function boxes() { return document.querySelectorAll("#modalBody .tad-ayah[data-x]"); }
  function open() { return (window._openSurah && window._openSurah.n) || 0; }
  function afterFill(s) {
    if (window.applyI18n) window.applyI18n();
    if (typeof iitwRaghibStart === "function") iitwRaghibStart(s);
  }

  /* ---------- what js/quran.js draws under each verse ---------- */
  window.iitwExplainAyahHtml = function (s, a) {
    var L = lang();
    if (typeof EXPLAIN_NONE !== "undefined" && inRuns((EXPLAIN_NONE[L] || {})[s], a) &&
        !(typeof iitwRaghibAyahHtml === "function" && iitwRaghibAyahHtml(s, a))) return "";
    return '<button type="button" class="xp-btn" aria-expanded="false" onclick="iitwExplainVerse(' + a + ')">🧠 ' +
      both("Explain this verse", "شرح الآية") + '</button><div class="tad-ayah tad-hidden" data-x="' + a + '"></div>';
  };

  function show(box, on) {
    box.classList.toggle("tad-hidden", !on);
    var b = box.previousElementSibling;
    if (b && b.classList.contains("xp-btn")) b.setAttribute("aria-expanded", on ? "true" : "false");
  }

  /* One verse. Resolves when it is on screen, filled. */
  function openVerse(a) {
    var s = open(), box = document.querySelector('#modalBody .tad-ayah[data-x="' + a + '"]');
    if (!box) return Promise.resolve(null);
    show(box, true);
    if (box.getAttribute("data-full") === "1") return Promise.resolve(box);
    if (!box.innerHTML) box.innerHTML = headHtml(s, a) + WAIT;
    return need(s).then(function (ok) {
      if (open() !== s || !box.isConnected) return null;
      fill(box, s, a, ok);
      afterFill(s);
      return box;
    });
  }
  window.iitwExplainVerse = function (a) {
    var box = document.querySelector('#modalBody .tad-ayah[data-x="' + a + '"]');
    if (box && !box.classList.contains("tad-hidden")) show(box, false);
    else openVerse(a);
  };

  window.iitwExplainRetry = function () {
    var s = open();
    need(s).then(function (ok) {
      if (open() !== s) return;
      boxes().forEach(function (box) { if (box.getAttribute("data-full") === "0") fill(box, s, +box.getAttribute("data-x"), ok); });
      afterFill(s);
    });
  };

  /* ---------- the whole surah: the 🧠 button at the top ---------- */
  window.iitwTopLabelHtml = function (on) {
    return '🧠 ' + (on ? both("Hide the explanations", "إخفاء الشرح") : both("Explain the verses (Tadabbur)", "شرح الآيات (تدبّر)"));
  };

  window.iitwToggleTadabbur = function () {
    var on = !window._tadOpen, s = open();
    window._tadOpen = on;
    var btn = document.getElementById("rqTadBtn"), body = document.getElementById("modalBody");
    if (btn) { btn.classList.toggle("armed", on); btn.innerHTML = window.iitwTopLabelHtml(on); }
    if (body) body.classList.toggle("xp-allopen", on);
    var panel = document.getElementById("tadSurahPanel");
    if (!on) {
      if (panel) panel.classList.add("tad-hidden");
      boxes().forEach(function (b) { show(b, false); });
      return Promise.resolve();
    }
    if (panel) {
      if (!panel.getAttribute("data-full")) panel.innerHTML = WAIT;
      panel.classList.remove("tad-hidden");
      iitwRevealPanel(panel);
    }
    if (window.applyI18n) window.applyI18n();
    return need(s).then(function (ok) {
      if (open() !== s || !window._tadOpen) return;
      if (panel && !panel.getAttribute("data-full")) {
        panel.innerHTML = iitwTadabburSurahHtml(iitwTadabburFor(s), window._openSurah) + (ok ? "" : failHtml());
        if (ok) panel.setAttribute("data-full", "1");
      }
      boxes().forEach(function (box) {
        if (box.getAttribute("data-full") !== "1") fill(box, s, +box.getAttribute("data-x"), ok);
        show(box, true);
      });
      afterFill(s);
    });
  };

  /* To a verse, with its explanation open: the numbers in the surah's list,
     a passage's other verses, the 🔬 cards, and an address ending in
     #explain-2-286. Instant, not smooth, where ar-Raghib's notes are still
     arriving above it: each part filled in behind a smooth scroll cut it short
     (measured: a jump to 2:130 stopped 8,700px above it), and rgFillPart keeps
     the verse in place. It lands just under the reader's sticky title bar,
     measured, since its height changes with the screen. */
  window.iitwJumpToTadabburVerse = function (a) {
    openVerse(a).then(function () {
      var el = document.getElementById("ayah-" + a);
      if (!el) return;
      var scroller = el.closest(".modal");
      if (scroller) {
        var bar = scroller.querySelector(".modal-header");
        var below = (bar ? bar.getBoundingClientRect().height : 0) + 10;
        scroller.scrollTop += el.getBoundingClientRect().top - scroller.getBoundingClientRect().top - below;
      } else el.scrollIntoView({ block: "center" });
      el.classList.add("ayah-flash");
      setTimeout(function () { el.classList.remove("ayah-flash"); }, 2200);
    });
  };

  /* Switched language with boxes open: add the other language's parts. */
  document.addEventListener("iitw-lang", function () {
    var s = open(), L = lang();
    var full = Array.prototype.filter.call(boxes(), function (b) { return b.getAttribute("data-full") && !b.querySelector('.xp[data-xp="' + L + '"]'); });
    if (!s || !full.length) return;
    need(s).then(function () {
      if (open() !== s || lang() !== L) return;
      full.forEach(function (b) {
        var at = b.querySelector(".xp-all");
        if (at && !at.querySelector('.xp[data-xp="' + L + '"]')) at.insertAdjacentHTML("beforeend", xpHtml(s, +b.getAttribute("data-x")));
      });
    });
  });

  /* ---------- the ONE list of the verses explained word by word ---------- */

  /* By the tadabbur (every verse of a passage it explains as one) or by
     ar-Raghib's notes, each once and in order. Derived, never typed. */
  window.iitwExplainedVerses = function (s) {
    var seen = {}, rg = (typeof iitwRaghibVerses === "function") ? iitwRaghibVerses(s) : [];
    return listOf(TADABBUR_INDEX[s]).concat(rg)
      .filter(function (v) { if (seen[v]) return false; seen[v] = true; return true; })
      .sort(function (a, b) { return a - b; });
  };

  /* The coverage line under the surah's panel: what is under EVERY verse, then
     the verses also explained word by word, then where ar-Raghib's own words
     stand. It says "every verse" only when that is so. */
  window.iitwCoverageHtml = function (surah) {
    var s = surah.n, verses = window.iitwExplainedVerses(s), x = data(s) || {};
    var rg = (typeof iitwRaghibCoverage === "function") ? iitwRaghibCoverage(s) : null;
    var h = '<div class="tad-coverage">';
    h += '<p>' + (x.p
      ? both("Under every verse of this surah, 🧠 opens what that verse says in simple words, the story behind it, an example from an ordinary day, what it asks of you, and the verses that explain it.",
             "تحت كلّ آيةٍ من هذه السورة، يفتح زرّ 🧠 ماذا تقول الآية بكلامٍ بسيط، والقصّة وراءها، ومثالًا من يومك، وما تطلبه منك، ومعاني كلماتها، والآيات التي تشرحها.")
      : x.full
      ? both("Under every verse of this surah, 🧠 opens what it asks of you, with an example, and the verses that explain it.",
             "تحت كلّ آيةٍ من هذه السورة، يفتح زرّ 🧠 معاني كلماتها، وما تطلبه منك مع مثال، والآيات التي تشرحها.")
      : both("Under the verses of this surah, 🧠 opens the verses that explain each one and, where it is written, what it asks of you.",
             "تحت آيات هذه السورة، يفتح زرّ 🧠 معاني كلماتها، والآيات التي تشرحها، وما تطلبه منك حيث كُتب.")) + '</p>';
    if (verses.length) {
      var one = verses.length === 1;
      h += both("Explained word by word as well, " + (one ? "verse " : "verses "), "ومشروحةٌ كلمةً كلمةً أيضًا " + (one ? "الآية " : "الآيات ")) +
        iitwJumpListHtml(verses) + both(" — tap a number to go to it.", " — انقُر الرقم ينقلك إليه.");
    }
    if (rg && rg.full) {
      var none = rg.none || [];
      h += both(" Ar-Raghib’s own words, in Arabic, are in the part marked 📜 under every verse of this surah" +
          (none.length ? ", except " + (none.length > 1 ? "verses " : "verse ") + none.join(", ") + ", on which nothing of his survives" : "") + ".",
        " وكلامُ الراغب نفسه في الجزء المعلَّم بـ📜 تحت كلّ آيةٍ من هذه السورة" +
          (none.length ? "، إلا " + (none.length > 1 ? "الآيات " : "الآية ") + none.map(toArabicDigits).join("، ") + " فلم يصلنا من كلامه عليها شيء" : "") + ".");
    }
    h += '<p class="xp-src">' +
      both("What a verse says in simple words, the examples, and what it asks of you are written for this site from its meaning in al-Tafsir al-Muyassar, checked in Ibn Kathir where it is hard; they are not a ruling. The verses that explain it are the ones Ibn Kathir, ash-Shanqiti (Adwa’ al-Bayan), Tantawi (al-Wasit) or al-Baghawi quote on that verse, named under each.",
           "«ماذا تقول الآية» والأمثلة و«ماذا تطلب منك الآية» كُتبت لهذا الموقع من معناها في «التفسير الميسّر»، مع الرجوع إلى ابن كثير فيما يصعب، وليست فتوى. والآيات التي تشرحها هي التي استشهد بها عندها ابن كثير، أو الشنقيطي في «أضواء البيان»، أو طنطاوي في «الوسيط»، أو البغوي، واسمُ من استشهد بها تحت كلٍّ منها.") + '</p>';
    return h + '</div>';
  };
})();
