# ISLAMBASICS - COMPLETE PROJECT HANDOFF

> **For a new Claude chat / Project.** This single file contains everything
> needed to continue building this website. Read it top to bottom once, then
> use it as a reference.
>
> - **Live site:** https://islamistheway.github.io/
> - **Local folder:** `C:\Users\User\islam-is-the-way-site`
> - **GitHub repo:** `IslamIsTheWay/IslamIsTheWay.github.io`
> - **Deployment:** push to `main` -> live in 1-2 minutes (GitHub Pages, no build)
>
> **Last updated: 28 November 2026.** The site is called **IslamBasics**; the URLs are unchanged.
>
> ### Read in this order
>
> 1. **The rules below this box** — the six that have each cost real time.
> 0. **PART 50** (most recent) — "continue" on the Quran page means NEW explained verses, not links (the owner's correction); 56 new ones in seven sets, the tools in tools/tadabbur/, and the traps (Muslim's arabicnumber, typed-Quran scan, the Arabic count's noun, never git stash).
> 0b. **PART 48** — the staff analytics made truthful (one number per page; robots and signed-in staff not counted; the Quran in Your Life added up), "Which surahs?" for the Quran reader, and the reader's 🌱 "Live this verse" button.
> 1a. **PART 43** — the verses at the top of the home page (59:19–20, the owner's choice), a page of its own for every explained verse (tools/build-verse-pages.py: the sitemap went from 13 URLs to 458), and the long pages' freezes cut from 3.7s to about 1s with content-visibility — which first broke 42 section links, and how both arrival and in-page jumps were made to land.
> 1b. **PART 42** — the science section 15 cards to 25 (including the embryo with Galen stated against it, the bee, and three famous claims refuted on their own cards), twelve more verses explained and connected, and what "understandable" turned out to mean: the Arabic tool now reads the PAGES too, a label is not a summary, and the long-sentence count was counting the Quran.
> 1c. **PART 41** — one letter wrong: every search on the site now forgives a typing slip (tools/searchcheck.py, 7 failures of 18 to 0), the guidance page corrects the WORD against its own vocabulary and says so, and Enter finally asks the question.
> 1d. **PART 40** — making it readable: the Arabic rewritten out of the register of the commentaries (tools/arabicease.py, 698 words, and the SAFE/WATCH rule), every control on a phone made thumb-sized (tools/phonecheck.py, 336 problems to 0), the plain sentence moved to the top of every explanation, and the 164 entries that had none — al-Fatihah, Ayat al-Kursi, al-Ikhlas among them — given one.
> 1e. **PART 39** — fifty more verses explained and connected on the Quran page, seven in each of the seven long surahs, and five science cards: how the quotations are cut from the Mushaf and proved (tools/quran-cut.py and tools/checkcuts.py).
> 1f. **PART 38** — two screenshots from the owner and the four classes behind them: fragment matches in the search, text in both languages at once (tools/mixscan.py), Latin-digit ranges reading backwards in Arabic, dictation punctuation — and the home page's Suggested reading.
> 2. **PART 37** — every page put in reading order (and the owner-instruction comments that must be checked before moving anything), and the mountain of gold: js/treasure.js, its six rules, and why a one-word search key is a bug.
> 2b. **PART 36** — the whole site debugged: tools/sitecheck.py and tools/functest.py, the eleven faults they found, and the staff passwords that must be changed.
> 3. **PART 35** — contrast measured on every text of every page, in both themes: the tokens `--green-fill` and `--gold-ink`, and the two audits that keep it true.
> 4. **PART 34** — the dark theme's blind spot (gradients, shadows, keyframes), and the staff dashboard, which no audit could open and which was entirely in English.
> 5. **PART 33** — continue where you left off, night reading and text size, one search, "Recently Added" written from git, and the weight of the pictures and of the Quran text.
> 6. **PART 27** — who Allah is, Paradise and the Fire with their levels, and the surah stories on the Quran page.
> 7. **PART 26** — the grave section, and why it is ONE dataset rendered on two pages.
> 8. **PART 23 and 24 — the SEARCH halves of both.** Read these before touching any matching code anywhere on the site. Between them they record a stemmer that answered "i want to be a better muslim" with the ruling on alcohol, a generic word that could open a topic gate on its own, and the `must`-phrase rule that fixes most near-misses.
> 9. Everything else as needed. PART 25 is prayer, 22 is morals, 21 is the dialect layer, 19 is a full search audit.
>
> ### The current shape of the site
>
> `guidance.html` carries **161 cards**. Ten of its sections are drawn by **`renderGrouped` in `js/cards.js`** from one data file each: `who` · `prayer` · `marriage` · `inheritance` · `grave` · `destination` · `standard` · `morals` · `hearts` · `sins`. Three older ones keep their own renderers in the page: the pillars, the zakat arithmetic, and the basics (which has level tabs). `js/grave.js` is also rendered on `judgement.html` — same dataset, two pages.
>
> **To add a section:** write `js/<name>.js` in the dataset shape documented at the top of `js/cards.js`, then add a script tag, a `<div>`, one `renderGrouped` call, one line in `iitwSets`, one line in the card corpus, the id prefix to two regexes, and its search topics. Nothing else.


## The rules that matter most

1. **Run `./bump-version.sh` before every commit.** Without it the owner
   reloads and sees no change. This has cost hours.
2. **Deploy - do not leave finished work local.** He judges by the live site.
   Push, wait for GitHub Pages, and verify on the real URL.
3. **State how strong every source is.** Bukhari/Muslim with a number;
   at-Tirmidhi and the rest labelled as outside the two Sahihs; Ibn Ishaq and
   Ibn Sa'd labelled historical sira. When something famous is not authentic,
   say so on the entry.
4. **Never run generated content through Python's `unicode_escape`.** It reads
   UTF-8 as Latin-1 and turns Arabic into mojibake, and turns `\n` inside JS
   strings into real newlines. It has broken the staff dashboard once and
   shipped ruined Arabic to the live site once. Write files as plain unicode
   with `encoding="utf-8"`, then grep for the mojibake markers before
   committing.
5. **Never match Arabic as a substring.** Three separate bugs have shipped
   this way: `ولي` inside `وليس`, `عينة` inside `بعينه`, and `ألم` inside
   `بالمولد` - the last one made a question about a ruling return a verse
   about hardship. Compare whole words after stripping the attached prefixes.
6. **`sw.js` is NETWORK-FIRST and must stay that way.** A cache-first worker
   would bring back the "reload and see no change" problem permanently and
   stop `bump-version.sh` working.
7. **Verify by measuring, not by looking.** Almost every bug in Parts 11-13
   was found by counting something in the browser - English strings left in
   Arabic mode, files actually in the cache, verses actually rendered. Several
   were reported as fixed when they were not.

## Before committing

```bash
awk '/^  \}$/{l=NR} /^  \{/{if(NR==l+1) print "MISSING COMMA line "l}' js/data.js
grep -l 'mojibake markers' *.html js/*.js css/*.css
grep -oE '^  "([^"]+)":' js/i18n.js | sort | uniq -d   # duplicate AR keys
git fetch -q origin && git checkout origin/main -- data/site-config.json
./check-images.sh
./check-counts.sh
./bump-version.sh
git add -A && git commit -m "..." && git push origin main
```

`CLAUDE.md` in the repo root carries the full, current list of traps. Read it.

## Where the project stands - 21 August 2026

| Content | Count |
|---|---|
| Prophets | 29 - all with a full life and message |
| Companions | 65 - all with a full life |
| Full lives (`js/lives.js`) | **94** |
| Stories of the Prophet | **49** |
| Curated hadith | 43 (+ ~15,000 via API) |
| Sunnah practices | **187** |
| Day of Judgement stages | 15, with 33 angels |
| Adhkar | 19 |
| Scholars' rulings / scholars with books | 15 / 19 |
| Surahs | 114, 16 reciters, Mushaf pages |
| **Tadabbur (explained verses)** | **496 verses in 380 blocks; 70 cross-links, all two-way, none dangling** |
| **Golden Age figures** | **41**, all with a plain-words box and a “what you still use today” box |
| **Adding to the religion (bid'ah)** | `js/bidah.js`, on Guidance |
| **The hardest questions about Islam** | `js/misunderstood.js`, **33 cards / 6 subjects**, on Guidance |

**The site is now an installable app.** `manifest.webmanifest` + `sw.js`, and
**the whole Quran text ships with it** (`js/quran-text.js`, 6,236 verses), so
every page and every surah is ABLE to work with no connection.

**But nothing on the site says so any more, and that is deliberate.** On 14
August the owner said the offline promise was deceiving him, because it did not
hold on his iPhone. Every user-facing claim was removed the same day. See
"The offline claim was removed" in PART 13 before writing a word about it.

**It also has a daily habit loop:** `js/wird.js` (the Quran commitment on
quran.html) and `js/daily.js` (the four-item box on the home page), with a
streak and marked days at 1, 7, 10, 30, 40, 100, 200 and 365.

**Read PART 16 first** - it is the most recent session. PART 13 is still
worth reading after it: it records five faults that shipped, including two
the owner had to report twice.

## Contents

1. **Start Here** - overview, current state
2. **Architecture** - every file, data shapes, load order, external services
3. **Features** - everything built and how it works
4. **Owner's Rules** - preferences and corrections (**read before changing anything**)
5. **Open Work & Limitations** - unfinished items, traps found the hard way
6. **Credentials & Access** - logins, GitHub tokens, SEO
7. **Content Guide** - how to add content correctly + validation commands
8. **PARTS 8-22** - one section per session, newest last. Each records what
   was built, what broke, and what must not be reintroduced.

---
---


<!-- ============================================================ -->
# PART 1 - from `00-START-HERE.md`
<!-- ============================================================ -->

# IslamBasics — Project Handoff

**Read this file first.** It tells a new assistant everything needed to continue
building this website without repeating work or breaking what already exists.

---

## What this project is

A bilingual (Arabic/English) Islamic education website, built as **plain static
HTML/CSS/JS — no build step, no framework, no server**.

- **Live site:** https://islamistheway.github.io/
- **Local folder:** `C:\Users\User\islam-is-the-way-site`
- **GitHub repo:** `IslamIsTheWay/IslamIsTheWay.github.io` (organisation-owned)
- **Owner's GitHub user:** `Ammar-052`
- **Owner's email:** ammarwalidyounis@gmail.com

Deployment is GitHub Pages: **committing to `main` publishes the site.** There is
no CI, no build. Changes appear live in 1–2 minutes.

---

## The single most important rule

**After ANY change to a `.html`, `.css` or `.js` file, run `./bump-version.sh`
before committing.**

```bash
./bump-version.sh      # stamps ?v=<timestamp> on every css/js link
./check-images.sh      # fails if an image is missing or too small for a background
git add -A && git commit -m "..." && git push origin main
```

Why: browsers and the GitHub CDN cache aggressively. Without the version stamp,
the owner reloads the page and sees **no change** — this wasted a lot of time
before the script existed. `bump-version.sh` prevents it.

---

## Files in this handoff folder

| File | What it contains |
|---|---|
| `00-START-HERE.md` | This file |
| `01-architecture.md` | Every file, what it does, how the data is shaped |
| `02-features.md` | Every feature built, and exactly how it works |
| `03-owner-preferences.md` | The owner's stated rules and corrections — **important** |
| `04-known-issues.md` | Open problems, half-finished work, and honest limitations |
| `05-credentials.md` | Logins, tokens, and how publishing works |
| `06-content-guide.md` | How to add prophets, companions, hadith, sunnah correctly |

---

## Current state (3 August 2026)

**Content**
- 29 Prophets — English + Arabic summaries, 4 with full life stories
- 66 Companions — including all 11 Mothers of the Believers and Sa'd ibn
  Mu'adh; 12 with full life stories
- 43 curated hadith with grading, plus full Sahih al-Bukhari + Muslim
  (~15,000) via API
- 166 Sunnah practices across 18 areas of daily life
- 23 Quran guidance themes, plus 16 worship steps (what to say, and when)
- 28 Stories of the Prophet, 5 of them a linked series on the Dajjal
- The Day of Judgement — 14 stages, 58 referenced points, 52 Quranic passages
- 114 surahs with 16 reciters, and Mushaf page numbers on every one
- A 65-word classical Arabic glossary (AR_GLOSSARY)

**Pages**: index, quran, prophets, companions, hadith, sunnah, **stories**,
**judgement**, guidance, courses, search, login, staff, meeting

**Working**: bilingual switch with RTL; situational search across Quran +
hadith + Sunnah + the full collections; Quran audio with Mushaf page markers;
hadith search; staff dashboard with publishing, a remembered token and saved
drafts; live meetings with recording and translated captions; analytics
(admin only); recommended recitations on the home page; SEO/Bing indexing.

**In progress** — see `04-known-issues.md`. Briefly:
1. Companion full lives — 12 of 66 written
2. Prophet full lives — 4 of 29 written
3. Quran "save my place" — requested, not built
4. Google/Gmail login — needs the owner's own OAuth Client ID
5. Arabic text-to-speech quality — a device limit, see the notes

## How to work with this owner

Read `03-owner-preferences.md` before making changes. Key points:

- **Verify on the live site, don't assume.** The owner finds bugs by using the
  site, so test the deployed page, not just the code.
- **Be honest about limits.** If something cannot work (e.g. browser speech
  cannot recite Quran properly), say so plainly instead of over-promising.
- **Religious accuracy matters more than volume.** Never invent a hadith
  reference or number. Cite the collection and book if unsure of the number.
  Never attribute a hadith to the Quran.
- The owner communicates by voice, so requests arrive as long paragraphs with
  several asks bundled together. Break them into a task list and do all of them.
</content>


---

## Current state — 4 August 2026

**Content**
- 29 Prophets — **every one with a full life and the message he was sent with**
- 65 Companions — **every one with a full life** (all 11 Mothers of the
  Believers). 94 full lives in total in `js/lives.js`
- 43 curated hadith with grading, plus full Sahih al-Bukhari + Muslim
  (~15,000) via API
- 166 Sunnah practices across 18 areas of daily life
- 23 Quran guidance themes, 16 worship steps, **19 adhkar**, **11 scholars'
  rulings**, **10 scholars with their books**
- **38 Stories of the Prophet ﷺ**, 5 of them a linked series on the Dajjal
- The Day of Judgement — **15 stages** including the Great Intercession
- **33 angels**, rendered inside the Day of Judgement page
- 114 surahs with 16 reciters and Mushaf page numbers
- A 65-word classical Arabic glossary (AR_GLOSSARY)

**Pages**: index, quran, prophets, companions, hadith, sunnah, stories,
judgement (which now contains the angels), guidance, courses, search, login,
staff, meeting. `angels.html` is a redirect to `judgement.html#angels`.

**Working**: bilingual switch with RTL; situational search that shows the
scholars' explanation first; Quran audio with Mushaf page markers and a
**reader sign-in that saves the exact verse you stopped at**; hadith search;
**feedback form on every page**; staff dashboard with publishing, a remembered
token, saved drafts and a **simple course editor**; live meetings; analytics.

**Note on the counts**: the companion total is **65**, not 66. Sa'd ibn Mu'adh
was in the data twice — added again when his full life was written — and the
duplicate was removed.


---


<!-- ============================================================ -->
# PART 2 - from `01-architecture.md`
<!-- ============================================================ -->

# Architecture

Plain static site. No framework, no bundler, no server. Every page is a
standalone `.html` file that loads shared CSS and JS.

## File map

```
islam-is-the-way-site/
├── index.html          Home — hero photo, quick access, photo bands, gallery, contact band
├── quran.html          114 surahs, reciter picker, surah reader modal
├── prophets.html       29 prophets (bilingual cards)
├── companions.html     65 companions (bilingual cards)
├── hadith.html         Curated hadith + full Bukhari/Muslim via API, bilingual search
├── sunnah.html         133 daily-life practices, category chips, bilingual search + mic
├── guidance.html       Quran themes + "describe your situation" finder with mic
├── courses.html        Course list, premium videos, join-a-class, feedback form
├── stories.html        28 stories of the Prophet, glossary box, series links
├── judgement.html      The Day of Judgement — 14 stages, from death to the end
├── search.html         Person search (prophets + companions)
├── login.html          Staff login (password) / visitor entry
├── staff.html          Staff dashboard — tabbed sections, publishes to GitHub
├── meeting.html        Live class room (Jitsi) + recording + translated captions
│
├── css/style.css       ALL styling for the whole site (one file, ~2000 lines)
├── js/
│   ├── data.js         Prophets, Companions, Surahs (with Mushaf pages),
│   │                   Hadith, Guidance themes, Courses, PROPHET_STORIES,
│   │                   WORSHIP_STEPS, AR_GLOSSARY
│   ├── sunnah.js       SUNNAH_CATEGORIES + SUNNAH (166 entries)
│   ├── main.js         Nav, scroll reveal, analytics, text-to-speech, person search
│   ├── lives.js        FULL_LIVES (companions + prophets), ONE_RELIGION
│   ├── judgement.js    JUDGEMENT_STAGES — the 14 stages of the Day
│   ├── quran.js        Surah grid, reciters, audio, reader, Mushaf page marks
│   └── i18n.js         Arabic/English switch, RTL, reference translation
├── img/                23 optimised images (logo, mosque photos, gallery, favicon)
├── data/site-config.json   Staff-editable content (courses, videos, meetings, payment)
│
├── bump-version.sh     Cache-busting — RUN BEFORE EVERY COMMIT
├── check-images.sh     Guard against missing/low-res background images
├── robots.txt          SEO
├── sitemap.xml         SEO — add new pages here
└── BingSiteAuth.xml    Bing verification (do not delete)
```

## Load order on a page

```html
<script src="js/data.js?v=..."></script>     <!-- data first -->
<script src="js/quran.js?v=..."></script>    <!-- page-specific, if needed -->
<script> ...page logic... </script>
<script src="js/main.js?v=..."></script>     <!-- shared behaviour -->
<script src="js/i18n.js?v=..."></script>     <!-- language switch LAST -->
```

`i18n.js` must load last because it walks the DOM to translate it.

## Data shapes

### PROPHETS / COMPANIONS (`js/data.js`)
```js
{
  id: "abu-bakr",
  name: "Abu Bakr As-Siddiq",
  arabic: "أبو بكر الصديق",
  title: "First Caliph, As-Siddiq (The Truthful)",
  category: "companion",              // "prophet" | "companion"
  summary: "English summary…",
  summaryAr: "الملخص بالعربية…",       // REQUIRED — every entry has one
  refs: ["Sahih al-Bukhari — …", "…"]
}
```

### HADITHS (`js/data.js`)
```js
{
  arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",   // with tashkeel
  text: "English translation",
  narrator: "Umar ibn al-Khattab",
  ref: "Sahih al-Bukhari, Book of Revelation, Hadith 1",
  topic: "Sincerity",
  title: "Every deed depends on its intention (Niyyah)",
  strength: "Sahih — Narrated by al-Bukhari",   // see 03-owner-preferences
  keys: ["intention","niyyah","نية"]            // optional search keywords
}
```

### SUNNAH (`js/sunnah.js`)
```js
{
  cat: "sleep",                    // must match a SUNNAH_CATEGORIES id
  title: "Perform wudu before going to sleep",
  titleAr: "الوضوء قبل النوم",
  detail: "English explanation…",
  detailAr: "الشرح بالعربية…",
  arabic: "…hadith wording…",      // optional
  ref: "Sahih al-Bukhari, Book of Wudu, Hadith 247",
  strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
  keys: ["sleep","bed","نوم","فراش"]
}
```
All five of `titleAr`, `detailAr`, `ref`, `strength`, `keys` are present on all
133 entries. Keep it that way.

### PARADISE_THEMES / WARNING_THEMES (`js/data.js`)
```js
{ title, titleAr, description, descriptionAr, keys: [...], refs: [...] }
```

### site-config.json (staff-editable, published from the dashboard)
```json
{
  "payment":  { "account": "", "instructions": "", "qrUrl": "" },
  "contact":  { "phone": "", "whatsapp": "", "demoUrl": "" },
  "videos":   [ { "title","description","price","url","code" } ],
  "meetings": [ { "title","course","time","code" } ],
  "extraCourses": [ { "id","title","level","price","description","includes":[],"videoUrl" } ]
}
```

## External services (all free, no keys needed)

| Service | Used for | Notes |
|---|---|---|
| `api.alquran.cloud` | Quran Arabic text + English translation | reliable |
| `everyayah.com` | Per-ayah recitation audio (16 reciters) | URL pattern `data/{reciter}/{surah3}{ayah3}.mp3` |
| `cdn.jsdelivr.net/gh/fawazahmed0/hadith-api` | Full Bukhari + Muslim | multi-MB, lazy-loaded |
| `abacus.jasoncameron.dev` | Anonymous visit counters | analytics panel |
| `api.mymemory.translated.net` | Live caption translation | meeting page |
| `meet.jit.si` | Video meetings | free, no account |
| `api.github.com` | Staff dashboard publishing | needs owner's token |

## CSS conventions

- One file: `css/style.css`. Uses CSS variables at `:root` (`--green`, `--gold`…).
- `.en-only` — hidden when Arabic is active
- `.ar-only` — hidden when English is active
- `html.lang-ar` — set by i18n.js for Arabic; RTL overrides hang off this
- `.reveal` + `html.js-reveal` — scroll animation, **fail-safe**: content is
  visible by default and only hidden once JS confirms the animation works
- `.page-hero.ph-photo.ph-<page>` — photo header per page
- **Never use an image under 1000px wide as a full-width background.**
  `check-images.sh` enforces this.
</content>


#### Data shapes added since the first handoff

```js
// js/data.js
PROPHET_STORIES  { id, group?, groupTitle?, title, titleAr, theme, themeAr,
                   story, storyAr, arabic?, lesson, lessonAr, ref, strength, keys }
WORSHIP_STEPS    { id, stage, stageEn, stageAr, title, titleAr, when, whenAr,
                   arabic, count?, countAr?, meaning, meaningAr, ref, strength, keys }
AR_GLOSSARY      { "<word without harakat>": { ar, en } }
SURAHS           … + pageFrom, pageTo, pages   (Madani Mushaf, 604 pages)

// js/lives.js
FULL_LIVES       { "<id matching COMPANIONS/PROPHETS>": {
                     before, beforeAr, islam, islamAr, change, changeAr,
                     greatest, greatestAr, death, deathAr,
                     message?, messageAr?,        // prophets only
                     sources: [ "... — Sahih | historical sira" ] } }
ONE_RELIGION     { title, titleAr, intro, introAr, points[], declarations[] }

// js/judgement.js
JUDGEMENT_STAGES { id, order, title, titleAr, lead, leadAr,
                   points: [ { en, ar, quran, ref } ],
                   note, noteAr }              // note = how strong the source is

// data/site-config.json
recitations      [ { id, url, title, titleAr, reciter, reciterAr, surah,
                     surahAr, surahNum, ayahFrom, ayahTo, note, noteAr,
                     vertical? } ]
```

#### Script load order — two deliberate exceptions

The normal order is `data.js` → data files → page script → `main.js` →
`i18n.js` last. But **`staff.html` and `companions.html` load `main.js`
early**, before their inline script, because that script calls
`iitwParseVideo` / `iitwEsc` / `iitwStaffUser` while parsing. `main.js` has no
top-level DOM access, so loading it early is safe. Do not "tidy" this back.


---

## Files added in the August 2026 sessions

```
js/angels.js           ANGEL_GROUPS + ANGELS (33) — rendered on judgement.html
js/adhkar.js           ADHKAR_CATEGORIES + ADHKAR (19) — guidance.html
js/scholars.js         FIQH_CATEGORIES + FIQH_RULINGS (11) — guidance.html
js/scholars-books.js   SCHOLARS (10) — who wrote what — guidance.html
js/account.js          reader sign-in and the saved verse — quran.html
angels.html            now only a redirect to judgement.html#angels
```

### New data shapes

```js
// js/angels.js
ANGELS       { id, group, order, name, nameAr, role, roleAr, detail, detailAr,
               arabic, points: [ { en, ar, ref } ], ref, strength, keys }
             group: miraj | named | quran | sahih | notest

// js/adhkar.js
ADHKAR       { id, cat, title, titleAr, arabic, en, count, countEn, countAr,
               virtue, virtueAr, ref, strength, keys }

// js/scholars.js
FIQH_RULINGS { id, cat, title, titleAr, question, questionAr, answer, answerAr,
               points: [{en,ar}], evidence: [{en,ar,ref}],
               scholars: [{name,nameAr,view,viewAr,work}],
               difference, differenceAr, verify, verifyAr, keys }

// js/scholars-books.js
SCHOLARS     { id, name, nameAr, years, yearsAr, known, knownAr,
               books: [ { t, tAr, d, dAr } ] }

// js/account.js  (localStorage only — no server)
iitw-readers        { "<lowercased username>": { display, salt, hash, place } }
iitw-reader-session "<lowercased username>"
place               { surah, surahName, surahArabic, ayah, at }

// js/judgement.js — a point may now carry a numbered list
points[]     { en, ar, quran, ref, items?: [ { en, ar } ] }

// data/site-config.json — a course may now belong to a series
extraCourses [ { id, title, level, price, description, includes[], videoUrl,
                 series, order } ]
```

### Load order additions
`quran.html` loads `account.js` BEFORE `quran.js`. `judgement.html` loads
`angels.js` before `judgement.js`. `guidance.html` loads `adhkar.js`,
`scholars.js` and `scholars-books.js` after `sunnah.js`.


---


<!-- ============================================================ -->
# PART 3 - from `02-features.md`
<!-- ============================================================ -->

# Features — what exists and how it works

## Bilingual switch (Arabic / English)

- Button injected into the nav of every page by `js/i18n.js`
- Stored in `localStorage` as `iitw-lang`, persists across pages
- Arabic mode: sets `<html lang="ar" dir="rtl">`, adds `html.lang-ar`, swaps to
  the Amiri font, mirrors bullets/quotes/mic-button
- Translates by walking text nodes and matching against the `AR` dictionary
  (exact English string → Arabic). Original English is cached on each node so
  switching back never loses or double-translates anything.
- **Also translates references** via `AR_PARTS` regex list: collection names
  ("Sahih al-Bukhari" → "صحيح البخاري") and ~35 book titles ("Book of Wudu" →
  "كتاب الوضوء").
- After any dynamic render, call `window.applyI18n()`.

**To add a translation:** add the exact English string as a key in `AR` in
`js/i18n.js`.

## Quran page

- 114 surahs from `SURAHS` in data.js; search by name, Arabic name, meaning, number
- **16 reciters** (`RECITERS` in `js/quran.js`), stored in `localStorage`
  (`iitw-reciter`). Includes Yasser Al-Dossary, Alafasy, Sudais, Maher Al-Muaiqly,
  Abdul Basit, Al-Husary, Al-Minshawi, Ash-Shuraim, Al-Ghamdi, Al-Hudhaify,
  Al-Juhany, Al-Qatami, Al-Budair, Muhammad Ayyoub, Ali Jaber, Fares Abbad.
  **Al-Luhaidan is not available** on the free per-ayah archive (checked).
- Audio URL is built directly: `everyayah.com/data/{reciter}/{surah3}{ayah3}.mp3`
- Per-verse 🔊 plus "Play Full Surah" (plays sequentially) and Stop

## Hadith page

- Three tabs: Highlights (43 curated), Sahih al-Bukhari, Sahih Muslim
- Full collections lazy-load from the jsdelivr hadith API (multi-MB)
- **Curated results render instantly**, then full-collection results append —
  important, because waiting for the download made search look broken
- Search works in Arabic and English, uses the `keys` field, stems words, and
  has a synonym map
- Every hadith shows grading with the authenticating scholar named

## Sunnah page (133 practices)

- Categories as chips (18 areas), quick-example buttons, mic input
- Search understands natural questions: "what did the prophet do before
  sleeping", "I want to pray", "my child", "ماذا أقول عند العطاس"
- Scoring: keyword hits > category-name match > word/stem overlap.
  Filler words inside phrase keywords are ignored, and irregular plurals are
  handled by a `SYN` map (child/children, wife/wives, foot/feet…)

## Guidance page

- 20 Quran themes (Paradise / warnings), bilingual
- **"Ask About Your Situation"** — describe a situation by typing or 🎤 speaking,
  and it returns, in priority order:
  1. The Prophet's ﷺ words (hadith)
  2. Quran themes
  3. Prophets (Muhammad ﷺ boosted)
  4. Companions
  plus an optional deep search across all ~15,000 hadith
- **Relevance uses IDF (word rarity)** so common words score near zero. There is
  also a `GENERIC` stoplist for words that are semantically generic even when
  statistically rare ("man", "woman", "prophet", "Allah"). A biography must match
  **two distinctive words** to appear. This exists because searching "a man
  wearing women's clothes" was returning any companion whose story mentioned a
  woman.
- Always shows a bilingual notice: **not a fatwa**, read verses in full context,
  consult a scholar.

## Staff area

**Login** (`login.html`) — `STAFF_ACCOUNTS` array, two accounts. This is a
front-end check only; credentials are visible in the page source. This is
disclosed to the user on the page. Real security needs a backend.

**Dashboard** (`staff.html`) — tabbed sections (just added, needs testing):
Meetings · Courses · Videos · Payment · Contact · Feedback · Analytics(admin only)

- **Start a Meeting Right Now** — one click: makes a code, publishes it so
  students can join, opens the host room. *(just added, needs testing)*
- **Courses** — title, level, price, description, includes, optional intro video
- **Videos** — paid video with price, hidden URL, access code; can upload a file
  from the laptop (≤45 MB) straight to the repo, or paste a YouTube link
- **Payment** — account/IBAN, instructions, QR image URL
- **Contact** — phone, WhatsApp, demo video link (drives the Courses page buttons)
- **Analytics** — visible **only** to `Islam.younis.2026`. Total visits, pages
  opened, nav sections clicked, via the free abacus counter service.
- **Publish Changes** — writes `data/site-config.json` through the GitHub API
  using a token pasted at the time. Token is never stored.
- Loads its config **from the GitHub API**, not the public file, so a recent
  publish is never overwritten by a stale cached copy.

## Meetings (`meeting.html`)

- Students enter a code; validated against published meetings
- Host mode via `?code=XXX&host=1` — shows the code, copy button, recorder
- Jitsi room `IslamIsTheWay-<CODE>` with a camera/mic prejoin screen
- **In-browser recording** (screen + mic) that downloads a `.webm` when stopped
- **Live translated captions** — speech recognition + MyMemory translation,
  Arabic/English → English, Arabic, Urdu, Indonesian, Bengali

## Text-to-speech

`speakText(text, lang)` in `js/main.js`, wired to every `.speak-btn` by a single
delegated listener.

- Strips emoji so the 🔊 icon is never read aloud
- **Keeps the tashkeel** for Arabic — removing it made pronunciation worse
- Prefers Google/network voices (best quality), then male voices
- Arabic rate 0.7 (slow, so heavy letters articulate)
- **Refuses to read Arabic with an English voice** — shows install instructions
  instead of producing gibberish
- Arabic voice picker (`#arVoiceBar`) on hadith, sunnah and guidance pages

## Other

- **Scroll reveal** photo bands with parallax, fail-safe so text can never be
  invisible if JS fails
- **Mosque gallery** on the home page — 8 photos shown at 278px against a 504px
  source, so they stay sharp
- **SEO** — robots.txt, sitemap.xml, meta/Open Graph, verified in Bing Webmaster
  Tools (BingSiteAuth.xml). Google Search Console **not yet set up**.
</content>


---

## Added 1–3 August 2026

### Stories of the Prophet (`stories.html`)
28 stories, every one located in the text of al-Bukhari or Muslim **before**
being written — none from memory. Each carries the Arabic where he spoke, the
reference, the grading, and what the situation teaches, in both languages.

- **Words explained** — a box above the lesson listing the classical words in
  that story, in plain modern Arabic and English (`AR_GLOSSARY`, 65 words).
  Matching is word-by-word, not regex, because the text carries harakat.
  Do NOT add "ال" to words under 3 letters when matching: that made the
  ordinary كلّ match الكَلّ.
- **Series linking** — stories sharing a `group` show "Part 2 of 5" with the
  others linked. The 5 Dajjal stories are one series.

### The Day of Judgement (`judgement.html`)
14 stages in the order they happen, 58 points, 52 Quranic passages: death and
the soul · the grave and the three questions · the Trumpet · the standing ·
**the angels by name** · what you are asked · **the seven under the shade** ·
**the two faces** · the settling of rights (al-Muflis) · the records · the
Scales · the Bridge and Basin · **the gates** · standing alone.

Seven stages carry a `note` saying which parts are NOT in the two Sahihs.

### Worship reference in Guidance
16 steps — before the prayer, inside it, after it, daily, and asking
forgiveness — browsable by stage, searchable, and fed into the situation box
(shown first when it matches, because it answers the question directly).

### Guidance search — how it works now
Searches Quran themes **+ all Sunnah + the full Bukhari & Muslim (automatic,
no button) + worship steps + prophets + companions**, and fetches the actual
ayah text for every theme reference. Key mechanics:
- Concept groups bridge everyday words to Quranic vocabulary.
- Expansion can only *refine* a match, never create one — otherwise "money"
  expanded to "job" and matched the hadith about cheating at work.
- Distress vs wrongdoing: someone describing suffering is not shown warnings.

### Quran — Mushaf pages
Every ayah carries its page from the Madani 604-page Mushaf, so the reader
sees "End of page 2 — 1 of 48" between verses, plus the page count per surah
on every card. Verified against the printed Mushaf.

### Recommended recitations (home page, admin only)
Paste a link → the video's own title is read via YouTube oEmbed → **the whole
Quran is searched for the words in that title**, which gives the surah AND the
exact ayah, because clips are usually titled with the verse rather than the
surah. Fills surah, verse, an English title from the verse translation, the
Arabic title, and the reciter (from after the "|", not the channel).
One button adds AND publishes; publishing is blocked if a video sits unadded.

### Staff dashboard
Sign-in lasts 12 hours in localStorage and survives leaving the page; every
change is saved as a draft and restored; a banner warns when something is not
published; the GitHub token is remembered after the first successful publish.


---

## Added 3–4 August 2026

### The angels (inside `judgement.html`)
33 entries in five groups: the named angels, the night of the Mi'raj, those
named in the Quran, those around you every day, and **what is famous but not
established**. Israfil is given in eight points — his name IS established
(Sahih Muslim), the first blast kills everything and the second raises it
(39:68), it is one shout (36:49-53), forty between them (al-Bukhari 4935), the
tailbone, the horn and its already-waiting bearer (at-Tirmidhi, outside the two
Sahihs) — and then, explicitly, that his eyes, his size and his never blinking
are NOT established.

### The Great Intercession (Judgement stage 5)
People go from Adam to Nuh to Ibrahim to Musa to Isa, each saying "myself,
myself", until they come to Muhammad ﷺ. al-Bukhari 4712 and Muslim. All 15
stages renumbered.

### The adhkar (Guidance)
19 entries in 6 groups with a **tap counter** stored per day in localStorage,
Arabic-Indic numerals in Arabic mode, and a card that turns green when finished.

### What the scholars explained (Guidance)
11 rulings across dress, prayer, purity, money, family, conduct and repentance.
**Searched and rendered FIRST**, because "what actually counts as hijab" is
answered by the scholars' conditions, not by a hadith of warning — which was the
specific complaint that prompted it. Every position attributed by name;
disagreements stated with which way the weight of scholars leaned; fatwas cited
by work, never by an invented volume and page. Plus the scholars and their books.

### Reader sign-in and save-your-place (Quran)
Username (not an email, 3–20 chars, starts with a letter), password ≥6, stored
as a SHA-256 hash of a random salt. The **Save button sits beside Stop** and
arms only when a verse's audio finishes. Signing back in shows one button:
"Continue where you stopped — Surah X, verse N", which reopens and scrolls to it.
**Device-local**, and the panel says so plainly.

### Feedback on every page
Injected above the footer by `iitwInjectFeedback()` in `main.js` — one copy to
maintain. Saves to the device and opens the mail client. The staff Feedback
panel lists the device-local copies with an honest note that a serverless site
cannot collect other people's messages.

### Guidance mic
Click on, click off. `continuous` plus a restart in `onend` unless the user
actually stopped it, so a pause no longer closes the mic. Only NEW final text is
appended, so a pause cannot paste the same sentence twice.

### Courses
The page advertises nothing until the staff adds a course. Staff editor does
add / edit / delete, and each course can be standalone or part of a **named
series with an order**, grouped under one heading on the page.


---


<!-- ============================================================ -->
# PART 4 - from `03-owner-preferences.md`
<!-- ============================================================ -->

# Owner's rules and corrections

These are things the owner has explicitly asked for, or corrected. Following them
avoids repeating mistakes that have already been made once.

---

## Religious accuracy — highest priority

1. **Never attribute a hadith to the Quran.** The owner once believed the hadith
   about men imitating women was a Quranic verse. It is **Sahih al-Bukhari 5885**.
   It was corrected respectfully, and the Quran verses on the same subject
   (An-Nur 24:30-31, Al-A'raf 7:26, Al-Ahzab 33:59) were added separately.
   Getting this wrong is serious — always keep the Quran and Sunnah distinct.

2. **Never invent a hadith number.** If unsure, cite the collection and book
   ("Sahih Muslim, Book of Faith") rather than guessing a number.

3. **Grading terms — the owner rejected the word "Hasan".** Use:
   - `Sahih — Narrated by al-Bukhari`
   - `Sahih — Agreed upon (al-Bukhari and Muslim)`
   - `Sahih — Narrated by at-Tirmidhi; authenticated by al-Albani`
   - `Strong — Narrated by …; graded Strong by …`
   - at-Tirmidhi's compound terms, in English: "hasan sahih" → `graded Sahih
     (sound) by at-Tirmidhi`; "hasan gharib" → `graded Strong but singly
     narrated (gharib) by at-Tirmidhi`; "hasan (good)" → `graded Strong by …`.
     The Arabic keeps حسّنه / حسنٌ صحيح / حسنٌ غريب. Every English "hasan"
     grading on the site was reworded this way on 1 December 2026 (shipped in
     commit 6a3c67a3); one that is an `AR` key in js/i18n.js changes with it.

   **Always name the scholar who authenticated it.** The owner asked for this
   specifically: "when it is authentic by who, mention the names". Prioritise
   al-Bukhari and Muslim as the most authentic.

4. **No verses out of context.** Every guidance feature must show the full
   reference and a notice that it is **not a fatwa**, that verses must be read
   in their full surah, and that a scholar should be consulted.

---

## Language

5. **Everything must exist in both Arabic and English.** Every prophet,
   companion, hadith, sunnah entry and guidance theme has an Arabic field.
   When adding content, the Arabic is not optional.

6. **Keep the tashkeel (harakat)** in Arabic text. It is needed for correct
   pronunciation and for the speech feature. Removing it was a mistake that was
   corrected.

7. The owner reads Arabic natively and **will notice** machine-translated or
   awkward Arabic. Write it properly.

---

## Voice / audio

8. **Arabic speech must be a man's voice.** The owner asked repeatedly.
   Reality: the browser can only use voices installed on the device. On the
   owner's PC there was **no Arabic voice at all**, so an English female voice
   was reading Arabic letters — that was the real cause of the bad pronunciation.
   The code now refuses to read Arabic without an Arabic voice, prefers
   Google/network voices, prefers male, and offers a voice picker.
   The owner suggested copying Google Translate's voice — the honest answer is
   that Chrome exposes Google's Arabic voice to the page, so **recommend Chrome**.
   Do not scrape Google Translate's private endpoint (unreliable + against ToS).

9. For the **Quran, always use real human reciters**, never synthetic speech.

---

## Design

10. **Mosque photos must be clearly visible** — the owner complained overlays
    were too heavy. Current scrims: home hero 66%/50%, page headers ~56%/48%,
    photo bands 56%/42%, verse banner 62%. Do not darken them again.

11. **Never stretch a small image across the full width.** A 504px gallery image
    used as a page header looked pixelated. `check-images.sh` now blocks this.

12. **The site name must never wrap** into one word per line. It is
    `white-space: nowrap; flex-shrink: 0`, and the nav collapses to a hamburger
    below 1150px.

13. Logo: the owner's own **main logo** (crescent + mosque emblem), cropped to
    `img/logo-emblem.png`. Logo 2 (`img/logo-alt.png`) may be used sparingly.

14. Priority photos: **night mosque**, **morning mosque** (home hero),
    **beach mosque**, **night main mosque** (used in the contact band).

---

## Working style

15. **Verify on the live site.** The owner finds bugs by using the deployed page.
    Test the real URL after deploying, not just the local code.

16. **The cache trap.** The owner repeatedly saw "nothing changed" because of
    caching. Always run `./bump-version.sh` before committing. When testing,
    add a throwaway query string (`?t=123`) to bypass the CDN.

17. **Be honest about limitations.** The owner responds well to a plain
    explanation of what is not possible and why, plus the nearest workable
    alternative. Do not over-promise.

18. Requests arrive by voice as long paragraphs containing several separate asks.
    Split them into a task list and complete all of them, then report what was
    done and what was not.

19. The owner asks for things to be **"extremely detailed"** and "as much as
    possible" — err on the side of more content, provided accuracy holds.
</content>


---

## Learned 1–3 August 2026 — read these before starting

20. **Deploy. Do not park finished work.** He judges everything by opening the
    live site. Three rounds of changes were completed locally and never pushed,
    each ending with "not pushed yet, say the word" — he kept refreshing, saw
    nothing, and reasonably concluded nothing had been done. Push as part of
    finishing, then poll until GitHub Pages actually serves it and verify on
    the real URL.

21. **Say how strong every source is — every time.** This is his highest
    priority after accuracy itself. Bukhari/Muslim with a number; anything from
    at-Tirmidhi, an-Nasa'i, Abu Dawud or Ahmad labelled as outside the two
    Sahihs; anything from Ibn Ishaq, Ibn Sa'd or the histories labelled
    **historical sira, not hadith**. And when something famous is NOT
    authentic, say so on the entry. He asked for "the strongest reference you
    can get and say which reference did you get their story from" — that
    includes telling him when a well-known detail is not in the two Sahihs.

22. **Do not do a small batch and ask permission to continue.** When he says
    "as much as you can", queueing a task and reporting back reads as stalling
    and wastes his usage. Do the work. If the honest limit is quality per
    entry, say that in one line and keep going in the same turn.

23. **Verify, do not guess, when he reports a bug.** He is usually right and
    the cause is usually not what it looks like. His video "not publishing"
    was three successful commits that saved an empty list. The surah detector
    being "absolutely wrong" was substring matching. Look at the evidence —
    git history, the actual API response, the real config — before theorising.

24. **He works by voice** and sends several asks in one long message, often
    mid-turn. Split them into a list and do all of them; he will notice
    precisely which one you skipped.

25. **Never overwrite `data/site-config.json`.** It holds the recitations he
    published. Always `git checkout origin/main -- data/site-config.json`
    before committing unless you are deliberately changing it.


---

## Learned 3–4 August 2026

26. **Omar and Osman are spelled with an O.** Not Umar, not Uthman. The internal
    ids stay `umar`/`uthman` so search still finds them.

27. **When the record is short, say so — do not pad it.** For Idris, Dhul-Kifl,
    Al-Yasa, Shith, Yusha, Shamwil and Danyal the entry states plainly what is
    NOT established instead of filling the space with Israiliyyat. He asked for
    a decision to be made rather than another question, and this was it.

28. **Guidance must EXPLAIN, not just quote.** Searching for the hijab returned
    the hadith of the curse, and that was wrong — he wanted the conditions:
    covers everything, not an adornment in itself, thick, loose, not perfumed,
    no imitation of men, not a garment of fame. Texts answer "is it commanded";
    only the scholars answer "what counts".

29. **Where scholars differ, say who said what AND which way the weight leaned.**
    His words: "say that this person said this, but the other said the opposite,
    and most of the scholars said the first was right."

30. **He notices numbers.** Counts on the home page must be corrected in English
    AND Arabic together whenever content is added.

31. **He asks for one thing at a time when it matters.** "I only want you to
    concentrate on one thing" — when he says that, do not spread effort.


---


<!-- ============================================================ -->
# PART 5 - from `04-known-issues.md`
<!-- ============================================================ -->

# Open work, and honest limitations

## Verified working (tested live at the end of the last session)

1. **Staff dashboard tabs** — 7 tabs, each showing only its own panels.
   Meetings shows both "Start a Meeting Right Now" and "Live Meetings & Class
   Recording". Analytics tab appears only for `Islam.younis.2026`. No console
   errors. Selected tab is remembered in `localStorage` (`iitw-staff-tab`).

2. **"Start Meeting Now"** — verified: generates a valid code
   (`IITW-XXXXXX`), adds it to the config, shows the code panel, and opens
   `meeting.html?code=…&host=1`. Without a token it correctly warns that the code
   still needs publishing before students can join.
   *Not yet tested with a real token* — i.e. the auto-publish path
   (`publishChanges(true)`) has not been exercised end-to-end. Worth confirming
   once with a real `ghp_` token.

## Needs a device with an Arabic voice to judge

3. **Arabic voice quality** — now prefers Google/network voices, rate 0.7, and
   **keeps the tashkeel** (removing it was the original mistake). Cannot be
   judged on a machine with no Arabic voice installed.

## Requested but not built

4. **Save the reader's place in the Quran.** The owner wants to return to exactly
   where they stopped reading.
   *Recommended approach:* store `{surah, ayah}` in `localStorage` when a surah
   modal is scrolled/closed, and show a "Continue reading" card at the top of
   `quran.html`. This works with no login and no server — build this first.

5. **Google / Gmail sign-in.** The owner wants users to log in with Gmail so
   their place is saved, and wants 2–3 more staff Gmail addresses allowed.
   *Honest blocker:* Google Sign-In needs an **OAuth Client ID** created in the
   owner's own Google Cloud Console — it cannot be created for them. Ask the
   owner to produce one (Google Cloud Console → APIs & Services → Credentials →
   OAuth client ID → Web application → authorised origin
   `https://islamistheway.github.io`), then wire up Google Identity Services and
   keep a staff email allowlist. Until then, the localStorage version above
   delivers most of the value.

6. **Courses page sectioning.** The owner asked for the "course part" to be
   divided into sections. This was interpreted as the **staff dashboard** (done).
   Confirm whether they also want the public `courses.html` reorganised.

## Honest limitations — explain rather than attempt

7. **Browser speech cannot recite Arabic properly.** It is a reading voice, not
   a reciter, and quality depends entirely on voices installed on the device.
   Do not promise Quranic-quality Arabic speech. The Quran page uses real
   reciters for this reason.

8. **Staff login is not secure.** Credentials live in the page source. It keeps
   casual visitors out; it is not real protection. Same for video access codes
   and meeting codes. Real security requires a backend — the owner has been told.

9. **Video uploads are capped at ~45 MB** (GitHub API limit for direct file
   writes). Larger videos must go to YouTube as unlisted.

10. **Source photos are 1008–1600px.** On a 4K monitor the largest backgrounds
    are slightly soft. Only higher-resolution originals would fix this.

11. **Jitsi is a free public service.** Occasional quirks are expected; hosting
    first (via Start & Host) avoids most of them.

12. **Analytics depends on a free counter service** (abacus.jasoncameron.dev).
    If it goes down, the numbers pause — the site is unaffected.

13. **Al-Luhaidan** is not available on the free per-ayah recitation archive.
    16 reciters are, including Yasser Al-Dossary. Verified by request.

## Bugs already fixed — do not reintroduce

- Speaker buttons broken by embedding text in `onclick` (quotes ended the
  attribute). Use the delegated `.speak-btn` + `data-lang` pattern.
- `loadCollection` wiping search results on the hadith page. Data loading and
  rendering are now separate (`ensureCollection` vs `loadCollection`).
- Scroll-reveal hiding text permanently when JS failed. Content is visible by
  default; only hidden once `html.js-reveal` is added.
- Missing commas between objects in `data.js` — silently broke every page.
  Check with:
  `awk '/^  \}$/{l=NR} /^  \{/{if(NR==l+1) print "MISSING COMMA line "l}' js/data.js`
- `bump-version.sh` regex `[a-z]+` skipped `i18n.js` (digits in the name).
  It is now `[a-z0-9]+`.
- Nav insertion via sed also matching footer `<li>` items and breaking markup.
  Always check `<li>`/`<ul>` balance after bulk edits.
</content>


---

## Open work as of 3 August 2026

1. **Companion full lives — 12 of 66.** Written: Abu Bakr, Umar, Ali,
   Khadijah, Aishah, Bilal, Hamza, Khalid, Abu Hurairah, Salman, Mus'ab,
   Sa'd ibn Mu'adh. The other 54 still have only a summary. Structure is in
   `js/lives.js`; the page renders any id that exists there.
2. **Prophet full lives — 4 of 29.** Written: Nuh, Ibrahim, Musa, Isa.
3. **Arabic pausal (waqf) rules for speech** — final short vowels should drop
   at a stop, ta marbuta become ha. Designed, not built.
4. **Show which Arabic voice is in use** — the owner has never confirmed what
   his machine has, which is why the voice complaint is still unresolved. If
   his dropdown says "Egyptian dialect", that is the whole cause and no code
   fixes it.
5. Quran "save my place"; Gmail sign-in (needs his own OAuth Client ID).

## Traps found the hard way — do not reintroduce

- **Muslim's numbering in the jsdelivr hadith API is sequential (1–7563) and
  does NOT match the standard numbering.** API #2194 is a funeral hadith, not
  the ruqyah. Bukhari's numbering in that API **does** match. Cite Muslim by
  book name unless the number is verified.
- **`sessionStorage` for the staff login** dies with the tab. It is
  localStorage now, with a 12-hour expiry.
- **Add and Publish were two steps** and the add could fail in a small grey
  line — so Publish then saved an empty list and reported success. One button
  does both now, and publishing is blocked while a video sits unadded.
- **Surah detection by substring** matched "Sad recitation" to Surah Sad.
  Whole words only; short and personal names require the word "Surah" first.
- **Query expansion creating matches** — "money" expanded to "job" and hit the
  cheating-at-work hadith. Expansion may only refine an existing match.
- **Regex look-behind** breaks older Safari at parse time and would kill the
  whole file. Avoided in guidance.html and stories.html.
- **A stale local `data/site-config.json`** will delete the owner's published
  recitations on commit.


---

## Open work as of 4 August 2026

**Done since the last handoff** — full lives (all 94), the angels, the Great
Intercession, the adhkar, the scholars' rulings and books, reader sign-in with
save-your-place, feedback on every page, the mic toggle, the courses rework.

**Still open**
1. **Hadith page in Arabic** — the 43 curated hadith have English `title` and
   `topic` with no Arabic twin, so ~100 English strings remain in Arabic mode.
2. **Courses page in Arabic** — ~108 UI strings with no `AR` entries.
3. **Companion `refs` lines** — ~27 English descriptions.
4. **Gmail sign-in** — still blocked on an OAuth Client ID from his own Google
   Cloud Console.
5. **Cross-device saved place** — needs a real backend.
6. **Arabic speech quality** — device-dependent, not fixable in code.
7. **Google Search Console** — still not set up.

## Traps added in these sessions — do not reintroduce

- **Never run generated code through Python's `unicode_escape`.** It reads UTF-8
  as Latin-1 and destroys Arabic (`الدورات` → `Ø§ÙØ¯ÙØ±Ø§Øª`), and it turns
  `\n` inside JS string literals into REAL newlines, which split the literals
  and broke the entire staff dashboard. Both of these actually happened and both
  reached or nearly reached the live site.
- **After a bulk edit, grep every HTML/JS/CSS file for mojibake** (`Ø` `Ù` `â€`).
  Element counts and console checks pass while the Arabic is ruined.
- **Duplicate keys in the `AR` dictionary silently overwrite.** Adding `"Quran"`
  as a grading overwrote the navigation label.
- **`.en-only` / `.ar-only` need `!important`** or layout rules out-specify them.
- **Re-measure the nav breakpoint on every link change.** Wrong three times.
- **In RTL, `element.right > clientWidth` is NOT an overflow test** — the
  scrollbar moves left and shifts the origin. Use
  `documentElement.scrollWidth > clientWidth`.
- **One wrong hadith number was found and fixed**: entering the mosque cited
  al-Bukhari 1163, which is the two rak'ahs of Fajr; it is **1167**. All 78
  Bukhari-numbered citations were then checked mechanically against the source
  text — the rest were correct.


---


<!-- ============================================================ -->
# PART 6 - from `05-credentials.md`
<!-- ============================================================ -->

# Access, publishing and credentials

## Staff logins (in `login.html`, `STAFF_ACCOUNTS`)

| Username | Password | Notes |
|---|---|---|
| `Islam.younis.2026` | *(kept privately by the owner)* | **Main admin.** Only this account sees Analytics. |
| `Teacher.IITW.2026` | *(kept privately by the owner)* | Teacher account, no analytics. |

The owner wants the first account kept as the main one. More accounts can be
added to the same array.

**Security note:** this is a front-end check. The passwords are readable in the
page source by anyone who opens developer tools. This is disclosed on the login
page. It keeps casual visitors out but is not real protection.

## GitHub

- Organisation: **IslamIsTheWay**
- Repo: **IslamIsTheWay/IslamIsTheWay.github.io**
- Owner's personal account: **Ammar-052** (admin of the org)
- Publishing = `git push origin main`. GitHub Pages serves `main` directly.

### Tokens — important

The staff dashboard's "Publish Changes" needs a GitHub token pasted into the bar
at the bottom each time. It is never stored.

**Only classic tokens work.** Fine-grained tokens (`github_pat_…`) were tried
twice and both were rejected with 403 for the organisation repo. Use:

- github.com/settings/tokens/new → **Tokens (classic)** → scope **`repo`**
- The token starts with **`ghp_`**

Several tokens were pasted into the chat during development and **should all be
revoked**. The owner should generate a fresh classic token and keep it private.

## SEO / indexing

- **Bing** — verified and indexed. `BingSiteAuth.xml` must stay at the site root.
  Verification code: `A0F73C20D285C96BE80BF6533C2B936C`.
- **Google Search Console** — **not set up yet.** To do it: add the property
  `https://islamistheway.github.io/`, choose the HTML-tag method, and add the
  `google-site-verification` meta tag to `index.html`.
- `sitemap.xml` — add every new page here.

## Contact

- Site email shown publicly: `contact@islamistheway.com`
- Owner's real email (receives feedback form + trial requests):
  `ammarwalidyounis@gmail.com`

## Third-party accounts

None required. Every external service in use is free and unauthenticated
(Quran API, everyayah audio, hadith API, Jitsi, MyMemory, abacus counters).

The only thing needing the owner's credentials is **Google Sign-In**, which
requires an OAuth Client ID from their own Google Cloud Console — see
`04-known-issues.md`.
</content>


---


<!-- ============================================================ -->
# PART 7 - from `06-content-guide.md`
<!-- ============================================================ -->

# How to add content correctly

Always add the Arabic. Always add the reference. Then run the checks at the
bottom of this file.

---

## Add a Sunnah practice (`js/sunnah.js`)

Append inside the `SUNNAH` array:

```js
{
  cat: "sleep",                                  // must be an existing SUNNAH_CATEGORIES id
  title: "English title",
  titleAr: "العنوان بالعربية",
  detail: "English explanation, 1–3 sentences.",
  detailAr: "الشرح بالعربية، جملة إلى ثلاث.",
  arabic: "نص الحديث بالتشكيل",                   // optional, keep the harakat
  ref: "Sahih al-Bukhari, Book of Wudu, Hadith 247",
  strength: "Sahih — Narrated by al-Bukhari",
  keys: ["sleep","bed","before sleep","نوم","فراش","قبل النوم"]
}
```

Existing category ids: `prayer purity sleep food mosque dhikr manners dress home
travel fasting friday quran health hardship character animals death`

To add a new category, add it to `SUNNAH_CATEGORIES` with `{ id, en, ar }`.

**Keys matter.** They are how a natural question finds the entry. Include the
everyday words a person would actually type, in both languages.

---

## Add a hadith (`js/data.js` → `HADITHS`)

```js
{
  arabic: "نص الحديث بالتشكيل",
  text: "English translation",
  narrator: "Abu Hurairah",
  ref: "Sahih Muslim, Book of Faith, Hadith 102",
  topic: "Honesty in Trade",
  title: "Short descriptive title of the situation",
  strength: "Sahih — Narrated by Muslim",
  keys: ["cheat","business","غش","تجارة"]
}
```

The `title` is what makes situational search work — describe the *situation*, not
just the theme.

---

## Add a prophet or companion (`js/data.js`)

```js
{
  id: "kebab-case-id",
  name: "English name",
  arabic: "الاسم بالعربية",
  title: "Short epithet",
  category: "companion",              // or "prophet"
  summary: "English summary.",
  summaryAr: "الملخص بالعربية.",
  refs: ["Sahih al-Bukhari — …", "Sira accounts of …"]
}
```

Counts to keep accurate: **29 prophets**, **65 companions** (all 11 Mothers of
the Believers included).

---

## Add a Quran guidance theme (`js/data.js`)

Into `PARADISE_THEMES` (good paths) or `WARNING_THEMES` (things warned against):

```js
{
  title: "English theme",
  titleAr: "المعنى بالعربية",
  description: "English description.",
  descriptionAr: "الوصف بالعربية.",
  keys: ["keyword","كلمة"],
  refs: ["Surah An-Nur (24:30-31)"]
}
```

---

## Add a new page

1. Copy an existing page (e.g. `sunnah.html`) for the header/footer structure
2. Add the nav link to **all** pages, and the footer Explore list
3. Add it to `sitemap.xml`
4. Add a `.page-hero.ph-<name>` rule in `css/style.css` with a **large** photo
5. Add UI strings to the `AR` dictionary in `js/i18n.js`
6. Load scripts in the right order, `i18n.js` last

---

## Checks to run before every commit

```bash
# 1. missing commas between objects (silently breaks the whole page)
awk '/^  \}$/{l=NR} /^  \{/{if(NR==l+1) print "MISSING COMMA line "l}' js/data.js
awk '/^  \}$/{l=NR} /^  \{/{if(NR==l+1) print "MISSING COMMA line "l}' js/sunnah.js

# 2. brackets balanced
grep -c '{' js/data.js; grep -c '}' js/data.js
grep -c '\[' js/data.js; grep -c '\]' js/data.js

# 3. every Sunnah entry complete
grep -c '^    cat: "' js/sunnah.js      # should equal each of the next four
grep -c 'titleAr:' js/sunnah.js
grep -c 'detailAr:' js/sunnah.js
grep -c '^    ref:' js/sunnah.js
grep -c '^    keys:' js/sunnah.js

# 4. images valid
./check-images.sh

# 5. list markup balance after any bulk sed edit
for f in *.html; do
  o=$(grep -o '<li>' "$f" | wc -l); c=$(grep -o '</li>' "$f" | wc -l)
  [ "$o" = "$c" ] || echo "MISMATCH $f"
done

# 6. THEN, always:
./bump-version.sh
git add -A && git commit -m "..." && git push origin main
```

## Verifying live

GitHub Pages takes 1–2 minutes. Wait for the change to actually appear:

```bash
until curl -s "https://islamistheway.github.io/js/sunnah.js" | grep -q "your new text"; do sleep 5; done; echo live
```

When testing in a browser, append a throwaway query string (`?t=123`) to bypass
the CDN cache — otherwise you will be looking at the old page and think the
change failed.
</content>


---

## Adding a story, a life, a worship step or a Judgement stage

The working method that produced all of this — use it, do not write from
memory:

```bash
# 1. Get the sources once (they are multi-MB)
for e in ara-bukhari ara-muslim eng-bukhari eng-muslim; do
  curl -s -o "$e.json"     "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/$e.json"
done

# 2. Search the ENGLISH for the story, then copy the ARABIC from the same
#    record. Never type the Arabic from memory.

# 3. For Quranic material, use js/quran-text.js - it IS the Madinah Mushaf's
#    text (KFGQPC Hafs, PART 28). Parse after "QURAN_TEXT = " and cut the
#    verse words by (surah, ayah, word range). If you need a separate copy,
#    this is the same text (strip the verse number at the end of each line):
curl -s -o qpc_hafs.json "https://api.quran.com/api/v4/quran/verses/qpc_hafs"
#    NEVER alquran.cloud "quran-uthmani" (Tanzil): a different encoding that
#    the Mushaf font draws wrongly. ./check-quran.sh catches it.
```

**Story** (`PROPHET_STORIES` in data.js) — `id, title, titleAr, theme, themeAr,
story, storyAr, arabic?, lesson, lessonAr, ref, strength, keys`.
Add `group`, `groupTitle`, `groupTitleAr` to link it into a series.
Blank lines in `story`/`storyAr` become real paragraphs.

**Full life** (`FULL_LIVES` in lives.js) — key must match the `id` in
COMPANIONS or PROPHETS. Fields: `before, islam, change, greatest, death` each
with an `Ar` twin, plus `sources: []`. Prophets also take `message`/`messageAr`.
**Every entry in `sources` must say its rank** — "Sahih al-Bukhari … — Sahih",
or "Ibn Sa'd, Tabaqat — historical sira, not hadith".

**Worship step** (`WORSHIP_STEPS` in data.js) — `stage` must be one of
`before | in | after | daily | mercy`.

**Judgement stage** (`JUDGEMENT_STAGES` in judgement.js) — `order` must be
sequential; renumber the whole array if you insert one. `note`/`noteAr` is
where you say what is not in the two Sahihs.

**Glossary word** (`AR_GLOSSARY` in data.js) — key written WITHOUT harakat.
Do not add words under 3 letters.

## Checks for the new files

```bash
awk '/^  \}$/{l=NR} /^  \{/{if(NR==l+1) print "MISSING COMMA "l}' js/data.js
awk '/^  \}$/{l=NR} /^  \{/{if(NR==l+1) print "MISSING COMMA "l}' js/sunnah.js

# every FULL_LIVES key must exist as a person, or the story is unreachable
# (check in the browser console on companions.html / prophets.html):
#   Object.keys(FULL_LIVES).filter(k => !COMPANIONS.some(c => c.id === k))

# judgement stage order must be 1..n with no gaps
grep -o 'order: [0-9]*' js/judgement.js
```


---

## Adding a full life, an angel, a dhikr or a ruling

**Full life** (`js/lives.js`) — key must equal the person's `id` in
COMPANIONS/PROPHETS. `before, islam, change, greatest, death` each with an `Ar`
twin, plus `sources: []`. Prophets also take `message`/`messageAr`. For a
companion, `greatest` should be **the one situation they are most known for** —
that is what the owner asked for. Every source must state its rank.

**Angel** (`js/angels.js`) — `id, group, order, name, nameAr, role, roleAr,
detail, detailAr, arabic, points: [{en, ar, ref}], ref, strength, keys`.
Each point carries its OWN reference, because a single angel's entry mixes
Quran, the two Sahihs and unestablished material.

**Dhikr** (`js/adhkar.js`) — `id, cat, title, titleAr, arabic, en, count,
countEn, countAr, virtue, virtueAr, ref, strength, keys`. `count` drives the tap
counter.

**Ruling** (`js/scholars.js`) — attribute BY NAME, state the disagreement and
which way the weight leaned, and cite fatwas by WORK (Majmu' Fatawa Ibn Baz,
Ash-Sharh al-Mumti', Fatawa Nur 'ala ad-Darb) — never an invented volume/page.
Every entry ends with `verify` pointing at binbaz.org.sa / binothaimeen.net.

### The working method for sourcing — use it, do not write from memory
```bash
for e in ara-bukhari ara-muslim eng-bukhari eng-muslim; do
  curl -s -o "$e.json" "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/$e.json"
done
# search the ENGLISH for the story, then copy the ARABIC from the same record
```

### Extra checks now worth running
```bash
# mojibake anywhere (Arabic destroyed by a bad encode/decode)
grep -l 'Ø§\|ÙÙ\|â€' *.html js/*.js css/*.css

# duplicate keys in the AR dictionary
grep -oE '^  "([^"]+)":' js/i18n.js | sort | uniq -d

# every FULL_LIVES key must be a real person
#   Object.keys(FULL_LIVES).filter(k => ![...COMPANIONS,...PROPHETS].some(p=>p.id===k))
```


---

<!-- ============================================================ -->
# PART 8 — the 5–6 August 2026 sessions
<!-- ============================================================ -->

## What was built

### The Golden Age of Islam — a new page

`golden.html`, `js/golden.js`, `js/golden-closing.js`. The largest addition
the site has had. Four movements, in this order on purpose:

1. **The summary** (`GOLDEN_OVERVIEW`) — what the period was in plain words,
   exactly WHEN, where, a 16-line list of what came out of it, and a 22-entry
   dated timeline in six eras. This comes FIRST because most people who open
   the page have never been told the period existed, and the names mean
   nothing until that is fixed.
2. **41 figures** (`GOLDEN_FIGURES`) — each with the **Latinised name Europe
   used**, because a student can study optics under "Alhazen" for years and
   never learn the man was a Muslim.
3. **What was taken** (`GOLDEN_TAKEN`) — 7 documented cases.
4. **The closing discussion** (`GOLDEN_CLOSING`) — 12 sections on why we fell
   and how a person comes back.

### The Judgement Day closing — `js/judgement-closing.js`

6 sections on standing alone: three follow you to the grave and two come back,
you arrive as you were created, what you will actually be asked, what to do if
you know you are on the wrong path, what to do if you are on the right one and
afraid of slipping, and what to do tonight.

### Guidance — three new files

- `js/revival.js` → `guidance.html#revival` — why the ummah fell and the way
  back, in 10 steps.
- `js/terms.js` — **48 technical terms** explained in plain English and Arabic
  (awrah, mahram, khimar, 'inah, waswas, khuff, hudud, ijma'…). Rendered as a
  "Words explained" box under every ruling, listing only the words that
  actually appear in that card.
- `js/figures.js` — 4 labelled figures as **HTML tables and comparison lists**,
  not drawings. See the trap about SVG below.

### Counts as of 6 August 2026

| Content | Count |
|---|---|
| Golden Age figures | **41** |
| Golden Age closing sections | **12** |
| Judgement Day closing sections | **6** |
| Stories of the Prophet ﷺ | **45**, in **10 sections** by what the story teaches |
| Scholars' rulings | **15** |
| Scholars with their books | **19** (the four imams, al-Bukhari, Muslim, at-Tabari, Ibn Abd al-Barr, ash-Shatibi, Ibn Rajab added) |
| Worship steps | **24** |
| Terms explained | **48** |
| Ruling figures | **4** |
| Nav links | **13** — the bar needs 1474px, hamburger below 1480px |

---

## Bugs found that were ALREADY LIVE

These had all reached the public site. They are listed because each one is a
class of mistake, not a one-off.

### 1. The nav ran off the screen between 1200px and ~1467px
The hamburger breakpoint was 1200px while twelve links plus the language button
already needed 1467px, so **Login sat off the right edge on a 1366px laptop and
could not be reached**. Re-measured properly (the old figure had forgotten the
language button that `i18n.js` injects): 13 links need **1474px**, breakpoint is
now **1480px**, `.nav-wrap` max-width raised to 1560px. Verified clean at 390 /
768 / 1024 / 1280 / 1366 / 1440 / 1500 / 1600 / 1920.

### 2. `bump-version.sh` never stamped hyphenated filenames
The regex was `js/[a-z0-9]+\.js`, so `js/scholars-books.js` had been serving a
cached copy since the day it was added. Now `[a-z0-9-]+`.

### 3. The person search was unusable
`search.html` matched with a bare `includes()` on every field:
- **"Ali" returned 17 people**, because a-l-i sits inside S**ali**h, Kh**ali**d,
  M**ali**k, S**ali**m and Ja'far ibn Abi T**ali**b.
- **"Yusuf" put Yaqub level with Yusuf**, because Yusuf is named in his father's
  summary, with nothing saying so.

Now: Latin on word boundaries, Arabic word-by-word after stripping harakat,
every hit scored with a reason, and a cross-reference card says *"Not a name
match — this appears in this person's story"*. Ali → 3, Khalid → 1.

`search.html` also never loaded `lives.js`, so a result showed three lines about
a person the site has a full biography for. All 94 full lives are now reachable
from the search page.

### 4. The hadith search could not handle the Arabic definite article
**"النية" returned nothing while "intention" found the hadith.** Two causes at
once: the wording carries harakat (بِالنِّيَّاتِ) so a substring test never
matched, and the query carried "ال" while the keyword is "نية" without it.
Arabic is now normalised on both sides and retried with prefixes peeled off.

### 5. Analytics silently ignored four pages
`js/main.js` had been counting golden, judgement, stories and sunnah all along —
it derives the counter key from the filename. They were simply absent from the
hand-written `TRACKED_PAGES` list in `staff.html`, so the panel never read them
back and they showed nothing.

**The list is no longer hand-written.** It is derived from the page's own nav,
so adding a nav link is now enough to get a page into analytics. Labels come
from the link text, which gives "Judgement Day" and "Golden Age" rather than
"Judgement"/"Golden".

### 6. Guidance led with an irrelevant ruling
Rulings render first by design — correctly, because "what counts as hijab" must
be answered by the scholars' conditions, not a hadith of warning. But "first"
was unconditional, so **"I lose my temper" was answered with the ruling on
backbiting**. Two guards now: a hadith that beats the best ruling by 35% takes
the lead, and a ruling set whose top two scores are within 20% of each other is
treated as a filler-word match and dropped.

### 7. Half-translated references on every page that cites a verse
Surah names rendered as **"سورة Aal-Imran"** — 83 such lines on companions.html
alone. `i18n.js` now builds surah translations from `SURAHS` in `data.js`, keyed
on a **normalised** name so the three spellings that drift from the data
("Aal-Imran", "Ash-Shura", "An-Nazi'at") all resolve. 39 more book titles added.
`golden.html` and `sunnah.html` now load `data.js`, which they needed for this.

Verified: **zero half-translated references across all 12 pages in both
languages.**

---

## New traps — do not reintroduce

- **Never put label text inside an SVG.** Text in an SVG is not a node
  `i18n.js` can walk, so it NEVER translates; and a horizontal scroll wrapper
  clips it in RTL, where scrolling starts from the right — "Hair, neck and ears"
  rendered as "irs / tly" on the live site. All figures are now HTML.
- **A drawing that has to be decoded teaches nothing.** The first hijab figure
  was an outline of a garment that read as a winter hat. A bad diagram is worse
  than no diagram. Prefer a labelled comparison in words.
- **Arabic substring matching is never safe.** ولي (wali) sits inside وليس,
  وهن (wahn) inside وهنّ, and عينة ('inah) matched بعينه. Match Arabic WORD BY
  WORD after stripping harakat and peeling the attached prefixes, and anchor a
  term to its definite form (الوهن، الجمع) when the bare form is a common word.
  Same trap the Stories glossary hit with كلّ / الكَلّ.
- **An SVG with a `min-width` widens its card instead of scrolling** — a grid
  item defaults to `min-width: auto`, so it grows to fit and pushes the page
  sideways on a phone. The scroll wrapper needs `min-width: 0`.
- **A guarded render fails INVISIBLY.** `renderScholars()` begins
  `if (typeof SCHOLARS === "undefined") return;`, so a syntax error in
  `scholars-books.js` produced an empty section and nothing in the console.
  After editing a data file, check the array actually loaded (`typeof SCHOLARS`,
  `FIQH_RULINGS.length`) — a balanced-brace count does not prove it parses.
- **`innerText` returns the text of `display:none` elements**, and a CSS
  transition does not advance while the browser pane is not compositing. Both
  produced false bug reports in these sessions. Use
  `getComputedStyle(el).display` or `el.getClientRects().length`, and read
  resting values with transitions disabled.
- **`getComputedStyle` on a CHILD of a `display:none` parent still reports the
  child's own display.** Checking a leaf node is not enough — use
  `getClientRects().length > 0` to know whether something is really rendered.

---

## Editorial decisions worth keeping

- **The "99% / 1%" framing was built as documented receipts, not a percentage.**
  A number nobody can source is the one thing an opponent can knock down, and if
  it falls the true claims beside it fall with it. Instead: Ibn ash-Shatir's
  model against Copernicus's printed diagram, Ibn an-Nafis three centuries
  before Servetus, the 87 works out of Toledo, the Latinised names, and the
  Arabic still inside "algebra" and 200 star names.
- **One card states plainly what is NOT true** — Ibn Firnas's flight is a
  17th-century report, ar-Razi's hanging meat is from his biographers, the Latin
  "Geber" works are forgeries, the Cordoba library figure varies. This is the
  site's hadith-grading rule applied to history, and it makes the rest
  unanswerable.
- **Thabit ibn Qurra is included WITH the note that he was a Sabian, not a
  Muslim.** He is there as evidence of what the civilisation was like to work
  in, not counted among Muslim scientists.
- **The closing discussions are compassionate on purpose.** Whoever reads them
  is far more likely to be a young Muslim who already feels behind than someone
  who needs telling off. Shame closes people; it does not reform them. Where the
  Golden Age closing is sharp, it is sharp with our own texts (al-Bukhari 7320,
  Quran 2:170, 7:179) and the criticism lands on **our** choices, never on other
  peoples as peoples.
- **Modesty is presented in the order it was revealed** — An-Nur 24:30 is to the
  MEN, before 24:31 to the women.
- **The mushaf text is never altered to make a point land.** Ya-Sin 30 is
  printed once, exactly. The reciter's repetition of the opening is shown in a
  separate, labelled block.
- **Diagrams and audio are never the ruling.** Audio is only ever a human
  reciter from everyayah — never speech synthesis, and never re-hosted from
  YouTube.

---

## Open work as of 6 August 2026

1. **Hijab illustration** — the owner asked for a photograph showing incorrect
   hijab. A pasted chat image cannot be written to the repo. If he drops a file
   into `img/`, wire it into the `fq-hijab-conditions` figure. **Do not
   reference a filename before the file exists** — `check-images.sh` fails the
   build on any missing image reference.
2. **Courses page in Arabic** — ~108 UI strings with no `AR` entries.
3. **Hadith page Arabic titles** — the 43 curated hadith still have English
   `title` and `topic` with no Arabic twin.
4. **Gmail sign-in** — still blocked on an OAuth Client ID from the owner's own
   Google Cloud Console.
5. **Cross-device saved place** — needs a real backend.
6. **Arabic speech quality** — device-dependent, not fixable in code.
7. **Google Search Console** — still not set up (Bing is verified).
8. **320px viewport** — `theme-card` on guidance still overflows very slightly
   at 320px. Pre-existing, cosmetic, and not introduced by these sessions.


---

<!-- ============================================================ -->
# PART 9 — the 6–11 August 2026 sessions
<!-- ============================================================ -->

## What was built

### Tadabbur — `js/tadabbur.js`, `js/concepts.js` → the Quran page

A **🧠 Tadabbur button beside Stop** in the surah reader. It opens, per verse:
why the verse sits where it does, why THIS word and not its near-synonym,
where else the Quran uses it, and the verse in another surah that finishes
the thought this one leaves open.

- **`SURAH_CONCEPTS` (62 surahs)** — the ONE thing each surah is driving at,
  why it is that, and the verse where the surah says it most plainly. Shown
  at the TOP of the panel, and on surahs with no verse detail as well, so the
  button always answers with something real.
- **49 verses across 14 surahs** — Al-Fatihah complete (7/7), Al-Baqarah
  1–5 + 31, 186, 216, 255, 286, plus Al-Asr, Al-Fil, Quraysh, Al-Ma'un,
  Al-Kawthar and Al-Ikhlas complete, and single verses at 9:5, 13:11, 17:32,
  30:9, 51:56, 70:19.
- **7 "What people get wrong here" boxes** — the correction box, styled
  louder than the rest because it is the reason the section exists.
- **10 "In plain words" boxes** — ordinary language, both languages.

**Sourced from Ar-Raghib al-Isfahani's Al-Mufradat**, pulled off Shamela and
read: hamd (p.238), rabb (p.318), sirat (p.465), samad (p.474), qawm (p.672),
rayb (p.350), waqa (p.863), ghayb (p.598), falah. Every citation carries its
page.

**A finding that constrains the project:** Ar-Raghib's *tafsir* survives only
for **surahs 1–5** (the manuscript ends at Al-Ma'idah). For 6–10 there is no
Raghib tafsir at all — only Al-Mufradat, which is a root dictionary covering
the whole Quran. The owner chose Mufradat as the throughline for all ten.

### The signs of the Hour — `js/signs.js` → Judgement Day and Guidance

The Judgement page began at "when you die" and had nothing on how the world
itself ends. Now, rendered ABOVE the fifteen stages because that is the order
it happens in:

- **"Nobody knows when" first**, before any sign — 7:187 and 31:34.
- **The ten major signs** — the Prophet's ﷺ own list from Hudhayfah ibn Usayd
  in Sahih Muslim. Nothing added to it.
- **`THE_END`, 6 stages** — the blast, the mountains and seas and sky, the
  earth left flat with "to whom belongs the sovereignty this Day", the forty
  and the coccyx, the raising, and the handover to the fifteen stages.
- **`JUDGEMENT_DETAIL`, 10 sections** — how long the Day is, what you are
  asked FIRST (two different firsts), the sun and the sweat, the Bridge and
  what reaches up from it, the speeds, who crosses first, coming back out by
  the mark of sujud, the last man into Paradise, the first meal, which sign
  is first.
- **`MEETING_ALLAH`** on Guidance — the seeing, the veil, "send me back".
- **12 "In plain words" boxes.**

### Golden Age — `js/golden-lives.js`, `js/golden-mirror.js`

- **`GOLDEN_LIVES` (7)** — full lives in the same shape as the prophets':
  al-Khwarizmi, Ibn al-Haytham, al-Zahrawi, Ibn al-Nafis, al-Biruni, Fatima
  al-Fihri, Ibn Khaldun. Born, died, the life lived, what he found, what
  happened to the work.
- **`GOLDEN_WOMEN`** — comparison by legal instrument and date on BOTH sides:
  her property stayed hers against English coverture (Blackstone 1765,
  remedied only by the Married Women's Property Acts 1870/1882, and in the US
  from Mississippi 1839); fixed inheritance shares; Khansa bint Khidham's
  marriage annulled on her objection (al-Bukhari 5138); women in the chains
  of transmission; the vote (UK 1928, US 1920).
- **`GOLDEN_MIRROR` (15 sections in 6 named parts)** — what they say about
  us, what is actually happening there, why we still copy them, the honest
  answer about who is ahead, ourselves, and what to do.

### Course enrolment — `js/enrol.js` → the Courses page

Account with name, email and a **self-created password** (SHA-256 + random
salt, device-local), plus a request per course. The account is convenience;
the REQUEST is what reaches the staff, by opening the student's own mail app
or WhatsApp with the course, name, email, times and note already written in.

---

## Bugs found that were ALREADY LIVE

### 1. The GitHub Pages DEPLOY step was failing — nothing was reaching the site
The Jekyll **build succeeded every time**; the separate **"Deploy to GitHub
Pages" step failed**, so two commits of finished work never reached the live
site while the repo looked perfectly healthy. Diagnosed through the Actions
API — `runs/<id>/jobs` shows `build: success` and `deploy: failure`.

**If work is pushed and the site does not change, check the DEPLOY step, not
the content.** An empty commit re-queues it.

### 2. "Start a Meeting Right Now" never opened the room
`window.open(roomUrl)` sat at the END of `startInstantMeeting()`, after
`await publishChanges(true)`. A popup is only allowed while the browser still
considers the click in progress; the await ends that window and the popup is
**blocked**. It also explains why it passed testing: the no-token path has no
await and worked, and the token path — the only real one — was the one that
broke.

### 3. Every nav click by an Arabic-mode reader was silently discarded
The analytics key was built from the link TEXT with `/[^a-z]/g` stripped.
`i18n.js` translates the nav, so in Arabic the key came out as an empty
string and `if (label)` was false. **Proven in the browser: 13 of 13 nav
links produced an EMPTY key in Arabic mode.** Now keyed on the href, which
does not change with language, with the old text-derived keys preserved as
aliases so existing counts are not orphaned. `staff.html` derived them the
same wrong way and was fixed with it.

### 4. English was leaking into Arabic mode across every new section
Three separate causes stacked on one card:
- `.tad-verse-en` / `.tad-link-en` hold the ENGLISH translation and never
  carried `.en-only`, so the CSS that hides English never applied.
- **`i18n.js` only translates a reference when its parent matches a
  hand-written selector** — `.refs, .hadith-meta, .ayah-ref, .sunnah-card
  .refs`. Every newer section uses `.tad-ref`, which was never added, so 16
  references on the Judgement page alone stayed in English. It is now the
  named constant `IITW_REF_SELECTOR` with a comment.
- English PARAGRAPHS inside `ref` fields. A citation is not a paragraph, and
  prose in a citation is untranslatable by design. ~45 reference lines cut
  back to actual citations.

### 5. "Enroll Now" on the Courses page pointed at the STAFF login
A student pressing it landed on `login.html`, the staff password page.

### 6. The Ya-Sin 30 recitation was a murattal clip looped by the player
The section is about reciters *returning* to a phrase, but it carried an
11-second murattal reading with `repeatTimes: 2`. A player looping a file is
not a reciter returning to a phrase. Now Abdul Basit's mujawwad reading
(29.5s), which carries the returning inside the recitation.

### 7. `CLAUDE.md` still carried two rules that were already known-wrong
The nav breakpoint figure that had put Login off the right edge of a 1366px
laptop, and `js/figures.js` described as inline SVG after it had been
rewritten as HTML.

---

## New traps — do not reintroduce

- **A `\n` written into a JS string by a generator script becomes a REAL
  newline and splits the literal.** This happened TWICE this session and both
  times the file failed to parse and the section rendered as *nothing* with
  the page otherwise fine. Write generator scripts with **raw strings**
  (a Python raw string), and check `typeof MY_CONST` in the console rather than
  trusting that the page looks right. This is the same class as the
  documented `unicode_escape` disaster.
- **Order matters in `AR_PARTS`, and getting it wrong is silent.** The short
  patterns are substrings of the long ones: putting `al-Bukhari` before
  `Sahih al-Bukhari` makes the latter render as "Sahih البخاري". Bare
  collection names and narrator short forms belong at the END; the full name
  must always precede the short one (`Anas ibn Malik` before `Anas`).
- **Never put explanatory prose inside a `ref` / `source` field.** It cannot
  be translated, so it sits in English on an Arabic page. Put it in the body
  or in a code comment.
- **A transliteration is for a reader who cannot read the Arabic word**, so
  `.tad-translit` is `.en-only`. In Arabic the word itself is beside it.
- **Any new section that prints a source line must add its class to
  `IITW_REF_SELECTOR`** in `i18n.js`, or its references silently stay
  English.
- **`git checkout origin/main -- data/site-config.json` uses whatever
  `origin/main` you last fetched.** Fetch FIRST. A stale restore staged a
  revert of the owner's staff-dashboard publish, caught only because the push
  was rejected as non-fast-forward.

---

## Editorial decisions worth keeping

- **Ar-Raghib's `sirat` entry was misattributed and the page now says so.**
  It says only "the straight road" and cites 6:153; the wider "broad made
  road" description is from other lexicons. Correcting it in public is part
  of the method.
- **Contested artefacts were refused.** The owner asked for ancient
  batteries, a carving read as a lamp, and "engineers cannot explain the
  pyramids" as evidence for 30:9. They were left out, and the entry says why:
  hanging a verse on a contested object puts it at the mercy of the next
  archaeology paper. The verse states outright that earlier peoples surpassed
  the ones addressed and were destroyed anyway — that cannot be taken away.
- **The Council of Mâcon 585 claim is FALSE and is refuted on the page**
  rather than repeated. Gregory of Tours, who was present, records a question
  about whether the Latin *homo* applied to women — a question about a word —
  answered from Scripture and accepted. Same discipline as Ibn Firnas's
  flight and pseudo-Geber.
- **"We are ahead in output" was refused as false.** The research, patents
  and laboratories are overwhelmingly not ours today. The honest and stronger
  answer is that the gap is in CONDITIONS not capacity — Zewail, Sancar and
  Yaghi are the clean experiment: same minds, same early schooling, different
  institutions, different result. It cuts both ways, which is why it holds.
- **9:5 is corrected in BOTH directions** — hostile critics and extremists
  quote the identical fragment identically. Verse 6 settles it.
- **The mirror section criticises us at the same volume as it criticises
  them**, and is styled in the warning box to make that unmissable. A section
  that only cut outward would be the blind following it warns against.

---

## Open work as of 11 August 2026

1. **The ten surahs, verse by verse** — the owner chose full depth across
   surahs 1–10 with Al-Mufradat throughout, delivered over time. 49 verses
   done; Al-Baqarah alone is 286.
2. **More `SURAH_CONCEPTS`** — 62 of 114.
3. **More Golden Age lives** — 7 done; Ibn Sina, ar-Razi, Ibn Battuta, Ibn
   Rushd, al-Idrisi and Jabir ibn Hayyan are the obvious next.
4. **A "how we treated each other" section** — bimaristans, awqaf, ahl
   adh-dhimmah — was offered and not yet built.
5. `.modal-overlay { position: fixed; inset: 0 }` spans the scrollbar, giving
   an 11px horizontal overflow at 375px. **Pre-existing**, cosmetic.
6. Everything still open from Part 8: the hijab photo, the hadith page
   Arabic, the courses page Arabic, Gmail sign-in, cross-device saved place,
   Google Search Console.

---

<!-- ============================================================ -->
# PART 10 — the 12–13 August 2026 sessions
<!-- ============================================================ -->

## What was built

### The Golden Age mirror — three sections on the moral collapse

`GOLDEN_MIRROR` went from 15 sections to 18. The owner asked for the drop in
what a society permits itself to say, using films as his example.

His memory was right, and the honest version turned out stronger than a
number would have been — because the threshold he remembered is not a memory
at all, it is the rating board's own published rule.

- **`gm-language`** — the MPA/CARA written guideline that **one** use of that
  word pushes a film to PG-13 and a second requires an R; Thompson & Yokota at
  Harvard finding profanity rising *inside a fixed rating label* across 1,906
  films 1992–2003, which is where "ratings creep" got its name; Bushman et al.
  in *Pediatrics* finding gun violence in PG-13 tripled since 1985 and passing
  R; and Guinness logging 506 uses in one 2013 film — nominated for Best
  Picture, which is the part that matters.
  **It says out loud that no year-by-year average exists rather than inventing
  one.** Same discipline as the 99%/1% decision: a number nobody can source is
  the one an opponent knocks down, and the true claims beside it fall with it.
- **`gm-grownup`** — the belief that swearing makes a boy a man. Answered with
  al-Bukhari 6031 (he was never foul, and he was stoned at Ta'if and buried
  six children), 5973 on where the insult actually travels, 48 (it is *fusuq*,
  not banter), 6478, 6474 putting the tongue and the private parts together,
  at-Tirmidhi 1977 labelled outside the two Sahihs, and 49:11, 50:18, 17:23-24.
  Turns the knife on ourselves at the end, per this file's governing rule.
- **`gm-ledger`** — they lead on laboratories, we lead on manners, and the
  young man copies only what is free to copy.

### Tadabbur — from 14 surahs to all 114

`TADABBUR` went from **49 verses across 14 surahs** to **167 across all 114**.
Every surah now has at least one explained verse. `SURAH_CONCEPTS` went from
62 to **114 of 114**, so the 🧠 button always answers.

Verses were chosen for being the one people argue about or quote wrongly:
3:7, 4:34, 5:32, 8:60, 24:30, 28:77, 37:96, 42:11, 48:29, 56:79, 60:8, 94:5,
109:6, 111:1 among them.

**And the actual answer to "how did you not explain Ayat al-Kursi":** 2:255
*had* a full entry all along — the hadith of Ubayy ibn Ka'b and al-Qayyum from
Al-Mufradat. But it sat 255 verses into a surah of 286 and the coverage line
only *named* the covered verses as plain text, so the only way to reach it was
to scroll past everything. Concluding it did not exist was the correct
conclusion from what the page showed. **The numbers are now buttons** that
open the tadabbur blocks and jump to the verse.

### The Day of Judgement — the ten signs, and the order

- `SIGNS_INTRO.hadith` carried an *abbreviation* with the rest paraphrased in
  English only. It now carries the real wording from Sahih Muslim, including
  **وَآخِرُ ذَلِكَ نَارٌ** — the only ordering statement in the whole hadith.
- **`theTen`** — counted out as ten, because the hadith names six things, then
  **three** landslides, then the fire. A reader counting clauses gets eight.
- **`orderDetail`** — 7 blocks on which comes first and last, each graded
  separately: what a text nails down, what a chain inside one narration
  establishes, and what is a scholar's reconciliation.
- **`MINOR_SIGNS`** — 7 entries, each with a status badge (already happened /
  not yet / partly / scholars differ) and a dated `when` box.

### Will we rise again — `js/rise.js`, on BOTH long pages

The owner asked whether the hadith about the ummah coming back is real, and
about rising then falling again before the end. It is real. The arc is built
deliberately on what is **agreed upon** wherever such a text exists, because
nothing attracts fabrication like prophecy about the ummah's future:

1. Thawban — many, but froth; *wahn* defined by him ﷺ as love of this world
   and hatred of death. Abu Dawud 4297, outside the two Sahihs.
2. **al-Bukhari 3116 + Muslim, agreed upon** — this ummah stays prevailing
   until Allah's command comes *and they are still prevailing*.
3. **Sahih Muslim, Jabir** — a group holds until the Day of Resurrection; and
   when Isa descends the Muslims' leader asks him to lead the prayer and he
   **refuses**, "some of you are commanders over others" — **تَكْرِمَةَ اللَّهِ
   هَذِهِ الْأُمَّةَ**, an honouring by Allah of this ummah.
4. **al-Bukhari 3606, agreed upon** — good, then evil, then good *with smoke
   in it*, then callers at the gates of Hell "from our own skin".
5. The same hadith, same breath — what to DO: stick to the jama'ah; and if
   there is none, hold on alone, even biting the root of a tree.
6. Musnad Ahmad, the five phases. **Flagged hardest of all** — see the trap
   below. The section states plainly that the hope does not rest on it.
7. The peak under Isa, then the Hour only upon the worst of people.

Plus a **words-explained box**: ghutha', wahn, dakhan, ta'ifah, mulkan 'addan,
mulkan jabriyyah, and **a'war — blind in ONE eye**, which is why the Dajjal's
defect is itself the argument against him.

### Plain-words boxes and page navigation

- Judgement page: **12 → 56** plain boxes. `stageHtml`, `renderAlone` and
  `renderAngels` had no plain-box support at all and were wired first.
- `.page-toc` — a sticky bilingual jump bar on `judgement.html` (6 sections)
  and `golden.html` (10). Four Golden Age sections had no `id` and now do.

---

## Bugs found that were ALREADY LIVE

### 1. `**bold**` was never converted — Arabic readers saw raw asterisks
Only `golden.html` converted. Measured in Arabic mode: **judgement.html was
showing 128 literal markers**, `quran.html` was showing them from the 486
markers in `js/tadabbur.js`, and `guidance.html` from `MEETING_ALLAH`.

English was never affected because the English text uses CAPITALS for
emphasis — which is exactly why it survived so long unnoticed. Fixed in all
four remaining helpers. **Two heading fields also carried markers**, and
headings are inserted raw, so those can never convert — see the trap.

### 2. The home page said 28 Golden Age figures; there are 41
Fixed in `index.html` **and** in the `AR` dictionary — both the English key
and the Arabic value, because the dictionary is keyed on the exact English
string and changing one alone makes that card render in English on an Arabic
page.

### 3. The ordering presentation was misleading — caught by the owner
He objected that repentance is still accepted when Isa descends, so Isa cannot
come after the sun rises from the west. **He was right.** The doctrine on the
page was not wrong — Ibn Hajar's reconciliation already put the Dajjal, Isa
and Gog and Magog earlier — but the block headed "THE FIRST is named too"
stated the sun and Beast are first and the qualification only arrived two
blocks later. A reader who stopped there would reach exactly his conclusion.

Fixed by rewording the heading, refusing the wrong reading on the spot, and
adding a block that makes his argument as a **proof**: once the sun rises from
the west faith is no longer accepted (Sahih Muslim), but when Isa descends
people *do* believe (An-Nisa 4:159; al-Bukhari 2222). Two established texts
that only fit one way round — stronger than a harmonisation because it does
not depend on anyone's opinion.

### 4. Smaller ones
- `iitwTadabburFor` returned verse numbers in array order, so appending to a
  surah printed them out of sequence. Now sorted.
- 13 new tadabbur entries quoted part of a long verse without `arNote`.
- A comment in `judgement.html` claimed the signs section sits *above* the
  fifteen stages. It does not and never did.

---

## Traps added in these sessions — do not reintroduce

- **Every paragraph helper must convert `**bold**`, and heading fields must
  never contain markers**, because headings are inserted raw and can never
  convert. Found live twice. See the SKILL.md entry for the grep.
- **Musnad Ahmad is NOT in the jsdelivr hadith API.** It carries only
  abudawud, bukhari, ibnmajah, malik, muslim, nasai, tirmidhi, nawawi, qudsi,
  dehlawi. `ara-ahmad.json` returns an 84-byte error that looks like a file.
  Anything from Ahmad must be cited by collection and grader, never by a
  number, with the entry saying the wording was not machine-verified.
- **Normalise Arabic to NFC before comparing.** The JSON editions and the repo
  files use different normalisation forms; without this a verification pass
  "fails" 14 of 18 correct quotations.
- **Python printing Arabic to the Windows console crashes on cp1252 — and if
  the crash lands between a replace and the write, the file is silently left
  unmodified.** This actually produced a half-applied edit across
  `index.html` and `js/i18n.js`. Write first, print nothing but ASCII.
- **`grep -o '<li[ >]'` misses `<li${...}` in template literals** and reports a
  false imbalance. Check list balance in the parsed DOM.

---

## Verified working at the end of these sessions

- All 13 pages return 200, every referenced script resolves, no mojibake,
  section tags balanced.
- **Search**: "Ali" returns **3** (not 17), "Khalid" 1, Arabic عمر finds Omar,
  cross-references labelled, empty query handled.
- **Guidance**: returns results in English and Arabic with the not-a-fatwa
  notice present.
- **Citation audit of the Judgement page's four data files**: all 17
  al-Bukhari numbers exist *and match the claim made on them*; every Quran
  reference in range. The 30 apparent name mismatches were transliteration
  variants (Qaf/Qaaf, Ya-Sin/Yaseen), not errors.
- Zero literal `**` markers in Arabic mode on judgement, quran, golden and
  guidance; 120 / 305 / — / — proper `<strong>` tags respectively.

## Open work as of 13 August 2026

1. **THE HOME PAGE DOES NOT MENTION TADABBUR AT ALL** — 167 explained verses
   across all 114 surahs, the site's biggest feature, and `index.html` never
   names it. Largest known gap; raised with the owner rather than fixed.
2. **"Improve the interface"** — an open request, deliberately not guessed at
   beyond the `.page-toc` bars. He was asked to say what feels wrong.
3. **The citation audit covered the Judgement page's files only.** The other
   pages have not had that sweep.
4. **Tadabbur depth, not coverage.** Coverage is finished. Al-Baqarah is 286
   verses and has 14. The standing instruction is "more and more and more".
5. Everything still open from Part 8: the hijab photo, the hadith page Arabic,
   the courses page Arabic, Gmail sign-in, cross-device saved place, Google
   Search Console.

---

<!-- ============================================================ -->
# PART 11 — the 13 August 2026 session
<!-- ============================================================ -->

The ask arrived in his usual form: find mistakes anywhere, add content, more
explanation in the Quran section, improve the home page, make sure the search
works, and "enhance the user interface by any kind of way".

## What was built

### Tadabbur finally appears on the home page
Open work item 1 of Part 10 — "THE HOME PAGE DOES NOT MENTION TADABBUR AT ALL"
— is closed. `index.html` now carries a `.tadabbur-feature` section with a
**worked example rather than a description of one**: Al-Fatihah 1:5, why
*iyyaka* is placed before the verb, and what fronting a word does to the
meaning in Arabic. The Quran quick-access card names the feature too.

### The numbers are counted now, not typed
A `.stats-strip` under the hero renders six figures **computed from data.js at
load**. It exists because hand-typed counts on that page have gone stale three
times, and he reads the numbers. Found stale this session and fixed in English
AND in the `AR` dictionary together:

- "**Sixteen** steps of worship" — there are **24** (`WORSHIP_STEPS`)
- "**52** passages of the Quran", on two separate cards — there are **54**
  distinct (55 points carry one; 54 are unique)

Four figures cannot be counted on the home page, because their data files are
too heavy to load there. **`./check-counts.sh`** is the guard for those four:
it counts the real thing in `js/tadabbur.js`, `js/lives.js`, `js/sunnah.js`
and `js/golden.js` and fails if `index.html` disagrees. It is keyed on the
LABEL, never on the digits — keying it on the number would make it stop
finding the line at exactly the moment the number went wrong. It is in the
pre-commit list in `CLAUDE.md`, and its negative test was run.

### Search now tolerates the spelling the reader actually types
**Fifteen of fifty-one** spellings a reader is likely to type returned nothing:
Aishah, Ayesha, Hamzah, Othman, Talhah, Muaz, Zubair, AbuBakr, Yousef,
Ibraheem, Dawood, Ismael, Zachariah — and **both `Sulayman` and `Suleiman`**,
because the data spells him `Sulaiman`, which left that prophet reachable only
by typing `Solomon`.

`iitwTranslitWords()` in `main.js` reduces query and name to one skeleton:
`th to s`, `dh to z`, `ch to k`, `ay/ey/ei to ai`, `oo/ou to u`, `ee to i`,
doubled letters collapsed, a trailing `h` dropped. `kh` is deliberately left
alone — folding it into `k` would start merging names that genuinely differ.
A short alias map covers what the rules cannot reach (`yousef`, `mohammed`,
`enoch`, `jethro`).

All 51 now resolve, **all 94 people find themselves**, and the counts the
previous session recorded as correct still hold: Ali 3, Khalid 1, junk 0,
empty 0. The only query returning more than 8 is "Abu" at 19, which is
correct — 19 people share it. The same skeleton is applied to the surah
search, so `Yaseen`, `Noor` and `Ikhlaas` now find 36, 24 and 112.

### 7 more Al-Baqarah verses
14 to **21** (site total 167 to **174**): 2:30 (the angels' objection, and
what *khalifah* does and does not mean), 2:62 (the condition in the middle
that both misreadings drop), 2:115, 2:143 (*wasat* is `'adl`, not "moderate"
in the modern sense), 2:153, 2:156, 2:190 (the limit sits in the same sentence
as the command). Where a hadith number could not be verified against the
source text it is cited by collection and book instead — the Umm Salamah
hadith on 2:156 is given as "Sahih Muslim, Book of Funerals" for exactly the
reason Part 9 documents about Muslim's numbering.

### Reading aids on the long pages
`iitwInjectReadingAids()` in `main.js` — a progress bar and a back-to-top
button, injected on any page taller than 2.5 viewports, one copy for all
thirteen pages. RTL-safe: the bar fills from the right in Arabic via
`transform-origin`, and the button is placed with `inset-inline-end`.

## Bugs found that were ALREADY LIVE

### 1. Arabic readers were seeing English citations across three sections
`IITW_REF_SELECTOR` had gone stale a **second** time, and wider than the
first. `.life-sources`, `.rv-ev-ref` and `.gold-ref` were all missing from it.
Measured in Arabic mode: **190 of 240** source lines on the companions page
were still English.

The fix is not simply "add the class". The full lives' sources read
`"<what it supports>: <citation>"`, and handing a line containing English
prose to AR_PARTS mangles the prose — "his trade **and** lineage" came out as
"his trade **و** lineage". So `prophets.html` and `companions.html` now split
each line and wrap **only the citation half** in `.tad-ref`, and
`.life-sources` is deliberately NOT in the selector.

The grading vocabulary itself was also missing, which is the worst part of it,
because how strong a source is is what this site promises to state every time:
**Sahih x116, agreed upon x41, historical accounts x36, Quran x10**. Citation
English on that page went from ~370 runs to **53**, and all 53 are prose
sitting inside a `ref` field — which this handoff already says not to do.

### 2. Three more AR_PARTS ordering bugs, silent as always
`Book of Food`, `Book of Remembrance` and `Book of Dress` each sat **above**
their own longer forms, so the prefix matched first and left the tail in
English: "كتاب الأطعمة و Drink", "كتاب الذكر والدعاء Supplication",
"كتاب اللباس (Al-Libas)".

### 3. Sixteen narrator names never matched, because of rule 26
The data spells them **Omar** and **Osman** by his own instruction, while
AR_PARTS was keyed on `Umar` and `Uthman`. So the hadith page rendered
"رواه Omar ibn al-Khattab" in Arabic mode. English in that page's citations
went from 24 runs to **2**.

### 4. "Get Started" sent people to the wrong page
Under "Community Reflections", which invites the reader to share stories,
questions and reflections, the button pointed at **`search.html` — the person
search**. It now points at the feedback form `main.js` injects on every page.

## Traps added this session — do not reintroduce

- **A backtick inside an HTML comment that sits inside a template literal ends
  the string.** A comment naming the `.tad-ref` class in backticks, inside the
  `card.innerHTML` template, took `prophets.html` down completely —
  "ref is not defined", 0 of 29 cards rendered. It was caught only by the
  post-change sweep, which is the argument for always doing the sweep.
- **`requestAnimationFrame` never fires while the browser pane is not
  compositing**, so anything rAF-throttled looks dead in testing and is fine
  in a real browser. Same family as the documented CSS-transition trap. Keep
  the update logic in a named function (`iitwUpdateReadingAids`) so it can be
  called directly, rather than contorting the code to be testable.
- **`textContent` includes `display:none` nodes**, so it reports both the
  `.en-only` and the `.ar-only` twin. Use `getComputedStyle(el).display` —
  this produced a false "both numerals are rendering" report on the stats
  strip. Same family as the documented `innerText` trap.
- **The Bash tool is not PowerShell.** `git commit -m @'...'@` put a literal
  `@` in the commit subject. Use a heredoc.

## Verified on the live site at the end of this session

- All 16 pages return 200; no missing script, page or image reference.
- No mojibake, no duplicate `AR` keys, no missing commas, no literal `**`.
- Arabic mode, live: **0** English citations on prophets (148 citations),
  companions (240), golden (9) and guidance (16); 0 mangled labels.
- Search, live: 51/51 spellings resolve, 94/94 people find themselves, Arabic
  queries unaffected, empty and junk queries return nothing.
- Sunnah, hadith, guidance and surah search all still return correctly in
  both languages.
- Home page, live: no horizontal overflow at 375px or 1280px; the stats strip
  falls 6 to 3 to 2 columns; Arabic-Indic numerals in Arabic mode.

---

## Second round, same day — the Tadabbur label and 51 more verses

He asked for at least one explained verse in every surah, more wherever
possible, the surah name and verse number shown in the box, and more work on
the home page interface.

### The box never said which verse it was explaining
It opened straight into "Why this verse, and why these words". A reader deep
inside a long surah had no anchor for what they were looking at, and nothing
to quote or search for afterwards.

`iitwTadabburFor()` now returns `num` alongside `data`, and
`iitwTadabburAyahHtml()` renders a `.tad-which` pill: **"Surah Al-Baqarah ·
verse 156 (2:156)"**, with Arabic-Indic numerals in Arabic mode. The surah
NAME is read from `SURAHS` rather than stored in `js/tadabbur.js`, so it can
never drift from the Quran page.

### 174 to 225 verses, across 51 more surahs
Every surah still has at least one. **Surahs with only ONE explained verse
fell from 97 to 46.**

Batch one (28): 13:28, 14:34, 16:97, 17:23, 20:14, 23:1, 25:74, 29:45, 30:21,
31:18, 39:10, 41:33, 50:18, 51:22, 57:4, 59:18, 64:16, 66:8, 72:18, 87:14,
91:8, 93:11, 94:7, 96:6, 99:8, 104:3, 113:5, 114:4.

Batch two (23): 5:8, 7:199, 9:40, 10:62, 11:114, 15:9, 19:4, 21:87, 22:46,
26:89, 27:62, 32:16, 34:13, 35:15, 38:29, 43:67, 45:23, 47:7, 54:17, 68:4,
74:38, 83:14, 90:10.

Chosen on the same principle as the rest of the file — the verses people
actually recite, and the ones they quote wrongly. Some worth knowing:

- **29:45** answers the standard objection to it. The verse does not say the
  prayer PREVENTS sin, it says it FORBIDS — a standing prohibition the
  worshipper carries out with him, and a man may disobey a prohibition
  without it stopping being one.
- **45:23** turns on word order. It is not "he took his desire as his god";
  it is "he took HIS GOD to be his desire" — a man who keeps his God and
  quietly swaps what that God wants for what he wants.
- **90:10** — both roads are called *najd*, high ground. Neither is downhill.
- **38:29** is the verse this whole section stands on, and it is now in it.
- **15:9** has five separate emphasisers in eight words.

Sourced from Al-Mufradat **by root entry, with no page numbers invented** —
the entries that carry a Shamela page are the earlier ones that were read
directly. Where a hadith number could not be verified, the collection and
book are cited instead.

### Interface
- Nine Quick Access cards are `<a>` elements and nothing said so. They now
  carry an arrow that **mirrors itself in RTL**. It is a GLYPH, never a word:
  text in CSS `content` is not a DOM node, so `i18n.js` cannot reach it and it
  would sit in English on an Arabic page — the same reason no SVG on this site
  contains text.
- **focus-visible rings** on the cards, stat tiles, gallery and footer links.
  Tabbing through the home page previously went silent for long stretches.
- Gallery photographs lift and lighten on hover. All of it is inside
  `prefers-reduced-motion` guards.

### Verified
All 225 entries were rendered end-to-end through `iitwTadabburAyahHtml` and
checked for literal `\n`, literal `**`, a missing label and an empty return:
**zero problems across all 225**. No surah has zero verses. No mojibake, no
duplicate AR keys, counts guard passing, no horizontal overflow at 375px.

---

## Third round, same day — more Sunnah, more stories, verified first

He asked for more stories and more Sunnah, and said to make sure they were
authenticated **first**.

### The verification came before the writing
`ara-bukhari.json` and `eng-bukhari.json` were loaded from the jsdelivr
edition and **searched first**, and each entry was then written around a
hadith whose text had already been read at that number. That is the opposite
of the usual order and it is the order he asked for.

Bukhari's numbering in that edition matches the standard numbering; Muslim's
is sequential and does not — so nothing added in this round is cited to
Muslim by a number.

Verified: **39, 71, 444, 1239, 1315, 1442, 2390, 3001, 3289, 5033, 5376,
5649, 5854.**

Afterwards every one was re-checked mechanically: strip harakat, normalise to
NFC, and match the quoted matn against the source text. **A first pass
reported four mismatches and all four were false** — the comparison was
starting at the salutation, where the entry writes ﷺ and the source spells
out صلى الله عليه وسلم. Matching on an interior chunk cleared all four. Worth
remembering: **compare from the middle of the matn, never from its start.**

### Sunnah 166 → 177, stories 45 → 49
The thin Sunnah categories were filled first — travel, death, dress, the
Quran, the mosque, illness. Every entry carries `titleAr`, `detailAr`, `ref`,
`strength` and `keys`; no grading uses the bare word "Hasan"; every new
grading names the authenticating scholar.

The four new stories: the man who demanded his debt rudely and was given a
better camel than he asked for (2390 — *"the one who has a right has
something to say"*, said while the man was being rude to him); the religion is
ease and whoever strains against it is beaten by it (39); whoever Allah wants
good for is given **understanding**, not merely knowledge (71); and the two
angels who come down every ordinary morning, one asking replacement for the
giver and ruin for the withholder (1442). The `knowledge` section had one
story and now has two.

### A mistake made and then fixed
I checked how many entries each **category** held before writing, and never
checked **which hadith were already cited**. Five of the sixteen practices I
first added repeated a hadith the site already taught, under another title in
another category: **879, 1923, 1957, 3088, 5376**. All five were removed.

`check-counts.sh` now lists any Bukhari number cited by more than one Sunnah
entry. It **warns rather than fails**, because two entries may legitimately
draw different practices out of one long hadith — 1162 and 5641 are
long-standing pairs of exactly that kind. Its first version had a bug worth
knowing: `Sahih al-Bukhari[^"]*Hadith [0-9]+` ran on across
`"…Hadith 12; Sahih Muslim, Hadith 39"` and reported Muslim's number as
Bukhari's. The character class must exclude `;` and `S`.

### Canonical URLs and social tags on every public page
Only `index.html` had the full set. **Eight of the twelve public pages had no
canonical URL at all** — which matters more here than on most sites, because
this one appends a version stamp to its assets on every deploy and uses
throwaway query strings when testing, so `?v=` and `?t=` variants genuinely
exist in the wild for a crawler to treat as separate pages.

Ten pages gained a canonical link and ten gained Open Graph and Twitter tags,
all read from each page's own `<title>` and meta description so nothing is
invented and nothing can drift.

### The Stories page was telling search engines it did not exist

Found while verifying the Open Graph work **on the live site** — reading the
canonical back from the deployed page returned the wrong URL.

`stories.html` carried `sunnah.html`'s canonical, copy-pasted from that page's
head. A canonical naming a DIFFERENT page is a declaration that this one is a
duplicate of it, so the Stories page — 49 stories, each located in the two
Sahihs before being written — had been asking every search engine to drop it
and show the Sunnah page instead.

`check-counts.sh` now verifies that every canonical names its own file.
`angels.html` is exempt: it is a redirect to `judgement.html#angels` and points
there on purpose.

This is the second bug this session that only appeared when the deployed page
was read back rather than the local file. The other was the version stamp
served from cache.

### Found, not fixed
**Twenty pre-existing Sunnah entries carry a grading that names no scholar** —
"Sahih — established in the collections", "Strong — graded Strong by the
scholars of hadith". That is against the owner's own rule, which is that the
authenticating scholar must always be named. Fixing them means verifying each
one's actual source rather than rewording the label, so it is listed as open
work instead of being guessed at.

## Open work as of 13 August 2026

1. **The 377 English labels on the full-life sources.** The citations are now
   Arabic; the `"<what it supports>:"` half in front of them is still English
   in Arabic mode. 388 source lines, 377 distinct labels — authorable in one
   focused session, and the right fix rather than leaving a half-English line.
2. **~53 prose fragments still sitting inside `ref` fields** on the lives, and
   2 on the hadith page ("also in", "of the"). They cannot be translated where
   they are; they belong in the body.
3. **Tadabbur depth.** 225 verses, at least one in every surah, and 46
   surahs still have exactly one. Al-Baqarah is 21 of 286. The standing
   instruction remains "more and more and more".
4. **Twenty Sunnah entries carry a grading that names no scholar** —
   "Sahih — established in the collections" and the like. Against the
   owner's own rule. Fixing them means verifying each source, not
   rewording the label.
5. **The citation audit has still only covered the Judgement page's files.**
   The other pages have not had that sweep.
5. Everything still open from Part 8: the hijab photo, the hadith page Arabic
   titles, the courses page Arabic, Gmail sign-in, cross-device saved place,
   Google Search Console.

---

<!-- ============================================================ -->
# PART 12 — 14 August 2026: bid'ah, plain words, and a design pass
<!-- ============================================================ -->

## Adding to the religion — `js/bidah.js`, at `guidance.html#bidah`

He asked for the concept of bid'ah to be explained, and gave the argument
himself: adding a rak'ah to Fajr invalidates the prayer, and adding to the
religion works the same way.

**That analogy is the strongest thing on the section** and it is used as the
spine. Everyone already agrees an added rak'ah ruins the prayer and nobody
calls that harsh — the prayer is simply the one place where everybody can
already see the rule that acts of worship are measured against what was
taught, not against sincerity. Supported by al-Bukhari 631 ("pray as you have
seen me pray") and 757 (the man told three times to go back and pray, "for you
have not prayed" — he was praying, in the mosque, sincere, and it did not
count).

Thirteen cards, twelve plain-words boxes, both languages. The structure:

1. **The religion was declared complete** at Arafah (5:3), so an addition says
   something was missing — with Imam Malik's sentence, labelled as HIS and not
   as a hadith.
2. **The two hadith of rejection**, including Muslim's wider wording, which
   closes the escape of "I did not start this, I only joined in".
3. **"Every innovation"** — kull, not some.
4. **The Mawlid, made checkable rather than arguable.** Monday is established
   from his own mouth; the DATE is not — the historians give six different
   days. The 12th of Rabi' al-Awwal, the date usually kept, is the date those
   same histories more consistently give for his DEATH, which is exactly the
   point he made. And the part usually missed: **he did mark his birth — by
   fasting, every Monday**, a sunnah open to every Muslim fifty-two times a
   year.
5. **Both scholarly positions, with names**, and which way the weight leans.
6. **The strongest objection answered rather than hidden** — Omar's
   "نِعْمَ الْبِدْعَةُ هَذِهِ" (al-Bukhari 2010; note the real wording, not the
   نعمت البدعة usually quoted). He did not invent the prayer: the Prophet ﷺ
   prayed it and stopped for fear it would become obligatory (729), a fear
   that died with him.
7. **`notBidah` — what is NOT meant.** Microphones, printed Mushafs, schools,
   this website. **This section is not optional**: without it the page teaches
   a reader to call ordinary tools innovations, which would make it dangerous
   rather than merely incomplete. It also states that the ruling is on the ACT
   and never on the person, and that most people keeping the day were raised
   to it and love him ﷺ.
8. **Where the love actually goes** — five established things, all available
   all year.

Every Bukhari number was checked against the source text before the section
was written: **631, 729, 757, 2010, 2697.** Nothing is cited to Muslim by a
number.

**A mistake made and fixed inside the same task:** I wrote English prose into
the `ref` fields — the anti-pattern this file already documents — and it
showed as English inside otherwise Arabic citations. Refs are now pure
citations, and the book and scholar names they use were added to `AR_PARTS`
(`Book of Reconciliation`, `Book of Judicial Decisions`, `Book of the Prayer
at Night in Ramadan`, Ibn Hazm, ash-Shatibi, al-Maqrizi, Abu Shamah, Abu
Qatadah). Zero English left in any of the ten.

## Plain-words boxes where they were missing

He said some boxes on the Judgement and Golden Age pages are still hard to
understand. Measured rather than guessed:

- **Golden Age figures: 0 of 41 had one.** `figureCard` had no plain-box
  support at all, so that was wired in first. All 41 now carry one, and they
  say why the person matters to someone alive today rather than restating the
  history.
- **Angels: 11 of 33 had one.** The other 22 now do. `angelCardHtml` already
  called `jdPlain`, so only the data was missing.
- Judgement page total: 63 plain boxes → **67**, with all 15 stages and all 33
  angels covered.

## The professional pass

A design-system pass rather than a coat of paint:

- **One spacing scale and one shadow family** at `:root`. Sections had mixed
  60/70/80px margins and `<br>` tags, and three different shadow alpha ramps
  were in use.
- **Headings typeset** — tighter tracking and leading, `text-wrap: balance` so
  no heading drops an orphan word. **Scoped away from Arabic deliberately:
  the script joins, and negative letter-spacing pulls the joins apart.**
  Verified that Arabic keeps `letter-spacing: normal`.
- **Real interaction states.** Buttons had hover but no `:active`, so tapping
  one on a phone gave no feedback until the next page painted. Nav links
  gained an underline indicator that also marks the current page.
- **The header reacts to being scrolled** (`.is-scrolled`, toggled from
  `main.js`): transparent at the top so the hero photograph runs behind it,
  opaque with a shadow and tighter padding once the page moves.

**Constraints held:** the mosque photographs are not darkened; the nav bar now
needs **1473px** against the documented 1474px, so the 1480px breakpoint is
untouched; logical properties throughout, so RTL needed no separate rules;
everything inside `prefers-reduced-motion` guards. No horizontal overflow at
375, 1280, 1500 or 1920.

## Traps added

- **`*single asterisks*` are not converted.** Every paragraph helper on this
  site converts `**bold**` and nothing else, so `*algorithm*` would have shown
  its asterisks. Use a real tag or double asterisks.
- **Never apply negative `letter-spacing` to Arabic.** It is not a matter of
  taste — the script joins, and tightening the tracking separates the joins.
  Any typographic rule of that kind must be scoped away from `html.lang-ar`.

---

<!-- ============================================================ -->
# PART 13 — 14 August 2026: the app, the daily habit, and offline
<!-- ============================================================ -->

This is the session where the site became an installable app that works with
no connection, and grew a daily habit loop. Two things in it were reported
BROKEN by the owner after I had said they were done — both are written up
below, because the mistakes are more useful than the features.

## The Guidance box now reads the question, not the words in it

He asked "حكم الاحتفال بالمولد النبوي؟" and got back **"Ease After Hardship"**.

**Cause: Arabic matched as a SUBSTRING — the third sighting of this trap.**
The theme carries the keyword `ألم` (pain). Normalised that is `الم`, and
`الم` sits inside `بالمولد`. A raw `.includes()` found it, scored 5, and a
question about a ruling came back as a verse about relief from difficulty.
(The two earlier sightings: `ولي` inside `وليس`, `عينة` inside `بعينه`.)

Fixed with `iitwWordSet()` / `iitwHasWord()` in `guidance.html`, which compare
whole words after stripping the prefixes Arabic attaches (ال، بال، وال، لل،
ب، ل، و، ف، ك). **Never `.includes()` on Arabic.**

On top of that, an INTENT LAYER now reads the whole sentence before scoring
any word in it — `iitwIntent()` returns whether this is a ruling question and
what topic it is about, and `GUIDANCE_TOPICS` routes it to an authored answer.

**A ruling question may only be answered by a ruling.** If nothing matches,
`iitwNoRulingHtml()` says so plainly instead of reaching for the nearest
verse. An honest empty answer beats a confident wrong one when the subject is
the religion.

And the answer comes FIRST now (`iitwDirectAnswerHtml`), with the evidence
beneath it. The 15 `FIQH_RULINGS` each already carried an authored `answer`
field that was never being shown.

## Installable as an app (PWA)

`manifest.webmanifest`, `sw.js`, `offline.html`, icons generated from the
owner's own emblem, and an install bar injected from `main.js`.

**The service worker is NETWORK-FIRST and must stay that way.** A cache-first
worker would bring back the "reload and see no change" disaster permanently
and stop `bump-version.sh` working.

### The install button was broken on iPhone
He pressed Install and nothing happened. **iOS has no install API at all** — a
web page there cannot add itself to the home screen; only the person can,
through Safari's Share menu. The bar still showed a button labelled "Install",
which swapped a line of text and then did nothing on a second press.

On iOS there is now **no button**: the three steps are shown immediately with
the Share glyph drawn inline, plus a note that it works in Safari only. The
Android bar stays hidden until the browser actually hands over a prompt.
iPadOS reports itself as a Mac, so detection also checks `maxTouchPoints`.

## Offline — reported broken twice, and both reports were right

### Round one failed for two reasons
1. Only six files were precached.
2. **The Quran text was not on this site.** It came from
   `api.alquran.cloud`, cross-origin, which the worker did not touch.

### Round two still failed, for two more
3. **The browser caches `sw.js` itself**, so registering `"sw.js"` returned
   the byte-identical old copy and the rewritten worker never installed while
   reporting itself active. Fixed with `{ updateViaCache: "none" }`.
4. **A service worker's `install` is killed if it takes too long.** Pulling
   3.5MB inside install left eleven files cached and the worker reporting
   success. Install now takes `PRECACHE_SHELL` only; `iitwWarmOfflineCache()`
   in `main.js` pulls the rest from the page afterwards.

### And the fault that made his pages fail
5. **`cache: "no-store"` was on every warm-up fetch.** A response fetched with
   no-store CANNOT be written to the Cache API — 35 downloads returned 200 and
   stored nothing, and the "offline ready" flag was set before the loop ran.
   Measured live from clean: five files, ZERO pages, after 45 seconds.

### The real answer: the Quran ships with the site
`js/quran-text.js` — 2.2MB, **all 114 surahs, all 6,236 verses**, the English
translation and the Mushaf page of every ayah, in the same two editions the
site already displayed. `openSurah()` reads it; the API is only a fallback.

**Do not put the reader back on an external API for the Quran.** No amount of
service-worker tuning fixes a dependency on someone else's server.

**Proven with the dev server stopped** — in a DESKTOP browser, which turned out not to be enough; see "The offline claim was REMOVED" below — not asserted: network probe 504;
Al-Baqarah 286 verses with 94 page markers; Ar-Rahman 78; An-Naba 40 — none
previously downloaded; Sunnah 177 cards; Guidance answered the Mawlid
question; 48 files cached, 13 pages, 27 scripts.

The recitation audio is deliberately never cached — everyayah serves hundreds
of megabytes — and the panel on the Quran page says so.

## الوِرْد اليومي — the daily reading commitment (`js/wird.js`)

Choose an amount once (one page, two, five, or a juz, each labelled with the
khatmah it actually produces). After that the Quran page hands you today's
pages in Mushaf order, says which surah they fall in, opens them, and takes
the mark when you have read them.

**Two rules the owner set, and they should not be softened:**

1. **The intention sits ON the button, not in a footnote.** His words: you are
   not reading this to put a click. The line above the tick reads: "You are
   not reading this to tick a box. You are reading it for Allah — the mark is
   only so you know where to carry on from."
2. **It tracks the PLACE, not the calendar.** Miss a day and you carry on from
   where you stopped. Nothing scolds.

### The streak and its marked days
1, 3, 7, 10, 30, 40, 100, 200, 365 — each with an icon and a `tier` that makes
the card louder as the number climbs, quiet green at three days and full gold
at a complete year. **No milestone congratulates the number by itself**; each
turns it back into what it is for.

## ورد اليوم — the daily box on the home page (`js/daily.js`)

Four things a day on `index.html`, under the numbers strip: the Quran pages
from the commitment, a story from the 49, a sunnah from the 177, and revision
of a short surah from memory. Each ticked, with the run of days.

**What appears rotates by the DAY OF THE YEAR**, not at random — it changes
daily, is the same for everyone, and does not reshuffle on refresh. A list
that changed on reload would feel like a slot machine rather than a plan.

## A home-screen widget is not possible, and was not promised

He asked twice for the Duolingo tile the size of four app icons. **No website
and no installed web app can draw one** — it needs a native app (Kotlin or
Swift). He was told so plainly both times, and the daily box is the nearest
honest thing: the first screen inside the app.

## Traps added — every one of these shipped or nearly shipped

- **`.includes()` on Arabic.** Third sighting. `ألم` inside `بالمولد`.
- **`cache: "no-store"` prevents caching.** 35 downloads, 200 each, nothing
  stored.
- **The browser caches `sw.js`.** Register with `updateViaCache: "none"`.
- **Service worker `install` is killed if slow.** Keep it to a small shell.
- **iOS has no install API.** Never show an Install button there.
- **Arabic adjectives must agree with the count.** "٧ أيام متتابعة" is wrong;
  `على التوالي` is invariant and correct at every number, and one day takes no
  adjective. `wirdArDays()` in `js/wird.js` handles the noun.
- **A resolved `fetch` does not prove the network is up** — the worker returns
  a 504 Response rather than rejecting. Check the status.

## The offline claim was REMOVED — do not put it back

Later the same day, after all of the above, the owner said this:

> "That small section that says the content will work without Internet —
> either you fix it, which is not now, so remove that sentence and just mention
> that it will be easier for you to get the content without having to open the
> browser. **Because like this, you're deceiving them.**"

He is right, and the reasoning matters more than the edit. My own testing said
offline worked; his phone said it did not. **On a question of what the reader
experiences, the reader wins.** A promise the site cannot keep on his device is
worse than no promise, because it costs trust in everything else on the page.

### What was removed
- **The whole offline panel on `quran.html`** — the strong line "Reading
  without a connection", the sentence "Every page of this site already works
  offline", the "X of 114 surahs are saved" count, and the "Save all of it"
  button. `renderOffline()`, `offlineSurahsSaved()` and `QURAN_CACHE_NAME` went
  with it.
  This panel was **also stale**: its own comment still said the Quran text "is
  not on this site at all — it comes from api.alquran.cloud", which stopped
  being true when `js/quran-text.js` shipped hours earlier. It was downloading
  114 surahs the site already carried, into a cache the reader no longer needs.
- **The install bar's promise** in `js/main.js` — was "Opens like an app,
  and the pages you have read stay available offline."
- **`offline.html`'s promise** — was "Pages you have already opened are
  still available."

### What replaced it
Only what is plainly true of an installed app, which is what he asked for:

> "Opens straight from your home screen — no browser, no address bar, no
> searching for it again."
> يفتح مباشرةً من شاشة هاتفك — بلا متصفّح، ولا شريط عنوان، ولا بحث عنه من جديد.

### What was NOT removed
`sw.js`, `js/quran-text.js` and `iitwWarmOfflineCache()` all stay. The
capability is still there and still works in a desktop browser with the server
stopped. **The code kept its ability; the page dropped its boast.**

### The rule
**Do not re-add any offline claim until it has been verified on the owner's own
iPhone**, by him, on the live site — not in a desktop browser, and not by
me. Verifying it on iOS means Safari, a fresh install to the home screen,
aeroplane mode, then opening several pages AND a surah that was never opened
before. Until someone has done exactly that, the site says nothing about it.

## Open work as of 14 August 2026

1. **Push notifications.** Not built. A notification that arrives while the app
   is closed needs a push server, which means a subscription and keys in the
   owner's name. An in-app reminder is possible for free if he wants it.
2. **The 377 English labels on the full-life sources** — still English in
   Arabic mode. 388 lines, 377 distinct.
3. **Twenty Sunnah entries carry a grading that names no scholar.**
3b. **Two Sunnah entries are the same hadith.** "Illness wipes away sins"
   and "No fatigue or sorrow befalls you without reward" both carry
   `Sahih al-Bukhari, Hadith 5641; Sahih Muslim, Hadith 2573`, and their Arabic
   detail is all but word for word the same text (ما يصيب المسلم من نصب ولا
   وصب...). `./check-counts.sh` flags it. Either merge them and take the count
   to 176 (which means editing `index.html` AND the `AR` value in `js/i18n.js`
   in the same commit), or decide the cross-listing is deliberate and leave it.
   **This is the owner's call.** Bukhari 1162 also appears twice, but there it
   is a secondary support under two different prayers, which reads as deliberate.
4. **Tadabbur depth** — 225 verses, at least one per surah, 46 surahs still on
   exactly one. Al-Baqarah is 21 of 286.
5. **The citation audit has still only covered the Judgement page's files.**
6. Everything still open from Part 8: the hijab photo, the hadith page Arabic
   titles, the courses page Arabic, Gmail sign-in, cross-device saved place,
   Google Search Console.

---

<!-- ============================================================ -->
# PART 14 — 15–17 August 2026: the rename, the dashboard, the journey
<!-- ============================================================ -->

## THE SITE IS NOW CALLED **IslamBasics** — أساسيات الإسلام

Renamed from "Islam Is The Way" across 26 files, 144 replacements.

**THE URLS DID NOT CHANGE AND MUST NOT.** Every canonical, every og:url and
every internal href still points at `islamistheway.github.io`. The owner does
not own a new domain yet. Rewriting canonicals to a domain that does not exist
would drop the site out of search results entirely — the opposite of why he
renamed it. Verified at the time: 0 canonical or og:url moved.

**Why he renamed it:** `islamistheway` contains the string **"islamist"** —
read the domain without spaces. Bad for search tokenisation and for how it
looks. He chose IslamBasics for search volume ("Islam basics" is a phrase
people actually type).

**Still on the old domain:** `contact@islamistheway.com` in 13 footers. Left
deliberately — rewriting an address people may use to reach him would break
contact rather than fix branding. **His decision, not ours.**

## The streak dashboard on the home page (`js/daily.js`)

He asked for "that type of dashboard like Duolingo, the one that shows a
certain number on it". The number is now the hero at 54px, with the last seven
days as circles, a bar to the next marked day, and the longest run shown only
when it is ahead of the current one.

**DELIBERATE DEPARTURE FROM DUOLINGO: no flame.** This site has a whole page
about the Fire; 🔥 as the reward for reading Quran is the wrong note. The hero
icon is the milestone already earned (🌱 🌿 ⭐ 🌟 🌙 🕌 🏅 💎 👑).

**A home-screen WIDGET is impossible.** He asked again, precisely: a tile
outside the app, the size of four icons. Answered definitively — iOS needs
WidgetKit in a native app from the App Store ($99/year + a Mac); Android needs
an App Widget in a native APK ($25 one-off or sideload). **No web page can draw
one on either phone.** Do not soften this and do not build something else and
call it done.

## The Dajjal, and `stories.html` opening on it

The stories page now **lands on the end-of-time section**, by his instruction.
Eight cards in the series, each with a green "In plain words" box; the
description card lists how he looks, what he can do, how long he stays.

**«ويومٌ كجمعة» means A WEEK, not Friday.** He asked directly and the ambiguity
is real — جمعة carries both meanings. The order settles it: year → month →
week → ordinary day, each shorter than the last. An-Nawawi says so in his
commentary on Sahih Muslim, and he is named on the card. Counted as days it is
forty; counted as time lived, about fourteen months.

## `js/journey.js` — death to Paradise, 18 stages

The detailed spine of judgement.html, built from a YouTube transcript he sent.
18 stages in 5 phases, **157 plain-language points, 27 sourced blocks**, every
stage with a plain box.

**THREE RULES AT THE TOP OF THAT FILE, keep them:**
1. nothing without a source; outside the two Sahihs the authenticating scholar
   is named
2. weak is labelled weak beside the strong, never blended in
3. **SPECULATION IS NOT SCRIPTURE.** The lecture explains events with modern
   chemistry (splitting water into hydrogen and oxygen). That is a speaker's
   reasoning, not Quran or Sunnah, and it is NOT on the page.

**Page order matters and was fixed:** stages → journey → signs → detail →
angels → rise → alone. The journey was at the bottom and read out of context.

**Correction carried into the content: PARADISE HAS EIGHT GATES.** Seven is the
number of gates of **Hell** (Al-Hijr 15:44). The two get swapped constantly.

## The offline claim was REMOVED — see PART 13, and do not re-add it

## Arabic-mode faults he reported, and what the audit found

He screenshotted the journey heading showing English in Arabic mode with the
full stop thrown to the front of the line (RTL). Cause: no `.en-only` wrapper.

**Then I audited instead of fixing only what was reported** — walked the
rendered page with the language set to Arabic looking for visible latin text.
**18 leaks, not one**, including "On the strength of this" rendered 11 times
and a title that HAD an Arabic twin the renderer was not using. Down to 15,
all inside reference lines.

**Do this audit after any content addition.** It takes one script and finds
what reading cannot.

## Old Arabic words must be glossed

His words: *"some Arabic words are hard to understand because they are old
Arabic... when you say sweating until his mouth, it has a different word in
Arabic, and you don't explain that."*

**RULE: in a plain-words box a classical word may appear, but it must be
followed immediately by (أي …) in ordinary modern Arabic.** Keep the classical
word — it is the word in the hadith — and explain it beside it. Done for
الحَقْو (the waist), اللِّجام, أغرل, المُسوح, السَّفُّود, عَجْب الذَّنَب,
النَّقْب, and others.

**And quoting a verse is NOT explaining it.** He named the book being handed
over: ثُبور, مِثقال ذرّة and خَردل all sat bare. Now explained in ordinary
words — ثُبور is ruin, a ذرّة is the speck you see in a sunbeam.

## Search bug: EVERY multi-word Arabic query returned nothing

`أبو بكر`, `عمر بن الخطاب`, `خالد بن الوليد` all returned only the fallback,
while the English spellings returned 34, 15 and 5.

**Cause:** in `runPersonSearch` the Arabic query was normalised but kept WHOLE,
spaces and all, then compared against a Set of single words. A word can never
contain a space. Single words worked, which is why it survived.

**Fix:** split the query into words the same way the text is split, require
every word, and still match each one WHOLE — never as a substring, which is the
trap that has cost this site three separate bugs.

## Open work as of 17 August 2026

1. **TADABBUR DEPTH — he has asked twice and it is not done.** 46 surahs have
   exactly ONE explained verse:
   6, 8, 28, 33, 37, 40, 42, 44, 46, 48, 52, 53, 56, 58, 60, 61, 62, 63, 65,
   69, 70, 71, 73, 75, 76, 77, 78, 79, 80, 81, 82, 84, 85, 86, 88, 89, 92, 95,
   97, 98, 100, 101, 102, 109, 110, 111.
   **Pull the verse text from `js/quran-text.js`, never from memory** — the
   whole Quran ships with the site. Note: its structure is not
   `QURAN_TEXT["2"] = {...}` as the comment at the top of that file suggests;
   check the real shape before writing an extractor. That mismatch is what
   stopped this work last session.
2. **The Guidance page has NOT been audited** for wrong or irrelevant answers.
   Test it with real ruling questions in both languages.
3. **More Sunnah entries** — asked for and still not done. The inventory of
   used hadith numbers (124 Bukhari, 74 Muslim) is in the session notes so new
   ones do not repeat.
4. **Name-variant search:** Omar 15 / Umar 10, Osman 20 / Uthman 14,
   Fatimah 12 / Fatima 7. The variant you did not use silently loses results.
5. **Journey stages still missing:** seeing Allah at the standing, the Saq and
   the hypocrites unable to prostrate, going into the Fire to pull family out,
   and the last handful.
6. **15 English fragments still leak** in Arabic mode, all inside reference
   lines — full sentences in `ref` fields.
7. Everything still open from Part 13: push notifications, the 377 English
   labels on full-life sources, 20 Sunnah gradings naming no scholar, the
   duplicate al-Bukhari 5641 pair, the citation audit beyond the Judgement page.

---
---


<!-- ============================================================ -->
# PART 15 — 18 August 2026: tadabbur finished, and the Guidance audit
<!-- ============================================================ -->

## TADABBUR: every surah now has at least TWO verses, most have three

**225 → 317 entries. The 46 single-verse surahs are gone — 0 remain.**
Distribution now: 57 surahs with 2, 50 with 3, and the rest above that.

**The thing that stopped this last session was NOT the data shape.** The
handoff said `QURAN_TEXT["2"] = {...}` was wrong; it is exactly right —
`{a:[arabic], e:[english], p:[mushaf page]}`, 114 keys, 6,236 ayat. What
actually failed was the **Windows console encoding**: printing Arabic under
cp1252 throws `UnicodeEncodeError` before you ever see the data. Set
`PYTHONIOENCODING=utf-8` and it reads perfectly. Do not go looking for a
parser bug that is not there.

### How the 92 entries were written, and why it can be trusted

No Arabic of the Quran was typed. Two mechanisms enforce it:

1. **A generator pulls every `ar` field** from `js/quran-text.js` by
   `(surah, ayah)`. There is no code path that accepts hand-typed verse text.
   `links[]` entries are pulled the same way from their own `(s, n)`.
2. **A quote healer** walks every `﴿…﴾` span in the prose, finds it in the
   real text, and REPLACES it with the exact wording. It corrected 14 quotes
   in the first batch alone — wrong small-waw, wrong mark order, `مَحْيَاَى`
   for `مَحْيَاىَ`. A quote whose words cannot be found at all is reported and
   the write is refused, never silently corrected.

**All 317 entries were then verified against the shipped text: 317 faithful,
0 not.** Re-run that check after any edit to the file.

### Four traps found while building it — they will bite again

* **NFD first, or 49 of 225 entries look wrong.** The Uthmani text writes
  alef+maddah as two code points; a hand-copied quote carries precomposed
  `آ`. Normalise to NFD before stripping marks.
* **`۞` is not part of the verse.** The rub-el-hizb star opens 4:135, 6:59,
  60:7, 63:4 and others. Strip it, and remember a verse can START with it.
* **Trim the index map with the text.** A `bare()` helper that strips
  whitespace from the string but not from its index array is off by one for
  exactly those `۞` verses — it silently truncated the last letter of every
  span extracted from them.
* **Surahs 95 and 97 write the basmala with a doubled bā.** A literal prefix
  comparison leaves the basmala glued to the front of ayah 1 on those two.
  Strip it by comparing the marks-stripped form.
* **A short quote matches many verses.** `﴿مثلها﴾` occurs all over with
  different vowelling; the healer took the first hit in mushaf order and
  rewrote a CORRECT quote into an unrelated verse's wording. It now prefers
  the entry's own verses and refuses ambiguous global matches.

## THE GUIDANCE AUDIT — it had never been done, and the faults were systematic

Ten fixes. The two big ones were not content problems at all.

### 1. The rarity model was blind to more than half the site

`buildIdf()` built its corpus from 5 collections — 160 entries. `findGuidance`
SEARCHES 8 — 376 entries. **All 177 Sunnah entries, the 15 rulings and the 24
worship steps were invisible to it.**

A word missing from the corpus scores `df = 0`, which is the MAXIMUM rarity the
formula returns. So a word common in the Sunnah entries but absent from the
corpus was treated as the rarest word in the language *while still matching
dozens of those entries*. Fixed by indexing all eight.

### 2. There was not one Arabic stopword on the page

`STOP` and `GENERIC` were English-only. `tokens()` keeps every word of three
letters or more, so `انا`, `هذا`, `عندي`, `كيف` all reached the scorer — and,
being absent from the corpus, each carried maximum weight.

Measured on `"أنا فقير ولا أجد عملا"`: **the pronoun انا scored idf 5.08
against فقير at 3.98.** The sentence was scored on its grammar, not its
subject, and the top answer was *"what to say when hearing of a death"*.

Arabic stop and generic lists are now in place, including the `و`/`ف`-prefixed
forms (`وانا`, `فهذا`) which slip past the base entries, and the inflected
adverbs (`كثيرا` — `stem()` only cuts ENGLISH endings, so `كثير` never matched
the `كثيرا` a person types).

### 3. Individual answer faults, all now verified fixed

| Asked | Was answered with | Cause |
|---|---|---|
| `ما حكم صلاة المسافر؟` | eight unrelated themes | topic needed 2 hits, got 1; `صلاة` was not in its word list. And because a worship step matched `صلاة`, the no-ruling guard was skipped too |
| `عندي وسواس في الوضوء` | "do not waste water in wudu" | not phrased as a question, so it never reached the authored waswas ruling — the one answer that could make obsessive doubt worse |
| `زوجتي وأنا نتشاجر كثيرا` | the ruling on shortening the prayer when travelling | the single adverb `كثيرا` scored it 8.38, and a LONE ruling had no guard — `rulingIsGeneric` compares the top two, so it can only fire when there are two |
| `مات أبي وأنا حزين جدا` | Talbina, then charity after death | the bereavement entry scored **ZERO**: its Arabic keys were all definite nouns (`الموت`, `الحزن`) and Arabic derives the verb from the same root with a DIFFERENT written skeleton (م-ا-ت against م-و-ت) |
| `music` (one word) | nothing at all | after the lone-ruling guard went in, a bare topic name had no route. Short queries are topic names and are now routed as such |

**A lone ruling must now match on two distinct rare words** — the same
`MIN_DISTINCT` rule the biographies already used. So must any ruling matched
against a query of three words or more.

### What was tried and REVERTED — do not redo it

Reordering the blocks so a strongly-matching Sunnah entry could lead a weakly-
matching hadith. It fixed one case and made four others worse. The blocks
render in category order — rulings, hadith, Quran, Sunnah — and that order is
load-bearing. Leave it.

### Still open on this page

* **Arabic morphology is not bridged in general.** Only the bereavement entry
  was patched, by adding `مات`, `توفي`, `حزين` to its keys. Any entry keyed on
  a definite noun is unreachable by the verb a reader actually types. The real
  fix is a light tri-literal root normaliser that folds the weak letters
  (ا/و/ي); it is a bigger change and it must not become substring matching.
* **English bereavement ordering.** `"my father died and I am very sad"` now
  reaches the right content, but a hadith about honouring mothers is printed
  above it. See the reverted fix above — this is the same block-order issue.
* `"زوجتي وأنا نتشاجر كثيرا"` now returns an honest "nothing found" rather
  than a wrong answer. Better, but the site has material on this and it is not
  being reached.

## NAME-VARIANT SEARCH — fixed, and it was not where the handoff said

The transliteration folding existed and worked. It was applied to **names
only**, so `title` and `summary` were still matched against the RAW query —
and the site's own prose is not spelt consistently (summaries say "Omar" and
"Osman" while the ids are `umar` and `uthman`).

Two more layers were needed: fold the prose too, and canonicalise through the
alias table in BOTH directions (`mohammed` folds to `muhamid` and `muhammad`
to `muhamad`; the mechanical rules cannot bridge that).

**25 spelling pairs tested, all now return identical counts.** Guards hold:
`Ali` is 3 and not 17, `Ahmad` did not flood, `Isaac`→Ishaq and `Enoch`→Idris
still work, multi-word Arabic still works.

**`IITW_TEXT_ALIAS_SKIP` matters.** The alias table maps people to the name a
reader may know from the Bible, and maps `ahmad` to `muhammad`. Those belong in
a NAME lookup and NOT in the prose fold — folding them would report every
summary mentioning Muhammad as a match for someone searching Ahmad.

**Known and deliberate:** `AbuBakr` run together returns 1 while `Abu Bakr`
returns 6. Matching a run-together query against prose needs substring
matching, which is the trap that has cost this site four separate bugs. Left
alone on purpose.

## SUNNAH: 177 → 187

Ten entries in the thinnest categories (fasting, friday, travel, animals,
death, dress, quran each had 4–6 against 30 for manners). Checked against the
inventory — **no hadith number is repeated.**

**Two traps hit while adding them, both already recorded and both live again:**

* **`**bold**` is NOT converted on the Sunnah page.** One entry shipped raw
  asterisks to an Arabic reader before it was caught. The tadabbur renderer
  converts it; this one does not.
* **`ref` and `strength` are translated by EXACT-STRING lookup in
  `js/i18n.js`.** Any extra English prose inside them renders untranslated on
  an Arabic page — which is precisely open item 6. Two of the ten new entries
  did it. Keep those two fields to the standard patterns and put the grading
  nuance in `detail`/`detailAr`, which exist in both languages.

## The mic on the feedback box

Asked for mid-session. Copied from the **Guidance** mic, not the Sunnah one —
the Guidance version was already corrected once for a real fault (a mic that
is not `continuous` shuts while the person is still thinking). Click on/click
off, restart in `onend` unless stop was pressed, and only NEW final results
appended — appending the whole results array repastes the sentence at every
pause.

**Two faults found in my own code by testing rather than reading:** the
language select defaulted from the `lang-ar` CLASS, which is not on `<html>`
yet when the feedback form mounts (i18n.js loads after main.js), so an Arabic
reader got English dictation — read the STORED preference instead. And
switching language mid-session reopened the mic on the language just switched
away from, because the old session's `onend` restart fired first.

**If the browser has no speech API the button is REMOVED, not left to explain
itself when pressed.** A visible control is a promise that it works.

## contact@islamistheway.com — removed from all 13 footers

**`islamistheway.com` is NXDOMAIN.** No nameservers, no MX, nothing. That
address has never been able to receive mail — every message anyone sent to it
bounced. It was not a branding wart; it was 13 pages advertising a contact
channel that could not work.

**`islambasics.com` is registered to someone else** (Cloudflare NS, live MX),
so that name is not available either.

Put to the owner with those facts. **His decision: drop the address, keep the
feedback route.** The footers now link to `#feedback`, which is the form
`main.js` injects above the footer of every page and which opens a mail to his
gmail. On index.html the band's feedback link pointed at `courses.html#feedback`
from the home page, which sends a reader away for a form already on the page —
now `#feedback`.

His gmail is still public in `courses.html` as a mailto, and the feedback form
and enrolment both use it. Nothing was hidden that was not already visible.

## Home page counts

`./check-counts.sh` caught them stale, which is what it is for. Updated in
`index.html` AND `js/i18n.js` together — the AR dictionary is keyed on the
exact English sentence, so changing one without the other makes that card
render in English on an Arabic page. Both the sentence and the Arabic numeral
words had to change (`مئتان وخمسٌ وعشرون` → `ثلاثمئة وسبع عشرة`).

## Open work as of 18 August 2026

1. **Arabic morphology in Guidance** — see above. The single largest remaining
   source of missed answers in Arabic.
2. **Guidance block ordering** — a weakly-matching hadith can still print above
   a strongly-matching Sunnah entry. The naive fix was tried and reverted;
   anything here needs measuring across a battery, not one example.
3. **106 of the 225 pre-existing tadabbur ayah entries carry no `ref` and no
   `strength`.** All 92 new ones do. Not touched — it is a bulk edit that
   deserves its own pass.
4. **English fragments in Arabic mode** — 11 found in a 14-surah sample, every
   one inside a `ref` field of a PRE-EXISTING entry. The 92 new entries added
   none. Cause is always the same: prose inside a field that i18n translates
   by exact-string lookup.
5. **Journey stages still missing:** seeing Allah at the standing, the Saq and
   the hypocrites unable to prostrate, going into the Fire to pull family out.
6. Everything still open from Part 13: push notifications, the 377 English
   labels on full-life sources, 20 Sunnah gradings naming no scholar, the
   duplicate al-Bukhari 5641 pair, the citation audit beyond the Judgement
   page.

## The scripts that did this work

Kept in the session scratchpad, not the repo, because they are one-shot tools:
`qload.py` (parse quran-text.js), `qcheck.py` (faithfulness + basmala strip),
`heal.py` (the quote healer), `gen.py` (render + splice entries), `verify2.py`
(check all entries against the shipped text), `tscan.py` (coverage per surah).
Rebuild them from the descriptions above if they are needed again — the logic
matters, the files do not.

## SECOND ROUND, 18-19 August: coverage counted properly, and 14 dead blocks

He asked for **4-5 explained verses in every surah**, and for the explanations
to be right AND read in context.

**317 blocks -> 358 blocks; 406 verses -> 472 verses.** No surah is below two
now. Still short of five: 71 surahs, 169 verses. Short of four: 98 verses.

### Count VERSES, not blocks

`check-counts.sh` counted `n:` lines, one per block. But a block may explain a
RUN - 26:78-82 is one entry covering five ayat - and the home page claims
"verses explained". Counting blocks understated it. The script now counts
verses by reading the bullet that joins a span in the `ar` field, and the home
page says 472.

Spans are also better tadabbur: Ibrahim's five-fold description of his Lord,
the seven commands opening Al-Muddaththir, the three verses defining the
mutaffif. Prefer them where the passage is one unit.

### 14 SURAHS CARRIED THE SAME VERSE TWICE

Found while counting. `iitwTadabburAyahHtml` picks with
`.filter(x => x.n === n)[0]`, so the SECOND block never rendered anywhere, and
the coverage line printed the number twice ("14, 14"). The pairs said the same
thing in different words - 15:9 both on the emphasis in inna/nahnu, 74:38 both
on rahinah as a pledge held against a debt. The first of each was kept.

**`check-counts.sh` now fails if any verse is explained twice.** Nothing had
been looking, which is how fourteen accumulated. It caught one of mine the same
day: I added 68:4 without noticing the surah's only existing entry was 68:4.

### Writing in context

`ctx.py` in the scratchpad: `python ctx.py 93` dumps a surah whole in English,
`python ctx.py 2 255` gives a verse with four either side, `python ctx.py 2 30 40`
a range in both languages. Nothing in this round was written before the passage
around it had been read. Several entries exist only because of what the reading
turned up - that the ant excuses Sulayman's army in the same sentence she warns
about it, that 98:4 says division came AFTER the evidence arrived, that Ayyub
attributes his affliction to Shaytan and not to Allah.

### The healer earned its place again

Four quotes I typed were wrong and were corrected from the real text: an i'rab
ending on ٱلنَّاسُ, a missing waqf mark in 43:32 and in 31:12, and one more.
Every one of them reads correctly to the eye. Do not hand-check Arabic quotes.

## THIRD ROUND, 19 August: joining the verses to each other

**His instruction:** *"try to connect the verses all together — God gave us
al-Kawthar and then in another verse it tells you to appreciate what God gave
us, so connect the two together, and follow this way in the entire explanation
boxes."* Then, a minute later: **"mention the connection in both verses."**

### The field already existed and was barely used

`iitwTadabburAyahHtml` has always rendered a `links[]` array under
**"🔗 Where the thought is completed"**. Only 20 of 358 blocks used it.

Now **52 links across 46 blocks, and every one stated from BOTH sides.**
His example works in both directions: 108:1 points at 14:7 (*if you are
grateful I will increase you*) and 93:11 (*speak of your Lord's favour*), and
each of those points back at 108:1, worded from its own side rather than
copied.

Pairs joined so far — Luqman's mustard seed and the atom's weight of
Az-Zalzalah · the mutaffif and the balance the sky was raised with · the
rancour drawn out of the chest in Al-Hijr and in Al-A'raf · Al-Muzzammil's
night and Al-Muddaththir's warning · Ibrahim's cure for the body and Yunus's
healing for what is in the breasts · his character in Al-Qalam and the pattern
to copy in Al-Ahzab · the request that ends Al-Fatihah and the answer that
opens Al-Baqarah · the orphan in Ad-Duha and the orphan in Al-Ma'un.

### The tool

`addlinks.py` in the scratchpad splices links into entries ALREADY in the
file. The linked verse's Arabic and English are pulled from `js/quran-text.js`
by (surah, ayah), exactly as `gen.py` does — a cross-reference that misquotes
what it points at would be worse than none. Insertion goes before `ref:`,
falling back to `strength:` and then to the entry's closing brace, because
**106 of the older blocks have neither `ref` nor `strength`.**

### Six entries written to make the link two-way

A link can only be stated from both ends if the target has an entry. Six did
not, so they were written — which deepens those surahs at the same time:
**2:34** (he refused, was arrogant, and BECAME of the disbelievers — the order
is a diagnosis, and his argument was not stupid: fire really is subtler than
clay, he reasoned correctly from a true premise and left out that a command
had been given), **3:18** (the only human beings named as witnesses beside the
angels are the people of knowledge), **7:43**, **23:14**, **31:16**, **55:7-9**.

### THE CHECKER HAD A BLIND SPOT — and it let a duplicate through

The both-sides check matched `ref:` at **exactly ten spaces**. Links written in
earlier sessions indent the object at ten, so their `ref` sits at **twelve**;
the ones `gen.render_link(l, 8)` produces sit at ten. So the checker saw only
what I had just added and was blind to every older link — it reported 38 links
when the parsed file had 52.

Two things got through it:

* **108:2 already pointed at 6:162** and I added the same link again, so that
  card rendered twice. Removed.
* **Three pre-existing one-way pairs** had been half-finished for sessions:
  1:6→2:2, 107:2→93:9, 112:4→42:11. All three now have their return half.

**Match `ref:` at ten spaces OR MORE.** The entry's own `ref` is at eight, so
that still separates them. `check-counts.sh` now fails if any link is not
stated from both sides, and the span case is handled — a link into 26:80 lands
in the block whose `n` is 78, and the checker resolves that before judging the
pair. Its first version did not, and reported five false one-way links.

### The "Where to find it" box was rewritten

It was built for partial coverage: it listed every covered surah by name and
warned that the button "only appears on a surah that has it". With all 114
covered it printed a wall of 114 names nobody reads, and the caveat had stopped
meaning anything.

It now states the coverage and reports the DEPTH, which is the part still
growing — counted from `js/tadabbur.js` at render time, so it cannot drift.
The surah list is kept for the case where one is ever missing again: below 114
the box goes back to naming what is covered.

Arabic counts go through the site's own `arCountAyah()`, which handles the
singular, dual and both plurals. **It returns the NOMINATIVE**, so the sentence
is phrased "وأقلُّ سورةٍ فيها آيتان" rather than putting it after عن, which
would need the genitive. Do not change the shared helper to suit one sentence.

## Where the tadabbur stands — 19 August 2026

| | |
|---|---|
| blocks | **364** |
| verses explained | **480** |
| fewest in any surah | **2** |
| verse-to-verse links | **52**, across 46 blocks, **0 one-way** |
| blocks with no link yet | **318** |

## Open work as of 19 August 2026

1. **318 of 364 blocks still have no cross-reference.** The tooling and the
   method are set down above; this is the bulk of the remaining job.
2. **13 links point at verses with no entry of their own** — 17:44, 28:76,
   2:272, 42:52 (twice), 2:185, 4:69, 7:156, 2:23, 8:30, 15:74, 16:112, 69:30.
   Each needs an entry written before it can point back. `check-counts.sh`
   reports these rather than failing, because it is work and not a mistake.
3. **Coverage: 98 verses short of four in every surah, 169 short of five.**
   71 surahs are still under five; 38 are on two.
4. Everything still open from PART 15 and PART 13.

---
---


<!-- ============================================================ -->
# PART 16 — 19–20 August 2026: every link closed, and the Golden Age made concrete
<!-- ============================================================ -->

Three commits: `1ed8427`, `4c1f83b`, `3fde76e`. All live and verified on the
real URL.

## TADABBUR: 480 → 496 verses, 52 → 70 links, and nothing left dangling

PART 15 closed with an open item: *"13 links point at verses with no entry of
their own — 17:44, 28:76, 2:272, 42:52 (twice), 2:185, 4:69, 7:156, 2:23, 8:30,
15:74, 16:112, 69:30."* Those twelve verses were written first, because writing
one deepens a surah AND closes a pair at the same time.

**All twelve are done. There are now zero orphaned targets and zero one-way
links.** Every cross-reference on the site points at a verse that has its own
entry and points back.

Then a second round added four more with a two-way link on each: **8:53,
12:108, 12:111, 16:125**.

| | 18 Aug | now |
|---|---|---|
| blocks | 364 | **380** |
| verses explained | 480 | **496** |
| verse-to-verse links | 52 | **70** |
| blocks carrying at least one link | 46 | **64** |
| one-way links | 0 | **0** |
| links pointing at a verse with no entry | 13 | **0** |
| fewest verses in any surah | 2 | **2** |

Coverage as it actually stands, counted from the file:

```
2 verses: 32 surahs      5: 9      8: 7
3 verses: 23 surahs      6: 11     9: 2
4 verses: 19 surahs      7: 8      10+: 3
```

**87 verses short of four in every surah; 161 short of five.**

### THE GUARD CAUGHT MY OWN MISTAKE — this is the important part of the round

I wrote entries for **13:11, 36:82 and 39:53 for surahs that already had them.**
The generator's `covered=` list is a record of what is DONE; I read it as a list
of what to do. Three duplicate blocks went into the file.

`check-counts.sh` failed on them before they could ship. That guard exists
because the tadabbur renderer picks a verse with `.filter(x => x.n === n)[0]` —
it takes the FIRST match and the second block is dead code that renders nowhere,
so a duplicate is invisible in the browser and looks like work that was done.

The three were removed and the links they carried were moved onto the original
blocks, so nothing written was lost. **Do not remove that check.**

### The healer's hamza problem, and the regression fixing it caused

A hamza is written two ways: as a standalone letter `ء` (which survives
mark-stripping) or as a combining mark on a seat (`أ` = ا + U+0654, which does
not). So `لَءَايَٰتٍۢ` in the Uthmani text and `لَـَٔايَٰتٍۢ` as a person types
it reduce to **different skeletons** and never match. The healer reported a real
verse as NOT FOUND and refused the write — the guard behaving correctly, but
unhelpfully.

Fix: **the LOCATOR now ignores the hamza; the verifier stays strict.** That is
safe because the healer never keeps what it matched — having found the span it
substitutes the exact text from `js/quran-text.js` either way. Looser matching
can only widen what is found; what gets written is the real wording regardless.

**Then the fix caused its own bug, twice, on opposite edges.** Dropping the
hamza for the search means the index map has no entry for it, so the extracted
span is cut short at whichever end the hamza sits:

* trailing — `شَىْءٍۢ` came back as `شَىْ`
* leading — `ءَامَنَّا` came back as `امَنَّا`

Both edges now walk outward over a dropped hamza and the marks on it. If you
touch `exact_span()`, test a quote that starts with a hamza and one that ends
with one.

## GOLDEN AGE: what they BUILT, and what you still hold

The owner's words: *"make the word and scholars part easier to understand —
what they built, what they made, and what we still use until now."*

### A heading that was wrong on six of the 41 cards

**"📚 What he wrote"** was printed on every card. It is false on six:

* **Mimar Sinan** — the entries under it are the Selimiye and Suleymaniye
  **mosques**. The greatest Ottoman architect's buildings were labelled as
  things he wrote.
* **Fatima al-Fihri** — a **woman**, who **built** a university. The card
  said "he".
* **Paper**, **the bimaristan**, **the Nizamiyya schools** — not people, and
  they wrote nothing. "The paper mills" sat under "what he wrote".
* **Ibn Firnas** — his only listed work was a literal em-dash: an empty row
  under a heading that did not apply to him.

Each now carries its own heading via `worksHead` / `worksHeadAr`: *What she
built*, *What was built*, *What he built*, *What he attempted*. **The emoji was
split out into `worksIcon`** so it renders in both languages instead of being
buried inside the English string.

### Every card now answers "and what of it do I use?"

A new block on all 41: **🔧 What you still use today** — `today[]` and
`todayAr[]` in `js/golden.js`, **83 bullets in each language**. Rendered by
`golden.html` above `gold-after`, styled green like the plain-words box
(`.gold-today`, `.gold-today-head`, `.gold-today-list` in `css/style.css`).

**The rule for writing these: not what he wrote — what is in the reader's hand.**
Something they hold, say, or can go and stand in.

* al-Jazari → the crankshaft in every car engine; the camshaft working the valves
* al-Uqlidisi → the decimal point in every price
* az-Zahrawi → the shape of the forceps; catgut; plaster on a broken bone
* Ibn al-Haytham → the scientific method, and the word *camera* (`al-qamarah`,
  the dark room)
* as-Sufi → Andromeda, visible to the naked eye tonight
* al-Qarawiyyin → still teaching

Two or three per card. Concrete beats impressive: "the crankshaft in a car
engine" lands, "a treatise on ingenious mechanical devices" does not.

### An Arabic-mode leak, 82 instances — and the fix pattern

`gold-works-head` and `gold-after-head` were built as **bare English text with
only the Arabic wrapped in a span**, so the English was never hidden. On an
Arabic page every card read *"🏛️ What she built — ما بَنَت"*. 41 cards × 2
headings = 82.

Both halves are now `.en-only` / `.ar-only`, which is what the rest of the site
does. **This is the shape of the bug to look for elsewhere:** a span with `dir="rtl"`
but no `.ar-only` class means the English beside it is unhidden.

Audited after: **zero genuine leaks left on the cards.** The sweep still reports
38 — all deliberate: 20 Latin names ("Known in Europe as: Algoritmi") and 18
Arabic sentences that quote a European word on purpose, which is the point of
those cards. **Do not "fix" those.**

## Bug sweep across the site

All 17 `.html` files checked live: no console errors, no raw `**` markers
rendering, no `undefined` or `NaN` in output, every canonical pointing at its
own page, asset stamps consistent at `v=202608201347`.

**`angels.html` carries no version stamps, and that is correct** — it is an
18-line redirect stub kept so old links and bookmarks still arrive at
`judgement.html#angels`. A checker that flags it is wrong, not the file.

## Traps added in this round — do not reintroduce

* **`covered=` in the generator is a DONE list, not a TO-DO list.** Reading it
  backwards put three duplicate blocks in the file.
* **A duplicate tadabbur block is invisible in the browser.** The renderer takes
  `[0]`; the second is dead. Only `check-counts.sh` will tell you.
* **`ref` and `strength` are translated by exact-string lookup in `js/i18n.js`.**
  Extra English prose inside them has no Arabic key and leaks onto Arabic pages.
  Grading nuance belongs in `detail` / `detailAr`.
* **The Sunnah renderer does not convert `**bold**`.** One entry shipped with
  raw asterisks visible. Tadabbur converts them; Sunnah does not.
* **The link checker matched `ref:` at exactly ten spaces of indent.** Older
  links sit at twelve, so it reported 38 links in a file that had 52 and let a
  duplicate through. The pattern is now ten-**or-more**. Any checker keyed to an
  exact indent will rot the same way.
* **Test both edges after touching Arabic extraction.** The hamza fix above broke
  the leading edge after the trailing edge was already fixed.

## Open work as of 21 August 2026

1. **316 of 380 blocks still have no cross-reference.** The method is in PART 15
   and the tooling works; this is the bulk of what remains.
2. **Coverage: 87 verses short of four in every surah, 161 short of five.**
   74 surahs are under five; 32 are still on two.
3. **88 tadabbur blocks carry no `ref`, and 89 no `strength`** — the ones
   written before those fields existed. Every block added since does.
4. `AbuBakr` written as one word returns 1 search result where `Abu Bakr`
   returns 6. Fixing it needs substring matching on names, which is the trap in
   rule 5. **Left deliberately.**
5. **Arabic morphology is not bridged in the Guidance box** — `مات` does not
   reach an entry written with `الموت`. Only the bereavement entry is patched.
6. Everything still open from PART 15 and PART 13.

### Two items PART 15 left open that are now CLOSED — do not re-raise them

* **`contact@islamistheway.com` is gone from the live site.** It went in
  `f396f26`. Every contact route — the courses enquiry link, `js/enrol.js`,
  the feedback sender in `js/main.js`, the note on `staff.html` — now uses
  `ammarwalidyounis@gmail.com`. The 13 hits a `grep -r` still returns are all
  inside **`.claude/worktrees/heuristic-wright-a77f44/`**, a stale detached
  worktree that is in `.git/info/exclude` and has never deployed. Exclude
  `worktrees` from the grep before believing a hit.
* **The 13 orphaned link targets** are all written; see the top of this part.

---
---


<!-- ============================================================ -->
# PART 17 — 21 August 2026: the hardest questions asked about Islam
<!-- ============================================================ -->

The owner's request, in his words: the section should answer *"the most
misunderstood things in Islam"* — the verses quoted to prove Muslims are told
to kill everyone, what jihad actually means (*"jihad can mean preventing
yourself from doing something you want that you know is bad"*), why women wear
hijab and that **we do not force them**, and it should *"explain more words"*
because the wording of a hadith is not self-explanatory. In the Guidance part,
mainly.

## `js/misunderstood.js` → `guidance.html#misunderstood`

**33 cards.** A 5-card opening on the method itself, six subjects, a closing on
why it is done, and a card of what to say when someone puts one of these to you.

| Subject | id | What it answers |
|---|---|---|
| The fighting verses | `mis-sword` | 2:191, 9:5 and 4:89 — each printed with the verse **before** and the verse **after** |
| Jihad | `mis-jihad` | the root ج-ه-د, and the authentic hadith on striving against the self |
| Compulsion | `mis-compulsion` | 2:256 with its occasion of revelation, and the map test |
| The hijab | `mis-hijab` | what خمار and جيب and جلباب actually say, and who may compel — nobody |
| Women | `mis-women` | what was given and when, with English statute dates beside it; and 4:34 |
| Terrorism | `mis-terror` | every prohibition it breaks, and the Khawarij described in both Sahihs |

### The device the section is built on

`.mis-ctx` — a strip carrying **the verse before, the quoted verse, and the
verse after**. That strip is the whole argument of the first subject: the
distortion is made by cutting, so the repair is made by restoring. 25 rows.

The best single example, and the one to lead with in any conversation: 9:5 says
*"kill the polytheists wherever you find them"*. **9:6, the next sentence,
orders a Muslim to give a polytheist who asks for protection safe conduct, let
him hear the Quran, and then walk him home to safety.** It is never quoted with
it.

### What was verified before a word was written

* **Every Quranic quotation was copied out of `js/quran-text.js`**, not typed.
* **Every hadith number was checked against the collection text**: al-Bukhari
  1, 10, 879, 887, 1520, 3004, 3015, 3166, 3344, 3610, 4758, 4759, 5138, 5778,
  5971; Abu Dawud 2146, 2673, 2682, 3052, 4344; at-Tirmidhi 1621, 2174, 3895;
  an-Nasa'i 4209; Malik 968. **Muslim is cited by BOOK and never by number**,
  for the reason `js/bidah.js` already records.
* **The famous "greater jihad" narration is labelled WEAK on its own card**,
  with al-Bayhaqi and Ibn Taymiyyah named — and the four authentic hadith that
  carry the same meaning are given in its place, including al-Bukhari 3004,
  where a man asking to go and fight is told *"then in them is your jihad"*
  about his parents. It is the most useful sentence in the whole subject and
  the section refuses it. **Do not quietly promote it.**

## The Guidance box now routes these questions

Seven `GUIDANCE_TOPICS` entries with `src: "mis"`. 34 real questions tested in
both languages, all correct.

### Three changes to the matcher, and why each was forced

**1. `must` — a second gate.** A topic that carries one is not scored at all
unless one of its `must` words is present. Measured before it: *"I want to kill
myself"* scored 4 on `mis-sword` and was answered with the section on the
fighting verses. On this page that is not a relevance bug, it is a harm.

**2. Hits count DISTINCT SUBJECTS, not list entries** (`canonWord`).
`iitwHasWord` matches through `stem()` and `iitwArStrip()`, so kill / kills /
killing / killed scored **four** on the single word "kill", and قتل / القتل /
بقتل scored three on one Arabic word. `need` is meant to mean "this sentence is
about two different things".

**3. `وضوء` added to `fq-waswas`.** Deflating the count broke it: وسواس and
الوسواس are one subject, so *"عندي وسواس في الوضوء"* — a statement, no question
mark, no ruling word — dropped to one hit and stopped clearing
`topicIsStrong`. **It has to clear it.** PART 15 records this as the one
question on the page where a wrong answer can make the reader's condition
worse.

### Order in `GUIDANCE_TOPICS` is load-bearing

The sort is stable, so a tie goes to whichever came first. The `mis-` entries
sit **after** the `fq-` entries: "what counts as hijab" scores 1 on each and
reaches the scholars' ruling; "why do Muslim women wear hijab" scores 5 and
reaches this section. Moving them up takes every hijab question away from the
ruling.

### NOT added to `buildIdf()`, deliberately

These entries are reached only through the intent layer and are never scored by
`scoreContent`, so the corpus rule — index everything that is SEARCHED — is
already satisfied. Adding them would shift the df of every word in the corpus
and re-tune every existing score. **If you ever make this content scorable, you
must index it in the same commit.**

## Bugs found and fixed in this round

### 1. A script rewrote the wrong verse, and it looked perfectly plausible

A pass restoring truncated verses keyed on the first literal `"(9:5)"` in the
file. Card **bodies** mention verse numbers in prose, so it found a mention in
`ms-next` and rewrote **the 22:39 row with 9:5's text**. In the browser it
rendered as a normal card with a normal verse. It was caught only by diffing
every quoted Arabic string against `js/quran-text.js`.

**Anchor on `refAr`, which is unique per row. Then diff against the Quran.**

### 2. Seven verses were quoted partially, in a section about quoting partially

Six were restored in full — including 2:191, whose tail says *"and do not fight
them at al-Masjid al-Haram until they fight you there"*, which strengthens the
point. The rest carry a visible `…`.

### 3. 73 English strings leaked into Arabic mode

`ref` and `strength` on 33 cards and 25 context rows.
`iitwTranslateReference` reaches canonical citations only, and these name
works, gradings and two French statutes. Every entry now carries its own
`refAr` / `strengthAr`, rendered `.en-only` / `.ar-only`.
**The Arabic sweep of this section is now 0.**

### 4. `.terms-head` leaked on all 8 term boxes, and predates this round

"💬 Words explained" was bare text with only the Arabic wrapped in a span, so
the English was never hidden. Same shape as the 82 Golden Age heading leaks.
Fixed in both `termsBox` and `misTermsBox`.

## `js/terms.js` — 11 new terms

jihad, qital, mu'ahid, aman, nushuz, mushrik, kafir, fitnah, asbab an-nuzul,
Khawarij, birr. Written to be matched by the **English** first: the Arabic in
this section is Quranic, where the word carries prefixes and case endings a
whole-word compare will not reach (المشركين will never equal مشرك). Either
language hitting is enough, so the English carries it and the Arabic label
stays in the form a reader would look up. The section's box shows **31 terms**.

## `js/golden.js` — `tk-clean`, the hygiene claim

The owner raised it in the form it circulates: *"they didn't bathe... they
invented perfume to prevent the horrible smell."* The documented half is
strong — washing is a **condition of worship** (al-Bukhari 879, 887), the
hammam is civic infrastructure in the Arab geographers, hard soap from olive
oil and al-qali still carries the names of Aleppo and Nablus, and al-Kindi's
Book of the Chemistry of Perfume and Distillations is ninth-century Baghdad.
The card then says plainly that the popular half is **FALSE**: perfume is
millennia older, medieval European towns had bathhouses, and the sharp decline
in public bathing is 16th–18th century. Same rule as the Council of Macon in
`GOLDEN_WOMEN`.

**`GOLDEN_WOMEN` already existed** and already covers what the owner asked
about women — property, inheritance, consent with a case, women who taught the
men whose books we still read — with the English statute dates beside them.
`GOLDEN_TAKEN` already covers the numbers, the algorithms and Toledo. Nothing
there needed adding except this one case.

## SECOND ROUND, 21 August: the Arabic sweep, and the verb form

### The leak count was 94, not 23

The chip from the first round named 23 leaks in the rulings section. Walking
every text node of the rendered page in Arabic mode found **94**, and the
owner sent a screenshot of the worst of it: the situation box printing its
Arabic sub-line **twice** and its heading in both languages at once.

Two causes, and they need different fixes — see CLAUDE.md for the rule. In
short: markup pairs get `.en-only` / `.ar-only`; source lines and gradings get
an explicit `refAr` / `strengthAr` / `workAr`, because the reference translator
only reaches canonical citations and half-translates anything else.

**Fixed across:** every section title and intro on guidance.html, the situation
box, the context notes, the theme columns and their subtitles, the photo band,
the closing ayah banner, the worship stage labels and repetition counts, the
ruling headings, the scholars' book titles, the evidence source lines in
scholars / revival / bidah / adhkar / WORSHIP_STEPS, the "Words explained"
heading on all eight term boxes, and the Arabic voice notice in js/main.js.

**Verified: 0 leaks** across all six ruling categories, all worship stages and
all adhkar tabs. The five Latin strings that remain are binbaz.org.sa and
binothaimeen.net inside Arabic sentences, which are correct.

**The other fifteen pages have not been swept.** Run the same audit on each:
walk every text node in Arabic mode, skip anything inside `.en-only`, report
Latin runs of two or more.

### `js/tadabbur-tense.js` — 28 verses, 22 surahs

His words: *"the Quran, when he mentions things, usually uses the past phrase
— why is that? ... Joseph asked them to bring their brother, and when they
told their father they said it in another phase. That type of connection
between the past and the present and the future is very important."*

He is describing **12:60 against 12:63**, and he is exactly right:

* **12:60** — `فَإِن لَّمْ تَأْتُونِى بِهِۦ فَلَا كَيْلَ لَكُمْ عِندِى` — a
  **condition**, about the future, that the brothers can still satisfy.
* **12:63** — `مُنِعَ مِنَّا ٱلْكَيْلُ` — **perfect** and **passive**: it *has
  been* withheld, by nobody named.

A condition Ya'qub could have argued with becomes a door already shut. Not one
word of theirs is false. The tense did the work — and that is the point worth
teaching, because it is how a person is misled without a lie being told.

Each entry has four movements: **the form → why this one here → WHAT WOULD
CHANGE IF IT SAID THE OTHER → plain words.** The third is the half he asked
for by name and it has its own box and its own colour.

Covered: past for a certain future (16:1, 48:1, 39:71-73, 54:1, 81:1, 7:44),
the imperfect for what renews (2:15, 22:63, 14:25, 36:82), the passive that
hides the doer (4:28, 12:63), iltifat (1:5, 10:22), the nominal sentence with
no time in it (2:255, 112:2, 2:187), the emphatic future kept decades later
(12:15 → 12:89), definite against indefinite (94:6), fronting for exclusivity
(13:28, 2:4), the jussive binding a condition to its answer (65:3, 40:60), the
same verb denied and affirmed of one man (8:17), the dropped object (93:3),
and the one question in the Quran answered with no `قُلْ` (2:186).

The home page tadabbur section now names the feature and carries the Yusuf
pair as a second worked example.

### Where the tadabbur stands — 21 August 2026

| | |
|---|---|
| verses explained | 496 in 380 blocks, all 114 surahs |
| verse-to-verse links | 70, all two-way, none dangling |
| **verb-form notes** | **28 verses across 22 surahs** |
| still short of four verses in every surah | 87 |
| blocks with no cross-reference | 316 of 380 |

**The coverage work he asked for is not finished, and he should be told so
plainly.** 32 surahs still sit on two explained verses and 74 are under five.
Both axes grow the same way: write the entry, copy the Arabic out of
`js/quran-text.js`, run the quotation checker, run `./check-counts.sh`.

## THIRD ROUND, 23 August: the Mahdi, and the waiting

The owner's request, and the part of it that matters is right: nobody is
denying the Mahdi, but a habit has grown up beside the belief that is not part
of it — that the repair of this ummah is somebody else's job, arriving on a
date nobody knows, and that until then there is nothing to be done. **That is
in no narration.**

Split across three pages so nothing is said twice — see CLAUDE.md for which
half lives where.

**What is actually established, and it is one thing.** An army sent against a
man who has taken refuge at the Kaaba is swallowed at al-Bayda' — Sahih
Muslim, from Umm Salamah and from Hafsah. That text gives **no number**, names
**no country**, and **does not name the Mahdi**. Everything else — Abu Dawud
4282, 4285, 4286 and the rest — is outside the two Sahihs, accepted
collectively by Ibn Taymiyyah, Ibn Kathir, as-Suyuti and al-Albani, and graded
weak chain by chain by Ibn Khaldun. Both positions are named on the page.

**The argument the section is built on comes from the narrations, not against
them.** People go to him and pledge to him **while he is unwilling**; and in
Sahih Muslim, Isa descends to find the imam of the Muslims **already leading
the prayer**, and prays behind him. Both describe a community that is already
standing being given someone to lead it. So the question is not when he
arrives — it is what he would find here if he did.

Then: the Prophet ﷺ, whose supplication was answered, still dug the trench,
wore two coats of mail, hired a guide who was not yet a Muslim and signed a
treaty. "Tie it **and** rely" (at-Tirmidhi 2517). And the sapling hadith — at
the literal end of the world, plant it — cited by collection and grader and
**not by number**, because Musnad Ahmad cannot be machine-checked.

**Golden Age gained three sections**, all new rather than restatements:
`gc-consumer` (what is in your hand and who made it; oil is extracted, not
made; a consumer has no leverage), `gc-data` (foreign systems holding
citizens' records, servers abroad, the switch in someone else's hand, and the
individual at the terminal who can sell one sentence — with the House of
Wisdom as the precedent: take knowledge from everywhere, own the building),
and `gc-united` (one language across twenty-two states against twenty-four
languages in the EU; Sykes-Picot 1916; and English words dropped into Arabic
to sound advanced, answered with Ibn Majah 3949 — loving your people is not
tribalism, helping them upon wrongdoing is).

## FOURTH ROUND, 23 August: the end times properly, and the double standard

The owner's two complaints, both fair. First: a subject as central as the
Mahdi was missing, and the ten major signs were listed rather than explained.
Second: the double standard he sees every day — tell a woman dressed
immodestly to cover and you are told to leave the creation to their Creator,
but watch a practising Muslim slip and the same crowd has "hypocrite" ready.

**The Mahdi is in `MINOR_SIGNS` with `status: "disputed"`, and deliberately
NOT in `MAJOR_SIGNS`.** The ten are the ten named in one hadith in Sahih
Muslim and he is not among them; putting him there would make the page claim
something the text does not.

**Two narrations that were missing from the site entirely:**

* **Al-harj** — "a time will come when the killer will not know why he killed,
  and the one killed will not know why he was killed" (Sahih Muslim 7303). And
  when he ﷺ was asked what al-harj was, he answered by **turning his hand**,
  not with a word (Sahih al-Bukhari 85). It is written as a **condition, not
  an event**, which is why it carries no date — you cannot date the year a
  purpose went missing.
* **Declaring silk, wine and instruments lawful** (Sahih al-Bukhari 5590). The
  entry turns on the word *declaring*: not that people do these things, but
  that they move the line and then stand comfortably on the correct side of
  the new one.

**The nine major signs were deepened by ADDING points, never rewriting.** They
went from 1–3 points each to 3–6. Isa gained where he descends and that he
**refuses to lead the prayer**; Ya'juj gained the barrier's stated expiry
(18:98) and Lake Tiberias; the smoke gained **both** readings — Ibn Mas'ud's
(already happened, the famine over Quraysh) and Ibn Abbas's (still to come);
the Trumpet gained the two blasts of 39:68 and the one already holding it; the
fire gained that it **drives** people and travels with them; the Dajjal gained
the forty days with "estimate its measure", the ten verses of Al-Kahf, and
that Isa kills him.

**`SIGNS_INTRO.orderDetail` explains the numbering**, because the owner asked
why they are numbered 1 to 9. The answer on the page: it is a **reading order,
not a timetable**. What is fixed by text (the fire is last), what is strongly
indicated (Dajjal → Isa → Ya'juj, because the narrations sit inside each
other's stories), what nobody knows (where the smoke, the beast and the
landslides fall), and that **the Trumpet is numbered for reading but is not
one of the ten** — the ten are signs *before* the Hour; the Trumpet *is* the
Hour.

**`mis-double` — the double standard, four cards.**

1. `ms-db-notahadith` — **"Leave the creation to their Creator" is not a hadith
   and not a verse.** The actual instruction gives three **descending** levels
   — hand, tongue, heart — and the lowest is still obligatory, called the
   weakest of faith. There is no fourth level and silence is not on the list.
   The hand belongs to whoever has authority over the thing; for almost
   everyone the available level is the tongue.
2. `ms-db-how` — the part people skip. **Gently**: Allah sent Musa to
   **Pharaoh** with "speak to him a gentle word" (20:44), so nobody has a case
   for harshness with a Muslim who prays. **Privately**: ash-Shafi'i's line,
   and the reason it works — a person corrected in public defends the mistake
   to save face. **Without spying or suspicion**: 49:12 forbids all three in
   one verse. **Once, then leave**: "you are not over them a controller"
   (88:22). And start with yourself (2:44).
3. `ms-db-hypocrite` — the reverse, and the **heavier** sin. "Hypocrite" is a
   ruling on what is inside a person, and he ﷺ refused that at the hardest
   possible point: Usamah killed a man who said the shahadah with a spear over
   him, certain he was lying, and was asked **"did you open up his heart?"**
   If it was refused there it is refused about a Muslim who prays and errs.
   Say the act is wrong; never say the person is a hypocrite.
4. `ms-db-scale` — so is anything worth saying loudly? Yes, and the line is
   **scale, not anger**. Private sin → cover it. Public call to a wrong →
   answer the claim publicly, and only the claim. Mockery of the religion →
   **4:140**: leave the gathering until they change the subject — **withdraw
   your presence, not remove a person.** And the best jihad is a word of
   justice before a tyrant, so silence was never the safe default.

**A bug worth keeping in mind: `words` must be a superset of `must`.** "None of
my business" had been added to `must` only, which silently cost the match. An
invariant check now confirms it for every `mis-` topic. Battery of 18 questions
across all four outcomes, all correct.

## FIFTH ROUND, 23 August: the Golden Age carries the argument

Four changes, all on `js/golden-closing.js`, which is now **17 boxes**. The
order of the run matters and should not be shuffled:

`gc-behind` → **`gc-whytech`** → `gc-consumer` → `gc-data` → `gc-united` →
**`gc-waiting`** → `gc-return` → `gc-win`.

**1. `gc-waiting` — "They believed in the Mahdi too, and built all this
anyway."** The Guidance box argues the waiting from the **texts**; this one
argues it from the **record**, and no point appears in both. Four legs:

* The House of Wisdom generation held the same belief. Al-Bukhari died 870 and
  Muslim 875 — the end-times hadith were written down in the **same century**
  Baghdad was buying Greek manuscripts. **So the belief cannot be the cause of
  the paralysis: the belief was present, the paralysis was not.**
* The real test is the **length of project you will begin** — al-Qarawiyyin
  859 and still teaching, the waqf (nobody endows a hospital in perpetuity
  while expecting the world to end this decade), Ulugh Beg's catalogue.
* The claimants — Fatimid 909, Ibn Tumart c.1121, Muhammad Ahmad 1881, the
  Haram 1979 — stated **with the honest counterweight** that al-Azhar is
  Fatimid, 970, and still standing. The argument is not that they built
  nothing: it is that **the ordinary work survived and the claim expired in
  every case, without one exception in eleven hundred years.**
* **5:23–26**, used nowhere else on the site. The method is "enter by the gate
  AND rely on Allah" in one breath; the refusal is "go, you and your Lord, and
  fight; we are remaining right here"; and the sentence is **forty years of
  wandering** — a punishment that does not look like a punishment, it looks
  like ordinary life. Quote: Sahih Muslim 2664, the half nobody cites — "be
  keen on what benefits you, seek help from Allah, and do not be incapable."
  The Sunnah page already carries the first half of that same hadith, and the
  grading line says so.

**2. `gc-data` — the objection restated as SOVEREIGNTY, at the owner's
insistence.** It had been one buried sentence. It is now the headed statement
of the case: we are **not** against our own state collecting our information
— every state does it and must. The argument is **whose hands it ends up in**,
and there are two cases. On our ground, under our courts: inspectable,
correctable, switchable off, and whoever abuses it faces a judge with
authority over him — **acceptable, and the page says so plainly.** On another
country's ground: our courts do not reach it, our law does not bind the
readers, nothing can be audited or deleted or switched off, and the day their
interest and ours part it is available to be used against us — **not
acceptable, and no price makes it acceptable.** **Never edit this box back
into a general complaint about being watched.**

**3. `gc-united` — widened past the Arabs, at the owner's insistence.** The
twenty-two stay the headline case. Added after it: roughly **four in five
Muslims are not Arab**; the four largest Muslim populations (Indonesia,
Pakistan, India, Bangladesh) are all non-Arab; the **OIC is fifty-seven
states** across four continents and fails the same way. That widening makes
the argument **stronger** — one result under fifty-seven governments in dozens
of languages is not about being Arab, and it removes the excuse in every
direction. The splits are not only Arab against Arab either: Pakistan and
Bangladesh were one state until 1971. And **this page holds the proof**:
al-Bukhari from Bukhara, al-Khwarizmi from Khwarazm, al-Farabi from Farab, and
the foundational book of Arabic grammar written by **Sibawayh, a Persian**.
**The Golden Age was a Muslim achievement, not an Arab one.** The farewell
sermon is referenced, not restated — `js/golden-mirror.js` already carries it
above, for a different reason.

**4. `gc-whytech` — why a religion site discusses chips and servers.** Placed
**before** `gc-consumer` so it introduces the whole run. Its load-bearing
argument is **fard kifayah**, a word that had never appeared on the site: the
knowledge a community needs — medicine, agriculture, the crafts, calculation
— is a communal obligation, so **if nobody carries it every capable person in
the ummah is sinning**, not merely falling behind. Al-Ghazali argues it in the
Ihya with medicine as the example. Supporting it: the religious/worldly split
is inherited and not ours (**Ibn ash-Shatir was the muwaqqit of the Umayyad
Mosque** — the prayer times were the *reason* for the astronomy that matched
Copernicus); worship has always leaned on this (qiblah is spherical geometry,
and al-Khwarizmi's own preface says he wrote on algebra for inheritance,
legacies, partition and trade); and **8:60 with Sahih Muslim 1917**, where he
ﷺ recited "prepare whatever you are able of power" from the minbar and then
said three times **"indeed, the power is shooting"** — naming the decisive
capability of that century, not a permanent list.

**That hadith must never be quoted here without its frame**, which the section
itself carries: 8:61 commands peace the moment it is offered, it addresses a
**state's** capacity to protect its people, and it is not a permission for
individuals to fight. `js/tadabbur.js` uses 8:60 for a different purpose
(answering the "terrorism verse" claim through تُرهِبُون) and the two do not
overlap. The box closes on the balance deliberately — technology is not the
point, the Hereafter is; competence is part of how the trust is carried here.
**Keep that paragraph**; without it the section reads as worldly-first.

## Verification habits that earned their place this round

* **Slice Arabic fragments OUT OF the source and test containment.** Do not
  compare the page against a hand-typed escape. A 5:26 check failed on
  diacritic **order** (fatha before shadda vs after), which is invisible in a
  terminal, and the fragment was fine all along.
* **Positional insertion beats text anchors for Arabic.** `gc-data` and
  `gc-united` were edited by finding the nth paragraph break of a named field,
  because a hand-typed Arabic anchor missed for the same reason.
* **Search hadith text with alef-maqsura folded.** The archery narration was
  "missing" from Sahih Muslim until الرمى was folded to الرمي.
* **Write Python scripts with the file tool, not bash heredocs**, when the
  content carries Arabic or regex — a heredoc broke on an apostrophe this
  round and has mangled backslashes before.

## FIXED 30 December 2026 (f4393dd3c): golden.html showed both languages in ENGLISH mode

Every one of the 17 closing boxes renders its Arabic body underneath its
English body when the page is in English. The renderer marks the English half
`.en-only` but never marks the Arabic half `.ar-only` — the sibling class
proves the pair was intended. **This is pre-existing and page-wide, not from
this round.** Arabic mode is clean (0 leaks, verified live), so it does not
affect how the owner reads the site. Left alone because fixing it changes the
appearance of thirteen boxes he has already read; it is a one-class fix
whenever he wants it.

## Open work as of 23 August 2026

1. **Tadabbur coverage.** 87 verses short of four in every surah; 32 surahs
   still on two; 316 of 380 blocks carry no cross-reference. This is the bulk
   of what the owner keeps asking for and it is the slowest work on the site.
2. **The verb-form file has 28 entries.** Every surah could carry one.
3. **Only guidance.html and index.html's tadabbur block have been swept for
   Arabic-mode leaks.** judgement.html alone showed **62** on the last count —
   ref lines carrying prose, the same two-cause pattern as before. Run the
   audit on the other fifteen pages.
4. **golden.html's English-mode duplication**, above — owner's call.
5. Everything still open from PART 16.

## Where the content stands, 23 August 2026

* `js/misunderstood.js` — **8 sections, 37 cards**, plus the 5 method cards.
* `js/golden-closing.js` — **17 boxes**.
* `js/signs.js` — **9 major signs** (plus the Trumpet, numbered for reading
  only), the Mahdi and al-harj and the declaring-lawful hadith among the
  minor, and `orderDetail` explaining the numbering.
* `js/tadabbur-tense.js` — **28 entries across 22 surahs**.



---
---


<!-- ============================================================ -->
# PART 18 - 26 August 2026: Verify, the word lens, and the doors
<!-- ============================================================ -->

## The rule he set this session, and it now heads CLAUDE.md

> "when I mention any problem I am not just asking to fix this one sentence,
> I meant to fix the entire problem from the root."

He is right and it cost him several rounds. A reported bug is a SAMPLE of a
fault. Find what produced it, fix that, then test the CLASS with cases he did
not name. **And a battery that only checks whether an answer appeared is not
a test** - I reported "Ibn Majah 226" as a pass without reading hadith 226,
which is a different hadith entirely. He found that, not me.

## verify.html + js/verify.js - the authenticity checker

Paste or speak a forwarded text. It searches the Quran first, then everything
this site carries WITH its grading, then on request the two Sahihs and
separately the four Sunan and the Muwatta.

**Five rules, none of them softenable.** It never says *fabricated* - not
finding something proves only that we did not find it. Muslim is never cited
by number. A Sunan hit says plainly that being in the book does not make it
authentic. The Quran is searched first and answers loudest. It always names
what was searched.

**Three input shapes, three answers.** A quotation gets a verdict. A wording
that is not found gets the verdict plus WHAT IS ESTABLISHED on the same
subject, from the site's own graded content. **A QUESTION gets the site's
explanation and no verdict at all** - js/terms.js, js/scholars.js,
js/bidah.js and js/misunderstood.js are loaded and searched for exactly that.

### The matching, and every trap in it

* **TWO NORMALISERS, AND THEY ARE NOT INTERCHANGEABLE.** `vSkel` drops every
  weak letter - required for the exact matcher, because the Uthmani script
  spells the long a four ways. `vSkelWord` keeps the letters and folds the
  alef forms - required for anything working with WORDS. Using the
  match-level one for words turned الوطن into لطن and الإيمان into لمن, and
  every word-length rule was then measuring a crushed word.
* **Arabic PUNCTUATION was surviving the skeleton.** The comma, semicolon and
  ayah marks sit inside the Arabic Unicode block. The stored wording of
  al-Bukhari 1 has a comma and a forward does not, so every window spanning
  it failed at 0.00.
* **Sampling fixed windows cannot see a TRUNCATED quotation.** Replaced with
  a longest-common-run behind a cheap n-gram filter.
* **The run floor must be the shorter of claim and text**, or a short hadith
  behind a full isnad is rejected.
* **Formulaic wording carries no signal.** The bare salutation matched a
  hadith about the siwak at 0.60. Salutations and isnad openings are stripped.
* **A long shared run is not enough** - the WORDS of the shorter side must
  also be present. Without this "اطلبوا العلم ولو في الصين" was answered with
  Ibn Majah 226, sharing only طلب العلم, while الصين occurs nowhere in Ibn
  Majah. **He found this one.**
* **`keys` are the everyday words and were never being read.** The content
  guide in this repo says so explicitly. Reading them is what made ordinary
  language work at all.
* **df = 0 is ABSENCE, not distinctiveness.** "connections" occurs in no
  entry, scored maximum rarity, and pushed the bar above "family". The
  Guidance page had already documented this exact trap.
* **Rank by rarity, judged RELATIVE TO THE CLAIM.** An absolute bar cannot
  work: الجنة weighs 3.22, which sounds rare until the claim is about
  الأمهات at 5.52.
* **Performance:** the deep search took 8.8 SECONDS. Precompute each
  collection's skeleton once at load, and drive the n-gram scan from the
  claim with native indexOf. Now about 300ms across 15,000 hadith.

## js/wordlens.js - select any Arabic word, anywhere

On all 16 pages. Select a word (double-click, or long-press on a phone) and
get its meaning in modern Arabic and English, its source where the data has
one, and how many places in the Quran that wording occurs. It unifies
AR_GLOSSARY (65), TERMS (59) and every per-verse word study in the tadabbur
with its Al-Mufradat citation.

**Selection, not a click** - nothing in the DOM is modified, so reading,
copying and links are untouched and i18n.js can still walk the text nodes it
translates. A wrapper would have broken that.

**Two traps.** The tadabbur words open with alef wasla (U+0671), which sits
outside the plain letter range and was being deleted rather than folded, so
every one was unreachable. And الصراط needed a second looser key with the
long vowels dropped: folding the superscript alef to a letter instead would
have broken رحمن, which matches today precisely because it is dropped on
both sides.

## Home page: "ابدأ من حيث أنت" - eleven doors by SITUATION

index.html, section id="situations", immediately after the daily box. The nav
is organised the way the MATERIAL is organised; people arrive organised by
their LIFE. Nothing new was written - every door opens onto content that
already exists, and **every anchor was read out of the target page before the
link was written.** A checker confirms all eleven resolve.

Includes, at his request, **"لماذا لا ننتظر المهديّ ليُصلح كلَّ شيء؟"**
pointing at guidance.html#misunderstood.

## Guidance: the sixty-second answer, on all 8 misunderstood subjects

Each subject opens with a `say` block: two or three sentences the reader can
say aloud, the single strongest text under it with its reference, and a
button that copies both in whichever language is showing. The fields are
`say`, `sayAr`, `sayProof`, `sayProofAr`, `sayRef`, `sayRefAr`, on the
SECTION rather than the card.

The greater-jihad narration stays refused; the jihad answer uses al-Bukhari
3004 (ففيهما فجاهد), which is authentic and stronger. Every number used was
re-verified against the collection text first.

## Arabic sweep of the home page - 19 leaks down to 3

Never done before. All the same documented shape: an Arabic half with
dir="rtl" and no .ar-only, so the English beside it never hid. The recitation
cards (13), both photo bands (one had no Arabic heading at all), the
recitations subtitle, the ayah translation, and the hadith preview's title
and topic, which have NO Arabic twin in the data and are now hidden rather
than invented.

**The 3 that remain are his own published recitations** where only the
English field was filled in. Showing the English beats showing a blank;
filling titleAr / reciterAr in the dashboard switches them.

## THE NAV IS FULL

Adding "Verify" as the 14th link genuinely broke the bar. Measured live:
1474px needed against a 1480px breakpoint, and 1481px OVERFLOWED in English
while Arabic was fine at 1161px because its labels are shorter. **The
breakpoint is now 1500px**, re-verified at 1482 and 1520 in both languages.
.nav-wrap max-width 1560px is still the hard cap. **Do not add a 15th link
without re-measuring.**

## Traps added this session - do not reintroduce

* **A backslash-n written by a generator becomes a REAL newline and splits
  the literal.** It happened AGAIN, inside a join, and killed the entire
  inline script on guidance.html so nothing rendered at all. Use raw strings,
  or String.fromCharCode(10,10). The same heredoc route then broke this very
  handoff update, which is why it was written as a file.
* **Escape EVERY field, not one.** Escaping only sayProof put a bare quote
  into a JS string literal and took the whole data file down.
* **A bold marker only converts where a paragraph helper runs it.** The say
  block rendered its string directly and shipped literal asterisks until it
  was routed through misParas.
* **Single asterisks convert nowhere on this site.** 18 were found and fixed
  across signs.js, misunderstood.js and tadabbur.js.
* **A clipboard promise can REJECT** - swallowing it left a button that did
  nothing and said nothing. Fall back to the textarea method and report
  either way.
* **Check how the site already does a thing before inventing a class.** The
  Verify hero was jammed against the edge of the screen because .hero-inner
  does not exist in style.css; every other page uses .page-hero > .container.
* **INDENTATION IS LOAD-BEARING when splicing js/tadabbur.js.** A block's
  nested words[] and differ.views[] carry ref: and strength: fields of their
  own, so scanning for the first one put a links array inside a word object.
  It parsed as an error and cost 16 links.

## Open work as of 26 August 2026

1. The word lens only knows the ~124 words the data already explains.
   Growing that vocabulary is ordinary content work.
2. **judgement.html still leaks about 77 English strings in Arabic mode** -
   prose inside ref fields, the documented two-cause pattern. guidance.html
   and index.html are now clean; the other pages have not been swept.
3. Tadabbur: 496 verses in 380 blocks, 122 two-way links, 264 blocks with no
   cross-reference yet.
4. Everything still open from PART 17.


---
---


<!-- ============================================================ -->
# PART 19 - 26 August 2026: the sentence, not the word in it

## What he asked for

Two things, in one voice message. Check every search box on the site and
make sure the answers are correct and related rather than plausible-looking.
And then the rule that turned out to name a fault running through the whole
page:

> "make sure that when I am searching for something, it doesn't constitute
> only one word and then leave the whole sentence. Because, for example, if
> I say I love my mom, if it only concentrates on mom and leaves I love, the
> meaning can come out different or the opposite."

He is describing exactly what `verify.html` was doing, and he had not seen
the code.

## THE WORST BUG: a wrong hadith number under a Sahih grading

Pasting **"the best of you are those who are best to their families"** was
answered:

> ✅ This site carries this, and it is graded
> Teach your family and pray with them
> **Sahih al-Bukhari, Hadith 1129; Sunan Abu Dawud, Hadith 495**
> Sahih — established in the collections

Every part of that is wrong. al-Bukhari 1129 is Aisha on the night prayer in
Ramadan (rousing Ali and Fatimah — what the entry meant — is 1127; the entry
was corrected in September 2026); Abu Dawud 495 is the command to teach children
the prayer at seven. Neither carries those words. The wording is **خيركم
خيركم لأهله — at-Tirmidhi 3895 and Ibn Majah 1977**, and BOTH were read out
of the collection text before this note was written, not recalled. Worse:
**the site already carried it, correctly cited, in `HADITHS`** — and the
false answer had pushed the true one off the list.

**The cause is a distinction this page did not make.** For an ENGLISH claim,
a Sunnah practice is matched against its `detail` and a story against its
`story`. Those fields are **the site's own summary**, written here, often
bundling several practices and quoting a hadith in passing — while the `ref`
covers the entry as a whole. A run of text shared with a summary proves
nothing about the reference printed under it. The Arabic side never had this
fault: it matches `arabic`, which is the narration itself.

**Fixed by flagging prose.** A prose match is `prose: true`, is ranked below
every real narration, and gets `mentionCard` — a grey card that says the
words were found in a summary this site wrote, that the reference is for the
entry and not for those words, and not to forward them under it. The verdict
branch never sees it. The same claim now shows at-Tirmidhi 3895 with its own
grading in the related block.

**This is the "Ibn Majah 226" lesson for the third time.** A long shared run
is not proof, and *a battery that only records whether AN answer appeared is
not a test* — the answer has to be read.

## ONE WORD WAS SPEAKING FOR THE WHOLE SENTENCE

Four measured answers, all real, all from before this round:

| pasted | answered with | on the single word |
|---|---|---|
| الجنة تحت أقدام الأمهات | "Seeking knowledge is a path to Paradise" | الجنة |
| حب الوطن من الإيمان | "On seeing the new moon" | الإيمان |
| بر الوالدين واجب على كل مسلم | "Ghusl on Friday and cleanliness of the body" | واجب |
| I love my mom | "Loving for your brother what you love for yourself" | love |

**PART 18 records the mothers case as FIXED. It was not.** The relative bar
it describes is real, but the code deliberately excludes df = 0 words from
setting it — correctly, for "connections" — and الأمهات occurs nowhere in the
corpus, so the bar fell back to الجنة and every Paradise entry cleared it.
Two correct fixes cancelled each other and nobody re-ran the case.

### The five rules that were needed, and why three of them are not enough

1. **Whole words, never substrings.** `skel.indexOf(w)` is the trap this repo
   records four times (ولي in وليس, عينة in بعينه, ألم in بالمولد). Replaced
   with word sets plus prefix stripping.
2. **`V_GENERIC`, which this page did not have.** واجب, حرام, مسلم, "best",
   "way", "man" rank or classify a subject; they are never the subject. واجب
   is what answered a claim about honouring parents with ghusl on a Friday.
3. **Concepts in BOTH scripts.** The synonym map was English-only and did not
   even carry "mom" — the Guidance page's list has carried it all along, and
   the two were never compared. الأمهات now reaches أمّك without a root
   stemmer, because a named list of the subjects people actually forward
   needs no morphology.
4. **A fuller stopword list.** "even" answered "seek knowledge even if you
   have to go to china" with *do not waste water, even in wudu*; ولو answered
   the Arabic with *لا تحقرن جارة لجارتها ولو فرسن شاة*.
5. **The match must account for the sentence.** One shared concept counts
   only when it is the most distinctive one the claim has AND the entry's own
   title or `keys` say it is about it. Otherwise two are needed.

### Rank on what is SELECTIVE, not on how many words touched

Word rarity could not choose between النظافة and الإيمان — both sit in five
entries and both weigh 3.92 — so three entries about faith crowded out the
one about cleanliness. In English "kindness" (24 entries) outweighed "mother"
(9) and the hadith naming one's mother three times was dropped from a claim
whose subject was one's mother.

So weights are measured **over concepts, over the entries that actually hold
them**, in one pass at query time; and entries are ranked on the **strongest**
concept matched, with breadth only as a tiebreak.

### The df = 0 trap came back through the new door

The moment weights were measured over concepts, a concept **no entry holds**
scored the maximum again — الصين and أقدام at 5.73 — and the bar they set
shut out أمّك at 3.43, emptying the two cases the whole change existed to
fix. **An unheld concept sets no bar, but still counts toward `total`**, so
it still decides how much of the sentence a match must account for. That
half is the part that must never be thrown away.

### Where it landed

All four rows in the table above now answer with the hadith about the
mother, or honestly with nothing. Verified on the live URL, in both
languages: **الجنة تحت أقدام الأمهات → أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ
أُمُّكَ، ثُمَّ أَبُوكَ (البخاري 5971؛ مسلم 2548).**

## Also fixed

* **The Quran was re-skeletonised on every check.** 470ms of a ~480ms check
  was `vSearchQuran` rebuilding the skeletons of all 6,236 verses, twice
  over, every time. Precomputed once, lazily: **470ms → 197ms.** This file
  already recorded the identical lesson for the deep search.
* **`hadith.html` still had the Arabic substring trap live.** Searching ألم
  put "Men imitating women" at the top, because الم sits inside a longer word
  in it. Now whole-word with cached regexes, on both scripts. Its curated
  list is also ranked by word rarity, so "my mother is angry with me" leads
  with the hadith about the mother instead of tying it with three others.
* **The explanation block beside a verdict.** Pasting إنما الأعمال بالنيات
  matched al-Bukhari 1 exactly and was then followed by "wiping over socks
  instead of washing the feet". When something has already been identified,
  an explanation must be about the subject (`vSearchExplain(claim, strict)`).

## What was checked and found HEALTHY — do not re-audit blind

* **`search.html` (people).** "Ali" returns 3, not 17. Arabic multi-word
  works. Omar/Umar, Aisha/Aishah, Mohammed/Muhammad all return the same set.
  A situation sentence returns nothing and points at Guidance.
* **`sunnah.html`.** Filter search, results relevant in both scripts.
* **`guidance.html`.** **"I love my mom" already answered correctly** — "your
  mother, then your mother, then your mother". Its intent layer reads the
  sentence before scoring any word in it, which is precisely what Verify was
  missing. Self-harm, the music ruling, the misunderstood section, poverty
  and grief all still behave.
* **`quran.html`** has no search box of its own.

## Traps added this round — do not reintroduce

* **A one-letter Arabic prefix must leave a LONGER word behind than a
  three-letter one.** و ف ب ك ل are also ordinary letters: stripping the ف
  from فُتِحَت produced تحت, which then matched "الجنة تحت أقدام الأمهات" and
  answered a claim about mothers with the supplication after wudu. The
  determiners (ال and its compounds) are unambiguous and keep the looser rule.
* **الدَّين and الدِّين are one word once the vowels are dropped.** Neither may
  be folded into the debt concept or "الصلاة عماد الدين" is answered with
  entries about borrowing.
* **Plurals must be listed; there is no English stemmer here.** "families"
  could not reach "family", which is why the correctly-cited at-Tirmidhi 3895
  entry stayed hidden. "mothers" could not reach "mother".
* **Rebuilding a word set per entry per query** took a battery of 29 claims
  from milliseconds to 15.6 SECONDS. Precompute the index.
* **A coverage share cannot tell a subject from an incidental word.** "صلة
  الرحم تزيد في العمر" spends two thirds of its weight on تزيد and العمر, so
  requiring a share of the whole sentence threw away the one entry actually
  about صلة الرحم. Coverage is a backstop for MULTI-concept matches only.
* **Weigh the term that MATCHED, not the one that was typed.** "mom" occurs
  in no hadith and would score as the rarest word in the language.

## Open work after the first round (superseded — see the revised list at the end)

1. **28 of the 43 curated hadith in `HADITHS` have no `keys`.** The content
   guide says keys are how a natural question finds an entry, and both Verify
   and `hadith.html` read them. Measured consequence: an Arabic reader
   searching **النية** gets nothing, although al-Bukhari 1 is on the page.
   **CLOSED in the second round below.**
2. `الصلاة عماد الدين` and `حب الوطن من الإيمان` still return entries about
   prayer and about faith in general. Both claims name a subject the site has
   nothing on (عماد، الوطن), so this is honest breadth rather than a wrong
   answer — but a short line saying "the site has nothing on الوطن" would be
   better than three entries about faith.
3. `صلة الرحم تزيد في العمر` can surface "Omar wept at the marks of the mat",
   because العمر and عمر are the same word once the article is stripped. A
   homograph, not a matching fault.
4. Everything still open from PART 18, including the ~77 English strings
   still leaking in Arabic mode on `judgement.html`.

## SECOND ROUND, 26 August: keys on all 43 hadith, and the mirror-image fault

Item 1 of the open work above is now closed. **28 of the 43 entries in
`HADITHS` had no `keys`**, and the content guide in this repo says exactly
what they are for: *"the everyday words a person would actually type, in
both languages."* Both `js/verify.js` and `hadith.html` read them. The
measured cost: an Arabic reader searching **النية** got nothing at all,
although al-Bukhari 1 is on the page.

All 28 now carry a bilingual list. **Index terms only** — no `arabic`,
`text`, `ref`, `strength` or `narrator` was touched, and no number or
grading was altered or invented. Proved rather than asserted: the diff
removes 28 lines, every one a `strength:` that gained a trailing comma, each
value byte-identical to its replacement.

### The test was 56 natural sentences, not 56 keys

Two probes per entry, one in each language, **none of them a verbatim key** —
because a battery that feeds the index back to itself proves nothing:

| | first run | after |
|---|---|---|
| `hadith.html` | 51/56 | **56/56** — 44 at rank 1, 53 in the top 3 |
| `verify.html` | 51/56 | **54/56** |

The two on Verify that still "miss" return **the same wording from a
different entry** — من لا يرحم لا يرحم is carried by the story of al-Aqra'
ibn Habis as well, and the anger advice by "What to do when you become
angry". Correct answers; the assertion was matching a title.

**Every one of the five original misses was an INFLECTION, and neither
matcher stems anything.** "jealous" against a key of "jealousy"; "studying"
against "study"; أسكت against السكوت; and غضبي against الغضب — which is a
**suffix**, where the matcher strips prefixes only. So the possessive forms
people actually write about themselves are listed now: لساني، وقتي، قلبي،
مالي، أصدقائي، غضبي.

### THE MIRROR IMAGE OF THE FAULT THIS PART OPENED WITH

The probes then exposed the same fault running the other way. PART 19 above
is about one rare word choosing a wrong answer; this is one rare word
suppressing the right one.

    حق الجار عليك                             → NOTHING
    whoever relieves a believer of a hardship → NOTHING
    أحب لأخيك ما تحب لنفسك                    → NOTHING

**عليك — a pronoun — sits in two entries, and الجار in seven.** So عليك
weighed more, set `claimTop`, and the bar rose above the subject: the hadith
on the neighbour was refused outright. Same shape on "relieves" (one entry)
and on تحب.

**The fix is a definition of what a subject is.** A word that no entry
anywhere names in its own title or `keys` is vocabulary, not subject matter,
however rare it happens to be in the corpus. So `vClaimTop` lets only
concepts that at least one entry DECLARES set the bar, falling back to
whatever the corpus holds at all when the claim has none — a bar of zero
would admit everything. The attached pronouns (عليك، إليك، منك، بك، عندك…)
are stopwords now as well; they were simply missing.

### Two more, both found by measuring rather than reading

* **"faith" and "believer" were keyed onto the hadith on brotherhood and on
  the neighbour.** That is the GRAMMAR of those two — *"none of you truly
  believes until…"* — and not their subject, and it made every claim
  mentioning faith reach them. A key must name what the entry is ABOUT.
* **The kinship concept contained the phrase "صلة الرحم".** A phrase is
  indexed on each of its words, so صلة and الرحم became ONE concept and a
  claim naming both could never reach the two-concept gate. الأهل was in the
  same group and diluted it to twelve entries. **Words that merely co-occur
  are not synonyms.** Split into kinship and household: "صلة الرحم تزيد في
  العمر" now leads with the hadith on severing kinship instead of the one
  about being questioned on your lifespan.

### Traps added — do not reintroduce

* **A key must name the SUBJECT, not the wording.** Keying "faith" onto a
  hadith whose sentence merely contains the word made it match everything
  about faith.
* **Never put a multi-word phrase in a concept group beside its own words.**
  It collapses them into one concept and disables the two-concept gate.
* **Do not mix a specific subject with a broad one in one group** (صلة الرحم
  with الأهل). The broad word sets the count and the specific one loses all
  its weight.
* **A test that searches an entry by its own keys is not a test.** It proves
  the field is wired and nothing else. Use sentences.

## Open work as of 26 August 2026 — revised

1. ~~28 curated hadith without keys~~ — **DONE, this round.**
2. `الصلاة عماد الدين` and `حب الوطن من الإيمان` still answer with entries
   about prayer and about faith in general. Both name a subject the site has
   nothing on (عماد، الوطن). For the الإيمان ones this is arguably right —
   somebody checking "حب الوطن من الإيمان" is shown the authentic narrations
   of that exact shape, الحياء شعبة من الإيمان and أكمل المؤمنين إيمانا —
   but a line saying "the site has nothing on الوطن" would be better.
3. "kindness to your mother is the way to paradise" still leads with the
   entries on mercy; the hadith naming one's mother is third, not first.
4. Everything still open from PART 18, including the ~77 English strings
   still leaking in Arabic mode on `judgement.html`.


---
---


<!-- ============================================================ -->
# PART 20 - 28 August 2026: the pillars, and the zakat arithmetic

## The gap, and it was the largest one on the site

A site called **IslamBasics** carried no account of the five pillars. Not a
card, not a line. It had 496 explained verses, 187 Sunnah practices, 41
Golden Age figures and a hadith authenticity checker — and nothing that told
a reader what Islam is built on. `js/pillars.js` + `guidance.html#pillars`
and `#zakat` close it.

**What is there now:** five cards for the pillars of Islam, six for the
pillars of faith, one for ihsan, and a zakat section that shows the sums.

## HE ASKED ME TO CHECK THE ZAKAT ANSWER, AND HE HAD TWO THINGS WRONG

His words: *"two percent of what you get. I'm not sure in a year or in a
month that you should actually search because I want to know the answer."*
He was right to ask. Both halves were wrong, and correcting them is why the
zakat section is the length it is.

* **The rate is 2.5%, not 2%.** Abu Dawud 1573: two hundred dirhams held a
  year owe **five dirhams**; twenty dinars owe **half a dinar**. Both are
  exactly one fortieth — ربع العشر.
* **It is yearly, not monthly, and it is not a slice of a salary.** The same
  hadith: *"وليس في مالٍ زكاةٌ حتى يحول عليه الحول"*.

So his own example is answered on the page, in his own numbers:

| he asked | the page answers |
|---|---|
| "10,000 a month — do I give 200 every month?" | No, on both counts. Wait for the year, look at what you are STILL HOLDING; if that is 30,000, give **750** once. |
| "100,000 held a year, never paid" | 2.5% = **2,500** — not 2,000, which is the 2% figure. |
| "three years missed" | Year by year on a falling balance: 2,500 + 2,437.50 + 2,376.56 ≈ **7,314**. |

## EVERY PROOF WAS READ BEFORE IT WAS QUOTED

Not one number was recalled. Each collection was fetched and **searched by
wording**, and the matn copied out of the record: al-Bukhari **8** (the five
pillars), **38** (fasting forgiven), **1395** (Mu'adh — five prayers, and
charity taken from the rich for the poor), **1405** (the nisab), **1503**
(zakat al-Fitr), **1773** (the accepted Hajj), **5352** (أنفق يا ابن آدم),
Abu Dawud **1573** (the rate and the year), and the hadith of Jibril in
**Muslim's Book of Faith**. Verses came from this site's own
`js/quran-text.js`.

**One thing the search caught that memory would not have.** The six pillars
of faith are usually cited to the hadith of Jibril — but **al-Bukhari 50's
version lists five and mentions neither the books nor al-qadar**. The six-item
wording is Muslim's. The page says so in a note, and cites Muslim. Muslim is
given **by book with no number**, per the standing rule that the machine
editions' numbering is sequential.

## Beyond what he listed

He named four of the five and asked for "other points that I didn't mention".
Added: **fasting Ramadan** (missing from the five he listed), **ihsan** as
the third level, the **eight categories** of 9:60, **three things zakat may
not be spent on** (your own parents or children, the rich, and building —
with the "في سبيل الله" disagreement stated honestly), **seven texts** on what
giving is promised, and **zakat al-Fitr**, kept deliberately separate because
it is constantly confused with zakat on savings.

**The qadar card carries the correction people most need**: it is a comfort
AFTER something has happened and cannot be changed, never an excuse BEFORE
acting. "It was written, so I stole" is not what the pillar means.

## THE SEARCH — which is what he actually asked for

*"I don't want for me to put one word and then it doesn't give me the answer
that I want."* Ten topics in `GUIDANCE_TOPICS` route a plain question to an
authored answer, and **every answer is built from `js/pillars.js`** rather
than restated in the page, so the two cannot drift.

Measured on **26 everyday questions, both languages: 26/26 land.** The first
run was 22/26, and every miss was a phrasing the word lists did not carry:

* `كيف أدخل في الإسلام؟` — the list held "أدخل الإسلام", and a person writes
  **في** in the middle. Phrases are matched as substrings, so the exact shape
  has to be listed.
* `how do I become a muslim` — "become muslim" does not match "become **a**
  muslim".
* `عندي مائة ألف ولم أزكِّ منها` — the gate wanted the noun الزكاة; the
  sentence has only the **verb**.
* `if everything is written why should I try` — the objection is essentially
  never phrased with the word qadar.

`I have savings do I owe anything` also answers now, with no technical word
in it anywhere.

**`pl-salah` and `pl-iman` carry `need: 2` on purpose.** الصلاة and الإيمان
are among the commonest words on the page; with `need: 1` they would have
stolen every prayer question from the rulings written for them. Verified:
"I missed years of prayers" and "ما حكم صلاة المسافر؟" still reach their own
rulings, and self-harm, music, riba, bid'ah and "I love my mom" are all
unchanged.

## Traps added this round

* **The markup pair caught me too.** The zakat list helper printed bare
  English beside an Arabic span with no `.en-only` — **36 English strings
  still showing in Arabic mode**, the exact shape this repo documents as its
  commonest defect. Sweep your OWN new section before claiming it is
  bilingual; the section now measures zero.
* **The HTML document is not cache-busted by `?v=`.** The stamps cover CSS
  and JS only, so a new `<script>` tag added to a page will not appear until
  the document itself is reloaded past the cache. Ten minutes went into
  "PILLARS is undefined" when the tag was on disk the whole time. Add a
  throwaway query string when testing locally.
* **Order in `GUIDANCE_TOPICS` breaks ties, so the narrower topic goes
  first** — `pl-fitr` before `pl-zakat`, or a question about the fitrah is
  answered with the arithmetic for savings.
* **Do not cite the six pillars of faith to al-Bukhari 50.** That version has
  five and omits the books and the decree.

## Open work as of 28 August 2026

1. The zakat nisab is given in grams (85g gold / 595g silver) with a note
   that these are the scholars' conversion of the hadith's weights and shift
   between sources. A live gold price would make the page calculate the
   threshold itself, but it would need a network call and this site works
   without one — so it stays a note.
2. Gold jewellery a woman wears is stated as a genuine disagreement without
   naming which scholars hold which side. That is thinner than the treatment
   the music ruling gets, and could be written up properly in `FIQH_RULINGS`.
3. ~~Nothing links to the new section from the home page doors~~ — **DONE,
   see the round below.**
4. Everything still open from PART 19, including the ~77 English strings
   still leaking in Arabic mode on `judgement.html`.

## SECOND ROUND, 28 August: the doors, and what testing them exposed

Three doors added to `index.html#situations`, taking it from eleven to
fourteen. Only three, and the reasoning is worth keeping: a door has to name
a situation somebody is actually IN. Nothing on the home page said what Islam
is built on, nothing said anything about money, and nothing answered the
fatalism objection — which is NOT the Mahdi door beside it, that one being
about waiting for a rescuer rather than about whether effort counts.

**A fourth was considered and dropped.** "I want to start praying" would sit
beside the existing "I want to get my prayer right" and make the reader
choose between two prayer doors for no gain. The pillars page carries the
prayer card anyway and links on to the missed-years ruling.

All fourteen anchors were resolved in the RENDERED DOM before the links were
written, per the rule PART 18 set. The nav was not touched — it is full at
fourteen and these are doors inside a page.

### A DANGLING LINK THAT WAS ALREADY LIVE

`js/verify.js` sent every glossary hit to **`guidance.html#terms`**, and
`getElementById("terms")` returns **null** — the glossary is rendered by
`termsBox()` INSIDE the rulings cards and has no section of its own. So a
reader who asked Verify "ما هي البدعة؟" and clicked through landed at the top
of a very long page. It points at `#rulings` now. Introduced in PART 18,
found only because the doors were checked properly.

### AND A MISREADING, RECORDED BECAUSE IT WILL HAPPEN AGAIN

`guidance.html#pm-qadar` was measured at `scrollY: 0` and called a broken
anchor. **That reading was wrong.** The preview pane does not scroll at all —
`window.scrollTo(0, 5000)` also leaves `scrollY` at 0, and so does a manual
`scrollIntoView()`. Nothing about the anchor was demonstrated.

**In this pane, `scrollY` proves nothing.** Anything about scrolling,
sticky positioning or viewport arithmetic has to be checked on a real device.
The guarded `load` handler added alongside is a safety net for hashes naming
JS-rendered anchors; what is verified is that it fires, resolves the id and
calls `scrollIntoView`, and stays silent with no hash — `window.__iitwHashJump`
records it. Whether the browser needed the help is untested.


---
---


<!-- ============================================================ -->
# PART 21 - 29 August 2026: the basics, the dialects, and the phone

## THE TEST CAME FIRST, AND IT FAILED

Twenty questions typed the way people actually type them. **The page answered
five.** Several answers were not merely unhelpful, they were wrong:

| typed | answered with |
|---|---|
| how much money do i give to poor people every year | **bank interest** |
| what do muslims actually believe in | wanting good for your neighbour |
| i did something really bad can i be forgiven | **alcohol and drugs** |
| كم لازم اطلع فلوس للفقراء | the tasbih after prayer |
| ايه اللي المسلم لازم يعمله | Ayat al-Kursi |

Four found nothing at all: `ازاي اتوضأ`, `هل الخمر حرام`, `اكل لحم الخنزير
حرام`, "how do i say sorry to god".

**Two separate causes, and it is worth keeping them apart.** Half was
CONTENT the site did not have. Half was SEARCH that only understood فصحى.

## `js/basics.js` — 23 cards, six sections, TWO LEVELS

He asked for this in these words: *"the basics should be added, and the
medium level also should be added, and divided. So it's easier to find if I
need it."* So the levels are tabs, one at a time, and the chosen tab is
remembered in localStorage.

**Start here** — purification (why you wash, the steps from 5:6, what breaks
it and what does not, ghusl, tayammum) · halal and haram (the short list of
forbidden food, alcohol and everything that intoxicates, where your money
comes from) · who Allah is (why you are here, al-Ikhlas, the one sin not
forgiven, He is near and needs no middleman) · turning back (however bad it
was, what repentance actually requires, deeds exchanged not erased, everyone
errs, sayyid al-istighfar).

**When you're ready for more** — how anyone knows this (two sources and they
are not equal, what sahih and da'if actually mean, why scholars differ) ·
the work of the heart (sincerity, taqwa, the good life).

Cards are drawn by `plCard`, the same renderer `js/pillars.js` uses, so the
two cannot drift into looking like different sites.

**Every proof read out of the record**: al-Bukhari 71, 2856, 4497, 6306,
6954; Muslim's Books of Purification, Drinks, Zakat and Repentance; Ibn Majah
4250 and 4251; at-Tirmidhi 2499. That last one carries at-Tirmidhi's own
**غريب** on it and the card says so rather than borrowing a grading from
somewhere else. Verses from `js/quran-text.js`. Muslim by book, never by
number.

## ARABIC IS NOT ONE LANGUAGE IN A SEARCH BOX

His instruction, and it is the right one: *"don't forget the Arabic accents
from, like, Iraq, maybe from Morocco. From the east to the west … some words
are not understandable in Iraq for Moroccan people, and the opposite's the
same."*

`IITW_DIALECT` folds dialect onto the standard word **before anything is
scored**, written in the form `normalize()` produces:

| | what | how | why | want | now |
|---|---|---|---|---|---|
| عراقي | شنو | شلون | ليش | أريد | هسه |
| شامي | شو | كيف | ليش | بدي | هلق |
| مصري | ايه | ازاي | ليه | عايز | دلوقتي |
| خليجي | وش | كيف | ليش | أبغى | الحين |
| مغربي | آش، شنو | كيفاش | علاش | بغيت | دابا |
| تونسي | شنوة | كيفاش | علاش | نحب | توا |

**THREE HOMOGRAPHS ARE DELIBERATELY NOT FOLDED**, and they must stay that
way: **مال** (Iraqi "belonging to", and the word for MONEY — folding it would
break every zakat question), **حق** (Gulf "belonging to", and "right"), and
**ماشي** ("not" in Morocco, "walking" and "fine" further east). A wrong fold
is worse than a missing one.

## THE BRANCH WHERE A MISS IS NOT AN INCONVENIENCE

**`بدي موت حالي` — Levantine, and one of the commonest ways it is really
written — fell straight through to the ordinary scorer.** So did `بغيت
نموت`, `عايز اموت`, `أبغى أموت`.

The self-harm patterns now carry the dialect forms, including the regional
word for oneself: **حالي** in the Levant, **راسي** in Morocco, **نفسي** and
**روحي** elsewhere. The existing rule stands and must: **phrases only, never
single words** — موت on its own still never fires it.

Measured: 13/13 caught across dialects, and **zero false positives** on
"مات أبي وأنا حزين جدا", "what happens after death", "كيف أصلي على الميت".

## A ONE-LINE ROOT FAULT THE BATTERY FOUND

A `must` word gated a topic OPEN and then counted **zero** toward its hit
total, because only `words` was counted. So a sentence could pass the gate
and score nothing. **Eight of thirty failures came from that one line.**
`must` now counts toward hits as well.

**Measured end state: 36/36** across English, Egyptian, Iraqi, Levantine,
Gulf, Moroccan and Tunisian. Regression-checked: self-harm, music, missed
prayers, the traveller's prayer, riba, bid'ah, the pillars and "I love my
mom" all answer exactly as before.

## THE HOME PAGE — AND A MEASUREMENT I GOT WRONG

**I reported the page at 42,403px / 53 phone screens and put that number in
front of him before he chose what to do about it. It was wrong.** That
reading was taken at a zero-width viewport, which is an artifact and not a
page. The real figures:

    375 x 812  (phone)    27,235px   34 screens
    1280 x 800 (desktop)  14,606px   18 screens

So desktop was already near the target and **the problem was mobile only** —
and it was SPACE, not content: the same cards stacked one per row with
desktop padding, and 60-80px of air between every section.

Fixed in CSS alone. Browse-y grids (the mosque gallery, the recitations) go
two-up on a phone; card chrome tightens; section rhythm drops to 34px.

**AND THE FIGURES WERE MEASURED TWICE, BECAUSE THE FIRST SET WAS ALSO WRONG.**
A local reading gave 27,235 → 19,073px and I reported it. It was taken before
the web fonts (Amiri, Poppins) had finished loading, so BOTH sides were short.
The honest measurement is an A/B on the deployed page at one moment, with the
block enabled and then disabled through the CSSOM:

    without this block   31,816px   39 phone screens
    with it              23,857px   29 phone screens
    saved                 7,959px   ten screens

Desktop, at 1280x800: 16,353px, twenty screens. No horizontal overflow at
375px. The doors begin about two screens in.

**The lesson, for the third time in three days: assert the conditions before
quoting a number.** A page height needs its viewport AND its fonts settled,
and the only trustworthy before/after is one measured on the same page in the
same second — not a local reading against a remembered one.

**The duplication was named rather than merged.** Two navigation grids sat
together with nothing to say why there were two. They are not duplicates —
one is by what is HAPPENING to you, the other by what the MATERIAL is — but
"Quick Access" describes a mechanism, so the pair read as a mistake. Renamed
to "Or browse by subject" with a subtitle stating the distinction. Merging
them was approved but NOT done: on measuring, the subject grid is the only
route on the home page to Prophets, Companions, Hadith, Sunnah, Stories and
Courses, so merging would have cost navigation to six pages to save ~2,000px.

## Traps added this round — do not reintroduce

* **`i18n.js` keys on the exact English string.** Change a sentence in
  `index.html` without changing its key and the Arabic silently disappears —
  which is this site's commonest defect, arriving by a new door. Both files
  move together, always.
* **`scrollHeight` at a zero-width viewport is meaningless.** Always assert
  the viewport before quoting a page height, and quote both phone and desktop
  — they differ by a factor of two here.
* **The language is remembered in localStorage**, so a page may already be in
  Arabic when a test opens it, and clicking the toggle then switches it to
  ENGLISH. Read `document.documentElement.className` before sweeping for
  leaks; do not assume a click means Arabic. This produced a false "i18n.js
  is broken" reading that cost a diagnostic round.
* **A `must` entry must also count as a hit**, or the gate opens onto zero.
* **List every person of an Arabic verb.** `iitwHasWord` strips ال و ف ب ك ل
  but NOT the imperfect prefixes ا ن ي ت, and it must not — stripping ن from
  نور leaves ور. So اتوضأ, نتوضأ, يتوضأ and تتوضأ are all listed.

## Open work as of 29 August 2026

1. The site now has purification, halal/haram, tawheed, repentance, the
   sources and the heart — but **not** marriage and family rights,
   inheritance, business contracts beyond riba, or the fiqh of prayer beyond
   what is in `#worship` and `#rulings`. Those are the obvious next tier.
2. The dialect map is one flat word list. It handles the question words,
   the verbs of wanting and the common nouns; it does not handle Maghrebi
   negation circumfixes (ما...ش) or Gulf/Iraqi verb morphology.
3. `js/basics.js` items carry `keys` that nothing currently reads — the
   routing is done by `GUIDANCE_TOPICS`. Wiring the cards into a scored
   search as well would let a question reach a card no topic names.
4. Everything still open from PART 20.


---
---


<!-- ============================================================ -->
# PART 22 - 29 August 2026: morals, and the complaint turned around

## THE ARGUMENT IS HIS, AND IT IS WHY THE SECTION IS WORTH HAVING

He asked for a section on morals and their decline. What makes it more than
one more complaint about the young is the framing he gave with it:

> "the generation you are mocking is actually a generation that came from
> under your hand. So that's a problem that you created."

That is an **accountability inversion**, and it governs the whole file. Every
card is addressed to somebody RESPONSIBLE — a parent, a man with eyes, a
person in a house — and never to a victim of somebody else's choices. The
closing line says so outright: if it reads as an accusation against someone
else, it has been read backwards.

## `js/morals.js` — 12 cards, four groups, at `guidance.html#morals`

| group | cards |
|---|---|
| the complaint turned around | you raised them (al-Bukhari 893) · no child is born like this (1385) · and it compounds, which is why it feels faster each decade |
| what forms a person | a child raised inside a fight (66:6, 30:21) · what one father said to his son (Luqman 31:17-19) · when shame goes (3484, 6117) |
| where the line is | it begins with the MEN (24:30 before 24:31) · the verse forbids the road (17:32) · speech stays inside its reason · the double standard, both ways |
| where it ends, and stops | a standard that moves every decade · it stops in one house (25:74) |

## THE ORDER IN THE THIRD GROUP IS LOAD-BEARING

He said a great deal about women. He also said, in the same message: *"both
sides are responsible. No side is a hundred percent responsible, and no side
is a hundred percent right."*

So that group **opens with the men**, because that is the Quran's own order —
24:30 to the believing men, and 24:31 to the believing women after it. It
makes "she was dressed like that" answerable in one line: your instruction
arrived first and was not conditional on her. A section that reversed the
order would be both less true to the text and less true to what he asked for.

The double-standard card exists for the same reason and cuts both ways: a man
known for talking to many women is called charming, a woman known for the
same is called something else. One rule, addressed to both.

## AND IT SAYS WHICH PART IS TEXT AND WHICH IS APPLICATION

Being alone with a non-mahram is an **explicit hadith** (al-Bukhari 5233,
and at-Tirmidhi 1171 for the "third of them is Shaytan" wording). "Keep the
conversation inside its reason — the task, the assignment, the matter at
hand" is the **scholars' application** of that and of 33:32.

The card carries a note saying which is which. **Dressing an application up
as a verse is the one thing this site does not do**, and a section with
opinions this firm is exactly where it would be tempting.

## NOT WRITTEN TWICE — he asked for this explicitly

`js/golden-mirror.js` already carried the CIVILISATIONAL half: the West's own
published figures on loneliness (`gm-loneliness`), family and marriage
(`gm-family`), drugs (`gm-drugs`), the assumption of inferiority
(`gm-inferiority`), and the word people think makes them a man
(`gm-grownup`). **None of that is repeated in morals.js.**

What that page lacked was the JOIN. It shows a destination and never says by
what machinery the same thing arrives here, in a house, to one child. One
new entry — `gm-home` — is that hinge, and it is short on purpose: its whole
job is to state the mechanism in a paragraph and hand the reader over.

## What he asked for that is deliberately NOT there

He described where the trajectory ends, then said: *"I mean, don't put this,
but you can give this idea."* So `mo-direction` makes the argument by the
SHAPE of the road instead — a line that only ever moves in one direction is
not being debated, it is being carried, and you can tell where a road goes
from which way it slopes without walking to the end of it. The explicit image
is not on the page and should not be added.

## Search

Eight topics route the plain questions, and they are the narrowest on the
page so they sit ahead of the pillars and the basics — "can I talk to a girl
in my class" must not be answered with the five pillars.

**Measured 20/20** across English and five dialects, including `ليش جيل اليوم
ما عنده اخلاق`, `علاش الناس كلهم يسبو`, `زميلتي في الشغل اتكلم معاها`.
Regression 12/12. Arabic sweep of all four Guidance sections clean but for
the two deliberate scholar domains.

**Three misses the battery caught**, all the same shape as ever: "why is it
different for men and women" (the list had "for women"), "where is society
heading" (had "where is this going"), and `أبي وأمي يتشاجرون` — the list had
the DUAL يتشاجران and people write the PLURAL.

## Open work as of 29 August 2026

1. The morals section covers the home, the gaze and speech between the sexes.
   It does not cover marriage itself — the rights each spouse owes, what a
   nikah actually requires, or divorce. That is the obvious next tier and it
   is the other half of "the family is the core".
2. `mo-loop` (the compounding chain) makes an argument about how decline
   accelerates. It carries no text, because it is reasoning rather than a
   narration — which is correct, but it means it is the one card on the page
   whose weight rests on the argument alone.
3. Everything still open from PART 21.

---

# PART 23 - Judging by what, envy, marriage; and two live search bugs

*Added 29 August 2026, after PART 22.*

## What he asked for

Three things, in one message, and the third one at great length.

1. **Marriage, agreements "and some other things."** This was already recorded
   as the largest content gap in PART 22's open work.
2. **"Give me an argument away from religion."** His reply to it is the whole
   section and it is not a defence, it is a return question: *"If I give you an
   argument away from religion, what are we going to give our judgements from?"*
   He then walked the candidates himself - culture, traditions, morals,
   humanity, the kindness of people's hearts, your own heart, desire - and gave
   the orphan-sister example for the last two.
3. **"The moral destruction starts with one sentence: what will I get advantage
   if I help you?"** And underneath it, at much greater length and with much
   more heat, envy. He spoke about envy for more than half the message.

He also said, for the second time, **not to write the same words twice** across
the Guidance page, the Golden Age page and the Judgement page.

## What shipped

| Where | What |
|---|---|
| `js/marriage.js` -> `guidance.html#marriage` | 13 cards, 5 groups |
| `js/standard.js` -> `guidance.html#standard` | 11 cards, 3 groups |
| `js/hearts.js` -> `guidance.html#hearts` | 12 cards, 2 groups |
| `js/golden-mirror.js` | `gm-pulldown`, `gm-noruler` - two hinges, nothing repeated |
| `js/judgement.js` | one paragraph on the `j-rights` note. No new section - see below |

Page order on Guidance is deliberate: pillars, zakat, basics, **marriage**,
**standard**, morals, **hearts**, rulings. `standard` sits BEFORE `morals`
because "morals are declining" is not a claim you can even state until you
have said what you are measuring against.

## THE JUDGEMENT PAGE DID NOT NEED A SECTION, and that was the right answer

He said "and the judgment day if it needs one." It did not. `j-rights` already
carried the bankrupt one - the man who arrives with prayer and fasting and
leaves with nothing because of what he took from people - and `j-alone` already
carried 26:89, the sound heart. **Both endgames were on that page before either
new section existed.** Writing them again is exactly what he told me not to do.

What was missing was the JOIN: the page said settle your debts and never said
where the debts come from. One paragraph on the existing note names it - almost
nothing on that list started as an act, it started as something in the chest -
and hands the reader to `#hearts`.

**The general rule this is an instance of:** when he asks for a subject on a
page, check what that page already carries before adding anything. The answer
is sometimes a sentence, not a section.

## Two bugs in the search that was ALREADY LIVE

Both found by running a battery for the new sections, not by reading code.
Both are the failure he described in his own words in the very first session:
one word deciding an answer the whole sentence contradicts.

### 1. `stem()` collapsed short content words onto stop words

The suffix stripper had no minimum stem length:

```
beer -> be      weed -> we      hers -> h
is   -> i       was  -> wa      betting -> bett   better -> bett
```

`beer`, `weed` and `betting` are all `must` entries on the drinks-and-gambling
topic. So **"i cant be happy when my friend succeeds" was answered with the
ruling on alcohol**, and so was **"i want to be a better muslim"**, and so was
any sentence containing the word "we". Measured on the live page.

Rewritten with four rules:

- three characters must survive a strip;
- **`-er` and `-ers` are never stripped** - they are where most of the damage
  came from (other->oth, mother->moth, under->und, never->nev, answer->answ)
  and the plain `-s` rule already gives prayers->prayer, which is the form the
  lists hold;
- a shorter suffix is tried before giving up (eyes cut at `-es` leaves "ey",
  below the floor, so it falls through to `-s` and leaves "eye");
- Porter's undoubling, **excluding ll, ss, zz and ff**. I got this wrong on the
  first pass and included `l`, which made `kills` and `killing` stem to "kil"
  while `kill` stayed "kill" - the three forms of the commonest verb in the
  self-harm gate stopped matching each other. Caught by re-running the battery.

**`sunnah.html` carried its own one-line copy of the same stemmer and got the
same fix.** Two stemmers that disagree is how one search starts contradicting
the other on the same sentence.

### 2. A generic word could open a `must` gate on its own

`للناس` gated `bs-ikhlas`, so a Moroccan asking why people envy each other was
answered with the section on sincerity, on the strength of the word "people".
`js/verify.js` has carried exactly this guard (`V_GENERIC`) since PART 19; the
Guidance matcher never got it. There is now an `IITW_GENERIC` set, and a gate
needs at least one non-generic entry to open. Generic words still count toward
`hits` once it is open - weak evidence, not no evidence.

## `must` PHRASES MUST BE SHORT

A multi-word `must` is matched as a **substring of the whole query**, so
`"how to choose a wife"` does not match `"how do i choose a wife"` - the
question frame around the subject changed and the gate closed. Six of the new
topics failed this way on the first run.

The fix is never more phrasings. It is **the shortest fragment that still names
the subject**: `"choose a wife"`, `"mahr"`, `"afford to marry"`,
`"without the quran"`, `"marriage contract"`.

## Dialect: verbs, finally - but only by hand

`IITW_DIALECT` folded question words and subject nouns and no verbs, so `نطلق`
(Moroccan "I divorce") and `كايحسدو` ("they envy") reached nothing at all on a
page that now has sections on both.

**Verb-prefix stripping cannot be generalised.** `iitwArStrip` removes NOMINAL
prefixes only and must never be taught to remove ي ت ن, because `نساء` would
become `ساء` and `يوم` would become `وم`. So the high-frequency forms are folded
as whole words: نطلق، نتزوج، نتجوز، كايحسدو، كيحسد، نحسد، يسبو، يشتم، نساعد،
نفرح، نختار، نحتاج، عارف. Explicit, and unable to damage anything not listed -
the same reason مال and حق and ماشي are still deliberately absent.

**Fold onto the form the topic actually lists.** I first folded `كايحسدو` to
`يحسدون`, which no topic carried, so it still matched nothing. Folding it to the
bare root `حسد` fixed it. A fold that lands on a word no list holds is a fold
that did nothing.

## A badge that was never printing

`rank` on a GOLDEN_MIRROR entry is a **key into `GL_RANK`**, not a sentence.
Eight entries carried `rank: "reasoning"`, which was not a key, so `glBadge`
returned `""` and eight cards sat unlabelled on a page where every sourced card
wears a badge. (`gm-home`, added in PART 22, carried a whole sentence there and
behaved the same way.) `reasoning` is now a real key - "Reasoning from what is
above - no new claim" - and all 21 entries say what kind of claim they are.

## Two gradings corrected while sourcing

- **"If one whose religion and character please you proposes, marry him"** is
  almost always quoted as at-Tirmidhi **1084**. At-Tirmidhi himself records
  that its narrator was contradicted, that al-Layth's mursal version is more
  likely, and that **al-Bukhari did not consider that wording preserved**. The
  site cites **1085** instead - the Abu Hatim al-Muzani wording at-Tirmidhi
  graded hasan gharib - and the card says why.
- **"The most hated permitted thing to Allah is divorce"** (Ibn Majah 2018) and
  **"envy eats good deeds as fire eats wood"** (Abu Dawud 4903) are both outside
  the two Sahihs with criticised chains. Both cards say so, and then make the
  same point from what is authentic. Neither is needed.

## Content decisions worth keeping

- **`standard` opens by turning the question around, not by defending.** The
  person asking is not being stupid; he is assuming what almost everyone
  assumes. Every card gives the alternative its strongest form before showing
  where it moves.
- **`standard` ends by conceding what is true.** Islam does not say the
  conscience is worthless - Muslim's Book of Virtue makes the heart's unease a
  sign of sin. Leaving that out would win the argument by hiding evidence.
- **`hearts` refuses to make envy a scoreboard.** He said envy is worse among
  women. `hs-coat`/`hs-list` gives that observation its real content - it wears
  a different coat in different rooms, and the male form is named as fully as
  the female one - and then says turning it into a competition is just the
  disease in a new form. That is his own rule from PART 22 ("no side is a
  hundred percent right") applied, not a softening.
- **The West comparison is on the Golden Age page and nowhere else.** "They
  lift the one who rises, we wait for him to fall" is a civilisational claim,
  so it is `gm-pulldown`, and `#hearts` links to it rather than repeating it.
- **`marriage` says where the madhhabs differ.** The wali is a condition to the
  majority and not to the Hanafis for an adult woman. Closing a difference the
  scholars kept open for twelve centuries is not this site's job.
- **The mahr card is blunt on purpose.** It is hers, not her father's, and not
  a price - because the practice in several of our countries contradicts 4:4
  outright.

## Measured

- **37/37** on the new sections across English, MSA and five dialects
  (Iraqi, Levantine, Egyptian, Gulf, Moroccan).
- **21/21** regression over wudu, drinks, food, repentance, zakat, prayer, the
  pillars and the morals section.
- **5/5** self-harm, English and dialect.
- **Zero** English strings leaking in Arabic mode across all four Guidance
  sections.
- Zero console errors, zero dangling anchors, zero literal `**`, zero
  `undefined`, zero mojibake across nine pages.

## Open work as of 29 August 2026

1. **Inheritance.** The orphan card (`sd-self`) leans on 4:6 and the marriage
   section leans on the contract, but the actual shares are nowhere on the site
   and people ask about them constantly. It is the largest remaining gap.
2. **Prayer fiqh** beyond `#worship` and `#rulings` - what breaks it, making it
   up, joining and shortening.
3. **Business and work** beyond riba: wages, partnerships, what makes a sale
   invalid. `mg-write` opens the door and stops at the door.
4. **Maghrebi negation circumfixes** (ما...ش) are still not handled, and the
   verb folds added here are a hand-written list, not morphology. The next
   person to touch this should measure before generalising - a wrong fold is
   worse than a missing one.
5. `js/basics.js` `keys` are still not read by any scored search.
6. ~77 English strings still leaking in Arabic mode on `judgement.html`.
7. Everything still open from PART 21.

---

# PART 24 - The major sins, inheritance, and the corpus the search never read

*Added 30 August 2026, after PART 23.*

## What he reported, and it was exact

> "when I searched for a hadith regarding the tattoos, I didn't find any. And
> also, the word tattoos usually we don't write like this. We usually write
> t-a-t-o, maybe an extra o... So the guidance page is still missing some
> points, critical points actually."

And then the instruction that shaped the whole round:

> "not just for this situation... I want you to put other situations and make
> sure that other situations don't come out in the same output. Make sure that
> such critical points and such important sins that we should avoid are
> mentioned BY NAME."

Plus: inheritance **with examples**, and **short explanations on hadith**,
"because some hadiths are hard to understand based on just the words."

## MEASURE FIRST. The number that justified everything below

68 questions about ordinary sins and inheritance, run before a line was
written:

| Result | Count |
|---|---|
| Returned NOTHING | **21** |
| Returned the generic scored fallback | **27** |
| Answered directly | 20 |

And several of the twenty were **wrong**:

```
شهادة الزور  (false testimony)     -> #pi-shahada   the PILLAR of faith
نصيب البنت من الميراث              -> #pm-qadar     the section on DESTINY
is a tattoo haram                  -> #misunderstood
```

Both wrong answers came from one over-broad entry each — `"testimony"` on
the shahada topic and `"النصيب"` on the qadar topic. Two words, each a
homograph, each removed. **After: 68/68 direct, 0 nothing, 0 generic.**

## THE DEEP CAUSE — read this before touching the matcher

The topic lists were a symptom. The fault was that **`findGuidance` never
searched the card sections at all.**

When a question does not match a routed topic it falls back to scoring the
site's content, and the corpora it scored were HADITHS, THEMES, RULINGS,
WORSHIP_STEPS, SUNNAH, PROPHETS and COMPANIONS. Not the pillars, not the
basics, not marriage, inheritance, standard, morals, hearts or sins. **About
180 cards — the most specific writing on the site — were unreachable unless
a hand-written topic happened to point at one.**

Measured on 56 sentences phrased the way people speak:

```
"i shouted at my mum yesterday"    -> NOTHING
"i havent prayed in years"         -> NOTHING
"i copied in my exam"              -> NOTHING
"my dad died and we dont know how to split the house" -> NOTHING
```

Every one had a card written for it, with the proof attached.

`iitwAllCards()` now flattens every section into one searchable list, scored
by **title and `keys` only** — not the prose. Scoring the full card buried
the signal: a card runs to two thousand characters, so a rare word anywhere
in it outranked the curated keys of the card that was actually on the
subject. Measured: "i had to pay someone to get my papers done" ranked the
inheritance ORDER card above the one on bribery until the prose came out.

**27/56 before. 53/54 after.**

Cards lead the results when they outscore the best scholars' ruling and sit
under the rulings otherwise — the same rule that already governs rulings
against hadith, so "what actually counts as hijab" is still answered by the
scholars.

## iitwSqueeze — the misspelling rule, in all three matchers

Nobody spells a doubled letter the same way twice. Collapsing runs of the
same letter makes every guess meet:

```
tattoo -> tato    tatoo -> tato    tatto -> tato    tato -> tato
haraam -> haram   halaal -> halal  zinaa -> zina
```

Latin words of **five** characters or more, as an EXTRA form on both sides,
so it can add a match and never remove one. Five and not four, because at
four `good` collapses onto `god`.

It is in `guidance.html`, `hadith.html` and `sunnah.html`. Three matchers on
this site and all three now agree what counts as one word.

## What shipped

| Where | What |
|---|---|
| `js/sins.js` -> `#sins` | 24 cards, 6 groups, every sin named |
| `js/inheritance.js` -> `#inheritance` | 11 cards including 4 worked estates |
| `js/basics.js` | smoking added to halal-and-haram |
| `js/data.js` | 12 curated hadith added; 20 now carry `explain` |
| `hadith.html` | squeeze, the explanation block, the topic-tag Arabic map |

### Why smoking is NOT in the major sins

`sn-notlist` gives the definition: a kabirah is a sin with a fixed penalty, a
curse, a threat of the Fire or a stated exclusion attached to it in the text.
Smoking has none — no text names it, because it reached the Muslim world
about a thousand years after the revelation. Putting it in that list would be
a claim the texts do not make. It went into the basics, and the card states
which part is text (2:195, 4:29, 7:157, "no harm") and which part is the
scholars' application of them.

### Theft IS in the major sins, and its card is a story

al-Bukhari 4304: a woman of a noble Makkan family stole, and her people sent
Usama — whom he loved — to ask him to let it go. His face changed colour. He
stood and said the nations before were destroyed because when a noble stole
they left him and when a weak man stole they punished him, and then: **by
Allah, if Fatimah bint Muhammad stole, I would cut off her hand.**

That card is not really about theft. Neither is the hadith.

## Two safety fixes, and the lesson is the SECOND direction

The self-harm gate has to be measured both ways, and the second way is the
one that gets skipped.

- **A miss:** "i am going to end it" did not open the crisis box — the
  pattern required "end my life" or "end it ALL".
- **A false fire, and it was pre-existing:** `end(ing)? (my|it all|my own)
  *(life|existence)?` made the object OPTIONAL, so "i want to end my phone
  contract" and "end my subscription" opened the crisis box. The object is
  now required.
- And one of my own: "can't go on" fired on "i cant go on this trip".

**Now 12/12 fires and 6/6 stays quiet.** Never ship a change to that gate
without running both halves.

## Explanations on hadith, and what makes a good one

He asked for "at least a short explanation. And an example." Twenty hadith
now carry `explain` / `explainAr`, rendered in a `.h-explain` block. The ones
that work share a shape: **say what the words mean, then give a case.**

- The wet grain under the dry (Muslim, Iman): the grain really WAS wet — the
  man did not lie, he arranged. An omission is a lie.
- False testimony (al-Bukhari 2654): the narrators kept his POSTURE. He was
  reclining and he sat up before saying it.
- Arrogance (Muslim, Iman): a man objected on the spot about liking good
  shoes, and got a definition — rejecting the truth and belittling people.

A hadith quoted with no explanation is a hadith most readers cannot use.

## Also fixed in passing

The curated hadith card printed its **title and topic tag in English with no
Arabic twin**, so all 55 leaked in Arabic mode. A `TOPIC_AR` map of the 36
topic names fixed every card at once; titles fall back to English where an
entry has no `titleAr` yet (12 have one).

## Measured, at the end

- **48/48** direct terms · **53/54** natural phrasings · **19/19** regression
- **12/12** self-harm fires · **6/6** self-harm stays quiet
- **Zero** English visible in Arabic mode across eight sections
- No horizontal overflow at a real 375px viewport — and note that
  `clientWidth` read **0** in the preview pane first, which is the
  zero-width artifact PART 21 records. Always resize to a real viewport
  before believing an overflow reading.
- Verified again on the live URL: 15/15, no console errors

## Open work as of 30 August 2026

1. **Prayer fiqh** beyond `#worship` and `#rulings` — what breaks it, making
   it up, joining and shortening. `sn-salah` sends people to ask, which is
   correct but thin.
2. **Business and work** beyond riba: wages, partnerships, what invalidates a
   sale. `mg-write` and `sn-ghish` open the door and stop there.
3. **43 of the 55 curated hadith still have no `titleAr`**, so their titles
   fall back to English in Arabic mode. The topic tags are fixed; the titles
   are a translation job.
4. Maghrebi negation circumfixes (ما...ش) are still unhandled, and the verb
   folds are a hand-written list rather than morphology.
5. ~77 English strings still leaking in Arabic mode on `judgement.html`.
6. Everything still open from PART 21.

---

# PART 25 - The prayer in practice, and a rule about overview cards

*Added 30 August 2026, straight after PART 24. Short, because most of the
machinery it needed already existed.*

He asked for the prayer gap PART 24 flagged. **Audited first**: `سجود السهو`,
`مبطلات الصلاة` and `صلاة الجماعة` appeared in NO file on this site. The page
could say prayer is the second pillar (#pi-salah), what to say inside it
(#worship), how to wash before it (#bt-how) and what leaving it means
(#sn-salah) — and could not answer one question a person has while praying.

`js/prayer.js` -> `#prayer`, 11 cards in 5 groups: the times, what
invalidates it, a lost count, doubt about wudu, missed prayers, travelling,
and khushu'.

## The three content decisions worth keeping

**pr-breaks lists what does NOT break a prayer, and that list is longer.**
Most restarts come from a wandering thought, a phone, a child climbing on you
(he ﷺ prayed carrying Umamah, al-Bukhari 516), one step, or crying. The card
also says the invalidators are the scholars' collation from many texts and
not one narration — the text-versus-application rule, in the place it matters
most.

**pr-years does not pick a side, on purpose.** The majority make up missed
prayers; Ibn Taymiyyah and Ibn Hazm held there is no qada for deliberate
abandonment and the way back is repentance and voluntary prayer. Both are
stated because **both produce the same instruction tonight**: pray the next
one, and ask someone qualified while already praying. What stops people is
the arithmetic — nine years computed into the thousands, concluded
impossible, nothing prayed — and neither position requires it up front.

**Every card turned out gentler than the reader feared**, and the closing
says so: sleep is not negligence, doubt does not undo certainty, a lost count
is two prostrations, shortening is a gift you were told to accept.

## THE RULE THIS ROUND EARNED: an overview card must hand over its keys

Five near-misses on the first battery, all the same shape:

```
"prayer times"                   -> #pi-salah   the PILLAR overview
"can i combine dhuhr and asr"    -> #pi-salah
"i have years of missed prayers" -> #sn-salah   which is about ABANDONING it
```

`pi-salah` was carrying `"prayer times"`, `"missed prayers"`, `"أوقات
الصلاة"` and `"متى أصلي"` — keys for questions it can only gesture at. It
had been the best answer available for months, so it had accumulated them.

**An overview card keeps the keys for what it can answer and gives up the
ones it can only point at. The day a real section arrives is the day to hand
them over** — and to add a link in the other direction, which both cards now
have. Same for `sn-salah`: it keeps abandonment and gives the making-up to
`#pr-years`.

Check this whenever a new section overlaps an old card. It is not a
scoring bug and no amount of keyword-adding fixes it.

## Measured

42/42 on the prayer battery across English and Arabic · 15/15 regression ·
self-harm 3/3 fires and 2/2 stays quiet · zero Arabic-mode leaks in the
section · no overflow at a real 375px viewport · verified live: 15/15, no
console errors.

## Open work as of 30 August 2026

1. **Business and work** beyond riba: wages, partnerships, what invalidates a
   sale. Now the largest gap.
2. Congregation and the mosque — `#prayer` covers the individual's questions
   and not the jama'ah (al-Bukhari 645 and 900 were verified for it and not
   used, so the sourcing is already done if someone picks it up).
3. 43 of 55 curated hadith still have no `titleAr`.
4. Everything still open from PART 24.

---

# PART 26 - The grave, on two pages from one file

*Added 30 August 2026.*

He asked for the two grave sections on the Judgement page AND the Guidance
page. His standing rule is never to write the same words twice. Both are
obeyed by **one dataset rendered in two places**: `js/grave.js`, drawn at
`guidance.html#grave` and `judgement.html#grave`. The `j-grave` STAGE inside
`#stages` stays as the short version and now hands over to the long one.

**That required extracting the renderer.** `plBold`, `plParas`, `plPair`,
`plProof`, `plCard` and `renderGrouped` moved from inline in guidance.html
into **`js/cards.js`**, loaded by both pages. Two copies of a renderer drift
the first time one is corrected - the same reason the stemmer had to be fixed
in two files at once in PART 23.

## The section

14 cards, 5 groups. The disbeliever's group is the longest **on purpose**,
because that is what he asked for, and every image in it is quoted:
"haah, haah, I do not know"; al-Bukhari's "I used to say what the people
said"; the door opened onto the Fire with its heat and samum; the grave
closing until the ribs interlace; the blind and mute one with the iron mallet
that would turn a mountain to dust; becoming dust and having the soul
returned. Sources: al-Bukhari 1338, 1374, 1378, 1379 and Abu Dawud 4753.

**40:46 is the load-bearing verse** and it is worth knowing why: it puts the
Fire "morning and evening" BEFORE "the Day the Hour appears", which is what
establishes that the grave is the lesser punishment and the Fire the severest.
That single verse carries his "beginner level / end level" point.

## ONE DETAIL DELIBERATELY LEFT UNQUOTED, and the rule it illustrates

He asked specifically for the deeds coming to a man in human form - beautiful
or hideous. That is in the LONGER narration of al-Bara' in **Musnad Ahmad**,
which the hadith API this site verifies against does not carry. So both cards
**name it, say where it is, and print no Arabic for it.**

The rule: **when a famous detail cannot be checked against a copy, name it and
quote nothing.** Do not quote from memory because the owner asked for it - a
page written to frighten needs MORE care with sources than one written to
comfort, not less.

## The simple box

`.pl-simple`, his request: "add a simple box... because some as you have are
somehow complicated." Two or three very short sentences at the top of a card,
before its full explanation. Optional - `plCard` renders it only when a card
has `simple`, so no existing card changed.

## AND THE `
` FAILURE, FOR THE FOURTH TIME

The j-grave handover was first written through a **bash heredoc**, and the
two-character `
` escapes arrived in judgement.js as REAL newlines. That
split a JS string across four lines and took the whole page down with a
SyntaxError - `JUDGEMENT_STAGES is not defined`, nothing rendered.

**Never let a `
` pass through a shell quoting layer.** Write the patch
script with the Write tool and build the escape as `chr(92) + "n"`. The
redone script prints its own odd-quote-line check before finishing, and that
check is worth copying into any script that touches a JS string.

## Measured

31/31 on the grave battery across English and Arabic - 14/14 regression -
self-harm 2/2 fires and 4/4 stays quiet on death questions (important here:
"what happens after i die" must NOT trigger the crisis panel) - zero
Arabic-mode leaks across all eight Guidance sections - no overflow at a real
375px viewport on both pages - verified live: 12/12, no console errors.

## Open work as of 30 August 2026

1. **The Quran full-explanation button he asked about.** Measured before
   answering: 114 surahs, **380 explained verses total, median 3 per surah**,
   38 surahs with 2 or fewer. Stitching 3 word-notes does not make the story
   of a surah - it has to be written top-down as movements, with the existing
   notes hanging off it. Recommended doing ~25-30 surahs people actually read
   rather than all 114. **Awaiting his decision.**
2. Business and work beyond riba.
3. Congregation and the mosque (al-Bukhari 645 and 900 already verified).
4. Everything still open from PART 25.

---

# PART 27 - Who Allah is, the two destinations, and the surah stories

*Added 30 August 2026.*

Three deliveries in one stretch, all from him.

## 1. `js/surah-story.js` - the "Full explanation" button

He asked whether a second button on quran.html could give a surah as ONE
connected piece, and asked for my answer before I built it. **I measured
first**: js/tadabbur.js holds 380 explained verses over 114 surahs, a median
of THREE per surah, 38 surahs at two or fewer. Three word-notes stitched
together is a list, not a story. He then picked the sample: **the first ten**
- which is the hardest possible one (al-Baqarah 286 verses, al-A'raf 206).

Written top-down from each surah's own shape, in MOVEMENTS naming the verses
they cover. **Verified programmatically that every surah is covered start to
finish with no gaps.** A long surah gets a map, a short one four lines -
al-Fatihah has 4 movements, al-Baqarah has 7, neither padded to match.

The verse ranges are BUTTONS (they open the surah there). The button is drawn
only on the ten that have a story, because a "Full explanation" that opens
onto "not written yet" breaks the promise twice.

## 2. `js/who.js` -> `#who`, 12 cards

He gave the reason himself: *"why were the prophets so faithful after all
that happened to them - because they understood who is Allah and what He's
capable of."* So it is not a theology lesson; it answers what people who held
on under torture knew that we do not.

Al-Ikhlas (defines by ruling pictures OUT) - Ayat al-Kursi read line by line
- the 99 names with what ihsa means - **Khabbab, al-Bukhari 6943**, the saw
and the iron combs and "but you are being hasty" - 2:214 where the MESSENGER
says "when is the help of Allah" - istidraj and the test for which one you
are in - both love lists - intention (al-Bukhari 1295) - mercy vs deeds
(Muslim 7122) - and his own wooden-hut-or-palace image as the closer.

## 3. `js/destination.js` -> `#destination`, 11 cards

He asked for LEVELS specifically, so that is the organising question rather
than "what is it like". A hundred degrees and al-Firdaws; al-Waqi'ah's three
classes; the four rivers each described by the fault it lacks; and the
greatest thing in it not being in it (Muslim, Book of Faith). Then the seven
gates; the LIGHTEST punishment (Muslim, Book of Faith); 4:56 and the closed
exit of 14:17; the lowest depth and who is in it, with the seventy-year stone
for scale. It ends on the gates of Paradise standing already open.

## RULES THIS ROUND EARNED

**Say where the detail runs out.** He asked for detail, and detail includes
the boundary. The ranked ladder of "seven named levels of Paradise" is a
later arrangement - the degrees, gates, lowest depth and highest garden are
texts, the ordered list of names as rungs is not. Same for the printed list
of 99 names: the NUMBER is in al-Bukhari, the list is a compilation. Both are
stated on the card rather than quietly passed on.

**A bare transliteration in a `must` list is a collision waiting.** `"nams"`
sat on the eyebrow-plucking topic, and "names of paradise" landed there.
Transliterations of Arabic terms (nams, hasad, kibr) belong in `words`, or
spelled the long way - never as a short bare token in `must`.

**Fourth `\n` failure, and this time it broke bash's parser.** A topics
script pushed through a heredoc failed at parse time. Write these with the
Write tool, always.

## Measured

Surah stories: 10/10 load, every movement range valid and gapless, button on
1-10 and absent on 11 and 36. Who/Destination: 61/61 across English and
Arabic, 16/16 regression, self-harm 2/2 fires and 4/4 stays quiet on "who is
allah" and "how hot is hell", zero Arabic-mode leaks across all TEN Guidance
sections, no overflow at 375px, verified live 16/16 with 161 cards on the
page.

## Open work as of 30 August 2026

1. **Surah stories 11-114.** He approved the sample shape; ask before
   continuing, and confirm whether he wants the movements longer or shorter.
2. Business and work beyond riba - still the largest content gap.
3. Congregation and the mosque (al-Bukhari 645 and 900 already verified).
4. Everything still open from PART 25 and 26.


---
---


<!-- ============================================================ -->
# PART 28 - The Quran in the Madinah Mushaf's own text and font
<!-- ============================================================ -->

*Added 11 September 2026.*

He wrote: the Quran on the site looked like "Iranian writing, not the Othmani
writing we use in our Muslim countries - the origin of the Quran", and he
wanted it changed everywhere, including where an explanation quotes a verse,
without having to check page by page himself.

## What was actually wrong

The text was Tanzil's Uthmani (alquran.cloud `quran-uthmani`) drawn in Amiri.
The letters were Uthmani, but four things made it read as "another mushaf":

1. **The sukun was a circle.** The Madinah Mushaf draws it as the small head
   of a kha (U+06E1); in the Madinah text a circle means a SILENT letter.
2. **The open tanween was marked with a small meem** (tanween + U+06ED/U+06E2)
   where the Mushaf staggers the two strokes.
3. **The basmala was glued onto verse 1 of 112 surahs** - Al-Baqarah's first
   verse read "In the name of Allah... Alif Lam Mim". It is not verse 1.
4. **Amiri** is a Bulaq-style face, not the Madinah hand.

## What the site uses now

* **Text:** the King Fahd Glorious Quran Printing Complex's Uthmanic Hafs
  text, version 18 (`hafsData_v18.json`, from the Complex's developer
  release). Checked against quran.com's `text_qpc_hafs`: 6,236 of 6,236
  verses identical (2:72 differs only in the kind of space before its
  number). Against the old Tanzil text the letter skeleton agrees on every
  verse except 16, all of them the Mushaf's own hamza seats (تِلۡقَآيِٕ,
  ٱمۡرِيٕٖ). `js/quran-text.js` was regenerated from it (`a` only; `e` and `p`
  untouched) - see the file header.
* **Font:** KFGQPC HAFS Uthmanic Script v18, `fonts/UthmanicHafs_V18.woff2`
  (+ `.ttf`), byte-identical to the copies quran.com serves (hashes in
  fonts/README.txt and check-quran.sh). Licence, embedded in the font: free
  to use, copy and distribute; never sell, modify, subset or convert.
* **Page numbers:** NOT taken from the KFGQPC data - its `page` field puts
  56 verses on a different page from the printed Madinah Mushaf and from
  quran.com. `p` stays as it was.

## How it is drawn

The KFGQPC text writes the open tanween with U+0657, U+065E and U+0656 -
code points every other font (Amiri included) draws as a DIFFERENT MARK. So
the text and the font must travel together:

* `.ayah-block .arabic-text`, `.reader-basmala`, `.tad-w` use the face
  directly; static HTML verses (the top-bar basmala on every page, the photo
  bands, the index's tafsir cards) carry `<span class="q-hafs">`.
* Everything rendered from the data files is wrapped at run time by
  `iitwMarkQuran()` (main.js): every `﴿…﴾` - tracked across markup inside
  the quotation - and every unbracketed run of Arabic that carries a
  Madinah-only mark. A MutationObserver runs it before paint, so a verse is
  never shown in Amiri first. It never touches a node i18n has translated.
* `font-display: block` (the fallback would draw wrong vowels), a preload
  link on every page, and the font is in sw.js's shell precache - a Quran
  that opens offline without it would open with wrong marks.
* **Copying out:** `iitwQuranPortable()` re-spells Madinah words in the
  ordinary Unicode marks when a verse is copied off the page (and in the
  Guidance "copy this answer" button), because the chat it is pasted into
  has no Mushaf font.
* The reader draws the basmala on its own line above verse 1 - not for
  al-Fatihah (where it is verse 1) or at-Tawbah. Its words come from 1:1 of
  the shipped text. The API fallback now fetches quran.com `qpc_hafs`.

## Every quotation on the site was converted - how

3,190 quotations in 53 files, each rebuilt from whole KFGQPC words. The
method, so it can be repeated:

1. **Locate** a quotation by a letter skeleton that drops every alef, every
   hamza seat and every mark (so the Imlaei الصلاة and the Uthmani ٱلصَّلَوٰة,
   العالمين and ٱلۡعَٰلَمِين, meet), reading a waw that carries the dagger alef,
   and a mid-word alef maqsura that carries it, as alef (يتوفّاكم / يَتَوَفَّىٰكُم).
2. **Align to whole words** - a match must start and end on KFGQPC word
   boundaries. A dropped proclitic is allowed (لِتَطۡمَئِنَّ from
   وَلِتَطۡمَئِنَّ, رَبِّ ٱلنَّاسِ from بِرَبِّ ٱلنَّاسِ).
3. **Choose the verse** when the words occur in several: the harakat the
   site wrote first (the skeleton cannot tell إِنَّا لِلَّهِ from إِنَّ ٱللَّهَ),
   then the long vowels (مَلِكِ 114:2 is not مَٰلِكِ 1:4 - the author was
   CONTRASTING them), then the reference printed beside the quotation, then
   the surah the section is about, then the closest spelling.
4. **Rebuild** from the KFGQPC words, keeping the site's own `**bold**` inside
   the quotation, and never cutting a Mushaf word in two with a space
   (يَٰٓأَيُّهَا stays one word).
5. **Refuse** what is not a quotation: a one- or two-word phrase whose vowels
   differ from the verse (a lemma like بَرۡزَخ, a counterfactual like
   نَعۡبُدُكَ that the author wrote to show what the verse did NOT say), and
   any dhikr or hadith that happens to contain Quranic words - those keep
   their own spelling. A guided fuzzy match was allowed only where a verse
   reference is printed, for three words or more, with every word close.

Found and fixed by hand along the way:

* **Three hadith sentences inside Quran brackets** - «فِي أَخْمَصِ قَدَمَيْهِ»
  (destination.js), «وَأَبُوءُ لَكَ بِذَنْبِي» (judgement-closing.js), «وَآخِرُ
  ذَلِكَ نَارٌ» (signs.js). ﴿﴾ on a hadith presents it as Quran.
* **Four "quotations" in Quran brackets that were not the verse's words** -
  «فاقتلوهم حيث وجدتموهم» (not verbatim anywhere; now 4:89's words in the
  title and 9:5's in the Tawbah paragraph), «لِعِبَادِيَ الذين أسرفوا» (39:53 is
  يَٰعِبَادِيَ), «والليل لباسًا» (78:10 is وَجَعَلۡنَا ٱلَّيۡلَ لِبَاسٗا), «واصبر نفسك
  معهم» (18:28 is مَعَ ٱلَّذِينَ يَدۡعُونَ رَبَّهُم).
* **50 rub'-al-hizb stars used as verse separators** in tadabbur.js - ۞ marks
  a quarter-hizb; between verses the sign is ۝.
* **A verse written as \uXXXX escapes** in guidance.html's self-harm panel -
  invisible to every scan that looks for Arabic characters.
* **30 word-study headwords** re-spelled in the Madinah marks.
* **12 Arabic search normalisers** stopped at U+0652 and would have left the
  Madinah sukun and open tanween inside words; all now strip
  U+0610-061A, U+064B-065F, U+0670, U+06D6-06ED, U+0640, and fold ٱ.

## RULES THIS ROUND EARNED

**Cut every verse from js/quran-text.js; never from alquran.cloud or
tanzil.net.** `./check-quran.sh` fails on the old spelling's fingerprints.

**﴿…﴾ is for the Quran and nothing else.** A hadith is «…». A verse quoted
inside a hadith gets ﴿﴾ inside the «» (tadabbur.js, the Seven Oft-Repeated).

**Never put a human sentence in the same unbracketed run as a Madinah-spelled
verse.** The wrapper would draw the sentence in the Mushaf's face. A verse
field with a note after it brackets the verse (misunderstood.js, 24:31).

**Never a round sukun in a headword or in brackets.** In this face U+0652 is
the silent-letter circle.

**Arabic can hide as \uXXXX.** Decode string literals before concluding a
file holds no Arabic.

**Never `taskkill /IM python.exe`.** It killed his two local video apps
(ports 8765/8766) along with the script it was meant to stop; they were
restarted with his own `Start Video Apps.vbs`. Stop a background task by
its ID.

## Measured

* 6,236/6,236 verses KFGQPC; basmala on its own line on 112 surahs, absent
  on 1 and 9.
* 1,795 bracketed quotations: every word a KFGQPC word form, except four
  grammar words the author discusses (إنّ, يَرۡزُقۡ, لِبَاس, أَنۢبَتَ).
* In Edge (desktop and 390px), every text node on 12 pages that carries a
  Madinah mark or ﴿ is drawn in the KFGQPC face (quran 469, guidance 416,
  judgement 170, golden 48, ...); 51 JS files parse; 18 pages load with no
  page error. Copying 1:2 off the reader puts U+0652 on the clipboard, not
  U+06E1. **Not yet seen on his iPhone** - quran.com serves the same font to
  iOS Safari, but his device is the test.

## Open work as of 11 September 2026

1. Look at the reader and a tadabbur panel on his iPhone and confirm the
   sukun, the staggered tanween and the basmala line look as in his Mushaf.
2. `js/judgement.js` keeps a hadith (al-Bukhari 7563) in a field named
   `quran` - it renders in Amiri with its hadith reference, but the field
   name invites the next mistake.
3. Everything still open from PART 27.

<!-- ============================================================ -->
# PART 29 - Every page checked: search, verify, the verses in prose, Arabic mode
<!-- ============================================================ -->

*Added 14 September 2026.*

He asked for every page to work, every search box to find what a person
means without "complicated words" (the Verify page above all), every verse
quoted on another page to be the Quran page's own writing, and nothing
missing or misleading. Answer in Arabic.

## Verify page (commit 98dfa4b)

* A hadith pasted the way it arrives is cleaned first: "The Prophet (peace be
  upon him) said: …", "(saw)", "انشرها ولك الأجر", «عن أبي هريرة … قال رسول الله ﷺ:»,
  a dorar.net line, «رواه مسلم». (`vCutAr` / `vCutEn` / `vClaimSkel` in js/verify.js.)
* Every match is classified by how much of the claim it covers: `full`,
  `occurs` (the words are inside a longer narration), `quote` (a verse or dhikr
  QUOTED inside a longer claim — it certifies nothing), `meaning`. A verse
  inside a claim no longer turns the whole claim into "this is the Quran".
* English said in other words: negation must agree ("I am angry" is not "do
  not be angry"), contractions are spelled out, and what the Prophet ﷺ is
  quoted as saying is compared on its own.
* **Sahih Muslim numbers:** the hadith-api's `hadithnumber` is sequential; the
  STANDARD number is its `arabicnumber` (1830 -> 783). Al-Bukhari's
  `hadithnumber` is the standard one.

## Search

* **js/sitesearch.js** (new): one index over prophets, companions, hadith,
  sunnah, adhkar, stories, the Quran's surah names and `SS_SECTIONS` — a
  hand-written list of the sections that answer a SUBJECT (zakat, hajj,
  fasting, the decree, inheritance, the grave …) with the plain words people
  use for each, in both languages. **A section is only reachable if it is in
  that list.** "hajj" found only the surah's name until #pi-hajj was added.
* People pages score whole names first (`iitwScorePeople`), fold ئ/ؤ, and never
  match a stop word.
* Sunnah keys match whole words — الأب is not inside الابتسامة.

## Every verse quoted in prose is now the Mushaf's text

PART 28 converted verse FIELDS and bracketed quotations; verses woven into
sentences were only reported. This round converted them: **375 edits** —
every one a human read in context, from a machine plan of 503.

What the plan got wrong, and why no such plan may be applied unread:

* **Hadith and dhikr that share words with a verse** — «مَنْ كَانَ يُؤْمِنُ بِاللَّهِ
  وَالْيَوْمِ الْآخِرِ» (a hadith, not 65:2), «لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ» in a dhikr,
  «وَخُلِقَ الْجَانُّ» (a hadith's passive against 55:15's active), the dua
  «فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ». Bracketing them presents the Prophet's ﷺ words
  as Quran. 24 of these were refused.
* **The author's own paraphrase**, in his own grammar: «وجوهًا مسفرةً» (object of
  وصف), «أبت السماواتُ» (the verse has them in the genitive), «رُدّ عليه أهلُه».
* **Hypothetical rewrites** on the tenses page ("if the word were …").
* **Garbage the letter skeleton cannot see** — it drops every alef, so «الإيمان
  بالله» met «لَا يُؤۡمِنُ بِٱللَّهِ» (the opposite meaning), «لله» met «لَآ إِلَٰهَ»,
  «به» met «بِهَا», «إليهما» met «إِلَيۡهِمۡ». The final check (qfinal, below)
  aligns word by word with the alef and hamza KEPT and refuses a pronoun,
  number or hamza change.
* **A quotation broken into pieces** by the author's commas became one
  bracket; consecutive verses are joined with ` ۝ ` (the site's separator).
  A trailing «من / عند / قال / ثم» that the author's sentence continues from
  is given back to the sentence.

37 quotations were rewritten by hand from the verse (never typed — cut from
the KFGQPC words): e.g. 3:173 in the virtue of حسبنا الله, 6:151-152 as a list
of nine brackets, 13:11 «فَلَا مَرَدَّ لَهُۥ» where the author had misquoted «فلا رادّ
له», 98:5 with the words the author had skipped, «لَا يَنفَعُ» where «لم ينفع» had
been written.

**Cards that print a verse and under it an Arabic line** (Judgement, the
prophets' "one religion" cards): where the Arabic line is nothing but the
same verse in ordinary spelling, it now carries `arSame: true` and is not
printed — the reader saw one verse written two ways, one under the other.
Where it quotes the verse inside a sentence, the quotation is bracketed.

## Arabic mode

* The Quran reader: title, reciter, page count, verse citations and page
  breaks are en-only / Arabic pairs; all 114 surahs swept with every panel
  open — nothing English left but the English translation (content, kept).
* The Tadabbur headings that are concepts, not words of the verse, carry
  `wAr` (five).
* The reader's 83 source lines: AR_PARTS rules for "read with", "and again
  at", "Tafsir at-Tabari"; a surah name may start with an apostrophe
  ('Abasa); `iitwNormSurah` drops a final h (Al-Mujadilah / Al-Mujadila).
* **«…» is never translated inside a source line** — an Arabic line quoting
  an English report title came out «Our Epidemic of Loneliness و Isolation».
  (The `.ar-only` half can NOT simply be skipped: Hadith and Home put the
  English of a reference with no Arabic twin there.)
* Full lives: the 377 "<what it supports>:" labels have Arabic in
  `LIFE_LABELS_AR` (end of js/lives.js), keyed by the exact English label.
  Written as descriptions, never as a verse in ordinary spelling.
* Seventeen companions are women: the headings said "How he entered Islam /
  كيف أسلم" over Khadijah (`COMPANION_WOMEN` in companions.html).
* Courses, the Quran sign-in box, the Golden Age and Judgement source lines.

## Citations corrected this round (all read in the collection text)

* The forty-year width of Paradise's gate is **Muslim 2967, Book of Zuhd** —
  the words of Utbah ibn Ghazwan, not the Prophet ﷺ.
* «وعلّمه التأويل» for Ibn Abbas is **Musnad Ahmad**, not Sahih Muslim (Muslim
  2477 has only «اللهم فقّهه»).
* Maymunah at Sarif: her death there is **al-Bukhari 4258**, her funeral
  **al-Bukhari 5067 / Muslim 1465**; that the marriage was at Sarif is **Abu
  Dawud 1843**. Al-Bukhari 1837 (cited before) does not mention Sarif.
* The hadith of Jibril in al-Bukhari (50) is from **Abu Hurairah**; Muslim 8 is
  from Umar.

## Guidance

* **A card's `keys` are gate words for the quick answer that points at it**
  (`iitwTopicKeys`), and a bare everyday word there sends a whole sentence to
  the wrong answer: «أشعر بالقلق» -> "A child raised inside a fight" (القلق),
  "my mother is sick" -> fasting (sick), «أمي مريضة» -> disobeying parents
  (امي), "I lost my job" -> halal earnings (my job), «الدين» -> the debt verse
  (it is also الدِّين, the religion). Those keys are now phrases.
* «أستطيع / أقدر» are GENERIC: «لا أستطيع النوم» was answered with Hajj ("if
  you are able").
* **Someone being hurt at home** gets a safety-first box (`ABUSE`, like
  `SELF_HARM`, phrases only): "my husband hits me" had been answered with the
  apologetic on 4:34, «زوجي يضربني» with "settlement first, then two
  arbiters". A question ABOUT the ruling («هل يجوز ضرب الزوجة») still reaches
  the full answer.

## RULES THIS ROUND EARNED

**A machine's verse plan is a list of suspects, not of edits.** Read every
one in its sentence; one in six was wrong, and some inverted the meaning.

**Words a hadith shares with a verse do not make it a verse.** Only a verse
the speaker is RECITING («ثم قرأ …», the Prophet ﷺ on the minbar) is bracketed
inside a hadith.

**Never compare Arabic for an edit by the skeleton alone.** The skeleton finds;
the alef-and-hamza comparison decides.

**A card key is a sentence someone types, never one bare word** — it opens a
direct answer by itself.

**An `.ar-only` half is not proof of Arabic.** Protect «…», do not skip the half.

## Measured

* Arabic mode: 0 English strings on Quran, Prophets, Companions, Hadith,
  Sunnah, Stories, Judgement, Guidance, Courses, Search, Verify; the reader
  clean on all 114 surahs; every full life open on both people pages clean.
  Left on purpose: Latin names on the Golden Age page (Avicenna, Algoritmi …),
  YouTube channel names on Home, the English verse translation in the reader.
* 2,185 brackets on the site: none runs across a verse boundary without ۝.
* 52 JS files parse; 18 pages load with no page error.

## Open work as of 14 September 2026

1. The reader shows the English translation under each verse in Arabic mode
   too. An Arabic tafsir (al-Muyassar) would serve an Arabic reader better —
   his decision.
2. Guidance ranking for a few everyday Arabic sentences is weak rather than
   wrong («خسرت عملي» leads with the card on halal earnings).
3. Everything still open from PART 28.


<!-- ============================================================ -->
# PART 30 - Used the way a reader uses it: clicked, typed, in Arabic
<!-- ============================================================ -->

*Added 14 September 2026, the same day as PART 29.*

PART 29 measured "0 English strings" in Arabic mode — and the reader's own
"▶ Play Full Surah" was English on the live site. The sweeps had called
`applyI18n()` themselves after opening each panel, which translated
everything the page had forgotten to. This part is what a sweep finds when
it does only what a person does.

## How the site is tested now (scratchpad scripts, reusable)

* **clicksweep.py** — Arabic mode, every button, card, tab and toggle on a
  page clicked in turn (a hidden target reloads the page and retries), and
  after each click the English still visible is recorded with what was
  clicked. Page errors too. **The test never calls applyI18n.**
* **typesweep.py** — every search box typed into with plain words in both
  languages and submitted the way a person submits (Enter / the button).
* **guidtest.py / guidall.py / guidrulings.py / guidintent.py** — the
  Guidance battery (now ~90 everyday sentences) and the tools that say WHY
  a sentence got its answer: score, distinct words, keys met, the words
  found, and which intent topic opened.

## Arabic mode — what the clicking found, all fixed

* **Reader**: Play/Stop were English (openSurah never ran the dictionary);
  the English translation line was laid out right to left (commit 9630186).
* **Hadith search**: "Loading Sahih Muslim for search…", "Best Matches —
  Curated Highlights", "From the Full Collections", the result counts — all
  English, for as long as the collections took to download. Now pairs, and
  applyI18n runs after the first (curated) render too.
* **Guidance**: "🌿 A path of good — طريق خير" printed both languages;
  the theme verses printed their English translation and "Surah Al-Ankaboot"
  on the Arabic page; hadith cards showed "Parents" and "Your mother, then
  your mother…"; the deep-search box and the empty box printed English.
  `HADITH_TOPIC_AR` moved from hadith.html to js/data.js so both pages use it.
  The Guidance Sunnah cards ignored `refAr` (the Sunnah page uses it).
* **Search**: a person's sources went through the reference translator
  WHOLE and came out «Take the قرآن عن four» — now label (LIFE_LABELS_AR) and
  citation (tad-ref) separately, as on the people pages. Khadijah was
  «صحابيّ» with «اقرأ سيرته … ووفاته»: `WOMEN_IDS` (js/data.js) is now shared by
  Companions and Search.
* **Quick chips** on Search and Sunnah searched their ENGLISH word on the
  Arabic page and echoed it back («20 سنّة عن «how to make wudu»»); each now
  searches in the reader's language.
* **Courses** enrol messages, **Login** (three paragraphs), **Meeting** (the
  whole live-class page, reached from Courses → «انضم»), the stories empty
  state (now links to a whole-site search for the words typed).

## The Quran text: a FETCH is a source too

* The Guidance theme cards fetched their verses from **alquran.cloud's
  quran-uthmani (Tanzil)** at run time — the old text PART 28 removed from
  every file, and check-quran.sh could not see it because it only reads
  files. Now **js/theme-verses.js**: the 65 verses the themes cite, cut from
  js/quran-text.js by gen_themeverses.py and asserted equal to the KFGQPC
  release; quran.com's qpc_hafs is the fallback for a ref added later.
* **check-quran.sh** now fails on any `alquran.cloud/…quran-(uthmani|simple)`
  fetch (main.js's title matcher excepted — it only MATCHES), and checks
  theme-verses.js against quran-text.js verse by verse.
* Staff: "From the verse itself" put the plain matching text (quran-simple)
  into the recitation's Arabic title, which the home page shows. It now puts
  the verse's qpc_hafs text there.

## Verses in prose, round two (qround2.py, 34 edits)

The first converter refused any vocalised run "whose vowels differ from the
verse" — and counted a tanween written ً instead of the Mushaf's ٗ as a
different vowel. So whole quotations stayed in ordinary spelling. All 170
remaining runs were read; converted: the prophets' own words in their lives
(Hud 7:65, Salih 11:61, Ilyas 37:124-126, Sarah 11:72-73, Ibrahim 14:39,
Lut 51:35-36, Adam 2:35 + 20:121, Isa 5:116-117 and 4:157-158, Yunus 21:87 in
his summary), three Guidance theme descriptions (11:6, 65:2-3, 20:131, 63:9,
29:45), 90:13-16 (which had dropped «ذي»), 7:40 and 11:18 in Journey, titles
(36:38, 4:11, 32:16, 69:7), four Tadabbur word lists, and two proof fields
joined with ۝. Left alone, on purpose: hadith wording, dhikr formulas,
search keys, the author's paraphrase, lines hidden by arSame.

**Angels** (on the Judgement page) had the pattern PART 29 fixed on the
Judgement cards: the verse in the Mushaf box and, under it, the same verse in
ordinary spelling. Three cards now carry `arSame` (13:23-24, 19:17-19,
97:4-5), and two role lines are the Mushaf's words.

Brackets: 2,224, none across a verse boundary; the 66 the checker flags are
the older • / … formats it cannot parse (67 before).

## Guidance — why ordinary sentences got the wrong answer

Found with guidall.py, each a class, each fixed in the matcher or the data:

* **ة**: «أمي مريضة» never met مريض. `iitwArFem` — the bare form as an extra form.
* **"my …" and the accusative**: عملي، وظيفتي، عملا met عمل nowhere.
  `iitwArMine`, on the READER's words only (never the content's, where عمليّ
  means "practical").
* **Negation inside phrase keys**: short words were dropped, so «لا أصلي» (I do
  not pray) answered «كيف أصلي». A key that says not never meets a sentence
  that does not (`IITW_NEG`).
* **Two-letter subject words**: a length filter dropped غش from «غش في العمل»,
  and العمل alone "matched" "they fired me from work". `IITW_PHRASE_FILLER`
  drops only fillers.
* **والدين is parents**: stripped as و+الدين it met الدين. `iitwArStrip` leaves
  والد and its endings whole.
* **"feel"** was scored as a subject ("I feel anxious" → the dhikr after the
  salam). GENERIC now.
* **A claim needs evidence**: "written for exactly this" (cards), "what the
  scholars explained" (rulings), "the words to say" (worship) and the hadith
  block now need a key met in full or two distinct rare words. One shared
  word is how «عندي ديون» got the order of an estate, «لا أستطيع النوم» what
  breaks wudu, "I lost my job" the conditions of hijab.
* **Ambiguous bare keys** removed — عمل (work / deed), الدين (debt / religion),
  فراغ (emptiness / free time), فائدة/فوائد (benefit / interest), ضيق
  (distress / tight), ستر, "interest", "cover", "face", "doubt"/شك, "mother"/الأم,
  "job"/العمل, "wudu"/الوضوء, "marriage", "revert", الإكراه, تحذير — and the
  one-word intent gates (`fq-*` topics) that jumped straight to a ruling on
  such a word; fq-waswas and fq-haram-job now have a `must`.
* **Someone who has just lost a person** ("my father died", «مات أبي») was
  given the order of an estate as "the answer". `iitwIsBereaved` →
  `iitwGriefHtml`: what the Prophet ﷺ taught for that moment (Muslim 918) and
  his tears for Ibrahim (al-Bukhari 1303), both READ from the entries already
  on the site; the inheritance cards wait until the estate is mentioned.
* **Added**: the du'a against worry, grief and debt (al-Bukhari 6369, read in
  the collection text first) as `w-hamm`; "what is the religion / what is
  Islam" → the pillars answer; «نسيت صلاة الفجر» → the forgotten-prayer card;
  job-loss, fear, loneliness and "my son does not pray" phrasings as keys.
* **Deep search** printed Sahih Muslim's running `hadithnumber` as the
  reference ("#1830" is Muslim 783) — now `arabicnumber`, or "cited by book".

Battery (English mode, 42 sentences + 38 + 12): every change from the
morning's run was an improvement; «I have doubts about Islam» now honestly
finds nothing (there is no section for it) instead of the dhikr for doubt in
wudu.

## Offline

`PRECACHE_CONTENT` in sw.js listed the pages but not 22 of the scripts they
load (Guidance's cards, Verify, Journey, the Home daily list …) — a page never
opened online came up empty offline. Added, with verify.html.

## RULES THIS ROUND EARNED

**A test that calls the translator cannot find a page that forgets to.**
Click and type the way a reader does, and look at what is on the screen.

**Every fetch of Quran text is a Quran source.** A file check cannot see it;
check-quran.sh now greps for the fetches.

**A word with two meanings is never a bare key** — عمل، الدين، فراغ، فائدة،
ضيق، interest, fired. Put it in the phrase that fixes its meaning.

**A heading that claims — "written for exactly this", "the answer", "the
words to say" — needs a key met, not a word shared.**

**Grief before estate.** A death named with nothing about the estate is
answered with comfort first.

## Open work as of 14 September 2026 (evening)

1. The reader still shows the English translation under each verse in
   Arabic mode (content, deliberate) — an Arabic tafsir would serve an Arabic
   reader better; his decision.
2. No section answers "I have doubts about Islam"; the page now says so
   rather than guessing.
3. staff.html is English-only (the owner's tool).
4. Guidance is only as good as its keys: new content needs its everyday
   phrasings as keys, in both languages and both genders.

## Also corrected (read in the collection text)

* Sunnah "Visit the sick" said the visitor "walks in the mercy of Allah",
  cited to al-Bukhari 1240 and at-Tirmidhi 2083 — 1240 is the five rights of
  a Muslim, 2083 the du'a said seven times; neither has that wording. The
  reward in the Sahihs is Muslim 2568: «مَنْ عَادَ مَرِيضًا لَمْ يَزَلْ فِي خُرْفَةِ
  الْجَنَّةِ حَتَّى يَرْجِعَ». The entry now says that, with all three references
  (and refAr / strengthAr).

# PART 31 - Ar-Raghib al-Isfahani on the Quran page (inside 🧠 Tadabbur since 22 Dec 2026)

## What the owner asked

He asked in August ("get the first ten surahs' explanations from the book of
الراغب الأصفهاني — why the verses are there, how they are connected with
another verse") and again on 14 September, remembering the name as "Al-Qasim
As-Sulaymani" (he is **Abu al-Qasim al-Husayn ibn Muhammad al-Raghib
al-Isfahani, d. 502 AH**): "I don't think you added them properly … all
scholars say he is very good at making connections … use that man's books".
He was right: the tadabbur panel quoted his *al-Mufradat* a few times and his
tafsir not once.

**22 December 2026: merged into the 🧠 Tadabbur. There is no 📜 button.**
Until then he had a 📜 button and a panel of his own, with its own list of
verses, beside the 🧠 panel and ITS list. The owner, on Al Imran: one said
ar-Raghib explained ten verses and the other that the tadabbur explained
five, perhaps different ones; "merge the two together… you can write that
this is ar-Raghib al-Isfahani's explanation inside the tadabbur, but merge,
because what you are doing separates the two and does not deliver the whole
meaning"; and then "not just this one, for all quran". So now:

* ONE button (🧠). His notes are fetched only once it is pressed
  (`iitwRaghibStart`, the same lazy parts as before).
* ONE box under each verse (`iitwExplainAyahHtml` in js/quran.js): the
  tadabbur first, then his part INSIDE the same box, headed "📜 شرح الراغب
  الأصفهاني لهذه الآية" (`iitwRaghibAyahHtml`). A verse he explains and the
  tadabbur has not reached gets the box with his part alone.
* His introduction is inside the 🧠 panel (`iitwRaghibPanelHtml`), and the
  panel has ONE list of explained verses: the tadabbur's and his notes'
  together (`iitwExplainedVerses`), runs of three or more printed "1–243".
  In the five surahs his tafsir reaches, the list's last sentence says his
  own words are under every verse except the ones with nothing of his.
* The parchment colours stay, so the reader still knows whose words are
  his. Never give him a button, a panel or a list of his own again;
  tools/functest.py (quran_tadabbur_and_raghib_panels) fails if anyone does,
  and cross-checks the list against the data in surahs 3, 7 and 41.

## The sources (all in the scratchpad `raghib/` folder of that session; re-fetch from OpenITI)

* Tafsir: OpenITI `0502RaghibIsbahani.Tafsir.Shamela0009231-ara1` — the
  PRE-CLEAN file (keeps the page markers). Shamela book 9231. It survives
  from al-Fatihah to the end of al-Ma'idah (5 volumes as Shamela numbers them).
* al-Mufradat (Shamela 23636), al-Dhari'a ila Makarim al-Shari'a (1390),
  Tafsil al-Nash'atayn (21562) — same OpenITI author folder.
* PAGE CONVENTION: a `PageVxxPyyy` marker CLOSES page yyy — the text before
  it is page yyy. Shamela's link id for (vol, page) = (1-based position of
  that marker in the file, counting PageV00P000) − 1. Checked against
  shamela.ws: id 50 = vol 1 p. 49, id 700 = vol 2 p. 498, id 1400 = vol 3
  p. 1199.

## The pipeline (scripts in the same folder)

1. `segment3.py` — cuts the tafsir into per-verse passages. A lemma is a
   paragraph that opens with «قوله …: {…}» (vols 1-2) or «قوله …: (…)»
   (vols 3-5); the quotation is looked up WHOLE in the KFGQPC text, which
   gives the verses it covers; typing errors are handled by matching the
   opening and closing words separately, and by the edition's «الآية (N)»
   labels. Then the heaviest chain in verse order (a phrase re-quoted in
   passing must not open a new passage). `gen_full.py` attaches a verse he
   treats inside the passage beside it (by its words, or — eight of them —
   found by reading, listed in the script with his words).
   **Result: 786 of the 789 verses of surahs 1-5 have his words. Nothing of his
   survives on 3:31 (referred to on 3:32, but the passage is not in the
   text), 4:52 and 5:92 — and the reader says so under those verses.**
2. `gen_full.py` — writes js/raghib/full/<s>-<k>.js: everything he wrote on
   each verse, every quotation of the Quran replaced by the Mushaf's words
   (qquote.py) with its reference when it occurs in one place; a quotation
   that cannot be found is shown in «…», never in ﴿…﴾; page turns kept as
   ⟦v:p⟧ and drawn as page tags. ~2.7MB in ~24 chunks, fetched only when
   "Everything he wrote on this verse" is pressed.
3. `build_raghib.py N` — the NOTES for surah N from notes/N.txt (format at
   the top of the script): heading, his words (`said`), plain English and
   plain Arabic, and the verses he connects it with. It FAILS unless every
   excerpt of `said` is found in the book (letters compared without marks
   and hamza spelling; a typing error of the digitisation may be corrected —
   each correction is printed "book→mine" to be read), and it READS the
   volume/page from where the excerpt sits (never typed). Every verse is
   written plainly in {…} in the notes and cut from the KFGQPC text here; a
   ﴿ typed into a note is refused.
   A surah's notes are written in PARTS of at most 160KB (`PART_BYTES`):
   js/raghib/<s>.js when it fits in one, else <s>-1.js, <s>-2.js … A part
   never splits a verse, and parts are cut greedily from the start, so adding
   notes at the end leaves the earlier files (and readers' cached copies)
   unchanged. Al-Baqarah's notes alone will run to ~2MB.
4. `index_raghib.py` — js/raghib-index.js (always loaded; content hash per
   file so a changed file beats the cache). notes.parts = [[name, hash,
   first verse, last verse], …].

## "How he teaches us to see the religion" (js/raghib/intro.js)

The owner's words: "his explanations and his connections and how we should
view Islam". The 🧭 button in the panel opens fifteen passages from al-Dhari'a
ila Makarim al-Shari'a (D, Shamela 1390, ed. al-'Ajami, Dar al-Salam 2007) and
Tafsil al-Nash'atayn (T, Shamela 21562, Beirut 1983): what a human being was
created for (building the earth, worship, vicegerency), between the beast and
the angel, human to the degree one worships (and why ar-Rahman puts "taught the
Quran" before "created man"), what worship is and why Allah asks it, reason as
revelation from within, two messengers, knowledge planted in the soul, the law
as medicine/water/light, purity of soul, governing oneself first, duties
before the noble traits, the work given to humans alone, earning a living as
worship, why people love different trades, and life as a journey.
`build_intro.py` from notes/intro.txt ("@@ D" / "@@ T" blocks) — the same
letter-by-letter check as the notes. PAGE CONVENTION, checked on shamela.ws:
in both files a PageVxxPyyy marker CLOSES page yyy; Shamela id = marker
position + 1 in D (1390/20 = p.78, 1390/82 = p.141), position − 1 in T
counting its PageV00P000 (21562/10 = p.31). scratchpad dh.py prints a
chapter: `python dh.py D "ما لأجله أوجد الإنسان" 7`.
The panel exists only where RAGHIB_INDEX has the surah (1-5 until the
al-Mufradat entries for 6-10 are built); test_intro.py checks it.

## How the notes reach the reader (js/raghib.js)

Pressing 📜 draws every box at once; a box whose part has not arrived shows
"Loading his notes on this verse…" and carries `data-rg-part`. The part the
reader will reach first is fetched at once; the rest by an
IntersectionObserver whose root is the MODAL (it is `.modal` that scrolls,
not the page) with a 2500px margin. Measured traps, all fixed and covered by
the scratchpad's test_parts.py (run it after any change here):
* the first verse's box sits ~1,500px below the panel's own text, so an
  observer alone loaded nothing until the reader scrolled;
* a SMOOTH jump from the coverage list crossed parts that filled in behind it
  and stopped 8,700px short — the jump is instant now;
* a part filling in above the screen pushed the verse being read down by
  ~5,000px wherever the browser does no scroll anchoring (Safari). rgFillPart
  scrolls on by exactly the growth of boxes that START above the modal's top;
  the modal has `overflow-anchor: none` so Chrome does not move it a second
  time. And main.js wraps ﴿…﴾ in the Mushaf font from a MutationObserver —
  AFTER the fill — which changed the heights by 20px: rgFillPart calls
  iitwMarkQuran itself before measuring. Result: the verse moves 0.1px.
* The Browser pane of the desktop app draws no frames while hidden (rAF and
  IntersectionObserver never fire there): test in Playwright, not the pane.

qquote.py knows the Imla'i/Uthmani spellings that differ in some places only
(إبراهيم in al-Baqarah, النبيين, الليل, يحيي, داوود, يستحيي, ووري, تحيي,
يبسط, and a feminine ة the Mushaf writes ت: امرأت، نعمت، رحمت …, and a
hamza after alif the Mushaf writes on a ya: وراي، وإيتاي، تلقاي، آناي، لقاي)
and tries them only when the quotation is not found as written.

check-quran.sh now proves every ﴿…﴾ under js/raghib/ is a run of whole
words of one verse of js/quran-text.js (4,550 of them at first build).

## Status

* Notes (plain words + connections): al-Fatihah done — 23 notes, every verse
  (1:3's two names are explained by him under the Basmala; the note says so).
  Al-Baqarah 1-243 done verse by verse — then, at the user's request
  (2026-09-15: "too much time … concentrate on the important verses without
  explaining each and every one"), KEY VERSES ONLY: 245, 249, 255-261, 264,
  267, 275, 286 — al-Baqarah finished (352 notes). Al 'Imran: 7, 19, 64,
  103, 110, 134, 159, 191, 200 (9 notes). An-Nisa': 1, 36, 58, 59, 82
  (5 notes). Al-Ma'idah: 2, 3, 8, 32, 48 (5 notes) — the tafsir ends at
  5:120. Surahs 6-10 are explained from his dictionary instead, by
  `python build_mufradat.py SURAH [--write]`: it imports build_raghib,
  swaps in al-Mufradat as the book (so every `said` is still checked
  letter by letter and the page is read, not typed), and marks each note
  book:"M" — RG_BOOKS.M in js/raghib.js prints «المفردات في غريب القرآن، ص N»
  with no link, since that digitisation has no page ids. Done so far:
  6:59, 6:122, 7:199, 8:2, 8:29, 9:128, 10:57. `python mf.py "phrase"`
  prints the entry around a phrase, as printed.
  Vols 2-5 print Quran quotes in ( ): write them { } in `said`.
  A heredoc longer than ~12KB is truncated by the shell: write a notes
  file one note at a time (`cat > f <<'X'` then `cat >> f <<'X'`). `python show3.py <s> <v> <v>`
  prints a passage; write notes/<s>-<v>.txt; `python
  build_raghib.py 2` until "problems: 0"; then `--write`, index_raghib.py.
  The book's typos are corrected in `said` only when certain (the build prints
  each book→mine difference: 2:214 «بمنحة»→«بمحنة», «أثر النحل»→«إبر النحل»,
  al-Mutanabbi's line); anything doubtful stays as printed.
  In the plain-language fields, restate only what holds: where his science is
  of his age (e.g. the arithmetic at 2:196), keep it to his words in `said`.
  Where his reasoning is his age's and not the verse's — the humoral medicine
  at 2:219/2:222/2:223, the philosophers' "the female is the passive power"
  at 2:228 — leave it out of the note altogether and give the verse's points.
  A report the hadith scholars judged weak (the "greater jihad", 2:218) is
  not restated as the Prophet's words; the note says it is weak and gives the
  authentic hadith. Where his order of events differs from an authentic
  report (the stages of the wine ruling, 2:219), the note names the report.
  A verse he quotes in ( ) inside `said` is written { } like any other, so it
  shows as the Mushaf's text (paren_q.py lists any left) — EXCEPT where he is
  giving another reading than Hafs (2:119 «ولا تسئل», Nafi'): the Mushaf's
  text would then show the opposite of what he says; leave it in ( ).
* A box whose notes are still loading keeps its full-text button; when the
  notes arrive only the "loading" line is replaced, so a full text the reader
  opened meanwhile stays open (test_fullopen.py).
* His full text: every verse of surahs 1-5.
* "How he teaches us to see the religion": done — 15 sections (above).
* Done since: al-Baqarah to the end, then Al 'Imran, an-Nisa' and
  al-Ma'idah by KEY VERSES (the owner, 2026-09-15: "concentrate on the
  important verses without explaining each and every one"), and surahs
  6-10 from al-Mufradat — so all ten surahs now carry his explanation.
* Still to write: a section on his method in the tafsir (his Muqaddima,
  vol. 1); more key verses in 3-10 whenever there is time.

## 22 Dec 2026 — al-Mufradat for the rest of the Quran

The owner, after the merge: "ايوه ابدأ أضف المفردات لباقي السور" — add
al-Mufradat to the remaining surahs. The September scripts (build_raghib.py,
build_mufradat.py, mf.py) had lived in a session scratchpad and were gone, so
the pipeline was rebuilt INSIDE THE REPO: `tools/raghib/mufradat.py`, notes in
`tools/raghib/notes/<surah>.txt`. It reproduces the old 8:29 note exactly
(pp. 633-634, the same Mushaf text). What it does:

* **The book**: OpenITI 0502RaghibIsbahani.Mufradat.Shamela0023636-ara1 (the
  al-Dawudi edition the 6-10 notes were checked against), fetched once into
  C:\Users\User\.claude\iitw-raghib-cache\mufradat (env IITW_RAGHIB_CACHE).
  A PageV01Pyyy marker CLOSES page yyy. A verse is cited "words [السورة/ N]".
* **Finding verses**: `cites S --explained` (only where he goes on to explain
  the verse: أي، يعني، معناه، قيل… after it; T marks a verse that already has
  a tadabbur box), `verse S:A` (every citation with his words around it).
* **Checking**: every excerpt of `said` (split on " ... ") must be found in
  the book, letters only (no marks; one hamza and alif; ى=ي, ة=ه), citations
  blanked; `{s:a|the book's words}` is the book form for the check and
  tad_lib.QF's Mushaf words for the page; two refs side by side on
  consecutive verses make one ﴿… ۝ …﴾. The book's typos stay in `said`
  (12:86 prints «نما أشكوا»; the Mushaf's text replaces it inside ﴿﴾); where
  a clause is corrupt (16:90's «يعطي ما عليه، ويأخذ أقل مما له» for justice)
  the note quotes around it rather than correcting him.
* **Pages**: p/pe as before; a note drawn from places that are not one run
  of pages also carries `pg`, and rgPagesText (js/raghib.js) / rg_pages
  (build-verse-pages.py) print "pp. 89, 437, 474" — never one range that
  would claim the pages between.
* **Loose Quran**: the site's own rule (CLAUDE.md, life pages) — four words
  of a verse in a row outside ﴿﴾, or two inside « », in `said`, `ar`, `hAr`
  or a link's Arabic label, refuses the note.

Done 22 Dec (two key verses a surah): 11:43, 11:114; 12:18, 12:86; 13:11,
13:28; 14:7, 14:24; 15:9, 15:88; 16:90, 16:125; 17:23, 17:24; 18:46,
18:110; 19:4, 19:96; 20:25, 20:44 (commit 99c6af366). Then 21:35, 21:87;
22:46, 22:78; 23:1, 23:115; 24:37, 24:39; 25:63, 25:74; 26:89, 26:225;
27:19, 27:62; 28:24, 28:56; 29:2, 29:45; 30:22, 30:30 (commit fe3ac703d).
Then 31:13, 31:18; 32:16; 33:21, 33:72; 34:46; 35:28; 36:39, 36:40;
37:102; 38:26, 38:44; 39:10, 39:53; 40:19, 40:60 (one note where a surah
had only one verse he explains at length). 36:40's سبح passage cites
al-Anbiya 33, but its words (with the و) are 36:40's, so it is tagged
36:40. In 31:13's ظلم entry he also tells, ungraded, the report about
6:82 and Luqman's words; it is not restated (commit 9021e7fd3).
Then 41:53; 42:11, 42:38; 43:36, 43:67; 44:4; 45:23; 46:15; 47:24;
48:29; 49:12, 49:13; 50:16, 50:18. Left out: passages inside the
editor's square brackets (46:15's "forty years" lines under شد, and
the muhkam/mutashabih discussion under شبه that 42:11 could have used).
Tool fix in that batch: CITE (the citation pattern) let a "[" inside,
so an editor's "[" swallowed the text up to the next citation in 4
places and `show`/`check` could not find it; 11-50 all re-checked at
0 problems after the fix (commit 2f49e6359).
Then 51:49; 52:48; 53:32, 53:39; 54:17, 54:49; 55:27; 56:10; 57:20;
58:11; 59:9, 59:19; 60:8. 52:48's صبر passage cites al-Tur 48 but
prints "فاصبر لحكم ربك", al-Qalam 48's wording, so that quote is tagged
68:48 and the note says so. Left out on purpose: 56:79 (his reading
"only one who has purified himself reaches its realities" would sit
under the verse as if it were the ruling on touching the Mushaf) and,
in 55:27, the وجه passage ("قيل: ذاته") — only جل is used.
Skipped on purpose in the 21-30 batch: the hadith ar-Raghib cites without a
grading ("المؤمن هين لين", "اللهم أغنني بالافتقار إليك", "جاهدوا
أهواءكم", "كاد الفقر أن يكون كفرا"), and al-Balkhi's view on khalil
(23:2 waits: the saying in its entry prints "روي: روي:"). 28:56's
second kind of guidance quotes 32:24's words (the book cites al-Anbiya
73, whose wording differs), so the quote is tagged 32:24.
Next: 61-114, a batch at a time; update the "Recently Added" blurb
(build-recent.py + its English AND Arabic in js/i18n.js), which says how
far the notes reach ("now as far as Surah Al-Mumtahanah").


# PART 32 - Two things a reader asked for, and a check that runs itself

## The reading size (A− / A+ in the surah reader)

The Mushaf line is 1.72rem. On a phone held at arm's length, and for older
eyes, that is small — and the site had no way to make it bigger. Two buttons
beside Stop set ONE number, `--rq-scale`, on `#modalBody`; the CSS multiplies
by it in four places (the verse, the basmala, the translation, and the modal's
own font-size, which carries it down through every panel, since the panels are
all sized in em). Steps 0.85 → 1.75, kept in `localStorage` under
`iitw-quran-scale`, every read and write guarded so a private window just
opens the reader at its normal size. The toolbar buttons are sized in rem, so
they stay put while the reading text grows.

## Searching the Quran's own words (js/quran-search.js)

The page could find a surah by name or number; a reader arrives with a word.
The whole Mushaf text is already in the page (js/quran-text.js), so the search
needs no network call. What it took to make it right:

* **Whole words, never a bare substring.** على inside فعلى, ألم inside الألم:
  that trap has produced four live bugs on this site already. Each verse is
  split into words, and a word matches only after the attached prefixes
  (وبالـ، فالـ، لل، ال …) and the attached pronouns (ـه، ـها، ـهم، ـكم …) are
  peeled.
* **The dagger alef is an alef, not a mark.** Deleting it (which is right when
  matching quotations against the book) turns ٱلۡيَتَٰمَىٰ into اليتمى, which
  nobody types. It is turned into ا before the marks are stripped.
* **The Mushaf's spelling is not the spelling people type.** ٱلصَّلَوٰةَ is
  الصلواة with the marks off; ٱلرَّحۡمَٰنِ is الرحمان. So when the strict
  search finds NOTHING, and only then, the three weak letters ا و ي are
  dropped from both sides. That alone was too generous — الربا and لرب come
  down to the same skeleton — so the fallback also demands the same opening
  two letters and about the same length. الصلاة → 58 verses, الرحمن → 54,
  الربا → 5 (starting at 2:275), and محمد → 4, which is the right number.
* A Latin query searches the translation instead, by words, with no regex
  built from what the reader typed (an unescaped bracket would throw).

`iitwOpenAt(s, a)` opens the surah and waits for the verse to be drawn before
scrolling to it — the reader builds asynchronously — and marks it for two and
a half seconds so the eye can find it.

## The weekly check (.github/workflows/weekly-check.yml)

Mondays, and by hand from the Actions tab. It runs the same three scripts that
run before every commit (images, home-page numbers, every ﴿verse﴾ against the
Mushaf text) and then fetches from the LIVE site every file the Quran page
needs, plus the version stamp on quran.html — so a half-finished deploy, or a
path that changed, is caught when nobody is looking. A failure mails the owner.

## A trap in this environment, for whoever works here next

A heredoc longer than about 12KB is TRUNCATED before the shell sees its end,
and the error looks like an unclosed quote on a line in the middle of the
file. Write long files one piece at a time (`cat > f <<'X'` … then
`cat >> f <<'X'`). Worse, backslashes inside a heredoc are not passed through:
`` arrives as ``'s single form and `ؐ` arrives as the character —
which produced an "Invalid regular expression" on the live page once. Write
JavaScript that needs no backslashes, or patch the file afterwards with Python.

# PART 33 - Five things: coming back, reading at night, finding, and weight

The owner asked for five in one go: continue where you left off, a dark mode
and a text size that hold everywhere, one search and a navigation that fits,
a "Recently Added" that cannot go stale, and a lighter site. They are done and
each one is verified on the live URL, not locally only.

## 1. Continue where you left off (js/resume.js, `#resume` on the home page)

`localStorage["iitw-resume"]`, nothing sent anywhere, kept 60 days. The home
page opens with at most three chips: the saved place first (💾), then the last
surah (📖), the last story (📜), the last page (📂). The Quran page writes its
entry in `openSurah` and again in `iitwMarkFinished`; stories are watched with
an IntersectionObserver at `rootMargin: "-45% 0px -45% 0px"` so the card in the
MIDDLE of the screen is the one remembered, and the watcher retries six times
because those cards are rendered after the page loads.

The page name in a chip is read from the navigation link's own label, not
typed — that is what makes it translate in Arabic mode with everything else.
The title and the Arabic title of a story are read from `.story-title` and
`.story-title-ar` separately, for the same reason.

The top of the home page was reordered to match: hero → `#resume` → the daily
plan → the situations. A reader who has been here before now lands on their
own place; a first-time reader sees exactly what they saw before, because the
box renders nothing (`hidden`) until there is something to show.

## 2. Night reading and the text size, on every page (js/reading.js)

Three buttons — A−, A+, 🌙 — injected into `header .nav-wrap` BEFORE
`.nav-toggle`. Not into the nav itself: the nav is behind the hamburger on a
phone, and a control you cannot reach is not a control. They carry
`dir="ltr"` so A− and A+ do not swap in Arabic.

* **Theme** in `localStorage["iitw-theme"]`, on `:root[data-theme]`. Until the
  reader chooses, the phone's own setting is followed. Every page has a tiny
  script in `<head>` that stamps the attribute BEFORE the first paint —
  without it the page flashes white and then turns dark, which reads as a
  fault.
* **Size** in `localStorage["iitw-text-scale"]`, steps 1 → 1.35, applied as
  `document.documentElement.style.fontSize`. It is the site's text; the surah
  reader keeps its own `--rq-scale` (PART 32) on top of it.

**The token sweep that made dark mode possible.** `--green-dark` was the INK
in 176 places and the BACKGROUND in 15. One variable cannot be both in a dark
theme, so: `--green-deep` for the dark-green surfaces, `--bg`, `--card`,
`--cream`, `--cream-line` for the paper, and then 83 hard-coded white
backgrounds and every cream pair were moved onto them. What remained is
generated: 182 dark overrides between guard comments at the end of
css/style.css, written by scratchpad `gen_dark.py`, and `scratchpad/darkaudit.py`
walks EVERY element of every page looking for a light surface or dark-on-dark
ink. It comes back empty on all 18 pages; run it again after touching colour.

## 3. One search, and a header a reader can scan (js/nav.js)

Eleven links in the header meant nobody read any of them. The nav is now five
— Quran, Hadith, Sunnah, Stories, Guidance — and a **More ▾** dropdown holding
the rest in two named groups ("Read and learn", "Check and find"), with
`aria-expanded`, Escape, and click-outside.

The 🔎 in the header opens one overlay that sends the query to
`search.html?q=` — the site already had a search page, and readers were not
finding it. "/" and Ctrl-K open it from the keyboard.

Two things this broke and how they were fixed: the overlay had `hidden` AND
`display:flex`, so an invisible box swallowed every click on the page (the fix
is the global `[hidden] { display: none !important; }` — keep it); and the
hamburger did not appear until 1500px while the new controls needed room at
1280px, so the breakpoint moved to 1100px and the header compacts below 620px,
dropping the brand name below 430px. Re-measured at 1101 / 1280 / 1440 and at
390, both languages, no overflow anywhere.

## 4. "Recently Added" is written from git (build-recent.py → js/recent.js)

That section was seven cards typed into index.html. They said "recently" for
as long as nobody edited them — months. Now `build-recent.py` asks git when
each part of the site last had real work done on it, sorts the areas newest
first and writes `js/recent.js`; the page renders the newest six into
`<div class="grid" id="recentGrid">`, each with the day it was last worked on.

What counts as real work is the whole difficulty, and it is all in that file:

* `bump-version.sh` rewrites `?v=` in every HTML file on every commit, so the
  stamp is stripped from a line before the line is judged.
* A commit that touches **eight or more** HTML files is a site-wide pass (a
  header, a script tag, the brand): for such a commit only an area's own data
  files count.
* The shell filter (`<script`, `data-theme`, `nav.js` …) runs over **HTML
  only**. js/reading.js is ABOUT `data-theme`; filtering its own source would
  make the work that built it read as no work at all.
* The stories, the hadith, the lives and the worship steps are four sections
  of ONE 500KB js/data.js, so those areas name their own array
  (`symbols=[("js/data.js", "PROPHET_STORIES")]`) and only changes INSIDE the
  array count. The array's line range is read from the file as it was at that
  commit, and hunk positions are compared against it.
* Uncommitted work in the tree is dated today, so the commit that ships a
  section is the one that dates it.
* An area with no content change in the last 250 commits gets NO date and
  sorts last, rather than borrowing the date of a site-wide pass.

The wording lives in the AREAS table in English on purpose: js/i18n.js carries
the Arabic for every title, blurb and button, exactly as for the rest of the
site. Add an area → add its Arabic, or the card will be English in Arabic
mode. `bump-version.sh` regenerates the file before every commit and the
weekly workflow fails if it is out of date.

## 5. The weight

**The pictures (shrink-images.py, phone-photos.py).** A 97KB logo was drawn 46
pixels wide in the header of every page, the app icon was 280KB, and a 340KB
photograph stood behind a heading that a phone shows 390px wide.

* Every JPEG is re-encoded progressive, long edge capped at 1500, quality
  stepped down until it is inside a 200KB budget. It only rewrites for a
  saving of 5% or more, so running it twice does not cost quality twice.
* The logo, the three app icons and the favicon are flat artwork with no
  partial transparency: as 128-colour PNGs they are indistinguishable at the
  size they are drawn. 482KB → 31KB for the icons, 97KB → 10KB for the logo.
* A `-sm` copy of every background photograph at 820px, served by a GENERATED
  block at the end of css/style.css (`@media (max-width: 820px)`), written by
  `phone-photos.py` from the rules already in the stylesheet — add a
  background tomorrow and re-run it. The four photo bands that carried their
  photograph in an inline `style=` now carry a class (`.pb-night` …), because
  a media query cannot reach an inline style.
* The home page on a phone: **1026KB of pictures → 290KB.**
* `check-images.sh` still demands ≥1000px for a full-width background and now
  demands ≥700px for a `-sm` copy. `shrink-images.py --check` fails if any
  image is over budget or a phone copy is missing.

**The Quran (quran-parts.py, js/quran-text/, the loader).** The text is 2.2MB
and quran.html downloaded and parsed ALL of it before it could show one verse.
It is now one file per surah in `js/quran-text/<n>.js`, and `js/quran-text.js`
is the loader:

* `iitwQuranNeed(n)` — one surah, awaited at the top of `openSurah` (surah 1
  too: verse 1 of it is the basmala above every other surah). 2KB for
  al-Fatihah, 172KB for al-Baqarah, instead of 2.2MB.
* `iitwQuranAll()` / `iitwQuranReady()` — the whole text, in batches of six.
  The word search, the Verify page and the word panel WAIT for it: half a
  Quran would give real-looking answers that are wrong. The search says
  "Loading the Quran's words…" and re-runs itself; the panel omits the count
  and warms the rest for the next word.
* The parts are asked for with the same `?v=` stamp the loader itself was
  asked for — read off `document.currentScript.src` — so a new reader never
  gets an old surah out of the browser cache.
* The rest is fetched when the reader FOCUSES the search box, not on load. A
  reader who opened one surah pays for one surah.
* **Offline is unchanged and was tested, not assumed.** All 114 files are in
  the service worker's CONTENT list, where js/quran.js and js/data.js already
  were — not in the install list, because install is killed if it takes too
  long (see the scar in sw.js). `CACHE_VERSION` went to `iitw-v4`. With the
  network off: Ya-Sin, al-Kahf, ar-Rahman and al-Falaq all open and the word
  search still answers.
* `quran-parts.py --check` proves the 114 files are there and hold 6,236
  verses with a translation and a page for every one. **check-quran.sh reads
  the parts now** — any tool that used to read the one big file must read
  `js/quran-text/<n>.js` (there is a five-line reader in check-quran.sh).

**What is still heavy, and is the next thing to do.** js/tadabbur.js is
**1.3MB** and quran.html loads all of it on every visit. It is keyed by surah
(`TADABBUR[2] = {…}`), so it splits the same way the Quran text did — the work
is that `TADABBUR_INTRO`'s box counts verses across all 114 surahs at first
paint, so that count has to be generated into a small file first. After that,
js/data.js (482KB, loaded on every page) is the next one.

# PART 34 - Two faults from the owner's own screen, and the class behind each

He sent two screenshots: the staff dashboard's analytics panel entirely in
English while the site was in Arabic, and the numbers strip under the home
page hero fading into a sheet of WHITE in the dark theme, with labels on it
that could not be read. Neither was one missed line; each was a class.

## The dark theme could not see gradients

`gen_dark.py` rewrites a pale SINGLE colour into a dark tint, and
`tools/darkaudit.py` reads an element's computed background-COLOR. Neither
of them can see a colour written inside a **gradient**, a **shadow ring**, or
a **keyframe**. Twelve surfaces were therefore still light in the dark theme,
and one of them — `.card .icon`, the tile behind the icon on every card — is
on every page of the site.

* All twelve now have a `:root[data-theme="dark"]` rule of their own, in a
  hand-written block after the generated one (the generator would overwrite
  them, and it cannot produce them).
* The verse-found flash became a token, `--flash`, because a keyframe cannot
  be overridden per theme any other way.
* **`tools/lightscan.py`** walks every rule for a colour lighter than 0.62
  luminance in any background or shadow and fails if it has no dark rule.
  `--check` runs in the weekly workflow. Run it after adding a gradient.
* `tools/darkaudit.py` now reads gradient stops as well as flat colours.

The staff dashboard had the same fault from its own `<style>` block: white
panels, white tab buttons, a glowing delete button. It uses `var(--card)` and
two new tokens (`--del-bg`, `--del-ink`) now, so it follows the theme.

## English in Arabic mode, on a page no audit could open

staff.html redirects to login.html when there is no session, so every audit
this site has ever run saw the login page and reported it clean. Behind the
login, **all 219 strings were English**. To audit it, set the session first:

```js
localStorage.setItem("iitw-staff-session",
  JSON.stringify({ user: "Islam.younis.2026", at: Date.now() }));
```

`tools/leakaudit.py` does exactly that and walks every text node. Three
things had to be fixed before the translations could work at all:

1. **A sentence wrapped across lines did not match its key.** A paragraph
   written over four lines in the HTML arrives as one text node WITH the
   newlines and indentation inside it, and `AR["…"]` missed it — silently, so
   it looked like a missing translation. js/i18n.js now also indexes every
   key with its spaces collapsed (`AR_LOOSE`) and looks there second. Beware
   the trap in that code: index the flattened key even when it equals the
   original, or the map is empty for exactly the keys that need it.
2. **Everything the dashboard draws, it draws after i18n has run** — i18n.js
   is the last script on the page. Lists, counts and messages therefore
   stayed English however complete the dictionary was. The page now has
   `ar(en, arabic)` for strings it builds itself, `reI18n()` to run the
   dictionary over what was just drawn, and it redraws its panels on `load`
   and when the language is switched.
3. **Mangled text.** "No courses yet â the Courses page…" — the file had
   been read once in the wrong encoding. **`tools/textscan.py`** fails on
   Ã, Â, â€ or U+FFFD anywhere in the repo, and runs weekly.

Smaller things the same sweep found: the Verify page's footer was written
differently from every other page's, so it alone stayed English; "Admin only"
was white on gold (1.9:1).

**tools/** now holds the four audits — lightscan, textscan (both CI-safe) and
darkaudit, leakaudit (a browser and a local server) — each with what it can
and cannot see written at the top. Between them they cover the two bugs this
site produces most: something light in the dark theme, and something English
in Arabic.

# PART 35 - Contrast, measured: every text on every page against what is really under it

The owner's next screenshot: the footer in the dark theme, every link dark
green on dark green. `footer { color: var(--green-light) }` — a token that is
pale in the light theme and DARK in the dark one, used as ink on a surface
that is dark in both. darkaudit.py had called the page clean, because it
compared an element's ink with the element's OWN background, and a footer link
has none; its ground belongs to <footer>, three levels up.

So contrast is now measured, not guessed.

## tools/contrastaudit.py — every text, in both themes and both languages

For every element that holds text it walks up to the first ancestor that
actually paints (a solid colour, or every stop of a gradient — the worst stop
counts), composites translucent layers on the way, and computes the WCAG
ratio. It also opens what a load-time audit never sees: the Quran reader with
al-Fatihah and al-Baqarah, the Tadabbur, ar-Raghib and miracles panels, the
navigation's More menu and the header search. `--weak` shows 3–4.5:1 too.

The first full run: **2,122 pieces of text below 3:1, 77 distinct causes.**
Now: **0.** What they were, by class:

* **A flipping token as ink on a surface that does not flip** — the footer
  (1.06:1), the ayah banner's reference line, the course head's level. Those
  surfaces are dark in both themes, so their ink is a literal light colour.
* **White text on `--green` in the dark theme** — every primary button, the
  login button, active tabs and chips, numbered badges: 2.97:1. `--green` is
  an ACCENT and must be light on a dark page; a FILLED surface under white
  text is a different job. New token **`--green-fill`** (#1e7e45 light,
  #2b7a4b dark, 5.3:1 with white); all 32 filled-green backgrounds and the
  button gradients use it. In the light theme nothing changed.
* **Gold as the ink of small text on white** — references, "For example",
  counts, surah page counts, story themes: 2.3–2.4:1. New token
  **`--gold-ink`** (#8a6d10 light, #d7b551 dark). Gold on a dark surface
  (the modal header, the footer hover, the course price) stays `--gold`.
  Four near-identical literal ambers (#8a6508, #8a6d1a, #8a6a12, #8a6d12),
  each right on cream and 3:1 on the same box in the dark, are `--gold-ink`
  now; the tense notes' blue is `--blue-ink`.
* **White on gold** (the title badge on every prophet and companion):
  1.98–2.4:1 → dark brown ink.
* **Literal ink the generator cannot flip** — the grading lines on the
  Judgement page, the voice-bar warning, the "this part is unexpected" box,
  the Tadabbur "and if it said the other?" line, the Guidance warning box
  (now `--warn-soft-bg/ink`), the dashboard's unpublished warning.

## tools/photoaudit.py — text over a photograph, from the pixels

contrastaudit.py has to skip text over a photograph: the colour under the
words depends on the picture, the scrim, and the crop at this screen size.
So each such text is made transparent, its box is photographed, and the
pixels under it are measured — the median for the typical ratio, the 90th
percentile toward the ink for the worst patch. Desktop and phone, both themes.

It found: the verse on the Guidance beach band at 2.6:1 (the band scrim was
42% in the middle — now 56%), the home hero's outline buttons at 2.3:1 where
they crossed bright marble (they have a translucent backing now), and the
Courses hero line at 3.9:1 (brightest photograph; deeper scrim, full-strength
ink). Now 0.

Both run in the weekly workflow on the bundled Chromium
(`IITW_BROWSER=chromium`), against `python -m http.server 8791`.

**The rule these add, for whoever writes the next colour:** a token that
flips may only be used on a surface that flips with it. Ink on a surface that
is dark in both themes is a literal light colour; a filled surface under white
text is `--green-fill`; small text in gold is `--gold-ink`. Then run
contrastaudit.py — it will say so if not.

# PART 36 - The whole site debugged: two new test tools, and what they found

Asked to "debug the entire website and make sure mistakes are not there at
all". Two tools now do that on demand, and between them they found eleven real
faults. Everything below is fixed and was re-tested after the fix.

## tools/sitecheck.py — every page, loaded as a reader loads it

All 18 pages × Arabic and English × desktop and phone, scrolled top to bottom
so everything drawn on arrival is drawn, reporting: JavaScript and console
errors; failed requests and 4xx/5xx answers; images that did not load; ids used
twice; template text that leaked (undefined, NaN, [object Object], ${); a page
wider than the screen; links and buttons with no readable name; links to files
that do not exist and #anchors with no target. It also writes the external
links it saw to tools/.external-links.json.

Scroll with `behavior: 'instant'`: the site sets `scroll-behavior: smooth`, and
a scripted scroll then waits for its own animation — the Golden Age page (147,000
pixels tall) took a minute and a half per pass and looked like a hang.

## tools/functest.py — 29 features, used and checked

It does things and checks the RESULT: the language switch (and that it carries
to the next page), theme and text size, the header search and "/", the More
menu, the phone menu; the Quran grid and name search, opening a surah (110
verses of al-Kahf, the basmala, none on at-Tawbah), the reciter choice reaching
the audio request, the Tadabbur and ar-Raghib panels, the word search, a deep
link and the home page's resume chip, the word lens; al-Bukhari's books and
paging; Sunnah categories and search; Stories tabs and search; people search and
full lives; Golden Age and Judgement; the home page's sections, daily plan and
recitation player; the feedback form; Guidance's situation search, worship tabs
and dhikr counter; Verify on its own examples; the search page; course and
meeting codes; login refusing a wrong password in Arabic; the dashboard's tabs
and its refusal to publish without a token. One scenario plays al-Ikhlas for
real, verse by verse. Run it after any change to a page's behaviour.

## What was wrong

1. **The dashboard could erase the live site.** If neither GitHub's API nor the
   site's own copy of the settings loaded (GitHub allows 60 anonymous calls an
   hour; offline), `cfg` stayed the EMPTY default — and Publish would have
   replaced every recitation, course and payment detail with nothing. It now
   refuses (`CFG_LOADED`), and loads with the saved token so the limit does not
   apply.
   **And a race that made the same loss likely, introduced the day before**
   (PART 34's "redraw the panels on load"): the page's `load` event can come
   before GitHub answers, the redraw saved the EMPTY starting config as the
   draft, and the load then restored that draft over the real settings — an
   empty dashboard, a banner saying there were unpublished changes, and a
   Publish button that would have wiped the site. Proved on the old code (0 of
   5 recitations shown with the settings slowed down) and on the fix (5 of 5).
   Now: no draft is saved before the settings load, the redraw waits for them,
   and an empty draft is discarded rather than restored over real content.
   `staff_dashboard_never_loses_the_live_settings` forces both halves.
2. **The staff passwords were in plain text in login.html** — a public page.
   Now a salted SHA-256 per account; both real accounts were proved to still log
   in (the test read them from the previous commit and never printed them).
   **They are still in the repository's history: change them** with
   `python tools/staff-password.py <username>`. The login is a door, not a lock —
   anyone can set the session in the browser — publishing still needs the token.
3. **With browser storage blocked** (private browsing, strict settings) every
   page threw, i18n stopped, the Arabic page stayed English and the language
   switch did nothing. Every page now installs an in-memory stand-in at the top
   of <head> when storage is unavailable.
4. **Audio that could not play was silent and threw.** No connection, or
   everyayah.com down: 🔊 did nothing. The reader now says so. The player is also
   ONE reused audio element (a new Audio() per verse started from the previous
   verse's "ended" is not a tap, which iOS may refuse). NOT verified on an
   iPhone — say so if it is ever reported.
5. **A #surah- link on the Quran page itself did nothing** (only the hash
   changed). `hashchange` is followed now.
6. **Worship search only searched the open tab** — "sujud" on the "Before the
   prayer" tab found nothing. When the words are only in another stage it widens
   to all of them.
7. **The Hadith chapter view and the meeting page** drew white cards from their
   own `<style>` blocks, invisible to lightscan — which now reads page style
   blocks too. Gold small text on those pages (book numbers, hadith numbers,
   citations, prices) moved to `--gold-ink`.
8. **Login messages were English on the Arabic page.**
9. **A YouTube Short cost every visitor a 404** (Shorts have no maxres
   thumbnail); **two sections shared the id `j-trumpet`** (the journey's is
   `j-israfil` now); **three cards had `id=""`**.

## Checked and found right

Every outside service answers (the hadith collections, quran.com and
alquran.cloud, everyayah.com, Jitsi, the caption translator, Shamela); all 16
reciters have the Quran's first and last verse; the Quran text fallback opens a
surah from quran.com when the local file fails, in the Madinah spelling; all 17
arithmetic statements written in the site's text are correct; the Verify page
answers its examples correctly and never calls something fabricated merely for
not finding it.

## Not done here

Safari itself: Playwright's WebKit is not installed on this machine (about
100 MB from Microsoft's Playwright servers). With it, functest.py could run in
the engine the owner's iPhone uses.

---

# PART 37 - Pages put in reading order, and the mountain of gold

The owner (September 2026): the pages were "not organized as much as required" -
information came in the wrong order. His example: the Golden Age page argued why
a faith site talks about data centres BEFORE saying the site already covers that
subject. Then: add the hadith of the Euphrates uncovering a mountain of gold,
with his reading of it and every point he made, "simple, easy to understand,
with evidence" - on the Judgement page, the Golden Age page, and findable from
Guidance.

## The ordering pass (commit 9eeb833, and four more in the next commit)

The rule used on every page: a reader meets a thing before anything refers to
it, and a page tells one story before it changes subject - and says so when it
does.

- **judgement.html**: stages, grave, journey, detail, endmap, signs, treasure,
  places, rise, angels, alone. One person's road from death to their final home
  first; then the world's - the signs, where we stand among them, how it ends. A
  bridging paragraph (`.section-lead-switch`) marks the change. TOC rebuilt.
- **guidance.html**: worship and adhkar first (daily use), then what Islam is
  built on, the standards, hearts, the hardest questions, family law, sins and
  rulings, revival and bid'ah, then the road to the hereafter. The contents box
  has group labels (`.gd-jump-group`).
- **golden.html**: the closing is split. The three things happening now stay
  before #rise; "So what do we do now?" (gc-waiting, gc-treasure, gc-return,
  gc-win) comes after it (`part: "end"` in js/golden-closing.js, rendered into
  #closing-end). gc-united now opens by naming the Guidance section it builds
  on - the owner's example, fixed at its root.
- **prophets.html**: in the order they were sent, Adam to Muhammad ﷺ.
- **quran.html**: the surah list first, the five tadabbur questions after it,
  with a one-line pointer above the list (`.tad-pointer`).
- **index.html**: the numbers strip directly under "continue where you left off".
- **NOT changed, on purpose**: stories.html opens on the Dajjal story, and the
  recitations are the home page's last section - both at the owner's request,
  both marked by a comment in the page. CHECK FOR AN OWNER-INSTRUCTION COMMENT
  BEFORE MOVING ANYTHING.

**Four references the first pass missed**, found by sweeping every data file the
Judgement page loads for position words (above / below / further down / أعلاه /
أدناه / تحته / المتقدّمة): the Trumpet sign still said the signs sat "above the
fifteen stages"; the last card of "the end" still said "from here, the rest of
this page" (its en/ar had been corrected, its title and plain words had not);
the Mahdi card's "the section below" (it meant #rise, no longer next); and a
stage note pointing to "the angels above" (they are near the end). All four now
name where the thing is. **When a section moves, sweep EVERY field, plain words
included** - an outline reads titles and leads, and that is how these survived.

## The mountain of gold (js/treasure.js, rendered at judgement.html#treasure)

Ten cards in four steps. (1) The two narrations the sign's own card leaves out:
the instruction "whoever is present, let him take nothing from it" (al-Bukhari
7119, and Muslim), and Ubayy ibn Ka'b's narration of why they fight - "if we
leave the people to take from it, they will take all of it" (Muslim). (2) Where
it could be: the river, shrinking to record lows; and his reading - furat in the
Quran is sweet fresh water (25:53, 35:12, 77:27), and the fresh-water ice of the
North is melting over about a fifth of the world's undiscovered oil and gas
(USGS 2008). (3) Why the whole world would fight even knowing the hadith: the
cost of staying out; ninety-nine of every hundred, and the nuclear inference.
(4) What we are told to do: stay out (the fitnah hadith); you can only stay out
if you are strong (8:60, the strong believer); strength is unity under Islam,
not race, money or looks (3:103, 8:46, 49:13; the EU, the fifty states, $9.2
trillion - SESRIC 2025); and no date (7:187).

SIX RULES at the top of js/treasure.js. The ones most easily broken: the hadith
is certain, the ice reading is HIS reading and says so; the nuclear war is an
inference and says so; no date; the Arabic was cut, never typed - verses by word
position from js/quran-text (all 8 proved to be whole-word runs of the verse
cited), hadith from the fawazahmed0 hadith-api editions of al-Bukhari and Muslim.
The file was generated by a script that cut those texts; if a quotation changes,
re-cut it.

The Abu Hurairah narration and "a low river is not the sign" are NOT in this
file: they are on the sign's own card (js/signs.js) directly above, and a first
draft that repeated them was cut back. The sign card, the end-map node,
golden.html's gc-treasure and guidance.html's end-of-time note each carry a
sentence or two and a link (`.more-link`; `jMore()` on judgement.html) - never
a second copy.

He said the Euphrates is 30-40 metres deep. It is not - it is shallow and at
record lows, which if anything supports the plain reading. The page states the
river's real condition and sets out both readings fairly.

## Search

The Guidance search now covers the treasure cards (iitwAllCards, with `page`
from `TREASURE.searchPage`): a hit links to judgement.html#<card>, and the
heading says "On the site" instead of "On this page" when a hit lives
elsewhere. Deliberately NOT in iitwSets(): topics and the pillar lookup build
same-page links. Site search: judgement.html#treasure is in SS_SECTIONS, and
sw.js precaches js/treasure.js.

**A card key that is one common word claims every sentence containing it**,
under the heading "written for exactly this". Found because "the Euphrates will
uncover a mountain of gold" was answered with the card on writing a will: its
keys had "will". The whole site was then swept for bare function words used as
keys - "will" (the will card), "need" (the provision theme), "which" twice and
"going" (Sunnah), "when" twice (places.js) - and each became a phrase of TWO
content words. The matcher drops fillers (my, a, in, to), so "my will" is still
only "will". The treasure cards' keys follow the same rule: no "gold",
"drought", "weak", "gas", or الوحدة (which also means loneliness).

## Tests

functest.py gained judgement_mountain_of_gold, golden_mountain_of_gold_card and
guidance_finds_the_mountain_of_gold - the last includes seven questions that
must NOT reach the section ("what should I do…", the rain prayer, gold for men,
أشعر بالوحدة…). 33 of 33 pass.

---

# PART 38 - Two screenshots from the owner: four fault classes, and "Suggested reading"

Screenshot 1 (Guidance, Arabic, dark): he dictated "the mountain of gold at، the
end of the time". The right card came first, but under it sat hoarding gold (on
the word "gold"), and its reference read "(35-9:34)". Screenshot 2: the
microphone's status line in both languages at once, a cut-off English voice
label, and an Arabic comma inside an English sentence. Each was a sample of a
class; each class is fixed at its root and has a test.

## 1. One word of a phrase is a fragment, not a subject (guidance.html)

- "end" (ends, ending, ended) and نهاية، اخر، اخرى، زمان، زمن joined GENERIC
  ("time" was already there): "end" alone had put witr, travel and sleep under
  the answer.
- `answeredByPhrase`: once a card met a key of two or more words in full, the
  verses and the Sunnah take the cards' bar (a key of theirs met, or two
  distinct real words); hadith and worship always had it. Words are counted
  with `tokens()`, NOT the GENERIC list - it holds ذهب as the verb "went", and
  «جبل ذهب» shrank to one word, so the Arabic of his own question lost its
  answer until that was changed.
- New topic `end-times`, gated on whole phrases only, answered from
  js/endmap.js (the map's title, the first paragraph of its lead, the four
  phases, links to #endprep and judgement.html#treasure). A card that met its
  own phrase ("the mountain of gold at the end of time") takes precedence.
- The hoarding theme's one-word keys: منع became منع الزكاة ("منع الحمل" is
  contraception), كنز became كنز المال / يكنزون. tr-when's keys were narrowed
  to the Euphrates so general "when is the Hour" questions reach the map.
- Measured on 46 natural questions before and after: 8 answers changed, every
  one for the better; the other 38 are identical.

## 2. Text written in both languages at once

- `iitwSay(el, en, ar)` in main.js writes a status as two spans. Every
  microphone status (Guidance, Sunnah, the feedback form) goes through it.
- i18n.js now translates `title` and `aria-label` as it does placeholders: 26
  tooltips and 27 placeholders and labels are English in the markup with their
  Arabic in the dictionary.
- An `<option>` cannot hold two spans, so a select is BUILT in the reader's
  language and rebuilt on the new `iitw-lang` event (i18n.js fires it on a
  real change, and once at load): the Arabic voice picker (main.js), the
  reciter picker (quran.js), the meeting's language pickers.
- **tools/mixscan.py** reads the SOURCE, so it sees states a DOM walk never
  reaches (the microphone's lines appear only while it listens): strings with
  English and Arabic words written by textContent / alert / placeholder / the
  toast, title / aria-label / placeholder / optgroup-label attributes, and
  literal option text. `--check` is now in the pre-commit list
  (06-content-guide.md). leakaudit.py remains for text built from data.
- Still English in Arabic mode, and not the site's text: recitation titles
  entered in the staff dashboard with no Arabic title.

## 3. A Latin-digit range inside Arabic reads backwards

After Arabic letters the bidi rules treat Latin digits as Arabic numbers, and a
hyphen does not join Arabic numbers: "سورة التوبة (9:34-35)" showed as
"(35-9:34)". `iitwIsolateRanges()` in i18n.js wraps every such range in an
invisible left-to-right isolate, in every text node in Arabic mode. Measured
on the page: the "9" now sits left of the "35". Arabic-Indic ranges are left
alone - they already read correctly right to left.

## 4. The recogniser punctuates in its own language

`iitwCleanDictation()`: a transcript with no Arabic letters gets Latin
punctuation. Guidance, Sunnah, the feedback form, Verify, Meeting captions.

## Suggested reading (index.html#suggested)

His idea: the best sections are deep in the pages and the home page never
named them. Eight doors, each written as the question that makes a reader want
the answer: the mountain of gold; al-Fatihah and al-Baqarah read as one story
(quran.html#story-1 / #story-2 - new: opens the surah AND its story panel);
why we fell; will we rise again; the three places; what is in your hand;
Paradise's hundred degrees. Rules in the comment above it: few, every promise
matched to what its section says, no door repeated from "Start from where you
are". From that grid, "Why are Muslims behind today?" went (the "why did we
fall" door opens it), and the Mahdi door, which pointed at the top of
#misunderstood, now opens #mis-waiting.

## Tests

functest.py gained guidance_no_fragment_answers,
arabic_mode_ranges_read_left_to_right, statuses_and_labels_in_one_language and
home_suggested_reading.

---

# PART 39 - Fifty more verses explained, seven in each of the seven long surahs

The owner, 24 September 2026: keep going with the explanations and the
connections on the Quran page — "fifty verses, explained, and connected",
concentrating on the seven biggest surahs, "and if there is any scientific
information that was discovered lately, point that up".

## What was added

js/tadabbur.js went from 380 verse entries to 430. The seven long surahs were
the thinnest part of the file and are now the thickest after al-Fatihah:

| surah | was | now |
|---|---|---|
| 2 al-Baqarah | 25 | 33 |
| 3 Aal-Imran | 6 | 13 |
| 4 an-Nisa | 4 | 11 |
| 5 al-Ma'idah | 2 | 9 |
| 6 al-An'am | 3 | 10 |
| 7 al-A'raf | 4 | 11 |
| 9 at-Tawbah | 2 | 9 |

Each entry carries the same shape the file already used: why the verse sits
where it does, one or two words with what they add (`strength` on every
claim), and one or two **links** — the verse elsewhere that completes the
thought, with its own text and a line saying how the two meet. Several carry
a `misunderstood` block where a verse is commonly misread (2:22 and the flat
earth; 2:219 and "no benefit at all"; 3:110 and "we are the best nation";
2:275 and profit).

## Five science cards (js/miracles.js, 10 -> 15)

New surah keys 2, 4 and 7. Every card obeys the six rules at the head of that
file — graded, with the classical reading beside it, and a date and a name on
the science:

- **2:22** the sky as a building and a guarded roof — ozone (Hartley 1881,
  Fabry and Buisson 1913) and the magnetosphere (Van Allen, 1958). PARTIAL,
  because the Quran itself says what the roof is guarded from, and it is not
  meteors.
- **2:26** "a mosquito, or what is above it" — the old reading "smaller than
  it", and the microscope (Hooke 1665, Leeuwenhoek 1674-1676). PARTIAL.
- **2:29** the seven heavens as the layers of the atmosphere. NOT-ESTABLISHED,
  and on the page refuted: the Quran puts the stars in the nearest heaven, and
  the standard layer count is five, not seven.
- **4:56** skins replaced so the punishment is tasted — nociceptors in the
  skin, and the numb centre of a full-thickness burn (Blix 1882, Goldscheider
  1884, von Frey). PARTIAL: the classical reading already said renewed skin
  means renewed pain.
- **7:54** the night pursuing the day rapidly — the terminator sweeping west
  at about 1,670 km/h (rotation: Copernicus 1543, Foucault 1851). PARTIAL.

## How it was written, and the check that kept it honest

No Arabic of the Quran was typed — not in the verse field, not inside the
prose, not in the links. **tools/quran-cut.py** cuts every quotation out of
js/quran-text by word POSITION (`part(2, 22, 4, 6)`), because a typed word
differs from the Mushaf's in a mark and the difference is invisible on screen.
**tools/checkcuts.py** then re-reads the file and proves every ﴿…﴾, every
link verse and every quoted word is a run of whole words of a real verse, and
flags any cut left dangling on a conjunction. It caught four typed quotations
that looked right and were not, and a dozen spans that ended mid-sentence.

One entry was rewritten after it was written: 9:6 repeated the sword-verse
argument that the 9:5 card already makes. It now points at that card and adds
only what it does not say. **Before writing a verse, open the neighbouring
entries** — al-Baqarah alone has 33.

## The sixteen return links (a link is never one-way)

The fifty entries added links that pointed at verses which said nothing back.
`./check-counts.sh` refuses that: **"every link is stated from both sides."**
So each of the sixteen targets now carries the return link, written from its
own side rather than copied — 46:15 and 31:14 back to 2:233 (the six-month
pregnancy, derived by putting the thirty months beside the two years), 8:30 to
3:54, 2:164 to 3:191, 8:60 to both 3:200 and 9:122, 49:13 to 4:1, 59:9 to
4:128, 5:8 to 5:2, 5:32 to 5:31, 4:171 to 5:116, 4:135 to 6:152, 71:10 to
7:96, 2:177 to 9:60, 18:110 to 9:105, and 21:107 to 9:128.

**The trap, if you ever script this.** Inserting a `links:` array into an
existing entry by slicing "from this entry to the next" writes the array
*after* the entry's closing brace — the file becomes `}, {, links: [ … ]`,
`TADABBUR is not defined`, and eleven scenarios fail with no clue why. Find
the entry's **own** braces: seek back to the `{` before its `n:` line, then
walk forward counting depth to its matching `}`, and insert before that. And
write such a script with the editor, never a shell heredoc — this shell eats
backslashes inside heredocs, so `"\n"` arrives as a real newline and the
script dies on an unterminated string.

---

# PART 40 — Making it readable: the Arabic, the thumb, and the plain sentence

The owner's words: *"check that if the explanation is too complicated, make
sure that it's not, and it's explained easily so anyone can understand. And be
able to navigate and actually extract the information without having to be a
special teacher in whatever language, especially in Arabic, because in Arabic
there are very old Arabic words that are used."*

He was right on every count. What follows is what was wrong and what was done.

## 1. The Arabic had drifted into the register of the commentaries

The English on this site was kept plain from the first day. The Arabic had
not: it had collected ههنا, البتّة, فحسب, وتأمّل, قطّ, حينئذٍ, غير أنّ — the
vocabulary of a printed tafsir, which reads as old-fashioned and shuts out
exactly the reader each page was written for.

**tools/arabicease.py** counts them and rewrites the safe ones. 698 words were
replaced across 38 files.

**What it will never touch**, and this is the whole safety of it: Quran is
quoted between ﴿ ﴾ and hadith between « », and the fields that hold a verse or
a hadith on their own are listed in `QUOTED`. All of it is skipped. The proof
that it worked is in `./check-quran.sh` — 7,616 quotations still the Mushaf's
words, unchanged — and in one diff worth remembering: a line carrying Imam
Malik's words with يومئذٍ *inside* the guillemets came through untouched while
وتأمّل in the prose around it became وانظر.

**The SAFE / WATCH split matters.** A word only goes in SAFE if the short word
means the same thing in every place this site uses it. Words whose short form
is right in one sentence and wrong in the next are listed in WATCH and
reported for a human, never rewritten:

- **إذ** — "when", "because", "since"; the replacement changes with the clause
- **لمّا** — "when", but also لِمَ "why"
- **أجل** — "yes" in old prose, but الأجل is the appointed TERM
- **نحو** — "about" before a number, "like" before a noun
- **شطر** — "half", and also "towards" (شطر المسجد الحرام)
- **يومئذ** — "on that Day" on the Judgement pages, "at that time" in a
  historical sentence; and every reader knows it from the Quran anyway

يومئذ was in SAFE for one run and produced *"the harm was unknown on that day"*
where the sentence meant *at that time*. It was reverted and moved to WATCH.
**When a replacement is reverted, revert the files and re-run `--fix` rather
than reverse-replacing the phrase** — a reverse replacement also hits the text
that legitimately said it.

The tool now also guards new writing: five old words slipped into the plain
summaries written in this same session, and `--check` caught every one.

## 2. Everything on a phone was too small to hit

Most of this site is read on a phone, and the controls people use most were
the smallest things on it: the menu button 36x26, the text-size buttons 32x26,
the listen buttons 22x21, the footer links 25px tall. Apple asks for 44x44.

**tools/phonecheck.py** loads every page at 375px in both languages and reports
two faults a laptop never shows: a block wider than the screen, and a control
too small for a thumb. It found **336 problems; there are now 0.** (No page
slid sideways, in either language — the layout itself was sound.)

The fix is the **THUMB SIZE** block at the end of `css/style.css`, and it
changes how nothing looks. Inside `@media (pointer: coarse)` each control gets
an invisible `::after` layer of at least 40x44 — the button keeps its size on
the page and the finger gets a bigger thing to hit. Text links in lists get
real padding instead, because that also separates the lines, and in-text links
get `padding-block`, which grows the hit box of an inline box without moving
the line it sits on.

**Two traps if you touch this check.** `elementFromPoint` only sees what is on
screen, so hit-testing a point called every control below the fold unreachable
— the check reads the computed `::after` size instead. And the context needs
`has_touch=True`, or `pointer: coarse` never matches and the rules are not in
play at all.

## 3. The plain sentence was fourth on the page

Every tadabbur entry has a `plain` / `plainAr` — one ordinary sentence for a
reader who is not a student of knowledge. It was printed **fourth**: under the
long explanation, the tense block and the misreading. The reader who needed it
most had to get through the hardest writing on the page to reach it.

It is now the first thing under the verse (`.tad-plain-first`), with the
detail after it for whoever wants it. The ten major signs on judgement.html
now open the same way.

## 4. 164 entries had no plain sentence at all

266 of the 430 entries had one. The 164 that did not included **al-Fatihah
(all seven), Ayat al-Kursi, al-Ikhlas (all four), al-Ma'un (all seven),
al-Fil, Quraysh, al-Asr, al-Kawthar, al-Falaq and an-Nas** — the verses most
read on the whole site. Every one of the 164 was written in this session, in
both languages. **All 430 entries now have one.**

They were written from what each entry actually says, not from the verse in
general: `scratchpad/dump.py` printed the entry's own `why` first. Keep that
order if more are ever added — a summary of the verse that does not summarise
the card is worse than no summary.

## What is still open

- **303 sentences are over 30 words** (`tools/arabicease.py` lists the worst).
  Many are not prose at all — reference lists joined with · , and English
  `story` fields — but the genuine ones in the detailed sections are still
  long. The plain summary now carries the reader, so this is no longer urgent.
- **Prose tashkeel.** The site's own sentences carry full case endings
  (الآيةُ، نفسُهما), which is a classical-book signal; ordinary Arabic on the
  web has none. Stripping the harakat from prose only — never from the Quran
  or hadith — would modernise the look further. It was NOT done: it is a large
  change the owner did not ask for, and vowels do help a weaker reader sound a
  word out. Ask him before doing it.

---

# PART 41 — One letter wrong, and the search said "nothing found"

The owner: *"when you search, you get what you search for. You don't actually
— let's say if I put one letter wrong, it might not give me the answer that I
need. So make sure that the search, all pages are fine."*

Every search on the site matched exact text. A reader typing from memory on a
phone keyboard writes "compainons", "intension", "algibra", "ibrahem",
«الصحابه» — and every one of those answered **nothing found**, which he does
not read as *you mistyped*. He reads it as *it isn't here*.

**tools/searchcheck.py** drives all eight search boxes twice: once correctly,
then with one letter damaged. It found 7 failures of 18; there are now 0.

## Two things that make the check honest

1. **It reads the RESULTS container, not the page.** The first version read
   `document.body.innerText` and reported almost everything as passing —
   because guidance.html already contains the words "prayer" and "zakat" in
   its own headings, whatever the search did.
2. **It asserts the correct spelling works first.** A typo "passing" because
   the box ignored input entirely is not a pass. This caught that the hadith
   page downloads al-Bukhari and Muslim before it can answer, so the check
   waits for it to stop saying so.

It caught two flaws in itself, and both are worth knowing before trusting any
search test on this site:

* The rendered Arabic carries harakat, so a substring test for نية failed on
  text that plainly contained النِّيَّة. The check folds the marks off both
  sides now.
* **A page that echoes the query defeats the assertion.** The verify page
  prints the claim while it is checking it, so a case expecting the word
  "sword" in the results passed on the echo — it would have passed with the
  search completely broken. The expected word must never be one of the words
  typed. That case now asks for a claim the page answers from al-Bukhari and
  looks for the reference.

**Before believing a search is broken, check that the test is not.**

## The rule: iitwNearWord, in js/main.js

One shared helper, so every page forgives the same way. The distance is
**Damerau-Levenshtein** — a swap of two neighbouring letters counts as ONE
mistake, not two, because that is the commonest thing a thumb does
("compainons" for "companions" is one swap but two ordinary edits).

How much slack depends on length, because one letter changed in a short word
is a different word:

| length | slack | why |
|---|---|---|
| up to 3 | none | نار is not دار |
| 4 to 7 | one | prey / pray, khaled / khalid |
| 8 or more | two | compainons / companions |

## Where it was wired, and the pattern used everywhere

**Always two passes: exact first, near only if the exact search found
nothing.** A reader who spells it right gets exactly what he got before, at
the same speed, and nobody pays for edit distance unless it is needed. It also
keeps fuzzy results from diluting good ones.

- **js/sitesearch.js** `ssSearch` — covers search.html AND stories.html, which
  delegates to it.
- **hadith.html** — a `hadithNear` flag read by both scorers, and the curated
  set scored twice.
- **golden.html** — `currentFigures` scores twice.
- **guidance.html** — a different and better mechanism, below.

## guidance.html corrects the WORD, not the match

This page has an IDF corpus of everything it searches. So a word with **df =
0 — one the site has never used anywhere — is either a typo or a subject the
site does not cover**, and those are the only words corrected. A word that
occurs in the content is left exactly as typed.

That also closes the df = 0 trap this file already records, from the other
side: a misspelling carries the MAXIMUM rarity the formula can return, so
"prey" in *how do I prey* was scored as the rarest and most decisive word in
the question, matched nothing with it, and the page answered nothing at all.

Two safeguards: the replacement must be a word the site uses in **at least two
places**, so one stray spelling cannot capture a question; and the reader is
**told** — `#gdSpellNote` prints "Searched for prey → pray — no page here uses
the word you typed." A search that quietly answers a different question from
the one asked is worse than one that finds nothing.

## Two other things this work turned up

- **Enter did not ask the question.** The guidance box is a `<textarea>` and
  only Ctrl+Enter submitted — undiscoverable, and impossible on a phone
  keyboard. A reader typed his question, pressed the key that means "go"
  everywhere else, got a blank line, and concluded the page was broken. Enter
  now asks; Shift+Enter still makes a new line.
- **«النية» found none of the hadith about intention**, because stripping
  prefixes leaves نيه on one side and نيات on the other and nothing joined
  them. `arVariants` in hadith.html now relates the sound feminine plural to
  its singular in both directions, with a three-letter minimum stem.

---

# PART 42 — Ten more science cards, twelve more verses, and what "understandable" turned out to mean

The owner: *"add more explanations and connections and real miracles of things
that we just found out about and it was mentioned before, and make sure that
the explanations in every page are understandable and not just old Arabic
(for all pages, check that it is understandable)."*

## 1. The science section, 15 cards to 25

New cards, each obeying the six rules at the head of js/miracles.js — graded,
carrying the classical reading, with a date and a name on the science, and no
verse typed (every `verse` is cut with tools/quran-cut.py):

**Partial** — the stages of the embryo (23:13-14), the bee and the healing in
honey (16:68-69), pairs in what grows and in what they do not know (36:36),
the sky as smoke (41:11), the fingertip (75:3-4), the fertilising winds
(15:22), the heaped cloud and its hail (24:43).

**Not established, and refuted on their own cards** — "the sky of return" as
radio waves (86:11), mountains passing like clouds as plate tectonics
(27:88), and the sun as ضياء against the moon as نور (10:5).

**The three that were hardest to write are the three that make the section
trustworthy.** Each had to carry the argument against itself:

- **23:13-14** names **Galen**, who taught a staged embryo around 170 CE, and
  whose work reached the physicians of the region. A card that presents a
  staged description as impossible in the seventh century without answering
  Galen is an argument with one side removed. The claim is narrowed to what
  Galen does NOT have: the word for clinging, the chewed look of the fourth
  week, and bones clothed in flesh in that order. It also warns against
  leaning on Keith Moore, because a card resting on one man's endorsement
  falls when he is disputed.
- **16:68-69** states that the healing in honey is the CLASSICAL reading, not
  a modern discovery — at-Tabari has it — so what science added is only
  *why*. And it kills the feminine-verb argument outright: نحل is a
  collective and Arabic treats it as feminine by ordinary grammar, so the
  feminine imperatives prove nothing about forager bees being female.
  Quoting that argument hands the other side an easy win.
- **10:5** is graded not-established precisely because the fact was NOT out of
  reach: **Anaxagoras said the moon shines by reflected light around 450 BCE**
  — a thousand years BEFORE the revelation. The two Arabic words are a real
  and beautiful feature of the language; they are not information nobody had.

That is the test for every future card: **the gap between what the verse says
and when anyone could first have checked it.** If there is no gap, there is no
card, however nice the fit.

## 2. Twelve more verses explained and connected

al-Baqarah 44, 83, 148, 168, 195, 249, 269; al-Kahf 23 and 109; Luqman 27;
al-Isra 36; al-Hujurat 6. The Quran page now explains **558 verses in 442
entries, every one of them opening with a plain sentence.**

Two of the connections are written as PAIRS, each side in its own words —
18:109 with 31:27 (the same measurement at two sizes, one sea against seven),
and 17:36 with 49:6 (the rule, and the procedure that keeps you out of
trouble). The other eight needed return links, which `./check-counts.sh`
found and named exactly: 61:2, 41:34, 5:48, 5:3, 4:29, 3:139, 62:2, 81:29.

## 3. What "understandable" turned out to mean

Three findings, and two of them corrected the measuring tool rather than the
site. **Before writing content to satisfy a metric, check the metric.**

**(a) 12,109 Arabic words live in the HTML, not in js/** — guidance.html alone
holds 6,933 — and tools/arabicease.py had never looked there. It now scans the
pages too, with the same protection plus a class-based guard (`HTML_QURAN`)
for elements that hold a verse or a dua without brackets. Six words of the old
register were found and replaced; check-quran.sh still passes unchanged.

**(b) A label is not a summary.** tools/plainscan.py reports, per file, how
many long blocks have a real short SENTENCE and how many have only a title.
Read as one thing, it first reported sunnah.js, revival.js and scholars.js as
having nothing for an ordinary reader — they have titles — and made every
other file look finished when a title is all it has. The columns are separate
now. The one genuine gap was **revival.js: ten blocks of 300 words each, with
a label and no summary.** Each now opens with one line (`short` / `shortAr`,
rendered in both places guidance.html draws a block). sunnah.js and
scholars.js were left alone on purpose: a Sunnah entry's title already says
what to do and the detail says how, and a scholars entry leads with the
question.

**(c) The long-sentence count was counting the Quran.** The longest "sentence"
in js/tadabbur.js is 2:233. With the quoted fields excluded the real figure is
305, and the worst of those are comma-lists (the loanwords paragraph in
golden.js) and companions' narrations quoted in the site's own words. **Those
should not be split** — the number is not a to-do list, and chopping a
narration to satisfy it would make the page worse.

---

# PART 43 — The verses at the top, a page for every explanation, and the freezes

After a research brief (what keeps readers on a site; how this one measured
against it), the owner asked for the recommendations to be built. Three are in
this part. What was measured on the live site first, on a mid-range phone:
first paint was fine (1–2s), but guidance.html froze for **3.7 seconds in one
block** (13,800 elements, 515 KB of text laid out at once), judgement.html for
3.7s and golden.html for 2.3s; and Google could list at most **13 pages** of
the site, because every explanation lived behind a #link.

## 1. The verses at the top of the home page — al-Hashr 59:19–20

Chosen by the owner, and corrected by him once: he wanted the whole passage,
not the first half of 59:19. Both verses are now whole, cut from js/quran-text
by tools/quran-cut.py and joined with " ۝ " (the site's form for consecutive
verses, which check-quran.sh understands). Sahih International's English, a
plain sentence in both languages, and a button to the full explanation.

**He describes it as three verses; in the Mushaf it is two** (59:19 ends with
«أولئك هم الفاسقون», and 59:20 holds both sentences about the Fire and
Paradise). The text is exactly what he described. 59:19 and 59:20 now both
have full explanations, linked to 59:18 and 20:124 and to each other.

**check-quran.sh now proves the home page's verses too.** It checked
quotations only in js/raghib; the hero is the one place a verse sits in
hand-edited HTML. Proved by corrupting one word (ٱللَّهَ → الله): it fails and
names the line.

## 2. One page per explained verse — verse/*.html

**tools/build-verse-pages.py** writes verse/<surah>-<ayah>.html for every entry
in js/tadabbur.js (444) and verse/index.html, with the explanation in the HTML
itself in both languages, its own title (with the verse's name where it has
one — Ayat al-Kursi), description, canonical URL and social-preview tags. It
also owns the verse part of **sitemap.xml: 13 URLs became 458.** It runs from
./bump-version.sh, AFTER the stamping, because it copies the ?v= stamp from
the root pages.

How the pages reuse the site from one folder down: **`<base href="../">`**.
Header, footer, styles and scripts come along unchanged. The trap with <base>
is that a bare "#x" link then points at the HOME page; the footer's
#feedback is rewritten to name the page itself, and no shared script creates
"#" links at runtime (checked).

The markup mirrors iitwTadabburAyahHtml in js/quran.js — the same classes, the
plain sentence first. **Change one renderer, change the other.**

Two guards, both proved able to fail before they were trusted:
- `build-verse-pages.py --check` — every page and the sitemap match the
  generator's output, so a hand edit or a forgotten run is caught.
- **tools/versecheck.py** — loads every verse page in Arabic at 375px and
  reports a missing file, a script error, a page sliding sideways, the
  stylesheet or the Mushaf font not applying, or Arabic not switching on.
  Proved by deleting one page's <base> tag: four faults reported at once.

**Important: check-quran.sh does NOT validate the verse pages' text** — that
was tested, not assumed (a corrupted word in verse/2-255.html passed it). The
pages are safe because they are generated from js/quran-text and --check keeps
them identical to the generator. Never hand-edit a verse page.

Every explanation in the reader now links to its own page, the Quran page links
to the index, and analytics counts the 444 pages as one key, "verse", with a
row in the staff dashboard.

## 3. The freezes — content-visibility, and what it broke first

The profile said one function took 3.17s of the guidance page's load: the
header's scroll check. It was innocent — reading scrollY simply forced the
browser to lay out all 13,800 elements at once. The fix is CSS:
`content-visibility: auto` on the long pages' sections (body[data-long-page]),
so off-screen sections are not laid out until approached. **Worst freeze:
guidance 3.7s → 1.1s, judgement 3.7s → 1.1s, golden 2.3s → 1.2s.**

**It broke 42 section links before it was fixed — and was only caught because
links were tested.** With stand-in heights (1,400px against a real 77,000px for
#signs), a jump to #section landed thousands of pixels off. The fix has two
paths, and both are measured:
- **Arriving on a #link**, the first script in <body> sets `cv-off` and the
  page is laid out in full — exactly the old behaviour, no regression. Then
  the jump is made instant (a browser does that on arrival anyway; my first
  correction glided 2.5 seconds across 348,000px).
- **A click inside the page** goes straight to its target — gliding when it is
  close (the stylesheet's own design note: "Anchors glide"), jumping when it is
  more than two screens away. An early version laid out every section above
  the target first; that moved the page tens of thousands of pixels mid-glide
  and failed the mountain-of-gold scenario. Removed.

Verified: all 47 section links on arrival, 35 in-page jumps, and all 38 deep
links the site itself uses into these pages land on target; 38/38 scenarios.

**Rule for anyone touching this:** test links, not just loads. The freeze
measurement was the same before and after; only a link test showed the damage.

## 4. Share as a picture — js/share.js

A button on the verses at the top of the home page and on every verse page
turns the verse, its reference and its plain sentence into a 1080 x 1350
picture (sized for WhatsApp and Instagram) carrying the address of the verse's
own page, and hands it to the phone's share sheet. Three rules are written at
the head of the file:

1. **The verse is never cut short.** If it does not fit at the smallest size,
   the card carries the reference and the plain sentence and says where to read
   the verse. 2:282, the longest verse in the Quran, is the test case. Only the
   site's own plain sentence may ever be shortened (with an ellipsis).
2. The verse is drawn in the KFGQPC font, and the card waits for the font.
3. The sentence is in the reader's language.

**The iPhone trap, and the fix.** Safari only lets a page open the share sheet
for about a second after the tap; drawing the card and waiting for its fonts
can take longer on a phone, and the sheet is then refused. So each card is
drawn while the page is idle, once its button is on screen, and the tap only
hands it over. A browser that REFUSES to share gets the file saved instead; a
reader who CLOSES the sheet gets nothing (AbortError), which is what closing
it means.

**Testing it:** a real share sheet never closes in a test browser — on Windows,
Edge supports file sharing, so the first test simply hung. The scenario
`verse_pages_and_share_card` stubs navigator.share and checks the sheet gets
ONE png with the page's address. All four paths (shared, refused, unavailable,
cancelled) were checked by hand on the home page and a verse page.


# PART 44 — The statistics panel: silent when the counter failed, and zeros that may have been refusals

The owner sent a screenshot of the staff statistics panel (إحصاءات الموقع):
"…" where the total should be, both lists empty, and asked what had been done.
The last change to the panel (PART 43) had only added one row, "Verse pages".
What had actually happened, measured that day (19 November 2026):

- **The counting service was down.** abacus.jasoncameron.dev — the free
  counter the site uses (js/main.js counts, staff.html reads back) — hung on
  every request for about 50 seconds and then answered HTTP 500
  `{"error":"Failed to get data. Try again later."}`. Its own front page took
  17 seconds. github.io and google answered in half a second from the same
  machine, so it was the service, not the connection.
- **The panel could not say so.** readCount() had no time limit and turned
  every failure into 0. So the owner saw "…" for nearly a minute, and then
  either nothing or a dashboard of zeros — which reads as "nobody visited" or
  "the update broke it". Neither was true. With a stand-in service that
  answers, the panel (and the new row) drew correctly.

Two more faults turned up on the way, both older than this session:

- **Zeros that were refusals.** The service's documentation
  (v2.jasoncameron.dev/abacus) limits each address to **30 requests every 10
  seconds** and answers the rest `429 {"error":"Too many requests. Try again
  in 2s"}`. The panel reads 31 numbers (it read 32 — see the next point), and
  opening staff.html on the live site counts a visit or two from the same
  address. The old panel sent them all at once, so a few could be refused,
  and it showed those rows as **0** — some zeros the owner saw before may not
  have been real. (Not confirmed against the real service: it was down the
  whole time. The limit is from its documentation.)
- **"Logout" was listed as a page.** trackedFromNav() took every nav href, and
  the Logout link is `href="#"`: a page called "#", read back as the counter
  "page-" that nobody writes. "#" and "?" are now cut off first, as the nav
  counter already did.

## What the panel does now (staff.html, "Reading the numbers back")

1. **It keeps inside the limit:** at most 25 requests in any 10.5 seconds
   (room is left for the page's own visit count). The 31 reads take about 11
   seconds: the total and most rows at once, the last six after the window.
   A 429 that happens anyway (another tab of the site open) is waited out —
   the wait is read from the service's own message — and asked again, up to
   three times. A refusal is never shown as a number.
2. Every read gives up after **10 seconds** (AbortController); the wait for a
   turn inside the limit does not count against it.
3. **A failed read is `null`, never 0.** A counter that was never hit answers
   404 `{"error":"Key not found"}` (documented), and that one IS a real 0.
4. If the total cannot be read, nothing else is asked for; after three failed
   rows the rest are not asked for either. Rows are read eight at a time.
5. The rows **fill in as they arrive** ("…" until then) and a **status line**
   under the total says what is happening, in the reader's language (iitwSay,
   two spans): "Reading the numbers… 25 of 31", "Numbers read on <date>"
   (Arabic digits in Arabic), "Some numbers could not be read (they show —)",
   or — when the service does not answer — that it is the service's fault, not
   the website's, and that **visits made while it is down are not counted**
   (they are not: main.js counts once per session and does not retry).
6. The last **complete** read is kept on the device (localStorage
   `iitw-staff-stats`) and shown during an outage, marked with the date it was
   read. A partial read is never kept.
7. Switching the language **redraws** what was read; it used to ask the
   service for every number again (31 more requests, inside the same limit).
8. The panel's description said "(updates live)". It never did — the numbers
   are read when the panel opens and when Refresh is pressed — and it now says
   that.

The "Verse pages" row label was English in Arabic mode: it was not in the
dictionary, and no audit saw it, because the rows are only drawn when the
service answers. The label also lost its number ("all 444 together" would go
stale as pages are added): "Verse pages (all together)" / "صفحات الآيات (كلّها
معًا)".

**The test:** `staff_stats_say_when_the_counter_fails` (functest.py) plays the
service with a stand-in — nothing reaches the real one — that has the real
limit (the 31st request in 10 seconds gets 429). Working: every number read,
none refused, no "Logout" row, kept on the device, and a language switch asks
nothing again. Hanging: the panel gives up by itself in under 14 s, shows the
kept numbers, and asks for nothing more. Refusing with nothing kept, in
Arabic: the Arabic sentence alone, "—", no zeros. In Arabic mode it fails on
ANY row label or status text with Latin letters — the class, not just the
verse row. It was shown to fail on the old staff.html, on a dictionary
without the new entry, and with the pacing switched off ("3 requests refused
for asking too fast").

**If the service stays down:** the replacement would be a counter the owner
signs up for himself (GoatCounter is free for a site like this). Never create
the account for him; once he has one, the counting in main.js and the reading
in staff.html are the two places to change.

## The next day: the site moved to another counting service (20 November 2026)

abacus was still down the next day (its /healthcheck and every read timed out
at 20 seconds), with no word of when it would return, and the owner asked for
the counting to be moved. What was tried, that day, from this machine:

| Service | Result |
|---|---|
| counterapi.dev | v1 retired (410); v2 needs an account (a "workspace") |
| countapi.xyz | dead |
| counterapi.com | **counted wrong**: two hits gave 1, and a read straight after gave 0 |
| hits.sh | badge pictures only, no numbers |
| keyvalue.immanuel.co | a key-value store, not a counter (no safe +1) |
| GoatCounter | real analytics, but needs an account — the owner's to create |
| **countapi.mileshilliard.com** | hit 1 → 2, get without counting, 404 for an unknown key, answers this site's browser requests (CORS), ~0.5 s, 62 quick reads all answered |

**Chosen: countapi.mileshilliard.com.** A revival of the old CountAPI, run by
one person (Miles Hilliard) on an Ubuntu server with Redis. Its own page
shows 99.99% uptime over 90 days; there is no guarantee. Its weaknesses,
known and accepted: no namespaces (every key carries the prefix
`iitw-islamistheway-2026-`); **anyone who knows a key can `set` it** (there is
no secret — and the keys are readable in main.js); how its data is kept is
not documented. It says it has a rate limit, "extremely generous", without
numbers; the panel keeps the 25-per-10.5-seconds pace from above.

**Where it lives:** `IITW_COUNTER` in js/main.js builds every address — hit
and get, with the prefix. staff.html reads through `IITW_COUNTER.get`. To
switch again: change that object; the "Counted since …" line in the panel
and its dictionary entry; the stand-in's host in functest.py; and the BLOCK
lists of the test tools (every one now blocks both services).

**The numbers started again from zero** on 20 November 2026, and the panel
says so under the total ("Counted since 20 November 2026 …"). The kept-numbers
key became `iitw-staff-stats-2`, so a number kept from abacus can never be
shown as this service's last read.

**The old numbers are still on abacus**, namespace `iitw-islamistheway-2026`
(keys `total`, `page-<page>`, `nav-<section>`). If it comes back, they can be
brought over — with the owner's yes, since it changes his numbers: read each
one (`https://abacus.jasoncameron.dev/get/iitw-islamistheway-2026/<key>`),
add it to the new count, and write the sum with
`https://countapi.mileshilliard.com/api/v1/set/iitw-islamistheway-2026-<key>?value=<sum>`;
then change the "Counted since" line to say the numbers include the old ones.

**Checking the counting itself — tools/countcheck.py.** main.js counts only
on the real address, so no local test ever saw a count request. The new tool
opens the real address (`local`: the repo's files served under it, before
deploying; `live`: the live site, after), opens the home page, clicks Quran,
opens a verse page, and expects exactly five counts — total, page-index,
nav-quran, page-quran, page-verse — all to the service IITW_COUNTER names.
Every count request is caught and stopped before it leaves the browser, so
the check never adds a visit to the owner's numbers. Run it after any change
to the counting. The local panel was also run against the REAL new service:
it read all 31 counters (reads never count), all 0, as nothing had counted
yet.


# PART 45 — Hard Arabic made plain, thirty broken sentences repaired, and "Listen" on every verse page

The owner asked (25 November 2026): "if there is an improvement add it as
well, and find mistakes and hard Arabic words and fix them."

## 1. What the new counter showed first

76 visits in the five days after the switch (PART 44), and **53 of them on a
verse page** — 2 on the home page. Readers now arrive from a search, on one
verse. That decided where the improvement went (section 4). abacus was still
down.

## 2. The hard words, in the site's own sentences

**يومئذٍ** (40 places) became يوم القيامة / في ذلك اليوم / في ذلك الوقت by its
meaning. Readers know the word from recitation, but on a site full of the Day
of Judgement it was AMBIGUOUS: «والأسيرُ يومئذٍ لم يكن مسلمًا» reads as "on the
Day". Left as they are: every one inside a hadith, a companion's own words or
Malik's saying, and the two hidden `arSame` lines in judgement.js (the page
shows the Mushaf's verse instead of them).

**شطر** (133) became **نصف** where it means a half — the same pattern, so the
vowels and case endings carry over letter for letter (شطرُها → نصفُها, الشطرين
→ النصفين) — and **جزء**, written by hand, where it means a part (شطرٌ كبيرٌ من
العمل → جزءٌ كبيرٌ). None meant "towards". A vowelled شَطْر is a quotation and
was not touched.

Also: فحسب → فقط · البتّة → إطلاقًا · ههنا/هاهنا → هنا · بإزاء → مقابل · تلقاء
(facing) → مقابل · فُرجة → فجوة (all seven) · لا قِبَل لأحدٍ بقتالهم → لا يقدر
أحدٌ على قتالهم · يوشك in the site's own words → سـ…قريبًا / على وشك · هلمّ
(the site's suggested words) → تعالَوا · إذا أمسى → إذا جاء المساء · إذا استوى
على دابّته → إذا ركب دابّته واستقرّ عليها · النفر → الثلاثة (the three men of
Bukhari 5063) · انكشف الناس → تفرّق الناس · الخُلّة → الصداقة. In guidance.html:
هاهنا, الشطر, إزاءه (→ تجاهه).

Two needed more than a word: surah-story.js said «كان يومئذٍ رجلين في غار» —
literally "he was two men in a cave" — now «كان في ذلك اليوم واحدًا من رجلين في
غار». And أنّى in golden-closing.js was echoing the Quran's own question
(3:165), which the checker's notes said to keep: it is now QUOTED — ﴿أَنَّىٰ
هَٰذَاۖ﴾ cut from the Mushaf text by quran-cut.py — with «أي: من أين أصابنا
هذا؟» beside it. In revival.js the whole verse already follows the plain
question, so the echo was never lost there.

## 3. Thirty sentences an automatic run had broken — on the live site

The earlier plain-Arabic runs (0e9c625, c6a6d9e, November 2026) replaced
words by a list, and three of the list's rules were wrong in some contexts:

* **«غير أن» → «لكن».** «من غير أن» is "WITHOUT". **19 sentences** read «من
  لكن» — nonsense — on tadabbur (13), golden-mirror, grave, hearts, prayer,
  data and tadabbur-tense. Every one is followed by a verb, so «من غير أن» it
  is again.
* **«تأمّل» → «انظر» inside a longer word.** The word's edge was "a letter",
  and a vowel mark is not a letter, so «يُتأمّل» became **«يُانظر»** in 4
  tadabbur sentences. Now «يُلاحَظ».
* **«قطّ» → «أبدًا» inside quoted words.** Seven quotations of the Prophet ﷺ
  and his companions had their wording changed: Anas «فما قال لي أفٍّ قطّ»,
  Aisha «ما ضرب … شيئًا قطّ بيده» (twice) and «ما رأيتُ امرأةً قطّ خيرًا في
  الدين من زينب», «ما أكل أحدٌ طعامًا قطّ», Abu Bakr «فما رأيتُ هَتْمًا قطّ
  أحسن منه», Ka'b «والله ما كنتُ قطّ أقوى ولا أيسر». All restored; each was
  checked against git history (the text before the run said قطّ). The أبدًا
  that are right were left: Khadijah's «ما يُخزيك اللهُ أبدًا», «فلا يظمأ
  أبدًا», and the site's own sentences.

**How they were found:** reading the checker's own word list against the
places it would touch, then a fingerprint search of the whole site (من لكن,
a vowel mark glued to a replacement word, قال …: followed by a replaced word),
then each run's own word diff.

## 4. The checker, fixed so it cannot do it again (tools/arabicease.py)

* It skipped every field named `ar` as "a quotation" — but on golden.js,
  journey.js, judgement.js, signs.js and rise.js `ar` is the site's own
  sentence. Now an `ar` field counts as a quotation only if 0.6 or more of
  its letters carry a vowel mark (measured over 1,688 fields: the site's
  sentences under 0.4, quotations over 0.7). It found 39 more old words.
* A word's edges include its vowel marks (no more «يُانظر»).
* «غير أن» and «قطّ» left the automatic list for the judge-by-hand list;
  «غير أنّ» is never replaced after من / على / بلا.
* **`--selftest`**: thirteen sentences that must come out exactly so — the
  broken ones above among them. `--check` runs it, and so does the weekly
  GitHub check now. Shown to fail with the old rules put back.
* The remaining 19 safe words were then fixed by it, and read one by one
  first; آنفًا ("mentioned above", where قبل قليل would read "a little while
  ago") was written by hand: «شاهين، المذكورُ أعلاه».

## 5. "Listen" on every verse page and on the home page's verses

* **js/reciters.js** — the 16 reciters, `getReciter()`, `setReciter()`,
  `ayahAudioUrl()`. MOVED out of quran.js (not copied): quran.html loads it
  before quran.js. One list, one setting (`iitw-reciter`): a reciter chosen
  on a verse page is the reader's reciter, and the other way round.
* **js/listen.js** — under the verse on all 444 verse pages (written by
  build-verse-pages.py: ▶ Listen / استمع and the reciter list), and under the
  home page's 59:19–20 (button only, both verses in turn — the top of the
  home page stays simple). The reader's two rules are kept: ONE audio element
  reused (iOS starts sound only from a tap; a new element for verse two would
  never play), and a recitation that cannot play SAYS so, in the reader's
  language, with the reader's own sentence. Nothing downloads until the tap.
  The block is hidden until the script has filled it, so no reader sees a
  button that does nothing.
* **sw.js → iitw-v5**: reciters.js (the reader cannot start offline without
  it), listen.js, and share.js, which had been missing from "every other
  script the pages above load" since it was written.
* Test: `verse_page_listen_and_reciter` (audio stubbed — nothing downloads):
  the default reciter's file for 2:255, Stop, a chosen reciter carried to the
  Quran reader, the home page playing 059019 then 059020, Arabic names in
  Arabic, and a refused recitation saying so in Arabic. The ten Quran reader
  tests, the real full-surah playback among them, pass with the list moved.

## 6. The whole-site sweep that day

sitecheck (every page, both languages, phone and desktop): 0 problems ·
contrast: 0 below 3:1 · dark theme: clean · English in Arabic mode: only the
deliberate ones (the Golden Age scholars' Latin names, binbaz.org.sa, CSIS and
SESRIC in source lines, the browser's own button names quoted on the meeting
page, and the owner's own English recitation titles) · check-quran,
check-counts, check-images, textscan, lightscan, mixscan: clean.

## 7. English in the source lines, in Arabic mode — 387 verse pages

The last audit of the day — every verse page, in Arabic — found the site's
commonest fault (CLAUDE.md, "SWEEP YOUR OWN NEW SECTION") in a new place,
starting with the page the home page links to: 59:19 read «سورة Al-Hashr
(59:19)، وتُقرأ مع 59:18; ابن كثير on the verse». Two causes:

1. **No surah names on the verse pages.** i18n.js builds its surah map from
   SURAHS in js/data.js, which the verse pages do not load (half a megabyte) —
   so the map was EMPTY there, and 387 of 444 verse pages wrote «سورة» and the
   English name. Now `tools/build-verse-pages.py` also writes
   **js/surah-names.js** (generated from data.js; `--check` covers it), the
   verse pages load it before i18n.js, and iitwGetSurahMap() falls back to it.
2. **114 source lines were prose**, which no translator can do — word
   sources ("The classical lexicons on ق ف و", "Arabic morphology: form VIII
   (ifti'āl) of س ب ق carries mutual action", "Quranic usage of the root …")
   and refs with prose in them ("· The pause in revelation: … — Jundub ibn
   Sufyan"). They were found exactly by running the site's own translator
   over all 643 source lines in js/tadabbur.js and keeping what still had
   Latin. Each now has an Arabic twin — `sourceAr` / `refAr`, 124 fields —
   written in the style of the site's other Arabic source lines (Arabic
   digits, «— عن فلان رضي الله عنه», «خارج الصحيحين، صحّحه الألباني»). Every
   hadith number and collection is the English line's; a hadith is quoted in
   « » only where those are its own words («إنكم سترون ربكم», «خيركم خيركم
   لأهله»), otherwise described («أنّ خُلقه ﷺ كان القرآن»). The renderers show
   the twin in Arabic mode: iitwTadRef() in js/quran.js and tad_ref() in
   build-verse-pages.py — the same rule, kept together.

**A phrase of the Mushaf that was not the Mushaf's.** One English source line
carried 8:60's «رِبَاطِ ٱلۡخَيۡلِ» in ordinary brackets — not ﴿ ﴾, so no check
looked at it — and without the shadda the Mushaf has after «مِن»: «رِّبَاطِ».
Both lines now carry the exact cut (quran-cut.py, words 7–8 of 8:60) in ﴿ ﴾.
Every other Quran run inside a source line was checked against the Mushaf
text: there were two, both now exact.

**The test:** `every_source_line_reads_in_arabic` runs the translator over
every source line in the browser (a line with no twin must come out with no
Latin) and opens four verse pages in Arabic. With the data as it was that
morning it fails on 124 lines; now it passes.

# PART 46 — The Quran in Your Life: 26 areas of life, 688 verses, and a build that refuses typed Quran

The owner asked (26 November 2026) for a page that teaches how to LIVE by the
Quran and the Sunnah — "Muslims nowadays are treating the Quran like a holy
thing, not as a holy thing that we need to understand and learn and think
about to actually implement it in our lives" — by area of life (politics and
nations, raising children and their questions about Allah, the soul, money
and riba, improving yourself, المنّ والأذى, relationships, judging others,
siblings, parents, your relationship with Allah), each verse with what it
says, how to live it and simple examples, "everything has references", in
simple words. He named a podcast for the introduction: «كيف يمكن فهمك للقرآن
أن يغيّر حياتك بالكامل؟ | د. نايف بن نهار | بودكاست بدون ورق».

## 1. What is on the page

* **life.html** — the guide: why live by the Quran (8 verses: 17:9, 38:29,
  47:24, 2:121, 62:5, 2:44, 25:30, 33:21, each a full card), how to use the
  page, the contents in five parts, and the podcast as RECOMMENDED LISTENING
  (its link checked against YouTube's own title and channel; nothing on the
  page is attributed to it — it is described, not quoted).
* **26 sections, life/<id>.html**, in five parts:
  You and Allah (faith, prayer, repentance, hardship) · You and yourself
  (self, character, tongue, mind, health, time) · You and your family
  (parents, marriage, children, questions — children's questions about
  Allah —, siblings) · You and other people (giving — المنّ والأذى is here,
  2:262-264 —, money — riba —, neighbours, justice, hurt, weak, differ) ·
  You and the world (leadership, nations, earth, hereafter).
* **Every card**: the verse cut from the Mushaf text (never typed), its
  English, the reference, ▶ Listen (js/listen.js, the reader's reciter),
  💬 What it says, 🌱 Live it, ☕ For example (an ordinary day), 📜 From the
  Sunnah (each hadith with its collection, number, narrator and grade), and a
  link to the verse's own page where it has one, and to the reader. Verse
  chips at the top of a section jump to their card; "More on this elsewhere"
  and a pager at the bottom.
* 471 cards hold **688 different verses** (four verses sit in two sections:
  4:1, 12:100, 46:15, 89:17). The two companion explanations in the
  introduction (at-Tabari on 38:29 and 2:121) carry the "a companion's
  words" badge, not "hadith".

## 2. Where it lives

`js/life/_index.js` (the guide) and `js/life/<id>.js` (one per section) are
the only files to edit. `tools/build-life-pages.py` writes life.html,
life/*.html, their sitemap rows and sw.js's `LIFE_SECTIONS`; bump-version.sh
runs it after the verse pages (it borrows their shell, so a nav change
reaches it the same way). `--check` fails on a stale page, sitemap or sw.js;
`--draft` builds what exists so far. CSS: the `lq-*` block in style.css.
Linked from the menu and footer of every page, a home card, Recently Added
(build-recent.py), and i18n.js for the Arabic of all three.

## 3. Typed Quran — 193 places, and the guard that now stops it

Reading the finished sections back, the "What it says" Arabic had retold
verses in the Mushaf's own words — plainly spelled, so no ﴿﴾ and no Madinah
mark for check-quran.sh to see. A verse typed by hand is exactly what this
site never allows (CLAUDE.md, top section). All 193 were rewritten as
explanations, and the build now compares every Arabic sentence of the site's
own (sayAr and the rest, the hub's fields too) with the whole Mushaf, reduced
to bare letters (no marks, no tatweel, no alef or hamza seats, ى→ي, ة→ه):
**4 words in a row** of any verse stops the build; inside a hadith's Arabic
**8** (the hadith «من كان يؤمن بالله واليوم الآخر» is 6 words of 2:232). The
shahada and «أعوذ بالله من الشيطان الرجيم» (the Prophet's ﷺ words for anger,
al-Bukhari 6115) are allowed only when the run lies wholly inside them — the
first version let 47:19 through and was replaced. Hamza seats are dropped
because سيئات and the Mushaf's سَيِّـَٔات hid a quotation from the first
version. A real quotation inside prose is cut, not typed: `{q s:a i-j word}`.

## 4. Every hadith reference checked against the books

The fawazahmed0 hadith-api editions (jsDelivr), Arabic and English, for the
four collections the pages cite (Muslim 150 times, al-Bukhari 128,
at-Tirmidhi 12, Abu Dawud 5). Muslim is looked up by Abd al-Baqi's number,
which the editions keep in `arabicnumber` — not by their own sequential
`hadithnumber`.

* **291 number lookups**: does the hadith at that number name the narrator
  the card names, and carry its key words? Every low score was read. **One
  number was wrong**: "whoever dies while deceiving those in his care" is
  al-Bukhari **7151**, not 7150.
* **177 «quotations»** (178 with the one added in section 7): each must be
  the hadith's own words at that number.
  **15 were not** — close paraphrases inside quotation marks — and now are:
  «قل: آمنت بالله، فاستقم» (not «ثم استقم»), «إنّك ضعيف، وإنّها أمانة»
  (Abu Dharr; the first words had been dropped), «إنّا والله لا نولّي على
  هذا العمل أحدًا سأله», «فأحسنوا الذَّبح، وليُحِدّ أحدكم شفرته، فليُرِح
  ذبيحته», «وما أدراك أنّها رقية؟», «لو أنّكم كنتم توكّلون على الله حقّ
  توكّله، لرُزقتم كما تُرزق الطير», «باسمك أموت وأحيا» (al-Bukhari 6312 has
  no اللهمّ), «أحبّ الأعمال إلى الله تعالى أدومها وإن قلّ», «من أحبّ أن
  يُبسط له في رزقه، ويُنسأ له في أثره», «على وجوههم، أو على مناخرهم», and
  five more; the English beside each was brought into line. Words left out
  of a quotation are marked « ... ». Two spellings remain that are the same
  word written two ways (مؤكله/موكله, بوائقه/بوايقه).
* **`tools/hadithcheck.py`** does all of this again in one run (it downloads
  the editions once into the temp folder) — quotations fail it, numbers that
  do not exist fail it, low scores are printed to read. Its Muslim lookup
  tries the neighbouring numbers and gives an unlabelled record (3006, Abu
  al-Yasar, has none) to the numbers either side.

## 5. Numbers, descriptions, offline

* **Counts are verses, not cards.** The tiles said "17 verses" over cards
  holding 23 (a card can hold a run: 59:22-24 is three), and the home card
  said 471. Every count is now the verses; the home card, Recently Added and
  their Arabic say 688, and `./check-counts.sh` runs
  `build-life-pages.py --counts`, which reads those numbers out of index.html,
  build-recent.py and i18n.js and fails on a mismatch (shown failing on 690).
* The meta descriptions were sliced mid-word ("your chi", «وا») — now cut at
  a word with "…", as the verse pages are.
* **sw.js → iitw-v6**: life.html and all 26 sections are in the offline list
  (2.2MB, far less over the wire); each page carries its own verses, so an
  uncached section would not open at all offline.

## 6. Tests

`functest.py life_guide_sections_and_arabic`: the menu and home card lead to
the guide; 26 tiles and the 8 introduction cards; on money (29 cards) every
card has its verse in the KFGQPC font (and the font loads), its meaning, its
way to live it, an example and a working Listen; the tile's count equals the
verses its cards hold; a chip lands its card below the sticky header; Listen
plays that card's verse; every link out of all 27 pages is answered; and in
Arabic mode no English shows on any of them. The pages were added to the
lists of sitecheck.py, phonecheck.py and contrastaudit.py.

## 7. Found by the site's own checkers once they were pointed at it

* **tools/arabicease.py never read js/life/** — it listed js/*.js only, and
  read `key: "text"` fields only, so the examples (`exAr: [...]`, lists) were
  invisible too. Now it reads js/life/, lists included (lists ONLY there:
  elsewhere a list is usually `keys`, the search index, never to be
  restyled). It found لئلّا six times and تأمّل once — now حتى لا and انظر إلى.
* **Quran in hadith marks.** Six Quran phrases of two words sat in « »
  instead of being cut from the Mushaf (too short for the 4-word guard):
  «سمعنا وأطعنا» (2:285), «وإذا مرضت» (26:80), «سبيل الرشاد» (40:29),
  «ميثاقًا غليظًا» (4:21), «من قريب» (4:17), «ما استطعتم» (64:16). All six are
  now `{q …}` cuts, and two examples that merely echoed a verse in « »
  (11:88, 17:74) were reworded. **The build now refuses the class**: a «…» of
  two or three words that stand together in a verse, in the site's own
  sentence (not a hadith's text), stops it — except what people say, listed
  by hand in `SAID_IN_MARKS` (الحمد لله، سبحان الله، إن شاء الله…). Shown to
  fail on each of the six old phrases and pass on those.
* **The 4:34 note** quoted «خيركم خيركم لأهله» with no marks and no
  reference, and said "he never struck a woman" with no source. The hadith
  is now a card of its own: Aisha, «ما ضرب رسول الله ﷺ شيئًا قطّ بيده، ولا
  امرأةً، ولا خادمًا، إلا أن يجاهد في سبيل الله», Sahih Muslim 2328, read at
  that number first; the note points to it (above it, not "below").
* **Long sentences**: the ten longest (38 to 51 words) were split at their
  joints, same meaning; the longest is now 36. Rewording one of them, the
  4-word guard stopped the build on «في سبيل الله، ثم لا» (2:262) — the
  guard doing its job on its author.
* **phonecheck**: the verse chips were 34px tall in Arabic, under the 36px
  floor; now 40px.
* **build-recent.py**: a section written entirely in NEW files had no date
  (`git diff HEAD` cannot see an untracked file) and its card sorted last.
  Untracked files under an area's paths now count as today's work.

# PART 47 — The Quran in Your Life, round two: 32 areas, 856 verses, two examples on every card

The owner, 27 November 2026, after trying the first version: more sections;
"for one verse I would prefer two examples, just in case one isn't
understandable"; many more verses — politics above all, and how a village,
a town or a people deals with the others around it; everything practical
for today; and search for mistakes.

## 1. What was added

* **Politics and peoples.** Leadership +9 (sovereignty is Allah's to give,
  3:26; rank as a test, 6:165; public money and the official's "gift",
  3:161 with al-Bukhari 7174; handing over a post, 7:142 with al-Bukhari
  4416; inspecting and listening, 27:20-22; refusing a bribe, 27:36-37;
  vanity projects and cruel punishment, 26:128-130; speaking up in
  Pharaoh's court, 40:28; the promise of 24:55). Nations +11 (the ungrateful
  town, 16:112; Saba's dam, 34:15-17; 7:96; the Romans, 30:2-5; Hudaybiyyah
  as a victory, 48:1 with Muslim 1785; those who offer peace, 4:90; 8:62-63;
  refugees and leaving oppression, 4:97-100 with al-Bukhari 10; human
  dignity, 17:70 with al-Bukhari 1312; a safe city, 2:126 with at-Tirmidhi
  2346; the end of tyrants, 89:6-14).
* **Six new sections:** community (your town and the people around you,
  16 cards), work (13), friends (10), young people (12), envy and
  contentment (11), women and men (9).
* **A second example on every card** — 1,140 in all, each in a different
  everyday setting from the first. The build now refuses a card with fewer
  than two (check_section).
* Totals: 32 sections, 562 cards, 856 different verses (plus the 8
  introduction cards).

## 2. Mistakes found and fixed on the way

* **Repeated examples.** Three cards told the same story (greeting the
  security guard after a promotion); others were near-copies (two rak'ahs
  with witr; a refugee family moving in; posting a photo of your charity).
  Found by comparing every example with every other (word overlap ≥ 0.33);
  the scan is clean now.
* **Two drafts dropped before they were written:** competitors "making
  peace" by agreeing prices (that is a cartel), and "no compulsion in
  religion" applied to a duty inside the religion (the verse is about
  entering it).
* **The 4-word guard caught its author about twenty times** while the new
  sections were written («يأكل الطعام ويمشي في الأسواق» from 25:7, «في سبيل
  الله ثم لا» from 2:262, «لله ملك السماوات والأرض»…) — every one reworded.
* **Hadith left out on purpose:** at-Tirmidhi 2416 on youth (at-Tirmidhi
  himself names a weak narrator), Abu Dawud 236 «النساء شقائق الرجال»
  (graded weak by some), and al-Bukhari 5186's "rib" wording (easily
  misread without its explanation).

## 3. Tooling

* `build-life-pages.py --set-counts` writes the real numbers into the home
  card, Recently Added and their Arabic (`--counts` checks them;
  check-counts.sh runs it).
* functest `life_guide_sections_and_arabic` counts the areas from the home
  card instead of a fixed 26.
* Helpers used (scratchpad, not in the repo): a hadith finder over the
  cached editions, a verse printer with word numbers for {q} cuts, the
  example inserter and the near-duplicate scan.

## 4. The home page (later the same day)

The owner: "you forgot to add the new page to the home page … there is no
section for how to implement the Quran in your life — add it, it's very
crucial and important." The guide had a card, but as the ninth of ten in
"Or browse by subject", two thirds of the way down. It now has its own
section, **#live-quran ("Live by the Quran" / «عِش بالقرآن»), the first one
under the verses at the top**: a one-line explanation, ten doors (faith,
prayer, parents, husband and wife, children, young people, money, work,
community, leadership and politics) and "See every area of life". No
numbers in it, so it cannot go stale; the subject card keeps the counts.
functest checks it is there, right under #resume, with at least 8 doors.
He also said the home page may have too many sections ("I'm not sure") —
nothing was removed; that is his decision.


# PART 48 — Analytics that tell the truth, the surahs people open, and "Live this verse" in the reader

## 1. The staff analytics panel (28 November 2026)

The owner: the numbers are "not absolutely right… delusional". He named
three things, and all three were real:

* **Two lists counting the same visits.** "Pages opened" (once per visit per
  page) and "Sections clicked" (every click on the menu). Every menu click
  also opened a page, already in the first list — he read "Hadith 9" and
  "Hadith 1" and asked whether that is 9 or 10. It is 9. Menu clicks are no
  longer counted (js/main.js) or shown: **one number per page**.
* **"Verse pages (all together)"** — the 444 pages that explain one verse
  each, which most visitors reach from Google (62 on that day). He read it
  as the Quran reader (3). Every row that could be misread now says what it
  is, in both languages (STAT_LABEL in staff.html).
* **He wanted the surahs**: "a button on the Quran… to know which surah did
  people open the most". quran.js now counts each surah once per visit as it
  opens (`surah-1` … `surah-114`, via `iitwCountOnce` in main.js; a surah
  opened before main.js loads waits in `IITW_COUNT_LATER`). The Quran row has
  "📖 Which surahs?": the 114 counters are read on demand and ranked. **Surahs
  are counted from 28 November 2026**; nothing before that day says which
  surah was read, and the panel says so.

Found on the way, and fixed with them:

* **The Quran in Your Life was invisible.** Its 32 section pages count under
  their own ids (`page-faith`, `page-money`…), and the panel only read the
  hub — it showed 4 when the guide's pages had been opened 50 times. The row
  now adds the hub and every area (the area list comes from js/life-index.js,
  so a new area needs no edit), and "🌱 Which areas?" lists them.
* **Robots were counted as people.** A search engine reads a page by running
  it, and every reading counted. main.js now counts nothing for a browser
  that names itself a robot (`IITW_NOT_A_PERSON`: Googlebot, Bingbot, the
  AI crawlers, link-preview fetchers, headless browsers…) or is driven
  (`navigator.webdriver`). In-app browsers (Telegram, LinkedIn, Sogou) are
  people and are NOT in the list.
* **The staff counted themselves.** Nothing is counted on a device where a
  staff member is signed in (read without refreshing the sign-in's clock),
  and staff.html and login.html are never counted.

The panel explains how to read the numbers (a visit counts once in the
total and once on each page it opens; so the pages add up to more than the
total), and says what is not counted since 28 November.

**The pace.** The service's own source (github.com/syntaxerror019/countapi,
api/index.py) limits reads to 10 a second per address (100 a minute is its
general default). The panel reads at 8 a second; on any 429 it drops to 15
every 10 seconds for the rest of the visit and asks again, with longer waits
each time. The 114 surahs took 13 s against the real service, none refused.
The kept-numbers key is now `iitw-staff-stats-3` (a different shape).

**Tests.** functest `staff_stats_say_when_the_counter_fails` plays the
service with the 10-a-second limit: one list, no "Sections clicked", the
life row = hub + every area, the surahs ranked with ties by number, the
never-opened summed up and not shown as failures, nothing refused, Arabic
with no English, and the old hang/refuse cases. **tools/countcheck.py** now
walks as a person (6 counts exactly: total, page-index, page-quran, surah-1,
page-verse, page-faith — the menu click and a revisited page add nothing),
as Googlebot (0) and as a signed-in staff member (0). It hides
navigator.webdriver and uses an ordinary Edge name, because main.js rightly
refuses to count a driven browser.

## 2. 🌱 Live this verse — the reader and the verse pages

The owner: "connect the verses itself with how to implement the Quran in
your life… if this verse talks about this, put a button if you want more
details… go straight away to that page."

* **js/life-index.js** (generated by build-life-pages.py, checked by
  `--check`): every verse in the guide → its card(s), each card's "Live it"
  note in both languages (the {q} cuts rendered from the Mushaf), and each
  section's icon and titles. 220 KB; precached by sw.js.
* **The reader**: every verse the guide holds (856) has "🌱 Live this verse"
  under its reference. It opens the note in place, says when the verse is
  part of a passage ("Read with verses 22–24"), and "Examples, hadith and
  more →" goes to the card itself (life/<id>.html#v-<s>-<a1>). A verse the
  guide does not hold gets no button.
* **The verse pages**: the same note and link (`life_block` in
  build-verse-pages.py, from `life_links()` — the one reader of js/life/ that
  both builders share; 231 verse pages have it).
* functest `reader_live_this_verse`.

## 3. Three more cards in "The verse and what was found" (js/miracles.js)

The owner asked for more "miracles that were discovered". Three cards, held
to the file's six rules (28 cards in 21 surahs now):

* **30:2-4, the Romans — STRONG.** A prophecy with a named winner and a
  deadline (بِضۡع = three to nine years), recited in Mecca (usually dated
  614-616) when Persia had taken Damascus (613), Jerusalem (614) and was
  about to take Egypt (618-619). Heraclius's counter-attack 622, Persia
  invaded 624, Nineveh December 627, Khosrow deposed February 628, the Cross
  back in Jerusalem March 630; Gibbon's remark (Decline and Fall, ch. 46)
  paraphrased, not quoted. The wager reports (at-Tirmidhi 3191, 3193) are
  graded weak by al-Albani and are NOT used; at-Tirmidhi 3192 (al-Albani:
  sahih) carries "فنزلت" on the day of Badr — a different reading of the
  verse — so it is not used either. The caution card says "lowest land" is a
  fit at most and that the surah's year is a dating, not a record.
* **10:92, Pharaoh's body — NOT ESTABLISHED.** The "his mummy is in Cairo"
  claim: the Pharaoh is not named, the Exodus is not dated, neither mummy
  (Ramesses II found 1881, Merneptah 1898) is shown to have drowned, and
  every king was embalmed. The classical reading (the sea cast him up so the
  Israelites saw him — Ibn Abbas, in at-Tabari) is what the verse says.
* **55:33-35, "passing beyond the heavens" — NOT ESTABLISHED.** The "space
  travel" reading: the verse says they CANNOT, and 55:35 sends fire on whoever
  tries; orbit (1961) and the Moon (1969) are inside the heavens and the earth.
* The panel's lead now says one verse "foretold how a war would end".
* functest `miracles_romans_pharaoh_space`.


# PART 49 — More explanations, and the verses connected to each other

The owner, 28 November 2026: "when I say connections, I don't mean
connections between pages, I mean connections between verses in the surah
or in different surahs… continue adding connections and explanations."

256 of the 444 explained verses had NO link to another verse, and pairs that
answer each other were not joined. Batch 1 (written with a scratch script
that uses tools/quran-cut.py; every quotation cut, never typed):

* **36 new links**, each written from both sides: 87:14 ↔ 91:9 ↔ 23:1 (the
  three "qad aflaha" of Allah; 87:14 also → 20:64, the fourth, Pharaoh's
  camp: "success is whoever wins today"), 74:38 ↔ 52:21 (rahinah / rahin),
  39:53 ↔ 12:87 (two words for despair) and 39:53 → 4:48 (the classical
  reconciliation: repentance vs dying upon shirk), 41:34 ↔ 42:40, 50:16 ↔
  56:85 and ↔ 2:186, 25:63 ↔ 31:18, 35:28 ↔ 58:11, 21:87 ↔ 68:48, 34:13 ↔
  14:7, 113:1 ↔ 114:1, 38:29 ↔ 4:82, 29:2 → 2:214, 16:97 ↔ 20:124, and the
  new entries' partners below.
* **6 new explained verses** (450 now), each built around a pair the Quran
  itself makes: **37:84** with 26:89 (qalbun salim — only these two places,
  both Ibrahim: the prayer and the answer) and 2:10 (the diseased heart);
  **47:24** with 4:82 and 38:29 (locks on hearts; tadabbur from dubur, Lisan
  al-Arab); **24:22** (Abu Bakr and Mistah — al-Bukhari 4750, read at its
  number: «بلى، والله إني أحب أن يغفر الله لي») with **64:14** (pardon,
  overlook, forgive; Ibn Abbas's occasion — at-Tirmidhi 3317, hasan per
  al-Albani); **39:23** with 8:2 and 13:28 (the shiver, then the softening);
  **25:43** with 45:23 (ittakhadha ilahahu hawahu — only these two places).
* Verified by search over the whole Mushaf text: qalbun salim (26:89, 37:84),
  ilahahu hawahu (25:43, 45:23), qad aflaha (20:64, 23:1, 87:14, 91:9).
* checkcuts.py: the only new flag (a one-word cut «مِنۡ») was widened; all
  other flags in the touched entries were there before (bold inside ﴿﴾,
  shortened cuts) — compared against the previous file. Note: checkcuts.py
  crashes on surah 114 (the last block ends "\n  }\n};", not "\n  },").

**Batch 2 (the same day): 70 more links, all two-way, across 62 entries.**
The three witnesses on the Day — the earth (99:4-5), the self (75:14-15),
the noble recorders (82:10-12) — each linked to the other two; 89:27 ↔ 13:28
(the reassured soul and hearts at rest, one root); 80:34-37 ↔ 82:19 and ↔
43:67 (family and friends that Day); 104:3 ↔ 111:2 and 100:8 ↔ 89:17-20
(wealth); 96:3-5 ↔ 68:1-3 (the pen); 93:3 ↔ 94:1; 105:5 ↔ 106:1; 108:3 ↔
94:4; 110:3 ↔ 48:1 (victory and forgiveness); 76:8 ↔ 2:177 ('ala hubbihi);
84:6 ↔ 90:4 (kadh, kabad); 84:7-9 ↔ 69:19; 86:9 ↔ 100:9-11; 99:6 ↔ 101:4-5;
100:6 ↔ 14:34; 104:1 ↔ 49:12; 10:62 ↔ 46:13 ↔ 11:112 ↔ 72:16 (staying
straight); 17:32 ↔ 24:30; 27:62 ↔ 2:186; 46:35 ↔ 68:48 ↔ 52:48 (be patient
for your Lord's decision — 52:48 and 68:48 open with the same words); 57:16
↔ 39:23; 69:44 ↔ 53:3-4; 96:6 ↔ 92:8-10 (istaghna); 102:5-6 ↔ 102:7, and
102:7 → 56:95 (haqq al-yaqin, the third degree); 106:3 → 2:126 (Ibrahim's
prayer for a safe land and provision, answered for Quraysh); 88:17 ↔ 80:24;
39:10 ↔ 2:153; 31:17 ↔ 103:3. A link may carry a RUN ("Surah X (82:10-12)",
its verses joined with " ۝ ") — L(s, a, how, howAr, a2) in the scratch helper.

**tools/checkcuts.py, improved:** usage is `<surah> <verse> [<verse> …]`; a
cut ending on a word with the Mushaf's own pause mark is not dangling; a
run's " • " is split like " ۝ " (it was reporting every multi-verse entry's
own text as "not a Mushaf run"); surah 114 no longer crashes it. Over the
touched entries the flags fell from 54 to 37, every remaining one older
than today (bold inside ﴿﴾, or a word quoted without its attached letter).

**Batch 3: nine more explained verses (459 now; 578 verses counting runs),
each completing a pair, with the return links.** 20:25-28 (Musa: "expand my
chest" — and 94:1 "did We not expand your chest?"; granted in 20:36); 41:30
(the angels come down on those who stayed straight — the twin of 46:13);
21:35 (harm AND good are the test — with 3:185, same opening words, and
89:15-16, the man who reads the test as a verdict); 30:30 (the fitrah — with
7:172; al-Bukhari 1358 / Muslim 2658, Abu Hurayrah recites the verse after
the hadith); 57:20 (play, amusement, adornment, boasting, competing — the
stages of a life; ends on the same words as 3:185; with 18:46); 29:69 (the
surah's last verse answers its second, 29:2); 87:8 (ease towards ease — the
same words as 92:5-7); 9:32 (with 61:8 — and 9:33 = 61:9 word for word,
checked); 56:95 (haqq al-yaqin, the third degree after 102:5-7; only here
and 69:51).

**A mistake caught by check-counts:** an 8:53 entry was written although
8:53 was already explained (with the same link to 13:11). It was removed.
Before writing a new entry, check the verse against EVERY existing entry —
the existence check here had simply left 8:53 off its list. check-counts.sh
("no verse is explained twice") is what caught it.

**Batch 4: 74 more links (two-way, plus one-way to verses with no entry).**
Purpose of creation (23:115 ↔ 51:56, ↔ 44:38); family and marriage (25:74 ↔
66:6, ↔ 30:21); seeking to be high (28:83 ↔ 79:24 ↔ 44:29); prayer that
restrains / heedless prayer (29:45 ↔ 107:5; 107:4 → 4:142); men and women
alike (33:35 ↔ 16:97); call upon Me (40:60 ↔ 2:186); sakinah (48:4 ↔ 9:40);
provision (51:22 ↔ 65:3); repentance (66:8 ↔ 39:53); 70:19-21 ↔ 70:22-23;
77:20 ↔ 86:5-7; "wa ma adraka" (97:2 ↔ 101:10-11); justice (4:58 ↔ 16:90);
the light (24:35 ↔ 61:8); reflect (34:46 ↔ 3:191); the covenant (36:60 ↔
7:172); subservient / tamed (45:12-13 ↔ 67:15); striving and earning (53:39
↔ 74:38); your food (56:63-64 ↔ 80:24); grown from and held by the earth
(71:17 ↔ 77:25-26); the best form (82:6 ↔ 95:4 ↔ 98:7); witness against
himself (100:7 ↔ 75:14-15); first and last verses (103:1 ↔ 103:3, 107:1 ↔
107:7, 96:1 ↔ 96:19, 93:1-2 ↔ 93:3, 60:4 ↔ 60:7); ease (94:5 ↔ 65:7), the
blessed night (97:3 ↔ 44:3). One-way, to identical or twin wording, all
verified over the Mushaf text: 98:8 → 9:100 ("radiya Allahu 'anhum wa radu
'anh" — only 5:119, 9:100, 58:22, 98:8); 1:2 → 6:1 and 18:1 (five surahs
open with al-hamdu lillah: 1, 6, 18, 34, 35); 2:255 → 3:2 (3:2 is word for
word the opening of Ayat al-Kursi; al-hayy al-qayyum a third time in
20:111); 15:29 → 38:72 (identical); 114:4 → 7:201; 112:3 → 6:101.

Lesson: 65:7 and 44:3 were assumed unexplained because they were missing
from the "entries without links" list — they had links. check-counts.sh
caught both as one-way; each got its return link. Check targets against ALL
entries (bvp.load_const over js/tadabbur.js), not against a filtered list.


---

# PART 50 — New explained verses (what "continue" means), and the tools that write them

The owner, 28 November 2026, after three more rounds of links: **"the main
reason I asked you to continue was continuing explanations for new verses,
not connections… I didn't ask for new connections. I asked for new
explanations."** On the Quran page, *continue* means **new explained verses**
(new entries in js/tadabbur.js). Links are written inside them, never as the
main job. Measure progress by the home number "verses explained in depth".

**Before the correction (commits 421813d, 94fb30c, ab505d9):** 245 more links
(74 + 86 + 85) gave every explained verse in surahs 1–73 at least one; the
explained verses in 76–113 that still have none are listed by
`python tools/tadabbur/nolinks.py`.

**After it — sets of 8 new explained verses (459 → 547 entries after set 11;
the home count 578 → 666, runs counted in full):**

1. 2:126, 2:285, 3:173, 8:46, 9:100, 12:86, 31:34, 47:38
2. 2:183, 2:201, 3:134, 7:23, 20:114, 28:24, 49:10, 66:11
3. 9:51, 17:79, 24:37, 30:41, 33:56, 39:9, 89:24, 93:5
4. 2:46, 3:8, 14:24, 17:24, 17:85, 18:65, 23:60, 59:10
5. 7:205, 11:88, 21:83, 21:89, 33:70, 50:37, 57:22, 59:21
6. 2:257, 6:122, 25:70, 35:45, 41:53, 51:21, 67:14, 96:14
7. 2:197, 3:102, 9:119, 20:131, 39:42, 40:7, 42:38, 49:11
8. 2:188, 2:214, 3:104, 3:169, 4:48, 5:27, 6:160, 7:31 (seven of them already pointed at)
9. 2:124, 6:54, 6:125, 7:201, 8:63, 13:4, 20:46, 22:73 (all already pointed at)
10. 2:37, 3:133, 6:1, 16:17, 33:43, 42:37, 48:18, 51:20 (the most pointed-at)
11. 2:10, 2:45, 2:154, 2:157, 2:171, 3:2, 3:174, 5:28 (all already pointed at)
12. 3:59, 3:85, 4:17, 4:19, 4:31, 4:49, 4:80, 4:136 (all already pointed at;
    hadith quoted in «» through hexact: al-Bukhari 4380, 7280; Muslim 233,
    and "la yafrak" from the Book of Suckling — the edition's number is
    1468.02, so it is cited by book, not number)
13. 2:155, 3:175, 6:79, 6:103, 7:12, 7:32, 7:56, 9:118 (all already pointed at;
    Muslim 2999, 771, 91, 176; al-Bukhari 554, 4855, 4418, 247. 6:103 is
    marked ikhtilaf: 'A'ishah and Ibn Abbas differed on the Ascension)
    Finding the next candidates: cover.py's read() gives every link; the
    targets not in `covers` are the unexplained verses already pointed at
    (178 before set 13).
14. 3:38, 12:18, 12:84, 17:78, 17:82, 21:69, 33:41, 93:4 (all already pointed
    at; al-Bukhari 4750, 1303, 4717, 5749, 4563; Muslim 2676). runcuts flags
    a one-word cut of a particle (﴿مِنَ﴾) as "ends on a joining word" — cut
    the particle with the word after it instead.
15. 2:184, 3:170, 14:35, 24:36, 28:16, 35:10, 51:17, 57:23 (all already
    pointed at; al-Bukhari 4505/4507 — Ibn Abbas and Salamah differ on the
    ransom, so 2:184 is ikhtilaf — 2817, 834, 1145; Muslim 671, 2664)
16. 20:39, 21:84, 21:90, 33:71, 61:10, 75:16, 2:200, 3:27 (all already
    pointed at; al-Bukhari 3209, 3391, 6478, 5). Hurt section in Life
    went 14→19 (45:14, 42:41-42, 33:69 with al-Bukhari 3405, 13:22,
    23:96-98) — home 706 explained / 947 Life verses.
17. 3:37, 18:1, 28:9, 7:55, 14:37, 9:71, 14:25, 7:200 (all already pointed
    at; Monday fill 7 December 2026; al-Bukhari 3432, 3411, 2992, 3364,
    6011, 481, 4698, 3282; Muslim 809 — edition 1883, arabicnumber 809.01.
    Return links added in 2:186 and 7:199). Home 714 explained.
    qscan.py and longsent.py take a module name: run them from
    C:\Users\User\iitw-monday-sets with PYTHONPATH set to that folder.
18. 5:87, 16:18, 12:83, 6:60, 11:87, 16:120, 7:16, 4:142 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 5063, 3358, 6312,
    657. Return links added in 14:34, 29:45, 12:86, 12:87). Home 722.
    4615 (Ibn Mas'ud on 5:87) was left out on purpose: it mentions the
    temporary marriage later forbidden, which would need its own note.
19. 66:12, 59:22, 49:9, 28:7, 40:8, 18:82, 21:25, 29:64 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 3411, 7392, 2691,
    2444, 3443, 4725; Muslim 2732 (edition 6927), 2858 (edition 7197 — the
    quote skips the narrator's aside 'Yahya pointed'). Return links added
    in 3:37, 28:9, 52:21, 57:20). Home 730.
20. 4:18, 10:90, 7:206, 9:117, 28:25, 23:61, 15:88, 42:36 (all already
    pointed at; Monday fill 7 December 2026; Muslim 2703 (edition 6861),
    81 (edition 244 — the quote skips the narrator's aside on Abu
    Kurayb's wording), 2963 (edition 7430); al-Bukhari 6416. Return links
    added in 3:133, 7:12, 79:24). Home 738.
21. 23:99, 28:78, 30:39, 36:78, 26:215, 27:30, 35:18, 62:11 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 4974, 4771, 7, 936.
    28:78 and 30:39 are marked ikhtilaf: Ibn Kathir's two readings of
    'knowledge I have', and of the riba there (a gift given to get more
    back — Ibn Abbas, Mujahid — or forbidden interest). Return links added
    in 4:18 and 80:34). Home 746.
22. 22:78, 24:51, 25:32, 49:3, 57:21, 18:66, 9:50, 87:17 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 39, 4993, 4845,
    4846, 122, 6415; Muslim 125 (edition 329), 595 (edition 1347), 2999.
    22:78 is ikhtilaf: who 'named you Muslims' — Allah (Ibn Abbas,
    Mujahid; Ibn Kathir's choice) or Ibrahim (Ibn Zayd). Return links
    added in 57:20, 20:114, 87:16). Home 754.
23. 2:204, 3:153, 67:13, 25:71, 20:45, 61:5, 24:40, 17:21 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 2457, 6309, 3405,
    2790. Return links added in 50:16, 9:40, 24:35). Home 762.
    qscan catches common Quran phrases in plain Arabic summaries every
    time ('ما بين السماء والأرض', 'صرف الله قلوبهم', 'أفلا يعلم من خلق') —
    describe the meaning instead of echoing the verse's wording.
24. 9:18, 11:123, 2:74, 20:121, 18:104, 27:40, 28:17, 41:42 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 450, 4728. 18:104
    is ikhtilaf: Sa'd said the Jews and Christians, 'Ali included the
    Haruriyyah, Ibn Kathir holds it general. Return links added in 57:16,
    14:7, 4:82, 7:23). Home 770.
    Trap: a link to an EXPLAINED verse that is not one of the inbound
    sources needs a RETURNS line too — check-counts reports it as ONE-WAY,
    under a generic 'number no longer matches' footer.
25. 61:11, 3:67, 19:3, 37:106, 75:17, 89:23, 8:62, 6:101 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 26, 4928, 4974;
    Muslim 2842 (edition 7164). Return links added in 16:120, 19:4, 2:124,
    15:9). Home 778.
26. 66:10, 14:26, 18:103, 2:276, 7:180, 59:24, 62:10, 2:128 (all already
    pointed at; Monday fill 7 December 2026, run by hand after the 17:30
    run stopped at 92% weekly; al-Bukhari 1410, 2736; Ibn Kathir from Ibn
    Abbas on 66:10 and 14:26, from Mujahid on 7:180. Return link added in
    62:9). Home 786. A whole set cost under 1% of the weekly limit and
    about 4% of the 5-hour one, so the task's stop thresholds were raised
    (weekly 98, 5-hour 85).
27. 16:36, 50:9, 16:16, 30:48, 39:5, 9:124, 17:20, 3:61 (all already
    pointed at; Monday fill 7 December 2026; Muslim 2404 (edition 6220 —
    only 'O Allah, these are my family' is quoted), al-Bukhari 4380).
    Home 794.
28. 2:205, 20:122, 37:97, 22:74, 23:100, 24:39, 26:214, 28:26 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 4771). Home 802.
    Trap: hexact's end phrase is matched after NFD, so ئ becomes يي —
    'شيئا' must be written 'شييا' (and 'شئت' 'شيت').
29. 2:170, 8:22, 28:13, 28:81, 4:76, 41:36, 36:79, 49:2 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 4846 — Thabit ibn
    Qays). Home 810.
30. 57:25, 15:87, 21:32, 30:8, 35:27, 16:123, 47:35, 19:67 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 4474 — al-Fatihah
    is the seven oft-repeated. Return links added in 35:28, 30:9).
    Home 818.
31. 7:17, 38:76, 55:14, 38:72, 16:61, 14:44, 20:111, 70:5 (all already
    pointed at; Monday fill 7 December 2026; Quran only). Home 826.
32. 7:202, 44:58, 41:44, 55:3, 56:58, 3:181, 61:13, 37:107 (all already
    pointed at; Monday fill 7 December 2026; Quran only — 3:181 uses the
    measured fact that only it and 58:1 open with 'Allah has heard').
    Home 834.
33. 25:2, 7:187, 34:3, 32:5, 72:20, 76:25, 96:9, 89:6 (all already
    pointed at; Monday fill 7 December 2026; Muslim 2797 — Abu Jahl,
    cited by number, not quoted). 32:5 is read with 22:47 and 70:4 from the
    Quran alone; an Ibn Abbas remark on the two days was left out because
    its place in Ibn Kathir was not checked. Home 842.
34. 71:19, 8:3, 31:5, 28:57, 9:39, 43:31, 40:45, 9:52 (all already
    pointed at; Monday fill 7 December 2026; Quran only. Return links
    added in 8:2, 9:51). Home 850.
35. 6:124, 40:82, 7:30, 21:58, 16:81, 55:43, 80:13, 81:19 (all already
    pointed at; Monday fill 7 December 2026; 81:19 cites Ibn Kathir on
    who the 'noble messenger' is — Jibril there, Muhammad ﷺ in 69:40.
    A link to a run entry uses L(69, 38, …, 40)). Home 858.
36. 39:67, 14:27, 20:123, 3:68, 9:125, 2:278, 30:50, 59:1 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 1369 — the firm
    word in the grave. Return link added in 20:124). Home 866.
    qscan flags 'رضي الله عنهما' inside whyAr — name the narrator plainly.
37. 2:127, 41:35, 20:112, 23:101, 36:80, 49:1, 8:61, 47:36 (all already
    pointed at; Monday fill 7 December 2026; Quran only. Return links
    added in 41:34, 47:35, 8:60). Home 874.
38. 23:102, 39:6, 21:33, 16:37, 28:82, 8:4, 25:3, 2:129 (all already
    pointed at; Monday fill 7 December 2026; Quran only. Return links
    added in 62:2, 28:83, 22:73, 28:56 — the last two were caught by
    check-counts as ONE-WAY and the set was reset and rerun). Home 882.
39. 61:14, 36:81, 23:103, 3:62, 14:42, 9:126, 40:46, 2:279 (all already
    pointed at; Monday fill 7 December 2026; 40:46 cites Ibn Kathir on the
    punishment of the barzakh. Return link added in 36:82). Home 890.
40. 2:280, 3:52, 7:188, 2:169, 17:18, 9:38, 7:29, 8:21 (all already
    pointed at; Monday fill 7 December 2026, local evening; Quran only.
    Return link added in 2:168). Home 898.
41. 2:281, 3:53, 9:41, 7:28, 8:20, 17:19, 72:21, 23:104 (all already
    pointed at; Monday fill 7 December 2026; Quran only). Home 906.
    That run (sets 26–42 and Good character) went from 92% to about 97%
    weekly: one set costs roughly half a percent.
42. 2:206, 3:182, 28:58, 30:51, 40:83, 14:43, 15:86, 16:15 (all already
    pointed at; Monday fill 7 December 2026; Quran only). Home 914.
43. 2:207, 39:68, 14:28, 9:42, 23:105, 40:47, 57:24, 32:4 (all already
    pointed at; Monday fill 7 December 2026; Quran only). Home 922.
44. 7:203, 16:62, 59:2, 36:40, 17:106, 21:80, 37:147, 69:51 (all already
    pointed at; Monday fill 7 December 2026; al-Bukhari 4883 — Ibn Abbas
    calls al-Hashr 'Surat an-Nadir'). Home 930.
45. 2:283, 3:152, 3:154, 4:116, 5:44, 11:118, 24:11, 2:192 (all already
    pointed at; Monday fill 21 December 2026; al-Bukhari 3039 (Uhud's
    archers), 4068 (Abu Talhah's slumber), 4749 and 4750 ('A'ishah). Home 938.
    paritycheck wants the verse numbers of the English plain in the Arabic
    plain too (surah name or digits). The home-count Arabic in i18n.js had
    grown past paritycheck's length limit: 'ذي الأربع والستمائة صفحة' became
    'ذي الـ٦٠٤ صفحات' to make room.
46. 2:93, 3:69, 4:75, 6:110, 7:175, 9:67, 16:58, 20:113 (all already
    pointed at; Monday fill 21 December 2026, local evening; al-Bukhari
    1357 — Ibn Abbas and his mother among the oppressed. Return link added
    in 20:114). Home 946. tad_newlib.fix_arabic_count now accepts
    'صفحات' as well as 'صفحة' (set 45's shorter Arabic broke it).
47. 12:110, 33:69, 47:30, 5:98, 41:43, 39:7, 26:216, 70:6 (all already
    pointed at; Monday fill 21 December 2026, local evening; Quran and Ibn
    Kathir only. Return links added in 6:164 and 26:215). Home 954.
    paritycheck wants the surah NAMED in the Arabic plain wherever the
    English cites one of its own verses as (s:a) — '(١٠٩)' alone fails,
    '(يوسف ١٠٩)' passes.
48. 49:4, 60:9, 27:31, 28:12, 38:75, 55:4, 37:108, 19:66 (all already
    pointed at; Monday fill 21 December 2026, local evening; Quran and Ibn
    Kathir only (Banu Tamim's delegation; al-Hasan on al-bayan as speech).
    Return links added in 49:2, 28:7, 7:12, 36:79). Home 962.
49. 2:237, 69:52, 56:59, 28:27, 24:48, 21:57, 71:20, 36:39 (all already
    pointed at; Monday fill 21 December 2026, local evening; Quran only).
    Home 970.
50. 18:77, 38:73, 37:95, 50:11, 26:210, 55:15, 16:80, 31:4 (all already
    pointed at; Monday fill 21 December 2026, local evening; Quran only).
    Home 978.
51. 3:63, 15:6, 28:18, 37:148, 44:59, 80:14, 96:10, 81:20 (all already
    pointed at; Monday fill 21 December 2026, local evening; Quran, and Ibn
    Kathir on the messenger of 81:19-20 as Jibril. Return links added in
    10:98 and 96:19). Home 986.
52. 7:18, 5:29, 9:127, 34:4, 47:37, 76:26, 89:7, 21:79 (all already
    pointed at; Monday fill 21 December 2026, local evening; Quran only.
    Return link added in 9:124). Home 994. That run (sets 46–52 and Your
    time) went from 95% to about
    97% weekly: a set costs roughly half a percent. The banned-word grep
    matches 'نحو' inside 'المنحوت' — read the hit before rewording.
53. 2:228, 4:50, 5:69, 5:77, 8:74, 9:4, 9:7, 9:13 (all already pointed
    at; Monday fill 28 December 2026; Quran only). Home 1002 — past a
    thousand. Two fixes in tad_newlib.py: the new home page (c6b3c13) no
    longer has the English "Madani Mushaf, and N verses" sentence in
    index.html, so set_home_count reads the old number from the stats card
    ({ n: N, fixed: true, en: "verses explained in depth" }); and from 1000
    on, ar_phrase writes the Arabic number in digits ('و١٠٠٢ آية') —
    'ألف وآيتان' fails paritycheck, which wants اثن… for the 2.
54. 2:229, 5:18, 5:68, 5:75, 8:72, 9:12, 9:37, 16:124 (all already pointed
    at; Monday fill 28 December 2026, evening; al-Bukhari 5273 (Thabit ibn
    Qays's wife, Ibn Abbas), 4662 (Abu Bakrah, the twelve months), 876 (Abu
    Hurairah, Friday). Return link added in 62:9). Home 1010. paritycheck
    flags '١٢' in the Arabic when the English spells 'twelve' — write the
    digits in both (qscan flags 'اثنا عشر شهرا' as Mushaf words).
55. 16:77, 20:64, 21:19, 37:98, 37:165, 55:44, 65:4, 72:10 (all already
    pointed at; Monday fill 28 December 2026, evening; al-Bukhari 6504
    (Anas, the Hour like two fingers), 4909 (Subay'ah, from Umm Salamah —
    65:4 is ikhtilaf: Ibn Abbas held the longer of the two terms); Muslim
    430 (edition 968, Jabir ibn Samurah, rows like the angels, quoted via
    hexact); Ibn Kathir on 'aan' (55:44) and the jinn's manners (72:10)).
    Home 1018. Each set's own links make the next list of pointed-at verses
    (14 after set 55).
56. 2:80, 2:230, 2:234, 5:66, 5:73, 8:73, 9:11, 16:78 (all already pointed
    at; Monday fill 28 December 2026, evening; al-Bukhari 5260 (Rifa'ah's
    wife, A'ishah), 1280 (Umm Habibah's mourning, via Zaynab bint Abi
    Salamah). Return links added in 7:96 and 9:5). Home 1026. The banned-word
    grep also catches 'لِما' (لما + space) — reword it ('لما هم عليه').
57. 20:69, 21:20, 21:70, 37:166, 55:45, 72:9, 67:23, 2:81 (all already
    pointed at; Monday fill 28 December 2026, evening; al-Bukhari 4921 (Ibn
    Abbas, the jinn and the guarded sky); Ibn Kathir from Ibn Abbas and
    Mujahid on the 'evil' of 2:81 as shirk. 21:20 and 37:166, both new,
    link each other). Home 1034.
58. 2:82, 2:231, 2:235, 5:72, 8:75, 20:70, 41:38, 55:46 (all already
    pointed at; Monday fill 28 December 2026, evening; al-Bukhari 4878 (Abu
    Musa, the gardens of silver and gold). Return links added in 5:116 and
    79:40). Home 1042. The banned-word grep runs byte-wise here, so
    'إذا' shows as a hit for إذ — read the hit; only إذ itself is banned.
59. 2:232, 18:107, 20:72, 21:71, 33:6, 41:37, 67:24, 72:8 (all already
    pointed at; Monday fill 28 December 2026, evening; al-Bukhari 4529
    (Ma'qil ibn Yasar's sister), 2790 (ask for al-Firdaws), 2399 (closer
    to the believers than themselves), 1041 (the eclipse, Abu Mas'ud); Ibn
    Kathir on the blessed land of 21:71 as ash-Sham. Return link added in
    6:76). Home 1050.
60. 17:1, 33:40, 2:236, 18:108, 20:73, 67:5, 67:25 (pointed at) and 3:190
    (Monday fill 28 December 2026, evening; al-Bukhari 3535 (the last
    brick), 4782 (Zayd ibn Muhammad, Ibn Umar), 4569 (3:190 recited
    looking at the sky, Ibn Abbas). Return links added in 2:237 and 3:191).
    Home 1058. The first push was rejected (the Arabic-addresses commit
    landed meanwhile); reset to origin/main and re-ran the set — bump-version
    now also writes the ar/ twins (tools/arpages.py --check). That emptied
    the pointed-at list again; well-known verses still unexplained (checked
    28 Dec): 59:23, 2:21, 55:26, 29:57, 17:70, 94:6, 17:81.
61. 59:23, 2:21, 55:26, 29:57, 17:70, 94:6, 17:81, 17:80 (well-known, none
    pointed at; Monday fill 28 December 2026, evening; al-Bukhari 4720 —
    Ibn Mas'ud, the 360 idols at the Conquest. Return links added in 59:22,
    59:24, 2:22, 3:185, 95:4, 94:5, 94:7). Home 1066. Since the ar/ twins
    exist, also run functest arabic_pages_have_their_own_address and
    leakaudit one ar/verse page.
62. 21:18, 28:88, 55:27, 53:18, 33:5, 29:58, 20:75, 17:71 (all already
    pointed at; Monday fill 28 December 2026, evening; al-Bukhari 4858 (Ibn
    Mas'ud: the green spread on the horizon), 4782. 17:71 is ikhtilaf: Ibn
    Kathir gives 'their imam' as their prophet (Mujahid, Qatadah) or their
    book of deeds (Ibn Abbas), and prefers the book. Return link added in
    69:19). Home 1074. Pushed after a second rejection (the owner's new
    Life section landed); reset and re-run, as step 13 says.
63. 17:72, 20:76, 21:16, 29:59, 33:4, 37:6, 53:14, 55:78 (all already
    pointed at; Monday fill 28 December 2026, evening; Quran only. Return
    links added in 22:46, 87:14, 44:38, 65:3). Home 1082.
64. 37:7, 53:15, 55:1, 58:2, 67:26 (pointed at) and 55:2, 11:6, 16:128
    (Monday fill 28 December 2026, evening; Quran only. Return links
    added in 55:3 and 7:187). Home 1090. Still unexplained and well known
    (checked 28 Dec): 3:192, 2:250.
65. 16:127, 29:60, 37:8, 53:16, 58:3 (pointed at) and 16:126, 3:192, 2:250
    (Monday fill 28 December 2026, evening; Quran only. Return links
    added in 42:40, 3:191, 2:249). Home 1098. Sets 54-65 ran in one
    evening while the owner's own session also used the 5-hour window:
    5-hour went 6% → about 80%, weekly 56% → 66%.
66. 2:251, 3:193, 37:10, 53:17, 58:4 (pointed at) and 3:194, 3:195, 37:9
    (Monday fill 28 December 2026, evening; Quran only. Return links
    added in 37:8 and 16:97). Home 1106. The run stopped here on the
    5-hour rule (84% before this set). Pointed-at verses left for the
    next run: 22:40, 53:11, 4:92 (and whatever this set's links add).
67. 4:92, 22:40, 53:11 (pointed at) and 4:93, 22:39, 22:41, 53:12, 4:59
    (Monday fill 28 December 2026, night; al-Bukhari 4590 (Sa'id ibn
    Jubair from Ibn Abbas: 4:93 was the last revealed on it — 4:93 is
    ikhtilaf, Ibn Kathir gives the majority view that repentance is
    accepted), 4584 (Ibn Abbas, Abdullah ibn Hudhafah), 4855 (Masruq from
    A'ishah); Muslim 176.02 (Ibn Abbas, 'saw Him with his heart twice' —
    cited by book: Book of Faith; 53:11 is ikhtilaf). Return links added in
    25:70, 22:38, 3:110, 6:103, 4:58). Home 1114. preview_start was
    refused again (no one to approve); tests ran with IITW_SERVE_DIR.
68. 53:13, 4:65 (pointed at) and 6:151, 6:153, 23:2, 17:33, 17:34, 17:35
    (Monday fill 28 December 2026, night; al-Bukhari 4585 (Urwa: az-Zubair
    and the Ansari over the water); Muslim 177.01 (edition 439, Masruq
    from A'ishah: it was Jibril, seen in his own form twice — cited by
    book; 53:13 is ikhtilaf with Ibn Abbas); Ibn Kathir on the heir's
    excess (17:33) and on humility (23:2). Return links added in 53:14,
    24:51, 17:23, 6:152, 1:6, 23:1, 2:45, 5:32, 83:1, 4:59). Home 1122.
69. 81:23 (pointed at) and 23:3, 23:4, 23:5, 23:8, 23:9, 17:31, 17:37
    (Monday fill 28 December 2026, night; Muslim 177.01 again for 81:23;
    Ibn Kathir on 23:4 (zakah of wealth, or purifying the soul — ikhtilaf)
    and on 17:31 vs 6:151 (whose provision is named first). Return links
    added in 81:19, 23:2, 91:9, 24:30, 4:58, 6:151, 17:32, 17:33, 31:18,
    25:63). Home 1130. check-counts caught a one-way link (17:31 → 17:33,
    both new across two sets): a new entry that links an entry of an
    EARLIER set of the same run needs a RETURNS line too.
70. 2:238, 25:72, 81:22 (pointed at) and 2:239, 25:73, 25:64, 23:10,
    23:11 (Monday fill 28 December 2026, night; Muslim 628 (Ibn Mas'ud:
    'the middle prayer, the 'Asr prayer'), al-Bukhari 4534 (Zayd ibn
    Arqam: no more talking in the prayer), 2790 (Abu Hurairah: ask for
    al-Firdaws); Ibn Kathir on 'witnessing falsehood' (25:72). Return
    links added in 25:63, 8:2, 32:16, 51:17, 68:1, 23:9, 18:107). Home 1138.
71. 4:102 (pointed at) and 81:24, 81:26, 81:27, 81:28, 25:65, 25:66,
    25:68 (Monday fill 28 December 2026, night; al-Bukhari 4761 (Ibn
    Mas'ud: the greatest sins, and 25:68 came down confirming it); Ibn
    Kathir on gharam (25:65). Return links added in 81:23, 81:22, 68:51,
    81:29, 25:64, 25:70, 6:151). Home 1146. reader_live_this_verse timed
    out once on Page.goto (30 s) and passed on two re-runs — a load
    timeout, not a fault; re-run before deciding.
72. 25:76 (pointed at) and 25:69, 25:75, 25:77, 81:9, 23:96, 23:97,
    23:118 (Monday fill 28 December 2026, night; Quran only, with Ibn
    Kathir on 81:9 (asking the girl is a threat to her killer) and 23:97
    (the human enemy is won with kindness, the devil only by refuge).
    Return links added in 25:68, 25:70, 25:63, 40:60, 81:8, 16:58, 41:34,
    7:200, 23:1, 25:76). Home 1154. The one-way trap again, inside one set:
    25:77 linked 25:76 (both new) — every link between two NEW entries
    must be written in both entries' links.
73. 13:24, 23:98, 23:109 (pointed at) and 23:110, 23:111, 23:117, 13:22,
    13:23 (Monday fill 28 December 2026, night; Quran only. Return links
    added in 114:4, 25:75, 23:118, 23:1, 23:96, 52:21). Home 1162.
74. 83:29 (pointed at) and 83:15, 83:30, 83:34, 13:19, 13:20, 13:21,
    13:25 (Monday fill 28 December 2026, night; al-Bukhari 5988 (Abu
    Hurairah: the womb is a branch from the Most Merciful); Ibn Kathir
    from ash-Shafi'i on 83:15 (the veiling proves the believers' seeing),
    and on 13:21 (kinship ties). Return links added in 83:14, 75:22,
    13:22). Home 1170. paritycheck flagged one plainAr as 'ARABIC LONG
    1.02' — shortened the Arabic, in js/tadabbur.js and the set file.
75. 2:27 (pointed at) and 2:28, 2:29, 83:22, 83:24, 83:26, 13:26, 13:29
    (Monday fill 28 December 2026, night; Ibn Kathir pairing 2:28 with
    40:11, and on tuba (13:29). Return links added in 2:26, 2:22, 75:22,
    57:21, 57:20, 13:28). Home 1178. Trap: qscan exits 0 even when it
    flags, so 'qscan && run' applied a set with one flag — read qscan's
    output before running the set (fixed in both files afterwards).
76. 40:11, 82:13 (pointed at) and 40:9, 40:10, 40:12, 82:7, 82:8, 82:14
    (Monday fill 28 December 2026, night; Ibn Kathir pairing 40:11 with
    2:28. Return links added in 40:8, 82:6, 95:4). Home 1186.
77. 39:45, 64:3 (pointed at) and 39:46, 64:4, 64:15, 64:17, 40:16, 40:17
    (Monday fill 28-29 December 2026, night; Muslim 770 (edition 1811,
    A'ishah: the night-prayer opening du'a, quoted in «» via hexact
    because its words repeat 39:46), al-Bukhari 4812 (Abu Hurairah: 'I am
    the King, where are the kings of the earth?'). Return links added in
    63:9, 64:16, 67:14, 39:67, 1:4). Home 1194.
78. 2:245, 8:28 (pointed at) and 57:11, 8:27, 8:29, 64:1, 64:2, 64:9
    (Monday fill 29 December 2026, night; Ibn Kathir on furqan (8:29: a
    way out, from Ibn Abbas; a criterion, from Ibn Ishaq) and on
    at-Taghabun as a name of the Day (64:9, from Ibn Abbas). Return links
    added in 64:17, 23:8, 65:2, 64:3, 3:185). Home 1202.
79. 57:12, 57:13, 57:17, 57:18, 57:19, 2:246, 2:247, 2:248 (Monday fill
    29 December 2026, night; no pointed-at verses were left, so these are
    well-known neighbours of explained ones; Ibn Kathir on 57:17 (hearts
    softened after hardness, like dead earth revived). Return links added
    in 66:8, 57:16, 30:50, 57:11, 4:69, 2:249). Home 1210. The banned-word
    grep caught 'فلمّا' in a whyAr whose plainAr already said 'فحين'.
80. 57:14 (pointed at) and 57:15, 57:3, 57:7, 57:10, 57:28, 64:13, 64:18
    (Monday fill 29 December 2026, night; Muslim 2713.01 (edition 6889,
    book 48: Abu Salih from Abu Hurairah, the bedtime du'a explaining the
    First, Last, Manifest and Hidden — cited by book, quoted in «»),
    al-Bukhari 3673 (Abu Sa'id: Uhud in gold would not reach their
    handful); Ibn Kathir on 'trustees' (57:7). Return links added in 57:4,
    57:11, 9:100, 57:12, 65:3, 64:1, 59:22). Home 1218.
81. 57:2, 57:5, 57:6, 57:8, 57:9, 57:29, 64:10, 64:12 (Monday fill 29
    December 2026, night; Quran only. Return links added in 57:3, 64:4,
    57:7, 2:257, 57:28, 64:9, 64:13, 4:59). Home 1226.
82. 2:262, 2:263, 2:264, 2:267, 2:268, 2:271, 2:273, 2:274 — the charity
    passage (Monday fill 29 December 2026, night; Muslim 106.01 (edition
    293, Abu Dharr: the one who reminds of his gift — cited by book),
    al-Bukhari 1423 (the seven in the shade: the hidden right hand), 1479
    (the poor who does not ask). Return links added in 2:261, 3:92, 2:269,
    2:272, 2:262). Home 1234. A 2:274 → 2:262 link inside the set needed
    its return line (fix82.py).
83. 2:265 (pointed at) and 2:266, 2:270, 2:277, 2:284, 3:14, 3:145, 3:160
    (Monday fill 29 December 2026, night; al-Bukhari 4538 (Umar and Ibn
    Abbas: the burnt garden is a parable for deeds lost to later sins),
    Muslim 125 (edition 329, Abu Hurairah: 2:284 was hard on the
    Companions; 'we hear and we obey', then 2:285-286); Ibn Kathir on
    3:145. Return links added in 2:271, 2:276, 2:278, 2:285, 2:286,
    18:46, 3:185, 3:159, 64:13). Home 1242.
84. 3:15, 3:144 (pointed at) and 3:19, 3:186, 4:28, 4:36, 4:40, 4:110
    (Monday fill 29 December 2026, night; al-Bukhari 3668 (A'ishah: Abu
    Bakr's words on the day of the Prophet's death, quoted in «» from the
    edition), 6014 (A'ishah: Jibril and the neighbour). Return links added
    in 3:85, 2:155, 2:185, 17:23, 99:7, 6:160, 39:53). Home 1250.

Set 1 was chosen from verses that explained entries already pointed at
(one-way); the rest are well-known verses with no explanation. Every hadith
was read at its number in the cached editions before it was cited.

## The tools (tools/tadabbur/)

* **tad_lib.py** — `Q(s,a,i,j)` cuts words i..j (inclusive) from the Mushaf;
  **`QF(s,a,"rough undotted spelling")`** finds the phrase among the verse's
  words and returns the Mushaf's OWN letters (it fails loudly below 0.8
  similarity, and `apply` prints any match under 0.97 for a human look) — the
  rough spelling is only a locator, nothing typed reaches the file;
  `L(s,a,how,howAr,a2)` builds a link (a2 = the end of a run); `apply(LINKS)`
  adds links (skipping a target already linked); `--dry` checks without writing.
* **tad_newlib.py** — `NEW(...)` builds an entry (the verse is `qc.V`), and
  `add_new(ENTRIES, RETURNS)` writes them, checks each `ar` against the Mushaf,
  adds the return links, and **moves the home count in index.html and i18n.js
  with the Arabic noun agreeing** (`ar_phrase`: 601 وآية, 602 وآيتان, 603–610
  … آيات, 611 and up … آية — "ستّمئة واثنتان آية" was wrong and was caught).
* **qscan.py `<set file>`** — flags any run of three Mushaf words typed in my
  own Arabic outside ﴿﴾ and «». It found something in every set; most were in
  the short plain summaries ("الآخرةُ خيرٌ لك من الأولى", "ما في الأرحام",
  "في البرّ والبحر"). Common phrases are flagged too — rephrase them anyway.
* **longsent.py `<set file>`** — Arabic sentences over arabicease's 30 words,
  including refAr (two source lines were over; split them with a full stop).
* **runcuts.py --ref <HEAD copy> <surahs…>** — checkcuts over whole surahs,
  marking OLD flags so only new ones show.
* **cover.py** — which entry covers each verse, and each entry's links;
  `nolinks.py`; `hq.py <book> <n> | find <words>` reads the cached hadith;
  `wv.py s:a` prints a verse's words with their positions.
* **example_set.py** — set 7 as written, the format to copy.
* **hexact.py `<book> <n> <bare start> <bare end>`** — the hadith's own
  diacritised wording between two undotted phrases, for a «» quotation.

Order for each set: write → `qscan` → `longsent` → `--dry` → run →
check-counts.sh → runcuts against `git show HEAD:js/tadabbur.js` →
arabicease (diff against the last run) → mixscan → check-quran.sh → the four
functests → bump-version.sh → leakaudit on two new verse pages → commit/push.

## Traps found the hard way

* **A new entry turns every existing one-way link INTO it into a two-way
  requirement.** Find them first (`cover.py`'s links, or the inbound list in
  set 1) and put the return links in the new entry.
* **Muslim's number:** the cached edition's `hadithnumber` is sequential, but
  its **`arabicnumber` field is the standard number** (430.01 → Muslim 430).
  Verified this way: 125, 190, 202, 408, 430, 746, 987, 2038, 2551, 2564,
  2653, 2797, 2999, 3022.
* **arabicease words** my Arabic kept using: تأمّل → انظر, لمّا → حين,
  إذ → لأنّ, فحسب → فقط, لئلّا → حتى لا, نحو → إلى, and never قطّ or يومئذ.
* **A word note needs `sourceAr`** — every_source_line_reads_in_arabic failed
  on "Lisan al-Arab, b-th-th" until it had one.
* **Never `git stash` in this repo.** core.autocrlf=true wrote js/tadabbur.js
  back with CRLF and every "\n" pattern in the scripts stopped matching.
  Compare with `git show HEAD:js/tadabbur.js > file` instead.
* **check_written only handles single verses** — the new entries are all
  single; a run needs its `ar` joined with " • " and a different check.
* Claims were measured over the whole Mushaf before writing them: "Allah has
  heard" opens only 3:181 and 58:1; "ahkam al-hakimin" only 11:45 and 95:8;
  al-Wadud only 11:90 and 85:14; "rabbi zidni" only 20:114; "yastabdil
  qawman ghayrakum" only 9:39 and 47:38; mutual pleasure only 5:119, 9:100,
  58:22, 98:8; darkness never singular.

## The Quran in Your Life — new sections (1 December 2026)

The owner: "add more sections and more verses and more explanations in the
page of how to live as what the Quran told you". Two areas no section
covered were added: **hajj** (13 cards — the duty, the House, the three
things left at home, 'Arafah without privilege, Safa and Marwah with Hajar,
the ten days for those at home; al-Bukhari 1773, 1521, 1523, 4520, 3364,
969; Muslim 1162) and **travel** (12 cards — the riding du'a, shortening
the prayer as Allah's charity, the traveller's fast, travelling to look and
learn, company on the road, coming home; Muslim 1342, 686; al-Bukhari 1081,
2996, 2998, 1804). Registered in js/life/_index.js; `build-life-pages.py
--set-counts` moved the home numbers to 884 verses in 34 areas.
The builder's own typed-Quran test (four words in the Mushaf's order) caught
33 Arabic retellings on the first run — the "what it says" field invites
retelling the verse; write it in different words from the start.

**More cards in existing sections.** Women and men went from 9 to 18 cards:
28:7, 19:23-26, 11:71-73, 27:44, 66:10, 60:10 (al-Bukhari 2711), 24:4
(al-Bukhari 2766), 2:222 (Muslim 302), 47:19 — home 898 verses. Every verse
was checked unused anywhere in js/life first (scratchpad `lifeused.py s:a`
reads every section's v ranges); `life_add.py` appends cards in the
hand-written layout. The builder also refuses Quran words inside «» (two
words were enough: «أهل البيت», «مع سليمان») — «» is for hadith only.

Then, the same day: Friends 10→15 (6:68, 6:70, 52:25-28, 7:43, 70:10-11);
Envy 11→17 (12:67, 68:51-52, 2:109, 3:120, 2:90, 2:212); Youth 12→18
(85:4-8, 12:22, 4:6, 24:59, 2:249, 40:67); Work 13→19 (23:51, 56:63-64,
62:11, 9:24, 35:29-30, 16:14); Weak 12→18 (4:127, 59:8, 36:47, 9:91,
16:70, 69:33-34) — home 939 verses in 34 areas. The scripts are in
tools/tadabbur/life_*2.py. Friends' Abu Dawud 4833 line now says "graded
Strong" (rule 3); other English "graded hasan" lines remain elsewhere on the
site and were left for a separate task.
**Trap:** chaining tests with `| tail -1` hides a failure — one functest
failed once mid-build and the commit went ahead; it passed on every rerun,
but read the test lines before committing.

Monday fill, 7 December 2026: Travel 12→18 (11:41, 36:41-42, 5:106 with
al-Bukhari 2738 and 2780, 10:22, 28:29, 2:239 with al-Bukhari 1000) — home
954 verses in 34 areas. Script: C:\Users\User\iitw-monday-sets\life_travel2.py.
Then Hajj 13→19 (22:36-37 with al-Bukhari 5565, 2:203 with Muslim 1141 —
edition 2677, 2:128, 22:26, 48:27 with al-Bukhari 1727, 2:189 with
al-Bukhari 1803) — home 961 verses in 34 areas. Script: life_hajj2.py there.
Then Good character 14→19 (33:21 with al-Bukhari 3559, 9:128, 11:85, 3:76
with Muslim 2553 — edition 6516, 3:17) — home 966 verses in 34 areas.
Script: life_character2.py there. qscan does not read Life ITEMS; only
build-life-pages.py --check catches typed Quran in them.
Monday fill, 21 December 2026: Your time 15→20 (23:112-114, 36:68,
50:39-40 with al-Bukhari 554 — Jarir, Fajr and 'Asr, 50:39 recited — 21:1,
2:148) — home 974 verses in 34 areas. Script: life_time2.py in
C:\Users\User\iitw-monday-sets. The builder caught 'يومًا أو بعضَ يوم'
(2:259) and 'على كلّ شيءٍ قدير' in retellings.
Monday fill, 28 December 2026: Neighbours 15→20 (11:69, 15:68-69, 12:59,
24:29, 24:62 — Quran only) — home 980 verses in 34 areas. Script:
life_neighbours2.py in C:\Users\User\iitw-monday-sets. Found and fixed:
`--set-counts` did not know the new home page's inline Arabic
('٩٧٤ آيةً في ٣٤ بابًا' in index.html) — paritycheck caught it; the claim
is now in count_claims.
Then Body and health 15→20 (25:47 with al-Bukhari 1975 — 'your body has a
right over you'; 9:108; 4:43 with al-Bukhari 335; 16:66 with al-Bukhari
4709 — the milk of the Night Journey, quoted from 'هداك للفطرة' so the «»
holds no Quran words; 2:60) — home 985 verses in 34 areas. Script:
life_health2.py. The builder caught 'ومن كان مريضا أو' (2:185) in a
retelling of 4:43.
Then When people differ 15→20 (2:213, 6:159, 42:13, 22:68-69, 3:7 with
al-Bukhari 4547 — told without «», because its wording repeats 3:7) —
home 999 verses in 35 areas. Script: life_differ2.py. The builder caught
eight retellings that kept the Mushaf's order (2:213, 6:159, 42:13, 3:7).
The banned-word grep flags 'قطّعوا' for قطّ — a different word, left.
Monday fill, 28 December 2026, night: When the forbidden is called by
another name 14→19 (9:37 with al-Bukhari 4662 — Abu Bakrah, the twelve
months; 7:28; 16:116; 10:59; 16:63) — home 1004 verses in 35 areas.
Script: life_names2.py in C:\Users\User\iitw-monday-sets. The builder
caught two retellings (16:116 'افترى على الله الكذب', 16:63).
Then Friends 15→20 (3:118, 17:73-74, 41:25, 50:27, 74:45 — Quran only;
the musk-seller hadith is already in Friends) — home 1010 verses in 35
areas. Script: life_friends3.py. The builder passed it first time.
Then Your tongue 16→21 (9:65-66, 24:17, 3:167 with al-Bukhari 33 — Abu
Hurairah, the three signs of a hypocrite, 16:105, 2:42) — home 1016
verses in 35 areas. Script: life_tongue2.py. The builder caught three
retellings that closed on the Mushaf's own words (24:17, 3:167, 16:105).
Then Your mind 16→21 (47:24, 7:179, 67:10, 2:269, 30:8 — Quran only;
al-Bukhari 73 is already in Envy) — home 1021 verses in 35 areas.
Script: life_mind2.py. The builder caught 7:179 and 'من يشاء من عباده'.
Then Parents 16→21 (6:151 with al-Bukhari 5970 — Ibn Mas'ud: prayer on
time, then kindness to parents; 71:28; 12:93; 12:99; 46:16) — home 1026
verses in 35 areas. Script: life_parents2.py. 9:114 and 26:86 (du'a for
a disbelieving father) were left out on purpose: they need a fiqh ruling.

## The Monday fill task (scheduled 4 December 2026)

The owner: every Monday, use whatever is left of the week's usage (the
weekly limit resets on Tuesday about 06:00 local time, UTC+8) on new
explanations for verses that have none — first — then connections where
needed, then more Life cards and sections; never stop half-way: deploy and
verify before the usage runs out.

* Local scheduled task **monday-quran-fill** (Claude desktop app; prompt in
  C:\Users\User\.claude\scheduled-tasks\monday-quran-fill\SKILL.md):
  Mondays 00:30, 06:30, 11:30, 17:30 and 22:30 local. Each run reads the
  plan usage (get_usage) before every batch and stops starting new work
  in time to deploy; a run that fires after the weekly reset does nothing.
* It works ONLY in its own worktree **C:\Users\User\iitw-monday** (detached
  at origin/main, pushes with `git push origin HEAD:main`), never in the
  main checkout, and serves it with the preview config
  `islam-site-monday` (port 8794). Do not use that folder for anything else.
* The helper scripts in tools/tadabbur read the repo location from the
  **IITW_ROOT** environment variable (default: the main checkout), so the
  task sets IITW_ROOT=C:\Users\User\iitw-monday.
* Its set files live outside the worktree, in C:\Users\User\iitw-monday-sets\,
  so a rejected push is redone by resetting the worktree to origin/main and
  re-running the set file — never by merging version stamps.
* Lock file C:\Users\User\.claude\iitw-monday.lock (stale after 4½ hours).
  Durable hadith cache: C:\Users\User\.claude\iitw-hadith-cache, copied into
  %TEMP%\iitw-hadith whenever that is missing.
* **7 December 2026 — the first two Monday runs added nothing.** Both ran in
  Auto mode, but the preview_start request for `islam-site-monday` was
  declined (nobody at the computer to approve it), and no batch may go live
  untested. Fix: **tools/selfserve.py** — with **IITW_SERVE_DIR=<folder>**,
  tools/functest.py and tools/leakaudit.py serve that folder themselves on a
  free localhost port for the length of the command. The task no longer
  starts any server. (localhost, not 127.0.0.1: main.js registers the
  service worker only on https or localhost.)
* **leakaudit.py read only ONE page** until 7 December: it took
  `sys.argv[2].split(",")`, so `leakaudit.py <base> a.html b.html` audited
  a.html alone — every "leakaudit on two or three pages" before then checked
  only the first. It now reads every argument; all 49 pages added 1–4
  December were re-audited that day: only the language button, as expected.

## 404.html — damaged links (7 December 2026)

The owner shared the home link on WhatsApp and the other person got a 404.
The site was up; the link had been damaged on the way. GitHub Pages answers
with its bare 404 for ANY change to a path: an invisible direction mark
(U+200E/U+200F — iPhones add them beside Arabic text), a trailing space or
full stop, a capital letter, or a slash after ".html" — all were measured 404.
**404.html** (served by Pages for every missing address) now strips those,
asks the server (HEAD) whether the cleaned page exists, and opens it; only a
truly missing page shows a bilingual message with Home and Quran buttons.
Its links are absolute ("/…") because it is served at whatever address was
asked for. Checked live in Edge: nine damaged links all landed on the right
page. The cleanest link to share is https://islamistheway.github.io/ .

## The menu button on a phone (7 December 2026)

The owner: on the phone the menu "doesn't catch the eye — you have to search
to see it". It was three thin dark-green lines with no background (nearly
invisible on the dark theme) and no word saying it was a menu. It is now a
filled green pill with "Menu" / "القائمة" beside the lines; while the menu is
open the lines become an X and the word "Close" / "إغلاق" (main.js sets
aria-expanded on .nav-toggle; css "The menu button on a phone"). The word is
CSS content keyed on html.lang-ar, so every page — the generated verse and
Life pages too — gets it with no markup change. Below 350px the word drops
and the pill stays. Measured: no sideways scroll at 320, 360 and 375 in both
languages; tools/phonecheck.py --check 0 problems (after also giving
.vp-linkpage, "Read its explanation →", 6px padding — it was 27px tall);
header_* functests pass.

## Being found and shared (12 December 2026)

The owner wants the site "official" (.com), found on Google, and an app.
Done without any account:
* **Share picture** img/share-card.jpg (1200×630, logo + "IslamBasics /
  أساسيات الإسلام" + one line in each language; rendered from an HTML card
  in headless Edge — remake it if the site's name changes). og:image (+
  width/height/alt), twitter:image and twitter:card summary_large_image are
  in the 14 public root pages and in verify.html's head, which every verse
  and Life page copies (bvp.shell()). Before this, no page had a picture, so
  a WhatsApp link showed bare text. angels.html has no title/description of
  its own and was left out; staff/login/meeting/offline/404 are private.
* **JSON-LD:** WebSite + Organization (name, alternateName, logo,
  SearchAction → search.html?q=) in index.html; a BreadcrumbList on every
  verse page (Quran Library › Surah › Verse) and Life section page
  (`crumbs_ld()` in build-verse-pages.py; `page(..., ld=)`). 846 blocks
  parsed clean. Google stopped showing the sitelinks search box in late
  2024 — the WebSite block is for the site NAME and logo in results.
* **Manifest:** explicit "id" ("./index.html", the id browsers already
  derived, so installed copies stay the same app) and four screenshots in
  img/screenshots/ (three phone 1080×1920, one wide) for the richer install
  sheet and a future store listing.
* **IndexNow** (Bing, DuckDuckGo, Yahoo, Yandex — not Google): the key file
  `f80e96a5666dc877287fdf91c216a33f.txt` at the root; **python
  tools/indexnow.py** submits every page in the live sitemap (or the URLs
  given). First run, 12 December: 403 "SiteVerificationNotCompleted", then
  200 OK for all 860 pages a few minutes later. Run it after big batches
  (after the deploy) and after a domain change.
* **Still needs the owner:** Google Search Console (his Google account) and
  buying the .com. **When the domain changes:** SITE in
  build-verse-pages.py, every absolute https://islamistheway.github.io/ URL
  (canonical, og:url, og:image, JSON-LD, sitemap.xml, robots.txt, 404.html
  is relative already), a CNAME file, the IndexNow host, and the Search
  Console property. Build the Android (Play) app only AFTER the domain is
  final — a Trusted Web Activity is tied to its domain by
  /.well-known/assetlinks.json.

## livebythequran.com (13 December 2026)

The owner bought **livebythequran.com** at Cloudflare Registrar (paid to
13 December 2027, auto-renew). islambasics.com was not an option: it has
been a live Islamic library since 2000. islamtheway.com was dropped because
it reads too close to islamway.com (طريق الإسلام).
* **Cloudflare DNS** (all "DNS only", grey cloud — GitHub must issue the
  certificate itself): A @ 185.199.108–111.153, AAAA @
  2606:50c0:8000–8003::153, CNAME www → islamistheway.github.io.
* **Repo:** CNAME file; every canonical, og:url, og:image, JSON-LD, sitemap
  entry and robots.txt line moved; SITE in build-verse-pages.py; the share
  picture's watermark (js/share.js SITE); IndexNow HOST; visit counting in
  main.js accepts the new host (and the old one during the changeover).
* **Result:** islamistheway.github.io answers 301 → livebythequran.com; the
  Let's Encrypt certificate arrived about 5 minutes after the push (before
  that, https served GitHub's *.github.io certificate — a hostname
  mismatch, so the first minutes show a browser warning). IndexNow: 403
  "SiteVerificationNotCompleted" twice, then 200 OK for all 860 pages.
* **Done the same day, with the owner's yes, in his Edge:**
  - GitHub → Settings → Pages → **Enforce HTTPS** ticked: http, www and the
    old github.io address all end on https://livebythequran.com.
  - **Google Search Console:** Domain property sc-domain:livebythequran.com,
    verified by a TXT record (google-site-verification=…) added in
    Cloudflare — chosen over Google's offer to connect to the Cloudflare
    account, which would have given Google standing DNS access. **Do not
    delete that TXT record** or the verification is lost. Sitemap
    https://livebythequran.com/sitemap.xml submitted (860 pages found);
    indexing requested for the home page.
  - **Renamed** IslamBasics / أساسيات الإسلام → **Live by the Quran /
    عِش بالقرآن** in every page, title, og:site_name, JSON-LD, the manifest
    (name "Live by the Quran — عِش بالقرآن"; short_name and the iOS
    home-screen title "عِش بالقرآن", because a 17-letter English label is
    cut on the home screen), i18n.js, the share picture and the canvas band
    of js/share.js. The longer English name ran the desktop bar 19px off the
    side at 1101px: `.brand-name` is 20px between 1101 and 1240px. Measured
    clean at 16 widths × 2 languages (scratchpad headerfit.py). Also fixed:
    the home "Live by the Quran" tiles overflowed 9px at 320px since before
    (plain `1fr` columns do not shrink below a word → minmax(0, 1fr)).
* **Email:** nothing to fix. contact@islamistheway.com left the live pages in
  `f396f26` (every contact route uses the owner's Gmail). Note that
  islamistheway.com, NXDOMAIN when that section was written, has since been
  registered by someone with Squarespace nameservers and no MX record, so it
  still cannot receive mail; nothing on the site points there. A
  contact@livebythequran.com through Cloudflare Email Routing remains possible
  if the owner ever wants one (it is a settings change: ask first).

## The bar's five doors (13 December 2026)

* The owner chose the bar: **Quran · Quran in Life · Golden Age · Judgement
  Day · Hadith** (js/nav.js PRIMARY; the bar now follows PRIMARY's order, not
  the order of the links in the HTML). He first named Search for the fifth
  place; Hadith took it because the search button already opens search on
  every page.
* The site's own counts agreed (20 Nov - 13 Dec, 153 visits): Quran in Life
  12 + 57 on its sections, Golden Age 12, both from behind More (the guide
  was in no group and fell to the bottom of the panel); Sunnah 0 and Stories
  4 while on the bar.
* More: Read and learn (Prophets, Stories, Sunnah, Companions, Courses);
  Check and find (Guidance, Verify, Search, Home).
* main.js lights Quran on a verse page and Quran in Life on a life/ section.
* css "The bar on a computer: ONE row": on a computer the bar's words are
  pinned in px, so A+ can no longer push the row off the side (with the old
  bar it did, up to 1280px wide); English is set tighter between 1101 and
  1279px. Measured fitting at every width 1101-1920, both languages, all
  four text sizes.

# PART 51 — Everything in reading order, told once; and a full visitor record in Supabase

The owner's request (15 December 2026), in short: the information on every
page in the right place and the right order — "from 0 to 100, not 1, then 5,
then 2" — nothing told twice, the explanation where a reader looks FIRST
(not at the bottom, "where the phone number is"), and pages that make a
reader want to keep reading instead of skipping. And, separately: connect
Supabase so that everything visitors do is captured and can be analysed.

## Supabase: what visitors do (15 December 2026, commit 8dfbb1e0)

* Project: the owner's one Supabase project, "darak". Everything of ours is
  named `lbq_` ("live by the quran"); nothing of Darak's is touched.
* `supabase/analytics.sql` made it and explains every column. js/main.js
  (the long comment above `const IITW_CLOUD`) sends the rows: view, jump,
  section, open, click, choose, link, out, search, count, time, error.
* **Reading it:** Supabase → Table Editor → schema **lbq_reports** → days,
  pages, what_is_opened, searches, sources, devices, places, latest, errors,
  size. The website's key cannot reach that schema at all.
* Only the **publishable** key is in the site. The database lets it ADD rows
  to lbq_events and nothing else (tested: insert 201; read, change, delete
  and the reports all refused). Never put the service_role key anywhere.
* **Not counted:** robots, test browsers, copies of the site opened anywhere
  but livebythequran.com, and any device where a staff member is signed in
  (iitwMayCount) — so the owner's own visits while signed in do not appear.
* **To check it works:** open any page with `?lbq-test=1`. That tab's rows
  are marked test = true, and every report leaves them out.
* **Size:** the free plan holds 500 MB for the whole project;
  `lbq_reports.size` shows how much this record uses.

## The Quran page: what Tadabbur is, first (commit 8dfbb1e0)

What the Tadabbur button does was explained at the BOTTOM of quran.html, and
a reader looking for a surah never gets there. It now opens the page
(section `.tad-top`, js/quran.js `renderTadabburIntro`), above the surahs.

## The Judgement page: one sequence, told once

**Before:** the same hadiths were told two and three times. Fifteen stage
cards; then a fifteen-step "journey" retelling them; then a Q&A retelling
both (the bankrupt man 74% the same words, the first to knock 65%); then
"the end itself" telling the Trumpet a third time. The signs of the end came
AFTER a section that had already started at the Trumpet, and "Will we rise
again?" sat between the angels and the closing.

**Now three parts, in the order they happen** (judgement.html, page-toc):

1. **You** (#part-you) — stage 1, death; stage 2, the grave; then the grave
   in full (#grave).
2. **The world** (#part-world) — the map of the end (#endmap); the signs
   (#signs): the smaller signs first, then the ten in his own words, then
   "which comes first and which comes last", then the eight numbered cards;
   the mountain of gold (#treasure); the three places (#places).
3. **The Day** (#part-day, in #the-day) — stages 3 to 13, the Trumpet to the
   gates. Then the angels; a one-line pointer to golden.html#rise (#rise);
   and the closing, which now OPENS with the unnumbered card "Even your
   mother will want her right" (j-alone) — the verse 80:34-37 is given there
   once, and the closing's paraphrase of it was removed.

* Every journey step, every Q&A answer and every scene of the end now sits
  INSIDE the stage it belongs to, in a "📖 Read it in full" fold
  (judgement.html script 3, `STAGE_MORE`). What only retold a stage was
  DELETED, not hidden; the header notes of js/journey.js and js/signs.js
  ("WHERE IT SHOWS") list what went where. The stage j-angels went (it was a
  summary of the angels section); its one new point, "a driver and a
  witness" (50:21), moved into j-questions.
* `tools/functest.py` judgement_stages_and_journey fails if anything is
  shown twice, if a step, answer or scene is not inside a fold, if the
  stages are not numbered 1-13 in order, or if the sections leave this order.
* **Old links still land:** #journey and #detail are aliases (`span.j-alias`)
  at Part 1 and Part 3; #rise is the pointer. js/main.js now OPENS a closed
  fold when a #link points inside it (`reveal()` in the long-page lander).
* The home page, i18n.js and build-recent.py no longer say "15 stages … 64
  referenced points … 54 passages". Those numbers were typed by hand and
  could not be reproduced (check-counts.sh line 11 records the last time
  one drifted); the texts now describe the three parts instead.
* On a phone the "On this page" bar no longer sticks to the top: with nine
  chips it covered a third of an iPhone screen, over the text being read.
* **Trap:** in a test, read text with `textContent`, not `innerText`. This
  page lets the browser skip laying out off-screen sections, and innerText
  of a section not yet laid out is EMPTY — a "does not contain" check then
  passes without reading anything.

## Golden Age: every name one tap from the top (15 December 2026, later)

* The owner: the page is very long; the scientists' names were not clickable
  and their details sat far below, where nobody scrolls (on a phone "Who
  Built It" starts about 20,000px down). He asked for short clickable
  sections at the beginning, "making sure these click buttons aren't taking
  too much space".
* golden.html `#goldJump`, under the "On this page" bar: one line ("Go
  straight to a name"). Opened, the 41 names by subject, in the list's own
  order, using the names people say (`SHORT_NAMES`: al-Khwarizmi, not
  Muhammad ibn Musa al-Khwarizmi; the card keeps the full name). Each is a
  link to its card. If a subject tab or a search has filtered that card out,
  tapping the name brings the full list back first. The card you land on gets
  a gold ring (`.gold-card:target`).
* On a phone, every page's "On this page" bar is ONE line you swipe along
  (golden.html: 61px instead of 317px). tools/phonecheck.py now exempts the
  contents of a deliberate horizontal scroller, not only the scroller.

## English and Arabic must say the same thing (15 December 2026, evening)

* The owner: "make sure that the Arabic is simple and easy to understand, and
  the English is not different than the Arabic. So sometimes the English is
  something and the Arabic doesn't mention it. Make sure that that doesn't
  happen."
* **tools/paritycheck.py** reads every English/Arabic pair: the fields of
  js/*.js (k / kAr, en / ar), js/i18n.js, and en-only/ar-only pairs written
  straight into the *.html pages. It flags: a number, year or verse reference
  in one language and not the other; Arabic quoted in the English and never
  translated; a text much shorter or longer than its partner; different
  paragraph counts. `python tools/paritycheck.py` (pages and data),
  `--tadabbur` (the Quran page, run on its own), `--check` (exit 1 on any
  flag). Both runs are at **0 flags**: keep them there.
* It knows the ways one number is legitimately written differently, each with
  a test: CE beside AH years; numbers, ordinals and decades in Arabic words
  (السابع عشر = 17th, تسعينيّات القرن التاسع عشر = 1890s, أربعة عشر قرنًا =
  1400 years, ١١٧ ألف = 117,000, ربع العشر = 2.5%); "1872-76"; a verse
  reference "39:6" against "آية الزمر (٦)" (surah named). A fully vowelled
  Arabic text (a hadith) is not measured for length against its translation.
  STRUCTURAL lists the pairs that differ by design, with the reason; "shape"
  excuses length only, the numbers are still checked.
* What it found and was fixed: six end-times hadiths English readers saw in
  Arabic only (now translated); the dhikr-after-prayer hadith summarised in
  English (now whole); Golden Age dates in Hijri only in Arabic (CE added);
  verse numbers the Arabic left out; the hadith page intro.
* The Quran page: 204 explanations cited other verses in English, "(63:10)",
  and not in Arabic. The Arabic now cites them in the style it already used
  for hadith: **(المنافقون ١٠)** — surah name and verse, Arabic digits; just
  "(٢٠)" when the surah is named right before it. Placed at the end of the
  matching sentence, or right after the phrase it belongs to. Five places
  where the Arabic had dropped the content itself were completed (Ibrahim's
  prayer 14:35, Makkah and at-Ta'if in 43:31, 50,000 years in 70:4, 28:56,
  the heavens folded in 39:67).
* Surah names misspelled site-wide (js/data.js SURAHS, which feeds
  surah-names.js, the verse pages and the life pages): ابراهيم → **إبراهيم**,
  الانسان → **الإنسان**, الإنفطار → **الانفطار**, الإنشقاق → **الانشقاق**
  (the last two are hamzat wasl). Search is unaffected: it folds hamza.
* **Rule for new content (the Monday fill too):** every "(s:v)" in an English
  plain gets its "(سورة v)" in the Arabic plain; run paritycheck before
  committing.

## Reading flow: each thing told once, how-to first, "Next:" lines (17 December 2026)

The rest of the owner's 15 December request ("the same information in
different places... I wouldn't prefer that"; explanations at the top, not
the end; "more interesting for him to continue reading").

* **Guidance no longer prints the grave or the end of time.** #grave
  (renderGrouped of js/grave.js) and #endprep (END_MAP life/hold/closing) were
  full second renderings of what judgement.html shows. They are one pointer
  section now: #endprep, with a `.j-alias` #grave inside so old links land,
  holding three `.j-pointer` cards -> judgement.html#grave, #endmap and
  #treasure (the gold stays reachable from Guidance, as he asked). The jump
  menu has one entry. This reverses the older "one file, two pages" choice for
  the grave (see the note in js/grave.js): the 15 December rule is newer.
* **The Guidance search still answers those questions.** GRAVE has
  `searchPage: "judgement.html"`; `iitwHref()` in guidance.html turns a
  same-page "#card" link whose card is not on the page into
  "<searchPage>#card", so every gr- topic's button goes to
  judgement.html#gr-*. The end-times answer links judgement.html#em-life
  (judgement.html now gives em-life, em-hold and em-closing ids).
  js/sitesearch.js: the grave and end-of-time entries point at judgement.html.
* **Quran in Your Life:** "How to use these pages" opens the hub, right after
  the first paragraph (tools/build-life-pages.py hub_body). The lead's second
  paragraph was cut: the five steps say the same thing. Arabic steps are
  numbered in Arabic digits.
* **"Next:" at the end of each section** (js/main.js). A page opts in with
  `data-next-links` on its own "On this page" menu: Guidance (.gd-jump) and the
  Golden Age (.page-toc) do. The line is "Next: <the menu's label> ↓" /
  "التالي: ..." and goes section to section; menu links to something smaller
  than a <section> (a card) are skipped. judgement.html keeps its own
  judge-next and does not opt in. To add a page, add the attribute.
* CSS: `.judge-next` has a gap (the ↓ touched the word); `.pl-card` has
  scroll-margin-top, so a #card link no longer lands under the sticky header.

## Visitors' messages in Supabase (17 December 2026)

The owner sent a screenshot of the staff page's messages tab: "No messages
saved on this device", under a note that said the site has no server. He
asked how that could be called connected. He was right: only the visit
record (lbq_events) went to Supabase. The message form still opened the
visitor's mail app and kept a copy on the visitor's own phone, so a message
reached him only if the visitor pressed Send a second time, and the staff
list showed only what had been sent from the device it was opened on.

* **supabase/messages.sql** (run 17 December in the "darak" project; Darak
  has its own `messages`, `staff` and `staff_sessions` tables, which are not
  ours): table `public.lbq_messages` (the website's key cannot touch it
  directly at all), schema `lbq_private` (the staff check, reading keys,
  wrong tries) and five functions, the only doors: `lbq_message`,
  `lbq_staff_open`, `lbq_staff_messages`, `lbq_staff_message_delete`,
  `lbq_staff_close`. Each takes plain text, like `lbq_add`, so a browser
  sends it without a CORS check. Dashboard: lbq_reports → messages.
* **The form** (js/main.js `iitwSendFeedback`): saves to Supabase, and only
  the function's answer `{ok, id}` lets it say "Received". If Supabase
  cannot be reached it opens the mail app with the message, the old way, so
  nothing is lost. New optional field: an email or phone for a reply
  (`iitwFbReply`); the mail app used to carry the visitor's address. Nothing
  is kept on the visitor's device any more.
* **Reading them**: login.html asks `lbq_staff_open` for a reading key
  after its own password check (main admin only) and keeps it in
  localStorage `lbq-staff-key`; sign-out closes it. The key works until 12
  hours after it was last used. Without a key the staff tab asks for the
  password itself, and the DATABASE checks it (same salt and hash as
  login.html, copied into `lbq_private.staff`). 10 wrong passwords in 15
  minutes, from anyone, rest the check for 15 minutes.
* **IF THE ADMIN PASSWORD IS CHANGED in login.html**, change the pair in
  `lbq_private.staff` too (the SQL is in the header of messages.sql), or the
  messages tab refuses the new password.
* **The staff tab** (staff.html, "Visitors' messages") puts every word a
  visitor wrote on the page through `iitwEsc`, never as HTML: anyone can
  write a message, and that page holds the GitHub token. A page address is
  a link only if it is one of this site's own pages (`//elsewhere` is
  another site). Unseen messages are marked "new" and counted on the tab
  (localStorage `lbq-msg-seen`). A teacher's account is told that only the
  main admin reads messages.
* **Tests**: functest now blocks supabase.co for every scenario; the two
  that need it (`feedback_reaches_the_inbox`,
  `staff_messages_read_from_supabase`) put a stand-in in front. On the live
  site, send test messages only from a tab opened with `?lbq-test=1` (the
  row is marked test, and the staff tab labels it). For a live check of the
  staff side, a key with `only_test = true` reads and deletes test rows
  only; delete it afterwards.
* **The visit counter** (the staff Statistics tab) no longer counts a tab
  opened with `?lbq-test=1` either (`iitwMayCount`); the Supabase record
  keeps those rows, marked test. The owner asked whether the checks made
  while building the site are counted. The one check made in a normal
  browser, Surah Al-Kahf opened in his Edge on 15 December, was not: the
  counter has no surah-18 key at all.
* **A test browser that looks like a person sends real rows.** On 17
  December countcheck.py (no webdriver flag, the real address) put one
  fake visit into lbq_events although supabase.co was blocked with
  `route()`: the rows a page sends as it closes go by sendBeacon, and six
  slipped past. That visit (06oigg73…, this computer's timezone
  Asia/Kuala_Lumpur) is now marked test. countcheck now replaces the page's
  own sendBeacon and fetch for Supabase (`NO_DB`); rerun, it sent nothing.
  Any new tool that hides webdriver on the real address must do the same.

## Lists in reading order: Hadith Highlights, Sunnah (19 December 2026)

The owner, again: "continue reading from like 1 to 100. Like in that
hierarchical way". Two long lists still stood in the order their entries
were added.

* **Hadith page, Highlights** (commit f1902d1f4). The 55 chosen hadiths run
  in ten chapters, from the heart outwards: the heart first; knowledge and
  the Quran; mastering yourself; your tongue; your family; the people around
  you; mercy and service; money and trade; lines not to cross; the account,
  and the way back. `HADITH_CHAPTERS` in js/data.js lists each chapter's
  hadiths BY EXACT TITLE; a hadith in no chapter is not lost, it shows under
  "More" at the end (functest fails if "More" appears, so place new ones).
  renderCurated() in hadith.html draws an "On this page" bar
  (`data-next-links`) and the chapters.
* **`iitwAddNextLines(nav)`** (js/main.js) is the old Next-line IIFE as a
  named function, so a page that draws its sections after loading can call
  it again; it removes the old line first. hadith.html calls it after each
  redraw (on the first load main.js is not read yet and does it itself).
* **Sunnah page.** js/sunnah.js is IN READING ORDER: SUNNAH_CATEGORIES runs
  character; purity, prayer, mosque, remembrance, Quran, food, dress,
  manners, animals, home, sleep (a day); Friday; fasting; travel, illness,
  hardship, death. Each category has `leadEn`/`leadAr`, and its entries stand
  in the order a reader meets them. The All view (unsearched) is drawn
  chapter by chapter with a heading, the lead and a Next line; with one chip
  chosen, the foot of the list has "Next: <following category>" (goCat).
  A new practice goes INTO ITS CATEGORY'S BLOCK at its place, not at the end
  of the file. The note at the top of js/sunnah.js says the same.
* **One hadith, one card: 196 became 185.** Eleven cards taught a hadith
  another card already taught: Aishah's right-side hadith three times
  (al-Bukhari 168, 5854, 5926), the Friday bath three times, the cat (2365
  and 3318), the hour on Friday, the two rak'ahs on entering the mosque,
  keeping the Quran (Abu Musa and Ibn Umar), yawning, the lamp at night, the
  cheerful face. The 15 December pass caught only cards citing the SAME
  number; these cite one hadith at different places in al-Bukhari, so look
  for the subject too. Each kept card carries both citations and both sets
  of search words. The second funeral card had the first one's title; it is
  "Ibn Umar's regret for the funerals he missed". The traveller's-dua card no
  longer repeats the leader rule (it has its own card). The count changed in
  index.html (card and stat), js/i18n.js (both strings), build-recent.py and
  functest; check-counts.sh agrees.
* **Two numberings of al-Bukhari disagree in the Book of Tahajjud.** The
  dataset hadithcheck.py uses (fawazahmed0, by `hadithnumber`) has Istikharah
  at 1166 (read there on 19 December) and the two rak'ahs on entering at
  1167, and its 1162 is a hadith of Aishah; the numbering most sites use is
  believed (from memory, NOT verified) to have Istikharah at 1162. The site
  cites Istikharah as 1166 on one card and as 1162 on two others. Not
  changed: settle it from a printed Fath al-Bari or dorar.net first. The merged
  mosque card cites al-Bukhari 444 and Muslim 714 only.
* sunnah.com refuses automated reads (403). Single hadiths can be read from
  the dataset's per-hadith pages:
  cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari/<n>.json
  (Muslim's per-hadith number there is NOT Abd al-Baqi's).

## Pictures and improvements reviewed with Gemini (19 December 2026)

The owner asked for the site's pictures and the site itself to be reviewed
with Gemini, and for every point to be kept so that he never repeats them.
The whole list is in **`HANDOFF/IMPROVEMENTS-BACKLOG.md`**: work from it and
log progress there. In short:
* The app icons (icon-192, icon-512, icon-maskable-512) still read
  "IslamIsTheWay — Journey & Unite".
* The home page shows one Blue Mosque photograph twice (mosque-blue-1 in the
  gallery and mosque-night in a band).
* Three files are each the background of 4–5 pages.
* The gallery's pictures are 504×349 px.
* Six files are unused.

Gemini proposed a different background for each page and made samples for
Hadith, Prophets, Quran and a new icon, in his Gemini chat "Website Audit &
Redesign". Nothing was downloaded or changed on the site.
`tools/picture-audit.py` repeats the audit.

# PART 52 — The scientific miracles: 50 cards, each on a page of its own (30 December 2026)

The owner, 29 December: more miracles, checked, in simple words; and above everything, pages
that people can find. The cards opened only from the 🔬 button inside the Quran reader, so
Google had no address for them and nobody could send one.

**The words** are all in js/miracles.js. Its head carries the six rules; read them first.
Every card has: the verse (cut from js/quran-text, never typed), what it says, how the first
Muslims understood it, what we know today, since when, what to be careful about before sharing
it, a one-line summary, a grade, and the phrases people type. Grades:
* `strong` — ONE card: the Romans (30:2-4). The words are clear, the fact is settled, and
  nobody could have known it.
* `partial` ("A fit, not a proof") — 37. The verse fits what we know, and it also has an old
  meaning that needs no science. 6:125, 16:15, 24:40, 51:47 and 96:16 were "strong" until this
  day; by the file's own rule they are not, because the first scholars read them without any
  science.
* `not-established` — 12, all in the group `claims`, and only there (the build checks it).
  A card may carry its own `why`: the moon-splitting card says that the EVENT is in the Quran
  and both Sahihs, and that only the NASA photo proves nothing. Never let that label stand
  alone on that card.

**The pages** are written by tools/build-miracle-pages.py (run by bump-version.sh after
build-life-pages.py, before arpages.py; `--check` in the static checks). It writes
miracles.html, miracles/<slug>.html, js/miracles-index.js (what the searches read), the rows
of sitemap.xml and the list MIRACLE_PAGES in sw.js. It stops when a quotation is not the
Mushaf's letter for letter, when the English is not the site's translation word for word, when
Quran is typed inside a sentence, or when a language leaks into the other.

**The ways in**: the menu ("Scientific Miracles", in "Read and learn"), the footer, the first
door of the home page, Recently Added, the verse's own page and the reader's box under the
verse (`miracle_html` in tools/build-verse-pages.py, `mirHtml` in js/explain.js: same words),
the site search (kind "miracle") and Guidance (`iitwMiracleHits`).

**How the searches match them**: whole phrases only. On Guidance the words of a phrase must
stand in order, with one word at most between two of them ("a boy and a girl" in a question on
inheritance is not the card about who decides it); the words that only ask (Quran, science,
miracle, verse ...: IITW_MIR_ASK) are taken out of the question first; and when the phrase IS
the whole question, no other authored answer may be reached by half of it. One-word phrases
("honey") count only as the whole question. functest: `miracle_pages_found_and_honest`.

**Sources of the facts** (opened on 30 December 2026):
midge on a mosquito ncbi PMC3833289; altitude himalayanclub.org hj/71/11 and litfl.com/paul-bert;
honey dressing FDA K072956, honey and cough Cochrane CD007094, no honey before 12 months UF/IFAS
AA142; limb bones OpenStax Anatomy 8.5; dead water and Nansen en.wikipedia Dead_water; iron
arXiv 1703.04540; Chinese clay seals AAFS 2021 LW1; lying and the brain PMC2693617; Innocenti
NBK153475; spider silk eng.cam.ac.uk/node/151 and news.ubc.ca 2016/09/02; photosynthesis Nobel
Chemistry 1988; Ibn Hazm kalemtayeb.com/safahat/item/17097; sex chromosomes PMC8941642; Cat's Eye
science.nasa.gov; Rashad Khalifa en.wikipedia; Hertwig and Hunter embryo.asu.edu; black holes
imagine.gsfc.nasa.gov and islamqa.info 214498; Cousteau's society, letter of 1991, reproduced
only on wikiislam.net; Ross en.wikipedia; Himalaya crust PMC7886915; Appleton's Nobel lecture;
al-Baydawi on 10:5 altafsir.com.

Also in this release: in Arabic the arrows of "previous" and "next" pointed the wrong way on
the verse, surah and life pages (« ← » stood on the right side of its word). hadith.html had
it right; the generators now agree with it.

## The ruling on bank interest (the same day)

js/scholars.js said "On the ruling itself the scholars are agreed". They are agreed on riba, not
on whether a bank deposit is a loan, and the official fatwa of the country most readers live in
says the opposite of the card. It now states both, each with its source, and says which one is
the view of most scholars and the safer one:
* International Islamic Fiqh Academy, Resolution 10 (10/2), December 1985: iifa-aifi.org/en/32234.html
* al-Azhar's Islamic Research Academy: conference of May 1965 (shamela.ws/book/968/1267), and its
  council of 28 November 2002 (quoted on islamonline.net, the page on the debate about bank interest)
* Dar al-Ifta, fatwa 5111, 25 August 2020: dar-alifta.org/ar/fatwa/details/15661
Do not turn it back into one side only. The money cards of the life guide link to it.
* guidance.html#ruling-<id> opens that ruling (its subject is drawn first).
* js/terms.js: المحرّم is not a mahram, سنة beside a number is a year (IITW_NOT_TERMS).
* js/share.js: the picture carries the site's Arabic name in Arabic.
functest: `a_ruling_has_an_address_and_names_both_sides`.

# PART 53 — Pages for search engines, every verse in simple words, and ten more languages (30-31 December 2026)

Read this part first if you continue the site: it is the present state. In three days the owner
asked for four things, in his order: (1) everything new must be found by searches in many wordings;
(2) the verses explained so that he understands them; (3) the ten languages; (4) finish, and do not
stop at groups. His words are quoted where they decide something.

## 1. Topic pages: one address for one question (commit d5ba697a92)

Google shows pages, not cards inside a long page. `tools/build-topic-pages.py` writes 335 pages in
each language from the site's own data: answers (15 rulings, 8 hard questions), prophets 29,
companions 65, stories 57, hadith 55, judgement 30, angels 11, sunnah 18, adhkar 6, golden 41.
All of them are listed on topics.html. Titles are written the way people ask.
* **One language for one address, everywhere now**: English at /…, Arabic at /ar/…, joined by
  hreflang and canonical. life/ and miracles/ were changed to this as well. The Arabic is written at
  build time (`arpages.py` and the dictionary of js/i18n.js), not only in the browser.
* Arabic references («البقرة ٢٥٥», «النساء ٧٧–٧٨») open their verse like the English ones (js/main.js);
  tools/refcheck.py reads them the same way and checks every one.
* sitemap.xml and sitemap-ar.xml: 6,804 addresses each, with true dates (tools/explain/site-lastmod.txt).
* Two rulings were corrected after reading the fatwas themselves: prayer while travelling (Ibn Baz four
  days, Ibn Uthaymeen no fixed number) and years of missed prayers (most scholars and Dar al-Ifta:
  make them up; Ibn Taymiyyah, Ibn Baz, Ibn Uthaymeen: repentance and voluntary prayer).

**Where the site stands in searches (31 December, honest).** The domain is three weeks old. Google holds
about 830 pages (704 the day before). Thirteen different wordings, English and Arabic, on Google and Bing:
not on the first page in any. livebyquran.com, another site with almost the same name, comes first even for
"livebythequran". Search Console, 28 days: 3 clicks, 359 impressions, average place 16; guidance.html alone
has 146 impressions at place 10.8, from rare, long questions in Arabic. So pages that answer one everyday
question are what this site can win with. What helps most is links from outside: his YouTube descriptions,
WhatsApp, Facebook. Bing holds 8 pages; Bing Webmaster Tools needs him to sign in once and import
the site from Search Console. **Never promise the first page.**

After a release: `python tools/indexnow.py <addresses>` (Bing, Yandex and others). Search Console
(his Edge, property livebythequran.com) has the three sitemaps; send one again when many pages are new.

## 2. «ماذا تقول الآية»: every verse in simple words (all 6,236, commits b539d5e2fd to d246612930)

The owner read the box under an-Nisa 77-78 and did not understand it: "أنا عايز شرح يكون بسيط أفهمه هو
بيتكلم على إيه وأعرف أتدبره… ويستخدم كلمات بسيطة… وأمثلة عشان أفهم." What was wrong: the box told what the
whole passage wants, not what this verse says; "they" were never named; the words were hard; no example of what
is wrong and what is right.

* One file for each surah: `tools/explain/simple/<surah>.txt`. The format and the rules of writing are in the
  README beside them. `tools/build-explain.py` refuses a missing verse, six words in a row as in the
  Mushaf, Latin letters or Western digits in the Arabic, a hadith without its source.
* 692 stories and facts, each with its number, read in the book itself; 969 examples (situation ✗ wrong ✓ right).
* One spelling in the English: Makkah, Madinah, Paradise, Hell, "the Fire", zakah, Aad, "the trumpet is blown".
* It stands first in the ONE box under the verse in the reader, on the verse page and on the surah page.
* A Companion's name is followed by «رضي الله عنه / عنها / عنهما» at its first mention in each line of the Arabic.
* Weak hadiths that were looked up and left out are listed in the same README and must not come back:
  among them Tha'labah (9:75), Barsisa (59:16), "it has a sweetness" (74:11), "five before five".

## 3. The ten languages (commit 5e222d335e)

"Put the 10 most spoken languages by Muslims … make sure that the translations are done correctly and
the explanations are done correctly. All that is crucial."

Urdu, Indonesian, Bengali, Hindi, Persian, Turkish, Hausa, French, Pashto, Swahili. Read
**`tools/lang/README.md`** before touching anything. In short:
* /<lang>/ and /<lang>/surah/1..114, written by `tools/build-lang-pages.py` from tools/lang/.
* The meaning of the Quran: a published translation from QuranEnc, unchanged, with its translator, source and
  version. We never translate the Quran ourselves.
* Our simple explanation: translated for 39 surahs so far: al-Fatihah, al-Kahf, Ya-Sin, ar-Rahman, al-Waqi'ah,
  al-Mulk, 78-82 and 87-114. A surah is
  translated whole or not at all. The other surahs say that it is not ready and are `noindex`.
* Hausa, Swahili and Pashto have not been read by a native speaker. Never claim that they have.
* The order of the ten is our own estimate from Pew's figures for each country, not a published ranking.
* These pages are light: css/lang.css, js/lang.js, js/count.js (cut out of js/main.js), js/listen.js and
  js/reading.js with the page's own words (`window.IITW_LP`).
* A phone that speaks one of the ten sees one line under the header that offers its page (js/nav.js);
  closing it closes it for good. The footer of every page lists the ten.
* tools/textscan.py now flags Ã and Â only before a byte of mangled text: Turkish, Hausa and French use them.

## 4. Tools and habits that changed

* `bump-version.sh` also runs build-explain, build-lang-pages, build-verse-pages, build-life-pages,
  build-miracle-pages, build-topic-pages and arpages, in this order, and stops on any failure.
* The builders share tools/explain/site-lastmod.txt: never run two of them at the same time.
* css/style.css, main.js, nav.js, listen.js, reading.js, share.js, i18n.js and the header/footer of verify.html are
  named by content hash in all 12,702 verse and surah pages. Make all such edits first, then build once.
* 71 browser scenarios (tools/functest.py, two parts side by side about four minutes) and the static checks
  (about one minute) before every commit; sitecheck, contrast, phone, search and offline checks after it.
* GitHub Pages allows 1 GB; the site holds about 350 MB. No page for each verse in the new languages.

## 5. Open

1. More surahs in the ten languages: 18, then 78-92, then the rest (weeks).
2. Ask him whether an-Nisa 77-78 is understood now. He has not answered yet.
3. Pages for more everyday questions, each with a source that was read (this is what searches bring).
4. **He must change the two staff passwords himself** (`python tools/staff-password.py <account>`): old copies
   are in the public history of this repository. The main admin's also in Supabase `lbq_private.staff`.
5. The rest: IMPROVEMENTS-BACKLOG.md, "Still open".
