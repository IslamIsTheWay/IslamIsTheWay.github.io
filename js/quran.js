/* ============================================
   Live by the Quran — Quran Library
   Renders the 114-surah grid and fetches live
   Arabic text + English translation from the
   AlQuran Cloud API (api.alquran.cloud) when a
   surah is opened.
   ============================================ */

/* ---------- Reciters ----------
   RECITERS, RECITER_KEY, getReciter(), setReciter(), pad3() and
   ayahAudioUrl() live in js/reciters.js, which quran.html loads before this
   file — the verse pages play the same recitations, and one list serves
   both. */

// ١٢٣ — the ayah number as it appears in a printed mushaf.
function toArabicDigits(n) {
  return String(n).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[+d]);
}

/* Arabic counts its nouns differently from English: one, two, a few (3–10)
   and many (11+) each take a different form. "75 آيات" is wrong where
   "٧٥ آية" is right, and a native reader notices immediately. */
function arCount(n, one, two, few, many) {
  if (n === 1) return one;
  if (n === 2) return two;
  const d = toArabicDigits(n);
  return (n >= 3 && n <= 10) ? d + " " + few : d + " " + many;
}
function arCountAyah(n) { return arCount(n, "آية واحدة", "آيتان", "آيات", "آية"); }
function arCountPage(n) { return arCount(n, "صفحة واحدة", "صفحتان", "صفحات", "صفحة"); }

/* ---------- AL-TAFSIR AL-MUYASSAR: THE MEANING UNDER EVERY VERSE ----------
   On the Arabic page every verse is followed by its plain meaning from
   «التفسير الميسّر» (King Fahd Glorious Quran Printing Complex), the way the
   English page follows it with Saheeh International. The owner approved "a
   simple explanation for every verse" on 28 December 2026.

   The text is js/muyassar/<surah>.js, written by tools/build-muyassar.py
   from QuranEnc.com. ITS LICENCE ALLOWS NO CHANGE TO A WORD, and asks for
   the publisher, the source and the version to be named: iitwMuySourceHtml
   prints all three above the first verse. It is escaped, never edited.

   It loads one surah at a time, only on the Arabic page (or when the page
   switches to Arabic). openSurah waits for it briefly so it is drawn WITH
   the verses — a link to 2:255 must still land on 2:255 — and if it is slow
   the verses are drawn first and it is slotted in when it arrives. */
const IITW_MUY_VERSION = "1.0.1";
const IITW_MUY_STAMP = (function () {
  try {
    const me = (document.currentScript && document.currentScript.src) || "";
    const q = me.indexOf("?");
    return q >= 0 ? me.slice(q) : "";
  } catch (e) { return ""; }
})();
const iitwMuyPending = {};
function iitwMuyassarNeed(n) {
  n = String(n);
  if (window.MUYASSAR && window.MUYASSAR[n]) return Promise.resolve(window.MUYASSAR[n]);
  if (iitwMuyPending[n]) return iitwMuyPending[n];
  iitwMuyPending[n] = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "js/muyassar/" + n + ".js" + IITW_MUY_STAMP;
    s.async = true;
    s.onload = () => (window.MUYASSAR && window.MUYASSAR[n])
      ? resolve(window.MUYASSAR[n]) : reject(new Error("muyassar " + n));
    s.onerror = () => { delete iitwMuyPending[n]; reject(new Error("muyassar " + n)); };
    document.head.appendChild(s);
  });
  return iitwMuyPending[n];
}
function iitwPageIsAr() { return document.documentElement.classList.contains("lang-ar"); }
function iitwMuyEsc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
/* SOME VERSES ARE EXPLAINED TOGETHER. QuranEnc publishes a group's meaning
   on every verse of the group, word for word the same: 608 groups, 1,781
   verses (at-Takwir 1-14 is one paragraph). Printed under each verse, that
   paragraph repeated up to fourteen times. It is shown ONCE, after the
   group's last verse, tagged with the verses it explains; the group's first
   verse says where it is; the verses between carry an empty marker, so the
   English line still steps aside for them on the Arabic page. */
function iitwMuyGroup(m, a) {
  const t = m[a - 1];
  let i = a, j = a;
  while (i > 1 && m[i - 2] === t) i--;
  while (j < m.length && m[j] === t) j++;
  return [i, j];
}
function iitwMuyHtml(s, a) {
  const m = window.MUYASSAR && window.MUYASSAR[String(s)];
  if (!m || !m[a - 1]) return "";
  const g = iitwMuyGroup(m, a);
  const open = '<div class="muyassar ar-only" dir="rtl" lang="ar">';
  if (g[0] === g[1]) return open + '<span class="muy-tag">الميسّر</span> ' + iitwMuyEsc(m[a - 1]) + '</div>';
  const range = toArabicDigits(g[0]) + "–" + toArabicDigits(g[1]);
  if (a === g[1]) {
    return open + '<span class="muy-tag">الميسّر · الآيات ' + range + '</span> ' + iitwMuyEsc(m[a - 1]) + '</div>';
  }
  if (a === g[0]) {
    return '<div class="muyassar muy-ahead ar-only" dir="rtl" lang="ar">↓ معنى الآيات ' + range +
      ' معًا يأتي بعد الآية ' + toArabicDigits(g[1]) + '</div>';
  }
  return '<div class="muyassar muy-mid" hidden></div>';
}
function iitwMuySourceHtml(s) {
  if (!(window.MUYASSAR && window.MUYASSAR[String(s)])) return "";
  const link = "https://quranenc.com/ar/browse/arabic_moyassar/" + s;
  return '<p class="muy-source">' +
    '<span class="en-only">On the Arabic page, the line under each verse is its plain meaning from ' +
    'al-Tafsir al-Muyassar, issued by the King Fahd Glorious Quran Printing Complex, word for word as ' +
    'published on <a href="' + link + '" target="_blank" rel="noopener">QuranEnc.com</a>, version ' + IITW_MUY_VERSION + '.</span>' +
    '<span class="ar-only" dir="rtl">السطر تحت كل آية هو معناها من «التفسير الميسّر»، الصادر عن مجمع الملك فهد ' +
    'لطباعة المصحف الشريف، بنصّه كما نُشر في موسوعة القرآن الكريم ' +
    '<a href="' + link + '" target="_blank" rel="noopener">QuranEnc.com</a>، الإصدار ' + IITW_MUY_VERSION + '.</span></p>';
}
/* The late path: the verses are already on screen. */
function iitwMuyFill(s) {
  const body = document.getElementById("modalBody");
  if (!body || !window._openSurah || window._openSurah.n !== s || body.querySelector(".muyassar")) return;
  body.querySelectorAll(".ayah-block").forEach(b => {
    const at = b.querySelector(".arabic-text");
    const h = iitwMuyHtml(s, parseInt(b.id.replace("ayah-", ""), 10));
    if (at && h) { at.insertAdjacentHTML("afterend", h); b.classList.add("has-muy"); }
  });
  const first = body.querySelector(".reader-basmala") || body.querySelector(".ayah-block");
  if (first && !body.querySelector(".muy-source")) first.insertAdjacentHTML("beforebegin", iitwMuySourceHtml(s));
}
document.addEventListener("iitw-lang", e => {
  if (e.detail !== "ar" || !window._openSurah) return;
  const s = window._openSurah.n;
  iitwMuyassarNeed(s).then(() => iitwMuyFill(s)).catch(() => {});
});

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("surahGrid");
  if (!grid) return;

  renderSurahGrid(SURAHS);

  // Build the reciter dropdown
  const recSel = document.getElementById("reciterSelect");
  if (recSel) {
    /* ONE LANGUAGE PER OPTION. An <option> cannot hold an en-only and an
       ar-only span, and "Mishary Rashid Alafasy — مشاري راشد العفاسي" showed
       the English to an Arabic reader (leakaudit, 22 September 2026). Built
       in the reader's language, rebuilt on "iitw-lang" from i18n.js. */
    const fillReciters = () => {
      const ar = typeof iitwArabicUI === "function" && iitwArabicUI();
      const keep = recSel.value || getReciter();
      recSel.innerHTML = RECITERS
        .map(r => `<option value="${r.id}">${ar ? r.ar : r.name}</option>`)
        .join("");
      recSel.value = keep;
    };
    fillReciters();
    document.addEventListener("iitw-lang", fillReciters);
    recSel.value = getReciter();
    recSel.addEventListener("change", () => {
      localStorage.setItem(RECITER_KEY, recSel.value);
      stopAudio();
      // If a surah is open, rebuild its audio links for the new reciter.
      if (window._openSurah) openSurah(window._openSurah);
    });
  }

  const searchInput = document.getElementById("surahSearch");
  const placeFilter = document.getElementById("placeFilter");

  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const place = placeFilter.value;

    const rawQ = searchInput.value.trim();

    /* A surah name reaches an English reader in more than one spelling, and
       the reader has no way of knowing which one this site chose. Measured:
       "Ya-Sin" found the surah and "Yaseen" found NOTHING. The same skeleton
       used by the person search on search.html is applied here, so Yaseen,
       Yaaseen and Ya-Sin all land on 36. `iitwTranslitWords` lives in
       main.js, which loads after this file — it is only ever called from an
       input handler, long after both files have run, but the guard keeps
       this honest if that load order ever changes. */
    const translitOK = typeof iitwTranslitWords === "function" && !/[ء-ي]/.test(rawQ);
    const qSkel = translitOK ? iitwTranslitWords(q).join("") : "";

    const exactQuery = s =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.meaning.toLowerCase().includes(q) ||
      String(s.n) === q ||
      s.arabic.includes(rawQ) ||
      (qSkel.length >= 3 && iitwTranslitWords(s.name).join("").includes(qSkel));

    /* ONE LETTER WRONG — "bakarah" for "baqarah", «الكهفي» for «الكهف». Only
       tried when the exact pass matched no surah at all, so a reader who
       spelled it right never sees a near match pushed in beside his. */
    const nearQuery = s =>
      typeof iitwNearIn === "function" &&
      (iitwNearIn(rawQ, s.name) || iitwNearIn(rawQ, s.meaning) || iitwNearIn(rawQ, s.arabic));

    const byPlace = s => place === "all" || s.place === place;
    let filtered = SURAHS.filter(s => exactQuery(s) && byPlace(s));
    if (!filtered.length && q) filtered = SURAHS.filter(s => nearQuery(s) && byPlace(s));

    /* The surah that IS the word first: "nas" listed An-Nasr (110) above
       An-Nas (114), because the grid kept Mushaf order for every match. */
    const bare = s => s.name.toLowerCase().replace(/^(al|an|ar|as|at|ad|ash|az|ad)-/, "").replace(/[^a-z]/g, "");
    const rank = s => (!q ? 0
      : (bare(s) === q.replace(/[^a-z]/g, "") || s.arabic === rawQ || String(s.n) === q) ? 0
      : (bare(s).startsWith(q.replace(/[^a-z]/g, "")) && q.replace(/[^a-z]/g, "")) ? 1 : 2);
    filtered.sort((a, b) => rank(a) - rank(b) || a.n - b.n);

    renderSurahGrid(filtered);
  }

  /* quran.html#surah-18 opens that surah — the site search links here, and
     so does the home page. #surah-18-45 opens it AT verse 45, which is what
     "continue where you left off" and the word search need. */
  function iitwOpenFromHash() {
    const hm = (location.hash || "").match(/^#(surah|story|explain)-(\d{1,3})(?:[-:](\d{1,3}))?$/);
    if (!hm) return;
    const s = SURAHS.find(x => x.n === +hm[2]);
    if (s && hm[3] && typeof iitwOpenAt === "function") iitwOpenAt(s.n, +hm[3]);
    else if (s) openSurah(s);
    /* #explain-2-286 opens the verse WITH its explanation open. It is where
       an explained verse's own page (verse/2-286.html) sends a reader who is
       offline and never opened that page (sw.js): the same explanation, from
       js/tadabbur.js, in the reader, which is saved. */
    if (s && hm[1] === "explain" && hm[3]) {
      let tries = 0;
      const t = setInterval(() => {
        const ok = document.querySelector("#modalBody #ayah-" + hm[3]) &&
                   document.querySelector("#modalBody .tad-ayah");
        if (!ok && ++tries < 80) return;
        clearInterval(t);
        if (ok && typeof iitwJumpToTadabburVerse === "function") iitwJumpToTadabburVerse(+hm[3]);
      }, 100);
    }
    /* #story-2 opens the surah AND its full explanation: the home page's
       suggested reading links straight into the story of al-Fatihah and
       al-Baqarah, which a reader otherwise finds only by pressing 📖. The
       surah's text loads on demand, so wait for the panel to exist. */
    if (s && hm[1] === "story") {
      let tries = 0;
      const t = setInterval(() => {
        const p = document.getElementById("storyPanel");
        if (!p && ++tries < 60) return;
        clearInterval(t);
        if (p && p.classList.contains("tad-hidden")) { window._storyOpen = false; iitwToggleStory(); }
      }, 100);
    }
  }
  iitwOpenFromHash();
  /* A link to #surah-… from THIS page (or the browser's back button between
     two of them) changes only the hash, which does not reload the page — so it
     did nothing at all. */
  window.addEventListener("hashchange", iitwOpenFromHash);

  searchInput.addEventListener("input", applyFilters);
  placeFilter.addEventListener("change", applyFilters);

  // Modal controls
  const overlay = document.getElementById("surahModal");
  const closeBtn = document.getElementById("modalClose");
  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", e => {
    if (e.target === overlay) closeModal();
  });
});

function renderSurahGrid(surahs) {
  const grid = document.getElementById("surahGrid");
  grid.innerHTML = "";

  if (surahs.length === 0) {
    grid.innerHTML = `<div class="no-results"><span class="en-only">No surahs match your search.</span><span class="ar-only" dir="rtl">لا توجد سورةٌ بهذا الاسم.</span></div>`;
    return;
  }

  surahs.forEach(s => {
    const card = document.createElement("div");
    card.className = "surah-card";
    card.innerHTML = `
      <div class="surah-number"><span class="en-only">${s.n}</span><span class="ar-only">${toArabicDigits(s.n)}</span></div>
      <div class="surah-info">
        <h4><span class="en-only">${s.name} </span><span class="surah-arabic">${s.arabic}</span></h4>
        <div class="surah-meta en-only">${s.meaning} • ${s.verses} verses • ${s.place}</div>
        <div class="surah-meta ar-only" dir="rtl">${arCountAyah(s.verses)} • ${s.place === "Meccan" ? "مكية" : "مدنية"}</div>
        ${s.pages ? `<div class="surah-pages en-only">📖 ${s.pages} ${s.pages === 1 ? "page" : "pages"} in the Mushaf${s.pages > 1 ? ` (${s.pageFrom}–${s.pageTo})` : ` (p. ${s.pageFrom})`}</div>
        <div class="surah-pages ar-only" dir="rtl">📖 ${arCountPage(s.pages)} في المصحف${s.pages > 1 ? ` (${toArabicDigits(s.pageFrom)}–${toArabicDigits(s.pageTo)})` : ` (ص ${toArabicDigits(s.pageFrom)})`}</div>` : ""}
      </div>
    `;
    card.addEventListener("click", () => openSurah(s));
    grid.appendChild(card);
  });
}

async function openSurah(surah) {
  const overlay = document.getElementById("surahModal");
  const title = document.getElementById("modalTitle");
  const arabicTitle = document.getElementById("modalArabicTitle");
  const body = document.getElementById("modalBody");

  window._openSurah = surah;
  /* Counted for the staff panel's "Which surahs are opened most?" — once
     per visit for each surah, like a page (iitwCountOnce in js/main.js, which
     also decides whether this visit counts at all). main.js loads after this
     file; a surah opened before it has loaded waits in IITW_COUNT_LATER. */
  try {
    if (typeof iitwCountOnce === "function") iitwCountOnce("surah-" + surah.n);
    else (window.IITW_COUNT_LATER = window.IITW_COUNT_LATER || []).push("surah-" + surah.n);
  } catch (e) {}
  /* Remembered for the home page's "continue where you left off" — no
     account, nothing sent anywhere (js/resume.js). */
  if (typeof iitwResumeRemember === "function") {
    iitwResumeRemember("quran", { id: surah.n, s: surah.n, name: surah.name, arabic: surah.arabic });
  }
  /* The Arabic name is printed under it (modalArabicTitle); on the Arabic
     page the English line gives way to the surah's number and place. */
  title.innerHTML = `<span class="en-only">${surah.n}. ${surah.name} — ${surah.meaning}</span>` +
    `<span class="ar-only" dir="rtl">السورة ${toArabicDigits(surah.n)} — ${surah.place === "Meccan" ? "مكية" : "مدنية"}</span>`;
  arabicTitle.textContent = surah.arabic;
  body.innerHTML = `<div class="loading"><span class="en-only">Loading verses…</span><span class="ar-only" dir="rtl">جارٍ تحميل الآيات…</span></div>`;
  overlay.classList.add("open");

  try {
    let arabicAyahs, translationAyahs;

    /* ---------- THE TEXT COMES FROM THIS SITE, NOT FROM A SERVER ----------
       js/quran-text.js carries every verse, its translation and its Mushaf
       page. Reading it needs no connection at all, which is the whole point:
       the owner reported twice that a surah would not open without internet,
       and the cause was that the text was fetched from api.alquran.cloud on
       every single open. Caching those replies only ever helped for surahs
       that had already been read once — useless to someone who installs the
       app and then goes offline.

       The API is kept only as a fallback for the case where the local file
       has not loaded, so nothing is lost if a browser fails to parse it. */
    /* The text arrives one surah at a time (js/quran-text.js). This is the
       whole page's critical path: 2KB for al-Fatihah instead of the 2.2MB
       that used to be downloaded and parsed before anything could be shown.
       Surah 1 comes too - verse 1 of it is the basmala printed above every
       other surah. If either fails, the API fallback below still answers. */
    if (typeof iitwQuranNeed === "function") {
      try {
        await Promise.all([iitwQuranNeed(surah.n), iitwQuranNeed(1)]);
      } catch (e) { /* the fallback handles it */ }
    }
    /* al-Muyassar (see iitwMuyassarNeed): drawn with the verses if it comes
       within 2.5 seconds, slotted in when it comes otherwise, left out if it
       cannot come at all (offline and never read before). */
    if (iitwPageIsAr()) {
      const muy = iitwMuyassarNeed(surah.n);
      const inTime = await Promise.race([
        muy.then(() => true, () => false),
        new Promise(r => setTimeout(() => r(false), 2500))
      ]);
      if (!inTime) muy.then(() => iitwMuyFill(surah.n)).catch(() => {});
    }

    const local = (typeof QURAN_TEXT !== "undefined") ? QURAN_TEXT[String(surah.n)] : null;

    if (local && local.a && local.a.length) {
      arabicAyahs = local.a.map((t, i) => ({
        numberInSurah: i + 1,
        text: t,
        page: local.p[i]
      }));
      translationAyahs = local.e.map((t, i) => ({
        numberInSurah: i + 1,
        text: t
      }));
    } else {
      /* The fallback fetches the SAME Madinah text the local file carries —
         quran.com's text_qpc_hafs, which is the King Fahd Complex's Hafs
         text. It used to fetch alquran.cloud's quran-uthmani (Tanzil), which
         in this typeface would draw its sukun as the Mushaf's "silent letter"
         circle. The English and the Mushaf page still come from
         alquran.cloud; each verse there carries its page. */
      const [arabicRes, translationRes] = await Promise.all([
        fetch(`https://api.quran.com/api/v4/quran/verses/qpc_hafs?chapter_number=${surah.n}`),
        fetch(`https://api.alquran.cloud/v1/surah/${surah.n}/en.sahih`)
      ]);

      if (!arabicRes.ok || !translationRes.ok) throw new Error("Network response was not ok");

      const arabicData = await arabicRes.json();
      const translationData = await translationRes.json();

      translationAyahs = translationData.data.ayahs;
      arabicAyahs = arabicData.verses.map((v, i) => ({
        numberInSurah: i + 1,
        // the source ends each verse with its number; the reader draws its own
        text: String(v.text_qpc_hafs || "").replace(/[  ]*[٠-٩]+$/, ""),
        page: translationAyahs[i] ? translationAyahs[i].page : undefined
      }));
    }

    const current = RECITERS.find(r => r.id === getReciter()) || RECITERS[0];

    /* Which pages of the printed Mushaf this surah occupies. The API gives a
       `page` on every ayah — the standard Madani Mushaf numbering, 1 to 604 —
       so the reader can tell how long a surah really is, and where each page
       ends, exactly as it does in the book in front of them. */
    const pages = [...new Set(arabicAyahs.map(a => a.page))].sort((x, y) => x - y);
    const pageCount = pages.length;
    const pageRange = pageCount === 1 ? "page " + pages[0]
                                      : "pages " + pages[0] + "–" + pages[pages.length - 1];
    const pageRangeAr = pageCount === 1 ? "صفحة " + toArabicDigits(pages[0])
                                        : "الصفحات " + toArabicDigits(pages[0]) + "–" + toArabicDigits(pages[pages.length - 1]);

    /* Nothing of the explanations is needed to draw a surah: js/explain.js
       fetches them when a 🧠 button is pressed, the one at the top (every
       verse) or the one under a verse. Ar-Raghib al-Isfahani (js/raghib.js)
       has no button of his own: his part is inside the same box. */
    window._tadOpen = false;
    body.classList.remove("xp-allopen");

    let html = `<div class="reciter-bar">
      <div class="reciter-now">🎧 <span class="en-only">Reciter: <strong>${current.name}</strong> </span><span dir="rtl" style="font-family:'Amiri',serif;"><span class="ar-only">القارئ: </span>${current.ar}</span></div>
      <div>
        <button onclick="playAllAyahs()" class="rq-btn rq-play">▶ <span class="en-only">Play Full Surah</span><span class="ar-only" dir="rtl">تشغيل السورة كاملة</span></button>
        <button onclick="stopAudio()" class="rq-btn rq-stop">⏹ <span class="en-only">Stop</span><span class="ar-only" dir="rtl">إيقاف</span></button>
        <button onclick="iitwCycleRepeat()" class="rq-btn rq-repeat${iitwRepeatN() > 1 ? " on" : ""}" id="rqRepeatBtn" aria-pressed="${iitwRepeatN() > 1}"
                title="Repeat each verse — for memorising">${iitwRepeatLabel(iitwRepeatN())}</button>
        <!-- READING SIZE. The Mushaf line is 1.72rem, which is small on a
             phone held at arm's length and for older eyes; the two buttons
             scale the verse, its translation and every panel under it, and
             the size is remembered for the next surah and the next visit. -->
        <span class="rq-zoom" role="group" aria-label="Reading size">
          <button onclick="iitwQuranZoom(-1)" class="rq-btn rq-zoom-btn" id="rqZoomOut"
                  dir="ltr" title="Smaller Mushaf line" aria-label="Smaller Mushaf text">A−</button>
          <button onclick="iitwQuranZoom(1)" class="rq-btn rq-zoom-btn" id="rqZoomIn"
                  dir="ltr" title="Larger Mushaf line" aria-label="Larger Mushaf text">A+</button>
        </span>
        <!-- Sits beside Stop, as asked. It stays disabled until a verse's
             audio has finished, and then names the verse it will save. -->
        <button onclick="iitwSaveHere()" class="rq-btn rq-save" id="rqSaveBtn" disabled
                title="Play a verse, then save where you stopped">💾 <span class="en-only">Save my place — </span><span dir="rtl" style="font-family:'Amiri',serif;">احفظ موضعي</span></button>
        <!-- Opens the box under every verse at once; each verse has the same
             button for its own box (js/explain.js). -->
        <button onclick="iitwToggleTadabbur()" class="rq-btn rq-tad" id="rqTadBtn"
                title="What each verse asks of you, the verses that explain it, and why these words">${iitwTopLabelHtml(false)}</button>
        <!-- Drawn ONLY where a story exists. Unlike the Tadabbur button,
             which is drawn everywhere because it always has something real
             to say, a "Full explanation" button that opens onto "not written
             yet" breaks the promise twice. Ten surahs so far. -->
        ${iitwStoryFor(surah.n) ? `<button onclick="iitwToggleStory()" class="rq-btn rq-story" id="rqStoryBtn"
                title="What is this surah doing, from beginning to end?"><span class="en-only">📖 Full explanation</span><span class="ar-only" dir="rtl" style="font-family:'Amiri',serif;">📖 الشرح الكامل</span></button>` : ""}
        <!-- Drawn ONLY where a card exists, for the same reason as the story
             button. Ten surahs. Read the six rules at the top of
             js/miracles.js before touching anything here: every card is
             GRADED, and one of them is graded not-established on purpose. -->
        ${iitwMiraclesFor(surah.n) ? `<button onclick="iitwToggleMiracle()" class="rq-btn rq-mir" id="rqMirBtn"
                title="What this verse said before anyone could check it"><span class="en-only">🔬 What science found</span><span class="ar-only" dir="rtl" style="font-family:'Amiri',serif;">🔬 ما اكتشفه العلم</span></button>` : ""}
        <!-- No 📜 button. Ar-Raghib al-Isfahani's explanation is part of the
             🧠 one: inside the same box under each verse (the owner, 22
             December 2026: two panels "separate the two"). -->
      </div>
    </div>
    <div class="rq-save-note" id="rqSaveNote"></div>
    <div class="mushaf-info">
      📖 <span class="en-only"><strong>${pageCount}</strong> ${pageCount === 1 ? "page" : "pages"} in the Mushaf — ${pageRange}
      &nbsp;·&nbsp; ${arabicAyahs.length} ${arabicAyahs.length === 1 ? "verse" : "verses"} — </span><span dir="rtl" style="font-family:'Amiri',serif;">في المصحف <strong>${toArabicDigits(pageCount)}</strong> ${pageCount === 1 ? "صفحة" : "صفحات"}، ${pageRangeAr}، وعدد آياتها ${toArabicDigits(arabicAyahs.length)}</span>
    </div>
    ${iitwSurahStoryHtml(surah.n) + iitwMiraclesHtml(surah.n)}
    <div class="tad-surah tad-hidden" id="tadSurahPanel"></div>
    ${iitwMuySourceHtml(surah.n)}`;

    /* THE BASMALA, ON ITS OWN LINE, AS THE MUSHAF PRINTS IT.
       Every surah but at-Tawbah opens with it — centred, above verse 1, with
       no number, because it is not verse 1. The text the site used to ship
       glued it onto the front of verse 1 in 112 surahs, so Al-Baqarah's first
       verse read "In the name of Allah… Alif Lam Mim". In al-Fatihah it IS
       the first verse, so it is not repeated there. The words are taken from
       1:1 of the shipped text, never typed. */
    if (surah.n !== 1 && surah.n !== 9 && typeof QURAN_TEXT !== "undefined" && QURAN_TEXT["1"]) {
      html += `<div class="reader-basmala" dir="rtl" lang="ar">${QURAN_TEXT["1"].a[0]}</div>`;
    }

    // Per-ayah audio URLs are built directly from the chosen reciter.
    window._ayahAudios  = arabicAyahs.map(a => ayahAudioUrl(surah.n, a.numberInSurah));
    window._ayahNumbers = arabicAyahs.map(a => a.numberInSurah);
    window._lastFinishedAyah = null;

    /* Each verse carries its number on the Arabic line (in the traditional
       end-of-ayah marker) AND its full surah:ayah reference underneath.
       Without the reference you cannot find a verse again — reading "2:255"
       is what lets someone look it up or quote it correctly. */
    arabicAyahs.forEach((ayah, i) => {
      const translation = translationAyahs[i] ? translationAyahs[i].text : "";
      const audioUrl = ayahAudioUrl(surah.n, ayah.numberInSurah);
      const cite = surah.n + ":" + ayah.numberInSurah;
      const muy = iitwMuyHtml(surah.n, ayah.numberInSurah);
      html += `
        <div class="ayah-block${muy ? " has-muy" : ""}" id="ayah-${ayah.numberInSurah}">
          <div class="arabic-text">${ayah.text} <span class="ayah-end" title="Verse ${ayah.numberInSurah}">${toArabicDigits(ayah.numberInSurah)}</span> <button onclick="playAyah('${audioUrl}', ${ayah.numberInSurah})" style="border:none;background:none;cursor:pointer;font-size:1.2rem;" title="Listen to this verse">🔊</button>${window.iitwSaveBtnHtml ? window.iitwSaveBtnHtml(surah.n, ayah.numberInSurah) : ""}</div>
          ${muy}
          <div class="translation-text" dir="ltr"><span class="ayah-num">${ayah.numberInSurah}</span>${translation}</div>
          <div class="ayah-cite"><span class="en-only">Surah ${surah.name} — <strong>${cite}</strong> </span><span dir="rtl" style="font-family:'Amiri',serif;">سورة ${surah.arabic || surah.name} — الآية ${toArabicDigits(ayah.numberInSurah)}</span></div>
          ${iitwExplainAyahHtml(surah.n, ayah.numberInSurah)}
        </div>
      `;

      /* When the next verse falls on a different page of the Mushaf, this
         verse was the last one on its page — so the page ends here. The
         reader can then follow along in a printed copy and know exactly
         where each page finishes. */
      const next = arabicAyahs[i + 1];
      if (next && next.page !== ayah.page) {
        const n = pages.indexOf(ayah.page) + 1;
        html += `<div class="page-break">
          <span class="page-break-label">
            <span class="en-only">End of page ${ayah.page}
            <span class="page-break-sub">— ${n} of ${pageCount} in this surah</span></span>
            <span dir="rtl" style="font-family:'Amiri',serif;">نهاية الصفحة ${toArabicDigits(ayah.page)} — ${toArabicDigits(n)} من ${toArabicDigits(pageCount)}</span>
          </span>
        </div>`;
      }
    });

    body.innerHTML = html;
    iitwApplyQuranZoom();
    /* The panels that open later call this themselves; the reader itself
       did not, so anything it left to the dictionary stayed English on the
       Arabic page until a panel was opened. */
    if (window.applyI18n) window.applyI18n();
  } catch (err) {
    body.innerHTML = `
      <div class="error-msg">
        <span class="en-only">Unable to load this surah right now. Please check your internet connection and try again.<br><br>
        <em>Surah ${surah.name} (${surah.meaning}) — ${surah.verses} verses, ${surah.place}.</em></span>
        <span class="ar-only" dir="rtl">تعذّر فتح هذه السورة الآن. تحقّق من الاتصال بالإنترنت وأعد المحاولة.<br><br>
        <em>سورة ${surah.arabic} — ${toArabicDigits(surah.verses)} آية، ${surah.place === "Meccan" ? "مكية" : "مدنية"}.</em></span>
      </div>
    `;
  }
}

function closeModal() {
  stopAudio();
  document.getElementById("surahModal").classList.remove("open");
}

/* ONE audio element, reused for every verse.
   It used to be a new Audio() per verse, created inside the previous verse's
   "ended" handler. iOS Safari only lets a page start sound from a tap, and a
   brand-new element started from an event handler is not a tap — so "Play
   Full Surah" can stop after the first verse on an iPhone. Changing the src of
   an element the reader already started is allowed.

   And a verse that cannot be played now SAYS so. play() was called with no
   catch and nothing listened for an error: offline (the text of the Quran works
   offline; the recitation cannot) or with everyayah.com down, pressing 🔊 did
   nothing at all, and threw an uncaught error. */
let currentAudioEl = null;
let ayahPlayIndex = 0;

function iitwAudioEl() {
  if (!currentAudioEl) {
    currentAudioEl = new Audio();
    currentAudioEl.preload = "auto";
    currentAudioEl.addEventListener("error", function () {
      if (currentAudioEl && currentAudioEl.getAttribute("src")) iitwAudioFailed();
    });
  }
  return currentAudioEl;
}

function iitwAudioPlay(url, onEnded) {
  const el = iitwAudioEl();
  el.onended = onEnded;
  /* The same verse again (🔁 repeat): rewind rather than reload it. */
  let abs = url;
  try { abs = new URL(url, location.href).href; } catch (e) {}
  if (el.src && el.src === abs) { try { el.currentTime = 0; } catch (e) { el.src = url; } }
  else el.src = url;
  let p;
  try { p = el.play(); } catch (e) { iitwAudioFailed(); return; }
  if (p && typeof p.catch === "function") {
    p.catch(err => {
      // a newer play() replaced this one — not a failure
      if (err && err.name === "AbortError") return;
      iitwAudioFailed();
    });
  }
}

function iitwAudioFailed() {
  const note = document.getElementById("rqSaveNote");
  if (!note) return;
  note.className = "rq-save-note warn";
  note.innerHTML = `<span class="en-only">The recitation could not be played. It needs an internet connection — the text of the Quran works without one, the audio does not.</span>` +
    `<span class="ar-only" dir="rtl">تعذّر تشغيل التلاوة. الصوت يحتاج إلى اتّصالٍ بالإنترنت — أمّا نصّ القرآن فيعمل بدونه.</span>`;
}

/* The verse whose audio last finished. This is what the "Save my place"
   button beside Stop offers to save — the reader asked for the save to
   become available at the moment a verse finishes playing, which is the
   natural point at which someone stops for the day. */
window._lastFinishedAyah = null;

function iitwMarkFinished(ayahNum) {
  window._lastFinishedAyah = ayahNum;
  if (typeof iitwResumeRemember === "function" && window._openSurah) {
    iitwResumeRemember("quran", { id: window._openSurah.n, a: ayahNum });
  }
  if (typeof window.iitwArmSaveButton === "function") window.iitwArmSaveButton(ayahNum);
}

/* ---------- REPEAT EACH VERSE, FOR MEMORISING (28 Dec 2026) ----------
   From the owner's improvement programme: a button that recites each verse
   3, 5 or 10 times. One 🔁 button beside Stop cycles off → 3 → 5 → 10; it
   applies to a verse's own 🔊 and to Play Full Surah, where each verse is
   heard that many times before the next one starts. While it plays, the
   button counts ("2 of 5"). Remembered on this device. */
const IITW_REPEAT_KEY = "iitw-repeat";
const IITW_REPEATS = [1, 3, 5, 10];
function iitwRepeatN() {
  let n = 1;
  try { n = parseInt(localStorage.getItem(IITW_REPEAT_KEY) || "1", 10); } catch (e) {}
  return IITW_REPEATS.indexOf(n) >= 0 ? n : 1;
}
function iitwRepeatLabel(n) {
  return n === 1
    ? '🔁 <span class="en-only">Repeat: off</span><span class="ar-only" dir="rtl">التكرار: لا</span>'
    : '🔁 <span class="en-only">Repeat ×' + n + '</span><span class="ar-only" dir="rtl">كرّر ' + toArabicDigits(n) + ' مرات</span>';
}
function iitwRepeatShow(ayahNum, k) {
  const b = document.getElementById("rqRepeatBtn");
  if (!b) return;
  const n = iitwRepeatN();
  b.classList.toggle("on", n > 1);
  b.setAttribute("aria-pressed", n > 1 ? "true" : "false");
  b.innerHTML = (ayahNum && n > 1)
    ? '🔁 <span class="en-only">' + k + ' of ' + n + '</span><span class="ar-only" dir="rtl">' +
      toArabicDigits(k) + ' من ' + toArabicDigits(n) + '</span>'
    : iitwRepeatLabel(n);
}
function iitwCycleRepeat() {
  const n = IITW_REPEATS[(IITW_REPEATS.indexOf(iitwRepeatN()) + 1) % IITW_REPEATS.length];
  try { localStorage.setItem(IITW_REPEAT_KEY, String(n)); } catch (e) {}
  iitwRepeatShow(null);
}
/* Play one verse as many times as the button says, then call done(). The
   count is read after each recitation, so changing it mid-way takes effect
   on the verse being heard. */
function iitwPlayTimes(url, ayahNum, done) {
  let k = 0;
  const once = () => {
    k++;
    iitwRepeatShow(ayahNum, k);
    iitwAudioPlay(url, () => {
      if (k < iitwRepeatN()) once();
      else { iitwRepeatShow(null); done(); }
    });
  };
  once();
}

function playAyah(url, ayahNum) {
  stopAudio();
  iitwPlayTimes(url, ayahNum, () => iitwMarkFinished(ayahNum));
}

function playAllAyahs() {
  if (!window._ayahAudios || window._ayahAudios.length === 0) return;
  stopAudio();
  ayahPlayIndex = 0;
  playNextAyah();
}

function playNextAyah() {
  if (ayahPlayIndex >= window._ayahAudios.length) return;
  const num = window._ayahNumbers ? window._ayahNumbers[ayahPlayIndex] : ayahPlayIndex + 1;
  iitwPlayTimes(window._ayahAudios[ayahPlayIndex], num, () => {
    // Each verse of a full-surah reading also arms the save, so stopping
    // part-way through still leaves the right verse ready to save.
    iitwMarkFinished(num);
    ayahPlayIndex++;
    playNextAyah();
  });
}

function stopAudio() {
  iitwRepeatShow(null);
  if (currentAudioEl) {
    currentAudioEl.onended = null;     // a stopped surah must not carry on to the next verse
    currentAudioEl.pause();
    try { currentAudioEl.currentTime = 0; } catch (e) {}
  }
  window.speechSynthesis && window.speechSynthesis.cancel();
}

/* ============================================================
   SAVE MY PLACE — tied to the signed-in reader
   ============================================================
   Armed when a verse's audio finishes, so the button beside Stop
   knows which verse it is offering to save. Everything is stored
   against the username in js/account.js.
   ============================================================ */

window.iitwArmSaveButton = function (ayahNum) {
  const btn = document.getElementById("rqSaveBtn");
  if (!btn) return;
  const reader = (typeof iitwReader === "function") ? iitwReader() : null;
  btn.disabled = false;
  btn.classList.add("armed");
  /* English and Arabic side by side on the English page; the Arabic page
     shows only the Arabic (en-only), the rule for every bilingual label. */
  btn.innerHTML = reader
    ? `💾 <span class="en-only">Save here — verse ${ayahNum} — </span><span dir="rtl" style="font-family:'Amiri',serif;">احفظ عند الآية ${toArabicDigits(ayahNum)}</span>`
    : `💾 <span class="en-only">Sign in to save verse ${ayahNum} — </span><span dir="rtl" style="font-family:'Amiri',serif;">سجّل الدخول لتحفظ</span>`;
};

function iitwSaveHere() {
  const note = document.getElementById("rqSaveNote");
  const surah = window._openSurah;
  const ayah = window._lastFinishedAyah;
  if (!surah || !ayah) return;

  const reader = (typeof iitwReader === "function") ? iitwReader() : null;
  if (!reader) {
    if (note) {
      note.className = "rq-save-note warn";
      note.innerHTML = `<span class="en-only">You need to sign in first — the place is saved under your username.
        <a href="#readerBox" onclick="closeModal()">Sign in at the top of this page.</a>
        <br></span><span dir="rtl" style="font-family:'Amiri',serif;">سجّل الدخول أولًا، فالموضع يُحفظ باسم المستخدم.
        <a href="#readerBox" onclick="closeModal()">سجّل من أعلى الصفحة.</a></span>`;
    }
    return;
  }

  const ok = iitwSavePlace({
    surah: surah.n,
    surahName: surah.name,
    surahArabic: surah.arabic,
    ayah: ayah
  });

  if (note) {
    note.className = ok ? "rq-save-note ok" : "rq-save-note warn";
    note.innerHTML = ok
      ? `<span class="en-only">Saved. Surah ${surah.name}, verse ${ayah} — you will be brought straight back here.
         <br></span><span dir="rtl" style="font-family:'Amiri',serif;">حُفظ. سورة ${surah.arabic}، الآية ${toArabicDigits(ayah)} — وستُعاد إلى هنا مباشرةً.</span>`
      : `<span class="en-only">Could not save on this browser.
         <br></span><span dir="rtl" style="font-family:'Amiri',serif;">تعذّر الحفظ في هذا المتصفح.</span>`;
  }
  if (typeof renderReaderBox === "function") renderReaderBox();
}

/* Reopen the saved surah and scroll to the saved verse. */
async function iitwGoToSavedPlace() {
  const place = (typeof iitwGetPlace === "function") ? iitwGetPlace() : null;
  if (!place) return;
  const surah = SURAHS.find(s => s.n === place.surah);
  if (!surah) return;
  await openSurah(surah);
  // openSurah fills the modal; wait a tick for the DOM, then jump to the verse.
  setTimeout(() => {
    const el = document.getElementById("ayah-" + place.ayah);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("ayah-flash");
      setTimeout(() => el.classList.remove("ayah-flash"), 2200);
    }
    window._lastFinishedAyah = place.ayah;
    window.iitwArmSaveButton(place.ayah);
  }, 120);
}

/* ============================================================
   THE SIGN-IN PANEL AT THE TOP OF THE QURAN PAGE
   ============================================================ */

function renderReaderBox() {
  const box = document.getElementById("readerBox");
  if (!box || typeof iitwReader !== "function") return;

  const reader = iitwReader();

  if (reader) {
    const p = reader.place;
    box.innerHTML = `
      <div class="reader-in">
        <div class="reader-who">
          <span class="reader-hi en-only">Signed in as <strong>${iitwEsc(reader.name)}</strong></span>
          <span dir="rtl" style="font-family:'Amiri',serif;">مسجَّل الدخول باسم <strong>${iitwEsc(reader.name)}</strong></span>
        </div>
        ${p ? `
          <button class="btn btn-primary reader-continue" onclick="iitwGoToSavedPlace()">
            ↩ <span class="en-only">Continue where you stopped — Surah ${iitwEsc(p.surahName)}, verse ${p.ayah} — </span><span dir="rtl" style="font-family:'Amiri',serif;">تابع من حيث وقفت: سورة ${iitwEsc(p.surahArabic || "")} الآية ${toArabicDigits(p.ayah)}</span>
          </button>
          <div class="reader-meta"><span class="en-only">Saved</span><span class="ar-only">حُفظ في</span> ${new Date(p.at).toLocaleString()}
            · <a href="#" onclick="iitwForgetPlace(event)"><span class="en-only">forget it</span><span class="ar-only">احذفه</span></a></div>
        ` : `
          <div class="reader-meta">
            <span class="en-only">Nothing saved yet. Open a surah, play a verse, and the <strong>Save my place</strong> button beside Stop will remember it.
            <br></span><span dir="rtl" style="font-family:'Amiri',serif;">لا يوجد موضعٌ محفوظ بعد. افتح سورة وشغّل آية، ثم احفظ بزرّ «احفظ موضعي» بجانب زر الإيقاف.</span>
          </div>
        `}
        <button class="btn btn-outline btn-small" onclick="iitwDoSignOut()"><span class="en-only">Sign out — </span><span dir="rtl" style="font-family:'Amiri',serif;">خروج</span></button>
      </div>`;
    return;
  }

  box.innerHTML = `
    <div class="reader-out">
      <div class="reader-lead">
        <span class="en-only"><strong>Save the verse you stopped at.</strong>
        Choose a username and a password, and the exact surah and verse you reach will be kept for you.
        <br></span><span dir="rtl" style="font-family:'Amiri',serif;">احفظ الآية التي وقفت عندها. اختر اسم مستخدم وكلمة مرور، ويُحفظ لك موضعك بالسورة والآية بالضبط.</span>
      </div>

      <div class="reader-form">
        <input type="text" id="rdUser" autocomplete="username" placeholder="Username" dir="auto" />
        <input type="password" id="rdPass" autocomplete="current-password" placeholder="Password" />
        <button class="btn btn-primary btn-small" onclick="iitwDoSignIn()"><span class="en-only">Sign in — </span><span dir="rtl" style="font-family:'Amiri',serif;">دخول</span></button>
        <button class="btn btn-outline btn-small" onclick="iitwDoSignUp()"><span class="en-only">Create — </span><span dir="rtl" style="font-family:'Amiri',serif;">إنشاء</span></button>
      </div>

      <div class="reader-rules">
        <span class="en-only">Username: 3–20 characters, starting with a letter — letters, numbers, dot or underscore. Capitals are fine, and it does <strong>not</strong> have to be an email.
        Password: 6 characters or more, anything you like.
        <br></span><span dir="rtl" style="font-family:'Amiri',serif;">اسم المستخدم: من ٣ إلى ٢٠ خانة يبدأ بحرف — حروف أو أرقام أو نقطة أو شَرطة سفلية، والحروف الكبيرة مقبولة، و<strong>ليس</strong> بريدًا إلكترونيًا. وكلمة المرور: ستة أحرف فأكثر، وما شئت.</span>
      </div>

      <div class="reader-honest">
        ⚠️ <span class="en-only"><strong>Read this once.</strong> This website has no server, so the account and your saved verse live in <strong>this browser on this device</strong>. They will not appear on another phone or computer, and clearing the browser's data erases them. Your password is stored only as a scrambled hash, never as text — but do not reuse an important password here.
        <br></span><span dir="rtl" style="font-family:'Amiri',serif;">تنبيه يُقرأ مرة: هذا الموقع بلا خادم، فالحساب والموضع المحفوظ في <strong>هذا المتصفح على هذا الجهاز</strong> فقط. ولن يظهرا على هاتفٍ أو حاسوبٍ آخر، ومسح بيانات المتصفح يمحوهما. وكلمة المرور تُخزَّن مشفَّرةً لا نصًّا — ومع ذلك لا تستعمل هنا كلمة مرورٍ مهمة.</span>
      </div>

      <div id="rdMsg" class="reader-msg" style="display:none;"></div>
    </div>`;
  // rebuilt after i18n ran: put its placeholders in the reader's language
  if (window.applyI18n) window.applyI18n();
}

function iitwReaderMsg(text, ok) {
  const m = document.getElementById("rdMsg");
  if (!m) return;
  m.style.display = "";
  m.className = "reader-msg " + (ok ? "ok" : "warn");
  m.innerHTML = text;
}

async function iitwDoSignIn() {
  const u = document.getElementById("rdUser").value;
  const p = document.getElementById("rdPass").value;
  const r = await iitwSignIn(u, p);
  if (r.ok) { renderReaderBox(); return; }
  iitwReaderMsg(`<span class="en-only">${r.msg.en}<br></span><span dir="rtl" style="font-family:'Amiri',serif;">${r.msg.ar}</span>`, false);
}

async function iitwDoSignUp() {
  const u = document.getElementById("rdUser").value;
  const p = document.getElementById("rdPass").value;
  const r = await iitwSignUp(u, p);
  if (r.ok) { renderReaderBox(); return; }
  iitwReaderMsg(`<span class="en-only">${r.msg.en}<br></span><span dir="rtl" style="font-family:'Amiri',serif;">${r.msg.ar}</span>`, false);
}

function iitwDoSignOut() {
  iitwSignOut();
  renderReaderBox();
}

function iitwForgetPlace(e) {
  if (e) e.preventDefault();
  iitwClearPlace();
  renderReaderBox();
}

/* ============================================================
   TADABBUR — rendering
   ------------------------------------------------------------
   The data lives in js/tadabbur.js; this draws it. Two places:
   a panel under the surah heading (why this surah, why here),
   and a block under each verse that has one.

   Everything starts HIDDEN. The reader came to read the Quran,
   and a wall of commentary between every two verses would push
   the text itself off the screen. The button opens it.
   ============================================================ */

/* Blank lines in the content become real paragraphs. The content
   is static and written in this repo — there is no user input on
   this path — but it is still inserted as text-bearing markup
   only, never into an attribute. */
/* **bold** -> <strong>. js/tadabbur.js carries 486 of these markers and
   nothing converted them, so every Arabic reader of the Tadabbur panel was
   being shown the literal asterisks. English was unaffected because the
   English text uses CAPITALS for emphasis, which is how it stayed hidden.
   Non-greedy, and no look-behind — a look-behind breaks older Safari at
   parse time and would kill the whole file.

   Heading fields (h / title / w) are inserted raw elsewhere and never reach
   this function, so they must not carry markers. */
function tadPara(text, rtl) {
  if (!text) return "";
  return String(text).split("\n\n").map(function (p) {
    return '<p' + (rtl ? ' dir="rtl"' : '') + '>' +
      p.replace(/\n/g, "<br>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") + '</p>';
  }).join("");
}

/* What KIND of claim this is. The site grades hadith; this grades
   meaning the same way, because a reader cannot weigh a statement
   without knowing whether it is revelation, a lexicographer, or a
   scholar's reading. */
const TAD_STRENGTH = {
  quran:    { en: "The Quran",                     ar: "قرآن",              cls: "t-quran" },
  hadith:   { en: "Hadith — graded, see reference", ar: "حديث — مع درجته",   cls: "t-hadith" },
  lugha:    { en: "Language — from a named lexicon", ar: "لغة — من معجمٍ مسمّى", cls: "t-lugha" },
  tafsir:   { en: "A scholar's reading — not revelation", ar: "قول مفسّر — لا وحي", cls: "t-tafsir" },
  qiraah:   { en: "A difference in the established recitations", ar: "اختلاف قراءات متواترة", cls: "t-qiraah" },
  ikhtilaf: { en: "The scholars differed — both views given", ar: "خلافٌ بين أهل العلم — والقولان مذكوران", cls: "t-ikhtilaf" },
  note:     { en: "A note on coverage",             ar: "بيان عن حدود ما أُنجز", cls: "t-note" }
};

function tadBadge(k) {
  const s = TAD_STRENGTH[k];
  if (!s) return "";
  return '<span class="tad-badge ' + s.cls + '">' +
    '<span class="en-only">' + s.en + '</span>' +
    '<span class="ar-only" dir="rtl">' + s.ar + '</span></span>';
}

/* THE MAIN IDEA OF THE SURAH — الفكرة الأساسية
   The first thing shown when Tadabbur is opened, before any
   verse detail. Every surah is driving at one thing; this says
   what it is, why, and the verse where the surah says it most
   plainly. It is rendered on surahs with no verse-by-verse
   tadabbur too, so the button always answers with something
   real. Data in js/concepts.js. */
function iitwConceptHtml(surahNum) {
  const c = (typeof iitwConceptFor === "function") ? iitwConceptFor(surahNum) : null;
  if (!c) return "";
  return '<div class="tad-concept">' +
    '<div class="tad-concept-label">💡 <span class="en-only">The main idea of this surah</span>' +
      '<span class="ar-only" dir="rtl">الفكرة الأساسية لهذه السورة</span></div>' +
    '<div class="tad-concept-line"><span class="en-only">' + c.c + '</span>' +
      '<span class="ar-only" dir="rtl">' + c.cAr + '</span></div>' +
    '<div class="en-only">' + tadPara(c.w) + '</div>' +
    '<div class="ar-only">' + tadPara(c.wAr, true) + '</div>' +
    (c.a ? '<div class="tad-ref" dir="auto"><span class="en-only">Where the surah says it: ' + c.a + '</span>' +
           '<span class="ar-only" dir="rtl">حيث تقوله السورة: ' + c.a + '</span></div>' : "") +
    (c.careful ? '<div class="tad-careful">' +
        '<div class="tad-careful-label">⚠ <span class="en-only">Commonly misread</span>' +
          '<span class="ar-only" dir="rtl">ممّا يُساء فهمه</span></div>' +
        '<div class="en-only">' + tadPara(c.careful) + '</div>' +
        '<div class="ar-only">' + tadPara(c.carefulAr, true) + '</div></div>' : "") +
    '</div>';
}

/* ============================================================
   THE STORY OF THE SURAH — قصّةُ السورة
   The "Full explanation" button, beside Tadabbur. Data in
   js/surah-story.js.

   WHY IT IS A SECOND BUTTON AND NOT MORE TADABBUR. Tadabbur is
   written verse by verse and answers "why THIS word, and not the
   one beside it". Measured across js/tadabbur.js: 380 explained
   verses over 114 surahs, a median of THREE per surah. Stitching
   three word-notes together does not produce the story of a
   surah — it produces a lumpy list.

   So this is written the other way round: top-down, from the
   surah's own shape, in MOVEMENTS that each name the verses they
   cover. The verse numbers in a movement heading are BUTTONS —
   they open the surah at that verse, so the story and the text
   stay connected.

   The panel closes by pointing at Tadabbur for the detail. The
   two answer different questions and neither replaces the other.
   ============================================================ */
function iitwStoryFor(surahNum) {
  if (typeof SURAH_STORY === "undefined") return null;
  return SURAH_STORY[String(surahNum)] || SURAH_STORY[surahNum] || null;
}

function iitwSurahStoryHtml(surahNum) {
  const d = iitwStoryFor(surahNum);
  if (!d) return "";
  const num = function (n) {
    return (typeof toArabicDigits === "function") ? toArabicDigits(n) : n;
  };
  let h = '<div class="tad-surah story-panel tad-hidden" id="storyPanel">';

  h += '<div class="story-head">📖 <span class="en-only">' + d.title + '</span>' +
       '<span class="ar-only" dir="rtl">' + d.titleAr + '</span></div>';

  h += '<div class="story-oneline"><span class="en-only">' + d.oneLine + '</span>' +
       '<span class="ar-only" dir="rtl">' + d.oneLineAr + '</span></div>';

  h += '<div class="story-when">' +
       '<span class="en-only"><strong>When and where:</strong> ' + d.when + '</span>' +
       '<span class="ar-only" dir="rtl"><strong>متى وأين:</strong> ' + d.whenAr + '</span></div>';

  (d.movements || []).forEach(function (m, i) {
    const range = (m.from === m.to)
      ? '<button type="button" class="tad-jump" onclick="iitwJumpToTadabburVerse(' + m.from + ')">' +
        '<span class="en-only">' + m.from + '</span><span class="ar-only" dir="rtl">' + num(m.from) + '</span></button>'
      : '<button type="button" class="tad-jump" onclick="iitwJumpToTadabburVerse(' + m.from + ')">' +
        '<span class="en-only">' + m.from + '\u2013' + m.to + '</span>' +
        '<span class="ar-only" dir="rtl">' + num(m.from) + '\u2013' + num(m.to) + '</span></button>';
    h += '<div class="story-move">' +
         '<div class="story-move-head">' +
           '<span class="story-move-n">' + (i + 1) + '</span>' +
           '<span class="en-only">' + m.h + '</span>' +
           '<span class="ar-only" dir="rtl">' + m.hAr + '</span></div>' +
         '<div class="story-range">' +
           '<span class="en-only">verses </span><span class="ar-only" dir="rtl">الآيات </span>' + range +
           '<span class="en-only"> — tap to open the surah there</span>' +
           '<span class="ar-only" dir="rtl"> — انقُر لتفتح السورة عندها</span></div>' +
         '<div class="en-only">' + tadPara(m.en) + '</div>' +
         '<div class="ar-only">' + tadPara(m.ar, true) + '</div>' +
         '</div>';
  });

  h += '<div class="story-thread">' +
       '<div class="story-thread-label">🧵 <span class="en-only">The thread that runs through it</span>' +
         '<span class="ar-only" dir="rtl">الخيطُ الجاري فيها</span></div>' +
       '<div class="en-only">' + tadPara(d.thread) + '</div>' +
       '<div class="ar-only">' + tadPara(d.threadAr, true) + '</div></div>';

  h += '<div class="story-foot">' +
       '<span class="en-only">This is the shape of the whole surah. For why a particular WORD was chosen ' +
         'over the one beside it, open Tadabbur — the two answer different questions.</span>' +
       '<span class="ar-only" dir="rtl">هذا بناءُ السورة كلِّها. وأمّا لِمَ اختيرت كلمةٌ بعينها دون أختها ' +
         'فافتح التدبّر — فهما يجيبان عن سؤالين مختلفين.</span></div>';

  h += '</div>';
  return h;
}

/* Its own toggle, independent of Tadabbur — a reader may want the
   shape without the word notes, or the other way round. */
function iitwToggleStory() {
  const open = !window._storyOpen;
  window._storyOpen = open;
  const p = document.getElementById("storyPanel");
  if (p) { p.classList.toggle("tad-hidden", !open); if (open) iitwRevealPanel(p); }
  const btn = document.getElementById("rqStoryBtn");
  if (btn) {
    btn.classList.toggle("armed", open);
    btn.innerHTML =
      '<span class="en-only">📖 ' + (open ? "Hide the story" : "Full explanation") + '</span>' +
      '<span class="ar-only" dir="rtl" style="font-family:\'Amiri\',serif;">📖 ' +
        (open ? "إخفاء القصّة" : "الشرح الكامل") + '</span>';
  }
  if (open && window.applyI18n) window.applyI18n();
}

/* ============================================================
   THE 🔬 PANEL — الآية وما اكتُشف بعدها
   Data and the SIX RULES are in js/miracles.js. Read them before
   editing anything here; the grading is the reason the section
   can be quoted at all.

   WHY IT IS A THIRD BUTTON. Tadabbur answers "why THIS word".
   The story answers "what is this surah doing". Neither answers
   "the verse describes the physical world — was it right, and
   when could anyone first have known?" That is a different
   question with a different burden of proof, so it gets its own
   panel and its own honesty apparatus.

   EVERY CARD RENDERS ITS GRADE AND ITS `classical` READING. Those
   are not optional decoration. A card that showed the science
   without showing how the mufassirun read the verse would be an
   argument with the other side deleted.
   ============================================================ */
/* Opening a panel that sits below another open one used to leave the reader
   staring at whatever was already on screen, with the thing he asked for
   thousands of pixels further down. Measured: opening the story pushed the
   miracles panel from y=475 to y=3069 on a 900px viewport. So whichever panel
   is opened is brought to the top of the view. Honours reduced-motion. */
function iitwRevealPanel(el) {
  if (!el || !el.scrollIntoView) return;
  var reduce = window.matchMedia &&
               window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  } catch (e) {
    el.scrollIntoView(true);
  }
}

function iitwMiraclesFor(surahNum) {
  if (typeof MIRACLES === "undefined") return null;
  var list = MIRACLES[String(surahNum)] || MIRACLES[surahNum] || null;
  return (list && list.length) ? list : null;
}

function iitwMirGrade(g) {
  var G = (typeof MIRACLES_INTRO !== "undefined" && MIRACLES_INTRO.grades) || {};
  var d = G[g] || { en: g, ar: g };
  return '<span class="mir-grade mir-' + g + '">' +
         '<span class="en-only">' + d.en + '</span>' +
         '<span class="ar-only" dir="rtl">' + d.ar + '</span></span>';
}

function iitwMirBlock(icon, enLabel, arLabel, en, ar, cls) {
  if (!en && !ar) return "";
  return '<div class="mir-block ' + (cls || "") + '">' +
         '<div class="mir-block-head">' + icon +
           '<span class="en-only">' + enLabel + '</span>' +
           '<span class="ar-only" dir="rtl">' + arLabel + '</span></div>' +
         '<div class="en-only">' + tadPara(en) + '</div>' +
         '<div class="ar-only">' + tadPara(ar, true) + '</div></div>';
}

function iitwMiraclesHtml(surahNum) {
  var list = iitwMiraclesFor(surahNum);
  if (!list) return "";
  var I = (typeof MIRACLES_INTRO !== "undefined") ? MIRACLES_INTRO : {};
  var num = function (n) {
    return (typeof toArabicDigits === "function") ? toArabicDigits(n) : n;
  };

  var h = '<div class="tad-surah mir-panel tad-hidden" id="mirPanel">';

  h += '<div class="mir-head">🔬 <span class="en-only">' + (I.title || "") + '</span>' +
       '<span class="ar-only" dir="rtl">' + (I.titleAr || "") + '</span></div>';
  h += '<div class="mir-lead"><span class="en-only">' + (I.lead || "") + '</span>' +
       '<span class="ar-only" dir="rtl">' + (I.leadAr || "") + '</span></div>';
  h += '<div class="mir-notice"><span class="en-only">' + (I.notice || "") + '</span>' +
       '<span class="ar-only" dir="rtl">' + (I.noticeAr || "") + '</span></div>';

  list.forEach(function (c) {
    h += '<div class="mir-card mir-card-' + c.grade + '" id="' + c.id + '">';

    h += '<div class="mir-card-head">' +
           '<span class="en-only">' + c.title + '</span>' +
           '<span class="ar-only" dir="rtl">' + c.titleAr + '</span>' +
           iitwMirGrade(c.grade) + '</div>';
    /* the label's reason; a card may carry its own (the moon-splitting one:
       the event is in the Quran, only the photo is not established) */
    var G = (I.grades && I.grades[c.grade]) || {};
    h += '<p class="mir-why"><span class="en-only">' + (c.why || G.why || "") + '</span>' +
         '<span class="ar-only" dir="rtl">' + (c.whyAr || G.whyAr || "") + '</span></p>';

    h += '<div class="mir-which">' +
         '<button type="button" class="tad-jump" onclick="iitwJumpToTadabburVerse(' + c.ayah + ')">' +
           '<span class="en-only">verse ' + c.ayah + '</span>' +
           '<span class="ar-only" dir="rtl">الآية ' + num(c.ayah) + '</span></button>' +
         '<span class="en-only"> — tap to go to it in the surah</span>' +
         '<span class="ar-only" dir="rtl"> — اضغط لتذهب إليها في السورة</span></div>';

    h += '<div class="mir-verse" dir="rtl" data-speak><span class="q-hafs">﴿' + c.verse + '﴾</span></div>';
    h += '<div class="mir-verse-en en-only">' + c.verseEn + '</div>';
    h += '<div class="mir-short"><span class="en-only">' + c.short + '</span>' +
         '<span class="ar-only" dir="rtl">' + c.shortAr + '</span></div>';

    /* the same headings as the card's own page (tools/build-miracle-pages.py) */
    h += iitwMirBlock("📖 ", "What the verse says", "ماذا تقول الآية", c.says, c.saysAr, "mir-says");
    h += iitwMirBlock("🕰️ ", "How the first Muslims understood it", "كيف فهمها المسلمون الأوائل",
                      c.classical, c.classicalAr, "mir-classical");
    h += iitwMirBlock("🔬 ", "What we know today", "ماذا نعرف اليوم", c.science, c.scienceAr, "mir-science");
    h += iitwMirBlock("📅 ", "Since when we know it", "منذ متى نعرفه", c.when, c.whenAr, "mir-when");
    h += iitwMirBlock("⚠️ ", "Before you share it", "قبل أن تنشرها", c.caution, c.cautionAr, "mir-caution");
    h += '<a class="mir-more" href="miracles/' + c.slug + '.html">' +
         '<span class="en-only">Its own page, to read or to send →</span>' +
         '<span class="ar-only" dir="rtl">صفحتها وحدها، للقراءة أو للإرسال ←</span></a>';
    h += '</div>';
  });

  h += '<div class="mir-foot">' +
       '<span class="en-only">' + (I.foot || "") + ' <a class="mir-more" href="miracles.html">All the verses like these →</a></span>' +
       '<span class="ar-only" dir="rtl">' + (I.footAr || "") + ' <a class="mir-more" href="miracles.html">كلّ الآيات المشابهة ←</a></span></div>';

  h += '</div>';
  return h;
}

/* Its own toggle, independent of the other two panels. */
function iitwToggleMiracle() {
  var open = !window._mirOpen;
  window._mirOpen = open;
  var p = document.getElementById("mirPanel");
  if (p) { p.classList.toggle("tad-hidden", !open); if (open) iitwRevealPanel(p); }
  var btn = document.getElementById("rqMirBtn");
  if (btn) {
    btn.classList.toggle("armed", open);
    btn.innerHTML =
      '<span class="en-only">🔬 ' + (open ? "Hide" : "What science found") + '</span>' +
      '<span class="ar-only" dir="rtl" style="font-family:\'Amiri\',serif;">🔬 ' +
        (open ? "إخفاء" : "ما اكتشفه العلم") + '</span>';
  }
  if (open && window.applyI18n) window.applyI18n();
}

/* The panel under the surah title: why the Quran opens here, why
   seven verses, and — when only part of a surah is covered — a
   plain statement of exactly which verses have tadabbur. */
/* The numbers are BUTTONS, not text. Ayat al-Kursi has had a full entry
   all along, but it sits 255 verses down a surah of 286, so the only way to
   reach it was to scroll past everything, and the owner reasonably
   concluded it had never been written. A list that names a verse without
   being able to take you to it is a catalogue of things you cannot find.
   Three or more verses in a row print as one run, "1–243", each end a
   button: with ar-Raghib's notes in it, al-Baqarah's list would otherwise
   be some two hundred and fifty buttons before the first verse. */
function iitwJumpListHtml(verses) {
  const btn = function (v) {
    return '<button type="button" class="tad-jump" onclick="iitwJumpToTadabburVerse(' + v + ')">' +
           '<span class="en-only">' + v + '</span>' +
           '<span class="ar-only" dir="rtl">' + toArabicDigits(v) + '</span></button>';
  };
  let h = "";
  for (let i = 0; i < verses.length; ) {
    let j = i;
    while (j + 1 < verses.length && verses[j + 1] === verses[j] + 1) j++;
    if (j - i >= 2) h += '<span class="tad-run">' + btn(verses[i]) + '–' + btn(verses[j]) + '</span>';
    else for (let k = i; k <= j; k++) h += btn(verses[k]);
    i = j + 1;
  }
  return h;
}

/* The panel at the top of the surah, filled when 🧠 is pressed there: the main
   idea, why the surah opens and is built as it is, ar-Raghib's introduction
   where he has anything on it, and the one list of the verses explained word
   by word (js/explain.js, iitwCoverageHtml). */
function iitwTadabburSurahHtml(tad, surah) {
  const d = (tad && tad.data) || {};
  let h = iitwConceptHtml(surah.n);

  if (d.surahTitle) {
    h += '<div class="tad-surah-head">🧠 <span class="en-only">' + d.surahTitle + '</span>' +
         '<span class="ar-only" dir="rtl">' + d.surahTitleAr + '</span></div>';
  }
  (d.surahWhy || []).forEach(function (s) {
    h += '<div class="tad-why">' +
         '<h4><span class="en-only">' + s.h + '</span><span class="ar-only" dir="rtl">' + s.hAr + '</span></h4>' +
         '<div class="en-only">' + tadPara(s.en) + '</div>' +
         '<div class="ar-only">' + tadPara(s.ar, true) + '</div>' +
         (s.ref ? '<div class="tad-ref" dir="auto">' + s.ref + '</div>' : "") +
         (s.strength ? tadBadge(s.strength) : "") +
         '</div>';
  });

  if (typeof iitwRaghibPanelHtml === "function") h += iitwRaghibPanelHtml(surah.n);
  return h + iitwCoverageHtml(surah);
}

/* One surah's tadabbur, once its file (js/tadabbur/<n>.js) is in. The surah
   number travels with it so a block can say which verse it belongs to. */
function iitwTadabburFor(n) {
  const t = (window.TADABBUR || {})[n];
  return t && t.ayat ? { data: t, num: +n } : null;
}

/* A source line, in the reader's language. i18n.js translates a canonical
   citation ("Surah X (a:b)", "Sahih al-Bukhari 1461") by itself — but 114
   lines in js/tadabbur.js are prose ("The classical lexicons on ق ف و",
   "Arabic morphology: form VIII…", "read with 59:18; Ibn Kathir on the
   verse") that no translator can do, and they showed half-English in Arabic
   mode (measured 25 November 2026). Those carry their own Arabic — refAr /
   sourceAr — and then the two halves are written out, one per language.
   tools/build-verse-pages.py writes the same thing (tad_ref) — keep them
   together. */
function iitwTadRef(en, ar) {
  if (!en) return "";
  if (!ar) return '<div class="tad-ref" dir="auto">' + en + '</div>';
  return '<div class="tad-ref en-only">' + en + '</div>' +
         '<div class="tad-ref ar-only" dir="rtl">' + ar + '</div>';
}

/* THE PLAIN SENTENCE COMES FIRST in the box, before the hard words and before
   what the verse asks (js/explain.js puts it there). It used to sit fourth,
   under the long explanation, the tense block and the misreading — so the
   reader who needed one ordinary sentence had to get through the hardest
   writing on the page before reaching it. */
function iitwTadPlainHtml(tad, n) {
  const a = (tad.data.ayat || []).filter(function (x) { return x.n === n; })[0];
  if (!a || !a.plain) return "";
  return '<div class="tad-plain tad-plain-first">' +
         '<div class="tad-plain-label">💬 <span class="en-only">In plain words</span>' +
           '<span class="ar-only" dir="rtl">بكلامٍ بسيط</span></div>' +
         '<div class="en-only">' + tadPara(a.plain) + '</div>' +
         '<div class="ar-only" dir="rtl">' + tadPara(a.plainAr, true) + '</div></div>';
}

/* The tadabbur's part of a verse's box (js/explain.js draws the box, and names
   the surah and the verse at its head). "" when it has nothing on the verse. */
function iitwTadabburAyahHtml(tad, n) {
  const a = (tad.data.ayat || []).filter(function (x) { return x.n === n; })[0];
  /* A verse may carry a verb-form note without having a tadabbur block of its
     own: js/tadabbur-tense.js is keyed "surah:ayah" and grew separately. */
  const tn = (tad.data.tense || {})[n] || null;
  if (!a && !tn) return "";

  let h = '<div class="tad-deep-head">🧠 <span class="en-only">Why this verse, and why these words</span>' +
          '<span class="ar-only" dir="rtl">لِمَ هذه الآية، ولِمَ هذه الألفاظ</span></div>';
  if (!a) return h + iitwTenseBlockHtml(tn);

  if (a.arNote) {
    h += '<div class="tad-note-small"><span class="en-only">' + a.arNote + '</span>' +
         '<span class="ar-only" dir="rtl">' + a.arNoteAr + '</span></div>';
  }

  if (a.why) {
    h += '<div class="tad-sec"><div class="en-only">' + tadPara(a.why) + '</div>' +
         '<div class="ar-only">' + tadPara(a.whyAr, true) + '</div>' +
         iitwTadRef(a.ref, a.refAr) +
         (a.strength ? tadBadge(a.strength) : "") + '</div>';
  }

  /* WHY IT IS IN THIS TENSE, AND WHAT WOULD CHANGE IF IT WERE NOT.
     Placed straight after `why` and before everything else, because it is
     about the sentence itself — the shape the meaning arrived in — and every
     other block below reads differently once you have seen it. */
  if (tn) h += iitwTenseBlockHtml(tn);

  /* WHAT PEOPLE GET WRONG ABOUT THIS VERSE.
     The whole reason this section exists: a verse that corrects an idea most
     readers were taught and never questioned. Styled loudly — it is the
     thing to stop at, not a footnote. */
  if (a.misunderstood) {
    h += '<div class="tad-misread">' +
         '<div class="tad-misread-label">⚠ <span class="en-only">What people get wrong here</span>' +
           '<span class="ar-only" dir="rtl">ما يُخطئ الناس فيه هنا</span></div>' +
         '<div class="en-only">' + tadPara(a.misunderstood) + '</div>' +
         '<div class="ar-only" dir="rtl">' + tadPara(a.misunderstoodAr, true) + '</div></div>';
  }

  /* (The plain-language box used to be printed here, in fourth place. It is
     now the first thing under the verse — see the block above.) */

  /* Why THIS word and not the one beside it — the thing the whole
     feature was asked for. */
  (a.words || []).forEach(function (w) {
    /* Five headings are a concept, not a word of the verse ("The sentence
       has no verb"); they carry their Arabic in wAr, drawn in Amiri — it is
       a human sentence, not the Mushaf's text. */
    const head = w.wAr
      ? '<span class="en-only">' + w.w + '</span><span class="ar-only tad-w-concept">' + w.wAr + '</span>'
      : w.w;
    h += '<div class="tad-word">' +
         '<div class="tad-word-head"><span class="tad-w" dir="rtl">' + head + '</span>' +
           /* English-only: a transliteration exists for a reader who cannot
              read the Arabic word, and in Arabic mode that word is printed
              right beside it. Some of these slots also hold a short English
              gloss ("they establish it — not merely perform it"), which was
              showing untranslated on an Arabic page. */
           '<span class="tad-translit en-only">' + w.t + '</span></div>' +
         '<div class="tad-word-body">' +
           '<div class="en-only">' + tadPara(w.meaning) + '</div>' +
           '<div class="ar-only">' + tadPara(w.meaningAr, true) + '</div>';
    if (w.instead) {
      h += '<div class="tad-instead">' +
           '<div class="tad-instead-label"><span class="en-only">Why this word and not another</span>' +
             '<span class="ar-only" dir="rtl">لِمَ هذه الكلمة دون غيرها</span></div>' +
           '<div class="en-only">' + tadPara(w.instead) + '</div>' +
           '<div class="ar-only">' + tadPara(w.insteadAr, true) + '</div></div>';
    }
    h += iitwTadRef(w.source, w.sourceAr) +
         (w.strength ? tadBadge(w.strength) : "") +
         '</div></div>';
  });

  /* Where else the Quran says it — the verse that completes this one. */
  (a.links || []).forEach(function (l) {
    h += '<div class="tad-link">' +
         '<div class="tad-link-label">🔗 <span class="en-only">Where the thought is completed</span>' +
           '<span class="ar-only" dir="rtl">حيث يتمّ المعنى</span></div>';
    if (l.ar) h += '<div class="tad-link-ar" dir="rtl">' + l.ar + '</div>';
    if (l.en) h += '<div class="tad-link-en en-only">' + l.en + '</div>';
    h += (iitwTadRef(l.ref, l.refAr) || '<div class="tad-ref" dir="auto"></div>') +
         '<div class="en-only">' + tadPara(l.how) + '</div>' +
         '<div class="ar-only">' + tadPara(l.howAr, true) + '</div></div>';
  });

  /* Where the scholars differed. Both sides, by name, then which
     way the weight leaned — never a single view presented as the
     only one. */
  if (a.differ) {
    const df = a.differ;
    h += '<div class="tad-differ">' +
         '<div class="tad-differ-head">⚖️ <span class="en-only">' + df.title + '</span>' +
           '<span class="ar-only" dir="rtl">' + df.titleAr + '</span></div>';
    (df.views || []).forEach(function (v) {
      h += '<div class="tad-view">' +
           '<div class="tad-who"><span class="en-only">' + v.who + '</span>' +
             '<span class="ar-only" dir="rtl">' + v.whoAr + '</span></div>' +
           '<div class="en-only">' + tadPara(v.view) + '</div>' +
           '<div class="ar-only">' + tadPara(v.viewAr, true) + '</div></div>';
    });
    h += '<div class="tad-weight">' +
         '<div class="en-only">' + tadPara(df.weight) + '</div>' +
         '<div class="ar-only">' + tadPara(df.weightAr, true) + '</div></div>' +
         tadBadge(df.strength || "ikhtilaf") + '</div>';
  }

  return h;
}

/* ============================================================
   WHY THIS TENSE — the block, and the panel when it is alone
   ============================================================
   Four movements, in the order a reader needs them:
     what form the word is actually in  →  why that form here  →
     WHAT WOULD CHANGE if it were the other  →  plain words.

   The third is the one the owner asked for, and it is the one that
   turns a grammar label into something a person can feel. You only
   notice a choice when you are shown the alternative.

   `pair` is rendered last and loudly: several of these entries are
   not about one verse at all but about the SAME sentence appearing
   twice in different shapes — Yusuf's condition in 12:60 and the
   brothers' report of it in 12:63 — and the pair IS the point. */
function iitwTenseBlockHtml(t) {
  let h = '<div class="tad-tense">' +
    '<div class="tad-tense-label">🕰 <span class="en-only">Why it is in this tense</span>' +
      '<span class="ar-only" dir="rtl">لِمَ جاء بهذه الصيغة</span></div>' +
    '<div class="tad-tense-head"><span class="en-only">' + t.head + '</span>' +
      '<span class="ar-only" dir="rtl">' + t.headAr + '</span></div>';

  h += '<div class="tad-tense-form">' +
    '<div class="tad-tense-sub"><span class="en-only">The form</span>' +
      '<span class="ar-only" dir="rtl">الصيغة</span></div>' +
    '<div class="en-only">' + tadPara(t.form) + '</div>' +
    '<div class="ar-only" dir="rtl">' + tadPara(t.formAr, true) + '</div></div>';

  h += '<div class="tad-tense-why">' +
    '<div class="tad-tense-sub"><span class="en-only">Why this one here</span>' +
      '<span class="ar-only" dir="rtl">لِمَ هذه هنا</span></div>' +
    '<div class="en-only">' + tadPara(t.why) + '</div>' +
    '<div class="ar-only" dir="rtl">' + tadPara(t.whyAr, true) + '</div></div>';

  if (t.ifOther) {
    h += '<div class="tad-tense-if">' +
      '<div class="tad-tense-sub"><span class="en-only">And if it said the other?</span>' +
        '<span class="ar-only" dir="rtl">فلو قيل بالوجه الآخر؟</span></div>' +
      '<div class="en-only">' + tadPara(t.ifOther) + '</div>' +
      '<div class="ar-only" dir="rtl">' + tadPara(t.ifOtherAr, true) + '</div></div>';
  }

  if (t.plain) {
    h += '<div class="tad-plain">' +
      '<div class="tad-plain-label">💬 <span class="en-only">In plain words</span>' +
        '<span class="ar-only" dir="rtl">بكلامٍ بسيط</span></div>' +
      '<div class="en-only">' + tadPara(t.plain) + '</div>' +
      '<div class="ar-only" dir="rtl">' + tadPara(t.plainAr, true) + '</div></div>';
  }

  if (t.pair) {
    const p = t.pair;
    h += '<div class="tad-tense-pair">' +
      '<div class="tad-tense-sub">🔗 <span class="en-only">The verse it is answered by</span>' +
        '<span class="ar-only" dir="rtl">الآية التي تقابلها</span></div>' +
      (p.ar ? '<div class="tad-link-ar" dir="rtl">' + p.ar + '</div>' : "") +
      (p.en ? '<div class="tad-link-en en-only">' + p.en + '</div>' : "") +
      '<div class="tad-ref en-only">' + p.ref + '</div>' +
      '<div class="tad-ref ar-only" dir="rtl">' + (p.refAr || p.ref) + '</div>' +
      '<div class="en-only">' + tadPara(p.how) + '</div>' +
      '<div class="ar-only" dir="rtl">' + tadPara(p.howAr, true) + '</div></div>';
  }

  h += '<div class="tad-ref en-only">' + t.ref + '</div>' +
       '<div class="tad-ref ar-only" dir="rtl">' + (t.refAr || t.ref) + '</div>' +
       tadBadge(t.strength || "lugha") + '</div>';
  return h;
}

function iitwResetStoryState() { window._storyOpen = false; }

/* The opening section on the page itself, built from TADABBUR_INTRO.
   15 December 2026 — it is the FIRST thing under the page title again (the
   owner: the explanation of the button was at the end of the page, where
   nobody looking for a surah goes). So it is assembled SHORT-FIRST: how to
   use the 🧠 Tadabbur button and where it is, the five questions, the
   notice. The long part — why ponder at all, the verse that asks it, who it
   was asking, the three other verses — is folded under one tap (<details>),
   so the surah list stays near the top. Nothing in the text was removed. */
function renderTadabburIntro() {
  const box = document.getElementById("tadabburIntro");
  if (!box || typeof TADABBUR_INTRO === "undefined") return;
  const d = TADABBUR_INTRO;

  /* the folded part, first the lead that opens it */
  let h = '<p class="tad-intro-lead"><span class="en-only">' + d.lead + '</span>' +
      '<span class="ar-only" dir="rtl">' + d.leadAr + '</span></p>';

  h += '<div class="tad-verse-big">' +
       '<div class="tad-verse-ar" dir="rtl">' + d.verse.ar + '</div>' +
       '<div class="tad-verse-en en-only">' + d.verse.en + '</div>' +
       '<div class="tad-ref" dir="auto">' + d.verse.ref + '</div>' + tadBadge(d.verse.strength) + '</div>';

  h += '<div class="tad-context">' +
       '<h3><span class="en-only">' + d.context.title + '</span>' +
         '<span class="ar-only" dir="rtl">' + d.context.titleAr + '</span></h3>' +
       '<div class="en-only">' + tadPara(d.context.en) + '</div>' +
       '<div class="ar-only">' + tadPara(d.context.ar, true) + '</div></div>';

  h += '<div class="tad-more">';
  (d.more || []).forEach(function (m) {
    h += '<div class="tad-more-item">' +
         '<div class="tad-link-ar" dir="rtl">' + m.ar + '</div>' +
         '<div class="tad-link-en en-only">' + m.en + '</div>' +
         '<div class="tad-ref" dir="auto">' + m.ref + '</div>' +
         '<div class="tad-more-note"><span class="en-only">' + m.note + '</span>' +
           '<span class="ar-only" dir="rtl">' + m.noteAr + '</span></div></div>';
  });
  h += '</div>';
  const whyHtml = h;

  /* Open on a computer; on a phone the five questions are one tap away, so
     the card stays about a screen tall and the surah list is not pushed
     two more screens down. */
  const wide = !(window.matchMedia && window.matchMedia("(max-width: 700px)").matches);
  h = '<details class="tad-method tad-qs"' + (wide ? ' open' : '') + '><summary>' +
       '<h3><span class="en-only">' + d.methodTitle + '</span>' +
         '<span class="ar-only" dir="rtl">' + d.methodTitleAr + '</span></h3></summary>' +
       '<p><span class="en-only">' + d.methodLead + '</span>' +
         '<span class="ar-only" dir="rtl">' + d.methodLeadAr + '</span></p><ol>';
  (d.method || []).forEach(function (m) {
    h += '<li><strong><span class="en-only">' + m.q + '</span>' +
         '<span class="ar-only" dir="rtl">' + m.qAr + '</span></strong>' +
         '<span class="en-only"> ' + m.d + '</span>' +
         '<span class="ar-only" dir="rtl"> ' + m.dAr + '</span></li>';
  });
  h += '</ol></details>';
  const methodHtml = h;

  /* Every number here is counted from the data (js/tadabbur-index.js), never
     typed: how many verses say what they ask of the reader, how many are
     explained word by word, and the fewest of those in any one surah — by the
     same function that prints each surah's list. */
  const all = (typeof SURAHS !== "undefined") ? SURAHS.map(function (x) { return x.n; }) : [];
  const deep = all.map(function (n) { return iitwExplainedVerses(n).length; });
  const verseCount = deep.reduce(function (x, y) { return x + y; }, 0);
  const fewest = Math.min.apply(null, deep);
  const TOTAL = 6236, asked = (typeof EXPLAIN_ASKED !== "undefined") ? EXPLAIN_ASKED : 0;
  const whole = asked >= TOTAL;

  const coveredHtml = '<div class="tad-covered">' +
    '<div class="en-only"><strong>How to use it:</strong> open any surah in the list below. Under each verse, press ' +
      '<strong>🧠 Explain this verse</strong>: ' +
      (whole ? 'what it asks of you, with an example from daily life, and the verses that explain it.'
             : 'the verses that explain it and, for ' + asked.toLocaleString("en") + ' verses so far, what it asks of you, with an example from daily life.') +
      ' The 🧠 button at the top of a surah opens all of them at once. ' + verseCount.toLocaleString("en") +
      ' verses are also explained word by word, why this word and not another, at least ' + fewest +
      ' in every surah, and more are added every week.</div>' +
    '<div class="ar-only" dir="rtl"><strong>كيف تستعمله:</strong> افتح أيّ سورةٍ من القائمة أدناه. وتحت كلّ آية، اضغط ' +
      '<strong>🧠 شرح الآية</strong>: ' +
      (whole ? 'معاني كلماتها، وماذا تطلب منك مع مثالٍ من الحياة، والآيات التي تشرحها.'
             : 'معاني كلماتها، والآيات التي تشرحها، وماذا تطلب منك مع مثالٍ من الحياة (كُتب ذلك إلى الآن لـ' + arCountAyah(asked) + ').') +
      ' وزرّ 🧠 في أعلى السورة يفتحها كلّها معًا. و' + arCountAyah(verseCount) +
      ' مشروحةٌ كلمةً كلمةً أيضًا: لِمَ هذه الكلمة دون غيرها، وأقلُّ سورةٍ فيها ' + arCountAyah(fewest) + '، ويُزاد عليها كلّ أسبوع.</div></div>';

  const noticeHtml = '<div class="tad-notice"><span class="en-only">' + d.notice + '</span>' +
       '<span class="ar-only" dir="rtl">' + d.noticeAr + '</span></div>';

  /* short first: the button, the questions, then "why" folded, then the notice */
  box.innerHTML = '<div class="tad-intro tad-intro-top">' +
    '<h2 class="tad-intro-title"><span class="en-only">🧠 Before you open a surah — how to read it here</span>' +
      '<span class="ar-only" dir="rtl">🧠 قبل أن تفتح سورةً — كيف تقرؤها هنا</span></h2>' +
    coveredHtml + methodHtml +
    '<details class="tad-why"><summary><span class="en-only">' + d.title + ' The verse that asks it — and who it was asking</span>' +
      '<span class="ar-only" dir="rtl">' + d.titleAr + ' الآيةُ التي تسأل — ولمن وُجِّه السؤال</span></summary>' +
      whyHtml + '</details>' +
    noticeHtml + '</div>';
}

document.addEventListener("DOMContentLoaded", () => {
  renderReaderBox();
  renderTadabburIntro();
  if (window.applyI18n) window.applyI18n();
});

/* ===== READING SIZE =====
   One number, --rq-scale, set on the reader itself: the CSS multiplies the
   verse, the translation and the text of every panel by it, so nothing has
   to know about anything else. It is kept in localStorage, which can throw
   or come back empty (a private window, cleared site data), so every read
   and write is guarded and the reader simply opens at its normal size. */
var RQ_STEPS = [0.85, 1, 1.15, 1.3, 1.5, 1.75];

function iitwQuranScale() {
  var v = null;
  try { v = parseFloat(localStorage.getItem("iitw-quran-scale")); } catch (e) {}
  return (v && RQ_STEPS.indexOf(v) >= 0) ? v : 1;
}

function iitwApplyQuranZoom() {
  var body = document.getElementById("modalBody");
  if (!body) return;
  var s = iitwQuranScale();
  body.style.setProperty("--rq-scale", s);
  var i = RQ_STEPS.indexOf(s);
  var out = document.getElementById("rqZoomOut"), inn = document.getElementById("rqZoomIn");
  if (out) out.disabled = i <= 0;
  if (inn) inn.disabled = i >= RQ_STEPS.length - 1;
}

function iitwQuranZoom(dir) {
  var i = RQ_STEPS.indexOf(iitwQuranScale()) + dir;
  if (i < 0 || i >= RQ_STEPS.length) return;
  try { localStorage.setItem("iitw-quran-scale", String(RQ_STEPS[i])); } catch (e) {}
  iitwApplyQuranZoom();
}
