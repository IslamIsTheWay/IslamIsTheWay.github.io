/* ============================================================
   SERVICE WORKER — the site working without a connection
   ============================================================
   READ THIS BEFORE CHANGING ANYTHING IN THIS FILE.

   THE RULE THAT MUST NEVER BREAK. The worst thing that has happened to this
   project is the owner reloading and seeing no change. A cache-first worker
   would make that permanent and stop bump-version.sh working. So for
   ANYTHING SERVED FROM THIS SITE the strategy is NETWORK FIRST — the network
   always wins when it is available, and the cache is only reached when the
   network fails. (One exception that keeps the rule: a file named by its
   version, ?v=<stamp> or ?h=<hash>, is the same file for ever under that
   name, so its saved copy is served at once — see iitwSiteFetch. A deploy
   names new versions, which come from the network.)

   WHAT VERSION 1 GOT WRONG, reported by the owner:

     "I wanted to check if the Quran section was working without Internet.
      It's not... why should I be connected to the Internet to be able to
      open the Quran? If it's like this, I can just get the book itself."

   He was right, and there were two separate causes:

     1. ONLY SIX FILES WERE PRECACHED. Every other page worked offline only
        if it had already been visited. A reader who installed the app and
        went offline had almost nothing.

     2. THE QURAN TEXT IS NOT ON THIS SITE. It is fetched from
        api.alquran.cloud, which is CROSS-ORIGIN — and version 1 explicitly
        did not touch cross-origin requests. So even a cached quran.html
        opened to an empty reader. That is the whole of his complaint.

   WHAT THIS VERSION DOES:

     · Precaches every page, the stylesheet and every data file — about
       3.5MB, once. All the written content of this site (the hadith, the
       Sunnah, the stories, the Golden Age, the Judgement page, the guidance,
       the tadabbur) lives in those files, so all of it works with no
       connection at all.

     · Caches the Quran text CACHE-FIRST. The Quran does not change, so
       there is nothing to go stale, and a surah read once is then available
       for ever. This is the fix for the actual complaint.

     · Leaves the recitation audio alone. everyayah.com serves hundreds of
       megabytes; caching it silently would fill the reader's phone. Audio
       needs a connection, and the page says so.

   WHAT THE OWNER ASKED FOR NEXT (28 December 2026), word for word:

     "when I'm outside, I can click on the icon for the website and it opens
      normally with the saved information in. Just you could not see the
      videos in the last of the main page, but other than that, you can
      watch it and read it normally ... I want that to be done properly."

   So version 7 (iitw-v7) adds:

     · OUTSIDE IS A WEAK SIGNAL, NOT AIRPLANE MODE. A request that hangs
       never fails, so the cache was never reached: the page sat blank for
       as long as the phone kept trying. Now a request the network has not
       answered in SLOW_MS is answered from the saved copy when there is
       one, and the network's answer, when it comes, refreshes the copy for
       next time. With a working connection the network still answers first
       — the rule above is kept.

     · Both languages saved (the Arabic pages have their own addresses since
       tools/arpages.py), the Muyassar under every verse, ar-Raghib's notes,
       the pictures and the typefaces — the page's list in main.js
       (iitwWarmOfflineCache) adds what only the page knows.

     · A verse's page never opened before (verse/<s>-<a>.html, 6,236 of
       them in each language since 29 December 2026, so not saved in
       advance) opens in the Quran reader at that verse WITH its explanation
       open: it is the same explanation (js/explain/, js/tadabbur/), and the
       reader is saved. A surah's page (surah/<n>.html) opens the reader at
       that surah.

     · The page of one thing (a prophet, a hadith, a question: the folders
       of tools/build-topic-pages.py, since 30 December 2026) is not saved in
       advance either: the main page that holds the same thing is, and it
       opens there.

     · The hadith books (cdn.jsdelivr.net) are kept once read, and saved
       whole when the reader asks for it in the «Without internet» panel.
       The Google typefaces are kept once loaded.

     · offline.html, for a page that is not saved, is in the reader's
       language, and its links work from any folder (ar/, life/, verse/).
   ============================================================ */

const CACHE_VERSION = "iitw-v7";   // v7: offline done properly (see above); v6: life.html and life/; v5: reciters.js, listen.js, share.js
const QURAN_CACHE   = "iitw-quran-v1";   // separate: immutable, never purged with the rest
const HADITH_CACHE  = "iitw-hadith-v1";  // the hadith books: kept across versions too, they are big
const FONT_CACHE    = "iitw-fonts-v1";   // Google's typefaces: kept across versions
const KEEP = [QURAN_CACHE, HADITH_CACHE, FONT_CACHE];
/* How long the network may take before a saved copy is shown instead. A
   page on a working connection answers well inside this; a phone outside
   with one bar of signal does not answer at all. A page is given less: the
   reader is looking at a blank screen while it waits. */
const SLOW_MS = 4000;
const SLOW_PAGE_MS = 3000;

/* SPLIT IN TWO, AND THE SPLIT MATTERS.

   A service worker's install is killed if it takes too long. Trying to pull
   all 3.5MB down inside install left the cache with eleven files and no
   report — the browser had terminated the worker part way, and it reported
   itself installed anyway. A reader would have gone offline believing the
   site was saved.

   So install now takes only the SHELL: small, fast, and certain. The heavy
   content files are pulled afterwards by iitwWarmOfflineCache() in main.js,
   from the page, where nothing kills the work half-done — they land in this
   same cache through the fetch handler below. */
const PRECACHE_SHELL = [
  "./", "./index.html", "./quran.html", "./offline.html",
  "./css/style.css",
  "./manifest.webmanifest",
  "./img/icon-192.png", "./img/favicon.png", "./img/logo-emblem.png",
  "./js/main.js", "./js/i18n.js", "./js/reading.js", "./js/nav.js",
  "./js/recent.js",
  /* The Quran's loader. The 114 surah files it fetches are in the CONTENT
     list below, not here: install is killed if it takes too long, and the
     page that reads them (js/quran.js, js/data.js) is in that list too, so
     putting 2.2MB in front of the install would buy nothing and risk the
     whole thing. */
  "./js/quran-text.js",
  /* ...and the only typeface that draws it correctly. The text is the
     Madinah Mushaf's own (KFGQPC Hafs), which writes the open tanween with
     code points any other font renders as a different mark — so a Quran
     that opens offline WITHOUT this font opens with wrong vowels. 88KB. */
  "./fonts/UthmanicHafs_V18.woff2"
];

/* Fetched after activation, from the page. Everything a reader needs for the
   site to be genuinely usable with no connection. */
const PRECACHE_CONTENT = [
  "./prophets.html", "./companions.html", "./hadith.html", "./sunnah.html",
  "./stories.html", "./judgement.html", "./golden.html", "./guidance.html",
  "./courses.html", "./search.html", "./verify.html",
  "./img/icon-512.png",

  "./js/data.js", "./js/quran.js", "./js/explain.js", "./js/tadabbur-index.js", "./js/concepts.js",
  "./js/account.js", "./js/wird.js", "./js/lives.js", "./js/sunnah.js",
  "./js/adhkar.js", "./js/scholars.js", "./js/scholars-books.js",
  "./js/terms.js", "./js/figures.js", "./js/revival.js", "./js/bidah.js",
  "./js/judgement.js", "./js/judgement-closing.js", "./js/angels.js",
  "./js/signs.js", "./js/rise.js", "./js/golden.js", "./js/golden-lives.js",
  "./js/golden-mirror.js", "./js/golden-closing.js",
  "./js/surah-story.js", "./js/miracles.js", "./js/sitesearch.js",
  "./js/theme-verses.js",
  /* Every other script the pages above load. The list used to stop here,
     so a page never opened online (Guidance above all, and Verify) opened
     offline as an empty shell: the page was cached, the files that fill it
     were not — and parts of Home, the Quran reader and Judgement with it. */
  "./js/basics.js", "./js/cards.js", "./js/daily.js", "./js/destination.js",
  "./js/endmap.js", "./js/enrol.js", "./js/grave.js", "./js/hearts.js",
  "./js/inheritance.js", "./js/journey.js", "./js/marriage.js",
  "./js/misunderstood.js", "./js/morals.js", "./js/pillars.js",
  "./js/places.js", "./js/prayer.js", "./js/sins.js", "./js/standard.js",
  "./js/treasure.js",
  "./js/tadabbur-words.js", "./js/verify.js", "./js/who.js", "./js/wordlens.js",
  /* Ar-Raghib's 📜 button. The notes and his full text (js/raghib/) are
     fetched when a reader opens them and cached then, like any page. */
  "./js/raghib-index.js", "./js/raghib.js",
  /* "Continue where you left off" on the home page, and searching the
     Quran's words — both are useless offline if they are not here. */
  "./js/resume.js", "./js/quran-search.js",
  /* The home page's own script, missing from this list since it was split
     out of index.html: offline, the home page opened without it. And the
     Muslim number map the reference card reads (js/nav.js). */
  "./js/home.js", "./js/hadith-numbers.js",
  /* What the courses page and the home page's videos read; small. */
  "./data/site-config.json",
  /* The lists of explained verses, in both languages. The verse pages
     themselves are not saved in advance (see the top of this file). */
  "./verse/index.html", "./ar/verse/index.html",
  /* The reciters list, moved out of quran.js on 25 November 2026: the
     reader cannot start without it, so it is here beside quran.js's own
     entry. listen.js plays a verse on the verse pages; share.js draws the
     verse picture on the home page and the verse pages — it was missing
     from this list since it was written. */
  "./js/reciters.js", "./js/listen.js", "./js/share.js", "./js/surah-names.js",
  /* The Quran in Your Life, verse by verse: the reader's 🌱 "Live this verse"
     button reads its notes from here (written by tools/build-life-pages.py). */
  "./js/life-index.js", "./js/life-find.js", "./js/miracles-index.js", "./js/readfirst.js",
  /* The pages of one thing (answers/, prophets/, hadith/ …): the list of
     them, and their names, which the site search and the cards of the main
     pages read. The pages themselves are not saved in advance (see
     IITW_MAIN_OF below). */
  "./topics.html", "./js/topics-index.js",
  /* The verse and surah pages carry no version in themselves; this tells
     their scripts which one the site is (written by bump-version.sh). */
  "./js/stamp.js"
];

/* The Quran itself, one file per surah (js/quran-text/1.js …) — 2.2MB in
   all. Every one of them, because "a surah opens with no connection" is the
   promise this whole file exists to keep and it was broken twice before: the
   reader who goes offline must have all 114, not the ones he happened to
   open. Added in a loop rather than written out; 114 lines of the same thing
   would hide what they are. */
for (let qs = 1; qs <= 114; qs++) PRECACHE_CONTENT.push("./js/quran-text/" + qs + ".js");
/* ...and the Muyassar printed under every verse on the Arabic page
   (js/muyassar/<surah>.js, 2.5MB, 650KB over the wire). Without it the
   Arabic reader opened offline with the verses and nothing under them. */
for (let qs = 1; qs <= 114; qs++) PRECACHE_CONTENT.push("./js/muyassar/" + qs + ".js");
/* ...and what the 🧠 button under a verse opens (js/explain.js): the
   tadabbur, one file per surah, and what each verse asks of the reader, its
   hard words and the verses that explain it, one file per surah and
   language. About 4MB over the wire in all; main.js fetches the reader's
   own language first. */
for (let qs = 1; qs <= 114; qs++) PRECACHE_CONTENT.push("./js/tadabbur/" + qs + ".js");
for (let qs = 1; qs <= 114; qs++) PRECACHE_CONTENT.push("./js/explain/ar/" + qs + ".js", "./js/explain/en/" + qs + ".js");

/* The Quran in Your Life: life.html and its sections, life/<id>.html. Each
   page carries its verses and explanations in the page itself, so a section
   that is not cached does not open at all offline. 2.2MB in all, far less
   over the wire. The list below is WRITTEN BY tools/build-life-pages.py from
   the sections it builds (and its --check fails when it is behind) — edit
   js/life/, not this. */
const LIFE_SECTIONS = [
  "faith", "prayer", "hajj", "repentance", "hardship", "phone", "despair",
  "addiction", "desire", "doubts", "bullying", "injustice", "rumours", "racism",
  "magic", "self", "youth", "habits", "envy", "looks", "character",
  "tongue", "mind", "names", "health", "food", "time", "success",
  "parents", "marriage", "women", "children", "questions", "siblings", "divorce",
  "grief", "inheritance", "giving", "money", "work", "neighbours", "friends",
  "justice", "hurt", "weak", "differ", "community", "leadership", "nations",
  "earth", "travel", "hereafter"
];
PRECACHE_CONTENT.push("./life.html");
for (const id of LIFE_SECTIONS) PRECACHE_CONTENT.push("./life/" + id + ".html");
/* The Quran and what science found: miracles.html and a page for each card.
   WRITTEN BY tools/build-miracle-pages.py from js/miracles.js, like the list
   above; its --check fails when it is behind. */
const MIRACLE_PAGES = [
  "romans-will-win", "three-hundred-and-nine", "sky-guarded-roof", "night-chases-day", "pillars-you-cannot-see",
  "was-the-moon-once-lit", "big-bang", "sun-runs", "round-earth", "sky-was-smoke",
  "expanding-universe", "places-of-the-stars", "smaller-than-an-atom", "winds", "mountains",
  "deep-sea", "clouds-and-hail", "two-seas", "rain-and-springs", "sea-on-fire",
  "iron", "two-years-of-nursing", "skin-and-pain", "tight-chest", "embryo",
  "three-darknesses", "boy-or-girl", "fingertips", "mixed-drop", "forelock",
  "mosquito", "things-you-do-not-know", "milk", "honey", "fly",
  "spider", "pairs", "fire-from-a-green-tree", "seven-heavens", "sunlight-and-moonlight",
  "pharaohs-body", "moving-mountains", "moon-split", "travel-to-space", "rose-in-the-sky",
  "number-19", "ostrich-egg", "black-holes", "at-tariq", "sky-that-gives-back"
];
PRECACHE_CONTENT.push("./miracles.html");
for (const id of MIRACLE_PAGES) PRECACHE_CONTENT.push("./miracles/" + id + ".html");
/* The Arabic twins: ar/<page>, written by tools/arpages.py (28 December
   2026). BOTH languages are saved: the language switch goes to the other
   address, and offline that address must be there too. It costs about 1MB
   over the wire. The page fetches its reader's language first (main.js,
   iitwWarmOfflineCache). AR_TOP is the same list as TOP in
   tools/arpages.py: its --check compares. */
const AR_TOP = ["index.html", "quran.html", "prophets.html", "companions.html", "hadith.html",
  "sunnah.html", "stories.html", "judgement.html", "golden.html", "guidance.html",
  "life.html", "miracles.html", "topics.html", "verify.html", "courses.html", "search.html"];
PRECACHE_CONTENT.push("./ar/");
for (const p of AR_TOP) PRECACHE_CONTENT.push("./ar/" + p);
for (const id of LIFE_SECTIONS) PRECACHE_CONTENT.push("./ar/life/" + id + ".html");
for (const id of MIRACLE_PAGES) PRECACHE_CONTENT.push("./ar/miracles/" + id + ".html");

/* Hosts handled specially. The reader's fallback (used only if
   js/quran-text.js failed to load) takes the Arabic from quran.com and the
   English from alquran.cloud; both are immutable, so both are cache-first. */
const QURAN_APIS = ["api.alquran.cloud", "api.quran.com"];
const AUDIO_HOSTS = ["everyayah.com", "cdn.islamic.network"];   // never cached
/* The six hadith books (hadith.html, verify.js, guidance.html, and the
   reference card in js/nav.js), whole books and single hadiths. Kept once
   read, like the Quran: a book read online is there offline. */
const HADITH_PATH = "/gh/fawazahmed0/hadith-api@";
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

/* Fetch the list in small batches rather than all at once.
   `addAll` is not used because it rejects the whole batch if any single file
   404s, which would leave the worker uninstalled and the reader with no
   offline support at all.

   And the batching is not cosmetic: firing forty simultaneous requests
   overwhelms a modest server — the local dev server here is single-threaded
   and dropped every one of them, so the cache came out EMPTY while the worker
   reported itself installed. A phone on a weak connection behaves the same
   way. Six at a time is polite enough to survive both. */
async function iitwPrecache(cache, urls, size) {
  const failed = [];
  for (let i = 0; i < urls.length; i += size) {
    const batch = urls.slice(i, i + size);
    await Promise.all(batch.map(u =>
      cache.add(u).catch(err => { failed.push(u + " :: " + (err && err.message)); })
    ));
  }
  /* A report the page can read back, so a silent precache failure is never
     invisible again. Written into the cache itself because a service worker
     has no console the page can see. */
  try {
    await cache.put("iitw-precache-report", new Response(JSON.stringify({
      attempted: urls.length, failed: failed.length, examples: failed.slice(0, 4)
    }), { headers: { "Content-Type": "application/json" } }));
  } catch (e) {}
  return failed;
}

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => iitwPrecache(cache, PRECACHE_SHELL, 4))
  );
});

/* The page asks for the content list so it can warm the cache itself. Keeping
   the list here means there is one copy of it, next to the shell it extends. */
self.addEventListener("message", event => {
  if (event.data === "iitw-content-list" && event.ports && event.ports[0]) {
    /* With the version and the cache's name: the page records which worker
       its save was made for, and stores into the cache itself while it is
       not yet controlled (its very first visit). */
    /* The shell too: install saved it once, and the pages ask for it by
       the version's name (?v=), never by the bare one — so without this the
       bare copies stayed as old as the worker (iitwSavedCopy relies on
       them being the current version). */
    const all = PRECACHE_SHELL.concat(PRECACHE_CONTENT.filter(u => PRECACHE_SHELL.indexOf(u) < 0));
    event.ports[0].postMessage({ version: CACHE_VERSION, cache: CACHE_VERSION, list: all });
  }
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names
          // The Quran cache is deliberately kept across versions — the text
          // never changes, and re-downloading it would be pure waste.
          .filter(n => n !== CACHE_VERSION && KEEP.indexOf(n) < 0)
          .map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // ---- Recitation audio: never cached, straight to the network ----
  if (AUDIO_HOSTS.some(h => url.hostname.indexOf(h) !== -1)) return;

  // ---- The Quran text: CACHE FIRST ----
  /* Safe precisely because the Quran does not change. This is what makes the
     reader work with no connection, which is the point of the whole file. */
  if (QURAN_APIS.some(h => url.hostname.indexOf(h) !== -1)) {
    event.respondWith(
      caches.open(QURAN_CACHE).then(cache =>
        cache.match(req).then(hit => {
          if (hit) return hit;
          return fetch(req).then(res => {
            if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
            return res;
          }).catch(() => new Response(
            JSON.stringify({ offline: true }),
            { status: 503, headers: { "Content-Type": "application/json" } }
          ));
        })
      )
    );
    return;
  }

  // ---- The hadith books: CACHE FIRST, kept ----
  if (url.hostname === "cdn.jsdelivr.net" && url.pathname.indexOf(HADITH_PATH) === 0) {
    event.respondWith(iitwCacheFirst(HADITH_CACHE, req, event));
    return;
  }

  // ---- Google's typefaces: the files cache-first, the stylesheet refreshed ----
  if (FONT_HOSTS.indexOf(url.hostname) >= 0) {
    event.respondWith(url.hostname === "fonts.gstatic.com"
      ? iitwCacheFirst(FONT_CACHE, req, event)
      : iitwFreshOrSaved(FONT_CACHE, req, event));
    return;
  }

  // ---- Any other cross-origin request: left completely alone ----
  if (url.origin !== self.location.origin) return;

  // ---- This site's own files: NETWORK FIRST, always ----
  event.respondWith(iitwSiteFetch(event, req, url));
});

/* Kept once fetched; the network only for what is not kept. The copy is
   written under waitUntil: a whole hadith book takes a moment to store, and
   the worker must not be stopped half way through it. */
function iitwCacheFirst(name, req, event) {
  return caches.open(name).then(cache =>
    cache.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && (res.ok || res.type === "opaque")) event.waitUntil(cache.put(req, res.clone()).catch(() => {}));
        return res;
      }).catch(() => new Response(JSON.stringify({ offline: true }),
        { status: 503, headers: { "Content-Type": "application/json" } }));
    })
  );
}

/* The network's answer when it comes in time, else the kept copy; the
   network refreshes the copy either way. */
function iitwFreshOrSaved(name, req, event) {
  return caches.open(name).then(cache => {
    const net = fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    });
    return cache.match(req).then(hit => {
      if (!hit) return net;
      event.waitUntil(net.catch(() => {}));
      return Promise.race([net.catch(() => hit), new Promise(r => setTimeout(() => r(hit), SLOW_MS))]);
    });
  });
}

/* Where a request is kept. A query that only defeats caches (?t=<now>, the
   site config) is dropped from the key, or every visit would add a copy. */
function iitwKey(req, url) {
  if (url.searchParams.has("t") && !url.searchParams.has("v")) return url.origin + url.pathname;
  return req;
}

/* The saved copy of a request: exact first, then ignoring the query —
   every asset here carries ?v=<stamp>, and after a deploy the stamp
   changes, so an exact match would miss a file that IS saved under the
   previous stamp (main.js removes copies of older stamps after each full
   save, so the loose match finds the current one). */
function iitwSaved(req) {
  return caches.match(req).then(hit => hit || caches.match(req, { ignoreSearch: true }));
}

function iitwSiteFetch(event, req, url) {
  /* A file named by its version — ?v=<stamp> (bump-version.sh writes a new
     stamp on every deploy) or ?h=<hash> (ar-Raghib's notes) — never changes
     under that name, so a saved copy of EXACTLY that name is served at once.
     This does not touch "the network always wins": a deploy changes the
     page, the page names the new stamp, and the new name is not saved yet,
     so it comes from the network. What it changes is a phone with one bar
     of signal: the page's twenty files no longer wait 4 s each (measured:
     13 s to open quran.html; tools/offlinecheck.py). */
  if (/[?&](?:v|h)=[0-9a-f]+(?:&|$)/.test(url.search)) {
    return caches.match(req).then(hit => hit || iitwSavedCopy(url).then(copy => copy || iitwNetFirst(event, req, url)));
  }
  return iitwNetFirst(event, req, url);
}

/* The page's full save (main.js, iitwWarmRun) fetches each file by its BARE
   name, so the browser can ask the server "changed?" and get "no" for most
   of them, and then writes "./iitw-saved-stamp": the version every bare
   copy now is. A file asked for by exactly that version is that bare copy —
   served at once. Any other version (a deploy since) goes to the network. */
function iitwSavedCopy(url) {
  const v = /[?&]v=(\d+)/.exec(url.search);
  if (!v) return Promise.resolve(null);
  return caches.open(CACHE_VERSION).then(c =>
    c.match("./iitw-saved-stamp").then(r => r ? r.text() : "").then(stamp =>
      stamp === v[1] ? c.match(url.origin + url.pathname) : null))
    .catch(() => null);
}

function iitwNetFirst(event, req, url) {
  const net = fetch(req).then(res => {
    if (res && res.ok && res.type === "basic") {
      const copy = res.clone();
      event.waitUntil(caches.open(CACHE_VERSION).then(c => c.put(iitwKey(req, url), copy)).catch(() => {}));
    }
    return res;
  });
  let timer = 0;
  const wait = req.mode === "navigate" ? SLOW_PAGE_MS : SLOW_MS;
  const slow = new Promise(resolve => { timer = setTimeout(resolve, wait, null); });
  return Promise.race([net, slow]).then(first => {
    if (first) { clearTimeout(timer); return first; }
    /* No answer yet: a phone with one bar of signal. The saved copy if there
       is one (the network still refreshes it for next time); if there is
       none, keep waiting for the network. */
    return iitwSaved(req).then(hit => {
      if (hit) { event.waitUntil(net.catch(() => {})); return hit; }
      return net;
    });
  }).catch(() => {
    clearTimeout(timer);
    return iitwSaved(req).then(hit => hit || iitwNotSaved(req, url));
  });
}

/* A page asked for with no connection and no saved copy. */
function iitwNotSaved(req, url) {
  if (req.mode !== "navigate") return new Response("", { status: 504, statusText: "Offline" });
  const scope = self.registration.scope;                       // https://livebythequran.com/
  const path = url.pathname.slice(new URL(scope).pathname.length);   // ar/verse/2-286.html
  /* An explained verse: the reader at that verse, its explanation open. */
  const v = /^(ar\/)?verse\/(\d{1,3})-(\d{1,3})\.html$/.exec(path);
  if (v) return iitwGoTo(scope + (v[1] || "") + "quran.html#explain-" + v[2] + "-" + v[3], false);
  /* A surah's page: the reader at that surah. */
  const su = /^(ar\/)?surah\/(\d{1,3})\.html$/.exec(path);
  if (su) return iitwGoTo(scope + (su[1] || "") + "quran.html#surah-" + su[2], false);
  const ar = /^ar\/(.*)$/.exec(path);
  const html = s => new Response(s, { headers: { "Content-Type": "text/html; charset=utf-8" } });
  const offline = () => caches.match("./offline.html").then(r => r ? r.text() : null).then(t => {
    if (!t) return new Response("", { status: 504, statusText: "Offline" });
    /* Its links and its stylesheet are relative, and it is shown at the
       address that was asked for (ar/life/…): the base puts them back at
       the root. The language is the address's. */
    t = t.replace("<head>", '<head><base href="' + scope + '">');
    if (ar) t = t.replace('<html lang="en">', '<html lang="ar" dir="rtl" class="lang-ar">');
    return html(t);
  });
  /* A HAND-WRITTEN Arabic page not saved yet whose English twin is: the
     English page, which shows Arabic in place for a reader who chose Arabic
     (the twins' redirect is told to stay, so it does not send the reader
     back here). The generated pages hold one language each: their English
     address has no Arabic to show. */
  const inPlace = p => {
    const name = p.split("#")[0];
    if (!ar || IITW_ONE_LANGUAGE.indexOf(name) >= 0) return offline();
    return caches.match(scope + name, { ignoreSearch: true }).then(hit => hit ? iitwGoTo(scope + p, true) : offline());
  };
  /* The page of one thing: the main page that holds the same thing. */
  const one = /^(?:ar\/)?([a-z]+)\/([a-z0-9-]+)\.html$/.exec(path);
  if (one && IITW_MAIN_OF[one[1]]) {
    const main = IITW_MAIN_OF[one[1]].replace("*", one[2]), at = scope + (ar ? "ar/" : "") + main;
    return caches.match(at.split("#")[0], { ignoreSearch: true }).then(hit => hit ? iitwGoTo(at, false) : inPlace(main));
  }
  return inPlace(ar ? ar[1] || "index.html" : path);
}

/* Where a page that holds one thing stands in the site's main pages ("*" is
   its file name). The life guide's and the miracles' own pages are saved;
   they are here for a reader whose copy is not complete yet. */
const IITW_MAIN_OF = {
  life: "life.html", miracles: "miracles.html", answers: "guidance.html#rulings", prophets: "prophets.html",
  companions: "companions.html", stories: "stories.html#*", hadith: "hadith.html", golden: "golden.html#g-*",
  judgement: "judgement.html", angels: "judgement.html#angels", sunnah: "sunnah.html", adhkar: "guidance.html#adhkar",
  verse: "quran.html", surah: "quran.html"      /* their lists; one verse or surah is answered above */
};
/* The generated pages of the root: one language in each (BUILT in tools/arpages.py). */
const IITW_ONE_LANGUAGE = ["life.html", "miracles.html", "topics.html"];

/* A page that sends the reader on; the address's query and hash go along
   unless the target names its own. */
function iitwGoTo(target, stay) {
  const keep = target.indexOf("#") < 0;
  return new Response('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="robots" content="noindex">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><script>' +
    (stay ? 'try{sessionStorage.setItem("iitw-stay","1")}catch(e){}' : '') +
    'location.replace(' + JSON.stringify(target) + (keep ? '+location.search+location.hash' : '') + ');' +
    '</script></head><body></body></html>',
    { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

self.addEventListener("message", event => {
  if (event.data === "iitw-skip-waiting") self.skipWaiting();
});
