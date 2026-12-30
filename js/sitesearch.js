/* ============================================================
   SITE SEARCH — search.html
   ============================================================
   The Search page searched PEOPLE and nothing else. Measured in September
   2026: "zakat", "hajj", "الصيام", "الزكاة", "dajjal" and "الدجال" all came
   back "No results found", on a site that carries the Dajjal in eight
   stories, fasting in the Sunnah, zakat in the rulings. The owner's words
   for what a search box must do: "you don't have to use extra complicated
   words to actually get the results that you want".

   So the people come first, exactly as before, and under them everything
   else this site carries that the words point at: stories, curated hadith,
   Sunnah practices, adhkar and the surahs by name. Each result says which
   page it lives on and links there.

   HOW WORDS ARE MATCHED — the same lessons this site paid for elsewhere:
   · whole words, never substrings (ولي inside وليس, علي inside على);
   · Arabic with its marks off, the alef forms folded, and the attached
     particles tried both on and off — الأكل and اكل, النوم and نوم, are
     one word; بلال is NOT لال, so the unstripped form is always kept too;
   · English plurals folded, and the names a reader knows from English
     (Moses, Jesus, Joseph) folded onto the ones the site uses;
   · function words ignored in both scripts, and a longer question must
     match most of its words — one word may never decide the answer. */

const SS_STOP_EN = new Set((
  "a an the and or of to in on at by for with from into is are was were be been am do does did " +
  "how what when where why who whom which i me my mine you your he him his she her it its we us our " +
  "they them their this that these those there here about can should would could will shall may " +
  "not no yes please tell show want need know say said says about any some all just also very"
).split(" "));

const SS_STOP_AR = new Set(["في", "من", "على", "عن", "الى", "إلى", "ما", "ماذا", "هل", "كيف", "لماذا", "متى",
  "اين", "أين", "هو", "هي", "ان", "أن", "إن", "لا", "يا", "انا", "أنا", "عند", "مع", "هذا", "هذه", "ذلك",
  "تلك", "التي", "الذي", "كل", "كان", "او", "أو", "ثم", "قد", "لم", "لن", "اريد", "أريد", "بدي", "ابغى",
  "شو", "ايش", "وش", "شنو", "حكم", "عن", "ولا", "لأ", "لا؟", "ايه", "إيه", "يعني", "ليه", "ازاي", "إزاي"]);

/* One word for one thing. Applied to the query AND to the text alike, so a
   fold can only ever join a word to its own spelling or to the name the
   site uses — never widen a match to a new subject. */
const SS_SYN = {
  moses: "musa", jesus: "isa", abraham: "ibrahim", joseph: "yusuf", noah: "nuh", jonah: "yunus",
  solomon: "sulaiman", sulayman: "sulaiman", david: "dawud", dawood: "dawud", mary: "maryam",
  gabriel: "jibril", jibreel: "jibril", jacob: "yaqub", ishmael: "ismail", isaac: "ishaq",
  aaron: "harun", job: "ayyub", lot: "lut", zechariah: "zakariya", john: "yahya",
  antichrist: "dajjal", heaven: "paradise", jannah: "paradise", hell: "fire", jahannam: "fire",
  salah: "prayer", salat: "prayer", namaz: "prayer", pray: "prayer", praying: "prayer",
  fast: "fasting", fasts: "fasting", sawm: "fasting", siyam: "fasting", ramadhan: "ramadan",
  zakah: "zakat", zakaat: "zakat", sadaqa: "sadaqah", pilgrimage: "hajj",
  wudhu: "wudu", ablution: "wudu", miswak: "siwak",
  mom: "mother", mum: "mother", mommy: "mother", dad: "father",
  koran: "quran", "quran": "quran",
  /* NOT المسيح → الدجال: al-Masih is Isa as well as the Dajjal, and a fold
     that sent a search for Isa to the Dajjal would be a wrong answer. */
  "صوم": "صيام", "صلوات": "صلاه"
};

function ssStemEn(w) {
  if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y";        // stories -> story
  if (w.length > 4 && /(sses|shes|ches|xes)$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && /s$/.test(w) && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
  return w;
}

function ssFoldAr(w) {
  return w.replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
          .replace(/ئ/g, "ي").replace(/ؤ/g, "و");
}

/* Every form a word may be matched under: itself, and — for Arabic — itself
   with an attached particle taken off, if a real word is left. */
function ssForms(raw) {
  let w = String(raw || "").toLowerCase().replace(/[’`']/g, "");
  if (!w) return [];
  if (/[ء-ي]/.test(w)) {
    if (SS_STOP_AR.has(w)) return [];
    w = ssFoldAr(w);
    const out = [w];
    let m = w.match(/^(?:وال|فال|بال|كال|لل|ال)(.{2,})$/);
    if (m) out.push(m[1]);
    m = w.match(/^[وفبكل](.{3,})$/);
    if (m) {
      out.push(m[1]);
      const m2 = m[1].match(/^ال(.{2,})$/);
      if (m2) out.push(m2[1]);
    }
    return out.map(function (x) { return SS_SYN[x] || x; });
  }
  if (SS_STOP_EN.has(w) || w.length < 2) return [];
  if (SS_SYN[w]) return [SS_SYN[w]];      // before the stemmer: "moses" is not a plural of "mose"
  w = ssStemEn(w);
  return [SS_SYN[w] || w];
}

/* «هل الجمبري حلال», "is pork haram": the word that asks is not part of the
   subject, and the life guide's phrases name the subject. */
const SS_ASK = new Set([].concat.apply([], ["haram", "halal", "forbidden", "prohibited", "permissible", "permitted", "allowed",
  "allow", "allows", "permit", "permits", "obligatory", "mandatory", "compulsory", "fard", "sin", "sinful",
  "حرام", "حلال", "حكم", "يجوز", "ينفع", "جائز", "محرم", "ممنوع", "فرض", "واجب", "بيقول", "يقول"].map(ssForms)));
/* "Anger in Islam", «بر الوالدين في الإسلام», «قصة الدجال», "who invented
   algebra": a word that only says where to look, what kind of text is
   wanted, or that somebody made it. */
const SS_ABOUT = new Set([].concat.apply([], ["islam", "islamic", "muslim", "muslims", "quran", "quranic", "meaning", "definition",
  "invented", "inventor", "invent", "discovered", "discover", "الاسلام", "الإسلام", "اسلام", "القرآن", "القران", "معنى", "تعريف",
  "story", "stories", "قصة", "قصص", "حكاية", "بحث", "موضوع",
  "اخترع", "مخترع", "اكتشف", "مكتشف"].map(ssForms)).concat(["للاطفال"]));

function ssWords(text) {
  return String(text || "")
    /* Written as escapes on purpose: typed as characters, this class came
       out as U+0610-U+064B, a range that holds every Arabic LETTER, and
       every Arabic search on this page returned nothing. */
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
    /* «الرقم ١٩» is the number 19: the digits an Arabic keyboard types */
    .replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x660; })
    .split(/[^A-Za-z0-9’'`ء-ي]+/).filter(Boolean);
}

/* A field as a Set of every form of every word in it. */
function ssSet(text) {
  const s = new Set();
  ssWords(text).forEach(function (w) { ssForms(w).forEach(function (f) { s.add(f); }); });
  return s;
}

function ssLen(text) { return ssWords(text).length; }

/* THE SECTIONS THAT ANSWER A SUBJECT. A great deal of this site is written
   as sections rather than as entries — zakat, inheritance, marriage, the
   grave — and none of it is in the files this page loads. "zakat" found
   nothing at all. So each section is listed here by name, with the plain
   words a reader would use for it, in both languages. Only its KEYS are
   searched: a section is offered when the subject is named, never because a
   word happens to occur in its title. */
const SS_SECTIONS = [
  ["guidance.html#worship", "What do I say — and when?", "ماذا أقول ومتى؟",
   "dua duas supplication sujud sujood ruku tashahhud istighfar forgiveness دعاء أدعية السجود الركوع التشهد الاستغفار"],
  ["guidance.html#who", "Who Allah is, and what He is able to do", "من هو الله؟ وما الذي يقدر عليه؟",
   "allah god lord names attributes tawhid monotheism الله أسماء الصفات التوحيد"],
  ["guidance.html#pillars", "The pillars of Islam and of faith", "أركان الإسلام وأركان الإيمان",
   "pillar pillars shahadah iman faith arkan أركان الأركان الشهادة الشهادتين الإيمان"],
  ["guidance.html#zakat", "Zakat — how much, when, and to whom", "الزكاة — كم ومتى ولمن",
   "zakat zakah nisab alms fitr fitrah wealth gold savings الزكاة زكاة النصاب الفطر المال الذهب"],
  /* Three pillars that have a card of their own on Guidance: "hajj" found
     only the name of Surah al-Hajj, and "fasting" only stories. */
  ["guidance.html#pi-hajj", "Hajj, and what \"able\" actually means", "الحج، وما معنى الاستطاعة",
   "hajj haj pilgrimage umrah mecca makkah kaaba able afford الحج حج أحج العمرة مكة الكعبة الاستطاعة"],
  ["guidance.html#pi-sawm", "Fasting — and who does not have to", "الصيام — ومن لا يلزمه",
   "fasting fast sawm siyam ramadan suhoor iftar الصيام الصوم صوم رمضان السحور الإفطار أفطر"],
  ["guidance.html#pm-qadar", "The decree — and the commonest misunderstanding of it", "القدر — وأكثر ما يُساء فهمه فيه",
   "qadar decree destiny fate predestination written القدر القضاء المكتوب مكتوب"],
  ["guidance.html#basics", "The basics, step by step — for someone starting out", "الأساسيات خطوةً خطوة — لمن يبدأ",
   "basics beginner beginners start new muslim convert revert الأساسيات البداية أبدأ جديد مسلم أسلمت"],
  ["judgement.html#grave", "The grave — the first stop", "القبر — أوّل منزل",
   "grave death barzakh questioning munkar nakir القبر الموت البرزخ سؤال عذاب منكر نكير"],
  ["guidance.html#destination", "Paradise and the Fire — the levels of each", "الجنة والنار — درجاتها ودركاتها",
   "paradise heaven jannah hell fire jahannam level levels الجنة النار جهنم الدرجات الدركات"],
  ["guidance.html#prayer", "The prayer in practice — missed prayers, doubts, travel", "الصلاة عملًا — القضاء والسهو والسفر",
   "prayer salah pray missed qada doubt forgot sahw combine shorten times الصلاة قضاء السهو نسيت الجمع القصر أوقات أصلي"],
  ["guidance.html#marriage", "Marriage, and what you are agreeing to", "النكاح، وما الذي تلتزمه",
   "marriage marry nikah wedding husband wife spouse mahr dowry divorce الزواج النكاح الزوج الزوجة المهر الطلاق"],
  ["guidance.html#inheritance", "Inheritance — the shares, worked through", "المواريث — الأنصبة مقسومةً خطوةً خطوة",
   "inheritance inherit estate heirs shares mirath will الميراث المواريث الإرث التركة الورثة الوصية"],
  ["guidance.html#standard", "\"Give me an argument that isn't religious\"", "«هاتِ لي دليلًا من غير الدين»",
   "atheist atheism argument proof evidence reason logic ملحد الإلحاد دليل العقل برهان"],
  ["guidance.html#morals", "Morals — where they went", "الأخلاق — أين ذهبت",
   "morals morality ethics modesty gaze zina الأخلاق الحياء غض البصر الزنا"],
  ["guidance.html#sins", "The major sins, named one by one", "الكبائر، مسمّاةً واحدةً واحدة",
   "sin sins major kabair forbidden الكبائر الذنوب المعاصي"],
  ["guidance.html#rulings", "What the scholars ruled — halal and haram", "ما قرّره أهل العلم — الحلال والحرام",
   "ruling rulings fatwa halal haram allowed permissible music scholars حكم فتوى حلال حرام يجوز الموسيقى الأغاني العلماء"],
  ["guidance.html#misunderstood", "The hardest questions — jihad, hijab, women, compulsion", "أصعب الأسئلة — الجهاد والحجاب والمرأة والإكراه",
   "jihad terrorism terrorist violence hijab women compulsion khawarij extremism الجهاد الإرهاب الحجاب المرأة الإكراه الخوارج التطرف"],
  ["judgement.html#endmap", "The map of the end of time — where we are on it", "خريطة آخر الزمان — وأين نحن منها",
   "end signs hour mahdi qiyamah آخر الزمان علامات الساعة أشراط المهدي"],
  ["guidance.html#revival", "Why we fell, and the way back", "لماذا سقطنا، وكيف نعود",
   "revival ummah decline weakness nahda النهضة الأمة الضعف سقطنا"],
  ["guidance.html#bidah", "Adding to the religion — bid'ah", "الزيادة في الدين — البدعة",
   "bidah bid'ah innovation mawlid celebration البدعة البدع المولد الاحتفال"],
  ["guidance.html#adhkar", "The adhkar — morning, evening and sleep", "الأذكار — الصباح والمساء والنوم",
   "adhkar dhikr remembrance morning evening tasbih الأذكار الذكر الصباح المساء التسبيح"],
  ["miracles.html", "Scientific miracles in the Quran: what holds up, and what does not", "الإعجاز العلمي في القرآن: ما يثبت وما لا يثبت",
   "scientific miracle miracles sciences إعجاز الإعجاز العلمي علمي علمية العلمية معجزات المعجزات معجزة"],
  ["judgement.html", "The Day of Judgement, stage by stage", "يوم القيامة، مرحلةً مرحلة",
   "judgement judgment qiyamah resurrection scale mizan sirat bridge intercession hawd القيامة البعث الميزان الصراط الشفاعة الحوض"],
  ["judgement.html#treasure", "The mountain of gold: what he ﷺ said, and what we should do", "جبل الذهب: ماذا قال ﷺ، وماذا نفعل؟",
   "euphrates furat gold mountain treasure arctic greenland ice melting oil nuclear unity الفرات فرات جبل ذهب الذهب كنز القطب غرينلاند الجليد ذوبان النفط نووية نووي"],
  ["judgement.html#angels", "The angels", "الملائكة",
   "angel angels jibril mikail israfil الملائكة ملك جبريل ميكائيل إسرافيل"],
  ["companions.html", "The Companions: 65 lives, each on a page of its own", "الصحابة: ٦٥ سيرة، لكلٍّ منهم صفحة",
   "companions sahaba sahabah الصحابة صحابة الصحابيات"],
  ["prophets.html", "The prophets, from Adam to Muhammad ﷺ", "الأنبياء، من آدم إلى محمد ﷺ",
   "prophets anbiya الأنبياء أنبياء الرسل"],
  ["golden.html", "The Golden Age of Islam — the scholars and what they built", "العصر الذهبي للإسلام — العلماء وما بنوا",
   "golden age science scientists inventions civilisation civilization الذهبي العصر العلوم الاختراعات الحضارة"],
  ["verify.html", "Check a hadith before you forward it", "تحقَّق من الحديث قبل أن تُرسله",
   "verify check authentic fake fabricated forwarded real hadith تحقق موضوع مكذوب حديث"],
  ["index.html#feedback", "Write to us", "راسلنا",
   "contact us email feedback suggestion complaint تواصل تواصلوا راسلنا راسلونا اتصل اتصلوا بنا اقتراح شكوى ملاحظات"],
  ["quran.html", "Read and listen to the Quran", "اقرأ القرآن واستمع إليه",
   "quran recitation reciter mushaf wird listen القرآن تلاوة قارئ المصحف الورد استماع"],
  ["hadith.html", "The full collections of al-Bukhari and Muslim", "صحيحا البخاري ومسلم كاملين",
   "bukhari muslim collection collections البخاري مسلم الصحيحين"]
];

let SS_INDEX = null;

function ssIndex() {
  if (SS_INDEX) return SS_INDEX;
  const E = [];
  const add = function (o) {
    o.kSet = ssSet(o.keys); o.hSet = ssSet(o.head); o.bSet = ssSet(o.body);
    E.push(o);
  };
  SS_SECTIONS.forEach(function (x) {
    add({ kind: "section", url: x[0], title: x[1], titleAr: x[2], snip: "", snipAr: "",
          keys: x[3], head: "", body: "" });
  });
  if (typeof SURAHS !== "undefined") SURAHS.forEach(function (s) {
    add({ kind: "surah", url: "quran.html#surah-" + s.n,
      title: "Surah " + s.name + " (" + s.n + ")", titleAr: "سورة " + s.arabic + " (" + s.n + ")",
      snip: s.meaning + " · " + s.verses + " verses", snipAr: s.verses + " آية",
      keys: s.name + " " + s.name.replace(/^(al|an|ar|as|at|ad|ash|az)-/i, "") + " " + s.arabic + " " + s.meaning,
      head: "", body: "" });
  });
  /* The page that holds one thing alone (js/topics-index.js, on the Search
     page): a hadith used to lead to the top of the Hadith page, and the
     reader looked for it there. Without that file, the main page. */
  const own = function (folder, id, main) {
    return (typeof window.iitwTopic === "function" && window.iitwTopic(folder, id)) || main;
  };
  if (typeof PROPHET_STORIES !== "undefined") PROPHET_STORIES.forEach(function (s) {
    /* The section a story sits in names what it teaches ("mercy",
       "الرحمة"), so its name counts as a key of every story in it. */
    const sec = (typeof STORY_SECTIONS !== "undefined" &&
                 STORY_SECTIONS.filter(function (x) { return x.id === s.section; })[0]) || {};
    add({ kind: "story", id: s.id, url: own("stories", s.id, "stories.html#" + s.id), title: s.title, titleAr: s.titleAr,
      snip: s.theme || "", snipAr: s.themeAr || "",
      keys: (s.keys || []).join(" ") + " " + (s.groupTitle || "") + " " + (s.groupTitleAr || "") +
            " " + (sec.en || "") + " " + (sec.ar || ""),
      head: [s.title, s.titleAr, s.theme, s.themeAr].join(" "),
      body: [s.story, s.storyAr, s.lesson, s.lessonAr].join(" ") });
  });
  if (typeof HADITHS !== "undefined") HADITHS.forEach(function (h, i) {
    add({ kind: "hadith", url: own("hadith", i, "hadith.html"), title: h.title || h.topic, titleAr: h.titleAr || "",
      snip: h.text, snipAr: h.arabic, ref: h.ref, refAr: h.refAr,
      keys: (h.keys || []).join(" ") + " " + (h.topic || ""),
      head: [h.title, h.titleAr].join(" "),
      body: [h.text, h.arabic, h.explain, h.explainAr].join(" ") });
  });
  if (typeof SUNNAH !== "undefined") SUNNAH.forEach(function (s, i) {
    const page = own("sunnah", s.cat, "");
    add({ kind: "sunnah", url: page ? page + "#s-" + i : "sunnah.html", title: s.title, titleAr: s.titleAr,
      snip: s.detail, snipAr: s.detailAr, ref: s.ref, refAr: s.refAr,
      keys: (s.keys || []).join(" "),
      head: [s.title, s.titleAr].join(" "),
      body: [s.detail, s.detailAr, s.arabic].join(" ") });
  });
  if (typeof ADHKAR !== "undefined") ADHKAR.forEach(function (d) {
    const page = own("adhkar", d.cat, "");
    add({ kind: "dhikr", url: page ? page + "#d-" + d.id : "guidance.html#adhkar", title: d.title, titleAr: d.titleAr,
      snip: d.en, snipAr: d.arabic, ref: d.ref, refAr: d.refAr,
      keys: (d.keys || []).join(" "),
      head: [d.title, d.titleAr].join(" "),
      body: [d.en, d.arabic, d.virtue, d.virtueAr].join(" ") });
  });
  /* THE QURAN IN YOUR LIFE: a section is found by its `keys` and its
     summary; a verse of it by its "how to live it" note. The section's keys
     are phrases people type, so the words of ONE phrase must be together:
     each phrase is an entry of its own in kList (see ssPass). */
  if (window.LIFE_INDEX && window.LIFE_FIND) {
    const I = window.LIFE_INDEX, F = window.LIFE_FIND, un = ssUnHtml;
    Object.keys(I.s).forEach(function (id) {
      const s = I.s[id], f = F.s[id] || ["", "", []];
      add({ kind: "life", url: "life/" + id + ".html", title: s[0] + " " + un(s[1]), titleAr: s[0] + " " + un(s[2]),
        snip: un(f[0]), snipAr: un(f[1]), keys: f[2].join(" "), head: "", body: [un(s[1]), un(s[2]), un(f[0]), un(f[1])].join(" "),
        kList: f[2].map(ssSet), kLen: f[2].map(ssLen), kSaid: ssSaid(f[2]), raw: ssPlainAr([un(s[2]), un(f[1])].join(" ")) });
    });
    I.c.forEach(function (c) {
      const own = F.c[c[0] + "|" + c[1]] || [], s = I.s[c[0]] || ["", "", ""];
      const n = c[1].split(":"), su = typeof SURAHS !== "undefined" ? SURAHS[+n[0] - 1] : null;
      add({ kind: "lifecard", url: "life/" + c[0] + ".html#v-" + c[1].replace(":", "-").replace(/(-\d+)-\d+$/, "$1"),
        title: (su ? "Surah " + su.name + " " : "") + c[1] + " — " + un(s[1]),
        titleAr: (su ? "سورة " + su.arabic + " " : "") + ssArNum(c[1]) + " — " + un(s[2]),
        snip: un(c[2]), snipAr: un(c[3]), keys: own.join(" "), head: "", body: un(c[2]) + " " + un(c[3]),
        kList: own.map(ssSet), kLen: own.map(ssLen), kSaid: ssSaid(own), raw: ssPlainAr(un(c[3])) });
    });
  }
  /* THE QURAN AND WHAT SCIENCE FOUND (js/miracles-index.js, one row for each
     page of miracles/). Its phrases are matched whole, like the life
     guide's. Its label ("Not established") is printed with it, so that
     nobody meets the claim without it. */
  if (window.MIRACLES_INDEX) window.MIRACLES_INDEX.c.forEach(function (c) {
    const g = window.MIRACLES_INDEX.g[c[1]];
    add({ kind: "miracle", url: "miracles/" + c[0] + ".html", title: c[3], titleAr: c[4], snip: c[5], snipAr: c[6],
      ref: g[0], refAr: g[1], keys: c[7].join(" "), head: "", body: c[3] + " " + c[4],
      kList: c[7].map(ssSet), kLen: c[7].map(ssLen), kSaid: ssSaid(c[7]), raw: ssPlainAr(c[4]) });
  });
  /* THE QUESTIONS, THE JUDGEMENT, THE ANGELS AND THE GOLDEN AGE, each with a
     page of its own (tools/build-topic-pages.py). Until 30 December 2026 this
     search knew them only as sections: «الصراط», "algebra" and "is Islam
     violent" led to the top of a long page. Their phrases are matched whole,
     like the life guide's (see ssPass). */
  if (window.TOPICS_INDEX) [["answers", "answer"], ["judgement", "judge"], ["angels", "judge"], ["golden", "golden"]].forEach(function (f) {
    (window.TOPICS_INDEX[f[0]] || []).forEach(function (r) {
      if (!r[6]) return;
      add({ kind: f[1], url: f[0] + "/" + r[1] + ".html", title: r[2], titleAr: r[3], snip: r[4], snipAr: r[5],
        keys: r[6].join(" "), head: "", body: [r[2], r[3], r[4], r[5]].join(" "),
        kList: r[6].map(ssSet), kLen: r[6].map(ssLen), kSaid: ssSaid(r[6]), raw: ssPlainAr([r[3], r[5]].join(" ")) });
    });
  });
  SS_INDEX = E;
  return E;
}

/* The life guide's texts are HTML (a quoted verse, a bold word). */
function ssUnHtml(h) {
  return String(h || "").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
/* A whole sentence — «حد بيهددني بصوري», "they laugh at me at school" — is
   longer than the phrase it holds, so asking for every one of its words in
   one phrase found nothing. The other way round is just as safe: every word
   of the PHRASE stands in the sentence, side by side. Only for a phrase of
   three written words, or of two that carry meaning. */
function ssSay(t) {
  return " " + ssWords(t).map(function (w) {
    /* «ومحدش بيحبني»: the «و» is "and", not part of the word */
    return ssFoldAr(w.toLowerCase().replace(/[’`']/g, "")).replace(/^و(?=[ء-ي]{4})/, "");
  }).join(" ") + " ";
}
function ssSaid(keys) {
  return keys.filter(function (k) {
    const w = ssWords(k);
    return w.length >= 2 && (w.length >= 3 || /[ء-ي]/.test(k) || w.filter(function (x) { return ssForms(x).length; }).length >= 2);
  }).map(ssSay);
}
function ssArNum(s) {
  return String(s).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
}

/* [{ entry, score }] best first. A query of one or two words must match all
   of them; a longer one most of them, and at least one in a title or key —
   a body mention alone is how a single common word used to decide. */
/* opts.kinds limits the search to some kinds (the Stories page searches its
   own stories with this); opts.weak lets a match stand on the text alone,
   which is right INSIDE one page, where the reader has already chosen the
   subject, and wrong across the whole site. */
/* A word the site itself uses is spelt as it was meant: "honey" is not a slip
   of the finger for "money", though one letter lies between them. */
let SS_KNOWN = null;
function ssKnown(forms) {
  if (!SS_KNOWN) {
    SS_KNOWN = new Set();
    ssIndex().forEach(function (e) {
      [e.kSet, e.hSet, e.bSet].concat(e.kList || []).forEach(function (s) { if (s) s.forEach(function (w) { SS_KNOWN.add(w); }); });
    });
  }
  return forms.some(function (f) { return SS_KNOWN.has(f); });
}

/* Is one of the query's spellings within a typing slip of a word in this
   set? Only asked when an exact search found nothing, and only for words long
   enough that a slip does not turn them into a different word. */
function ssNearIn(set, forms) {
  if (typeof iitwNearWord !== "function" || ssKnown(forms)) return false;
  for (let i = 0; i < forms.length; i++) {
    const f = forms[i];
    if (f.length < 4) continue;
    for (const w of set) {
      if (w.length < 4) continue;
      if (iitwNearWord(f, w)) return true;
    }
  }
  return false;
}

/* «غيرة» (jealousy) and «غيره» (other than him) fold to one word. Readers
   write ه for ة, so a query in ه finds both; a query typed with ة means the
   word itself, and a life entry's text must hold it so. */
function ssPlainAr(t) {
  return String(t || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "");
}
function ssTaWords(query) {
  return ssPlainAr(query).split(/[^\u0621-\u064A]+/).filter(function (w) { return /..ة$/.test(w); })
    .map(function (w) { return w.replace(/^(?:وال|بال|فال|كال|لل|ال)/, ""); });
}

function ssPass(q, need, opts, near) {
  const out = [], ta = opts.ta || [];
  ssIndex().forEach(function (e) {
    if (opts.kinds && opts.kinds.indexOf(e.kind) < 0) return;
    let score = 0, hit = 0, strong = opts.weak ? 1 : 0;
    /* A life entry: its phrases are matched whole (every word of the query
       in ONE phrase), or every word of the query in its own text. "bank" of
       one phrase and "haram" of another never add up to an answer. */
    if (e.kList) {
      const all = function (words, set) {
        return words.every(function (forms) {
          return forms.some(function (f) { return set.has(f); }) || (near && ssNearIn(set, forms));
        });
      };
      /* a subject left with one word must BE the phrase: "are cats haram" is
         not a question about the superstition of the "black cat" */
      /* A miracle card has the names of everyday things among its phrases —
         "honey", «المطر» — so ONE word finds it only when that word is the
         whole phrase, and never through the card's title; it does not answer
         "is honey halal" (subject); it does not speak for the life guide
         (own), which has its own cards; and a short word is not a slip of
         the finger away from it: «الذهب» (gold) is not «الشهب» (meteors).
         The same for every page that is not the life guide's: "algebra",
         «الصراط», «الموسيقى» are phrases there by themselves. */
      const mir = e.kind.indexOf("life") !== 0;
      /* What is asked about, without the words that ask: «النقاب فرض ولا لأ»
         for the guide and the questions; for the rest (never a miracle's
         card) only "in Islam", "who invented". */
      const about = !mir || e.kind === "answer" ? opts.subject : e.kind !== "miracle" ? opts.about : null;
      if (mir && near && q.length === 1 && q[0].some(function (f) { return f.length < 5; })) return;
      const inKey = e.kList.some(function (set, i) {
        return ((!mir || q.length > 1 || e.kLen[i] === 1) && all(q, set)) ||
               (!!about && (about.length > 1 || e.kLen[i] === 1) && all(about, set));
      });
      const inSaid = !!opts.said && e.kSaid.some(function (k) { return opts.said.indexOf(k) >= 0; });
      if (inKey || inSaid) out.push({ entry: e, score: 6 * q.length + (inKey ? 1 : 0), key: true, own: !mir && (q.length > 1 || inSaid) });
      else if ((!mir || q.length > 1) && all(q, e.bSet) && ta.every(function (w) { return e.raw.indexOf(w) >= 0; })) out.push({ entry: e, score: 2 * q.length });
      return;
    }
    q.forEach(function (forms) {
      let inK = forms.some(function (f) { return e.kSet.has(f); });
      let inH = !inK && forms.some(function (f) { return e.hSet.has(f); });
      let inB = !inK && !inH && forms.some(function (f) { return e.bSet.has(f); });
      if (near && !inK && !inH && !inB) {
        /* A near match is worth less than the real thing, so it is found in
           the same three places but scored one tier down by the caller. */
        inK = ssNearIn(e.kSet, forms);
        inH = !inK && ssNearIn(e.hSet, forms);
        inB = !inK && !inH && ssNearIn(e.bSet, forms);
      }
      /* "Is coffee haram": «haram» among a page's keys does not make the
         page about coffee. The word asked about must be the strong one. */
      const counts = !opts.subject || opts.subject.indexOf(forms) >= 0;
      if (inK) { score += 6; hit++; if (counts) strong++; }
      else if (inH) { score += 4; hit++; if (counts) strong++; }
      else if (inB) { score += 1; hit++; }
    });
    if (hit >= need && strong > 0) out.push({ entry: e, score: score });
  });
  /* A life card was written for these very words: one that only happens to
     hold them somewhere in its text adds nothing. "How to write a will"
     brought every card that says "you will write". */
  const own = out.some(function (x) { return x.own; });
  return out.filter(function (x) { return !own || x.key || !x.entry.kList; })
    .sort(function (a, b) { return b.score - a.score; });
}

/* ONE LETTER WRONG. The exact search runs first and is unchanged, so a reader
   who spells it right gets exactly what he got before, at the same speed.
   Only when that finds NOTHING does the search run again allowing a slip -
   "compainons", "intension", «الصحابه» - which is the moment the old search
   said "nothing found" to someone whose question the site can answer. */
function ssSearch(query, opts) {
  opts = opts || {};
  const q = ssWords(query).map(ssForms).filter(function (f) { return f.length; });
  if (!q.length) return [];
  const need = q.length <= 2 ? q.length : Math.ceil(q.length * 0.6);
  const without = function (sets) {
    const left = q.filter(function (forms) { return !forms.some(function (f) { return sets.some(function (s) { return s.has(f); }); }); });
    return left.length && left.length < q.length ? left : null;
  };
  opts = Object.assign({ ta: ssTaWords(query), said: ssSay(query), subject: without([SS_ASK, SS_ABOUT]), about: without([SS_ABOUT]) }, opts);
  const exact = ssPass(q, need, opts, false);
  if (exact.length) return exact;
  /* «قصص الصحابة», "stories of the companions": nothing holds every word, so
     without the ones that only say what kind of text is wanted. */
  if (opts.about) {
    const left = ssPass(opts.about, opts.about.length <= 2 ? opts.about.length : Math.ceil(opts.about.length * 0.6), opts, false);
    if (left.length) return left;
  }
  return ssPass(q, need, opts, true);
}

const SS_KINDS = [
  { kind: "answer", icon: "❓", en: "Questions and answers", ar: "أسئلةٌ وأجوبتها", page: "topics.html#t-answers", pageEn: "all the questions", pageAr: "كلّ الأسئلة" },
  { kind: "judge", icon: "⚖️", en: "The Day of Judgement and the angels", ar: "يوم القيامة والملائكة", page: "topics.html#t-judgement", pageEn: "all the pages on it", pageAr: "كلّ صفحاته" },
  { kind: "section", icon: "🧭", en: "Where the site explains it", ar: "أين يشرحه الموقع", page: "guidance.html", pageEn: "the Guidance page", pageAr: "صفحة التوجيه" },
  { kind: "life", icon: "🌱", en: "In the Quran in Your Life", ar: "في «القرآن في حياتك»", page: "life.html", pageEn: "the Quran in Your Life", pageAr: "«القرآن في حياتك»" },
  { kind: "lifecard", icon: "🌿", en: "Verses to live by on this", ar: "آياتٌ تعيش بها في هذا الموضوع", page: "life.html", pageEn: "the Quran in Your Life", pageAr: "«القرآن في حياتك»" },
  { kind: "golden", icon: "🏛️", en: "The Golden Age of Islam", ar: "العصر الذهبيّ للإسلام", page: "golden.html", pageEn: "the Golden Age page", pageAr: "صفحة العصر الذهبيّ" },
  { kind: "miracle", icon: "🔬", en: "The Quran and what science found", ar: "القرآن وما اكتشفه العلم", page: "miracles.html", pageEn: "the scientific miracles page", pageAr: "صفحة الإعجاز العلمي" },
  { kind: "surah",  icon: "📖", en: "In the Quran",       ar: "في القرآن",          page: "quran.html",           pageEn: "the Quran page",   pageAr: "صفحة القرآن" },
  { kind: "story",  icon: "📜", en: "Stories",            ar: "القصص",              page: "stories.html",         pageEn: "the Stories page", pageAr: "صفحة القصص" },
  { kind: "hadith", icon: "💬", en: "Hadith",             ar: "الأحاديث",           page: "hadith.html",          pageEn: "the Hadith page",  pageAr: "صفحة الحديث" },
  { kind: "sunnah", icon: "🌿", en: "Sunnah practices",   ar: "من السنن",           page: "sunnah.html",          pageEn: "the Sunnah page",  pageAr: "صفحة السنة" },
  { kind: "dhikr",  icon: "📿", en: "Adhkar",             ar: "الأذكار",            page: "guidance.html#adhkar", pageEn: "the Adhkar section", pageAr: "قسم الأذكار" }
];

function ssEsc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ssCut(s, n) {
  s = String(s || "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s;
}

/* The block under the people results. Returns how many results it showed. */
function ssRender(query, host) {
  const hits = ssSearch(query);
  if (!hits.length) return 0;
  let html = `<div class="ss-wrap"><h2 class="ss-title">
      <span class="en-only">On the rest of the site</span><span class="ar-only" dir="rtl">في بقية الموقع</span></h2>`;
  SS_KINDS.forEach(function (k) {
    const list = hits.filter(function (h) { return h.entry.kind === k.kind; });
    if (!list.length) return;
    html += `<div class="ss-block"><h3 class="ss-head">${k.icon}
        <span class="en-only">${k.en}</span><span class="ar-only" dir="rtl">${k.ar}</span>
        <span class="ss-count"><span class="en-only">${list.length}</span><span class="ar-only">${ssArNum(list.length)}</span></span></h3>`;
    list.slice(0, 4).forEach(function (h) {
      const e = h.entry;
      html += `<a class="ss-item" href="${ssEsc(e.url)}">
          <div class="ss-item-title"><span class="en-only">${ssEsc(e.title)}</span><span class="ar-only" dir="rtl">${ssEsc(e.titleAr || e.title)}</span></div>
          ${e.snip || e.snipAr ? `<div class="ss-item-snip"><span class="en-only">${ssEsc(ssCut(e.snip, 150))}</span><span class="ar-only" dir="rtl">${ssEsc(ssCut(e.snipAr || e.snip, 150))}</span></div>` : ""}
          ${e.ref ? `<div class="ss-item-ref">${e.refAr ? `<span class="en-only">${ssEsc(e.ref)}</span><span class="ar-only" dir="rtl">${ssEsc(e.refAr)}</span>` : `<span class="tad-ref">${ssEsc(e.ref)}</span>`}</div>` : ""}
        </a>`;
    });
    if (list.length > 4) {
      /* topics.html is a list to look through, without a search of its own */
      const look = k.page.indexOf("topics.html") === 0;
      html += `<a class="ss-more" href="${k.page}">
          <span class="en-only">${list.length - 4} more — open ${k.pageEn}${look ? "" : " and search there"}</span>
          <span class="ar-only" dir="rtl">و${ssArNum(list.length - 4)} غيرها — افتح ${k.pageAr}${look ? "" : " وابحث فيها"}</span></a>`;
    }
    html += `</div>`;
  });
  html += `</div>`;
  host.insertAdjacentHTML("beforeend", html);
  return hits.length;
}
