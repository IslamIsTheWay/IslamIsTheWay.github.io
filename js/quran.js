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

    /* Tadabbur, if this surah has any. `iitwTadabburFor` returns null when
       it does not, and the button is then not drawn at all — an empty
       Tadabbur panel would promise something the surah has not got yet.
       Guarded with typeof because quran.html is not the only page that
       could ever load quran.js. */
    const tad = (typeof iitwTadabburFor === "function") ? iitwTadabburFor(surah.n) : null;
    window._tadOpen = false;
    /* Ar-Raghib al-Isfahani (js/raghib.js) has no button of his own: his part
       of each verse is inside that verse's 🧠 box (iitwExplainAyahHtml), and
       his notes are fetched only once the 🧠 button is pressed. */
    window._rgWatching = null;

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
        <!-- Shown on EVERY surah, never conditionally. It used to be drawn
             only where tadabbur existed, which meant it was simply absent on
             106 of the 114 surahs — and an absent button reads as a broken
             one, especially after switching language, when you are opening a
             different surah anyway. It now always appears and says plainly
             when a surah has not been written yet. -->
        <button onclick="iitwToggleTadabbur()" class="rq-btn rq-tad${tad ? "" : " rq-tad-empty"}" id="rqTadBtn"
                title="Why is this verse here? Why this word?"><span class="en-only">🧠 Tadabbur</span><span class="ar-only" dir="rtl" style="font-family:'Amiri',serif;">🧠 تدبّر</span></button>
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
                title="What this verse said before anyone could check it"><span class="en-only">🔬 The verse and what was found</span><span class="ar-only" dir="rtl" style="font-family:'Amiri',serif;">🔬 الآية وما اكتُشف بعدها</span></button>` : ""}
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
    ${tad ? iitwTadabburSurahHtml(tad, surah) : iitwTadabburEmptyHtml(surah)}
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
          ${iitwLiveBtnHtml(surah.n, ayah.numberInSurah)}
          ${iitwExplainAyahHtml(tad, surah, ayah.numberInSurah)}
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

    h += '<div class="mir-which">' +
         '<button type="button" class="tad-jump" onclick="iitwJumpToTadabburVerse(' + c.ayah + ')">' +
           '<span class="en-only">verse ' + c.ayah + '</span>' +
           '<span class="ar-only" dir="rtl">الآية ' + num(c.ayah) + '</span></button>' +
         '<span class="en-only"> — tap to open the surah there</span>' +
         '<span class="ar-only" dir="rtl"> — انقُر لتفتح السورة عندها</span></div>';

    h += '<div class="mir-verse" dir="rtl" data-speak>' + c.verse + '</div>';
    h += '<div class="mir-verse-en en-only">' + c.verseEn + '</div>';

    h += iitwMirBlock("📖 ", "What the verse says", "ما تقوله الآية", c.says, c.saysAr, "mir-says");
    h += iitwMirBlock("🕰️ ", "How it was read before any of this was known",
                      "كيف قُرئت قبل أن يُعرف شيءٌ من هذا", c.classical, c.classicalAr, "mir-classical");
    h += iitwMirBlock("🔬 ", "What is established now", "ما ثبت اليوم", c.science, c.scienceAr, "mir-science");
    h += iitwMirBlock("📅 ", "When it became checkable", "متى صار ممكنَ التحقّق", c.when, c.whenAr, "mir-when");
    if (c.caution || c.cautionAr) {
      h += iitwMirBlock("⚠️ ", "Before you quote it", "قبل أن تنقلها", c.caution, c.cautionAr, "mir-caution");
    }
    h += '</div>';
  });

  h += '<div class="mir-foot">' +
       '<span class="en-only">Nothing here is offered as proof that the Quran is a science book — it is not, and it does not ask to be read as one. The claim is narrower and harder to answer: this is what the words say, and this is the date anyone could first have checked them.</span>' +
       '<span class="ar-only" dir="rtl">وليس شيءٌ ممّا هنا مقدَّمًا على أنّ القرآن كتابُ علومٍ تجريبيّة — فليس كذلك، ولا يطلب أن يُقرأ كذلك. وإنما الدعوى أضيقُ من ذلك وأعسرُ على الردّ: هذا ما تقوله الألفاظ، وهذا تاريخُ أوّلِ يومٍ صار فيه التحقّقُ ممكنًا.</span></div>';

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
      '<span class="en-only">🔬 ' + (open ? "Hide" : "The verse and what was found") + '</span>' +
      '<span class="ar-only" dir="rtl" style="font-family:\'Amiri\',serif;">🔬 ' +
        (open ? "إخفاء" : "الآية وما اكتُشف بعدها") + '</span>';
  }
  if (open && window.applyI18n) window.applyI18n();
}

/* The panel under the surah title: why the Quran opens here, why
   seven verses, and — when only part of a surah is covered — a
   plain statement of exactly which verses have tadabbur. */
/* ============================================================
   ONE EXPLANATION: the tadabbur and ar-Raghib al-Isfahani together
   ============================================================
   The owner, 22 December 2026. In Al Imran the 📜 panel said ar-Raghib
   explained ten verses and the 🧠 panel said the tadabbur explained five,
   perhaps different ones, and two lists side by side "separate the two and
   do not deliver the whole meaning". Merge them, he said; it is fine to
   write that a part is ar-Raghib's, but merge, and for the whole Quran, not
   one surah. So there is one button (🧠), one list of the verses explained,
   and ONE box under each verse: the tadabbur first, then his part inside
   it, marked 📜 (js/raghib.js). Never give him a button, a panel or a list
   of his own again. */

/* The head of a verse's box, for a box that holds only his part. The same
   head as every other box: it is the same box. */
function iitwTadHeadHtml(sNum, n) {
  const sm = (typeof SURAHS !== "undefined")
    ? SURAHS.filter(function (s) { return s.n === sNum; })[0] : null;
  let h = '<div class="tad-ayah-head">🧠 <span class="en-only">Why this verse, and why these words</span>' +
          '<span class="ar-only" dir="rtl">لِمَ هذه الآية، ولِمَ هذه الألفاظ</span></div>';
  if (sm) {
    h += '<div class="tad-which">' +
         '<span class="en-only">Surah ' + sm.name + ' &middot; verse ' + n +
           '  (' + sm.n + ':' + n + ')</span>' +
         '<span class="ar-only" dir="rtl">سورة ' + sm.arabic + ' &middot; الآية ' +
           toArabicDigits(n) + '  (' + toArabicDigits(sm.n) + ':' + toArabicDigits(n) + ')</span>' +
         '</div>';
  }
  return h;
}

/* Everything that explains verse n, in ONE box: the tadabbur, and inside
   it, after it, ar-Raghib's part. A verse he explains that the tadabbur has
   not reached yet gets the box with his part alone. */
function iitwExplainAyahHtml(tad, surah, n) {
  const rgPart = (typeof iitwRaghibAyahHtml === "function") ? iitwRaghibAyahHtml(surah.n, n) : "";
  const tadHtml = tad ? iitwTadabburAyahHtml(tad, n, rgPart) : "";
  if (tadHtml || !rgPart) return tadHtml;
  return '<div class="tad-ayah tad-hidden">' + iitwTadHeadHtml(surah.n, n) + rgPart + '</div>';
}

/* A tadabbur entry may explain a passage: its `ar` holds the words of each
   verse joined by " • " (26:78-82 is one entry, five verses), and its box
   sits under the first, a.n. Every verse of the passage is explained, so
   every one is listed and counted: listing only the first made the line's
   own words — "the rest has not been written yet" — untrue of the others
   (71 such passages, 22 Dec 2026). The verses run on from a.n; checked
   against the Mushaf for every passage. */
function iitwTadPassageVerses(tad) {
  const out = [];
  ((tad && tad.data && tad.data.ayat) || []).forEach(function (a) {
    const k = String(a.ar || "").split(" \u2022 ").length;
    for (let i = 0; i < k; i++) out.push(a.n + i);
  });
  return out;
}

/* The verses explained in this surah, by the tadabbur or by ar-Raghib's
   notes, each once and in order: the one list the panel prints. Derived
   from the data, never typed. */
function iitwExplainedVerses(tad, sNum) {
  const seen = {};
  const rgv = (typeof iitwRaghibVerses === "function") ? iitwRaghibVerses(sNum) : [];
  return iitwTadPassageVerses(tad).concat(rgv)
    .filter(function (v) { if (seen[v]) return false; seen[v] = true; return true; })
    .sort(function (a, b) { return a - b; });
}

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

/* The ONE coverage line under the surah panel. "The rest has not been
   written yet" is said only where it is true: in the five surahs his tafsir
   reaches, every other verse has his own words under it, and the line says
   that instead. */
function iitwCoverageHtml(tad, surah) {
  const verses = iitwExplainedVerses(tad, surah.n);
  const rg = (typeof iitwRaghibCoverage === "function") ? iitwRaghibCoverage(surah.n) : null;
  const full = !!(rg && rg.full);
  if (!verses.length && !full) return "";
  const total = surah.verses || 0;
  const covered = verses.length >= total;
  const rest = !covered && (!tad || tad.partial);
  let en = "", ar = "";
  if (verses.length) {
    en = 'Explained so far: ' + (verses.length === 1 ? 'verse ' : 'verses ');
    ar = 'شُرح إلى الآن: ' + (verses.length === 1 ? 'الآية ' : 'الآيات ');
  }
  let h = '<div class="tad-coverage">';
  if (verses.length) {
    h += '<span class="en-only">' + en + '</span><span class="ar-only" dir="rtl">' + ar + '</span>' +
         iitwJumpListHtml(verses);
  }
  let enTail = "", arTail = "";
  if (verses.length) {
    enTail = ' of this surah — tap a number to go straight to it';
    arTail = ' من هذه السورة — انقُر الرقم ينقلك إليه';
    if (full) {
      enTail += covered ? '.' : '. The rest are not explained in plain words yet.';
      arTail += covered ? '.' : '. وما بقي لم يُشرح بكلامٍ بسيط بعد.';
    } else {
      enTail += rest ? '. The rest has not been written yet, and nothing here pretends otherwise.' : '.';
      arTail += rest ? '. وما بقي لم يُكتب بعد، وليس هنا ما يُوهم غير ذلك.' : '.';
    }
  }
  if (full) {
    const none = rg.none || [];
    enTail += ' Ar-Raghib\'s own words, in Arabic, are in the part marked 📜 under every verse of this surah' +
      (none.length ? ', except ' + (none.length > 1 ? 'verses ' : 'verse ') + none.join(', ') +
        ', on which nothing of his survives' : '') + '.';
    arTail += ' وكلامُ الراغب نفسه في الجزء المعلَّم بـ📜 تحت كلّ آيةٍ من هذه السورة' +
      (none.length ? '، إلا ' + (none.length > 1 ? 'الآيات ' : 'الآية ') +
        none.map(toArabicDigits).join('، ') + ' فلم يصلنا من كلامه عليها شيء' : '') + '.';
  }
  h += '<span class="en-only">' + enTail + '</span><span class="ar-only" dir="rtl">' + arTail + '</span>';
  return h + '</div>';
}

function iitwTadabburSurahHtml(tad, surah) {
  const d = tad.data;
  let h = '<div class="tad-surah tad-hidden" id="tadSurahPanel">';
  h += iitwConceptHtml(surah.n);

  h += '<div class="tad-surah-head">🧠 <span class="en-only">' + d.surahTitle + '</span>' +
       '<span class="ar-only" dir="rtl">' + d.surahTitleAr + '</span></div>';

  (d.surahWhy || []).forEach(function (s) {
    h += '<div class="tad-why">' +
         '<h4><span class="en-only">' + s.h + '</span><span class="ar-only" dir="rtl">' + s.hAr + '</span></h4>' +
         '<div class="en-only">' + tadPara(s.en) + '</div>' +
         '<div class="ar-only">' + tadPara(s.ar, true) + '</div>' +
         (s.ref ? '<div class="tad-ref" dir="auto">' + s.ref + '</div>' : "") +
         (s.strength ? tadBadge(s.strength) : "") +
         '</div>';
  });

  /* Ar-Raghib al-Isfahani, where he has anything on this surah: who he is
     and what his part under each verse holds — inside this panel, never a
     panel of its own. Then the ONE list of the verses explained. */
  if (typeof iitwRaghibPanelHtml === "function") h += iitwRaghibPanelHtml(surah.n);
  h += iitwCoverageHtml(tad, surah);

  h += '</div>';
  return h;
}

/* Shown when a surah has no tadabbur written yet. The button is
   drawn on every surah, so pressing it must always answer — an
   inert button is worse than an absent one. */
function iitwTadabburEmptyHtml(surah) {
  /* A surah with no verse-by-verse tadabbur may still have its main idea
     written, and that is the thing most readers want anyway. Show it, and
     only then say the verse detail is still to come. */
  const concept = iitwConceptHtml(surah.n);
  return '<div class="tad-surah tad-surah-empty tad-hidden" id="tadSurahPanel">' +
    concept +
    '<div class="tad-surah-head">🧠 <span class="en-only">' +
      (concept ? "The verse-by-verse detail is still to come" : "Tadabbur for this surah is not written yet") + '</span>' +
      '<span class="ar-only" dir="rtl">' +
      (concept ? "وأمّا تفصيل الآيات فلم يُكتب بعد" : "لم يُكتب تدبّر هذه السورة بعد") + '</span></div>' +
    '<div class="en-only"><p>This is written verse by verse and word by word — why each verse sits where it does, why a particular word was chosen over the one beside it, and which verse elsewhere in the Quran completes the thought. At that depth it is slow, and Surah ' + surah.name + ' has not been done yet.</p>' +
      '<p>Rather than show you a thin summary and call it tadabbur, this says plainly that it is not ready. Open the Quran page and the section above the surah list names every surah that is finished.</p></div>' +
    '<div class="ar-only" dir="rtl"><p>هذا يُكتب آيةً آية وكلمةً كلمة: لِمَ وقعت كلّ آيةٍ في موضعها، ولِمَ اختير لفظٌ دون الذي بجانبه، وأيُّ آيةٍ في موضعٍ آخر من القرآن تُتمّ المعنى. وهو على هذا العمق بطيء، وسورة ' + (surah.arabic || surah.name) + ' لم تُعمل بعد.</p>' +
      '<p>وبدل أن يُعرض عليك تلخيصٌ رقيقٌ يُسمّى تدبّرًا، يُقال لك صراحةً إنه لم يتمّ. وفي صدر صفحة القرآن بيانُ السور التي فُرغ منها.</p></div>' +
    (typeof iitwRaghibPanelHtml === "function" ? iitwRaghibPanelHtml(surah.n) : "") +
    iitwCoverageHtml(null, surah) +
    '</div>';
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

/* ---------- 🌱 Live this verse ----------
   The owner (28 November 2026): connect the verses "with how to implement
   the Quran in your life... if this verse talks about this, put a button if
   you want more details... go straight away to that page". Every verse the
   Quran in Your Life holds (856 of them) gets a button under its reference.
   It opens the card's "Live it" note in place, and a link to the card itself
   on its life page, where its examples and hadith are. The notes come from
   js/life-index.js, written by tools/build-life-pages.py from js/life/ — the
   same notes as the verse pages' "Live this verse" box. A verse that is not
   in the guide gets nothing: a button that opens onto nothing is a broken
   one. */
function iitwLiveCards(s, a) {
  const L = window.LIFE_INDEX;
  return (L && L.v && L.v[s + ":" + a]) || null;
}

function iitwLiveBtnHtml(s, a) {
  if (!iitwLiveCards(s, a)) return "";
  return `<div class="ayah-live"><button type="button" class="ayah-live-btn" aria-expanded="false"
      onclick="iitwToggleLive(this, ${s}, ${a})"><span class="en-only">🌱 Live this verse</span><span class="ar-only" dir="rtl">🌱 كيف تعيش هذه الآية</span></button>
      <div class="ayah-live-panel" hidden></div></div>`;
}

function iitwToggleLive(btn, s, a) {
  const box = btn.parentElement && btn.parentElement.querySelector(".ayah-live-panel");
  if (!box) return;
  const opening = box.hidden;
  if (opening && !box.innerHTML) box.innerHTML = iitwLivePanelHtml(s, a);
  box.hidden = !opening;
  btn.setAttribute("aria-expanded", opening ? "true" : "false");
}

function iitwLivePanelHtml(s, a) {
  const L = window.LIFE_INDEX;
  return (iitwLiveCards(s, a) || []).map(i => {
    const c = L.c[i];
    const sec = L.s[c[0]] || ["", c[0], c[0]];
    const m = /^(\d+):(\d+)(?:-(\d+))?$/.exec(c[1]);
    if (!m) return "";
    const href = "life/" + c[0] + ".html#v-" + m[1] + "-" + m[2];
    const joint = m[3]
      ? `<p class="ayah-live-range"><span class="en-only">Read with verses ${m[2]}–${m[3]}, as one passage.</span><span class="ar-only" dir="rtl">تُقرأ مع الآيات ${toArabicDigits(m[2])}–${toArabicDigits(m[3])} مقطعًا واحدًا.</span></p>`
      : "";
    return `<div class="ayah-live-card">
        <p class="ayah-live-sec"><span class="en-only">${sec[0]} From <a href="life/${c[0]}.html">${sec[1]}</a></span><span class="ar-only" dir="rtl">${sec[0]} من باب <a href="life/${c[0]}.html">${sec[2]}</a></span></p>
        ${joint}
        <div class="en-only"><p>${c[2]}</p></div><div class="ar-only" dir="rtl"><p>${c[3]}</p></div>
        <a class="btn btn-primary ayah-live-more" href="${href}"><span class="en-only">Examples, hadith and more →</span><span class="ar-only" dir="rtl">أمثلة وأحاديث والمزيد ←</span></a>
      </div>`;
  }).join("");
}

/* The block under one verse. Returns "" when this verse has no
   entry, so verses without tadabbur are simply left alone. */
function iitwTadabburAyahHtml(tad, n, extra) {
  const a = (tad.data.ayat || []).filter(function (x) { return x.n === n; })[0];
  /* A verse may carry a verb-form note without having a tadabbur block of its
     own — js/tadabbur-tense.js is keyed "surah:ayah" and grew separately, so
     the panel opens for either. Without this, adding a tense note to a verse
     that had no block rendered nothing at all and looked like a data error. */
  const tn = (typeof iitwTenseFor === "function") ? iitwTenseFor(tad.num, n) : null;
  if (!a && !tn) return "";
  if (!a) return iitwTenseOnlyHtml(tad, n, tn, extra);

  let h = '<div class="tad-ayah tad-hidden">';
  h += '<div class="tad-ayah-head">🧠 <span class="en-only">Why this verse, and why these words</span>' +
       '<span class="ar-only" dir="rtl">لِمَ هذه الآية، ولِمَ هذه الألفاظ</span></div>';

  /* WHICH VERSE THIS IS. The panel used to open straight into the
     explanation without ever naming the surah or the verse, so a reader deep
     inside a long surah had no anchor for what they were reading and nothing
     to quote or look up afterwards. `tad.num` carries the surah number; the
     name is read from SURAHS so it can never drift from the Quran page. */
  const surahMeta = (typeof SURAHS !== "undefined" && tad.num)
    ? SURAHS.filter(function (s) { return s.n === tad.num; })[0] : null;
  if (surahMeta) {
    h += '<div class="tad-which">' +
         '<span class="en-only">Surah ' + surahMeta.name +
           ' &middot; verse ' + n + '  (' + surahMeta.n + ':' + n + ')</span>' +
         '<span class="ar-only" dir="rtl">سورة ' + surahMeta.arabic +
           ' &middot; الآية ' + toArabicDigits(n) +
           '  (' + toArabicDigits(surahMeta.n) + ':' + toArabicDigits(n) + ')</span>' +
         '</div>';
  }

  if (a.arNote) {
    h += '<div class="tad-note-small"><span class="en-only">' + a.arNote + '</span>' +
         '<span class="ar-only" dir="rtl">' + a.arNoteAr + '</span></div>';
  }

  /* THE PLAIN SENTENCE COMES FIRST.
     It used to sit fourth, under the long explanation, the tense block and
     the misreading — so the reader who needed one ordinary sentence had to
     get through the hardest writing on the page before reaching it. Summary
     first; the detail follows, for whoever wants it. */
  if (a.plain) {
    h += '<div class="tad-plain tad-plain-first">' +
         '<div class="tad-plain-label">💬 <span class="en-only">In plain words</span>' +
           '<span class="ar-only" dir="rtl">بكلامٍ بسيط</span></div>' +
         '<div class="en-only">' + tadPara(a.plain) + '</div>' +
         '<div class="ar-only" dir="rtl">' + tadPara(a.plainAr, true) + '</div></div>';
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

  /* Ar-Raghib al-Isfahani's part of this verse, marked 📜: in the same box,
     after the tadabbur (iitwExplainAyahHtml). */
  if (extra) h += extra;

  /* Its own page (verse/<surah>-<ayah>.html, tools/build-verse-pages.py):
     the address to share, and the one search engines can list. */
  if (tad.num) {
    h += '<a class="tad-ownpage" href="verse/' + tad.num + '-' + n + '.html">' +
         '<span class="en-only">This explanation on its own page — to share or keep</span>' +
         '<span class="ar-only" dir="rtl">هذا الشرح في صفحةٍ مستقلّة — للمشاركة أو الحفظ</span></a>';
  }

  h += '</div>';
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

/* The panel for a verse that has a verb-form note and nothing else. Same
   frame as the full one so the two never look like different features. */
function iitwTenseOnlyHtml(tad, n, tn, extra) {
  let h = '<div class="tad-ayah tad-hidden">';
  h += '<div class="tad-ayah-head">🧠 <span class="en-only">Why this verse, and why these words</span>' +
       '<span class="ar-only" dir="rtl">لِمَ هذه الآية، ولِمَ هذه الألفاظ</span></div>';
  const sm = (typeof SURAHS !== "undefined" && tad.num)
    ? SURAHS.filter(function (s) { return s.n === tad.num; })[0] : null;
  if (sm) {
    h += '<div class="tad-which">' +
         '<span class="en-only">Surah ' + sm.name + ' &middot; verse ' + n +
           '  (' + sm.n + ':' + n + ')</span>' +
         '<span class="ar-only" dir="rtl">سورة ' + sm.arabic + ' &middot; الآية ' +
           toArabicDigits(n) + '  (' + toArabicDigits(sm.n) + ':' + toArabicDigits(n) + ')</span>' +
         '</div>';
  }
  h += iitwTenseBlockHtml(tn) + (extra || "") + '</div>';
  return h;
}

/* Jump from the coverage list to the verse itself.

   It must OPEN the tadabbur blocks first, not just scroll: the blocks
   carry .tad-hidden until the button is pressed, so scrolling to a
   verse while they are hidden lands the reader on the bare ayah with
   nothing under it — which looks exactly like the bug this is meant
   to fix. Reuses the flash that save-my-place already uses, so the
   eye lands on the right verse rather than somewhere near it. */
function iitwJumpToTadabburVerse(n) {
  if (!window._tadOpen) iitwToggleTadabbur();
  const el = document.getElementById("ayah-" + n);
  if (!el) return;
  /* Instant, not smooth, in a surah with ar-Raghib's notes: they arrive in
     parts as their verses come near the screen, and each part filled in
     behind a smooth scroll cut it short (measured: the jump to 2:130 stopped
     8,700px above it). rgFillPart (js/raghib.js) then keeps the verse where
     it is while the parts above it fill in. The verse lands just under the
     reader's sticky title bar, measured, since its height changes with the
     screen (117px on a laptop). */
  const rg = window._openSurah && typeof iitwRaghibFor === "function" && iitwRaghibFor(window._openSurah.n);
  const scroller = el.closest(".modal");
  if (rg && scroller) {
    const bar = scroller.querySelector(".modal-header");
    const below = (bar ? bar.getBoundingClientRect().height : 0) + 10;
    scroller.scrollTop += el.getBoundingClientRect().top - scroller.getBoundingClientRect().top - below;
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  el.classList.add("ayah-flash");
  setTimeout(function () { el.classList.remove("ayah-flash"); }, 2200);
}

/* One button shows and hides every tadabbur block in the open
   surah, including the surah panel. */
function iitwResetStoryState() { window._storyOpen = false; }

function iitwToggleTadabbur() {
  const open = !window._tadOpen;
  window._tadOpen = open;

  document.querySelectorAll(
    /* NOT .story-panel and NOT .mir-panel. They carry .tad-surah for
       their styling, but they belong to their own buttons. Before this
       they were dragged open and shut by the Tadabbur button, so the
       three buttons fought and their flags desynced from the screen. */
    "#modalBody .tad-surah:not(.story-panel):not(.mir-panel), #modalBody .tad-ayah")
    .forEach(function (el) { el.classList.toggle("tad-hidden", !open); });

  /* Ar-Raghib's part of each box: from the first opening on, his notes are
     fetched part by part as their verses come near the screen. */
  if (open && window._openSurah && typeof iitwRaghibStart === "function") {
    iitwRaghibStart(window._openSurah.n);
  }

  /* The label is rebuilt as .en-only / .ar-only spans rather than as one
     string with the Arabic appended. Written as a single string it showed
     "🧠 Tadabbur — تدبّر" in Arabic mode, leaking the English word onto an
     Arabic page. */
  if (open) iitwRevealPanel(document.getElementById("tadSurahPanel") ||
                            document.querySelector("#modalBody .tad-ayah"));
  const btn = document.getElementById("rqTadBtn");
  if (btn) {
    btn.classList.toggle("armed", open);
    btn.innerHTML =
      '<span class="en-only">🧠 ' + (open ? "Hide Tadabbur" : "Tadabbur") + '</span>' +
      '<span class="ar-only" dir="rtl" style="font-family:\'Amiri\',serif;">🧠 ' +
        (open ? "إخفاء التدبّر" : "تدبّر") + '</span>';
  }

  /* Newly revealed markup has to be translated, or it renders in
     English while the page is in Arabic. */
  if (open && window.applyI18n) window.applyI18n();
}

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

  /* Which surahs are covered — derived from the data, so adding a
     surah to tadabbur.js is enough to list it here. */
  const nums = (typeof iitwTadabburSurahs === "function") ? iitwTadabburSurahs() : [];
  const names = nums.map(function (n) {
    const s = (typeof SURAHS !== "undefined") ? SURAHS.filter(function (x) { return x.n === n; })[0] : null;
    return s ? (n + ". " + s.name) : String(n);
  });
  const namesAr = nums.map(function (n) {
    const s = (typeof SURAHS !== "undefined") ? SURAHS.filter(function (x) { return x.n === n; })[0] : null;
    return s ? (toArabicDigits(n) + ". " + (s.arabic || s.name)) : toArabicDigits(n);
  });

  /* HOW MANY VERSES, not how many surahs.

     This box used to list every covered surah by name. That was right when a
     handful were done; with all 114 covered it printed a wall of 114 names
     that nobody reads, and the line "the button only appears on a surah that
     has it" had stopped meaning anything.

     What is still worth reporting is the DEPTH, because that is what keeps
     growing. Counted from the data - an entry may explain a run of verses, so
     the run length is read from the separator used to join a span - and never
     typed, so it cannot drift from the file the way the home page numbers
     did. */
  const totalSurahs = (typeof SURAHS !== "undefined") ? SURAHS.length : 114;
  /* The number of verses explained, and the fewest in any one surah (so
     "at least N in every surah" is measured rather than asserted), are
     counted by the same function that prints each surah's list: the
     tadabbur's verses, every verse of a passage, and ar-Raghib's notes, each
     verse once. Summing the lists gives this number — it cannot say one
     thing here and another inside a surah. */
  let verseCount = 0, fewest = Infinity;
  if (typeof TADABBUR !== "undefined") {
    Object.keys(TADABBUR).forEach(function (k) {
      const v = iitwExplainedVerses(iitwTadabburFor(+k), +k).length;
      verseCount += v;
      if (v < fewest) fewest = v;
    });
  }
  const allCovered = nums.length >= totalSurahs;
  if (!isFinite(fewest)) fewest = 0;

  const enWhere = allCovered
    ? 'open any surah in the list below and press the <strong>🧠 Tadabbur</strong> button beside Stop. ' +
      '<strong>Every one of the ' + totalSurahs + ' surahs has it</strong> — ' + verseCount +
      ' verses explained, at least ' + fewest + ' in every surah. Inside each surah, a line names ' +
      'exactly which of its verses are written, and those numbers are buttons that take you ' +
      'straight there.'
    : 'open any surah in the list below and press the <strong>🧠 Tadabbur</strong> button beside Stop. ' +
      'It is written so far for ' + names.join(" · ") +
      ' — and the button only appears on a surah that has it.';

  const arWhere = allCovered
    ? 'افتح أيّ سورةٍ من القائمة أدناه واضغط زرّ <strong>🧠 تدبّر</strong> بجانب زرّ الإيقاف. ' +
      '<strong>وقد كُتب لكلّ سورةٍ من السور الـ' + toArabicDigits(totalSurahs) + '</strong> — ' +
      arCountAyah(verseCount) + ' مشروحة، وأقلُّ سورةٍ فيها ' + arCountAyah(fewest) +
      '. وفي كلّ سورةٍ سطرٌ يُبيّن أيّ آياتها كُتبت، وأرقامُه أزرارٌ تنقلك إليها.'
    : 'افتح أيّ سورةٍ من القائمة أدناه واضغط زرّ <strong>🧠 تدبّر</strong> بجانب زرّ الإيقاف. وقد كُتب إلى الآن لِ' +
      namesAr.join(" · ") + '، ولا يظهر الزرّ إلا على سورةٍ كُتب لها.';

  const coveredHtml = '<div class="tad-covered">' +
       '<div class="en-only"><strong>How to use it:</strong> ' + enWhere +
         ' The Quran is 6,236 verses and this is done verse by verse and word by word, so the depth keeps growing rather than arriving finished.</div>' +
       '<div class="ar-only" dir="rtl"><strong>كيف تستعمله:</strong> ' + arWhere +
         ' والقرآن ستّة آلافٍ ومئتان وستٌّ وثلاثون آية، وهذا يُكتب آيةً آية وكلمةً كلمة، فالعمقُ ينمو ولا يأتي تامًّا.</div></div>';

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
