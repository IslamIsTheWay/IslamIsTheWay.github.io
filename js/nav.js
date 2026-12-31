/* ============================================================
   THE NAVIGATION, AND ONE SEARCH FOR THE WHOLE SITE
   ============================================================
   TWO PROBLEMS THIS FIXES.

   1. FOURTEEN LINKS IN A ROW. Every page carried the whole site in its
      header. A reader scanning fourteen names chooses none of them. The
      five that people actually arrive for stay in the row; the rest move
      behind "More", grouped the way the material is grouped. Nothing is
      removed — every link is still in the HTML, so search engines and
      readers without JavaScript see the site exactly as before.

   2. THE SEARCH WAS ONE PAGE. The site has a real search — people, stories,
      hadith, the Sunnah, adhkar, the surahs (js/sitesearch.js) — but you
      had to be ON search.html to use it. It is now a button in the header of
      every page (and the / key, and Ctrl-K): type, press Enter, and the
      query is handed to search.html, which already knows how to answer ?q=.
      Nothing heavy is loaded on any other page to make that work.
   ============================================================ */

(function () {
  "use strict";

  /* The five doors on the bar, IN THIS ORDER — the bar follows this list,
     not the order of the links in the page's HTML.
     The owner's choice, 13 December 2026: the Quran, the Quran in Your
     Life, the Golden Age first; then the Day of Judgement and the Hadith.
     The site's own visit counts (20 Nov – 13 Dec, 153 visits) agreed: the
     Quran in Your Life (12 visits to its main page + 57 to its sections)
     and the Golden Age (12) were the most-read pages after the verses, from
     behind "More" — the guide was not even in a group, it fell to the
     bottom of the panel — while Sunnah (0) and Stories (4) held places on
     the bar. Search is NOT a door: the 🔎 button beside the menu already
     opens it on every page. Everything else goes behind "More", in the
     order it is listed here, under the two headings. */
  var PRIMARY = ["quran.html", "life.html", "golden.html", "judgement.html", "hadith.html"];
  var GROUPS = [
    { en: "Read and learn", ar: "اقرأ وتعلّم",
      pages: ["miracles.html", "prophets.html", "stories.html", "sunnah.html", "companions.html", "courses.html"] },
    { en: "Check and find", ar: "تحقّق وابحث",
      pages: ["guidance.html", "topics.html", "verify.html", "search.html", "index.html"] }
  ];

  /* Put the five in PRIMARY's order, just before `before`. */
  function orderPrimary(nav, before) {
    PRIMARY.forEach(function (file) {
      var a = Array.prototype.filter.call(nav.children, function (x) {
        return x.tagName === "A" && !x.classList.contains("nav-login") && fileOf(x) === file;
      })[0];
      if (a) nav.insertBefore(a, before);
    });
  }

  function fileOf(a) {
    var h = (a.getAttribute("href") || "").split("#")[0].split("?")[0];
    return h.split("/").pop() || "index.html";
  }

  function buildMore(nav) {
    /* First the five, in order, gathered just before Login: once the rest
       have gone into the panel, they are the bar, and "More" goes after them. */
    orderPrimary(nav, nav.querySelector(".nav-login"));
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var rest = links.filter(function (a) {
      return !a.classList.contains("nav-login") && PRIMARY.indexOf(fileOf(a)) < 0;
    });
    if (rest.length < 3) return;

    var wrap = document.createElement("div");
    wrap.className = "nav-more";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-more-btn";
    btn.setAttribute("aria-expanded", "false");
    /* The word itself is left to i18n.js, which already carries "More". */
    btn.innerHTML = '<span class="en-only">More</span><span class="ar-only" dir="rtl">المزيد</span> <span aria-hidden="true">▾</span>';
    var panel = document.createElement("div");
    panel.className = "nav-more-panel";
    panel.hidden = true;

    GROUPS.forEach(function (g) {
      var mine = rest.filter(function (a) { return g.pages.indexOf(fileOf(a)) >= 0; });
      if (!mine.length) return;
      var h = document.createElement("div");
      h.className = "nav-more-head";
      h.innerHTML = '<span class="en-only">' + g.en + '</span><span class="ar-only" dir="rtl">' + g.ar + '</span>';
      panel.appendChild(h);
      mine.sort(function (a, b) { return g.pages.indexOf(fileOf(a)) - g.pages.indexOf(fileOf(b)); });
      mine.forEach(function (a) { panel.appendChild(a); });
    });
    /* anything the groups did not name still has to go somewhere */
    rest.forEach(function (a) { if (a.parentNode === nav) panel.appendChild(a); });

    wrap.appendChild(btn);
    wrap.appendChild(panel);
    var login = nav.querySelector(".nav-login");
    if (login) nav.insertBefore(wrap, login); else nav.appendChild(wrap);

    function close() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- one search, reachable from every page ---------- */

  function openSearch() {
    var box = document.getElementById("siteSearchOverlay");
    if (!box) return;
    box.hidden = false;
    document.body.classList.add("search-open");
    var i = document.getElementById("siteSearchInput");
    if (i) { i.value = ""; i.focus(); }
  }
  function closeSearch() {
    var box = document.getElementById("siteSearchOverlay");
    if (!box) return;
    box.hidden = true;
    document.body.classList.remove("search-open");
  }
  /* A QUESTION OR A NAME? A sentence or a question ("I feel anxious", "is
     interest haram", «كيف أصلي») is asked on the Guidance page, which reads
     the whole sentence and answers from the site; one or two words ("Yusuf",
     "zakat") go to the site search. One rule for the home box (js/home.js)
     and this one, so a question gets the same answer from any page. */
  var ASK_CUE = /[?؟]|\b(i|i'm|im|my|me|we|our|should|can|could|is it|allowed|haram|halal|ruling|feel|how|what|why|when|do i|does)\b|(^|\s)(أشعر|اشعر|حكم|يجوز|حرام|حلال|هل|كيف|ماذا|لماذا|متى|عندي|أنا|انا|أمي|امي|أبي|ابي|زوجي|زوجتي|ابني|بنتي|أريد|اريد|خايف|زعلان)(\s|$)/i;
  window.iitwAskTarget = function (q) {
    var words = String(q || "").trim().split(/\s+/).filter(Boolean);
    return (words.length >= 3 || ASK_CUE.test(q)) ? "guidance.html?q=" : "search.html?q=";
  };
  function go() {
    var i = document.getElementById("siteSearchInput");
    var q = i ? i.value.trim() : "";
    if (q.length < 2) return;
    location.href = (window.iitwPageHref || String)(window.iitwAskTarget(q) + encodeURIComponent(q));
  }

  function buildSearch(bar) {
    if (document.getElementById("siteSearchBtn")) return;
    var btn = document.createElement("button");
    btn.id = "siteSearchBtn";
    btn.type = "button";
    btn.className = "reading-btn nav-search-btn";
    btn.textContent = "🔎";
    btn.setAttribute("title", "Search the site");
    btn.setAttribute("aria-label", "Search the site");
    btn.addEventListener("click", openSearch);

    var tools = bar.querySelector(".reading-tools");
    if (tools) tools.insertBefore(btn, tools.firstChild);
    else {
      var burger = bar.querySelector(".nav-toggle");
      if (burger) bar.insertBefore(btn, burger); else bar.appendChild(btn);
    }

    var ov = document.createElement("div");
    ov.id = "siteSearchOverlay";
    ov.className = "site-search-overlay";
    ov.hidden = true;
    ov.innerHTML =
      '<div class="site-search-card" role="dialog" aria-modal="true" aria-label="Search the site">' +
      '<div class="site-search-row">' +
      '<input type="text" id="siteSearchInput" dir="auto" autocomplete="off" ' +
      'placeholder="Yusuf · zakat · patience · Khalid" />' +
      '<button type="button" id="siteSearchGo" class="qsearch-btn">' +
      '<span class="en-only">Search</span><span class="ar-only" dir="rtl">ابحث</span></button>' +
      '</div>' +
      '<p class="site-search-hint"><span class="en-only">People, stories, hadith, the Sunnah, adhkar and the surahs — or a question about your life. In Arabic or English.</span>' +
      '<span class="ar-only" dir="rtl">الأشخاص والقصص والأحاديث والسنن والأذكار والسور — أو سؤالٌ عن حياتك. بالعربية أو الإنجليزية.</span></p>' +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) closeSearch(); });
    document.getElementById("siteSearchGo").addEventListener("click", go);
    document.getElementById("siteSearchInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); go(); }
      if (e.key === "Escape") closeSearch();
    });
  }

  /* "/" and Ctrl-K, the two keys people already try — but never while they
     are typing into something else. */
  document.addEventListener("keydown", function (e) {
    var el = document.activeElement, tag = el ? el.tagName : "";
    var typing = tag === "INPUT" || tag === "TEXTAREA" || (el && el.isContentEditable);
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) {
      e.preventDefault();
      openSearch();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.querySelector("header .nav-wrap");
    var nav = document.querySelector("nav.main-nav");
    if (bar) buildSearch(bar);
    if (nav) buildMore(nav);
    if (window.applyI18n) window.applyI18n();
  });
})();

/* ============================================================
   VOICE SEARCH — a 🎤 in the search boxes (28 Dec 2026)
   ============================================================
   The owner: voice search is one of the two things that matter most. Say a
   word or a question; it is written into the box and searched at once, the
   way a phone's own voice search behaves. ONE phrase, then it stops — the
   long click-to-stop dictation is for writing a message or a situation
   (guidance.html, the feedback form), not for a search.

   It listens in the language of the page; on the Arabic page it uses the
   phone's own Arabic (ar-EG on an Egyptian phone), else ar-SA like the other
   microphones on the site. Where the browser has no speech recognition the
   🎤 is not drawn at all: no promise we cannot keep. Where it has one but
   refuses (a blocked microphone, an iPhone with Siri off) it says so in one
   line and points to the keyboard's own microphone, which always works.

   Which boxes: VOICE_BOXES below, each with what "search" means there.
   functest: search_by_voice (a fake recogniser stands in for the voice). */
(function () {
  "use strict";
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function pageIsAr() { return document.documentElement.classList.contains("lang-ar"); }
  function speechLang() {
    if (!pageIsAr()) return "en-US";
    var nl = String(navigator.language || "");
    return /^ar-/i.test(nl) ? nl : "ar-SA";
  }
  function say(el, en, ar) {
    el.textContent = "";
    if (!en) return;
    var a = document.createElement("span"); a.className = "en-only"; a.textContent = en;
    var b = document.createElement("span"); b.className = "ar-only"; b.dir = "rtl"; b.textContent = ar;
    el.appendChild(a); el.appendChild(b);
  }
  function clean(t) {
    t = String(t || "").trim().replace(/[.\u06D4\u061F?!]+$/, "");
    return (typeof iitwCleanDictation === "function") ? iitwCleanDictation(t) : t;
  }

  /* input: the box. done(q): what searching means in that box. opts.inset:
     draw the 🎤 inside the box (for a box with no button row). */
  function attach(input, done, opts) {
    if (!SR || !input || input.getAttribute("data-voice-on")) return null;
    input.setAttribute("data-voice-on", "1");
    opts = opts || {};
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "voice-btn" + (opts.inset ? " voice-inset" : "");
    btn.textContent = "🎤";
    btn.setAttribute("title", "Search by voice");
    btn.setAttribute("aria-label", "Search by voice");
    var status = document.createElement("div");
    status.className = "voice-status";
    status.setAttribute("aria-live", "polite");

    if (opts.inset) {
      input.parentNode.classList.add("voice-host");
      input.parentNode.appendChild(btn);
      input.parentNode.parentNode.insertBefore(status, input.parentNode.nextSibling);
    } else {
      var row = input.parentNode;
      var go = opts.before || input.nextSibling;
      row.insertBefore(btn, go);
      row.parentNode.insertBefore(status, row.nextSibling);
    }

    var rec = null, on = false;
    btn.addEventListener("click", function () {
      if (on && rec) { rec.abort(); return; }
      var heard = "";
      try { rec = new SR(); } catch (e) { rec = null; }
      if (!rec) {
        say(status, "Voice search does not work in this browser. Use your keyboard's 🎤.",
            "البحث بالصوت لا يعمل في هذا المتصفح. استعمل 🎤 لوحة المفاتيح.");
        return;
      }
      rec.lang = speechLang();
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      rec.onstart = function () {
        on = true;
        btn.classList.add("listening");
        say(status, "● Listening… say a word or a question", "● أستمع… قل كلمة أو سؤالًا");
      };
      rec.onresult = function (e) {
        var fin = "", mid = "";
        for (var i = 0; i < e.results.length; i++) {
          if (e.results[i].isFinal) fin += e.results[i][0].transcript;
          else mid += e.results[i][0].transcript;
        }
        heard = clean(fin);
        input.value = clean(fin || mid);
      };
      rec.onerror = function (e) {
        if (e.error === "aborted") return;
        if (e.error === "no-speech") {
          say(status, "I heard nothing. Tap 🎤 and speak.", "لم أسمع شيئًا. اضغط 🎤 وتكلّم.");
        } else if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          say(status, "The microphone is blocked here. Allow it, or use your keyboard's 🎤.",
              "الميكروفون ممنوع هنا. اسمح به، أو استعمل 🎤 لوحة المفاتيح.");
        } else {
          say(status, "Voice search stopped. Tap 🎤 to try again.", "توقّف البحث بالصوت. اضغط 🎤 وجرّب مرة أخرى.");
        }
        status.setAttribute("data-err", "1");
      };
      rec.onend = function () {
        on = false;
        btn.classList.remove("listening");
        if (heard) {
          input.value = heard;
          say(status, "", "");
          done(heard);
        } else if (!status.getAttribute("data-err")) {
          say(status, "", "");
        }
        status.removeAttribute("data-err");
      };
      try { rec.start(); } catch (e) {
        say(status, "Voice search stopped. Tap 🎤 to try again.", "توقّف البحث بالصوت. اضغط 🎤 وجرّب مرة أخرى.");
      }
    });
    if (window.applyI18n) window.applyI18n();
    return btn;
  }

  function submitForm(input) {
    var f = input.form;
    if (!f) return;
    if (f.requestSubmit) f.requestSubmit();
    else if (f.dispatchEvent(new Event("submit", { cancelable: true }))) f.submit();
  }

  /* The search boxes, and what searching means in each. */
  var VOICE_BOXES = [
    ["askInput", function (q, i) { submitForm(i); }],
    ["siteSearchInput", function () { var g = document.getElementById("siteSearchGo"); if (g) g.click(); },
      { before: "siteSearchGo" }],
    ["searchInput", function () { var b = document.getElementById("searchBtn"); if (b) b.click(); },
      { before: "searchBtn" }],
    ["hadithSearch", function (q, i) { i.dispatchEvent(new Event("input", { bubbles: true })); }, { inset: true }],
    ["qWordSearch", function () { if (typeof iitwQuranWordSearch === "function") iitwQuranWordSearch(); }]
  ];

  function wire() {
    VOICE_BOXES.forEach(function (v) {
      var input = document.getElementById(v[0]);
      if (!input) return;
      var o = v[2] || {};
      var opts = { inset: !!o.inset, before: o.before ? document.getElementById(o.before) : null };
      attach(input, function (q) { v[1](q, input); }, opts);
    });
  }
  window.iitwVoiceAttach = attach;
  /* After the header's own builder (it makes siteSearchInput on the same event). */
  document.addEventListener("DOMContentLoaded", function () { setTimeout(wire, 0); });
})();

/* ============================================================
   REFERENCE PREVIEW — tap a reference, read it where you are (28 Dec 2026)
   ============================================================
   From the owner's improvement programme: you tap a reference such as
   (al-Baqarah 2:255) or a hadith number, and the text appears where you
   are, WITH ITS SOURCE — the surah and verse, or the book and the hadith's
   number. His words: the preview must show the source.

   WHICH LINES. Only the site's own reference lines (SEL: the classes the
   pages print their sources in). A line becomes tappable only when it
   holds something the preview can show: a verse ("2:255", "94:5-6", in
   either kind of digits, checked against the surah's length) or a numbered
   hadith in al-Bukhari, Muslim, Abu Dawud, at-Tirmidhi, an-Nasa'i or Ibn
   Majah. "Sahih Muslim, Book of Prayer" with no number, Musnad Ahmad (not
   in the edition the site reads), or a line inside a link or a button
   stays exactly as it was.

   WHERE THE TEXT COMES FROM. Nothing here is typed by hand.
   - A verse: this site's Madinah Mushaf text (js/quran-text/<s>.js, the
     King Fahd Complex's Hafs text, in its own font). Under it, on the
     English page, Saheeh International; on the Arabic page al-Tafsir
     al-Muyassar (js/muyassar/<s>.js), each with its source line. Works
     with no connection.
   - A hadith: the book's own text from the open hadith-api edition the
     Hadith and Verify pages already read, by the number the reference
     prints. Al-Bukhari's and the Sunan's numbers are the edition's own.
     Sahih Muslim's printed number is looked up in js/hadith-numbers.js
     (tools/build-hadith-numbers.py), and EVERY narration under it is
     shown — the first open, the rest folded — because the narration a
     page quotes is not always the first (Muslim 2564's first narration is
     "do not envy one another"; "Allah does not look at your forms" comes
     later under the same number). A number the edition lacks shows no
     text at all rather than a neighbour's.

   One language at a time: the preview is written in the page's language
   and closes when the language is switched.
   ============================================================ */
(function () {
  "use strict";

  var SEL = ".refs, .tad-ref, .lq-ref, .rv-ev-ref, .hadith-meta, .gold-ref, .tf-ref, " +
            ".pl-ref, .mis-ref, .mis-say-ref, .ap-ref, .rg-qref, .life-sources li, .tp-src, .tp-refs li";
  var API = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";
  var STAMP = "";
  try {
    var me = (document.currentScript && document.currentScript.src) || "";
    var qi = me.indexOf("?");
    if (qi >= 0) STAMP = me.slice(qi);
    // a verse or surah page names this file by content; the data files need the site's stamp
    if (window.IITW_STAMP) STAMP = "?v=" + window.IITW_STAMP;
  } catch (e) {}

  /* Verses in each surah, to tell "2:255" from a time or a ratio. */
  var VC = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,
    227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,
    24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,
    21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];

  var BOOKS = {
    bukhari:  { en: "Sahih al-Bukhari", ar: "صحيح البخاري" },
    muslim:   { en: "Sahih Muslim",     ar: "صحيح مسلم" },
    abudawud: { en: "Sunan Abu Dawud",  ar: "سنن أبي داود" },
    tirmidhi: { en: "Jami' at-Tirmidhi", ar: "جامع الترمذي" },
    nasai:    { en: "Sunan an-Nasa'i",  ar: "سنن النسائي" },
    ibnmajah: { en: "Sunan Ibn Majah",  ar: "سنن ابن ماجه" }
  };

  /* A book named in full ("Sahih Muslim, Book of Prayer, Hadith 2699") may
     have its chapter between the name and the number. A bare name ("Muslim
     2564", "رواه مسلم ٢٥٦٤") counts only with the number right after it:
     "Muslim" alone is a word, not a reference. Longer names come first, so
     "Sahih Muslim" is read whole and never as "Muslim". */
  var BOOK_RE = new RegExp("(" + [
    "Sahih\\s+al-Bukhari", "Sahih\\s+Muslim", "Sunan\\s+Ab[ui]\\s+Dawud", "Jami['\u2019]?\\s+at-Tirmidhi",
    "Sunan\\s+an-Nasa['\u2019]?i", "Sunan\\s+Ibn\\s+Majah", "Musnad\\s+Ahmad",
    "صحيح\\s+البخاري", "صحيح\\s+مسلم", "سنن\\s+أبي\\s+داود", "جامع\\s+الترمذي", "سنن\\s+النسائي",
    "سنن\\s+ابن\\s+ماجه", "مسند\\s+أحمد",
    "al-Bukhari", "Bukhari", "Muslim", "Ab[ui]\\s+Dawud", "at-Tirmidhi", "Tirmidhi", "an-Nasa['\u2019]?i",
    "Nasa['\u2019]?i", "Ibn\\s+Majah", "Ahmad",
    "البخاري", "مسلم", "أبو\\s+داود", "أبي\\s+داود", "الترمذي", "النسائي", "ابن\\s+ماجه", "أحمد"
  ].join("|") + ")", "g");
  var NUMS = "(\\d{1,5}(?:\\s*(?:[,،]\\s*(?:and|و)?|and|&|و)\\s*\\d{1,5})*)";      /* «٥٦٧٨، و٥٦٨٤» */
  var FULL_NUM = new RegExp("^\\s*[,،]?\\s*(?:(?:Book|Kitab|كتاب)[^,،\\d]*[,،]\\s*)?" +
                            "(?:(?:Hadith|hadith|No\\.?|no\\.|#|حديث|رقم)\\s*)?\\(?\\s*" + NUMS);
  var BARE_NUM = new RegExp("^\\s*[,،]?\\s*\\(?\\s*" + NUMS);

  function bookId(name) {
    if (/Bukhari|البخاري/.test(name)) return "bukhari";
    if (/Muslim|مسلم/.test(name)) return "muslim";
    if (/Dawud|داود/.test(name)) return "abudawud";
    if (/Tirmidhi|الترمذي/.test(name)) return "tirmidhi";
    if (/Nasa|النسائي/.test(name)) return "nasai";
    if (/Majah|ماجه/.test(name)) return "ibnmajah";
    return "";                     /* Musnad Ahmad: not in the edition the site reads */
  }

  function norm(t) {
    return String(t || "")
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x6F0); })
      .replace(/[\u200e\u200f\u061c\u064B-\u0652\u0640]/g, "")      /* marks: «الترمذيّ» is «الترمذي» */
      .replace(/(\d)\s*[\u2013\u2012]\s*(\d)/g, "$1-$2");
  }

  /* «سورة القلم، الآية ٤», «سورة الصافّات ١٠٢–١٠٦», «مع الآيات ٥ و٧ و٩» (of the
     surah the line begins with), «الآية ٣٢ من سورة الأنبياء»: how an Arabic page
     says it. Until 30 December 2026 the English half ("68:4") stood in the same
     line and was the one that was read; now a page holds one language. The
     names are the site's own (js/surah-names.js, or data.js). */
  var BY_NAME = new RegExp("(?:سورة\\s+([^\\d،,:؛()\\n]{1,24}?)\\s*[،,]?\\s*(?:الآي(?:ة|تان|تين|ات)\\s+)?|الآي(?:ة|تان|تين|ات)\\s+)" +
    "(\\d{1,3}(?:\\s*(?:-|إلى|و)\\s*\\d{1,3})*)(?![\\d:])(?!\\s*آي)" +
    "(?:\\s+من\\s+سورة\\s+([^\\d،,:؛()\\s]+(?:\\s+[^\\d،,:؛()\\s]+)?))?", "g");
  var surahNo = null;
  function foldName(w) {
    return w.replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
  }
  function surahOf(name) {
    if (!surahNo) {
      var L = window.IITW_SURAH_LIST ||
              (typeof SURAHS !== "undefined" ? SURAHS.map(function (s) { return [s.name, s.arabic]; }) : null);
      if (!L) return 0;
      surahNo = {};
      L.forEach(function (x, i) { surahNo[foldName(x[1])] = i + 1; });
    }
    return surahNo[foldName(name)] || 0;
  }
  function namesMissing(t) {
    BY_NAME.lastIndex = 0;
    return !surahNo && !window.IITW_SURAH_LIST && typeof SURAHS === "undefined" && BY_NAME.test(norm(t));
  }

  /* Every reference in a line, in the order it names them, each once —
     the English and the Arabic of one line name the same things. */
  function parse(text) {
    var t = norm(text), out = [], seen = {}, m;
    var q = /(^|[^\d:.\/])(\d{1,3}):(\d{1,3})(?:\s*-\s*(\d{1,3}))?(?![\d:])/g;
    function verse(s, a, b, at) {
      if (s < 1 || s > 114 || a < 1 || b < a || b > VC[s - 1]) return;
      var kq = "q:" + s + ":" + a + "-" + b;
      if (seen[kq]) return;
      seen[kq] = 1;
      out.push({ k: "q", s: s, a: a, b: b, key: kq, at: at });
    }
    while ((m = q.exec(t))) verse(+m[2], +m[3], m[4] ? +m[4] : +m[3], m.index);
    var first = 0;                      /* the surah the line is about */
    BY_NAME.lastIndex = 0;
    while ((m = BY_NAME.exec(t))) {
      var su = m[1] ? surahOf(m[1]) : m[3] ? surahOf(m[3]) : first;
      if (m[3] && !su) {                /* «آل عمران» is two words, «لقمان والآية» is one */
        var one = m[3].split(/\s/)[0];
        su = surahOf(one);
        BY_NAME.lastIndex -= m[3].length - one.length;
      }
      if (!first) first = su;
      var parts = m[2].split(/\s*و\s*/).map(function (x) { return x.split(/\s*(?:-|إلى)\s*/).map(Number); });
      if (parts.length === 2 && parts[0].length === 1 && parts[1].length === 1 && parts[1][0] === parts[0][0] + 1)
        parts = [[parts[0][0], parts[1][0]]];                         /* «الآيتان ٥ و٦» */
      parts.forEach(function (x) { verse(su, x[0], x[x.length - 1], m.index); });
    }
    var hits = [];
    BOOK_RE.lastIndex = 0;
    while ((m = BOOK_RE.exec(t))) hits.push({ name: m[1], at: m.index, end: m.index + m[0].length });
    hits.forEach(function (h, i) {
      var id = bookId(h.name);
      if (!id) return;
      var seg = t.slice(h.end, i + 1 < hits.length ? hits[i + 1].at : t.length)
                 .replace(/\([^)\d]*\)/g, " ").split(/[\u2014;\u061b\u00b7|\n]/)[0];
      var full = /^(Sahih|Sunan|Jami|Musnad|صحيح|سنن|جامع|مسند)/.test(h.name);
      var nm = seg.match(full ? FULL_NUM : BARE_NUM);
      if (!nm) return;
      nm[1].split(/\s*(?:,|،|and|&|و)\s*/).forEach(function (x) {
        var n = parseInt(x, 10);
        var kh = id + ":" + n;
        if (!n || seen[kh]) return;
        seen[kh] = 1;
        out.push({ k: "h", book: id, n: n, key: kh, at: h.at });
      });
    });
    return out.sort(function (x, y) { return x.at - y.at; });
  }
  window.iitwRefParse = parse;      /* for tools/functest.py */

  /* ---------- marking the lines that can open ---------- */
  function usable(el) {
    var p = el.parentElement;
    return !(p && p.closest("a, button, summary, label, [onclick], .ref-peek"));
  }
  var queued = false;
  function scan() {
    queued = false;
    var list = document.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.hasAttribute("data-rp")) continue;
      if (namesMissing(el.textContent)) { needNames().then(queue, function () {}); continue; }
      var ok = !el.querySelector(SEL) && usable(el) && parse(el.textContent).length > 0;
      el.setAttribute("data-rp", ok ? "1" : "0");
      if (ok) {
        el.classList.add("rp-on");
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "button");
      }
    }
  }
  function queue() { if (!queued) { queued = true; setTimeout(function () { scan(); saveScan(); }, 120); } }
  try { new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  document.addEventListener("DOMContentLoaded", queue);
  queue();

  /* ---------- the texts ---------- */
  function isAr() { return document.documentElement.classList.contains("lang-ar"); }
  function arDigits(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function num(n, ar) { return ar ? arDigits(n) : String(n); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var loading = {};
  function load(src, ready) {
    if (ready()) return Promise.resolve(ready());
    if (loading[src]) return loading[src];
    loading[src] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src + STAMP;
      s.async = true;
      s.onload = function () { if (ready()) resolve(ready()); else reject(new Error(src)); };
      s.onerror = function () { delete loading[src]; reject(new Error(src)); };
      (document.head || document.documentElement).appendChild(s);
    });
    return loading[src];
  }
  function needNames() { return load("js/surah-names.js", function () { return window.IITW_SURAH_LIST; }); }
  function needQuran(s) {
    if (typeof window.iitwQuranNeed === "function") return window.iitwQuranNeed(s);
    if (!window.QURAN_TEXT) window.QURAN_TEXT = {};
    return load("js/quran-text/" + s + ".js", function () { return window.QURAN_TEXT[String(s)]; });
  }
  function needMuy(s) {
    if (typeof window.iitwMuyassarNeed === "function") return window.iitwMuyassarNeed(s);
    return load("js/muyassar/" + s + ".js", function () { return window.MUYASSAR && window.MUYASSAR[String(s)]; });
  }
  function needMuslim() { return load("js/hadith-numbers.js", function () { return window.IITW_MUSLIM_NUM; }); }

  var hCache = {};
  function getHadith(edition, n) {
    var k = edition + "/" + n;
    if (!hCache[k]) {
      hCache[k] = fetch(API + "/" + k + ".min.json").then(function (r) {
        if (!r.ok) throw new Error(k);
        return r.json();
      }).then(function (d) {
        var h = d && d.hadiths && d.hadiths[0];
        if (!h) throw new Error(k);
        return String(h.text || "").trim();   /* "" = the edition has the number but no text (at-Tirmidhi 1767) */
      }).catch(function (err) {
        /* No connection: the same hadith from the whole book, when the book
           is saved on this device (the «Without internet» panel saves the
           six; a book read on the Hadith page is kept too — sw.js). */
        return fromBook(edition, n).then(function (t) {
          if (t === null) throw err;
          return t;
        });
      });
      hCache[k].catch(function () { delete hCache[k]; });
    }
    return hCache[k];
  }
  var books = {};
  function fromBook(edition, n) {
    if (!("caches" in window)) return Promise.resolve(null);
    if (!books[edition]) {
      books[edition] = caches.match(API + "/" + edition + ".min.json").then(function (r) {
        if (!r) return null;
        return r.json().then(function (d) {
          var map = {};
          ((d && d.hadiths) || []).forEach(function (h) { map[h.hadithnumber] = String(h.text || "").trim(); });
          return map;
        });
      }).catch(function () { return null; });
      books[edition].then(function (m) { if (!m) delete books[edition]; });
    }
    return books[edition].then(function (map) {
      return map && Object.prototype.hasOwnProperty.call(map, n) ? map[n] : null;
    });
  }

  function quranHtml(r, ar) {
    return Promise.all([needNames(), needQuran(r.s),
                        ar ? needMuy(r.s).catch(function () { return null; }) : null])
      .then(function (res) {
        var name = res[0][r.s - 1][ar ? 1 : 0], q = res[1], muy = res[2];
        var last = Math.min(r.b, r.a + 9);     /* ten verses here at most; the reader has them all */
        var where = r.a === r.b
          ? (ar ? "الآية " + num(r.a, ar) : "verse " + r.a)
          : (ar ? "الآيات " + num(r.a, ar) + "–" + num(r.b, ar) : "verses " + r.a + "–" + r.b);
        var h = '<div class="rp-src">📖 ' + esc((ar ? "سورة " : "Surah ") + name + " · " + where) + '</div>';
        for (var a = r.a; a <= last; a++) {
          h += '<p class="rp-ayah" dir="rtl" lang="ar"><span class="q-hafs">﴿' + esc(q.a[a - 1]) +
               '﴾</span> <span class="rp-n">(' + arDigits(a) + ')</span></p>';
          if (!ar) {
            if (q.e && q.e[a - 1]) h += '<p class="rp-mean">' + esc(q.e[a - 1]) + '</p>';
            continue;
          }
          /* The Muyassar explains some verses together and repeats that
             meaning on each of them (js/quran.js, iitwMuyGroup): it is
             shown once, after the group's last verse here, and says which
             verses it explains. */
          if (!muy || !muy[a - 1]) continue;
          var gi = a, gj = a, mt = muy[a - 1];
          while (gi > 1 && muy[gi - 2] === mt) gi--;
          while (gj < muy.length && muy[gj] === mt) gj++;
          if (a !== gj && a !== last) continue;
          h += '<p class="rp-mean">' + (gi < gj ? '<span class="rp-tag">معنى الآيات ' + arDigits(gi) + '–' +
               arDigits(gj) + ' معًا:</span> ' : '') + esc(mt) + '</p>';
        }
        if (last < r.b) {
          h += '<p class="rp-note">' + (ar ? "وبقيّة الآيات (" + num(r.b - last, ar) + ") في المصحف."
                                           : "The other " + (r.b - last) + " verses are in the reader.") + '</p>';
        }
        h += '<div class="rp-foot">' +
             (ar ? (muy ? "المعنى من «التفسير الميسّر»، الصادر عن مجمع الملك فهد لطباعة المصحف الشريف." : "")
                 : "Translation of the meaning: Saheeh International.") +
             ' <a href="quran.html#surah-' + r.s + '-' + r.a + '">' +
             (ar ? "افتحها في المصحف ←" : "Open in the Quran reader →") + '</a>' +
             ' <a href="verse/' + r.s + '-' + r.a + '.html">' + (ar ? "شرحها ←" : "Its explanation →") + '</a>' +
             (r.a === r.b ? " " + saveBtnHtml(r.s, r.a, true) : "") +
             '</div>';
        return h;
      });
  }

  function hadithHtml(r, ar) {
    var b = BOOKS[r.book];
    var src = '<div class="rp-src">📚 ' + esc(ar ? b.ar + " · حديث " + num(r.n, ar) : b.en + " · hadith " + r.n) + '</div>';
    var runs = r.book === "muslim"
      ? needMuslim().then(function (map) { return map[String(r.n)] || []; })
      : Promise.resolve([r.n, 1]);
    return runs.then(function (rr) {
      var nums = [];
      for (var i = 0; i + 1 < rr.length; i += 2) for (var j = 0; j < rr[i + 1]; j++) nums.push(rr[i] + j);
      var missing = src + '<p class="rp-note">' + (ar
          ? "هذا الرقم ليس في النسخة الرقمية التي نقرأ منها، فلا نعرض نصًّا قد لا يكون هو."
          : "This number is not in the digital edition we read from, so no text is shown rather than one that may not be it.") + '</p>';
      if (!nums.length) return missing;
      var total = nums.length;
      var edition = (ar ? "ara-" : "eng-") + r.book;
      return Promise.all(nums.slice(0, 6).map(function (x) { return getHadith(edition, x); })).then(function (texts) {
        if (!texts[0]) return missing;
        var attr = ar ? ' dir="rtl" lang="ar"' : "";
        var h = src + '<p class="rp-hadith"' + attr + '>' + esc(texts[0]) + '</p>';
        if (total > 1) {
          h += '<details class="rp-others"><summary>' +
               (ar ? "رواياتٌ أخرى تحت الرقم نفسه: " + num(total - 1, ar)
                   : (total - 1) + " more narration" + (total > 2 ? "s" : "") + " under the same number") +
               '</summary>' + texts.slice(1).map(function (t) {
                 return '<p class="rp-hadith"' + attr + '>' + esc(t) + '</p>';
               }).join("") +
               (total > texts.length ? '<p class="rp-note">' + (ar ? "وفي الكتاب غيرها." : "The book has more.") + '</p>' : "") +
               '</details>';
        }
        return h;
      });
    });
  }

  function failHtml(r, ar) {
    var head = r.k === "q" ? "" : '<div class="rp-src">📚 ' +
      esc(ar ? BOOKS[r.book].ar + " · حديث " + num(r.n, ar) : BOOKS[r.book].en + " · hadith " + r.n) + '</div>';
    return head + '<p class="rp-note">' + (ar
      ? "تعذّر تحميل النصّ الآن — نصوص الأحاديث تحتاج إلى اتصالٍ بالإنترنت، إلا إذا حفظتَ كتب الحديث على جهازك: " +
        '<a href="#offline" class="off-open-link">الموقع بلا إنترنت</a>.'
      : "The text could not be loaded just now — hadith texts need an internet connection, unless the hadith books are saved on this device: " +
        '<a href="#offline" class="off-open-link">the site without internet</a>.') + '</p>';
  }

  /* ---------- the card ---------- */
  var pop = null, opener = null;

  function place() {
    if (!pop || !opener) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    if (vw < 700) { pop.classList.add("rp-sheet"); pop.style.left = ""; pop.style.top = ""; return; }
    pop.classList.remove("rp-sheet");
    var r = opener.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var left = isAr() ? r.right - w : r.left;
    left = Math.max(8, Math.min(left, vw - w - 8));
    var top = (vh - r.bottom >= h + 16 || r.top < h + 16) ? r.bottom + 8 : r.top - h - 8;
    top = Math.max(8, Math.min(top, vh - h - 8));
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  function close() {
    if (!pop) return;
    var back = opener;
    pop.remove();
    pop = null;
    opener = null;
    if (back && back.isConnected) { try { back.focus({ preventScroll: true }); } catch (e) {} }
  }

  function open(el) {
    close();
    var refs = parse(el.textContent).slice(0, 8);
    if (!refs.length) return;
    var ar = isAr();
    opener = el;
    pop = document.createElement("div");
    pop.className = "ref-peek";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", ar ? "النصّ من مصدره" : "The text, from its source");
    if (ar) pop.setAttribute("dir", "rtl");
    pop.innerHTML = '<button type="button" class="rp-x" aria-label="' + (ar ? "إغلاق" : "Close") + '">✕</button>' +
      refs.map(function (r, i) {
        return '<div class="rp-item" data-i="' + i + '"><p class="rp-note">' +
               (ar ? "جارٍ التحميل…" : "Loading…") + '</p></div>';
      }).join("") +
      (refs.some(function (r) { return r.k === "h"; })
        ? '<p class="rp-foot rp-end">' + (ar
            ? "نصوص الأحاديث من النسخة الرقمية المفتوحة نفسها التي تقرأ منها صفحتا الأحاديث والتحقّق، بأرقامها في الكتب المطبوعة."
            : "Hadith texts are from the same open digital edition the Hadith and Verify pages read, by the numbers of the printed books.") + '</p>'
        : "");
    document.body.appendChild(pop);
    place();
    pop.querySelector(".rp-x").addEventListener("click", close);
    var mine = pop;
    refs.forEach(function (r, i) {
      var box = mine.querySelector('.rp-item[data-i="' + i + '"]');
      var job;
      try { job = r.k === "q" ? quranHtml(r, ar) : hadithHtml(r, ar); }
      catch (e) { job = Promise.reject(e); }
      job.then(null, function () { return failHtml(r, ar); }).then(function (html) {
        if (pop !== mine) return;
        box.innerHTML = html;
        box.querySelectorAll(".save-verse").forEach(paintBtn);
        place();
      });
    });
    try { pop.querySelector(".rp-x").focus({ preventScroll: true }); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (pop && pop.contains(t)) return;
    var el = t.closest(".rp-on");
    if (el && !t.closest("a, button, summary, input, textarea, select")) {
      var sel = window.getSelection ? window.getSelection() : null;
      if (sel && String(sel).length > 2 && el.contains(sel.anchorNode)) return;   /* selecting, not tapping */
      if (pop && opener === el) { close(); return; }
      open(el);
      return;
    }
    if (pop) close();
  });
  document.addEventListener("keydown", function (e) {
    if (pop && e.key === "Escape") { close(); return; }
    var el = e.target;
    if ((e.key === "Enter" || e.key === " ") && el && el.classList && el.classList.contains("rp-on")) {
      e.preventDefault();
      open(el);
    }
  });
  document.addEventListener("iitw-lang", close);
  window.addEventListener("resize", function () { if (pop) place(); });
  window.addEventListener("scroll", function () { if (pop) place(); }, { passive: true });
  window.iitwRefOpen = open;

  /* ============================================================
     «محفوظاتي» — MY SAVED VERSES (28 Dec 2026)
     ============================================================
     From the owner's improvement programme: save any verse and come back
     to it from any page; share one verse, or the whole list.

     - ☆ beside every verse in the Quran reader, beside every "share as
       image" button (the verse pages, the home page's verses, the
       reader's explanations) and in the reference card above. ★ = saved.
     - "★ My saved verses" in the header's More menu, on every page,
       opens the list: each verse in the Mushaf text with its surah and
       verse, to open in the reader, share, or remove.
     - Sharing the list makes a link (…/#saved=2-255,94-5). Whoever opens
       it sees those verses and can add them to their own list. The link
       carries verse numbers and nothing else.
     Kept on this device only (localStorage "iitw-saved"), newest first.
     It shares this block's loaders, so a saved verse is always cut from
     the Mushaf text, never stored as words.
     ============================================================ */
  var SKEY = "iitw-saved";
  function validKey(k) {
    var m = /^(\d{1,3})-(\d{1,3})$/.exec(String(k));
    return !!m && +m[1] >= 1 && +m[1] <= 114 && +m[2] >= 1 && +m[2] <= VC[+m[1] - 1];
  }
  function savedList() {
    try {
      var v = JSON.parse(localStorage.getItem(SKEY) || "[]");
      return Array.isArray(v) ? v.filter(validKey) : [];
    } catch (e) { return []; }
  }
  function savedWrite(list) {
    try { localStorage.setItem(SKEY, JSON.stringify(list.slice(0, 500))); } catch (e) {}
    paintAll();
  }
  function isSaved(k) { return savedList().indexOf(k) >= 0; }
  function toggleSaved(k) {
    var list = savedList(), i = list.indexOf(k);
    if (i >= 0) list.splice(i, 1); else list.unshift(k);
    savedWrite(list);
    return i < 0;
  }
  function saveBtnHtml(s, a, word) {
    return '<button type="button" class="save-verse' + (word ? " sv-word" : "") + '" data-key="' + s + "-" + a + '">☆</button>';
  }
  window.iitwSaveBtnHtml = saveBtnHtml;
  window.iitwSaved = { list: savedList, has: isSaved, toggle: toggleSaved };

  function paintBtn(b) {
    var on = isSaved(b.getAttribute("data-key")), ar = isAr();
    var label = on ? (ar ? "محفوظةٌ في «محفوظاتي» — المس لإزالتها" : "Saved in My saved verses — tap to remove")
                   : (ar ? "احفظ الآية في «محفوظاتي»" : "Save this verse to My saved verses");
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.setAttribute("title", label);
    b.setAttribute("aria-label", label);
    b.textContent = (on ? "★" : "☆") + (b.classList.contains("sv-word")
      ? " " + (on ? (ar ? "محفوظة" : "Saved") : (ar ? "احفظ" : "Save")) : "");
  }
  function menuLabel() {
    var a = document.getElementById("svMenu");
    if (!a) return;
    var n = savedList().length, ar = isAr();
    a.textContent = "★ " + (ar ? "محفوظاتي" : "My saved verses") + (n ? " (" + num(n, ar) + ")" : "");
  }
  function paintAll() {
    document.querySelectorAll(".save-verse").forEach(paintBtn);
    menuLabel();
  }

  /* New verses on the page (the reader, the home page's verses): a ☆
     beside each "share as image" button, and every ☆ painted. Run by the
     same watcher that marks the reference lines. */
  function saveScan() {
    document.querySelectorAll(".share-verse[data-surah][data-ayah]").forEach(function (sh) {
      var nx = sh.nextElementSibling;
      if (nx && nx.classList.contains("save-verse")) return;
      var s = +sh.getAttribute("data-surah"), a = +sh.getAttribute("data-ayah");
      if (validKey(s + "-" + a)) sh.insertAdjacentHTML("afterend", saveBtnHtml(s, a, true));
    });
    document.querySelectorAll(".save-verse:not([data-painted])").forEach(function (b) {
      b.setAttribute("data-painted", "1");
      paintBtn(b);
    });
  }

  function toast(html) {
    var t = document.getElementById("svToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "svToast";
      t.className = "sv-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.innerHTML = html;
    t.hidden = false;
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.hidden = true; }, 4500);
  }
  window.iitwToast = toast;

  /* the ☆ itself: first, before anything else hears the tap (the word
     lens listens on the verse line it sits in) */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest(".save-verse");
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    var k = b.getAttribute("data-key");
    if (!validKey(k)) return;
    var ar = isAr(), now = toggleSaved(k);
    toast(now
      ? "★ " + (ar ? "حُفظت في «محفوظاتي»" : "Saved to My saved verses") +
        ' <button type="button" class="sv-open-btn">' + (ar ? "افتحها" : "Open") + "</button>"
      : (ar ? "أُزيلت من «محفوظاتي»" : "Removed from My saved verses"));
  }, true);

  /* ---------- the list ---------- */
  var panel = null;
  function closeSaved() {
    if (!panel) return;
    panel.remove();
    panel = null;
    document.body.classList.remove("sv-locked");
  }
  function shareText(text, link) {
    var ar = isAr();
    if (navigator.share) {
      navigator.share({ text: text + "\n" + link }).catch(function () {});
      return;
    }
    var done = function () { toast(ar ? "نُسخ النصّ والرابط — الصقه حيث تشاء." : "Copied the text and the link — paste it anywhere."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text + "\n" + link).then(done, function () { window.prompt("", text + "\n" + link); });
    } else {
      window.prompt("", text + "\n" + link);
    }
  }
  function siteUrl(path) {
    var base = location.origin + location.pathname.replace(/\/(life|miracles|verse|surah|answers|prophets|companions|stories|hadith|golden|judgement|angels|sunnah|adhkar)\/[^\/]*$/, "/").replace(/[^\/]*$/, "");
    return base + path;
  }

  function openSaved(shared) {
    closeSaved();
    var ar = isAr();
    var keys = shared || savedList();
    panel = document.createElement("div");
    panel.className = "sv-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", ar ? "محفوظاتي" : "My saved verses");
    if (ar) panel.setAttribute("dir", "rtl");
    var title = shared ? (ar ? "آياتٌ أُرسلت إليك" : "Verses someone sent you")
                       : (ar ? "★ محفوظاتي" : "★ My saved verses");
    var sub = shared
      ? (ar ? "أرسلها إليك أحدٌ من «عِش بالقرآن». يمكنك أن تضيفها إلى محفوظاتك."
            : "Someone sent you these from Live by the Quran. You can add them to your own list.")
      : (ar ? "الآيات التي حفظتها، الأحدث أوّلًا. محفوظةٌ في هذا الجهاز وحده."
            : "The verses you saved, newest first. Kept on this device only.");
    panel.innerHTML = '<div class="sv-card"><button type="button" class="rp-x sv-x" aria-label="' +
      (ar ? "إغلاق" : "Close") + '">✕</button><h2 class="sv-title">' + title + '</h2><p class="sv-sub">' + sub +
      '</p><div class="sv-list"></div><div class="sv-actions"></div></div>';
    document.body.appendChild(panel);
    document.body.classList.add("sv-locked");
    var mine = panel, listEl = panel.querySelector(".sv-list"), actions = panel.querySelector(".sv-actions");
    panel.addEventListener("click", function (e) { if (e.target === mine) closeSaved(); });
    panel.querySelector(".sv-x").addEventListener("click", closeSaved);
    try { panel.querySelector(".sv-x").focus({ preventScroll: true }); } catch (e) {}

    if (!keys.length) {
      listEl.innerHTML = '<p class="rp-note">' + (ar
        ? "لم تحفظ آيةً بعد. المس ☆ بجانب أيّ آيةٍ في المصحف أو في صفحات الآيات، فتجدها هنا من أيّ صفحة."
        : "You have not saved a verse yet. Tap ☆ beside any verse in the Quran reader or on a verse page, and you will find it here, from any page.") + "</p>";
      return;
    }
    listEl.innerHTML = '<p class="rp-note">' + (ar ? "جارٍ التحميل…" : "Loading…") + "</p>";
    var surahs = [];
    keys.forEach(function (k) { var s = +k.split("-")[0]; if (surahs.indexOf(s) < 0) surahs.push(s); });
    Promise.all([needNames()].concat(surahs.map(function (s) { return needQuran(s); }))).then(function (res) {
      if (panel !== mine) return;
      var names = res[0];
      listEl.innerHTML = keys.map(function (k) {
        var s = +k.split("-")[0], a = +k.split("-")[1];
        var q = window.QURAN_TEXT[String(s)];
        return '<div class="sv-item" data-key="' + k + '"><div class="rp-src">📖 ' +
          esc((ar ? "سورة " : "Surah ") + names[s - 1][ar ? 1 : 0] + " · " + (ar ? "الآية " + num(a, ar) : "verse " + a)) +
          '</div><p class="rp-ayah" dir="rtl" lang="ar"><span class="q-hafs">﴿' + esc(q.a[a - 1]) + '﴾</span></p>' +
          (ar ? "" : '<p class="rp-mean">' + esc(q.e[a - 1]) + "</p>") +
          '<div class="sv-item-actions"><a href="quran.html#surah-' + s + "-" + a + '">' +
          (ar ? "افتحها في المصحف" : "Open in the reader") + '</a><button type="button" class="sv-share1">' +
          (ar ? "شارك" : "Share") + "</button>" +
          (shared ? "" : '<button type="button" class="sv-del">' + (ar ? "احذف" : "Remove") + "</button>") +
          "</div></div>";
      }).join("");
      actions.innerHTML = shared
        ? '<button type="button" class="sv-btn sv-keep">' + (ar ? "★ أضفها كلّها إلى محفوظاتي" : "★ Add them all to My saved verses") + "</button>"
        : '<button type="button" class="sv-btn sv-share-all">' + (ar ? "شارك القائمة كلّها برابط" : "Share the whole list as a link") + "</button>";
      listEl.querySelectorAll(".sv-item a").forEach(function (a) { a.addEventListener("click", closeSaved); });
    }, function () {
      if (panel !== mine) return;
      listEl.innerHTML = '<p class="rp-note">' + (ar ? "تعذّر تحميل نصّ الآيات الآن." : "The verses could not be loaded just now.") + "</p>";
    });

    panel.addEventListener("click", function (e) {
      var t = e.target, item = t.closest && t.closest(".sv-item"), k = item && item.getAttribute("data-key");
      if (t.classList.contains("sv-del") && k) {
        var list = savedList(), i = list.indexOf(k);
        if (i >= 0) { list.splice(i, 1); savedWrite(list); }
        item.remove();
        if (!listEl.querySelector(".sv-item")) openSaved();
      } else if (t.classList.contains("sv-share1") && k) {
        var s = +k.split("-")[0], a = +k.split("-")[1], q = window.QURAN_TEXT[String(s)];
        var names = window.IITW_SURAH_LIST;
        var text = "﴿" + q.a[a - 1] + "﴾\n" + (ar
          ? "— سورة " + names[s - 1][1] + "، الآية " + num(a, true)
          : (q.e[a - 1] || "") + "\n— Surah " + names[s - 1][0] + " " + s + ":" + a);
        shareText(text, siteUrl("verse/" + s + "-" + a + ".html"));   // its own page: the friend sees the verse and its meaning at once
      } else if (t.classList.contains("sv-share-all")) {
        shareText(ar ? "آياتٌ حفظتُها من «عِش بالقرآن»:" : "Verses I saved on Live by the Quran:",
                  siteUrl("#saved=" + savedList().join(",")));
      } else if (t.classList.contains("sv-keep")) {
        var have = savedList();
        keys.slice().reverse().forEach(function (x) { if (have.indexOf(x) < 0) have.unshift(x); });
        savedWrite(have);
        toast("★ " + (ar ? "أُضيفت إلى «محفوظاتي»" : "Added to My saved verses"));
        openSaved();
      }
    });
  }
  window.iitwOpenSaved = function () { openSaved(); };

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && (t.closest(".sv-open-btn") || t.closest("#svMenu"))) {
      e.preventDefault();
      openSaved();
    }
  });
  document.addEventListener("keydown", function (e) { if (panel && e.key === "Escape") closeSaved(); });
  document.addEventListener("iitw-lang", function () { closeSaved(); paintAll(); });

  /* the menu entry, on every page: the More panel is built on
     DOMContentLoaded by the block at the top of this file */
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
      var more = document.querySelector(".nav-more-panel");
      if (more && !document.getElementById("svMenu")) {
        var h = document.createElement("div");
        h.className = "nav-more-head";
        h.innerHTML = '<span class="en-only">Yours</span><span class="ar-only" dir="rtl">لك</span>';
        var a = document.createElement("a");
        a.id = "svMenu";
        a.href = "#saved";
        more.appendChild(h);
        more.appendChild(a);
        menuLabel();
        /* The site without internet (js/main.js, iitwOpenOffline) */
        if ("serviceWorker" in navigator && !document.getElementById("offMenu")) {
          var o = document.createElement("a");
          o.id = "offMenu";
          o.href = "#offline";
          more.appendChild(o);
          if (typeof window.iitwOffMenuLabel === "function") window.iitwOffMenuLabel();
        }
      }
      var m = /^#saved=([\d,\-]+)$/.exec(location.hash || "");
      if (m) openSaved(m[1].split(",").filter(validKey).slice(0, 100));
    }, 0);
  });
})();

/* ---------- The Quran in the reader's own language ----------
   Ten more languages have the Quran, its published translation and the
   simple explanation: /tr/, /ur/ … (tools/build-lang-pages.py). A reader
   whose phone speaks one of them gets one line under the header, in that
   language, to the same surah if it is there and to the language's own page
   if it is not. Closed once, it stays closed. The words are put here by
   that builder ("offer" in tools/lang/<lang>.txt). */
(function () {
  var OFFERS = /* >>> offers: tools/build-lang-pages.py */{ur: "یہ اردو میں پڑھیں", id: "Baca ini dalam bahasa Indonesia", bn: "এটি বাংলায় পড়ুন", hi: "इसे हिंदी में पढ़ें", fa: "این را به فارسی بخوان", tr: "Bunu Türkçe oku", ha: "Karanta wannan da Hausa", fr: "Lire ceci en français", ps: "دا په پښتو ولوله", sw: "Soma hii kwa Kiswahili"}/* <<< offers */;
  /* an English phone in a country whose Muslims read one of them */
  var PLACE = { PK: "ur", BD: "bn", ID: "id", TR: "tr", TZ: "sw", IR: "fa", AF: "ps" };
  function mine() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var first = String(list[0] || ""), code = first.slice(0, 2).toLowerCase();
    if (OFFERS[code]) return code;
    if (code !== "en") return "";
    for (var i = 1; i < list.length; i++) if (OFFERS[String(list[i]).slice(0, 2).toLowerCase()]) return String(list[i]).slice(0, 2).toLowerCase();
    return PLACE[(/-([A-Z]{2})$/.exec(first) || [])[1]] || "";
  }
  document.addEventListener("DOMContentLoaded", function () {
    try {
      if (window.IITW_LP || /\/(staff|login|meeting)\.html$/.test(location.pathname)) return;
      if (localStorage.getItem("iitw-offer") === "no" || localStorage.getItem("iitw-lang") === "ar") return;
      var code = mine(), header = document.querySelector("header.site-header");
      if (!code || !header) return;
      var twin = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
      var bar = document.createElement("div"), a = document.createElement("a"), x = document.createElement("button");
      bar.className = "lang-offer";
      bar.lang = code;
      bar.dir = code === "ur" || code === "fa" || code === "ps" ? "rtl" : "ltr";
      /* the page's own origin: a preview's reader stays in the preview */
      a.href = twin ? new URL(twin.href).pathname : new URL(code + "/", document.baseURI).pathname;
      a.textContent = "🌐 " + OFFERS[code];
      x.type = "button";
      x.textContent = "✕";
      x.setAttribute("aria-label", "✕");
      x.onclick = function () { try { localStorage.setItem("iitw-offer", "no"); } catch (e) {} bar.remove(); };
      bar.appendChild(a);
      bar.appendChild(x);
      header.parentNode.insertBefore(bar, header.nextSibling);
    } catch (e) {}
  });
})();
