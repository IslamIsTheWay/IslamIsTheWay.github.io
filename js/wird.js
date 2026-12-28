/* ============================================================
   الوِرْد اليومي — THE DAILY READING COMMITMENT
   ============================================================
   Rendered on quran.html, above the surah grid.

   The owner asked for this shape exactly: you make a commitment ("one page
   every day"), and after that the site hands you TODAY'S PAGE by itself,
   following the Mushaf page order. You read it, and you mark it done.

   TWO DESIGN RULES HE SET, AND THEY GOVERN THE WHOLE FILE:

   1. THE INTENTION COMES BEFORE THE TICK. His words: you are not reading
      this to put a click, you are doing it for Allah. So the reminder is not
      a footnote at the bottom — it sits ON the button you press, every single
      day, and it is worded to be read rather than skipped. A habit tracker
      that makes the streak the point would be the opposite of what this is
      for. There is a streak, because it helps; it is deliberately not the
      biggest thing on the card.

   2. IT FOLLOWS THE PAGE NUMBER. Day one is where you started, day two is
      the next page, and so on. It tracks the PLACE, not the calendar — miss
      a day and you carry on from where you stopped rather than being told
      you failed. Nothing here scolds.

   Storage is localStorage only. There is no server, so this is per-device,
   and the card says so plainly rather than implying it syncs.
   ============================================================ */

const WIRD_KEY = "iitw-wird";
const MUSHAF_PAGES = 604;          // the Madani Mushaf the whole site follows

/* The commitments offered. `pages` is how many Mushaf pages a day.
   The khatmah figures are the real ones: 604 pages in a year is under two a
   day, and one page a day is a khatmah in a year and eight months. Saying so
   on the option is more useful than a vague "a little every day". */
const WIRD_PLANS = [
  { id: "p1",  pages: 1,  en: "One page a day",      ar: "صفحة كل يوم",
    noteEn: "A complete Quran in about 20 months.",  noteAr: "ختمة كاملة في نحو عشرين شهرًا." },
  { id: "p2",  pages: 2,  en: "Two pages a day",     ar: "صفحتان كل يوم",
    noteEn: "A complete Quran in about 10 months.",  noteAr: "ختمة كاملة في نحو عشرة أشهر." },
  { id: "p5",  pages: 5,  en: "Five pages a day",    ar: "خمس صفحات كل يوم",
    noteEn: "A complete Quran in about 4 months.",   noteAr: "ختمة كاملة في نحو أربعة أشهر." },
  { id: "p20", pages: 20, en: "One juz a day",       ar: "جزء كل يوم",
    noteEn: "A complete Quran in 30 days — the Ramadan pace.", noteAr: "ختمة في ثلاثين يومًا — وهو قدر رمضان." }
];

/* ---------- reading and writing the commitment ---------- */
function wirdLoad() {
  try {
    const raw = localStorage.getItem(WIRD_KEY);
    if (!raw) return null;
    const w = JSON.parse(raw);
    return (w && w.plan && w.cursor) ? w : null;
  } catch (e) { return null; }
}

function wirdSave(w) {
  try { localStorage.setItem(WIRD_KEY, JSON.stringify(w)); } catch (e) {}
}

function wirdClear() {
  try { localStorage.removeItem(WIRD_KEY); } catch (e) {}
}

/* Local date, not UTC — otherwise "today" flips at the wrong hour for
   everyone east or west of Greenwich, and the reader loses or gains a day. */
function wirdToday() {
  const d = new Date();
  const p = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

function wirdStart(planId, startPage) {
  const plan = WIRD_PLANS.filter(p => p.id === planId)[0] || WIRD_PLANS[0];
  const w = {
    plan: plan.id,
    pages: plan.pages,
    startedAt: wirdToday(),
    startPage: Math.max(1, Math.min(MUSHAF_PAGES, startPage || 1)),
    cursor: Math.max(1, Math.min(MUSHAF_PAGES, startPage || 1)),
    log: {},            // "YYYY-MM-DD" -> [pages read that day]
    doneCount: 0        // pages finished, for the progress bar
  };
  wirdSave(w);
  return w;
}

/* Today's assignment: the pages from the cursor onward. Wraps at 604 so a
   finished khatmah rolls into the next one rather than stopping dead. */
function wirdTodaysPages(w) {
  const out = [];
  for (let i = 0; i < w.pages; i++) {
    let p = w.cursor + i;
    while (p > MUSHAF_PAGES) p -= MUSHAF_PAGES;
    out.push(p);
  }
  return out;
}

function wirdDoneToday(w) {
  return !!(w.log && w.log[wirdToday()]);
}

/* Marking it read moves the cursor on. Called only from the button. */
function wirdMarkDone(w) {
  const today = wirdToday();
  if (w.log[today]) return w;                 // already recorded
  const pages = wirdTodaysPages(w);
  w.log[today] = pages;
  w.doneCount = (w.doneCount || 0) + pages.length;
  let next = w.cursor + w.pages;
  while (next > MUSHAF_PAGES) next -= MUSHAF_PAGES;
  w.cursor = next;
  wirdSave(w);
  return w;
}

/* ============================================================
   TWO REST DAYS A WEEK (28 Dec 2026)
   ============================================================
   From the owner's improvement programme: two days off in a week, "so the
   count is not lost because of one day". A day with nothing done does not
   end the run while it is one of at most TWO such days in its week — the
   week Saturday to Friday, as it is lived here. A third empty day in the
   same week ends it. Rest days are not added to the number: it still counts
   only the days actually kept. Today is never a rest day — it is not over.

   One rule for both counts on the site: the daily box on the home page
   (js/daily.js) and the reading commitment here, so the two never disagree.
   isDone(key) answers for one "YYYY-MM-DD"; first is the first day there is
   anything to count from. */
function iitwDayKey(d) {
  const p = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

/* Empty days in the week (Saturday to Friday) that holds `d`, counted up to
   yesterday and never before `first`. */
function iitwWeekMisses(d, isDone, first) {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  s.setDate(s.getDate() - ((s.getDay() + 1) % 7));
  const today = iitwDayKey(new Date());
  let n = 0;
  for (let i = 0; i < 7; i++) {
    const k = iitwDayKey(s);
    if (k >= today) break;
    if (k >= first && !isDone(k)) n++;
    s.setDate(s.getDate() + 1);
  }
  return n;
}

/* The run ending today or yesterday (yesterday too, so a reader who has not
   read yet at 9am still sees their run, not a zero), with the rest days it
   leaned on. */
function iitwRunWithRest(isDone, first) {
  const out = { days: 0, rest: [] };
  if (!first) return out;
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  if (!isDone(iitwDayKey(d))) d.setDate(d.getDate() - 1);
  for (;;) {
    const k = iitwDayKey(d);
    if (k < first) break;
    if (isDone(k)) out.days++;
    else if (iitwWeekMisses(d, isDone, first) <= 2) out.rest.push(k);
    else break;
    d.setDate(d.getDate() - 1);
  }
  return out;
}

/* The longest run ever, by the same rule. */
function iitwBestWithRest(isDone, first) {
  if (!first) return 0;
  const d = new Date(first + "T12:00:00");
  const end = new Date();
  end.setHours(12, 0, 0, 0);
  const today = iitwDayKey(end);
  let best = 0, run = 0;
  while (d <= end) {
    const k = iitwDayKey(d);
    if (isDone(k)) { run++; if (run > best) best = run; }
    else if (k !== today && iitwWeekMisses(d, isDone, first) > 2) run = 0;
    d.setDate(d.getDate() + 1);
  }
  return best;
}

/* How many of this week's two rest days are already used. */
function iitwRestUsedThisWeek(isDone, first) {
  return first ? Math.min(2, iitwWeekMisses(new Date(), isDone, first)) : 0;
}

/* The commitment's run of days, with the two rest days a week. */
function wirdStreak(w) {
  if (!w.log) return 0;
  const first = Object.keys(w.log).sort()[0] || w.startedAt;
  return iitwRunWithRest(k => !!w.log[k], first).days;
}

/* ---------- which surah is on a given Mushaf page ----------
   SURAHS carries pageFrom/pageTo for all 114, so a page maps to whichever
   surahs overlap it. A page often holds the end of one surah and the start
   of the next, which is why this returns a list. */
function wirdSurahsOnPage(page) {
  if (typeof SURAHS === "undefined") return [];
  return SURAHS.filter(s => s.pageFrom <= page && s.pageTo >= page);
}

/* The surah to OPEN for a page: the one that covers most of it, which in
   practice is the one that starts on or before it and runs furthest. */
function wirdSurahToOpen(page) {
  const list = wirdSurahsOnPage(page);
  if (!list.length) return null;
  return list.reduce((a, b) => (b.pageFrom > a.pageFrom ? b : a));
}

/* ============================================================
   THE MILESTONES — أيام مباركة
   ============================================================
   The owner asked for the Duolingo shape: a day count that grows, with
   certain days marked as special — day 1, day 7, day 10, day 100, day 365 —
   and the celebration getting bigger as the number does.

   One thing is deliberately different from Duolingo, and it follows the rule
   that governs the whole file: THE MILESTONE MESSAGE NEVER CONGRATULATES THE
   STREAK BY ITSELF. Every one of them turns the number back into the thing it
   is for. A counter that makes the number the achievement would undo the
   reminder printed on the button above it.

   `tier` drives how loud the card looks — 1 quiet, 4 the full gold treatment
   at a complete year.
   ============================================================ */
const WIRD_MILESTONES = [
  { days: 1,   tier: 1, icon: "🌱",
    en: "The first day",                   ar: "اليوم الأول",
    noteEn: "Every khatmah anyone has ever finished began exactly here.",
    noteAr: "كلّ ختمةٍ تمّت لأحدٍ أبدًا بدأت من هنا بعينه." },
  { days: 3,   tier: 1, icon: "🌿",
    en: "Three days",                      ar: "ثلاثة أيام",
    noteEn: "The hardest part of any habit is the third day. You are past it.",
    noteAr: "أشقّ ما في العادة يومها الثالث، وقد جاوزته." },
  { days: 7,   tier: 2, icon: "⭐",
    en: "A full week",                     ar: "أسبوع كامل",
    noteEn: "Seven days without breaking. He ﷺ said the most beloved deeds are the most constant, even if they are little.",
    noteAr: "سبعة أيامٍ بلا انقطاع. قال ﷺ إنّ أحبّ الأعمال أدومها وإن قلّ." },
  { days: 10,  tier: 2, icon: "🌟",
    en: "Ten days",                        ar: "عشرة أيام",
    noteEn: "Ten days is long enough that it is no longer enthusiasm. It has become something you do.",
    noteAr: "عشرة أيامٍ مدّةٌ يخرج بها الأمر عن الحماسة، فيصير شيئًا تفعله." },
  { days: 30,  tier: 3, icon: "🌙",
    en: "A whole month",                   ar: "شهر كامل",
    noteEn: "A month. Whatever else changed in it, this did not.",
    noteAr: "شهرٌ كامل. ومهما تغيّر فيه من شيء، فهذا لم يتغيّر." },
  { days: 40,  tier: 3, icon: "🕌",
    en: "Forty days",                      ar: "أربعون يومًا",
    noteEn: "Forty. Long enough that missing it would now feel like losing something.",
    noteAr: "أربعون. مدّةٌ صار تركُها يُشبه فقدَ شيء." },
  { days: 100, tier: 4, icon: "🏅",
    en: "One hundred days",                ar: "مئة يوم",
    noteEn: "A hundred days. Most people never keep anything this long — and the point was never the hundred.",
    noteAr: "مئة يوم. وأكثر الناس لا يداوم على شيءٍ هذه المدّة — ولم تكن المئة هي المقصود أبدًا." },
  { days: 200, tier: 4, icon: "💎",
    en: "Two hundred days",                ar: "مئتا يوم",
    noteEn: "Two hundred. By now the Book has been part of more of your days than not.",
    noteAr: "مئتان. وقد صار الكتاب في أكثر أيامك لا في أقلّها." },
  { days: 365, tier: 4, icon: "👑",
    en: "A complete year",                 ar: "سنة كاملة",
    noteEn: "A year without breaking. Ask Allah to accept it, and to let it not be the last one.",
    noteAr: "سنةٌ بلا انقطاع. فاسأل الله أن يتقبّلها، وألّا تكون آخرها." }
];

/* The milestone reached exactly today, if any — for the celebration. */
function wirdMilestoneFor(streak) {
  return WIRD_MILESTONES.filter(m => m.days === streak)[0] || null;
}

/* The next one to aim at, with how far there is to go. */
function wirdNextMilestone(streak) {
  const next = WIRD_MILESTONES.filter(m => m.days > streak)[0];
  if (!next) return null;
  const prev = WIRD_MILESTONES.filter(m => m.days <= streak).pop();
  const from = prev ? prev.days : 0;
  const span = next.days - from;
  return {
    m: next,
    left: next.days - streak,
    pct: span > 0 ? Math.round(((streak - from) / span) * 100) : 0
  };
}

/* Every milestone already passed — the row of badges. */
function wirdEarned(streak) {
  return WIRD_MILESTONES.filter(m => m.days <= streak);
}

/* ---------- Arabic counts nouns by a rule English does not have ----------
   1 يوم · 2 يومان · 3-10 أيام · 11-99 يومًا · 100/101 يوم.
   Lives here rather than in a page so the Quran page and the home page cannot
   drift apart — "١٨ أيام" is wrong and a native reader sees it instantly. */
function wirdArDays(n) {
  if (n === 1) return "يوم";
  if (n === 2) return "يومان";
  const mod100 = n % 100;
  if (mod100 >= 3 && mod100 <= 10) return "أيام";
  if (mod100 === 0 || mod100 === 1 || mod100 === 2) return "يوم";
  return "يومًا";
}
