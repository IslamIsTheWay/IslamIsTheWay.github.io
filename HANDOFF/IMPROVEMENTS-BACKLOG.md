# Improvement backlog: the pictures and the site (opened 19 December 2026)

**Read this whenever the owner asks to improve the site or its pictures, or to
"continue" this work.** On 19 December 2026 he asked for the site's pictures
and the site itself to be reviewed with Gemini, and for every point to be kept
here, so that he never has to repeat them. Later instructions on pictures or
improvements continue this one: work down this file, tick items off in the
status log at the end, and add new points here, never in a second list.

Nothing on the live site was changed by the review itself: usage was short
that day, so it was recorded, not built.

## 0. HIS VERDICT ON THE PICTURES (19 December 2026, later the same day)

He rejected Gemini's samples (a library, stone stairs on a mountain, a
lectern hall, a new logo): "you have terrible taste and terrible choice of
photos". The library looked to him like a church. So:

* **Pictures on this site are mosques**: big, good-looking, photographed from
  the outside. Not libraries, mountains, lecterns, oases, astrolabes or other
  scenes.
* **Rejected:** the page-by-page plan in section 4a and Gemini's new icon.
  They are kept here only as a record. Do not propose them again.
* **Photos are on hold** ("ignore them for now"), except the ones he names.
  He named one: the repeated photo.
* **Every mosque picture must show its minarets.** "Every mosque has that."
  The picture he wanted changed was mosque-white-3 in the home gallery, a
  domed mosque with no minaret, not the repeated photo.
* **Pictures must look like real photographs.** He rejected a golden-hour
  Gemini mosque (mosque-grand.jpg, live for an hour) as "too AI looking".
  * The benchmark is the gallery's blue-hour photos with the lights on
    (mosque-white-2…6, blue-2, blue-4). They are AI-made too, but they do
    not look it.
  * To get that look, give Gemini one of them as a style reference (see the
    status log).
* **Done the same day (final state):**
  * Gallery tile 1 was mosque-blue-1, the same photo as the band above it.
    It is now `img/mosque-ottoman-dusk.jpg`: an Ottoman-style mosque with
    four minarets, seen from its courtyard at dusk. It was made in Gemini
    with mosque-white-4 as the style reference.
  * Gallery tile 6 was mosque-white-3 (no minaret). It is now
    `img/mosque-dome-minarets.jpg`: the same photo, with two lit minarets
    added by a Gemini edit.
  * Both are 1008×698 px, about 100 KB. Their alt texts name no real place.
  * mosque-blue-1, mosque-grand and mosque-white-3 are deleted.
  * The Gemini chats are "Mosque Minaret Addition" (both final pictures) and
    "Grand Mosque Photography" (the rejected golden ones).

## 1. What he asked (19 December 2026)

* Use **Gemini** for **this** site's pictures. Not for Darak: a real estate
  listing's photos are the customer's own and cannot be changed.
* Look at every picture: find the repeats, find what should be improved or
  replaced, and ask Gemini what pictures it can generate to do it.
* Find improvements for the website itself, and capture them.
* Save all of it, remember it, and come back to it without being told again.

How it was done: Gemini at gemini.google.com in his **Edge**, driven by the
Claude extension, on his paid ("Plus") Google account. The chat is called
**"Website Audit & Redesign"** in his Gemini history. It holds Gemini's full
answer and four sample pictures (section 4). Nothing was downloaded from it.

## 2. Rules every new picture must keep

* No human face. No prophet, companion or angel shown in any form. No person
  or animal as the subject. (The two Kaaba photographs show pilgrims far
  below; that is fine and they stay.)
* **No text, letters or calligraphy inside a picture.** Generators garble
  Arabic, and the Quran is only ever shown as text in the KFGQPC Madinah
  font, never as a picture of writing.
* No symbol of another religion. Calm, dignified, realistic. Leave dark space
  for white text: the page lays a dark overlay on every background.
* A generated picture is **never captioned as a real, named place**. The
  gallery's alt texts name real places ("Blue Mosque courtyard at night,
  Istanbul", "The Prophet's Mosque in Madinah at night"); only a real
  photograph of that place may keep such a caption.
* Downloading a picture from Gemini into the site needs his OK each time.
* Check every change on a phone, in English and in Arabic, before saying it
  is done.

## 3. The pictures today (audit of 19 December 2026)

Run `python tools/picture-audit.py <folder>` to repeat this. It lists every
picture, where it is used, exact and near-duplicates, and writes a numbered
contact sheet (`site_pictures_sheet.jpg`) into the folder you give it.

Each background has a full-size file and an 820px "-sm" file for phones.

| Background (img/) | Used for |
|---|---|
| mosque-night-main | Hadith hero, Judgement hero, Judgement photo band, the verse banner (.ayah-banner, home and Guidance), the home contact band |
| mosque-sunset | Prophets, Stories and Login heroes, the Stories photo band (and .ph-angels, a CSS rule no page uses) |
| mosque-inside | Quran, Sunnah, Golden Age and Verify heroes |
| mosque-morning | Home hero, Courses hero |
| mosque-night | Companions hero, photo bands on the home and Golden Age pages |
| mosque-beach | Guidance hero, photo bands on the home and Guidance pages |
| mosque-side | Search hero |
| (none) | Quran in Your Life (life.html) has no photograph |

What is wrong, most important first:

1. **The app icons still carry the old name.** `img/icon-192.png`,
   `icon-512.png` and `icon-maskable-512.png` read "IslamIsTheWay — Journey &
   Unite". They are:
   * the home-screen icon when the site is installed on Android or a computer
     (manifest.webmanifest);
   * the picture on offline.html;
   * the logo in index.html's structured data, which Google can show beside
     the site in search results.

   The iPhone icon is `logo-emblem.png`, which has no text, so it is fine.
2. **One photograph is on the home page twice.** `mosque-blue-1.jpg` (gallery)
   and `mosque-night.jpg` (photo band; also the Companions hero and the Golden
   Age band) are the same Blue Mosque night shot, cropped differently.
3. **One file behind many pages.** mosque-night-main is used in 5 places,
   mosque-sunset in 4, mosque-inside on 4 pages. Going from page to page, a
   reader keeps seeing the same background.
4. **The same building again and again.** mosque-morning, mosque-night-main,
   mosque-side and mosque-white-4 all look like the same white-domed mosque
   (Gemini agreed). mosque-blue-1, -2 and -3 and mosque-night are one Istanbul
   mosque.
5. **The home gallery is low resolution.** Its 8 pictures are 504×349 px
   (14–51 KB each), which looks soft on a phone screen.
6. **Unused files:**
   * logo-alt.png (333 KB) and logo-full.png (476 KB), both with the old name;
   * mosque-blue-3, mosque-blue-5, mosque-white-2 and mosque-white-6.

   No page loads them and sw.js does not cache them, so deleting them changes
   nothing for visitors.

Not a problem: no two files are byte-identical, and each "-sm" file matches
its full-size file.

## 4. Gemini's review, with a verdict on each point

Gemini said it **could not open the live site**. Its site suggestions came
only from the four app-store screenshots it was shown. Next time, give it
phone screenshots of the actual pages.

### 4a. Pictures

Gemini's picture review:
* It found the white-domed mosque cluster.
* It got two things wrong:
  * It counted mosque-night as the same white-domed mosque. It is the Istanbul
    shot, and it is the same photo as mosque-blue-1, which Gemini missed.
  * It called the Kaaba photos a breach of the no-people rule. The pilgrims
    are distant, not the subject; the photos stay.
* It also flagged:
  * the low resolution of the gallery;
  * square backgrounds (mosque-beach, mosque-night, mosque-sunset) that crop
    hard on a wide screen;
  * mosque-sunset as too "stock-dramatic" to sit behind Prophets, Stories
    and Login.

**One background per page, so no two pages share one.** REJECTED by the owner
(section 0): kept only as a record. Each prompt ended with this line:

> photorealistic, calm and dignified, no people, no faces, no animals, no
> text, letters, numbers or calligraphy, no symbols of other religions,
> generous dark space for white text, 16:9, 1920x1080

| Page | Picture | Replaces | Status |
|---|---|---|---|
| Home | An empty traditional courtyard of warm limestone at first light: arched colonnades round a still rectangular pool, thin mist, shadowed centre | mosque-morning | idea |
| Quran | An empty carved walnut lectern (rehal) on a woven mat in a quiet stone hall, one soft diagonal beam of morning light with dust in it, deep shadowed background | mosque-inside | **sample made** |
| Quran in Your Life | An old terraced olive grove above rolling hills at golden hour, a stone path curving into shade, dark lower third | (none now) | idea |
| Hadith | A quiet historic library: tall arched windows, afternoon light on cedar shelves of plain bound volumes, no readable spines | mosque-night-main | **sample made**, but it looks like a European monastery library. Ask for Andalusian or Ottoman arches and geometric woodwork |
| Sunnah | A plain terracotta water jug on a limestone ledge beside a carved wooden door, dappled leaf shadows on plaster, dark space on the left | mosque-inside | idea |
| Stories | A vast desert valley between weathered sandstone cliffs at dusk, wind-rippled sand in amber and indigo, wide calm sky | mosque-sunset | idea |
| Prophets | An ancient stone path climbing a misty mountain ridge at dawn, peaks fading into pale gold and slate blue | mosque-sunset | **sample made** (stone steps up a mountain; good) |
| Companions | A date-palm oasis at late dusk, still water reflecting the fronds, deep cobalt sky with one faint star | mosque-night | idea |
| Golden Age | An antique brass astrolabe (no readable engravings) on a dark marble sill before sunlit horseshoe arches and geometric stone lattice | mosque-inside | idea |
| Guidance | A clean stone arched passage lit by one warm brass lantern, opening onto a calm deep-blue evening sky | mosque-beach | idea |
| Judgement | A calm dark sea under a deep indigo twilight sky with silver clouds and faint stars; awe without fire imagery | mosque-night-main | idea |
| Search | Sunlight through a wooden geometric mashrabiya screen, casting star-and-polygon shadows on a dark stone wall | mosque-side | idea |
| Courses | An empty sunlit stone colonnade in a historic madrasa courtyard, arches receding into the distance | mosque-morning | idea |
| Verify | Inlaid dark-green and cream marble geometric tilework meeting along a sharp edge, soft directional daylight | mosque-inside | idea |

**The home gallery.** Drop mosque-blue-1, the repeat. Replace the 504×349
files with sharper ones of at least 1200 px wide, either regenerated or the
same pictures upscaled by Gemini.

**The app icon.** Gemini's mark is a gold arch over an open book on deep
emerald (#0E3B2E, gold #D8B979), with no letters.
* The sample it made is clean, but its corners are white and rounded. It
  needs a square export at 512 and 192 px, plus a padded maskable version.
* The alternative needs no AI: rebuild the three icons from logo-emblem.png,
  the header logo, which has no text.
* Which mark to use is his choice.

**The share card** (img/share-card.jpg) already says Live by the Quran / عِش
بالقرآن. Gemini's idea is to darken the new home photo behind the mark and
the two names, with one line: Verses, Hadith & Prophetic Stories, Explained
Simply. Low priority.

### 4b. The site: Gemini's ten points and the verdict on each

1. **A darker, stronger home hero behind the headline.** Worth a look on his
   phone. Keep his order: the daily box at the top, "Live by the Quran"
   first under the verses, recitations last.
2. **More line height and a larger size for Arabic verses.** Probably already
   handled by the KFGQPC styling. Check on a phone before touching anything.
3. **2–3 related links at the end of every verse and story page.** Partly
   done: "Next:" lines on Guidance, Golden Age, Hadith, Sunnah and Judgement.
   Check the verse and story pages.
4. **WebP or AVIF images at exact sizes, and an end to the blurry gallery.**
   Agree; see section 3.
5. **Right-to-left polish.** Already in place (dir="rtl" and the language
   toggle). Fix only specific leaks; tools/leakaudit finds them.
6. **Separate Arabic and English addresses with hreflang tags.** Each page
   has one address with a switch inside it, so this would be a large change.
   **His decision.** Worth raising for Arabic search traffic.
7. **A sources strip on every content page.** Verses and hadith are already
   cited, with the Verify page behind them. At most, link Verify more
   consistently. Low priority.
8. **A sticky header on phones with search and the language switch.** Check
   what the header already does on his iPhone first.
9. **"Continue reading" or bookmarks** saved in the browser (no login). A new
   feature: check it against what exists (recent.js, the daily box) and ask
   him.
10. **Remove the old branding everywhere.** Agree, top priority: section 3,
    items 1 and 6.

## 5. Also open, from earlier requests (so that everything is in one list)

* **Companions page:** 65 people in no order. Group them:
  1. the four caliphs;
  2. the rest of the ten promised Paradise;
  3. his family;
  4. the Mothers of the Believers, in order of marriage;
  5. the first Muslims of Makkah;
  6. the Ansar;
  7. later companions.

  Verify every classification fact before writing. (This is the rest of his
  15 December "from 0 to 100" request.)
* **Stories and Prophets: possible repeats.**
  * Stories has a sentence about the Dajjal repeated ("ويمر بالخربة...").
  * Prophets shows 42:13 twice in #oneReligion, and 5:48 nearly twice.

  Fix only real repeats. The Dajjal story stays first: that is his
  instruction.
* **The Istikharah hadith** is cited as Bukhari 1162 and 1166. The two
  numbering systems disagree. Check against a printed edition before
  changing either.

## 6. The order to do it in, when there is usage

Photos are on hold except the ones he names (section 0).

1. **The app icons** (section 3, item 1): **ask him first.** If he says yes,
   rebuild them from logo-emblem.png, his current emblem, without the old
   name. No new design. If the file names change, update sw.js. Check the
   installed icon.
2. **Backgrounds:** only if he asks. Use mosques he likes (section 0), never
   topic scenes. For each:
   1. Generate it in Gemini.
   2. He approves the picture.
   3. Download it.
   4. Make a 1920px file and an 820px "-sm" file.
   5. Swap them into the .hero, .page-hero.ph-*, .photo-band.pb-*,
      .ayah-banner and .contact-band rules in css/style.css.
   6. Run check-images.sh, then check on a phone.
3. **The gallery:** the repeat was removed on 19 Dec. The other 504×349 files
   can be made sharper if he asks.
4. **Delete the unused files.**
5. **Ask him:** separate Arabic addresses, "continue reading", the share card.

## 7. Status log

* 19 Dec 2026: the review was done.
  * Gemini made sample pictures for Hadith, Prophets and Quran, and an icon,
    in the chat "Website Audit & Redesign". Not downloaded; the site is
    unchanged.
  * tools/picture-audit.py was added.
* 19 Dec 2026, later: he rejected the samples (section 0).
  * The repeated gallery photo was replaced by img/mosque-grand.jpg.
  * A tag check of all 866 pages found no unclosed or stray tags.
  * tools/functest.py, the whole suite: 47 passed, 0 failed.
  * tools/sitecheck.py, every page in Arabic and English on a desktop and a
    phone: 0 problems.
  * The live gallery was checked on a phone in both languages: 8 tiles, no
    errors.
  * The one technical fault left is the old name on the app icons (section
    3, item 1), waiting for his yes.
* 19 Dec 2026, evening: he said mosque-grand looked "too AI", and that the
  photo he meant was the mosque with no minaret.
  * Gallery tiles 1 and 6 were replaced (section 0).
  * What worked in Gemini:
    * To fix a picture, upload it and ask for the one change, keeping
      everything else ("Edit this real photograph: … add two tall slender
      minarets … keep everything else exactly the same").
    * For a new picture, upload a gallery photo he likes "only as a guide to
      the photographic style: a real camera photo at blue hour, the lights
      on, natural colours, crisp, no glow", and ask for "an unedited real
      photograph, not a render".
* 22 Dec 2026: he asked for everything on this list, and anything else
  worth improving ("in ways that was mentioned and in ways that wasn't").
  Batch 1:
  * **App icons:** icon-192, icon-512 and icon-maskable-512 were rebuilt
    from logo-emblem.png: the same cream ground, gold ring and green frame,
    the emblem centred, the old name gone. No new design.
  * **Unused files deleted:** logo-alt.png, logo-full.png (both with the old
    name), mosque-blue-3, mosque-blue-5, mosque-white-2, mosque-white-6.
  * **Prophets, "One religion":** the Arabic note under each verse no longer
    prints the verse a second time (21:25, 42:13, 5:48, and the hadith of
    the prophets as brothers). It explains it in plain Arabic instead.
  * **Judgement:** the same fault on eight verses (102:8, 17:36, 24:24,
    36:65, 50:21, 75:22-23, 18:49, 26:88-89), fixed the same way. Hadith
    notes that narrate the whole hadith around their quoted line were left:
    the line is the hadith's climax, not a reprint.
  * **Stories, the Dajjal:** the hadith of an-Nawwas is told once, in the
    card on his description. The "forty days" card and the "what he offers"
    card had retold it; they now point to it and keep their own lesson. The
    Isfahan narration is told only in the last card. The description card's
    "How long he stays" list was the forty-days card's list; it was removed.
  * **Istikharah:** it is Bukhari **1166** (Jabir), checked on sunnah.com
    and in the hadith-api edition; 1162 is Aisha on talking after the Fajr
    sunnah. Two Sunnah entries said 1162; both now say 1166.
  * **A lost letter:** the explanation of 28:16 quoted Bukhari 834 with two
    U+FFFD characters where the و of «وَلاَ يَغْفِرُ» was. The hadith-api
    edition itself carries that damage: check any text copied from it with
    tools/textscan.py.
  * **The weekly check (GitHub Actions) had failed every week.** It tested
    islamistheway.github.io, which now answers 301, and two dark-theme
    rules (.fb-tag, the menu bars) had no dark twin. All fixed; every
    check-*.sh and tools/*scan.py passes.

- **22 Dec 2026, batch 2: the tadabbur and ar-Raghib are one explanation.**
  His words, on Al Imran: the 📜 panel said ar-Raghib explained ten verses
  and the 🧠 panel said the tadabbur explained five, maybe different ones;
  "merge the two together", and "not just this one, for all quran". Done for
  every surah: one 🧠 button, one list of explained verses (both sources,
  runs printed "1–243"), one box under each verse with ar-Raghib's part
  inside it, marked 📜 شرح الراغب الأصفهاني. The 📜 button is gone. Details:
  HANDOFF PART 31 and the rule near the top of CLAUDE.md.

- **27-28 Dec 2026: the 50-site comparison became an improvement PROGRAMME.**
  He asked for ~50 similar sites/apps compared feature by feature, then
  ("work on all these, the weakest and the weak, and make the strong
  stronger... like a program of improvement because we can't do that at
  one time"). The comparison and the programme live in his private Claude
  artifact "مقارنة عِش بالقرآن بالمواقع والتطبيقات الشبيهة"
  (https://claude.ai/artifact/XGwduavu878wM44pG5G2qJ): 24 features, each
  with our verdict, and four phases. Flip a step's status there (the
  PROGRAM array) whenever one ships. He approved all seven big decisions.
  Done and live (commit c6b3c13aa): the new home page (ask box + 8 doors,
  was home-preview.html), plain-Arabic ar-Raghib for al-Fatiha and the
  introduction, explanations for all 55 chosen hadith (our own words,
  checked against HadeethEnc; HadeethEnc's republishing terms could not be
  confirmed, so nothing is copied from it).
  NEXT, in order: (1) al-Tafsir al-Muyassar (King Fahd Complex) for every
  verse, first item in the verse box, Arabic mode (English already shows
  Saheeh International) — licence checked on QuranEnc: republish allowed
  with NO modification, name the publisher + QuranEnc.com + version
  (arabic_moyassar V1.0.1), keep it updated, no ads. API:
  https://quranenc.com/api/v1/translation/sura/arabic_moyassar/{s}.
  (2) voice search, (3) the free grounded "ask the site" assistant — he
  calls both important; (4) daily verse + streak with 2 freezes a week,
  (5) repeat-verse xN, (6) tap-to-preview for verse/hadith references that
  SHOWS THE SOURCE, (7) saved verses, (8) /ar/ URLs + hreflang,
  (9) NEW LANGUAGES — he wants the top languages Muslims speak
  (Indonesian, Urdu, Bengali, Turkish, Malay, then Spanish): interface +
  QuranEnc's licensed translations first, then the explanations,
  (10) al-Baqarah plain Arabic (297 notes, rgfocus.py/rgjson_apply.py
  method: JSON patched directly, quotes rebuilt from the Mushaf).
  DROPPED at his request: i'rab of every word ("no da'wah value").
  Videos: he can make short ones with his Gemini NotebookLM for chosen
  topics — ask him for specific ones when a page needs it.
* 28 Dec 2026, later the same day: the rest of phase 1, all live.
  * Done: the Muyassar under every verse (3fa77f83b), voice search
    (239d2a3df), "Ask the site" as a conversation (d3730f535), the daily
    explained verse with two rest days a week (0b343e589), repeat each verse
    x3/5/10 (c1a83f853), then tap-a-reference with its source, saved verses
    and the Muyassar's grouped meanings shown once (see CLAUDE.md, "TAP A
    REFERENCE"). tools/refcheck.py reads every reference line twice; 0
    differences.
  * Hadith numbers the edition does not have: Sahih Muslim 2292 and 3006
    (not in its printed-number table) and at-Tirmidhi 1767 (empty text).
    The card says it cannot show them. Not site errors.
  * NEXT, in order: (8) /ar/ URLs + hreflang, which touches every page, so
    it needs a session of its own. Watch three traps: a <base href="../">
    sends "#anchor" links to the home page; images loaded later resolve
    against the new URL; switching language in place must not break the
    URLs. Then phase 2: (9) languages. QuranEnc has Indonesian, Urdu,
    Bengali, Turkish, Spanish and Hindi, but NO MALAY, and he has been told.
    Then word meanings, al-Baqarah plain Arabic, new rulings, and the
    visitors' questions page. al-Mufradat 61-114 is still open.
* 28 Dec 2026, evening: (8) the Arabic addresses, live. Every public page has
  an Arabic twin under ar/ (932: 14 main, 35 life, 884 verse pages), written
  by tools/arpages.py — see CLAUDE.md, "ARABIC HAS ITS OWN ADDRESS". English
  titles and descriptions are now English only; the Arabic ones are in each
  English page's iitw:title-ar / iitw:desc-ar tags. sitemap-ar.xml is new
  (robots.txt names it). Search Console: add sitemap-ar.xml there too.
  * The owner's second thoughts on (9) languages, 28 Dec: the browser's own
    translate covers the interface and the explanations; translating
    thousands of strings into six languages nobody here can check is not
    worth it. What the browser cannot do: translate the Quran's meanings
    from the Arabic (it translates our English translation), and leave the
    Mushaf text alone (it may "translate" the verses). So (9) became: a
    translation picker in the reader with QuranEnc's licensed translations
    (Indonesian, Turkish, Urdu, Bengali, Spanish, Hindi), and translate="no"
    on every verse and Arabic hadith. Told him; he had not objected.
  * NEW, his request the same day: the site must work with no connection
    from the phone's home-screen icon — everything but the home page's
    videos. That is next, before (9).
* 28 Dec 2026, evening: OFFLINE DONE PROPERLY (his request above), in the
  same commit as (8). sw.js iitw-v7 + js/main.js; see CLAUDE.md "Done
  properly, 28 December 2026". tools/offlinecheck.py (own server on 8797,
  stopped to cut the connection; --ar; --books) is the proof: every page and
  feature with the server OFF; a hanging server (one bar of signal) opens a
  saved page in ~3.4 s (was 13-15 s: the saved copies were under bare names
  while pages ask by ?v=, fixed by ./iitw-saved-stamp). Panel: menu → Yours
  → «الموقع بلا إنترنت». NEXT for him: open the site FROM THE ICON once on
  Wi-Fi (the icon's storage is apart from Safari's), wait for ✓, then
  airplane mode. Then (9): QuranEnc translation picker + translate="no".
* 28 Dec 2026, night — HIS NEW REQUEST (Egyptian Arabic voice note): "تغيير
  المسميات" = Satan's game in our age: the forbidden given a pleasant name so
  people stop linking it to haram (riba → "فائدة"; uncovering → "تحرر/حرية";
  zina → "تعارف/تعايش"; jealousy for one's family → "مش واثق في نفسه";
  open sin → "حرية شخصية"), exactly as Satan renamed the forbidden tree for
  Adam. Explain it, and put it where people will find it, linked properly,
  so they see they are being manipulated. His examples are not required
  word for word. PLAN: a new life section js/life/names.js (id "names",
  part "You and yourself" after "mind"): «حين يُسمّى الحرام بغير اسمه» /
  "When the forbidden is called by another name". Items (verse + sahih
  hadith, numbers verified against the hadith API): 20:120 (شجرة الخلد),
  7:21 (إني لكما لمن الناصحين), 2:275 (إنما البيع مثل الربا; Muslim 1598),
  5:90 + «يسمّونها بغير اسمها» (Abu Dawud 3688 / Nasa'i 5658, sahih per
  al-Albani), 2:11-12 (مصلحون … لا يشعرون), 6:112 (زخرف القول غرورًا),
  35:8 (فرآه حسنًا), 17:32 + zina of the eyes (Bukhari 6243, Muslim 2657),
  24:19 + «كل أمتي معافى إلا المجاهرين» (Bukhari 6069, Muslim 2990) + the
  ship (Bukhari 2493), 33:59 + غيرة (Bukhari 5223, Muslim 2761), 7:82
  (purity treated as a crime), 2:188 + bribery called "إكرامية", 40:29
  (Pharaoh: سبيل الرشاد), 53:23 (أسماء سمّيتموها). Then links: life
  money/women/mind "see", the guidance riba card, the Adam story,
  Recently Added blurb, search words. EN = AR parity. Check what the site's
  riba ruling already says and stay consistent with it.
* 28 Dec 2026, night: the renaming section SHIPPED — life/names.html
  (js/life/names.js, 14 cards, part «أنت ونفسك» after «عقلك»), see-links
  from money/women/mind, its own Recently Added card, home counts 993/35.
  FOUND WHILE LINKING IT: the site search (search.html, js/sitesearch.js)
  does not search "The Quran in Your Life" at all (people, stories, hadith,
  sunnah, adhkar, surahs only), so "الحرية الشخصية", "فوائد البنك",
  "رشوة", "تعارف" cannot reach life/names.html from the search box. NEXT:
  a compact life search index written by tools/build-life-pages.py (section
  title/tile/lead + each card's verse ref and live text, EN and AR), read by
  sitesearch.js with its existing whole-word/Arabic-folding rules; then a
  line in Adam's life (js/lives.js) and the riba ruling (js/scholars.js
  fq-bank-interest has no link field) pointing to the section.

### 29-30 December 2026: the four stages he asked for

His order: the whole site; Golden Age and Judgement in simple words; the tafsir on the
Quran page and more miracles; new areas in "The Quran in your life"; above all, spread.

**Live**
- "What it asks of you" for all 6,236 verses, each verse and surah on its own page
  (12,702 pages with the Arabic twins, sitemap.xml and sitemap-ar.xml).
- Seven new miracle cards (35 now); the moon card says 1970, from the Apollo 11 rocks.
- The search gap closed (bank interest, "personal freedom").
- Golden Age page in plain words, facts corrected (6ee13e079, 7453ce6ab, ef0d6b378).
- Day of Judgement page in plain words, facts corrected, angels included (f4393dd3c).
- One language at a time in English mode on Judgement, Golden Age, Guidance, Prophets,
  Sunnah, Stories, Companions, Courses; no raw ** in Guidance answers any more.

- **Seventeen new areas in "The Quran in Your Life" (200 cards), 30 December:** phone, desire,
  addiction, despair, doubts, magic, rumours, bullying, racism (e705a6f34); then grief,
  inheritance, divorce, injustice, food, looks, habits, success. The guide now has 52 areas,
  906 cards, 1,267 different verses. Every new card opens with its moment ("When ..."), and
  the hub asks "What is on your mind today?" with 22 doors.
- Search and Guidance read whole sentences: a phrase of a card met whole decides; a card that
  only shares a word is left out; "is X haram" asks about X; "lost" is no longer "lust" and
  "profit" no longer "prophet" (IITW_PLAIN_EN in guidance.html).
- js/readfirst.js: the box for a person in danger, and a second one for somebody whose
  relative took his own life. Both print telephone numbers; look the numbers up again
  (Egypt 16328, 16000, 15115) every few months.

How a new area is written: tools/life-drafts/README.md.

- **The scientific miracles have pages of their own, 30 December.** miracles.html and
  miracles/<slug>.html, 50 of them in both languages, written by tools/build-miracle-pages.py
  from js/miracles.js (15 new cards, the 35 older ones read again in at-Tabari, al-Qurtubi and
  Ibn Kathir and in the science, and rewritten in plain words). See PART 52 of the handoff.
- **The ruling on bank interest is honest now** (js/scholars.js `fq-bank-interest`): riba is
  forbidden by agreement; whether a bank deposit is a loan is where scholars differ. Both sides
  are named with their source. A link opens one ruling: guidance.html#ruling-<id>.

**Done 29-31 December 2026** (HANDOFF PART 53): the moment line for all 906 cards; 335 topic pages in each
language; every verse in simple words (6,236); the ten languages (39 surahs explained: 1, 18, 36, 55, 56, 67, 78-82, 87-114);
all site audits on the build of 31 December; the three sitemaps in Search Console, and IndexNow.

**Still open, in this order**
1. More surahs in the ten languages: 83-86, then the rest (tools/lang/README.md). Hausa, Swahili
   and Pashto: a native reader first.
2. Pages for more everyday questions, each with a source that was read. Search Console shows that these
   bring the readers: dogs, New Year and birthdays, touching the Quran without wudu, the beard, instalments.
3. Home page cards (index.html, story-1, story-2, revival, rise, gc-consumer) in simple words.
4. Guidance: a person's name first («قصة ابي بكر», «من هو عمر بن الخطاب»), ghusl words, the Dajjal pointer.
5. Site search: «اصحاب اليمين», «حد غدر بيا», «طموحي كبير», «هل القطط حلال», "is coffee haram".
6. ar-Raghib in plain Arabic; new explained verses; simpler definitions in js/terms.js.
7. Ask him: is an-Nisa 77-78 understood now? Did the site open on his iPhone without internet?
8. He must change the two staff passwords himself.
