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
      pages: ["prophets.html", "stories.html", "sunnah.html", "companions.html", "courses.html"] },
    { en: "Check and find", ar: "تحقّق وابحث",
      pages: ["guidance.html", "verify.html", "search.html", "index.html"] }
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
    location.href = window.iitwAskTarget(q) + encodeURIComponent(q);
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
