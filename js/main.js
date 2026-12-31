/* ============================================
   Live by the Quran — Shared Site Behaviour
   ============================================ */

/* ---------- Staff sign-in that survives leaving the page ----------
   This used to live in sessionStorage, which is per-tab and dies with it. So
   opening a video link, or coming back to the dashboard later, meant signing in
   again and losing everything that had been typed. It is kept in localStorage
   now, with a deliberate expiry so a shared computer is not left open forever. */
/* >>> js/count.js — the parts between these marks are copied into js/count.js
   by tools/build-lang-pages.py, for the pages in the ten other languages */
const IITW_STAFF_KEY = "iitw-staff-session";
const IITW_STAFF_HOURS = 12;
/* <<< js/count.js */

function iitwStaffLogin(user) {
  try {
    localStorage.setItem(IITW_STAFF_KEY, JSON.stringify({ user, at: Date.now() }));
  } catch (e) {}
  // Kept in step with the old keys so nothing else in the site breaks.
  try {
    sessionStorage.setItem("islamIsTheWayStaff", "true");
    sessionStorage.setItem("islamIsTheWayStaffUser", user);
  } catch (e) {}
}

function iitwStaffUser() {
  try {
    const raw = localStorage.getItem(IITW_STAFF_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.user && Date.now() - s.at < IITW_STAFF_HOURS * 3600e3) {
        // Refresh the clock so an active session does not expire mid-task.
        localStorage.setItem(IITW_STAFF_KEY, JSON.stringify({ user: s.user, at: Date.now() }));
        return s.user;
      }
      localStorage.removeItem(IITW_STAFF_KEY);
    }
  } catch (e) {}
  // Fall back to an older tab that signed in before this change.
  try {
    return sessionStorage.getItem("islamIsTheWayStaff") === "true"
      ? sessionStorage.getItem("islamIsTheWayStaffUser") : null;
  } catch (e) { return null; }
}

function iitwStaffLogout() {
  try { localStorage.removeItem(IITW_STAFF_KEY); } catch (e) {}
  try {
    sessionStorage.removeItem("islamIsTheWayStaff");
    sessionStorage.removeItem("islamIsTheWayStaffUser");
  } catch (e) {}
  /* The key that reads visitors' messages (IITW_MSG_KEY, below) stops
     working too, on this device and in the database. */
  try {
    const k = JSON.parse(localStorage.getItem("lbq-staff-key") || "null");
    localStorage.removeItem("lbq-staff-key");
    if (k && k.key && navigator.sendBeacon) navigator.sendBeacon(IITW_CLOUD.rpc("lbq_staff_close"), k.key);
  } catch (e) {}
}

/* ---------- Recommended recitations: one shared video parser ----------
   Used by BOTH the staff preview and the home page, deliberately. If the two
   parsed a link differently, the admin could approve one video and publish
   another — so there is exactly one implementation. */
function iitwParseVideo(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;

  // youtu.be/ID · youtube.com/watch?v=ID · /shorts/ID · /embed/ID · /live/ID
  const yt = raw.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) {
    const id = yt[1];
    return {
      kind: "youtube",
      id,
      // A Shorts link is a tall video, so the card is made tall to match.
      vertical: /youtube\.com\/shorts\//i.test(raw),
      /* nocookie: no tracking cookie before play. rel=0: no unrelated videos
         suggested afterwards on a site about the Quran. modestbranding and
         iv_load_policy strip the title bar and the annotation overlay, so the
         card reads as a video on this site rather than a YouTube page. The
         logo in the control bar cannot be removed — that is YouTube's. */
      embed: "https://www.youtube-nocookie.com/embed/" + id +
             "?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&color=white",
      /* maxres is sharp when it exists; the caller falls back to hq on error.
         A Short never has one, so asking for it cost every visitor a 404 in
         the console before the fallback loaded — a Short asks for hq first. */
      thumb: "https://i.ytimg.com/vi/" + id + (/youtube\.com\/shorts\//i.test(raw) ? "/hqdefault.jpg" : "/maxresdefault.jpg"),
      thumbFallback: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
      watch: "https://www.youtube.com/watch?v=" + id
    };
  }

  if (/^https?:\/\//i.test(raw) && /\.(mp4|webm|ogg|ogv|m4v)(\?.*)?$/i.test(raw)) {
    return { kind: "file", id: raw, vertical: false, embed: raw, thumb: "", thumbFallback: "", watch: raw };
  }
  return null;
}

/* ---------- Reading what a video says about itself ----------
   YouTube's oEmbed endpoint is free, needs no key and allows cross-origin
   requests. It returns the video's own title and channel name. It does NOT
   describe the content — so everything derived from it is offered to the admin
   as a suggestion to accept or overwrite, never written silently. */
async function iitwFetchVideoInfo(url) {
  const v = iitwParseVideo(url);
  if (!v || v.kind !== "youtube") return null;
  try {
    const r = await fetch("https://www.youtube.com/oembed?format=json&url=" +
      encodeURIComponent("https://www.youtube.com/watch?v=" + v.id));
    if (!r.ok) return null;
    const j = await r.json();
    return { title: j.title || "", author: j.author_name || "" };
  } catch (e) { return null; }
}

/* ---------- Recognising which surah a title names ----------
   This was wrong before, and wrong in the worst way: it matched surah names as
   substrings of the whole title with the spaces removed, so "Sad recitation
   that made everyone cry" was reported as Surah Sad. Names are now matched as
   WHOLE WORDS, and 36 of the 114 are short enough to collide with ordinary
   words (Sad, Nuh, Hud, Qaf, Tin, Fil, Asr, Nas, Nur, Rum, Fath, Layl…), so
   those are only accepted when the title actually says "Surah" before them.
   When nothing is certain, nothing is suggested. */

/* ---------- Finding a verse from the words themselves ----------
   Recitation clips are very often titled with the opening words of the verse
   rather than the surah — "خذوه فغلوه | محمد اللحيدان" names no surah at all.
   Looking only for surah names found nothing and left the owner to look
   everything up by hand. So the whole Quran is fetched once and searched: if
   the title quotes the verse, the surah AND the exact ayah number come back. */
let _iitwQuran = null;
let _iitwQuranPromise = null;

function iitwNormQuran(s) {
  return String(s || "")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")   // harakat, waqf marks
    .replace(/[أإآٱ]/g, "ا")            // hamza forms -> alif
    .replace(/ى/g, "ي").replace(/ة/g, "ه")   // alif maqsura, ta marbuta
    .replace(/[^ء-ي ]/g, " ")
    .replace(/\s+/g, " ").trim();
}

async function iitwLoadQuran() {
  if (_iitwQuran) return _iitwQuran;
  if (_iitwQuranPromise) return _iitwQuranPromise;
  _iitwQuranPromise = (async () => {
    try {
      const r = await fetch("https://api.alquran.cloud/v1/quran/quran-simple");
      const j = await r.json();
      if (j.code !== 200) throw new Error("no quran");
      const out = [];
      j.data.surahs.forEach(su => {
        su.ayahs.forEach(a => {
          out.push({
            s: su.number, sName: su.englishName,
            // "سُورَةُ الحَاقَّةِ" -> "الحاقة": drop the word and the harakat.
            sAr: su.name.replace(/^سُورَةُ\s*/, "").replace(/[ؐ-ًؚ-ٰٟۖ-ۭ]/g, ""),
            a: a.numberInSurah, norm: iitwNormQuran(a.text), text: a.text
          });
        });
      });
      _iitwQuran = out;
      return out;
    } catch (e) { _iitwQuranPromise = null; return null; }
  })();
  return _iitwQuranPromise;
}

/* Pull the Arabic phrases out of a video title, longest first, and look each
   one up. The longest phrase that lands on exactly one verse wins — a short
   common phrase that appears in many verses is not evidence of anything. */
async function iitwFindVerseFromText(text) {
  const quran = await iitwLoadQuran();
  if (!quran) return null;

  // Titles usually read "<verse words> | <reciter>". Try each part.
  const parts = String(text || "").split(/[|｜\-–—•·:،]/).map(p => iitwNormQuran(p)).filter(p => p);
  const candidates = [];
  parts.forEach(p => {
    const words = p.split(" ").filter(w => w.length > 1);
    // Every run of words, longest first.
    for (let len = Math.min(words.length, 8); len >= 2; len--) {
      for (let i = 0; i + len <= words.length; i++) {
        candidates.push(words.slice(i, i + len).join(" "));
      }
    }
  });
  candidates.sort((a, b) => b.length - a.length);

  for (const q of candidates) {
    if (q.length < 8) continue;                 // too short to be distinctive
    const hits = quran.filter(v => v.norm.indexOf(q) !== -1);
    if (hits.length === 1) {
      return { surah: hits[0].s, surahName: hits[0].sName, surahAr: hits[0].sAr,
               ayah: hits[0].a, arabic: hits[0].text, matched: q, exact: true };
    }
    if (hits.length > 1 && hits.length <= 4) {
      // Same words in a few places — report the first and say it is not certain.
      return { surah: hits[0].s, surahName: hits[0].sName, surahAr: hits[0].sAr,
               ayah: hits[0].a, arabic: hits[0].text, matched: q, exact: false,
               alsoIn: hits.slice(1).map(h => h.s + ":" + h.a) };
    }
  }
  return null;
}

/* The reciter is usually after the separator: "خذوه فغلوه | محمد اللحيدان".
   The channel name is often the page, not the person, so this is preferred. */
function iitwReciterFromTitle(title) {
  const parts = String(title || "").split(/[|｜]/).map(p => p.trim()).filter(Boolean);
  if (parts.length < 2) return "";
  const last = parts[parts.length - 1];
  // A name, not a sentence: a few words, mostly Arabic letters.
  const words = last.split(/\s+/);
  if (words.length > 5) return "";
  if (!/[ء-ي]/.test(last) && !/[A-Za-z]/.test(last)) return "";
  return last.replace(/^(الشيخ|القارئ|قراءة|تلاوة|بصوت)\s+/, "").trim();
}

// Common spellings people actually type. Without these, "Yaseen" found nothing.
const IITW_SURAH_ALIASES = {
  1:["fatiha","fatihah","faatiha"], 2:["baqara","baqarah","bakara","baqrah"],
  3:["imran","ali imran","aal imran","al imran"], 4:["nisa","nisaa"],
  5:["maida","maidah","maaida"], 6:["anam","anaam"], 7:["araf","aaraf"],
  8:["anfal"], 9:["tawba","tawbah","tauba","taubah","baraah"], 10:["yunus","younus"],
  11:["hud","hood"], 12:["yusuf","yousuf","yousef","yusof"], 13:["rad","raad"],
  14:["ibrahim","ibraheem"], 15:["hijr"], 16:["nahl"], 17:["isra","israa","bani israil"],
  18:["kahf","kahaf"], 19:["maryam","mariam","maryem"], 20:["taha","ta ha"],
  21:["anbiya","anbiyaa"], 22:["hajj"], 23:["muminun","mominoon","muminoon"],
  24:["nur","noor"], 25:["furqan","furqaan"], 26:["shuara","shuaraa"], 27:["naml"],
  28:["qasas"], 29:["ankabut","ankaboot"], 30:["rum","room"], 31:["luqman","luqmaan"],
  32:["sajda","sajdah"], 33:["ahzab","ahzaab"], 34:["saba"], 35:["fatir"],
  36:["yasin","ya sin","yaseen","yaaseen","yasseen"], 37:["saffat","saaffat"],
  38:["sad","saad"], 39:["zumar"], 40:["ghafir","mumin","momin"],
  41:["fussilat","fusilat"], 42:["shura","shoora"], 43:["zukhruf"], 44:["dukhan"],
  45:["jathiya","jathiyah"], 46:["ahqaf"], 47:["muhammad"], 48:["fath","fatah"],
  49:["hujurat","hujuraat"], 50:["qaf","qaaf"], 51:["dhariyat","zariyat"],
  52:["tur","toor"], 53:["najm"], 54:["qamar"], 55:["rahman","rehman","rahmaan"],
  56:["waqia","waqiah","waqiya","waaqia"], 57:["hadid","hadeed"], 58:["mujadila","mujadala"],
  59:["hashr"], 60:["mumtahina","mumtahanah"], 61:["saff"], 62:["jumua","jumuah","juma"],
  63:["munafiqun","munafiqoon"], 64:["taghabun"], 65:["talaq"], 66:["tahrim"],
  67:["mulk"], 68:["qalam"], 69:["haqqa","haqqah","haaqqa"], 70:["maarij","maaarij"],
  71:["nuh","nooh","noah"], 72:["jinn"], 73:["muzzammil","muzammil"],
  74:["muddaththir","muddathir","mudathir"], 75:["qiyama","qiyamah","qiyamat"],
  76:["insan","dahr"], 77:["mursalat"], 78:["naba","nabaa"], 79:["naziat","naziaat"],
  80:["abasa"], 81:["takwir"], 82:["infitar"], 83:["mutaffifin","tatfif"],
  84:["inshiqaq"], 85:["buruj","burooj"], 86:["tariq","taariq"], 87:["ala","aala"],
  88:["ghashiya","ghashiyah"], 89:["fajr"], 90:["balad"], 91:["shams"],
  92:["layl","lail","lail"], 93:["duha","dhuha"], 94:["sharh","inshirah","alam nashrah"],
  95:["tin","teen"], 96:["alaq","alaqq"], 97:["qadr","qadar"], 98:["bayyina","bayyinah"],
  99:["zalzala","zalzalah","zilzal"], 100:["adiyat","aadiyat"], 101:["qaria","qariah"],
  102:["takathur"], 103:["asr"], 104:["humaza","humazah"], 105:["fil","feel"],
  106:["quraysh","quraish"], 107:["maun","maaun"], 108:["kawthar","kauthar"],
  109:["kafirun","kafiroon"], 110:["nasr"], 111:["masad","lahab"],
  112:["ikhlas","ikhlaas","tawhid"], 113:["falaq"], 114:["nas","naas"]
};

// Words that mean "the following words are a surah name".
const IITW_SURAH_MARKER = /^(surah|surat|surah|sura|suratul|surahs|سورة|سوره|سورت|السورة)$/i;

function iitwNormWord(s) {
  let t = String(s || "").toLowerCase()
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")                       // Arabic harakat + tatweel
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^a-zء-ي ]+/g, " ")
    .replace(/\s+/g, " ").trim();
  // Drop the definite article, English transliterated or Arabic.
  t = t.replace(/^(al|ash|as|ar|an|at|ad|az|adh|ath|el)\s+/, "");
  t = t.replace(/^ال/, "");
  return t;
}

// Split a title into comparable words, keeping Arabic and Latin separately.
function iitwWords(text) {
  return String(text || "")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
    .split(/[^A-Za-zء-ي]+/)
    .filter(Boolean);
}

let _iitwSurahIndex = null;
function iitwSurahIndex() {
  if (_iitwSurahIndex || typeof SURAHS === "undefined") return _iitwSurahIndex;
  const map = new Map();
  const add = (key, s) => {
    const k = iitwNormWord(key);
    if (!k) return;
    if (!map.has(k)) map.set(k, s);
  };
  SURAHS.forEach(s => {
    add(s.name, s);
    add(s.arabic, s);
    (IITW_SURAH_ALIASES[s.n] || []).forEach(a => add(a, s));
  });
  _iitwSurahIndex = map;
  return map;
}

/* Surahs named after a person, a people or an everyday word. On their own these
   are not evidence of anything — "Maryam Hospital charity appeal" is not a
   recitation of Surah Maryam — so they also need the word "Surah" in front. */
const IITW_NEEDS_MARKER = new Set([3,10,11,12,14,19,31,34,40,47,71,76,87,94,106,112]);

/* A name is "weak" when it is short enough, or common enough, to appear in an
   ordinary sentence. Weak names count only when the title says "Surah" first. */
function iitwIsWeakName(key, surahNum) {
  if (IITW_NEEDS_MARKER.has(surahNum)) return true;
  return key.replace(/\s/g, "").length <= 4;
}

/* Returns { n, name, arabic, confident, ambiguous } or null.
   `confident` means the title said "Surah <name>" outright. */
function iitwDetectSurah(text) {
  const index = iitwSurahIndex();
  if (!index || !text) return null;
  const words = iitwWords(text);
  const found = [];

  for (let i = 0; i < words.length; i++) {
    const markerBefore = i > 0 && IITW_SURAH_MARKER.test(words[i - 1]);
    // Try the longest phrase first: three words, then two, then one.
    for (let len = 3; len >= 1; len--) {
      if (i + len > words.length) continue;
      const phrase = words.slice(i, i + len).join(" ");
      const key = iitwNormWord(phrase);
      if (!key) continue;
      const hit = index.get(key);
      if (!hit) continue;
      const weak = iitwIsWeakName(key, hit.n);
      // A short name only counts when the title actually says "Surah" first.
      if (weak && !markerBefore) continue;
      found.push({ n: hit.n, name: hit.name, arabic: hit.arabic, meaning: hit.meaning,
                   confident: markerBefore, at: i });
      i += len - 1;
      break;
    }
  }

  if (!found.length) return null;
  const distinct = [...new Set(found.map(f => f.n))];
  // Prefer one the title explicitly labelled "Surah …".
  const best = found.find(f => f.confident) || found[0];
  return { ...best, ambiguous: distinct.length > 1,
           alsoFound: distinct.filter(n => n !== best.n) };
}

// "29-33", "29 - 33", "الآيات 29 إلى 33", "verses 29 to 33", or a single number.
function iitwDetectAyahs(text) {
  const t = String(text || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  let m = t.match(/(\d{1,3})\s*(?:-|–|—|to|إلى|الى)\s*(\d{1,3})/);
  if (m) return { from: +m[1], to: +m[2] };
  m = t.match(/(?:ayah?|ayat|verse[s]?|الآيات|الآية|اية|آية)\s*[:\-]?\s*(\d{1,3})/i);
  if (m) return { from: +m[1], to: +m[1] };
  return null;
}

/* ---------- Suggested notes for the listener ----------
   Grouped by what the surah is about, so the admin gets a sensible starting
   point instead of a blank box. These are gentle reminders for reflection,
   never rulings — the same standard as the rest of the site. */
const IITW_NOTE_THEMES = [
  {
    // The Hour, the Reckoning, Paradise and the Fire
    surahs: [56,69,75,77,78,79,80,81,82,83,84,88,99,100,101,102,104],
    notes: [
      { en: "Listen slowly, then read the whole surah — it describes the Day of Judgement from beginning to end.",
        ar: "استمع بتأنٍّ ثم اقرأ السورة كاملة، فهي تصف يوم القيامة من أوله إلى آخره." },
      { en: "A reminder to guard your time: none of us knows when our own hour will come.",
        ar: "تذكير بحفظ الوقت، فما منّا أحد يعلم متى تأتيه ساعته." },
      { en: "Let these verses move you to leave what you fear would harm you on that Day.",
        ar: "لتحملك هذه الآيات على ترك ما تخشى أن يضرّك في ذلك اليوم." }
    ]
  },
  {
    // Mercy, relief, hope
    surahs: [55,93,94,105,106,108,110],
    notes: [
      { en: "A reminder of how much has been given to us, and how little we stop to notice it.",
        ar: "تذكير بعظيم ما أُعطينا، وقلّة وقوفنا عنده شكراً." },
      { en: "If you are going through something hard, sit with these verses — relief is promised after difficulty.",
        ar: "إن كنت تمرّ بضيق فاجلس مع هذه الآيات، فإنّ مع العسر يسراً." }
    ]
  },
  {
    // Tawhid and sincerity
    surahs: [1,109,112],
    notes: [
      { en: "Short, and the whole of belief rests on it. Repeat it until the meaning settles in the heart.",
        ar: "قصيرة، وعليها يقوم أصل الاعتقاد. ردّدها حتى يستقرّ المعنى في القلب." }
    ]
  },
  {
    // Refuge and protection
    surahs: [113,114],
    notes: [
      { en: "Recite these morning and evening, and before sleeping, as the Prophet ﷺ did.",
        ar: "اقرأها صباحاً ومساءً وقبل النوم، كما كان النبي ﷺ يفعل." }
    ]
  },
  {
    // The stories of the Prophets
    surahs: [11,12,14,18,19,21,26,28,37,71],
    notes: [
      { en: "A story told for those who came after — read it looking for what it asks of you.",
        ar: "قصّة سيقت لمن بعدهم، فاقرأها متأملاً ما تطلبه منك." },
      { en: "Patience is the thread running through this passage. Notice how long it was tested.",
        ar: "الصبر هو الخيط الجامع في هذه الآيات، وانظر كم طال الابتلاء." }
    ]
  }
];

const IITW_NOTE_GENERAL = [
  { en: "Listen with an unhurried heart, then read the passage within its full surah.",
    ar: "استمع بقلبٍ حاضر، ثم اقرأ الآيات في سياق سورتها كاملة." },
  { en: "Beautiful recitation is a door — the aim is to understand and act, not only to be moved.",
    ar: "حُسن التلاوة بابٌ، والمقصود الفهم والعمل لا مجرّد التأثر." }
];

/* Suggested TITLES, by the same themes. The title says what the verses are
   about, so it is drawn from the same grouping as the notes. */
const IITW_TITLE_THEMES = [
  { surahs: [56,69,75,77,78,79,80,81,82,83,84,88,99,100,101,102,104],
    titles: [
      { en: "The verses that describe the Day of Judgement", ar: "آيات تصف يوم القيامة" },
      { en: "A warning that shakes the heart", ar: "تحذير يهزّ القلب" },
      { en: "When the earth gives up what it holds", ar: "حين تُخرج الأرض أثقالها" }
    ] },
  { surahs: [55,93,94,105,106,108,110],
    titles: [
      { en: "Which of the favours of your Lord will you deny?", ar: "فبأيِّ آلاء ربكما تكذبان" },
      { en: "Mercy after hardship", ar: "الرحمة بعد الشدة" }
    ] },
  { surahs: [1,109,112],
    titles: [
      { en: "The heart of belief in a few short verses", ar: "أصل الاعتقاد في آياتٍ قصيرة" }
    ] },
  { surahs: [113,114],
    titles: [
      { en: "Seeking refuge with Allah", ar: "الاستعاذة بالله" }
    ] },
  { surahs: [11,12,14,18,19,21,26,28,37,71],
    titles: [
      { en: "A story of patience told for those who came after", ar: "قصة صبرٍ سيقت لمن بعدهم" },
      { en: "How the Prophets were tested", ar: "كيف ابتُلي الأنبياء" }
    ] }
];
const IITW_TITLE_GENERAL = [
  { en: "A recitation worth stopping for", ar: "تلاوة تستحق الوقوف عندها" },
  { en: "Verses to listen to slowly", ar: "آيات تُسمَع على مهل" }
];

function iitwSuggestTitles(surahNum, surahName, surahAr) {
  const n = parseInt(surahNum, 10);
  const themed = IITW_TITLE_THEMES.filter(t => t.surahs.includes(n)).flatMap(t => t.titles);
  const named = (surahName && surahAr)
    ? [{ en: "From Surah " + surahName, ar: "من سورة " + surahAr }]
    : [];
  return named.concat(themed, IITW_TITLE_GENERAL);
}

function iitwSuggestNotes(surahNum) {
  const n = parseInt(surahNum, 10);
  const themed = IITW_NOTE_THEMES.filter(t => t.surahs.includes(n)).flatMap(t => t.notes);
  return themed.concat(IITW_NOTE_GENERAL);
}

/* ---------- Translate one line, for the dashboard's speak-once fields ----
   Uses the same free MyMemory service the meeting captions use. It is machine
   translation: good enough to save typing, NOT good enough to publish
   unchecked. Anything it produces is flagged in the UI for review. */
async function iitwTranslate(text, from, to) {
  const s = String(text || "").trim();
  if (!s) return "";
  try {
    const r = await fetch("https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(s.slice(0, 480)) + "&langpair=" + from + "|" + to);
    if (!r.ok) return "";
    const j = await r.json();
    const out = j && j.responseData && j.responseData.translatedText;
    if (!out || /MYMEMORY WARNING|INVALID/i.test(out)) return "";
    return out;
  } catch (e) { return ""; }
}

// Which language was actually spoken, judged from the script that came back.
function iitwIsArabicText(s) {
  return /[؀-ۿ]/.test(String(s || ""));
}

// Text from the dashboard is escaped before it ever reaches innerHTML.
function iitwEsc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// "Al-Haqqah 69:29-33" — built from whatever fields are filled in.
// No "Surah" prefix: the field also carries titles that are not surah names.
function iitwRecitationRef(r) {
  const name = r.surah ? String(r.surah) : "";
  const num = r.surahNum ? String(r.surahNum) : "";
  const from = r.ayahFrom ? String(r.ayahFrom) : "";
  const to = r.ayahTo && String(r.ayahTo) !== from ? "-" + r.ayahTo : "";
  const cite = num && from ? " " + num + ":" + from + to : (from ? " — verses " + from + to.replace("-", "–") : "");
  return (name + cite).trim();
}
/* Only shown when the Arabic name was actually given — a Latin name sitting
   on the Arabic line reads badly, so no Arabic name means no Arabic line. */
function iitwRecitationRefAr(r) {
  if (!r.surahAr) return "";
  const ar = n => String(n).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[+d]);
  const name = String(r.surahAr);
  const from = r.ayahFrom ? String(r.ayahFrom) : "";
  if (!from) return name;
  const single = !r.ayahTo || String(r.ayahTo) === from;
  return name + (single ? " — الآية " + ar(from) : " — الآيات " + ar(from) + "-" + ar(r.ayahTo));
}

/* ---------- The counting service — ONE place ----------
   Visits are counted by a free public counter service: the block below adds
   one (hit), and the staff panel (staff.html) reads the numbers back (get).
   Both build their addresses HERE, so moving to another service is a change
   to this object and nothing else.

   abacus.jasoncameron.dev counted until 19 November 2026, when it went down
   (every request hung ~50 s, then answered 500) and stayed down. Since 20
   November 2026: countapi.mileshilliard.com — no account, answers browser
   requests from this site, {"value": N}, and 404 "Key not found" for a
   counter never hit. It has no namespaces, so every key carries the prefix.
   The old numbers stay on abacus; see PART 44 of the handoff. */
/* >>> js/count.js — the parts between these marks are copied into js/count.js */
const IITW_COUNTER = {
  host: "countapi.mileshilliard.com",
  since: "2026-11-20",
  prefix: "iitw-islamistheway-2026-",
  hit(key) { return "https://countapi.mileshilliard.com/api/v1/hit/" + this.prefix + encodeURIComponent(key); },
  get(key) { return "https://countapi.mileshilliard.com/api/v1/get/" + this.prefix + encodeURIComponent(key); }
};
/* <<< js/count.js */

/* ---------- Anonymous visit analytics ----------
   Counts visits, and how many visits opened each page, using the counting
   service above. No personal data is collected. The numbers are read back
   only inside the admin analytics panel. Everything is wrapped in try/catch
   so a counter outage can never break the site.

   WHAT A NUMBER MEANS. A visit is one browser session. It counts ONCE in the
   total, and once on each page it opens: reloading a page, or coming back to
   it in the same visit, adds nothing. The reader's surahs are counted the
   same way (iitwCountOnce, called by quran.js as each surah opens).

   THREE THINGS MADE THE NUMBERS UNTRUE, and are gone (28 November 2026; the
   owner called the panel "delusional"):
     - MENU CLICKS were counted as well, under "Sections clicked". Every
       click also opened a page, already counted under "Pages opened" — so
       "Hadith 9" and "Hadith 1" were the same visits, not ten. The menu is
       not counted any more: one number per page.
     - ROBOTS. A search engine reads a page by running it in a browser, and
       its readings counted as people. They are recognised by their own
       name (IITW_NOT_A_PERSON) or by being a driven browser
       (navigator.webdriver), and are not counted.
     - THE STAFF. Checking the site while signed in to the dashboard counted
       as a visitor. Nothing is counted on a device where a staff member is
       signed in, and the sign-in and dashboard pages are never counted. */
/* Plain names only — none holds a character a pattern treats specially, so
   they are joined as they are. A name that is also part of an ordinary
   browser's name (Sogou's browser, Telegram's or LinkedIn's in-app browser)
   is left out: those are people. */
/* >>> js/count.js — the parts between these marks are copied into js/count.js */
const IITW_NOT_A_PERSON = new RegExp([
  "googlebot", "google-inspectiontool", "googleother", "google-extended", "adsbot", "mediapartners",
  "apis-google", "feedfetcher", "storebot-google", "bingbot", "bingpreview", "msnbot", "adidxbot",
  "slurp", "duckduckbot", "duckassistbot", "baiduspider", "yandexbot", "yandexrenderresourcesbot",
  "exabot", "facebookexternalhit", "facebot", "meta-externalagent", "meta-externalfetcher",
  "ia_archiver", "applebot", "petalbot", "semrushbot", "ahrefsbot", "mj12bot", "dotbot", "rogerbot",
  "seznambot", "qwantbot", "ccbot", "gptbot", "chatgpt-user", "oai-searchbot", "claudebot",
  "claude-searchbot", "claude-user", "perplexitybot", "bytespider", "amazonbot", "twitterbot",
  "linkedinbot", "telegrambot", "discordbot", "slackbot", "whatsapp/", "pinterestbot", "embedly",
  "crawler", "spider", "headlesschrome", "phantomjs", "lighthouse", "pagespeed", "gtmetrix",
  "python-requests", "curl/", "wget/"
].join("|"), "i");

function iitwSignedInStaff() {
  /* Read without touching it: iitwStaffUser() also refreshes the sign-in's
     clock, and an ordinary page visit must not keep a sign-in alive. */
  try {
    const s = JSON.parse(localStorage.getItem(IITW_STAFF_KEY) || "null");
    if (s && s.user && Date.now() - s.at < IITW_STAFF_HOURS * 3600e3) return true;
  } catch (e) {}
  try { return sessionStorage.getItem("islamIsTheWayStaff") === "true"; } catch (e) { return false; }
}

/* Whether this page load may count at all. */
function iitwMayCount() {
  try {
    /* ONLY THE REAL SITE COUNTS. A copy opened from the repo on a developer's
       machine (localhost), a preview, or a file:// page was counting as a
       visitor — every test run of the site added its page loads to the
       numbers the owner reads in the staff panel. */
    /* livebythequran.com since 13 December 2026; the old github.io address
       now forwards there, and is kept in the list for the changeover. */
    if (["livebythequran.com", "www.livebythequran.com", "islamistheway.github.io"]
          .indexOf(location.hostname) < 0) return false;
    /* A CHECK IS NOT A VISITOR. A tab opened with ?lbq-test=1 is someone
       checking the real site; the owner asked (17 December 2026) whether
       those checks are counted. The full record below keeps their rows,
       marked test; the counter counts nothing. */
    if (/[?&]lbq-test=1(&|$)/.test(location.search) || sessionStorage.getItem("lbq-test") === "1") return false;
    if (navigator.webdriver) return false;
    if (IITW_NOT_A_PERSON.test(navigator.userAgent || "")) return false;
    if (iitwSignedInStaff()) return false;
    const page = (location.pathname.split("/").pop() || "").toLowerCase();
    if (page === "staff.html" || page === "login.html") return false;
    return true;
  } catch (e) { return false; }
}

/* Count `key` once in this visit. `seen` is the session key that remembers
   it — kept as it was for the total and the pages, so a visit that began
   before this change does not count its pages a second time. */
function iitwCountOnce(key, seen) {
  /* The full record (below) keeps EVERY opening — the same surah opened
     twice is two rows there — so it hears about the call before the
     once-per-visit rule here. It applies its own who-counts rules. */
  try { if (window.iitwCloudCount) window.iitwCloudCount(key); } catch (e) {}
  try {
    if (!iitwMayCount()) return;
    seen = seen || "iitw-c-" + key;
    if (sessionStorage.getItem(seen)) return;
    sessionStorage.setItem(seen, "1");
    fetch(IITW_COUNTER.hit(key)).catch(() => {});
  } catch (e) {}
}
/* <<< js/count.js */

/* ---------- The full record — the owner's Supabase (15 December 2026) ----------
   The counter above keeps one number per page. The owner asked for more:
   "every information is captured and we know what's going on and what's
   happening and what's being open". So every page also sends one short row
   per thing a visitor does to the owner's Supabase project ("darak"; table
   public.lbq_events — supabase/analytics.sql made it and explains it):
     view     a page opened                (label: its title; ref: where from)
     jump     opened at, or sent to, a part of the page (#…)
     section  a part of the page reached on screen   (label: id · heading)
     open     a fold opened by the reader  (label: what it says)
     click    a button pressed             (label: what it says ‹where›)
     choose   a choice made in a list      (a reciter, a filter…)
     link     a link to another page of this site
     out      a link to another site
     search   words typed into one of the site's SEARCH boxes, after a pause
     count    what the counter counts besides pages: a surah opened…
     time     seconds the page was on screen, and how far down it was read
     error    a script error in the visitor's browser — so it can be fixed
   NOTHING PERSONAL. No name, no email, no IP address. Text typed anywhere
   except a search box (ids ending in "Search", or type=search) is never
   read — the site has sign-in, enrolment and payment fields, and none of
   them is touched. A visit is a random code that dies with the tab;
   came_back is one yes/no flag kept in the browser.
   THE SAME RULES AS THE COUNTER (iitwMayCount): only the real site, no
   robots, no test browsers, nothing from a device where staff are signed
   in. One way round them, for CHECKING that it works: open any page with
   ?lbq-test=1 — that tab's rows are sent marked test = true, and every
   report in Supabase leaves them out.
   The key is the PUBLISHABLE one: every visitor downloads it, by design.
   The database lets it ADD rows to this one table and nothing else — it
   cannot read one row back (tested 15 December 2026: insert 201; read,
   change, delete and the reports all refused).
   HOW THE ROWS TRAVEL. As plain text to the function lbq_add, with the key
   in the address — a request a browser sends without asking the server
   first. The first version put the key in a header, which makes the
   browser ask first (a CORS check), and a page that is closing cannot
   wait for that answer: "how long was this page read" was lost every time
   a reader went on to another page. Plain text needs no check, so the
   last row goes out with sendBeacon, the one way a closing page is sure
   to be heard on an iPhone.
   All of it sits in try/catch: if Supabase is down, no page notices. */
/* >>> js/count.js — the parts between these marks are copied into js/count.js */
const IITW_CLOUD = {
  url: "https://uvuvbrxqrljnqazlaqxp.supabase.co/rest/v1/rpc/lbq_add" +
       "?apikey=sb_publishable_d5k_5EPDr9IM810XwzuRvA_fRidJjfC",
  /* the same address for another of our functions (supabase/messages.sql) */
  rpc(fn) { return this.url.replace("/rpc/lbq_add?", "/rpc/" + fn + "?"); }
};
/* <<< js/count.js */

/* Call one of our Supabase functions and read its answer. The argument
   goes as plain text, like the rows above, so the browser sends it without
   asking the server first. Gives up after `ms`. */
function iitwCloudCall(fn, arg, ms) {
  const ctl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), ms || 15000) : 0;
  return fetch(IITW_CLOUD.rpc(fn), {
    method: "POST",
    body: typeof arg === "string" ? arg : JSON.stringify(arg),
    signal: ctl ? ctl.signal : undefined
  }).then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
    .finally(() => clearTimeout(timer));
}

/* ---------- Visitors' messages: the staff's reading key (17 December 2026) ----------
   The messages are kept in Supabase (supabase/messages.sql), and only the
   main admin may read them. The database checks the password itself, with
   the same salt and hash as login.html, and answers with a key that works
   until 12 hours after it was last used. The key is kept on this device. */
const IITW_MSG_KEY = "lbq-staff-key";

async function iitwStaffMessagesOpen(user, pass) {
  try {
    const r = await iitwCloudCall("lbq_staff_open", { user: user, pass: pass }, 8000);
    if (r && r.ok && r.key) {
      localStorage.setItem(IITW_MSG_KEY, JSON.stringify({ user: user, key: r.key }));
      return "ok";
    }
    return r && r.wait ? "wait" : "refused";
  } catch (e) { return "offline"; }
}

function iitwStaffMessagesKey() {
  try {
    const k = JSON.parse(localStorage.getItem(IITW_MSG_KEY) || "null");
    return k && k.key ? k : null;
  } catch (e) { return null; }
}
/* >>> js/count.js — the parts between these marks are copied into js/count.js */
(function () {
  let test = false;
  try {
    if (/[?&]lbq-test=1(&|$)/.test(location.search)) sessionStorage.setItem("lbq-test", "1");
    test = sessionStorage.getItem("lbq-test") === "1";
  } catch (e) {}
  if (!test && !iitwMayCount()) return;
  try {
    const clip = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);
    const rid = () => {
      try {
        const a = new Uint8Array(10); crypto.getRandomValues(a);
        return Array.from(a, b => (b % 36).toString(36)).join("");
      } catch (e) { return (Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 16); }
    };

    /* the visit, and whether this browser has been here before */
    let visit = "", cameBack = null;
    try {
      visit = sessionStorage.getItem("lbq-visit") || "";
      if (!visit) {
        visit = rid();
        sessionStorage.setItem("lbq-visit", visit);
        let seen = null;
        try { seen = localStorage.getItem("lbq-seen"); localStorage.setItem("lbq-seen", "1"); } catch (e) {}
        sessionStorage.setItem("lbq-back", seen ? "1" : "0");
      }
      cameBack = sessionStorage.getItem("lbq-back") === "1";
    } catch (e) { visit = visit || rid(); }

    /* the device, in words a person can read in the reports */
    const ua = navigator.userAgent || "";
    const touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    const os = /iPhone|iPod/.test(ua) ? "ios" : (/iPad/.test(ua) || touchMac) ? "ipados"
             : /Android/.test(ua) ? "android" : /Windows/.test(ua) ? "windows"
             : /Mac OS X/.test(ua) ? "mac" : /CrOS/.test(ua) ? "chromeos"
             : /Linux/.test(ua) ? "linux" : "other";
    const br = /FBAN|FBAV|FB_IAB|Instagram|Snapchat|TikTok|musical_ly|Line\/|WhatsApp/i.test(ua) ? "inapp"
             : /SamsungBrowser/.test(ua) ? "samsung" : /EdgA?\/|EdgiOS/.test(ua) ? "edge"
             : /OPR\/|Opera/.test(ua) ? "opera" : /CriOS|Chrome\//.test(ua) ? "chrome"
             : /FxiOS|Firefox\//.test(ua) ? "firefox" : /Safari\//.test(ua) ? "safari" : "other";
    let app = false;
    try { app = !!(navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)); } catch (e) {}
    const agent = os + "-" + br + (app ? "-app" : "");
    const width = Math.round(window.innerWidth || 0);
    const device = (os === "ipados" || (os === "android" && !/Mobile/.test(ua))) ? "tablet"
                 : (os === "ios" || /Mobi|Android/.test(ua) || (width && width <= 700)) ? "phone" : "computer";
    let tz = "", blang = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    try { blang = navigator.language || ""; } catch (e) {}
    let ref = "";
    try {
      if (document.referrer) {
        const r = new URL(document.referrer);
        ref = r.hostname === location.hostname ? r.pathname + r.hash : r.hostname.replace(/^www\./, "");
      }
    } catch (e) {}

    /* the rows, sent in small batches; at most 300 from one page, so a
       runaway loop can never flood the table */
    const queue = [];
    let timer = 0, made = 0;
    /* The page's language: i18n.js sets the class at DOMContentLoaded, after
       this runs, so the first row reads the saved choice it is set from. */
    const langNow = () => {
      if (window.IITW_LP) return document.documentElement.lang;      // a page in one of the ten other languages
      if (document.documentElement.classList.contains("lang-ar")) return "ar";
      try { return localStorage.getItem("iitw-lang") === "ar" ? "ar" : "en"; } catch (e) { return "en"; }
    };
    function row(event, label, extra) {
      if (made >= 300) return;
      made++;
      queue.push({
        visit: visit, came_back: cameBack, event: event,
        page: clip(location.pathname, 200) || "/",
        label: label == null || label === "" ? null : clip(label, 300),
        lang: langNow(),
        device: device, agent: clip(agent, 40), width: width,
        ref: event === "view" ? clip(ref, 200) : null,
        tz: clip(tz, 60), blang: clip(blang, 20),
        secs: extra && extra.secs != null ? extra.secs : null,
        depth: extra && extra.depth != null ? extra.depth : null,
        test: test
      });
      if (!timer) timer = setTimeout(flush, 2500);
    }
    function flush(leaving) {
      clearTimeout(timer); timer = 0;
      while (queue.length) {
        const body = JSON.stringify(queue.splice(0, 40));   // the function takes 50 at most
        try {
          /* a string body is sent as text/plain — no CORS check needed */
          if (leaving && navigator.sendBeacon && navigator.sendBeacon(IITW_CLOUD.url, body)) continue;
          fetch(IITW_CLOUD.url, { method: "POST", body: body, keepalive: !!leaving }).catch(() => {});
        } catch (e) {}
      }
    }
    /* What a thing says, in ENGLISH whichever language it is read in, so
       one button is one line in the reports (the row's lang column says
       which language the reader had). Most of the site writes both
       languages side by side, in .en-only and .ar-only. */
    function textOf(el) {
      try {
        if (el.querySelector(".en-only")) {
          const c = el.cloneNode(true);
          c.querySelectorAll(".ar-only").forEach(x => x.remove());
          const t = clip(c.textContent, 140);
          if (t) return t;
        }
      } catch (e) {}
      return clip(el.textContent, 140);
    }
    /* what to call a thing that was pressed, and where it sits */
    function where(el) {
      const h = el.parentElement && el.parentElement.closest("[id]");
      return h && h !== document.body ? " ‹" + clip(h.id, 40) + "›" : "";
    }
    function nameOf(el) {
      /* inside a form, a sign-in or an account box: the control's own id
         only — its text could carry someone's name */
      if (el.closest("form, #readerBox, .reader-box, .nav-login, [data-private]"))
        return "(" + (el.id || el.tagName.toLowerCase()) + ")" + where(el);
      const t = el.getAttribute("data-track") || el.getAttribute("aria-label") || "";
      let txt = t || clip(textOf(el), 100);
      if (!/[A-Za-z؀-ۿ0-9]/.test(txt)) txt = el.getAttribute("title") || el.id || txt || el.className;
      return clip(txt, 100) + where(el);
    }

    /* 1. the page itself */
    row("view", document.title);
    if (location.hash.length > 1) row("jump", location.hash);
    flush();

    /* 2. which parts of the page come up on screen. Watched only once the
       page has drawn itself: several pages build their parts at
       DOMContentLoaded, after this file has run. */
    const watchParts = () => {
      try {
        const seenPart = new Set();
        const io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (!en.isIntersecting) return;
            const s = en.target;
            if (seenPart.has(s.id)) return;
            seenPart.add(s.id); io.unobserve(s);
            const h = s.querySelector("h1, h2, h3, .section-title, summary");
            row("section", s.id + (h ? " · " + clip(textOf(h), 80) : ""));
          });
        }, { rootMargin: "0px 0px -45% 0px" });
        document.querySelectorAll("section[id], article.judge-card[id]").forEach(s => io.observe(s));
      } catch (e) {}
    };
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", () => setTimeout(watchParts, 300));
    else setTimeout(watchParts, 300);

    /* 3. folds opened, buttons pressed, links followed */
    document.addEventListener("click", e => {
      try {
        const t = e.target && e.target.closest ? e.target : null;
        if (!t) return;
        const sm = t.closest("summary");
        if (sm) {
          const d = sm.parentElement;
          if (d && d.tagName === "DETAILS" && !d.open) row("open", clip(textOf(sm), 120) + where(d));
          return;
        }
        const a = t.closest("a[href]");
        if (a) {
          const href = a.getAttribute("href") || "";
          let u = null;
          try { u = new URL(href, document.baseURI); } catch (er) {}
          if (!u || /^javascript:/i.test(href)) { row("click", nameOf(a)); return; }
          if (u.hostname === location.hostname) {
            if (u.pathname === location.pathname && u.hash) row("jump", u.hash + " ← " + nameOf(a));
            else row("link", u.pathname + u.hash + " ← " + nameOf(a));
          } else {
            row("out", u.hostname.replace(/^www\./, "") + u.pathname + " ← " + nameOf(a));
          }
          /* the page may be about to leave: its time on screen goes now,
             with the link — the moment a page closes is the one moment a
             browser may drop what it sends */
          reportTime(true);
          flush(true);
          return;
        }
        const b = t.closest("button, [role=button], [onclick], .adhkar-tab");
        if (b) row("click", nameOf(b));
      } catch (er) {}
    }, true);
    document.addEventListener("change", e => {
      try {
        const s = e.target;
        if (!s || s.tagName !== "SELECT" || s.closest("form, [data-private]")) return;
        const o = s.options[s.selectedIndex];
        row("choose", (s.id || "list") + ": " + clip(o ? o.textContent : s.value, 100));
      } catch (er) {}
    }, true);

    /* 4. searches — the site's own search boxes ONLY, after a pause */
    const pause = new WeakMap();
    document.addEventListener("input", e => {
      try {
        const el = e.target;
        if (!el || el.tagName !== "INPUT") return;
        const isSearch = (el.type || "").toLowerCase() === "search" || /search$/i.test(el.id || "") || el.id === "searchInput";
        if (!isSearch || /pass|user|mail|phone|name|token|code|account|pay/i.test(el.id + " " + el.name)) return;
        clearTimeout(pause.get(el));
        pause.set(el, setTimeout(() => {
          const v = clip(el.value, 120);
          if (v.length < 2 || el.getAttribute("data-lbq-last") === v) return;
          el.setAttribute("data-lbq-last", v);
          row("search", (el.id || "search") + ": " + v);
        }, 1800));
      } catch (er) {}
    }, true);

    /* 5. surahs and the other things the counter counts */
    window.iitwCloudCount = function (key) {
      if (key === "total" || /^page-/.test(key)) return;   // the view row is that
      row("count", key);
    };

    /* 6. time on screen, and how far down */
    let shownAt = document.visibilityState === "visible" ? Date.now() : 0, deepest = 0, ticking = false;
    const depthNow = () => {
      const h = document.documentElement.scrollHeight || 0;
      return h ? Math.min(100, Math.round((window.scrollY + window.innerHeight) / h * 100)) : 0;
    };
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      setTimeout(() => { ticking = false; const d = depthNow(); if (d > deepest) deepest = d; }, 400);
    }, { passive: true });
    function reportTime(goOn) {
      if (!shownAt) return;
      const s = Math.round((Date.now() - shownAt) / 1000);
      shownAt = goOn && document.visibilityState === "visible" ? Date.now() : 0;
      if (s >= 1) row("time", null, { secs: Math.min(s, 86400), depth: Math.max(deepest, depthNow()) });
    }
    /* and every two minutes of reading, so a tab the phone closes on its
       own loses two minutes at most */
    setInterval(() => {
      if (shownAt && Date.now() - shownAt >= 120000) reportTime(true);
    }, 30000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") { reportTime(); flush(true); }
      else shownAt = Date.now();
    });
    window.addEventListener("pagehide", () => { reportTime(); flush(true); });
    /* a page brought back by the Back button is not loaded again — no
       script runs — so its return is recorded here */
    window.addEventListener("pageshow", e => {
      if (!e.persisted) return;
      shownAt = Date.now();
      row("view", document.title + " (back)");
    });

    /* 7. errors in the visitor's browser — five per page at most */
    let errs = 0;
    window.addEventListener("error", e => {
      if (errs++ >= 5) return;
      const f = String(e.filename || "").split("/").pop().split("?")[0];
      row("error", (e.message || "error") + (f ? " @ " + f + ":" + (e.lineno || 0) : ""));
    });
    window.addEventListener("unhandledrejection", e => {
      if (errs++ >= 5) return;
      const r = e.reason;
      row("error", "promise: " + clip(r && r.message ? r.message : r, 200));
    });
  } catch (e) {}
})();

(function () {
  try {
    let page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    page = page.replace(".html", "") || "index";
    /* The pages under verse/ are counted together as one, "verse" (and those
       under surah/ as "surah") —
       otherwise every explained verse would become its own counter. The
       Quran-in-your-life pages (life/<id>.html) count under their own id,
       and the panel adds them up under "The Quran in Your Life". */
    if (window.location.pathname.indexOf("/verse/") >= 0) page = "verse";
    if (window.location.pathname.indexOf("/surah/") >= 0) page = "surah";
    /* miracles.html and the pages of its cards, together */
    if (window.location.pathname.indexOf("/miracles/") >= 0) page = "miracles";
    /* ...and the pages that hold one thing (a prophet, a hadith, a question:
       tools/build-topic-pages.py), with the list of them, as "topics" */
    if (/\/(answers|prophets|companions|stories|hadith|golden|judgement|angels|sunnah|adhkar)\//.test(window.location.pathname)) page = "topics";
    /* ...and the pages in the ten other languages (tools/build-lang-pages.py) as "lang" */
    if (window.IITW_LP) page = "lang";
    iitwCountOnce("total", "iitw-session");
    iitwCountOnce("page-" + page, "iitw-pv-" + page);
  } catch (e) {}
  /* quran.js can open a surah before this file has loaded (the scripts run
     in order, and it comes first); what it asked for then is counted now. */
  try {
    (window.IITW_COUNT_LATER || []).forEach(k => iitwCountOnce(k));
    window.IITW_COUNT_LATER = [];
  } catch (e) {}
})();
/* <<< js/count.js */

/* ---------- Text-to-speech for Hadith (Arabic + English) ----------
   Fixes two bugs: (1) the 🔊 button emoji was being read aloud as
   "speaker high volume", and (2) Arabic used the browser's default
   (often female, mispronouncing) voice. We now strip all emoji/UI
   symbols before speaking and prefer a MALE Arabic voice when the
   device has one installed. */
let _iitwVoices = [];
function _iitwLoadVoices() {
  if (window.speechSynthesis) _iitwVoices = window.speechSynthesis.getVoices() || [];
}
if (window.speechSynthesis) {
  _iitwLoadVoices();
  window.speechSynthesis.onvoiceschanged = _iitwLoadVoices;
}

// Male voices we know about, per platform. Listed first so a man's voice is
// always preferred over a woman's, in both languages.
/* Matched on whole words, not substrings. Modern voices are named in CamelCase
   ("HamedNeural", "ZariyahNeural"), so the name is split on both punctuation
   and case changes before comparing — a plain \b boundary never fires between
   "Hamed" and "Neural", which silently lost the owner's requested male voice. */
const _iitwNameTokens = n => String(n || "")
  .replace(/([a-z])([A-Z])/g, "$1 $2")
  .toLowerCase().split(/[^a-z]+/).filter(Boolean);

const _MALE_AR_NAMES = new Set(["naayf","nayef","maged","majed","tarik","hattab","hamed",
  "hamdan","shakir","bassel","taim","fahed","fahd","layth","laith","jamal","abdullah",
  "moaz","hedi","saleh","ismael","ali","omar","salim","khalid","ahmed"]);
const _MALE_EN_NAMES = new Set(["david","george","mark","guy","ryan","james","christopher",
  "eric","daniel","alex","fred","male","brian","andrew","roger","steffan"]);
const _FEMALE_NAMES = new Set(["hoda","salma","zariyah","amina","fatima","noura","iman",
  "sana","rana","amal","layla","maryam","zeina","aysha","reem","laila","amira","hazel",
  "susan","zira","linda","heera","catherine","samantha","victoria","karen","moira",
  "tessa","aria","jenny","michelle","emma","ava","female"]);

const _iitwIsMale   = (v, ar) => _iitwNameTokens(v.name)
  .some(t => (ar ? _MALE_AR_NAMES : _MALE_EN_NAMES).has(t));
const _iitwIsFemale = v => _iitwNameTokens(v.name).some(t => _FEMALE_NAMES.has(t));

/* ---------- Classical Arabic (فصحى) vs regional dialect ----------
   The owner's complaint: certain letters come out wrong — ق swallowed into a
   hamza, ج turned into an English "g", ث ذ ظ flattened into س ز. That is not a
   defect in the engine; it is what a DIALECT voice is supposed to do. The
   dialect is carried in the voice's locale tag, and the old picker ignored it
   entirely, so an Egyptian voice ranked exactly the same as a Saudi one.

   Every letter must be articulated, so classical locales are now preferred by a
   wide margin and marked dialects are pushed to the bottom. */
const _AR_LOCALE_TIER = {
  // Classical / Modern Standard — every letter pronounced as written.
  "ar-sa": 100, "ar-xa": 100, "ar-001": 100, "ar": 96,
  // Gulf and Jordanian: read formal text close to فصحى; ق and ج survive.
  "ar-ae": 70, "ar-kw": 68, "ar-qa": 68, "ar-bh": 68, "ar-om": 66,
  "ar-jo": 62, "ar-ye": 60,
  // Marked dialects: these are the ones that alter or drop letters.
  "ar-iq": 34, "ar-sd": 32, "ar-ly": 30,
  "ar-eg": 26,                       // ق→ء, ج→g, ث→س, ذ→ز, ظ→ز
  "ar-ps": 24, "ar-sy": 22, "ar-lb": 20,   // ق→ء, ث→ت
  // Maghrebi: vowels compressed, hardest to follow for classical text.
  "ar-tn": 14, "ar-dz": 12, "ar-ma": 10
};

const _AR_LOCALE_NAME = {
  "ar-sa": "Classical (Saudi)", "ar-xa": "Classical (Google)",
  "ar-001": "Classical", "ar": "Classical",
  "ar-ae": "Gulf (UAE)", "ar-kw": "Gulf (Kuwait)", "ar-qa": "Gulf (Qatar)",
  "ar-bh": "Gulf (Bahrain)", "ar-om": "Gulf (Oman)", "ar-jo": "Jordanian",
  "ar-ye": "Yemeni", "ar-iq": "Iraqi dialect", "ar-sd": "Sudanese dialect",
  "ar-ly": "Libyan dialect", "ar-eg": "Egyptian dialect — ق and ج change",
  "ar-ps": "Palestinian dialect", "ar-sy": "Syrian dialect",
  "ar-lb": "Lebanese dialect — ق becomes ء", "ar-tn": "Tunisian dialect",
  "ar-dz": "Algerian dialect", "ar-ma": "Moroccan dialect"
};

/* The same names for a reader in Arabic. An <option> cannot hold an en-only
   and an ar-only span, so the picker is built in one language and rebuilt
   when the reader switches (the "iitw-lang" event from i18n.js). */
const _AR_LOCALE_NAME_AR = {
  "ar-sa": "فصحى (السعودية)", "ar-xa": "فصحى (Google)", "ar-001": "فصحى", "ar": "فصحى",
  "ar-ae": "خليجية (الإمارات)", "ar-kw": "خليجية (الكويت)", "ar-qa": "خليجية (قطر)",
  "ar-bh": "خليجية (البحرين)", "ar-om": "خليجية (عُمان)", "ar-jo": "أردنية",
  "ar-ye": "يمنية", "ar-iq": "لهجة عراقية", "ar-sd": "لهجة سودانية",
  "ar-ly": "لهجة ليبية", "ar-eg": "لهجة مصرية — يتغيّر فيها القاف والجيم",
  "ar-ps": "لهجة فلسطينية", "ar-sy": "لهجة سورية",
  "ar-lb": "لهجة لبنانية — القاف فيها همزة", "ar-tn": "لهجة تونسية",
  "ar-dz": "لهجة جزائرية", "ar-ma": "لهجة مغربية"
};
/* "Microsoft Hamed Online (Natural) - Arabic (Saudi Arabia)" is the system's
   name, in English, and so long the picker showed only its tail. The label
   keeps the voice's own name and says the rest in the reader's language. */
const _iitwShortVoiceName = v => (v.name || "")
  .replace(/^Microsoft\s+/i, "")
  .replace(/\s+Online\s*\(Natural\)/i, "")
  .replace(/\s*-\s*Arabic\b.*$/i, "")
  .trim() || v.name || "";

const _iitwArLocale = v => (v.lang || "").toLowerCase().replace(/_/g, "-");
const _iitwArTier   = v => _AR_LOCALE_TIER[_iitwArLocale(v)] ?? 45;
// 60 is the cut-off: at or above it the voice reads classical text letter by
// letter as written; below it, letters are altered.
const _iitwIsClassical = v => _iitwArTier(v) >= 60;
const _iitwArDialectName = v => _AR_LOCALE_NAME[_iitwArLocale(v)] || v.lang || "";
// Neural / natural voices articulate ق ح ع خ ط ص ض ظ far more completely than
// the old offline formant voices, which is where letters get lost entirely.
const _iitwIsNatural = v =>
  v.localService === false || /google|natural|neural|online|enhanced|premium/i.test(v.name || "");

/* How suitable an Arabic voice is for classical text. The dialect dominates:
   a polished Egyptian voice still says ق as a hamza and ج as an English "g",
   so it is worse here than a plainer Saudi voice that pronounces every letter.
   Quality comes next (it decides whether the heavy letters are articulated at
   all), and a man's voice breaks the tie, as the owner asked. */
function _iitwArScore(v) {
  let s = _iitwArTier(v) * 4;
  if (v.localService === false) s += 12;
  if (/natural|neural/i.test(v.name)) s += 10;
  if (/google/i.test(v.name)) s += 8;
  if (/online|enhanced|premium/i.test(v.name)) s += 4;
  if (_iitwIsMale(v, true)) s += 3;
  else if (!_iitwIsFemale(v)) s += 1;
  return s;
}

function _iitwVoiceList() {
  if (_iitwVoices.length) return _iitwVoices;
  return window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : [];
}

const IITW_AR_VOICE_KEY = "iitw-ar-voice";

function _iitwArabicVoices() {
  return _iitwVoiceList().filter(v => (v.lang || "").toLowerCase().startsWith("ar"));
}

function _iitwPickVoice(langPrefix) {
  const voices = _iitwVoiceList().filter(v => (v.lang || "").toLowerCase().startsWith(langPrefix));
  if (!voices.length) return null;

  // For Arabic, honour the reader's own choice first.
  if (langPrefix === "ar") {
    const chosen = localStorage.getItem(IITW_AR_VOICE_KEY);
    const match = voices.find(v => v.name === chosen);
    if (match) return match;
  }

  const isAr = langPrefix === "ar";

  const score = v => {
    if (isAr) return _iitwArScore(v);
    let s = 0;
    if (v.localService === false) s += 4;
    if (/google/i.test(v.name)) s += 4;
    if (/natural|neural|online|enhanced|premium/i.test(v.name)) s += 3;
    if (_iitwIsMale(v, isAr)) s += 2;
    else if (!_iitwIsFemale(v)) s += 1;
    return s;
  };

  return voices.slice().sort((a, b) => score(b) - score(a))[0];
}

/* ============================================================
   ONE LANGUAGE AT A TIME — even in a status line
   ============================================================
   The microphone's status lines were written "English — Arabic" in one
   string, so an Arabic reader saw "Listening — click the mic again to stop"
   beside the Arabic (the owner's screenshot, 22 September 2026). A line the
   page writes for a reader goes through iitwSay as two spans; the en-only /
   ar-only rules then show one. Plain text only — the reader's own words
   never pass through here as HTML. tools/mixscan.py fails the commit if a
   string holding both languages is written straight into the page again. */
function iitwSay(el, en, ar) {
  if (!el) return;
  el.textContent = "";
  const a = document.createElement("span");
  a.className = "en-only"; a.textContent = en;
  const b = document.createElement("span");
  b.className = "ar-only"; b.dir = "rtl"; b.textContent = ar;
  el.appendChild(a); el.appendChild(b);
}

/* Which language the reader has chosen, read from the stored choice: i18n.js
   loads after this file, so the lang-ar class is not on <html> yet when the
   early builders run. */
function iitwArabicUI() {
  try { return localStorage.getItem("iitw-lang") === "ar"; }
  catch (e) { return document.documentElement.classList.contains("lang-ar"); }
}

/* A speech recogniser punctuates in ITS language: an English sentence heard
   by the Arabic recogniser came back "The mountain of gold at، the end of the
   time." A comma belongs to the words around it, so a transcript with no
   Arabic letters in it gets Latin punctuation. */
function iitwCleanDictation(t) {
  t = String(t || "");
  if (!/[A-Za-z]/.test(t) || /[\u0621-\u064A]/.test(t)) return t;
  return t.replace(/\s*\u060C\s*/g, ", ").replace(/\s*\u061B\s*/g, "; ").replace(/\s*\u061F/g, "?");
}

/* A small panel letting the reader choose which Arabic voice is used, and
   telling them plainly what to do if their device has none. Browser speech
   cannot recite classical Arabic the way a qualified reciter does — this at
   least puts the choice of voice in the reader's hands. */
function iitwBuildVoiceBar() {
  const host = document.getElementById("arVoiceBar");
  if (!host) return;
  const voices = _iitwArabicVoices();

  if (!voices.length) {
    host.innerHTML = `<div class="voice-bar voice-bar-warn">
      <span class="en-only"><strong>No Arabic voice is installed on this device.</strong>
      The 🔊 button for Arabic is disabled, because reading Arabic with an English voice mispronounces it badly.
      To enable it on Windows: <em>Settings → Time &amp; language → Language &amp; region → add Arabic → Language options → Speech</em>, then reload this page. The Arabic voice <strong>Naayf</strong> is a man's voice.</span>
      <span class="ar-only" dir="rtl" style="font-family:'Amiri',serif;"><strong>لا يوجد صوتٌ عربيٌّ على هذا الجهاز.</strong>
      ولذلك عُطّل زرّ 🔊 للعربية، لأنّ قراءة العربية بصوتٍ إنجليزيّ تُفسد نطقها إفسادًا شديدًا.
      ولتفعيله في ويندوز: <em>الإعدادات ← الوقت واللغة ← اللغة والمنطقة ← أضف العربية ← خيارات اللغة ← الكلام</em>، ثم أعد تحميل الصفحة. وصوت <strong>«نايف»</strong> صوتُ رجل.</span>
    </div>`;
    return;
  }

  const current = _iitwPickVoice("ar");

  /* Classical and dialect voices are separated, because the difference is not a
     matter of taste — a dialect voice changes which letters are pronounced. */
  const byBest    = (a, b) => _iitwArScore(b) - _iitwArScore(a);
  const classical = voices.filter(_iitwIsClassical).sort(byBest);
  const dialect   = voices.filter(v => !_iitwIsClassical(v)).sort(byBest);
  const hasClassical = classical.length > 0;

  const ar = iitwArabicUI();
  const label = v => {
    const bits = [ar ? (_AR_LOCALE_NAME_AR[_iitwArLocale(v)] || v.lang || "") : _iitwArDialectName(v)];
    if (_iitwIsNatural(v)) bits.push(ar ? "جودة عالية" : "best quality");
    if (_iitwIsMale(v, true)) bits.push(ar ? "صوت رجل" : "male");
    else if (_iitwIsFemale(v)) bits.push(ar ? "صوت امرأة" : "female");
    return _iitwShortVoiceName(v) + " — " + bits.join(ar ? "، " : ", ");
  };
  const q = s => String(s).replace(/"/g, "&quot;");
  const opt = v => `<option value="${q(v.name)}" title="${q(v.name)}"${current && v.name === current.name ? " selected" : ""}>${label(v)}</option>`;
  const group = (name, list) => list.length ? `<optgroup label="${name}">${list.map(opt).join("")}</optgroup>` : "";

  host.innerHTML = `<div class="voice-bar">
    <label for="arVoiceSelect">🎙 <span class="en-only">Arabic voice</span><span class="ar-only" dir="rtl">الصوت العربي</span>:</label>
    <select id="arVoiceSelect">
      ${group(ar ? "الفصحى — المستحسَن" : "Classical Arabic (fusha) — recommended", classical)}
      ${group(ar ? "اللهجات — تتغيّر فيها بعض الحروف" : "Regional dialects — some letters change", dialect)}
    </select>
    <button type="button" class="voice-test">▶ <span class="en-only">Test the letters</span><span class="ar-only" dir="rtl">جرّب الحروف</span></button>
    <span class="voice-hint">${hasClassical
      ? `<span class="en-only">Classical (فصحى) voices pronounce every letter as written. A dialect voice will change ق, ج, ث, ذ and ظ — that is the dialect, not a fault.</span><span class="ar-only" dir="rtl">أصوات الفصحى تنطق كلّ حرفٍ كما كُتِب. وأمّا صوت اللهجة فيُغيّر القاف والجيم والثاء والذال والظاء — وذاك من اللهجة لا عيبٌ في الجهاز.</span>`
      : `<span class="en-only"><strong>Only dialect voices are installed</strong>, so ق, ج, ث, ذ and ظ will be altered. For classical Arabic add the <em>Arabic (Saudi Arabia)</em> speech pack in Windows settings, or open this site in <strong>Microsoft Edge</strong>, which provides Google/Microsoft online Arabic voices.</span><span class="ar-only" dir="rtl"><strong>لا يوجد إلاّ أصواتُ لهجات</strong>، فتتغيّر القاف والجيم والثاء والذال والظاء. وللفصحى أضف حزمة النطق <em>العربية (السعودية)</em> من إعدادات ويندوز، أو افتح الموقع في <strong>مايكروسوفت إيدج</strong>، ففيه أصواتٌ عربيّةٌ متصلة بالإنترنت.</span>`}</span>
  </div>`;

  host.querySelector("#arVoiceSelect").addEventListener("change", e => {
    localStorage.setItem(IITW_AR_VOICE_KEY, e.target.value);
  });
  /* A pronunciation drill, deliberately NOT a Quranic verse: the Quran is only
     ever recited on this site by a real human reciter. These are the letters a
     dialect voice alters or swallows, so the reader can judge a voice in one
     click — قاف, جيم, ثاء, ذال, ظاء and the heavy letters. */
  host.querySelector(".voice-test").addEventListener("click", () => {
    speakText(
      "هَٰذَا اخْتِبَارُ النُّطْقِ. قَافٌ، جِيمٌ، ثَاءٌ، ذَالٌ، ظَاءٌ، " +
      "حَاءٌ، عَيْنٌ، خَاءٌ، غَيْنٌ، طَاءٌ، صَادٌ، ضَادٌ، هَمْزَةٌ. " +
      "الْقَمَرُ، الْجَبَلُ، الثَّلْجُ، الذَّهَبُ، الظِّلُّ.", "ar");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iitwBuildVoiceBar();
  document.addEventListener("iitw-lang", iitwBuildVoiceBar);
  // Voices often arrive after first paint.
  if (window.speechSynthesis) {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      _iitwLoadVoices();
      iitwBuildVoiceBar();
    });
  }
});

// Small on-screen note, used when speech genuinely cannot work.
function _iitwToast(msg) {
  let el = document.getElementById("iitw-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "iitw-toast";
    el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:min(92vw,540px);" +
      "background:#14532d;color:#fff;padding:14px 18px;border-radius:12px;font-size:.9rem;line-height:1.6;" +
      "box-shadow:0 10px 34px rgba(0,0,0,.32);z-index:9999;text-align:center;";
    document.body.appendChild(el);
  }
  el.innerHTML = msg;
  el.style.display = "block";
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = "none"; }, 9000);
}

/* Prepare Arabic so the engine has nothing left to guess at or choke on.

   The harakat are KEPT — they are what tell the engine which vowel to use, and
   removing them was the original mistake. What is removed here is the layer
   ABOVE the harakat: Quranic recitation marks (ۖ ۗ ۘ ۙ ۚ ۛ, the sajdah and
   hizb signs). Those are instructions to a human reciter, not letters. Speech
   engines do not know them, and an unknown character mid-word makes the engine
   abandon the rest of the word — which is exactly how a letter goes missing. */
function _iitwPrepArabic(s) {
  return s
    // Ligatures spelled out, otherwise they are skipped silently.
    .replace(/ﷺ/g, " صَلَّى اللهُ عَلَيْهِ وَسَلَّم ")   // ﷺ
    .replace(/ﷻ/g, " جَلَّ جَلَالُهُ ")                    // ﷻ
    .replace(/ﷲ/g, " اللَّه ")                             // ﷲ
    .replace(/﷽/g, " بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ") // ﷽
    .replace(/﴾|﴿/g, " ")                             // ﴾ ﴿ ornate brackets
    // Small high dotless head of khah is a Quranic sukoon — convert, don't drop.
    .replace(/ۡ/g, "ْ")
    // Waqf / sajdah / hizb marks: not letters, not harakat.
    .replace(/[ۖ-۝۞-۠ۢ-ۤۥ-ۭ]/g, "")
    // Alef wasla trips several engines; a plain alef is read correctly.
    .replace(/ٱ/g, "ا")
    .replace(/ـ/g, "");                                          // tatweel only
}

/* Split into short pieces at natural pauses. Chrome and Edge silently truncate
   a long utterance (the well-known ~15 second cut-off), which drops the end of
   a hadith mid-word. Short pieces spoken in sequence never hit it, and the
   pause at each comma also makes the reading easier to follow. */
function _iitwChunk(s, max) {
  // Split at sentence punctuation, keeping each mark with the phrase it ends.
  // Deliberately no look-behind: older Safari cannot parse it, and a regex
  // syntax error here would break the whole of main.js, not just the speech.
  const bits = s.split(/([.!?؟،؛:۔])/);
  const pieces = [];
  for (let i = 0; i < bits.length; i += 2) {
    const seg = ((bits[i] || "") + (bits[i + 1] || "")).trim();
    if (seg) pieces.push(seg);
  }

  const out = [];
  let buf = "";
  const flush = () => { if (buf) { out.push(buf); buf = ""; } };

  for (let piece of (pieces.length ? pieces : [s.trim()])) {
    // A phrase longer than the limit is broken at the last space that fits.
    while (piece.length > max) {
      flush();
      let cut = piece.lastIndexOf(" ", max);
      if (cut <= 0) cut = max;
      out.push(piece.slice(0, cut).trim());
      piece = piece.slice(cut).trim();
    }
    if (!piece) continue;
    if (buf && (buf + " " + piece).length > max) flush();
    buf = buf ? buf + " " + piece : piece;
  }
  flush();
  return out.filter(Boolean);
}

function speakText(text, lang) {
  if (!window.speechSynthesis) {
    _iitwToast("Your browser cannot read text aloud. Please try Edge or Chrome.");
    return;
  }
  window.speechSynthesis.cancel();

  let clean = String(text || "");
  // Strip emoji/symbols so the 🔊 icon is never read out as "speaker high volume".
  clean = clean.replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{2600}-\u{26FF}]/gu, " ");

  if (lang === "ar") {
    clean = clean.replace(/[A-Za-z0-9]/g, " ");
    clean = _iitwPrepArabic(clean);
  } else {
    clean = clean.replace(/[؀-ۿݐ-ݿ]/g, " ");
  }
  clean = clean.replace(/["'`]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return;

  const voice = _iitwPickVoice(lang === "ar" ? "ar" : "en");

  // Never let an English voice attempt Arabic — it produces gibberish, which is
  // worse than saying nothing. Tell the reader how to enable a real Arabic voice.
  if (lang === "ar" && !voice) {
    _iitwToast(
      "<strong>No Arabic voice is installed on this device.</strong><br>" +
      "Reading Arabic with an English voice would mispronounce it, so we stopped.<br>" +
      "On Windows: <em>Settings → Time &amp; language → Language &amp; region → add Arabic → Language options → Speech</em>. Then reload this page.<br>" +
      "<span dir='rtl' style='font-family:Amiri,serif'>لا يوجد صوت عربي مثبَّت على هذا الجهاز. أضف حزمة اللغة العربية من إعدادات النظام ثم أعد تحميل الصفحة.</span>"
    );
    return;
  }

  // Say once, plainly, when the only Arabic voice available speaks a dialect.
  // No code can make a dialect voice pronounce ق and ج classically.
  if (lang === "ar" && voice && !_iitwIsClassical(voice) && !sessionStorage.getItem("iitw-dialect-warned")) {
    sessionStorage.setItem("iitw-dialect-warned", "1");
    _iitwToast(
      "<strong>This device only has a dialect Arabic voice (" + _iitwArDialectName(voice) + ").</strong><br>" +
      "It will change some letters — ق, ج, ث, ذ and ظ — because that is how the dialect is spoken.<br>" +
      "For classical Arabic (فصحى), add the <em>Arabic (Saudi Arabia)</em> speech pack in Windows settings, or open the site in Microsoft Edge.<br>" +
      "<span dir='rtl' style='font-family:Amiri,serif'>هذا الجهاز لا يحتوي إلا على صوت بلهجة محلية، وسيغيّر نطق بعض الحروف. أضف صوت العربية السعودية للنطق الفصيح.</span>"
    );
  }

  const natural = voice ? _iitwIsNatural(voice) : false;
  /* Arabic is read slowly so the harakat and the heavier letters (خ ح ع ق ط)
     are articulated rather than rushed. But neural voices slur and drop endings
     when pushed as low as 0.7 — they need a gentler slowdown than the old
     offline voices do. Pitch is left alone on neural voices for the same
     reason: shifting it smears the consonants. */
  const rate  = lang === "ar" ? (natural ? 0.82 : 0.7) : 0.95;
  const pitch = natural ? 1 : 0.9;

  const chunks = _iitwChunk(clean, lang === "ar" ? 120 : 200);
  chunks.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang  = lang === "ar" ? (voice ? voice.lang : "ar-SA") : "en-US";
    u.rate  = rate;
    u.pitch = pitch;
    if (voice) u.voice = voice;
    // A short breath between pieces, so the last letter of one is not clipped
    // by the first letter of the next.
    if (i < chunks.length - 1) u.text = part + " ";
    window.speechSynthesis.speak(u);
  });
}
window.speakText = speakText;

/* One delegated listener for every 🔊 button on the site.
   The text is read from the DOM rather than embedded in an onclick attribute —
   embedding it broke the buttons, because quotes inside the text ended the
   attribute early. */
document.addEventListener("click", e => {
  const btn = e.target.closest(".speak-btn");
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  const lang = btn.dataset.lang === "ar" ? "ar" : "en";
  const holder = btn.closest("[data-speak]") || btn.parentElement;
  speakText(holder ? holder.textContent : "", lang);
});

/* ---------- Scroll reveal ----------
   Anything with class="reveal" fades and rises into place as it scrolls into
   view, and fades back out once it leaves — the effect the photos use. */
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length || !("IntersectionObserver" in window)) return;

  const root = document.documentElement;
  let fired = false;

  const io = new IntersectionObserver(entries => {
    fired = true;
    entries.forEach(entry => {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  // Only now do we allow the hidden state, so the text is never invisible
  // unless the animation is genuinely running.
  root.classList.add("js-reveal");
  targets.forEach(el => io.observe(el));

  // Safety net: if the observer never reports anything (unusual browsers,
  // embedded webviews), drop the effect entirely and show all the content.
  setTimeout(() => {
    if (!fired) {
      io.disconnect();
      root.classList.remove("js-reveal");
    }
  }, 1500);
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav.main-nav");

  if (toggle && nav) {
    // aria-expanded drives the button's "Menu" / "Close" word and its X
    // (css: "The menu button on a phone").
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Highlight active nav link based on current page. A verse page belongs
  // to the Quran and a section of the guide (life/<id>.html) to the Quran in
  // Your Life — both on the bar since 13 December 2026 — so those light up
  // there too; so does the page of one prophet, one hadith, one question.
  const path = window.location.pathname;
  const FOLDER_OF = { verse: "quran", surah: "quran", life: "life", miracles: "miracles", answers: "guidance", adhkar: "guidance",
    prophets: "prophets", companions: "companions", stories: "stories", hadith: "hadith", sunnah: "sunnah", golden: "golden",
    judgement: "judgement", angels: "judgement" };
  const folder = FOLDER_OF[(/\/([a-z]+)\/[^\/]*$/.exec(path) || [])[1]];
  const current = folder ? folder + ".html" : (path.split("/").pop() || "index.html");
  document.querySelectorAll("nav.main-nav a").forEach(link => {
    const file = (link.getAttribute("href") || "").split("#")[0].split("/").pop();
    if (file === current) {
      link.classList.add("active");
    }
  });
});

/* ---------- Spelling-tolerant name matching ----------
   An Arabic name reaches an English reader in several spellings, and this
   site's own writing uses more than one of them: the handoff says "Aishah",
   the data says "Aisha"; the owner asked for "Omar" and "Osman" while the
   ids stay `umar` and `uthman`.

   Measured on the live search before this existed: of 51 spellings a reader
   is likely to type, FIFTEEN returned nothing at all — Aishah, Ayesha,
   Hamzah, Othman, Talhah, Muaz, Zubair, Yousef, Ibraheem, Dawood, Ismael,
   Zachariah, AbuBakr, and — worst of the set — BOTH `Sulayman` and
   `Suleiman`, because the data spells him `Sulaiman`. The prophet was
   reachable only by typing `Solomon`.

   Both the query and the name are reduced to the same skeleton, so any rule
   here is safe as long as it does not merge two genuinely different names.
   The rules are the regular transliteration swaps only:
     th → s   Uthman / Othman / Osman
     dh → z   Mu'adh / Muaz
     ch → k   Zachariah / Zakariya
     ay, ey, ei → ai      Sulayman / Suleiman / Sulaiman
     oo, ou → u    ee → i    aa → a
     a trailing h dropped  Aishah / Aisha
     doubled letters collapsed
   `kh` is deliberately NOT touched — it is a distinct letter, and folding it
   into `k` would start merging names that differ.

   This tier only ever ADDS a match to a person already in the data. It never
   widens a match the way query expansion did on the guidance page, because
   it compares whole words, not substrings — the bug that once made "Ali"
   return seventeen people is not reachable from here. */
const IITW_TRANSLIT_ALIASES = {
  // Spellings the mechanical rules above cannot reach, and the names a
  // reader may know from the Bible that are not already in the data.
  yusuf:    ["yousef", "youssef", "yousuf", "yusef"],
  muhammad: ["mohammed", "mohamed", "muhammed", "mohammad", "ahmad", "ahmed"],
  ayyub:    ["ayoub", "ayub", "ayyoub"],
  idris:    ["enoch"],
  shuayb:   ["jethro", "shoaib", "shuaib"],
  yahya:    ["yahia"],
  ishaq:    ["isaac", "ishak"],
  ilyas:    ["ilyaas", "elias"],
  yunus:    ["younus", "younis"],
  lut:      ["loot"],
  harun:    ["haroon"],
  uthman:   ["usman"],
  aisha:    ["aishah", "ayesha", "aaisha"]
};

function iitwTranslitWord(w) {
  return w
    .replace(/ph/g, "f")
    .replace(/ch/g, "k")
    .replace(/th/g, "s")
    .replace(/dh/g, "z")
    .replace(/oo|ou/g, "u")
    .replace(/ee/g, "i")
    .replace(/aa/g, "a")
    .replace(/ay|ey|ei/g, "ai")
    .replace(/(?!^)y/g, "i")   // y is a consonant only at the start: Yusuf
    .replace(/o/g, "u")
    .replace(/e/g, "i")
    .replace(/(.)\1+/g, "$1")  // collapse doubles, after the vowel rules
    .replace(/h$/, "");        // Aishah → Aisha, Hamzah → Hamza
}

/* ============================================================
   ONE LETTER WRONG — tools/searchcheck.py
   A reader types from memory, on a phone keyboard, in a language whose
   spelling in Latin letters was never standardised. He writes "compainons",
   "intension", "algibra", "ibrahem", «الصحابه». Every search on this site
   matched exact text, so each of those answered "nothing found" — which a
   reader does not read as "you mistyped". He reads it as "it isn't here".

   iitwNearWord(a, b) is true when two words are within a typing slip of each
   other. The distance is Damerau-Levenshtein — it counts a SWAP of two
   neighbouring letters as one mistake, not two, because that is the single
   commonest thing a thumb does ("compainons" for "companions").

   How much slack a word gets depends on its length, because one letter
   changed in a three-letter word is a different word:
       up to 3 letters   exact only      (نار is not دار)
       4 to 7            one mistake
       8 or more         two mistakes
   ============================================================ */
function iitwFoldForMatch(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")   // harakat, tatweel
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")                        // أ إ آ ٱ -> ا
    .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")               // ى -> ي, ة -> ه
    .replace(/\u0626/g, "\u064A").replace(/\u0624/g, "\u0648")               // ئ -> ي, ؤ -> و
    .trim();
}

function iitwSlack(w) {
  const n = w.length;
  if (n <= 3) return 0;
  if (n <= 7) return 1;
  return 2;
}

/* Damerau-Levenshtein, stopped as soon as it passes `max` — the words here
   are short, and giving up early keeps a filter that runs on every keystroke
   cheap enough to do on a phone. */
function iitwEditDistance(a, b, max) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev2 = [], prev = [], cur = [];
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i;
    let best = cur[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev2[j - 2] + 1);          // the two letters were swapped
      }
      cur[j] = v;
      if (v < best) best = v;
    }
    if (best > max) return max + 1;                  // no cell can improve later
    for (let j = 0; j <= b.length; j++) { prev2[j] = prev[j]; prev[j] = cur[j]; }
  }
  return prev[b.length];
}

/* True when `b` is `a` with at most a typing slip in it. */
function iitwNearWord(a, b) {
  const x = iitwFoldForMatch(a), y = iitwFoldForMatch(b);
  if (!x || !y) return false;
  if (x === y) return true;
  const max = Math.min(iitwSlack(x), iitwSlack(y));
  if (!max) return false;
  return iitwEditDistance(x, y, max) <= max;
}

/* True when any word of `text` is the query word, contains it, or is within a
   slip of it. This is the one call the searches make. */
function iitwNearIn(queryWord, text) {
  const q = iitwFoldForMatch(queryWord);
  if (!q) return false;
  const words = iitwFoldForMatch(text).split(/[^a-z0-9\u0621-\u064A]+/).filter(Boolean);
  for (const w of words) {
    if (w === q || w.indexOf(q) >= 0) return true;
    if (iitwNearWord(q, w)) return true;
    /* A long word only has to START near the query: "forgivness" should find
       "forgiveness" inside "forgiving" as well. */
    if (w.length > q.length && q.length >= 5 && iitwNearWord(q, w.slice(0, q.length))) return true;
  }
  return false;
}

/* Every word of the query has to be found, each of them allowed its own slip.
   Words of one or two letters are ignored, as they are everywhere else. */
function iitwNearAll(query, text) {
  const qs = iitwFoldForMatch(query).split(/[^a-z0-9\u0621-\u064A]+/).filter(w => w.length > 2);
  if (!qs.length) return false;
  return qs.every(w => iitwNearIn(w, text));
}

function iitwTranslitWords(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/['’`ʿʾ]/g, "")     // Sa'd → sad, Ja'far → jafar
    .replace(/[^a-z]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(iitwTranslitWord)
    .filter(Boolean);
}

/* Built once per person and cached — the search runs on every keystroke. */
const iitwPersonKeyCache = new Map();
function iitwPersonKeys(person) {
  let k = iitwPersonKeyCache.get(person.id);
  if (k) return k;
  /* Canonicalised, so a name that CONTAINS another person's name is reachable
     by either spelling of it. Fatimah bint Muhammad was returned by
     "Muhammad" and not by "Mohammed", because the alias table only ever
     applied to the person whose own id it was - and her id is `fatimah`. */
  const words = iitwTranslitWords(person.name).map(iitwCanonWord)
    .concat(iitwTranslitWords(person.id.replace(/-/g, " ")).map(iitwCanonWord));
  /* The person's own aliases are added UNFOLDED. That is deliberate: this is
     where "Isaac" reaches Ishaq and "Ahmad" reaches the Prophet, and those
     two are kept out of the canonical fold on purpose (see
     IITW_TEXT_ALIAS_SKIP), so they have to survive here as themselves. */
  (IITW_TRANSLIT_ALIASES[person.id] || []).forEach(a => {
    iitwTranslitWords(a).forEach(w => words.push(w));
  });
  k = { words: new Set(words), joined: words.join("") };
  iitwPersonKeyCache.set(person.id, k);
  return k;
}

/* The same skeleton, for the FREE TEXT of a person rather than the name.

   Why this is needed. The spelling folding above was only ever applied to
   names, so `title` and `summary` were still matched against the RAW query.
   The effect was that the two spellings of one name returned two different
   result sets, because the site's own prose is not spelt consistently: the
   summaries say "Omar" and "Osman" while the ids are `umar` and `uthman`.
   Measured before this fix: Omar 3 / Umar 2, Osman 3 / Uthman 2,
   Aisha 5 / Aishah 1, Abu Bakr 6 / AbuBakr 1. Whichever spelling the reader
   did not type silently lost results, with nothing to show it had happened.

   Whole words only, out of a Set. Never a substring - that is the trap that
   made "Ali" return seventeen people, and it is not reachable from here. */

/* Some pairs the mechanical rules cannot bridge, because the two spellings
   genuinely reduce to different skeletons: `mohammed` folds to muhamid and
   `muhammad` to muhamad; `yousef` to yusif and `yusuf` to yusuf. The alias
   table above already bridges those for NAMES. This map bridges them for the
   prose as well, by folding both sides to one canonical form.

   NOT every alias is carried over. The table above also maps a person to the
   name a reader may know from the Bible - Enoch, Jethro, Isaac, Elias - and
   maps `ahmad` to `muhammad`. Those belong in a NAME lookup: someone typing
   Isaac should find Ishaq. They do not belong here, because folding them into
   the prose would report every summary that mentions Muhammad as a match for
   a reader searching Ahmad, which is a different name and would bury the real
   results under scores of passing mentions. So this list is spelling variants
   only. */
const IITW_TEXT_ALIAS_SKIP = new Set(["enoch", "jethro", "isaac", "elias",
                                      "ahmad", "ahmed"]);

const IITW_ALIAS_FOLD = (function () {
  const m = new Map();
  Object.keys(IITW_TRANSLIT_ALIASES).forEach(function (canon) {
    const cw = iitwTranslitWords(canon);
    if (cw.length !== 1) return;               // single-word names only
    IITW_TRANSLIT_ALIASES[canon].forEach(function (a) {
      if (IITW_TEXT_ALIAS_SKIP.has(a)) return;
      const aw = iitwTranslitWords(a);
      if (aw.length === 1) m.set(aw[0], cw[0]);
    });
  });
  return m;
})();

function iitwCanonWord(w) {
  return IITW_ALIAS_FOLD.get(w) || w;
}

const iitwPersonTextCache = new Map();
function iitwPersonTextKeys(person) {
  let k = iitwPersonTextCache.get(person.id);
  if (k) return k;
  k = {
    title:   new Set(iitwTranslitWords(person.title).map(iitwCanonWord)),
    summary: new Set(iitwTranslitWords(person.summary).map(iitwCanonWord))
  };
  iitwPersonTextCache.set(person.id, k);
  return k;
}

/* ---------- Global "Search a Person" logic ----------
   Used on search.html. Searches PROPHETS + COMPANIONS (from data.js)
   by name, title, or summary text and renders result cards with refs.
------------------------------------------------------- */
/* THE ONE PERSON SCORER. It lived inside runPersonSearch, so only
   search.html had it; the Prophets and Companions pages filtered with a bare
   `includes()` and got none of it. Measured on those two pages, September
   2026: "umar", "uthman", "abubakr", "ابو بكر", "ابراهيم" and "عايشة" all
   returned NOTHING, "isa" put Ishaq (Isaac) above Isa, and "ali" put Abu
   Bakr first. Returns [{ person, score, why }], best first. */
/* «قصة سيدنا يوسف», «من هو عمر بن الخطاب», «بحث عن خديجة», "story of prophet
   Musa": how people really ask for a person (30 December 2026: all four found
   nobody, because every word typed had to be part of the name). The words
   that only ask are taken off, and only when the sentence as typed names
   nobody, so that no search that worked is changed by it. */
const IITW_NAME_ASK = new Set(("قصه قصة قصص حكايه حكاية حكايات سيره سيرة حياه حياة من مين هو هي هوا كان كانت عن على سيدنا سيدتنا السيده السيدة سيده سيدة " +
  "النبي نبي نبينا الرسول رسول الله الصحابي الصحابيه الصحابية الجليل الجليله الجليلة الخليفه الخليفة الراشد احكيلي احكي لي اعرف معلومات بحث موضوع تعبير نبذه نبذة " +
  "مختصر مختصره مختصرة كامله كاملة كامل للاطفال عليه عليها السلام رضي عنه عنها عنهما عنهم ارضاه وارضاه صلى وسلم ﷺ في القران القرآن الاسلام الإسلام اسم اللي الذي التي صاحب " +
  "story stories of the a an prophet prophets messenger companion companions sahabi sahaba caliph imam life biography history seerah sirah who is was what about tell me " +
  "in islam quran with that whom for kids short full pbuh ra peace be upon him her may allah pleased with").split(" ").map(w => w.replace(/[أإآٱ]/g, "ا")));
/* «أم المؤمنين عائشة»: taken off after the rest, for «أم سلمة» is a name. */
const IITW_NAME_ASK2 = new Set(["ام", "المومنين", "المؤمنين", "امهات", "mother", "believers"]);
/* What a prophet is asked for by, when his name does not come to mind. */
const IITW_KNOWN_BY = { yunus: ["whale", "الحوت"], nuh: ["ark", "flood", "السفينه", "السفينة", "الطوفان"], salih: ["الناقه", "الناقة"],
                        sulaiman: ["hoopoe", "الهدهد"], musa: ["pharaoh", "العصا"] };
function iitwScorePeople(query, people) {
  const typed = iitwScoreAsTyped(query, people);
  if (typed.some(x => x.why === "name")) return typed;
  const fold = w => w.toLowerCase().replace(/[أإآٱ]/g, "ا");
  const words = String(query || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g, "").split(/[\s؟?!.،,:«»"]+/).filter(Boolean);
  const name = words.filter(w => !IITW_NAME_ASK.has(fold(w)));
  const bare = name.filter(w => !IITW_NAME_ASK2.has(fold(w)));
  for (const left of [name, bare]) {
    if (!left.length || left.length === words.length) continue;
    const found = iitwScoreAsTyped(left.join(" "), people);
    if (found.some(x => x.why === "name" || x.why === "title")) return found;
  }
  if (name.length && name.length <= 2 && !typed.some(x => x.why === "title")) {
    const by = people.filter(p => (IITW_KNOWN_BY[p.id] || []).some(k => name.some(w => fold(w) === fold(k))));
    if (by.length) return by.map(person => ({ person, score: 40, why: "title" }));
  }
  return typed;
}

function iitwScoreAsTyped(query, people) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  /* A query of nothing but function words names nobody: "the" listed Yahya
     (John the Baptist), Idris and Nuh as matches. */
  if (!/[ء-ي]/.test(q) &&
      q.split(/[^a-z']+/).filter(Boolean).every(w => /^(?:the|a|an|of|and|or|in|on|to|is|al)$/.test(w))) return [];

  /* ---------- Matching ----------
     This used to be a bare `includes()` on every field, which had two bad
     consequences that were both reported:

       "Ali"   returned SEVENTEEN people, because the letters a-l-i sit
               inside Salih, Khalid, Malik, Salim and Ja'far ibn Abi Talib.
       "Yusuf" returned Yaqub level with Yusuf, because Yusuf is named in
               his father's summary — with nothing on the card to say that
               was why it appeared.

     So Latin text is now matched on WORD BOUNDARIES, Arabic word by word
     after stripping harakat, and every hit carries a score and a reason.
     A name match outranks a passing mention, and the card says which it
     was, so a result can never look like an answer when it is really a
     cross-reference. */
  const qLatin = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const wordRe = new RegExp("(^|[^a-z])" + qLatin + "([^a-z]|$)", "i");
  const startsRe = new RegExp("(^|[^a-z])" + qLatin, "i");

  const stripAr = s => String(s || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/ئ/g, "ي").replace(/ؤ/g, "و");      // "عايشة" is how many people type عائشة
  /* Folding ى to ي makes the preposition على into the NAME علي, so "علي"
     reported twenty-four people as "mentioned in this person's story" for
     every "على" in their summaries. The few particles that collide are
     dropped from the TEXT before it is folded; a name is never one of them. */
  const AR_PARTICLES = new Set(["على", "إلى", "الى", "حتى", "متى", "لدى", "سوى"]);
  const arWords = txt => new Set(String(txt || "")
    .replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "")
    .split(/[^ء-ي]+/).filter(w => w && !AR_PARTICLES.has(w))
    .map(stripAr));

  /* The Arabic query must be split into WORDS the same way the text is.
     It was previously kept whole — so "أبو بكر" was compared, space and all,
     against a set of single words, and nothing can ever equal it. The effect
     was that EVERY multi-word Arabic search returned nothing: أبو بكر,
     عمر بن الخطاب and خالد بن الوليد all found zero, while their English
     spellings found 34, 15 and 5. Reported by the owner, who reads the site
     in Arabic.

     Every word must be present (the same rule the Latin side already used),
     and each is still matched WHOLE — never as a substring, which is the
     trap that has cost this site three separate bugs. */
  const qArWords = stripAr(query.trim()).split(/[^ء-ي]+/).filter(Boolean);
  const arWordHit = (set, qw) =>
    [...set].some(w => w === qw || w === "ال" + qw ||
      (w.length > qw.length && w.endsWith(qw) && w.length - qw.length <= 2));
  const hasArWord = txt => {
    if (!qArWords.length || !/[ء-ي]/.test(query)) return false;
    const set = arWords(txt);
    return qArWords.every(qw => arWordHit(set, qw));
  };

  /* The query reduced to the same skeleton as the names. `qJoined` exists so
     a reader who runs the words together ("AbuBakr") still lands on the
     person; it must be a PREFIX of the whole name, not a substring, or short
     queries would start matching the middle of unrelated names. */
  const qWords = iitwTranslitWords(query);
  const qJoined = qWords.join("");
  /* Every query word must be present as a WHOLE word in the folded text. */
  const translitTextHit = set => {
    if (!qWords.length || /[ء-ي]/.test(query)) return false;
    return qWords.every(w => set.has(iitwCanonWord(w)));
  };

  const translitHit = person => {
    if (!qWords.length || /[ء-ي]/.test(query)) return false;
    const keys = iitwPersonKeys(person);
    if (qWords.every(w => keys.words.has(w) || keys.words.has(iitwCanonWord(w)))) return true;
    return qWords.length === 1 && qJoined.length >= 6 && keys.joined.startsWith(qJoined);
  };

  return people.map(person => {
    let score = 0;
    let why = "";
    const name = person.name.toLowerCase();

    if (name === q || person.id.toLowerCase() === q) { score = 120; why = "name"; }
    else if (startsRe.test(name)) { score = 100; why = "name"; }
    else if (wordRe.test(name)) { score = 90; why = "name"; }
    else if (wordRe.test(person.id.replace(/-/g, " "))) { score = 85; why = "name"; }
    else if (hasArWord(person.arabic)) { score = 95; why = "name"; }
    /* Scored just under an exact-word name match: a spelling variant is still
       a name match, but a reader who typed the site's own spelling should not
       be outranked by one who typed a variant. */
    else if (translitHit(person)) { score = 80; why = "name"; }
    else if (wordRe.test(person.title)) { score = 45; why = "title"; }
    else if (person.titleAr && hasArWord(person.titleAr)) { score = 45; why = "title"; }
    /* A spelling variant found in the prose. Scored one under the literal
       match so a reader who typed the site's own spelling still ranks first,
       and placed after it so this tier can only ever ADD a person to the
       list, never reorder the people who were already matching. */
    else if (translitTextHit(iitwPersonTextKeys(person).title)) { score = 44; why = "title"; }
    else if (wordRe.test(person.summary)) { score = 20; why = "mention"; }
    else if (person.summaryAr && hasArWord(person.summaryAr)) { score = 20; why = "mention"; }
    else if (translitTextHit(iitwPersonTextKeys(person).summary)) { score = 19; why = "mention"; }

    return { person, score, why };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}

/* The reason a person is in a list, said on the card — a cross-reference
   must never look like an answer (see runPersonSearch). */
function iitwMatchBadge(why, query) {
  const qh = escapeHtml(query);
  return why === "mention"
    ? `<span class="match-why match-mention">
         <span class="en-only">Not a name match — "${qh}" appears in this person's story</span>
         <span class="ar-only" dir="rtl">ليست مطابقة اسم — «${qh}» مذكورٌ في سيرة هذا الشخص</span>
       </span>`
    : why === "title"
    ? `<span class="match-why match-title">
         <span class="en-only">Matched their title, not their name</span>
         <span class="ar-only" dir="rtl">مطابقةٌ في اللقب لا في الاسم</span>
       </span>`
    : "";
}

function runPersonSearch(query) {
  const resultsEl = document.getElementById("searchResults");
  if (!resultsEl) return;

  const q = query.trim().toLowerCase();
  resultsEl.innerHTML = "";

  if (!q) {
    resultsEl.innerHTML = "";
    return;
  }

  const scored = iitwScorePeople(query, ALL_PEOPLE);
  const matches = scored.map(x => x.person);
  const reasonOf = {};
  scored.forEach(x => { reasonOf[x.person.id] = x.why; });

  if (matches.length === 0) {
    resultsEl.innerHTML = `<div class="no-results">
      <span class="en-only">Nothing found for "<strong>${escapeHtml(query)}</strong>". Try a name — "Musa", "Abu Bakr", "Aisha" — or a subject in a word or two — "patience", "zakat", "sleep".
      <br><br>Describing a <strong>situation</strong> instead? The <a href="guidance.html" style="color:var(--green);text-decoration:underline;">Guidance page</a> matches your situation to verses and hadith.</span>
      <span class="ar-only" dir="rtl">لم نجد شيئًا عن «<strong>${escapeHtml(query)}</strong>». جرّب اسمًا — موسى، أبو بكر، عائشة — أو موضوعًا بكلمة أو كلمتين — الصبر، الزكاة، النوم.
      <br><br>أتصف <strong>حالةً</strong> تمرّ بها؟ <a href="guidance.html" style="color:var(--green);text-decoration:underline;">صفحة التوجيه</a> تعرض لك الآيات والأحاديث المتعلقة بها.</span>
    </div>`;
    return;
  }

  matches.forEach(person => {
    const card = document.createElement("div");
    card.className = "result-card";

    /* Seventeen of the companions are women (WOMEN_IDS, js/data.js). This
       card called Khadijah «صحابيّ» and offered «اقرأ سيرته كاملة … ووفاته». */
    const she = typeof WOMEN_IDS !== "undefined" && WOMEN_IDS.has(person.id);
    const categoryLabel = person.category === "prophet"
      ? `<span class="en-only">Prophet</span><span class="ar-only" dir="rtl">نبيّ</span>`
      : she ? `<span class="en-only">Companion (Sahabiyyah)</span><span class="ar-only" dir="rtl">صحابيّة</span>`
            : `<span class="en-only">Companion (Sahabi)</span><span class="ar-only" dir="rtl">صحابيّ</span>`;

    /* Say WHY this person is in the list. A cross-reference must never look
       like an answer: searching "Yusuf" surfaces his father Yaqub because
       Yusuf is named in Yaqub's story, and without this badge that reads as
       though the site thinks Yaqub is Yusuf. */
    const badge = iitwMatchBadge(reasonOf[person.id], query);

    /* The full life, where one is written. The summary alone was the whole
       result before, so someone searching a name got three lines about a
       person this site has a complete biography for. */
    const life = (typeof FULL_LIVES !== "undefined") ? FULL_LIVES[person.id] : null;
    const lifePart = (en, ar, labelEn, labelAr) => (!en && !ar) ? "" : `
      <div class="life-part">
        <div class="life-part-head">
          <span class="en-only">${labelEn}</span>
          <span class="ar-only" dir="rtl">${labelAr}</span>
        </div>
        ${en ? `<p class="en-only">${en}</p>` : ""}
        ${ar ? `<p class="life-ar" dir="rtl">${ar}</p>` : ""}
      </div>`;

    /* Each source reads "<what it supports>: <the citation>". Only the
       citation may reach the reference translator (the tad-ref class): the
       whole line went through it here, and the English label came out
       mangled word by word — «Take the قرآن عن four», «Harun و his speech».
       The label's Arabic is LIFE_LABELS_AR (js/lives.js), as on the
       Prophets and Companions pages. */
    const srcLine = s => {
      const i = s.indexOf(": ");
      if (i === -1) return `<li><span class="tad-ref">${s}</span></li>`;
      const en = s.slice(0, i + 1);
      const ar = (typeof LIFE_LABELS_AR !== "undefined" && LIFE_LABELS_AR[en]) || "";
      return `<li><span class="ls-what"><span class="en-only">${en}</span>${ar ? `<span class="ar-only" dir="rtl">${ar}</span>` : ""}</span> <span class="tad-ref">${s.slice(i + 2)}</span></li>`;
    };

    const fullLife = !life ? "" : `
      <details class="full-life">
        <summary>
          ${she
            ? `<span class="en-only">📖 Read her full life — before Islam, the moment she believed, what changed, her greatest hour, and her death</span>
               <span class="ar-only" dir="rtl">📖 اقرأ سيرتها كاملة — قبل الإسلام، ولحظة الإيمان، وما تغيّر، وأعظم مواقفها، ووفاتها</span>`
            : `<span class="en-only">📖 Read his full life — before Islam, the moment he believed, what changed, his greatest hour, and his death</span>
               <span class="ar-only" dir="rtl">📖 اقرأ سيرته كاملة — قبل الإسلام، ولحظة الإيمان، وما تغيّر، وأعظم مواقفه، ووفاته</span>`}
        </summary>
        <div class="full-life-body">
          ${lifePart(life.message, life.messageAr, "The message he was sent with", "الرسالة التي أُرسل بها")}
          ${lifePart(life.before, life.beforeAr, "Before", "قبل ذلك")}
          ${lifePart(life.islam, life.islamAr, she ? "The moment she believed" : "The moment he believed", "لحظة الإيمان")}
          ${lifePart(life.change, life.changeAr, she ? "What changed in her" : "What changed in him", she ? "ما تغيّر فيها" : "ما تغيّر فيه")}
          ${lifePart(life.greatest, life.greatestAr, she ? "Her greatest hour" : "His greatest hour", she ? "أعظم مواقفها" : "أعظم مواقفه")}
          ${lifePart(life.death, life.deathAr, she ? "Her death" : "His death", she ? "وفاتها" : "وفاته")}
          ${(life.sources && life.sources.length) ? `<div class="refs life-sources">
            <strong><span class="en-only">Sources — each with its rank</span><span class="ar-only" dir="rtl">المصادر ودرجة كلٍّ منها</span></strong>
            <ul>${life.sources.map(srcLine).join("")}</ul>
          </div>` : ""}
        </div>
      </details>`;

    card.innerHTML = `
      <span class="category">${categoryLabel}</span>
      <h3><span class="en-only">${person.name} </span><span style="font-family:'Amiri',serif; color: var(--green); font-size:1.1rem;">${person.arabic}</span></h3>
      ${badge}
      <p class="en-only" style="color: var(--gold); font-weight:600; font-size:0.85rem; margin-bottom: 8px;">${person.title}</p>
      ${person.titleAr ? `<p class="ar-only" dir="rtl" style="color: var(--gold); font-weight:600; font-size:0.9rem; margin-bottom: 8px;">${person.titleAr}</p>` : ""}
      <p class="en-only">${person.summary}</p>
      ${person.summaryAr ? `<p dir="rtl" style="font-family:'Amiri',serif; font-size:1.05rem; line-height:1.9; color: var(--green-dark); text-align:right; background: var(--green-pale); border-radius:8px; padding:10px 14px; margin-bottom:12px;">${person.summaryAr}</p>` : ""}
      ${fullLife}
      <div class="refs">
        <strong>References:</strong>
        <ul>${person.refs.map((r, i) => (person.refsAr && person.refsAr[i])
          ? `<li><span class="en-only">${r}</span><span class="ar-only" dir="rtl">${person.refsAr[i]}</span></li>`
          : `<li>${r}</li>`).join("")}</ul>
      </div>
      <p class="own-page"><a href="${person.category === "prophet" ? "prophets" : "companions"}/${person.id}.html"><span class="en-only">Open it on a page of its own, easy to send</span><span class="ar-only" dir="rtl">افتحها في صفحةٍ وحدها، يسهل إرسالها</span></a></p>
    `;
    resultsEl.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ------------------------------------------------------------
   WHEN A SEARCH HAS NOTHING — never a dead end.
   A reader who is told "nothing found" leaves, and asks somewhere else.
   So the empty answer offers the two things that can still help: the
   other search on this site (a sentence about your life is read best on
   the Guidance page, a name or a subject by the site search), and sending
   the question itself to us — it goes into the message box at the foot of
   the page, ready to send, where every message is read.
   `other` is "guidance" or "search": the page to offer.
   ------------------------------------------------------------ */
function iitwAskUsHtml(q, other) {
  const enc = encodeURIComponent(q || "");
  const toG = other === "guidance";
  return `<div class="ask-us">
    <a class="btn btn-outline btn-small" href="${toG ? "guidance.html" : "search.html"}?q=${enc}">${toG ? "🧭" : "🔎"} <span class="en-only">${toG ? "Ask it on the Guidance page" : "Search the whole site"}</span><span class="ar-only" dir="rtl">${toG ? "اسأله في صفحة التوجيه" : "ابحث في الموقع كلّه"}</span></a>
    <button type="button" class="btn btn-primary btn-small" data-q="${escapeHtml(q || "")}" onclick="iitwAskUs(this.getAttribute('data-q'))">✉️ <span class="en-only">Send us your question</span><span class="ar-only" dir="rtl">أرسل لنا سؤالك</span></button>
  </div>`;
}
function iitwAskUs(q) {
  const box = document.getElementById("iitwFbMsg");
  if (!box) { location.hash = "feedback"; return; }
  const ar = document.documentElement.classList.contains("lang-ar");
  if (q && !box.value.trim()) box.value = (ar ? "سؤالي: " : "My question: ") + q;
  box.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => {
    try { box.focus({ preventScroll: true }); } catch (e) { box.focus(); }
    /* A smooth scroll that never ran (a page that is not being drawn just
       then) must not leave the reader where they were: jump instead. */
    const r = box.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) box.scrollIntoView({ behavior: "instant", block: "center" });
  }, 700);
}

/* ============================================================
   SITE-WIDE FEEDBACK
   ------------------------------------------------------------
   The feedback form used to live on the courses page only. It is
   now injected above the footer of every page from here, so there
   is one copy to maintain rather than fourteen.

   WHERE A MESSAGE GOES (17 December 2026): straight into the
   owner's Supabase (table lbq_messages, supabase/messages.sql)
   the moment Send is pressed, and the staff page lists it on any
   device he signs in from. The function answers with the new
   row's number, and only that answer lets the form say
   "received".

   Before that day the form opened the visitor's mail app and kept
   a copy on the visitor's own phone. A message reached the owner
   only if the visitor pressed Send a second time, in the mail
   app, and the staff page could list only what had been sent from
   the device it was opened on. He saw that list empty and asked
   how it could be called connected.

   The mail app is now only the way round a failure: if Supabase
   cannot be reached (no network, the service down, the flood
   guard), the form opens it with the message ready, as before, so
   nothing a visitor writes is lost. Nothing is kept on the device
   any more: nothing reads it.
   ============================================================ */

const IITW_FEEDBACK_TO = "ammarwalidyounis@gmail.com";

async function iitwSendFeedback(e) {
  if (e) e.preventDefault();
  const nameEl = document.getElementById("iitwFbName");
  const replyEl = document.getElementById("iitwFbReply");
  const msgEl = document.getElementById("iitwFbMsg");
  const noteEl = document.getElementById("iitwFbNote");
  if (!msgEl) return;

  const name = (nameEl && nameEl.value.trim()) || "";
  const reply = (replyEl && replyEl.value.trim()) || "";
  const body = msgEl.value.trim();
  if (!body) return;

  /* Both languages in the note itself: it is written after i18n.js has run. */
  const two = (en, arT) => '<span class="en-only">' + en + '</span><span class="ar-only" dir="rtl">' + arT + '</span>';
  const say = html => { if (noteEl) { noteEl.style.display = ""; noteEl.innerHTML = html; } };
  const btn = msgEl.form ? msgEl.form.querySelector("button[type=submit]") : null;
  if (btn) btn.disabled = true;
  say(two("Sending…", "جارٍ الإرسال…"));

  const page = location.pathname || "/";
  let test = false;
  try { test = /[?&]lbq-test=1(&|$)/.test(location.search) || sessionStorage.getItem("lbq-test") === "1"; } catch (err) {}
  const ua = navigator.userAgent || "";
  const device = (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || (/Android/.test(ua) && !/Mobile/.test(ua))) ? "tablet"
               : /Mobi|iPhone|iPod|Android/.test(ua) ? "phone" : "computer";

  const row = {
    name: name, reply_to: reply, message: body, page: page,
    lang: document.documentElement.classList.contains("lang-ar") ? "ar" : "en",
    device: device, test: test
  };
  /* No connection at all (the site works offline now, so a reader may
     write to us from a train): kept on this device and sent by itself when
     the connection comes back — iitwOutboxSend. */
  if (navigator.onLine === false && iitwOutboxAdd(row)) {
    if (btn) btn.disabled = false;
    msgEl.value = "";
    if (nameEl) nameEl.value = "";
    if (replyEl) replyEl.value = "";
    say(two("📴 There is no connection just now, so your message is kept on this device. It is sent by itself the moment you are connected.",
            "📴 لا يوجد اتصال الآن، فحُفظت رسالتك على هذا الجهاز، وتُرسَل وحدها حين تتصل."));
    return;
  }
  let saved = false;
  try {
    const r = await iitwCloudCall("lbq_message", row, 15000);
    saved = !!(r && r.ok === true && r.id);
  } catch (err) { saved = false; }
  if (btn) btn.disabled = false;

  if (saved) {
    msgEl.value = "";
    if (nameEl) nameEl.value = "";
    if (replyEl) replyEl.value = "";
    say(two("✓ Received, thank you. Your message is saved, and it will be read.",
            "✓ وصلت رسالتك، جزاك الله خيرًا. حُفظت، وستُقرأ."));
    return;
  }

  /* Supabase could not be reached: the mail app, as before, so nothing is
     lost. The boxes keep what was typed, in case the mail app does not open. */
  say(two("Our inbox could not be reached just now, so your mail app is opening with your message ready. Press Send there. If it does not open, write to <strong>" + IITW_FEEDBACK_TO + "</strong>.",
          "تعذّر الوصول إلى صندوق الرسائل الآن، فسيُفتح تطبيق البريد ورسالتك فيه جاهزة؛ اضغط «إرسال» هناك. فإن لم يُفتح فراسلنا على <strong>" + IITW_FEEDBACK_TO + "</strong>."));
  const subject = "Live by the Quran — Feedback" + (name ? " from " + name : "") + " (" + page + ")";
  const mailBody = body + (reply ? "\n\nReply to: " + reply : "") +
    "\n\n—\nSent from: " + page + "\n" + new Date().toLocaleString();
  window.location.href = "mailto:" + IITW_FEEDBACK_TO +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(mailBody);
}

/* Messages written with no connection, waiting on this device. Sent one by
   one when the page opens connected or the connection comes back; each
   leaves the list only once the inbox has said it has it. */
const IITW_OUTBOX = "iitw-outbox";
function iitwOutboxRead() {
  try { const l = JSON.parse(localStorage.getItem(IITW_OUTBOX) || "[]"); return Array.isArray(l) ? l : []; }
  catch (e) { return []; }
}
function iitwOutboxAdd(row) {
  try {
    const l = iitwOutboxRead();
    l.push(row);
    localStorage.setItem(IITW_OUTBOX, JSON.stringify(l.slice(-20)));
    return true;
  } catch (e) { return false; }
}
let iitwOutboxBusy = false;
async function iitwOutboxSend() {
  if (iitwOutboxBusy || navigator.onLine === false) return;
  let list = iitwOutboxRead();
  if (!list.length) return;
  iitwOutboxBusy = true;
  let sent = 0;
  try {
    while (list.length) {
      let ok = false;
      try {
        const r = await iitwCloudCall("lbq_message", list[0], 15000);
        ok = !!(r && r.ok === true && r.id);
      } catch (e) { ok = false; }
      if (!ok) break;
      sent++;
      list = iitwOutboxRead().slice(1);
      try { localStorage.setItem(IITW_OUTBOX, JSON.stringify(list)); } catch (e) { break; }
    }
  } finally { iitwOutboxBusy = false; }
  if (sent && typeof window.iitwToast === "function") {
    const ar = document.documentElement.classList.contains("lang-ar");
    window.iitwToast(ar ? "✓ وصلت رسالتك التي كتبتها وأنت بلا اتصال، جزاك الله خيرًا."
                        : "✓ The message you wrote with no connection has been received, thank you.");
  }
}

function iitwInjectFeedback() {
  // The staff dashboard has its own panel for reading feedback; it does not
  // need a form for sending it.
  const page = (location.pathname.split("/").pop() || "index.html");
  if (page === "staff.html") return;
  if (document.getElementById("feedback")) return;

  const footer = document.querySelector("footer");
  if (!footer) return;

  const sec = document.createElement("section");
  sec.className = "fb-section";
  sec.id = "feedback";
  sec.innerHTML = `
    <div class="container" style="max-width:660px;">
      <h2 class="section-title">💬 Tell Us What You Think</h2>
      <div class="divider"></div>
      <p class="section-sub" style="margin-top:16px;">
        <span class="en-only">Found a mistake in a reference, a word translated wrongly, or something that would make this site better? Tell us — every message is read.</span><span class="ar-only" dir="rtl" style="font-family:'Amiri',serif;font-size:1.05rem;">وجدتَ خطأً في مرجع، أو ترجمةً غير دقيقة، أو عندك فكرة تُحسّن الموقع؟ اكتب لنا — كل رسالة تُقرأ.</span>
      </p>
      <form class="fb-form" onsubmit="iitwSendFeedback(event)">
        <label for="iitwFbName">Your name (optional)</label>
        <input type="text" id="iitwFbName" autocomplete="name" />
        <label for="iitwFbReply">If you want a reply: your email or phone (optional)</label>
        <input type="text" id="iitwFbReply" autocomplete="email" dir="auto" />
        <label for="iitwFbMsg">Your message</label>
        <div class="fb-mic-wrap">
          <textarea id="iitwFbMsg" required dir="auto"
            placeholder="Describe the problem or your suggestion…"></textarea>
          <button type="button" id="iitwFbMic" class="mic-btn" title="Speak instead of typing">🎤</button>
        </div>
        <div class="fb-mic-row">
          <select id="iitwFbMicLang" aria-label="Speaking language">
            <option value="ar-SA">🎤 أتحدّث بالعربية</option>
            <option value="en-US">🎤 I speak English</option>
          </select>
          <button type="submit" class="btn btn-primary">Send Feedback</button>
        </div>
        <div id="iitwFbMicStatus" class="mic-status"></div>
        <p id="iitwFbNote" class="fb-note" style="display:none;"></p>
      </form>
    </div>`;
  footer.parentNode.insertBefore(sec, footer);
  iitwWireFeedbackMic();
  if (window.applyI18n) window.applyI18n();
}

/* ------------------------------------------------------------
   THE MIC ON THE FEEDBACK BOX

   Asked for directly. The point of it: the people most likely to
   catch a mistake on this site — a wrong reference, a word
   translated badly — are often the ones least willing to type a
   paragraph on a phone, and in Arabic on a Latin keyboard that is
   worse still.

   The behaviour is copied from the Guidance mic deliberately,
   because that one was already corrected once for a real fault:
   the browser ends recognition the moment you stop talking, so a
   mic that is not `continuous` shuts while the person is still
   thinking of the next sentence. `continuous`, plus restarting in
   `onend` unless stop was actually clicked, is what fixes it.
   `wants` holds that intention.

   Only what is NEW and final is appended — with `continuous` the
   results array accumulates across the session, so appending the
   whole of it on every event pastes the same sentence again at
   every pause.

   IF THE BROWSER HAS NO SPEECH API THE BUTTON IS REMOVED, not
   left on the page to explain itself when pressed. A control that
   is visible is a promise that it works.
   ------------------------------------------------------------ */
function iitwWireFeedbackMic() {
  const btn = document.getElementById("iitwFbMic");
  const box = document.getElementById("iitwFbMsg");
  const status = document.getElementById("iitwFbMicStatus");
  const langSel = document.getElementById("iitwFbMicLang");
  if (!btn || !box || !status || !langSel) return;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {                       // no promise we cannot keep
    btn.remove();
    langSel.remove();
    return;
  }

  /* Start on the language the reader is already reading the site in.
     Read the STORED preference, not the `lang-ar` class: this runs from
     `iitwInjectFeedback` on DOMContentLoaded, and i18n.js loads after
     main.js on every page, so the class is not on <html> yet. Testing the
     class defaulted an Arabic reader to English dictation. */
  let iitwLang = "en";
  try { iitwLang = localStorage.getItem("iitw-lang") === "ar" ? "ar" : "en"; }
  catch (e) { /* private mode — fall back to the class, then to English */
    iitwLang = document.documentElement.classList.contains("lang-ar") ? "ar" : "en"; }
  langSel.value = iitwLang === "ar" ? "ar-SA" : "en-US";

  const SAY_LISTENING = ["● Listening — take your time, click the mic again to stop",
                         "● أستمع إليك — خذ وقتك، واضغط الميكروفون ثانيةً للإيقاف"];

  let rec = null, listening = false, wants = false;

  btn.addEventListener("click", () => {
    if (listening) {
      wants = false;
      listening = false;
      if (rec) rec.stop();
      btn.classList.remove("listening");
      iitwSay(status, "■ Microphone off", "■ أُغلق الميكروفون");
      return;
    }

    wants = true;
    rec = new SR();
    rec.lang = langSel.value;
    rec.interimResults = true;
    rec.continuous = true;

    rec.onstart = () => {
      listening = true;
      btn.classList.add("listening");
      iitwSay(status, SAY_LISTENING[0], SAY_LISTENING[1]);
    };

    rec.onresult = e => {
      let fresh = "", interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) fresh += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      fresh = iitwCleanDictation(fresh.trim());
      if (fresh) {
        box.value = (box.value ? box.value.trim() + " " : "") + fresh;
      }
      if (interim.trim()) status.textContent = "● " + iitwCleanDictation(interim.trim());
      else iitwSay(status, SAY_LISTENING[0], SAY_LISTENING[1]);
    };

    rec.onerror = e => {
      if (e.error === "no-speech" || e.error === "aborted") return;  // silence is not a failure
      wants = false;
      listening = false;
      btn.classList.remove("listening");
      if (e.error === "not-allowed") iitwSay(status, "Microphone blocked. Please allow it in your browser.", "تم منع الميكروفون، اسمح به من المتصفح.");
      else iitwSay(status, "The microphone stopped. Click it to start again.", "توقف الميكروفون، اضغطه لتشغيله من جديد.");
    };

    // Chrome closes the session itself after a stretch of silence.
    rec.onend = () => {
      if (wants) {
        try { rec.start(); return; } catch (err) { /* fall through */ }
      }
      listening = false;
      btn.classList.remove("listening");
    };

    rec.start();
  });

  /* Switching language mid-session has to reopen recognition, because
     `lang` is read once when the session starts. The old session must be
     torn down with its `onend` detached first — otherwise the restart
     inside `onend` fires while `wants` is still true and reopens the mic
     on the language just switched away from. */
  langSel.addEventListener("change", () => {
    if (!listening) return;
    wants = false;
    listening = false;
    if (rec) { rec.onend = null; rec.stop(); }
    btn.classList.remove("listening");
    btn.click();                       // reopen, now on the new language
  });
}

document.addEventListener("DOMContentLoaded", iitwInjectFeedback);

/* ============================================================
   READING AIDS — a progress bar and a way back to the top
   ============================================================
   Injected here rather than written into each page, for the same reason the
   feedback form is: one copy to maintain across thirteen pages.

   These exist because of how long the pages on this site actually are. The
   Day of Judgement page runs to fifteen stages, the signs of the Hour and the
   angels; the Golden Age page to forty-one figures and eighteen sections of
   argument. A reader part-way down one of them had no sense of how much was
   left and no way back to the navigation except a long scroll.

   Both are injected only where they earn their place — a page that is barely
   longer than the window gets neither.

   RTL: the button is placed with `inset-inline-end`, so it sits bottom-left
   in Arabic without a separate rule. The progress bar grows with
   `transform: scaleX()` from `transform-origin: left`, which is flipped for
   RTL below in the stylesheet rather than in script.
------------------------------------------------------------- */
function iitwInjectReadingAids() {
  if (document.getElementById("iitwProgress")) return;

  const bar = document.createElement("div");
  bar.id = "iitwProgress";
  bar.className = "iitw-progress";
  bar.innerHTML = '<span class="iitw-progress-fill"></span>';

  const top = document.createElement("button");
  top.id = "iitwToTop";
  top.className = "iitw-to-top";
  top.type = "button";
  top.setAttribute("aria-label", "Back to top");
  top.title = "Back to top";
  top.textContent = "↑";

  document.body.appendChild(bar);
  document.body.appendChild(top);

  top.addEventListener("click", () => {
    // A reader who has turned motion down should not be thrown up the page.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  let ticking = false;
  // rAF-throttled: scroll fires far more often than the screen refreshes, and
  // these pages are tens of thousands of pixels long.
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; iitwUpdateReadingAids(); });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  iitwUpdateReadingAids();
}

/* How far down the page the reader is, 0 to 1. Kept as its own function
   because it is the only arithmetic here worth being sure about, and because
   requestAnimationFrame is paused whenever the page is not being painted —
   so this is the piece that has to be checkable on its own. */
function iitwProgressRatio() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / max));
}

function iitwUpdateReadingAids() {
  const bar = document.getElementById("iitwProgress");
  const top = document.getElementById("iitwToTop");
  if (!bar || !top) return;
  const fill = bar.querySelector(".iitw-progress-fill");

  // A page barely longer than the window needs neither of these.
  if (document.documentElement.scrollHeight <= window.innerHeight * 2.5) {
    bar.classList.remove("on");
    top.classList.remove("on");
    return;
  }

  bar.classList.add("on");
  fill.style.transform = "scaleX(" + iitwProgressRatio() + ")";
  top.classList.toggle("on", window.scrollY > window.innerHeight * 0.9);
}

document.addEventListener("DOMContentLoaded", () => {
  // After the feedback section and any page render, so the height is real.
  setTimeout(iitwInjectReadingAids, 0);
});

/* ---- A link to a section on a long page lands ON that section ----
   guidance.html, judgement.html and golden.html carry data-long-page, and the
   stylesheet lets the browser skip laying out their off-screen sections
   (content-visibility — it took a 3.7-second freeze down to about one). The
   cost: the browser's own jump to #section aims at the stand-in heights of
   the sections above it, and on judgement.html and golden.html 21 of 24
   section links landed thousands of pixels away from their section.

   scrollIntoView makes the browser render the target before it scrolls, so it
   lands. This runs on load, on hashchange, and after a click on a same-page
   link (the browser fires no hashchange when the hash is already that one).
   A second pass after the sections around the target have rendered settles
   it — unless the reader has touched, scrolled or typed in the meantime, so it
   can never pull anyone back to a place they chose to leave. Guarded on
   distance, so it does nothing when the jump already arrived. */
(function () {
  if (!document.body || !document.body.hasAttribute("data-long-page")) return;

  function target() {
    const id = decodeURIComponent((location.hash || "").slice(1));
    if (!id) return null;
    try { return document.getElementById(id); } catch (e) { return null; }
  }

  /* ARRIVING on a #link jumps instantly — that is what a browser does with a
     fresh page anyway, and gliding across a 300,000-pixel page took 2.5
     seconds. A CLICK inside the page keeps the glide the stylesheet asks for
     ("Anchors glide"), redirected to where the target really is. */
  function go(el, instant) {
    const root = document.documentElement;
    if (!instant) { el.scrollIntoView(); return; }
    const was = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    el.scrollIntoView();
    requestAnimationFrame(() => { root.style.scrollBehavior = was; });
  }

  /* Arriving: the whole page is laid out (cv-off), so the jump is exact.
     In the page: no laying-out of everything above — that moved the page by
     tens of thousands of pixels mid-glide — just go to the target, gliding if
     it is close (the stylesheet's "Anchors glide"), and jumping if it is more
     than two screens away, where a glide is a multi-second blur anyway. */
  /* A target inside a closed <details> — a journey step inside a stage's
     "Read it in full" on judgement.html — is opened first: a closed box has
     nothing to land on, and Safari does not open it for a #link by itself. */
  function reveal(el) {
    for (let d = el.parentElement; d; d = d.parentElement)
      if (d.tagName === "DETAILS" && !d.open) d.open = true;
  }

  function land(arriving) {
    const el = target();
    if (!el) return;
    reveal(el);
    const dist = Math.abs(el.getBoundingClientRect().top);
    const instant = arriving || dist > window.innerHeight * 2;
    if (dist > 8) go(el, instant);
    let moved = false;
    const mark = () => { moved = true; };
    ["wheel", "touchstart", "keydown", "mousedown"].forEach(t =>
      window.addEventListener(t, mark, { once: true, passive: true }));
    setTimeout(() => {
      if (!moved && el.isConnected && Math.abs(el.getBoundingClientRect().top) > 8) go(el, instant);
    }, instant ? 700 : 1600);
  }

  window.addEventListener("load", () => land(true));
  window.addEventListener("hashchange", () => land(false));
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute("href");
    if (!h || h.length < 2) return;                 // "#" placeholders run their own code
    setTimeout(() => { if (location.hash === h) land(false); }, 0);
  });
})();

/* ---- "Next:" at the end of each section ----
   The owner, 15 December 2026: a long page should carry the reader on to the
   next part, not leave them to scroll to the bottom. Opt-in: a page's own
   "On this page" menu carries data-next-links, and its links, in order, are
   the sections. At the end of each one, a line names the next. Menu links to
   something smaller than a section (a card inside one) are skipped, so it
   goes section to section. judgement.html has its own (judge-next) and does
   not opt in. The words come from the menu, so the two always match.
   A page that draws its sections after loading (hadith.html's Highlights)
   calls iitwAddNextLines(menu) again once they are drawn. */
function iitwAddNextLines(nav) {
  if (!nav) return;
  const seq = [];
  nav.querySelectorAll('a[href^="#"]').forEach(a => {
    const el = document.getElementById(a.getAttribute("href").slice(1));
    if (el && el.tagName === "SECTION" && !seq.some(s => s.el === el)) seq.push({ el, a });
  });
  const text = (a, cls) => {
    const s = a.querySelector("." + cls);
    return s ? s.textContent.replace(/\s+/g, " ").trim() : "";
  };
  for (let i = 0; i + 1 < seq.length; i++) {
    const nx = seq[i + 1], en = text(nx.a, "en-only"), ar = text(nx.a, "ar-only");
    if (!en || !ar) continue;
    const p = document.createElement("p");
    p.className = "sec-next";
    p.innerHTML = '<a class="judge-next" href="#' + nx.el.id + '"><span class="en-only"></span>' +
      '<span class="ar-only" dir="rtl"></span> <span aria-hidden="true">↓</span></a>';
    p.querySelector(".en-only").textContent = "Next: " + en;
    p.querySelector(".ar-only").textContent = "التالي: " + ar;
    const host = seq[i].el.querySelector(".container") || seq[i].el;
    host.querySelectorAll(":scope > p.sec-next").forEach(old => old.remove());
    host.appendChild(p);
  }
}
iitwAddNextLines(document.querySelector("[data-next-links]"));

/* ---- The header reacts to being scrolled ----
   At the top of a page the bar sits nearly transparent so the hero photograph
   runs behind it; once the page moves it goes opaque and takes a shadow. It
   is the cheapest single change that makes a site feel like an application
   rather than a document.

   Piggy-backs on the reading-aids scroll listener rather than adding a second
   one — the long pages here fire scroll thousands of times. */
function iitwUpdateHeaderState() {
  const h = document.querySelector("header.site-header");
  if (!h) return;
  h.classList.toggle("is-scrolled", window.scrollY > 8);
}

document.addEventListener("DOMContentLoaded", () => {
  iitwUpdateHeaderState();
  window.addEventListener("scroll", () => {
    // Cheap: a class toggle, guarded so it only writes when the state flips.
    iitwUpdateHeaderState();
  }, { passive: true });
});

/* ============================================================
   INSTALLING THE SITE AS AN APP (PWA)
   ============================================================
   Registers the service worker and offers an install button.

   The worker is NETWORK-FIRST — see the long note at the top of sw.js. It
   cannot cause the "reload and see no change" problem, because when the
   network is available the network always wins. bump-version.sh keeps
   working exactly as it did.

   Registration is deferred to the `load` event so it never competes with the
   page's own scripts for bandwidth on a phone.
------------------------------------------------------------- */
function iitwRegisterServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  // file:// has no service worker support and would throw.
  if (location.protocol !== "https:" && location.hostname !== "localhost") return;

  window.addEventListener("load", () => {
    /* `updateViaCache: "none"` is not optional here.

       The browser caches sw.js ITSELF through the normal HTTP cache. Without
       this, a new worker can sit undelivered: registering "sw.js" returns the
       byte-identical old copy from cache, the browser sees no change, and the
       new version never installs. That is exactly what happened while
       building this — a rewritten worker reported itself active while the
       OLD six-file one was actually running, and the cache stayed nearly
       empty. It is the same class of problem as the asset cache trap, one
       level further down, and bump-version.sh cannot reach it.

       "none" tells the browser to always go to the network for the worker
       script and its imports. */
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
      /* Ask the browser to check for a new worker on every page load. With
         no connection the check fails — a promise that rejects, which a
         try/catch never sees: it was an uncaught error on every page
         opened offline (tools/offlinecheck.py). */
      try { const u = reg.update(); if (u && u.catch) u.catch(() => {}); } catch (e) {}
      /* When a new version is waiting, tell it to take over straight away.
         Without this the reader would have to close every tab before an
         update reached them — which is the cache trap wearing a hat. */
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        if (!sw) return;
        sw.addEventListener("statechange", () => {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            sw.postMessage("iitw-skip-waiting");
          }
        });
      });
    }).catch(() => {/* offline support is a bonus; never break the page for it */});
  });
}

/* ---------- Adding the site to a phone ----------
   Two completely different situations, and the first version got the second
   one wrong badly enough that the owner reported it as broken:

   ANDROID / DESKTOP CHROME & EDGE fire `beforeinstallprompt`. There a real
   Install button works, because there is an API behind it.

   IPHONE HAS NO SUCH API. A web page on iOS cannot add itself to the home
   screen at all — only the person can, through Safari's Share menu. The first
   version still showed a button labelled "Install" there. Pressing it could
   not install anything; it swapped a line of text, and pressing it again did
   nothing at all. A button that names an action and does not perform it is
   broken, and this one was.

   So on iOS there is NO BUTTON. The three steps are shown straight away with
   the Share glyph drawn beside them, so the reader can match it to the icon
   on their own screen. Nothing on the card claims to do something it cannot.

   The glyph is an inline SVG of SHAPES ONLY — no text inside it. Text in an
   SVG is not a node i18n.js can reach, so it would sit in English on an
   Arabic page. That rule is in the handoff and it holds here too. */

const IITW_SHARE_ICON =
  '<svg class="iitw-share-ico" viewBox="0 0 24 24" width="17" height="17" ' +
       'aria-hidden="true" focusable="false">' +
    '<path d="M12 3l4 4h-3v8h-2V7H8l4-4z" fill="currentColor"/>' +
    '<path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" ' +
          'stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

function iitwInjectInstall() {
  if (document.getElementById("iitwInstall")) return;

  // Already installed — the bar would be noise.
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
                       window.navigator.standalone === true;
  if (isStandalone) return;
  if (localStorage.getItem("iitw-install-dismissed") === "1") return;

  /* iPadOS 13+ reports itself as a Mac, so the touch check is needed as well
     or an iPad gets the Android bar and a button that never fires. */
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  let deferred = null;

  const bar = document.createElement("div");
  bar.id = "iitwInstall";
  bar.className = "iitw-install" + (isIOS ? " is-ios" : "");
  bar.hidden = true;

  if (isIOS) {
    /* No button. The steps ARE the content. */
    bar.innerHTML =
      '<div class="iitw-install-text">' +
        '<strong><span class="en-only">Add this site to your home screen</span>' +
          '<span class="ar-only" dir="rtl">أضِف الموقع إلى شاشتك الرئيسية</span></strong>' +
        '<ol class="iitw-ios-steps">' +
          '<li><span class="en-only">Tap the Share button ' + IITW_SHARE_ICON +
                ' at the bottom of Safari</span>' +
              '<span class="ar-only" dir="rtl">اضغط زر المشاركة ' + IITW_SHARE_ICON +
                ' في أسفل سفاري</span></li>' +
          '<li><span class="en-only">Scroll down and choose <strong>Add to Home Screen</strong></span>' +
              '<span class="ar-only" dir="rtl">انزل واختر <strong>إضافة إلى الشاشة الرئيسية</strong></span></li>' +
          '<li><span class="en-only">Tap <strong>Add</strong></span>' +
              '<span class="ar-only" dir="rtl">اضغط <strong>إضافة</strong></span></li>' +
        '</ol>' +
        '<span class="iitw-install-sub">' +
          '<span class="en-only">This only works in Safari. Chrome and Firefox on iPhone cannot add it.</span>' +
          '<span class="ar-only" dir="rtl">هذا يعمل في سفاري فقط. ولا يستطيعه كروم ولا فايرفوكس على الآيفون.</span></span>' +
      '</div>' +
      '<div class="iitw-install-actions">' +
        '<button type="button" class="btn btn-outline btn-small" id="iitwInstallNo">' +
          '<span class="en-only">Got it</span><span class="ar-only" dir="rtl">فهمت</span></button>' +
      '</div>';
  } else {
    bar.innerHTML =
      '<div class="iitw-install-text">' +
        '<strong><span class="en-only">Add this site to your phone</span>' +
          '<span class="ar-only" dir="rtl">أضِف الموقع إلى هاتفك</span></strong>' +
        '<span class="iitw-install-sub">' +
          '<span class="en-only">Opens straight from your home screen — no browser, no address bar, no searching for it again.</span>' +
          '<span class="ar-only" dir="rtl">يفتح مباشرةً من شاشة هاتفك — بلا متصفّح، ولا شريط عنوان، ولا بحث عنه من جديد.</span></span>' +
      '</div>' +
      '<div class="iitw-install-actions">' +
        '<button type="button" class="btn btn-primary btn-small" id="iitwInstallGo">' +
          '<span class="en-only">Install</span><span class="ar-only" dir="rtl">تثبيت</span></button>' +
        '<button type="button" class="iitw-install-close" id="iitwInstallNo" aria-label="Dismiss">✕</button>' +
      '</div>';
  }

  document.body.appendChild(bar);

  document.getElementById("iitwInstallNo").addEventListener("click", () => {
    localStorage.setItem("iitw-install-dismissed", "1");
    bar.hidden = true;
  });

  const go = document.getElementById("iitwInstallGo");
  if (go) {
    go.addEventListener("click", async () => {
      if (!deferred) return;                 // never shown without one
      deferred.prompt();
      await deferred.userChoice;
      deferred = null;
      bar.hidden = true;
    });
  }

  /* Android/desktop: only reveal the bar once the browser has actually given
     us a prompt to fire. Showing an Install button before that is the same
     mistake as showing one on iOS. */
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferred = e;
    bar.hidden = false;
    if (window.applyI18n) window.applyI18n();
  });

  if (isIOS) {
    bar.hidden = false;
    if (window.applyI18n) window.applyI18n();
  }
}

iitwRegisterServiceWorker();
document.addEventListener("DOMContentLoaded", iitwInjectInstall);

/* ---------- Making the site usable with no connection ----------
   The owner's complaint was that the Quran section did not work offline, and
   that nothing else did either. Then, on 28 December 2026:

     "when I'm outside, I can click on the icon for the website and it opens
      normally with the saved information in ... I want that to be done
      properly."

   A SERVICE WORKER'S INSTALL IS KILLED IF IT TAKES TOO LONG. Pulling all
   3.5MB of pages and content inside install left eleven files cached and the
   worker reporting itself installed — a reader would have gone offline
   believing the site was saved. So the worker takes only the shell, and the
   rest is fetched HERE, from the page, where nothing terminates the work half
   done.

   WHAT "SAVED" MEANS NOW, and the reader can see it (the «Without internet»
   panel, iitwOpenOffline below, from the menu):

     · iitw-offline in localStorage says how far the save got, for which
       version of the site (the ?v= stamp bump-version.sh writes) and which
       worker. It is "ready" only when every file was fetched; a save cut
       short (the phone locked, the signal went) carries on from where it
       stopped on the next page, and a new version of the site is saved
       again — once, not on every visit.
     · The worker's list (sw.js) plus what only the page knows: the pictures
       at the size THIS screen draws, Google's typefaces for the scripts the
       site writes in, ar-Raghib's notes under their current names.
     · After a full save, copies of older versions are removed, so the
       saved copy never mixes two versions and never grows without end.
     · The first time it completes, the reader is told, once.

   It runs quietly: after load, one file at a time, and not on a connection
   the browser says is metered or slow — unless the reader asks for it in the
   panel. Nothing about it blocks the page.
------------------------------------------------------------- */
const IITW_OFF_KEY = "iitw-offline";
const IITW_OFF_BOOKS_KEY = "iitw-offline-books";
const IITW_OFF_TOLD = "iitw-offline-told";
const IITW_HADITH_API = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";
const IITW_HADITH_BOOKS = ["bukhari", "muslim", "abudawud", "tirmidhi", "nasai", "ibnmajah"];
const IITW_HADITH_CACHE = "iitw-hadith-v1";   // the same name as in sw.js

function iitwOffRead(k) {
  try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; }
}
function iitwOffWrite(k, v) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  try { document.dispatchEvent(new CustomEvent("iitw-offline")); } catch (e) {}
}
function iitwIsArPage() { return document.documentElement.classList.contains("lang-ar"); }

/* The version of the site this page belongs to: bump-version.sh writes one
   stamp on every script of every page. */
function iitwSiteStamp() {
  const s = document.querySelector('script[src*="js/main.js?v="]');
  const m = s && /[?&]v=(\d+)/.exec(s.getAttribute("src"));
  // the verse and surah pages name their files by content; js/stamp.js says it there
  return m ? m[1] : (window.IITW_STAMP || "");
}

/* The worker's list and its version. An older worker answered with the
   bare list. */
function iitwAskWorker(sw) {
  return new Promise(resolve => {
    const ch = new MessageChannel();
    const t = setTimeout(() => resolve(null), 8000);
    ch.port1.onmessage = ev => {
      clearTimeout(t);
      const d = ev.data;
      if (Array.isArray(d)) resolve({ version: "old", cache: "", list: d });
      else if (d && Array.isArray(d.list)) resolve(d);
      else resolve(null);
    };
    sw.postMessage("iitw-content-list", [ch.port2]);
  });
}

/* What only the page knows. Each part is allowed to fail on its own. */
async function iitwOfflineExtras() {
  const out = [];
  const text = async url => { const r = await fetch(url); return r.ok ? r.text() : ""; };
  /* The pictures the stylesheet draws, at the size this screen draws them
     (phone-photos.py writes a small copy, used up to 820px), and the
     pictures on the home page. Read from the files, so a picture changed
     tomorrow is saved tomorrow. */
  try {
    const small = window.matchMedia && window.matchMedia("(max-width: 820px)").matches;
    const css = await text("css/style.css");
    const all = {};
    (css.match(/img\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp)/g) || []).forEach(u => { all[u] = 1; });
    Object.keys(all).forEach(u => {
      const sm = u.replace(/\.(\w+)$/, "-sm.$1");
      const isSmall = /-sm\.\w+$/.test(u);
      if (isSmall) { if (small) out.push(u); }
      else if (!(small && all[sm])) out.push(u);
    });
    const home = await text("index.html");
    const seen = {};
    (home.match(/(?:src|href)="(img\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp))"/g) || []).forEach(m => {
      const u = m.replace(/^(?:src|href)="/, "").replace(/"$/, "");
      if (!seen[u] && out.indexOf(u) < 0) { seen[u] = 1; out.push(u); }
    });
  } catch (e) {}
  /* Ar-Raghib's notes and his full text, under the names the reader asks
     for them by (js/raghib-index.js; the ?h= changes when a note does). */
  try {
    const idx = await text("js/raghib-index.js");
    const m = /RAGHIB_INDEX\s*=\s*(\{[\s\S]*?\});\s*(?:\n|$)/.exec(idx);
    const data = m ? JSON.parse(m[1]) : {};
    Object.keys(data).forEach(s => {
      const e = data[s] || {};
      ((e.notes && e.notes.parts) || []).forEach(p => out.push("js/raghib/" + p[0] + ".js?h=" + p[1]));
      (e.full || []).forEach(p => out.push("js/raghib/full/" + p[0] + ".js?h=" + p[1]));
    });
    const intro = /RAGHIB_INTRO_HASH\s*=\s*"([0-9a-f]+)"/.exec(idx);
    if (intro) out.push("js/raghib/intro.js?h=" + intro[1]);
  } catch (e) {}
  /* Google's typefaces: the stylesheet, and the files for the two scripts
     the site writes in (Latin for English, Arabic for Amiri). The other
     alphabets in that stylesheet are never drawn here. */
  try {
    const link = document.querySelector('link[rel="stylesheet"][href*="fonts.googleapis.com/css"]');
    if (link) {
      const href = link.href;
      out.push(href);
      const css = await text(href);
      const re = /\/\*\s*([a-z-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g;
      let f;
      while ((f = re.exec(css))) {
        if (f[1] !== "latin" && f[1] !== "arabic") continue;
        const u = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/.exec(f[2]);
        if (u && out.indexOf(u[1]) < 0) out.push(u[1]);
      }
    }
  } catch (e) {}
  return out;
}

let iitwWarming = null;
function iitwWarmOfflineCache(asked) {
  if (iitwWarming) return iitwWarming;
  iitwWarming = iitwWarmRun(!!asked).catch(() => {}).then(r => { iitwWarming = null; return r; });
  return iitwWarming;
}

async function iitwWarmRun(asked) {
  if (!("serviceWorker" in navigator) || !("caches" in window)) return;
  if (navigator.onLine === false) return;
  const stamp = iitwSiteStamp();
  if (!stamp) return;
  const st = iitwOffRead(IITW_OFF_KEY);
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 10000, null))]);
  const sw = reg && reg.active;
  if (!sw) return;
  const info = await iitwAskWorker(sw);
  if (!info) return;
  if (!asked && st && st.ready && st.stamp === stamp && st.sw === info.version) {
    /* Saved already — unless a phone short of space has emptied it. */
    const a = await caches.match("quran.html", { ignoreSearch: true });
    const b = await caches.match("js/quran-text/114.js", { ignoreSearch: true });
    if (a && b) return;
  }
  /* Respect the reader's data: on a connection the browser says is metered
     or slow, wait for a better one — unless the reader pressed the button. */
  const c = navigator.connection;
  if (!asked && c && (c.saveData || /2g/.test(c.effectiveType || ""))) return;

  /* The reader's own language first, then the other: both are saved, since
     the language switch goes to the other address (tools/arpages.py). */
  const ar = iitwIsArPage();
  const isPage = u => /^\.\/(?:ar\/)?(?:[a-z-]+\.html|life\/[a-z-]+\.html|verse\/index\.html)?$/.test(u);
  const isAr = u => /^\.\/ar\//.test(u);
  const isMuy = u => /^\.\/js\/(?:muyassar|explain\/ar)\//.test(u);       // read on the Arabic pages only
  const isXpEn = u => /^\.\/js\/explain\/en\//.test(u);                    // ...and these on the English
  const core = info.list.filter(u => !isPage(u) && !isMuy(u) && !isXpEn(u));
  const mine = info.list.filter(u => isPage(u) && isAr(u) === ar);
  const other = info.list.filter(u => isPage(u) && isAr(u) !== ar);
  const muy = info.list.filter(isMuy), xpEn = info.list.filter(isXpEn);
  const extras = await iitwOfflineExtras();
  const list = ar ? core.concat(mine, muy, other, xpEn, extras) : core.concat(mine, xpEn, other, muy, extras);

  /* Carrying on from a save cut short, for the same version, worker and
     list: the files before where it stopped were fetched by it, so they
     are not fetched again. (Asking the cache would not do: a copy of the
     PREVIOUS version is in the cache too, under the same name.) */
  const lang = ar ? "ar" : "en";
  const resume = !!(st && !st.ready && st.stamp === stamp && st.sw === info.version &&
                    st.total === list.length && st.lang === lang && st.done > 0);
  /* A page that the worker does not control yet (the very first visit)
     must put what it fetches in the cache itself: the worker never sees
     those requests. */
  const controlled = !!navigator.serviceWorker.controller;
  const cacheName = info.cache || "";
  const store = (!controlled && cacheName) ? await caches.open(cacheName) : null;
  const status = { stamp: stamp, sw: info.version, lang: lang, total: list.length,
                   done: resume ? Math.max(0, st.done - 12) : 0, missing: resume ? (st.missing || 0) : 0,
                   ready: false, started: (resume && st.started) || Date.now(),
                   /* when a whole copy was last saved: an older version is
                      still a whole copy while the newer one is fetched */
                   was: (st && (st.ready ? st.at : st.was)) || 0 };
  iitwOffWrite(IITW_OFF_KEY, status);
  /* From here until the end some bare copies may be newer than the mark
     says: take the mark away, so the worker trusts none of them by it
     (sw.js, iitwSavedCopy); it is written again when the copy is whole. */
  if (cacheName) {
    try { await (await caches.open(cacheName)).delete("./iitw-saved-stamp"); } catch (e) {}
  }

  let broken = false;
  for (let i = status.done; i < list.length; i++) {
    const url = list[i];
    try {
      /* `cache: "no-store"` USED TO BE ON THIS FETCH AND IT BROKE THE WHOLE
         THING: a response fetched with no-store cannot be written to the
         Cache API, so every download completed with status 200 and stored
         NOTHING. Never put it back.
         "no-cache" is a different thing and it is needed: the browser asks
         the server whether its copy changed (an unchanged file costs a few
         hundred bytes), instead of trusting a copy up to ten minutes old —
         which, after a deploy, saved the PREVIOUS version and then marked
         it as this one (iitw-saved-stamp; sw.js serves it by that mark). */
      const res = await fetch(url, { cache: "no-cache" });
      if (res && (res.ok || res.type === "opaque")) {
        if (store && /^(\.\/|[a-z])/.test(url) && url.indexOf("//") < 0) await store.put(url, res.clone());
        status.done++;
      } else {
        status.missing++;             // a file the server no longer has: not a reason to keep trying
        status.done++;
      }
    } catch (e) {
      broken = true;                   // the connection went: carry on next time
      break;
    }
    if (i % 12 === 11) iitwOffWrite(IITW_OFF_KEY, status);
  }
  if (broken) { iitwOffWrite(IITW_OFF_KEY, status); return; }

  const first = !(st && st.ready);
  status.ready = true;
  status.at = Date.now();
  iitwOffWrite(IITW_OFF_KEY, status);
  if (cacheName) {
    await iitwPruneOldCopies(cacheName, stamp);
    /* Every bare copy is now this version: the worker may serve it at once
       for a file asked for by this version's name (sw.js, iitwSavedCopy). */
    try {
      const c = await caches.open(cacheName);
      await c.put("./iitw-saved-stamp", new Response(stamp, { headers: { "Content-Type": "text/plain" } }));
    } catch (e) {}
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  let told = false;
  try { told = !!localStorage.getItem(IITW_OFF_TOLD); } catch (e) {}
  if (first && !told) {
    try { localStorage.setItem(IITW_OFF_TOLD, "1"); } catch (e) {}
    iitwOfflineToast();
  }
}

/* Copies of older versions: every asset carries ?v=<stamp>, and each new
   version adds a copy of every file. Once this version is saved whole, the
   others go — the saved copy then never mixes two versions. */
async function iitwPruneOldCopies(name, stamp) {
  if (!stamp) return;
  try {
    const cache = await caches.open(name);
    const keys = await cache.keys();
    for (const req of keys) {
      const m = /[?&]v=(\d+)/.exec(req.url);
      if (m && m[1] !== stamp) await cache.delete(req);
      // the verse pages' own copies (style.css?h=<hash>): kept again on the next visit
      else if (/\/(?:css|js)\/[a-z0-9-]+\.(?:css|js)\?h=/.test(req.url)) await cache.delete(req);
    }
  } catch (e) {}
}

function iitwOfflineToast() {
  const ar = iitwIsArPage();
  const html = ar
    ? '✓ حُفظ الموقع على هذا الجهاز، فيفتح ويُقرأ بلا إنترنت. <button type="button" class="off-open">التفاصيل</button>'
    : '✓ The site is saved on this device: it opens and reads with no internet. <button type="button" class="off-open">Details</button>';
  if (typeof window.iitwToast === "function") window.iitwToast(html);
}

/* ---------- The six hadith books, whole, when the reader asks ----------
   Twelve files (each book in Arabic and in English, as the Hadith page,
   Verify and the reference card read them), about 10MB over the wire. Kept
   by the worker in its own cache, which outlives new versions of the site. */
function iitwHadithBookUrls() {
  const out = [];
  IITW_HADITH_BOOKS.forEach(b => { out.push(IITW_HADITH_API + "/ara-" + b + ".min.json", IITW_HADITH_API + "/eng-" + b + ".min.json"); });
  return out;
}
async function iitwHadithBooksSaved() {
  if (!("caches" in window)) return 0;
  let n = 0;
  for (const u of iitwHadithBookUrls()) { if (await caches.match(u)) n++; }
  return n;
}
let iitwBooksRunning = null;
function iitwSaveHadithBooks() {
  if (iitwBooksRunning) return iitwBooksRunning;
  iitwBooksRunning = (async () => {
    const urls = iitwHadithBookUrls();
    const st = { total: urls.length, done: 0, ready: false, saving: true };
    iitwOffWrite(IITW_OFF_BOOKS_KEY, st);
    const controlled = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    const store = controlled ? null : await caches.open(IITW_HADITH_CACHE);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    for (const u of urls) {
      try {
        if (!(await caches.match(u))) {
          const r = await fetch(u);
          if (!r.ok) throw new Error(u);
          if (store) await store.put(u, r.clone());
          await r.arrayBuffer();         // read to the end, so the worker's copy is whole
        }
        st.done++;
        iitwOffWrite(IITW_OFF_BOOKS_KEY, st);
      } catch (e) {
        st.saving = false;
        st.failed = true;
        iitwOffWrite(IITW_OFF_BOOKS_KEY, st);
        return false;
      }
    }
    st.saving = false;
    st.ready = true;
    st.at = Date.now();
    iitwOffWrite(IITW_OFF_BOOKS_KEY, st);
    return true;
  })().finally(() => { iitwBooksRunning = null; });
  return iitwBooksRunning;
}

/* ---------- The «Without internet» panel (menu → Yours) ----------
   What is saved, how far a save has got, what needs a connection, the
   hadith books, the space it takes, and how to keep it on an iPhone. */
let iitwOffPanel = null;
function iitwCloseOffline() {
  if (!iitwOffPanel) return;
  iitwOffPanel.remove();
  iitwOffPanel = null;
  document.body.classList.remove("sv-locked");
}
function iitwNum(n, ar) {
  const s = String(n);
  return ar ? s.replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]) : s;
}
function iitwOpenOffline() {
  iitwCloseOffline();
  const toast = document.getElementById("svToast");
  if (toast) toast.hidden = true;           // it would sit on top of the panel
  const ar = iitwIsArPage();
  const T = (en, a) => ar ? a : en;
  const p = document.createElement("div");
  p.className = "sv-panel off-panel";
  p.setAttribute("role", "dialog");
  p.setAttribute("aria-modal", "true");
  p.setAttribute("aria-label", T("The site without internet", "الموقع بلا إنترنت"));
  if (ar) p.setAttribute("dir", "rtl");
  const works = ar
    ? ["المصحف كاملًا، السور المئة والأربع عشرة، ومعه «التفسير الميسّر» تحت كل آية",
       "شرح الآيات وكلام الراغب الأصفهاني، والآيات المشروحة تفتح في المصحف وشرحها معها",
       "«القرآن في حياتك» بأقسامه كلّها، والأحاديث المختارة، والسنّة، والقصص، والأنبياء، والصحابة",
       "يوم القيامة، والعصر الذهبي، والتوجيه، والبحث في الموقع، و«محفوظاتي»"]
    : ["The whole Quran, all 114 surahs, with the translation under every verse",
       "The explanations of the verses; an explained verse opens in the reader with its explanation",
       "The Quran in Your Life, every section, and the hadith highlights, the Sunnah, the stories, the prophets, the companions",
       "Judgement Day, the Golden Age, Guidance, the site search, and My saved verses"];
  const needs = ar
    ? ["الفيديوهات في آخر الصفحة الرئيسية", "الاستماع إلى التلاوة", "كتب الحديث الستة كاملةً، إلا إذا حفظتها هنا"]
    : ["The videos at the end of the home page", "Listening to the recitation", "The six hadith books in full, unless you save them here"];
  p.innerHTML = '<div class="sv-card"><button type="button" class="rp-x sv-x" aria-label="' + T("Close", "إغلاق") + '">✕</button>' +
    '<h2 class="sv-title">📶 ' + T("The site without internet", "الموقع بلا إنترنت") + '</h2>' +
    '<p class="sv-sub">' + T("Saved on this device, it opens and reads with no connection — from the icon on your home screen too.",
                              "يُحفظ على هذا الجهاز، فيفتح ويُقرأ بلا اتصال، ومن الأيقونة على شاشتك الرئيسية أيضًا.") + '</p>' +
    '<div class="off-status" role="status"></div>' +
    '<h3 class="off-h">' + T("Works with no connection", "يعمل بلا اتصال") + '</h3>' +
    '<ul class="off-list">' + works.map(w => "<li>" + w + "</li>").join("") + '</ul>' +
    '<h3 class="off-h">' + T("Needs a connection", "يحتاج اتصالًا") + '</h3>' +
    '<ul class="off-list off-needs">' + needs.map(w => "<li>" + w + "</li>").join("") + '</ul>' +
    '<h3 class="off-h">' + T("The six hadith books, in full", "كتب الحديث الستة كاملةً") + '</h3>' +
    '<p class="off-books-note">' + T("Bukhari, Muslim, Abu Dawud, at-Tirmidhi, an-Nasa'i and Ibn Majah, in Arabic and English — for the Hadith page, Verify and the references, with no connection. About 10 MB to download; best on Wi-Fi.",
                                    "البخاري ومسلم وأبو داود والترمذي والنسائي وابن ماجه، بالعربية والإنجليزية، لصفحة الحديث و«تحقَّق» والمراجع بلا اتصال. نحو ١٠ ميجابايت تُنزَّل مرّةً واحدة، والأفضل على الواي فاي.") + '</p>' +
    '<div class="off-books"></div>' +
    '<p class="off-space"></p>' +
    '<p class="off-tip">' + T("On an iPhone, the icon on the home screen keeps its own copy, apart from Safari: open the site from the icon once while connected, and wait until this panel says ✓ Saved",
                               "على الآيفون: للأيقونة على الشاشة الرئيسية نسختها المحفوظة الخاصة بها، غير نسخة سفاري. افتح الموقع من الأيقونة مرّةً وأنت متصل، وانتظر حتى تقول هذه اللوحة: ✓ محفوظ") + '</p>' +
    '</div>';
  document.body.appendChild(p);
  document.body.classList.add("sv-locked");
  iitwOffPanel = p;
  p.addEventListener("click", e => {
    if (e.target === p) { iitwCloseOffline(); return; }
    const t = e.target;
    if (t.closest(".sv-x")) iitwCloseOffline();
    else if (t.closest(".off-save-now")) { iitwWarmOfflineCache(true); iitwPaintOffline(); }
    else if (t.closest(".off-books-btn")) { iitwSaveHadithBooks().then(iitwPaintOffline); iitwPaintOffline(); }
  });
  try { p.querySelector(".sv-x").focus({ preventScroll: true }); } catch (e) {}
  iitwPaintOffline();
}

function iitwOffDate(t, ar) {
  try {
    return new Date(t).toLocaleDateString(ar ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  } catch (e) { return ""; }
}

async function iitwPaintOffline() {
  iitwOffMenuLabel();
  const p = iitwOffPanel;
  if (!p) return;
  const ar = iitwIsArPage();
  const T = (en, a) => ar ? a : en;
  const box = p.querySelector(".off-status");
  const st = iitwOffRead(IITW_OFF_KEY);
  const can = ("serviceWorker" in navigator) && ("caches" in window);
  let h;
  if (!can) {
    h = '<p class="off-line off-no">' + T("This browser cannot keep a copy of the site for use with no connection.",
                                        "هذا المتصفّح لا يحفظ نسخةً من الموقع للاستخدام بلا اتصال.") + '</p>';
  } else if (st && st.ready && st.stamp === iitwSiteStamp()) {
    h = '<p class="off-line off-ok">✓ ' + T("Saved on this device.", "محفوظٌ على هذا الجهاز.") + ' <span class="off-when">' +
        T("Last saved ", "آخر حفظ: ") + iitwOffDate(st.at, ar) + '</span></p>';
  } else if (st && st.total && !st.ready) {
    const pc = Math.min(99, Math.round(100 * st.done / st.total));
    h = (st.was ? '<p class="off-line off-ok">✓ ' + T("Saved on this device.", "محفوظٌ على هذا الجهاز.") + ' <span class="off-when">' +
                  T("Last saved ", "آخر حفظ: ") + iitwOffDate(st.was, ar) + '</span></p>' : "") +
        '<p class="off-line">' + (st.was ? T("Saving the newest version… ", "جارٍ حفظ أحدث نسخة… ") : T("Saving… ", "جارٍ الحفظ… ")) +
        iitwNum(pc, ar) + (ar ? "٪" : "%") + '</p>' +
        '<div class="off-bar-track"><div class="off-bar-fill" style="width:' + pc + '%"></div></div>' +
        (iitwWarming ? "" : navigator.onLine === false
          ? '<p class="off-when">' + T("It carries on by itself the next time you are connected.", "ويُكمل وحده في المرّة القادمة التي تتصل فيها.") + '</p>'
          : '<button type="button" class="sv-btn off-save-now">' + T("Carry on saving", "أكمل الحفظ") + '</button>');
  } else if (st && st.ready) {
    h = '<p class="off-line off-ok">✓ ' + T("Saved on this device.", "محفوظٌ على هذا الجهاز.") + ' <span class="off-when">' +
        (iitwWarming ? T("Saving the newest version now…", "جارٍ حفظ أحدث نسخة الآن…")
          : T("The newest version is saved the next time you are connected.",
              "وتُحفظ أحدث نسخةٍ من الموقع في المرّة القادمة التي تتصل فيها.")) + '</span></p>';
  } else {
    h = '<p class="off-line">' + T("Not saved on this device yet.", "لم يُحفظ على هذا الجهاز بعد.") + '</p>' +
        (navigator.onLine === false ? '<p class="off-when">' + T("Connect once, and it is saved by itself.", "اتصل مرّةً، ويُحفظ وحده.") + '</p>'
          : '<button type="button" class="sv-btn off-save-now">' + T("Save it now", "احفظه الآن") + '</button>');
  }
  box.innerHTML = h;

  const books = p.querySelector(".off-books");
  const bs = iitwOffRead(IITW_OFF_BOOKS_KEY);
  if (iitwBooksRunning && bs) {
    books.innerHTML = '<p class="off-line">' + T("Saving the books… ", "جارٍ حفظ الكتب… ") + iitwNum(bs.done, ar) + T(" of ", " من ") + iitwNum(bs.total, ar) + '</p>' +
      '<div class="off-bar-track"><div class="off-bar-fill" style="width:' + Math.round(100 * bs.done / bs.total) + '%"></div></div>';
  } else if (can) {
    const n = await iitwHadithBooksSaved();
    if (p !== iitwOffPanel) return;
    const all = iitwHadithBookUrls().length;
    books.innerHTML = n >= all
      ? '<p class="off-line off-ok">✓ ' + T("The six books are saved on this device.", "الكتب الستة محفوظةٌ على هذا الجهاز.") + '</p>'
      : (bs && bs.failed ? '<p class="off-when">' + T("The connection was lost before the books were saved; press again to carry on.",
                                                        "انقطع الاتصال قبل أن تُحفظ الكتب؛ اضغط مرّةً أخرى ليكتمل الحفظ.") + '</p>' : "") +
        (navigator.onLine === false ? '<p class="off-when">' + T("Connect to save them.", "اتصل لتحفظها.") + '</p>'
          : '<button type="button" class="sv-btn off-books-btn">' + T("Save the six books", "احفظ الكتب الستة") + '</button>');
  }

  const space = p.querySelector(".off-space");
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const e = await navigator.storage.estimate();
      if (p !== iitwOffPanel) return;
      const mb = Math.max(1, Math.round((e.usage || 0) / 1048576));
      space.textContent = T("It takes about " + mb + " MB on this device.", "تشغل نحو " + iitwNum(mb, true) + " ميجابايت من مساحة هذا الجهاز.");
    }
  } catch (e) {}
}

/* The menu line (js/nav.js adds the link #offMenu under "Yours"). */
function iitwOffMenuLabel() {
  const a = document.getElementById("offMenu");
  if (!a) return;
  const ar = iitwIsArPage();
  const st = iitwOffRead(IITW_OFF_KEY);
  const mark = st && (st.ready || st.was) ? " ✓" : (st && st.total && iitwWarming ? " …" : "");
  a.textContent = "📶 " + (ar ? "الموقع بلا إنترنت" : "The site without internet") + mark;
}

/* ---------- Telling the reader there is no connection ----------
   Once, quietly, when the page opens with no connection or the connection
   goes: the reader learns the page is the saved copy, and why a video will
   not play. Tapping it opens the panel. */
function iitwOfflineNotice() {
  if (navigator.onLine !== false) return;
  const ar = iitwIsArPage();
  let n = document.getElementById("offNotice");
  if (!n) {
    n = document.createElement("button");
    n.type = "button";
    n.id = "offNotice";
    n.className = "off-notice";
    document.body.appendChild(n);
    n.addEventListener("click", () => { n.hidden = true; iitwOpenOffline(); });
  }
  n.textContent = ar ? "📴 لا يوجد اتصال — تقرأ النسخة المحفوظة على جهازك" : "📴 No connection — you are reading the copy saved on this device";
  n.hidden = false;
  clearTimeout(n._h);
  n._h = setTimeout(() => { n.hidden = true; }, 7000);
}

document.addEventListener("iitw-offline", () => { if (iitwOffPanel) iitwPaintOffline(); else iitwOffMenuLabel(); });
document.addEventListener("iitw-lang", () => { if (iitwOffPanel) iitwOpenOffline(); iitwOffMenuLabel(); });
document.addEventListener("keydown", e => { if (iitwOffPanel && e.key === "Escape") iitwCloseOffline(); });
document.addEventListener("click", e => {
  const t = e.target;
  if (t && t.closest && (t.closest("#offMenu") || t.closest(".off-open") || t.closest(".off-open-link"))) {
    e.preventDefault();
    const toast = document.getElementById("svToast");
    if (toast) toast.hidden = true;
    iitwOpenOffline();
  }
});
window.addEventListener("offline", iitwOfflineNotice);
window.addEventListener("online", () => {
  const n = document.getElementById("offNotice");
  if (n) n.hidden = true;
  iitwOutboxSend();
  setTimeout(iitwWarmOfflineCache, 3000);
});
window.iitwOpenOffline = iitwOpenOffline;
window.iitwOffMenuLabel = iitwOffMenuLabel;

/* Deliberately late: the reader's own page finishes loading first. */
window.addEventListener("load", () => {
  iitwOfflineNotice();
  if (/^#offline$/.test(location.hash)) iitwOpenOffline();
  setTimeout(iitwWarmOfflineCache, 2500);
  setTimeout(iitwOutboxSend, 4000);
});

/* -------------------------------------------------------------
   THE QURAN IN THE MUSHAF'S OWN TYPEFACE — wherever it appears
   -------------------------------------------------------------
   Every verse on the site is the King Fahd Complex's Hafs text (the Madinah
   Mushaf). It is only correct in the Complex's own font: it writes the open
   tanween with U+0657 / U+065E / U+0656, which Amiri and every other font
   draw as a DIFFERENT mark. The owner asked for the Mushaf he knows, and a
   verse in the wrong font is a verse with the wrong vowel.

   The verses live in two thousand strings across fifty data files and are
   rendered by dozens of different templates, so no single template can be
   trusted to add the class. Instead this watches the page and wraps them as
   they appear:

     1. everything between ﴿ and ﴾ — the site's mark for a quotation of the
        Quran — including across a bolded word inside the quotation;
     2. any run of Arabic that carries a mark ONLY the Madinah text uses (the
        head-of-khah sukun ۡ, the three open tanween). That is how a verse
        field rendered in its own box is found: no human sentence on this
        site is written with those marks.

   A hadith is written «…», never ﴿…﴾, and in the ordinary spelling, so it is
   never drawn in the Mushaf's face — which is right: the two must not look
   the same. The check that keeps (2) honest is in the handoff: no data
   string may put a human sentence and a Madinah-spelled verse in the same
   unbracketed run.

   It never touches text i18n.js has translated (it remembers the English of
   each node on `_iitwEn`), and it runs inside the MutationObserver callback —
   before the browser paints — so a verse is never shown in the wrong face
   first. */
const IITW_Q_MARK = /[\u06E1\u0656\u0657\u065E]/;
const IITW_Q_OPEN = "\uFD3F";   // ﴿
const IITW_Q_CLOSE = "\uFD3E";  // ﴾
const IITW_Q_DONE = ".q-hafs, .ayah-block .arabic-text, .reader-basmala, .tad-w";
const IITW_Q_SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|NOSCRIPT|TITLE)$/;
const IITW_Q_INLINE = /^(SPAN|STRONG|B|EM|I|U|A|MARK|SMALL|SUB|SUP|ABBR|CITE|Q|BDI|BDO|S|DFN|KBD|TIME|DATA|FONT)$/;
const IITW_Q_ARUN = /[\u0600-\u06FF\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \u00A0]+[\u0600-\u06FF\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;

function iitwQBlockOf(node) {
  let el = node.parentElement;
  while (el && IITW_Q_INLINE.test(el.tagName)) el = el.parentElement;
  return el;
}

/* Split one text node into plain and Quranic pieces. `inside` says whether a
   ﴿ opened earlier in the same block is still open. Returns the state after
   this node. */
function iitwQWrapNode(node, inside) {
  const text = node.nodeValue;
  const pieces = [];
  let start = 0, q = inside;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (!q && ch === IITW_Q_OPEN) {
      if (i > start) pieces.push([start, i, false]);
      start = i; q = true;
    } else if (q && ch === IITW_Q_CLOSE) {
      pieces.push([start, i + 1, true]);
      start = i + 1; q = false;
    }
  }
  if (start < text.length) pieces.push([start, text.length, q]);

  const out = [];
  pieces.forEach(([a, b, isQ]) => {
    if (isQ) { out.push([a, b, true]); return; }
    const part = text.slice(a, b);
    if (!IITW_Q_MARK.test(part)) { out.push([a, b, false]); return; }
    let last = 0, m;
    IITW_Q_ARUN.lastIndex = 0;
    while ((m = IITW_Q_ARUN.exec(part))) {
      if (!IITW_Q_MARK.test(m[0])) continue;
      if (m.index > last) out.push([a + last, a + m.index, false]);
      out.push([a + m.index, a + m.index + m[0].length, true]);
      last = m.index + m[0].length;
    }
    if (last < part.length) out.push([a + last, b, false]);
  });

  if (!out.some(p => p[2] && text.slice(p[0], p[1]).trim())) return q;
  // A node i18n has translated is left alone: replacing it would lose the
  // English it restores on the language switch.
  if (node._iitwEn !== undefined && node._iitwEn !== node.nodeValue) return q;

  const frag = document.createDocumentFragment();
  out.forEach(([a, b, isQ]) => {
    const s = text.slice(a, b);
    if (!s) return;
    if (isQ && s.trim()) {
      const span = document.createElement("span");
      span.className = "q-hafs";
      span.textContent = s;
      frag.appendChild(span);
    } else {
      frag.appendChild(document.createTextNode(s));
    }
  });
  node.parentNode.replaceChild(frag, node);
  return q;
}

function iitwMarkQuran(root) {
  if (!root) return;
  if (root.nodeType === 3) root = root.parentElement;
  if (!root || root.nodeType !== 1 || !root.isConnected) return;
  if (root.closest(IITW_Q_DONE)) return;
  const all = root.textContent || "";
  if (all.indexOf(IITW_Q_OPEN) < 0 && !IITW_Q_MARK.test(all)) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || IITW_Q_SKIP.test(p.tagName) || p.isContentEditable) return NodeFilter.FILTER_REJECT;
      if (p.closest(IITW_Q_DONE)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);

  let block = null, inside = false;
  nodes.forEach(node => {
    const b = iitwQBlockOf(node);
    if (b !== block) { block = b; inside = false; }
    inside = iitwQWrapNode(node, inside);
  });
}

function iitwWatchQuran() {
  iitwMarkQuran(document.body);
  if (!("MutationObserver" in window)) return;
  new MutationObserver(records => {
    const seen = new Set();
    records.forEach(r => r.addedNodes.forEach(node => {
      const el = node.nodeType === 3 ? node.parentElement : node;
      if (el && el.nodeType === 1 && !seen.has(el)) {
        seen.add(el);
        iitwMarkQuran(el);
      }
    }));
  }).observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iitwWatchQuran);
} else {
  iitwWatchQuran();
}

/* WHAT LEAVES THE PAGE MUST READ CORRECTLY WHERE IT LANDS.
   The same three open-tanween code points that need the Mushaf font on this
   page need it everywhere else too — pasted into a message or a note, where
   that font is not installed, "هُدٗى" would show the wrong mark. So a verse
   copied off the page is re-spelled in the ordinary Unicode Quranic marks
   every font draws (the same vowels; only the drawn shape of the tanween and
   the sukun changes): open tanween -> tanween, the Madinah sukun -> sukun,
   the Madinah silent-letter circle -> U+06DF. Only words written in the
   Madinah spelling are touched; a hadith or a sentence copied alongside
   keeps its own marks. */
function iitwQuranPortable(text) {
  return String(text || "").replace(/[^\s]+/g, w => {
    if (!IITW_Q_MARK.test(w)) return w;
    return w.replace(/\u0652/g, "\u06DF")
            .replace(/\u06E1/g, "\u0652")
            .replace(/\u0657/g, "\u064B")
            .replace(/\u065E/g, "\u064C")
            .replace(/\u0656/g, "\u064D");
  });
}
window.iitwQuranPortable = iitwQuranPortable;

document.addEventListener("copy", e => {
  const sel = document.getSelection ? document.getSelection() : null;
  if (!sel || sel.isCollapsed || !e.clipboardData) return;
  const text = sel.toString();
  if (!IITW_Q_MARK.test(text)) return;
  e.clipboardData.setData("text/plain", iitwQuranPortable(text));
  e.preventDefault();
});
