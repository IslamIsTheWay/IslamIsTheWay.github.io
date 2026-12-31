"""Every feature, used the way a reader uses it — and the result checked.

sitecheck.py loads pages and looks for errors; this one does things: switches
the language and the theme, searches, opens a surah, plays a verse, checks a
claim, fills a form — and asserts that what came back is RIGHT, not merely that
nothing crashed.

Nothing here sends anything anywhere: the analytics counter is blocked, no
form is submitted to a real service, no audio is downloaded past its first
request, and the staff dashboard is only ever left with a draft that is
cleared afterwards.

usage (a local server must be running):
    python tools/functest.py              everything
    python tools/functest.py quran        the scenarios whose name contains "quran"
    python tools/functest.py --part=1/4   the first quarter of them: run the four
                                          quarters side by side and the 12 minutes
                                          become three or four (each scenario has a
                                          browser context of its own)
"""
import os, sys, re, json, traceback
from playwright.sync_api import sync_playwright

BASE = os.environ.get("IITW_BASE", "http://localhost:8791/")
if os.environ.get("IITW_SERVE_DIR"):
    # Serve that folder from inside this process for this run only (see
    # tools/selfserve.py) instead of needing a server started beforehand.
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from selfserve import serve
    BASE = serve(os.environ["IITW_SERVE_DIR"])
CHANNEL = None if os.environ.get("IITW_BROWSER") == "chromium" else "msedge"
# supabase.co: nothing a test does may reach the owner's database. The
# scenarios that need it put a stand-in in front (registered later, so it
# answers first).
BLOCK = ("abacus.jasoncameron.dev", "countapi.mileshilliard.com", "everyayah.com", "cdn.islamic.network", "supabase.co")

SCENARIOS = []
def scenario(fn):
    SCENARIOS.append(fn)
    return fn


class Fail(Exception):
    pass


def check(cond, msg):
    if not cond:
        raise Fail(msg)


# The pages with an Arabic address (tools/arpages.py: TOP, and every page in its
# FOLDERS). An Arabic reader is ON that address: the English one sends him
# there, so a test in Arabic opens it directly (twin=False opens the English
# address and lets the redirect happen, which is what the redirect tests want).
AR_TWIN = re.compile(r"^(?:(?:index|quran|prophets|companions|hadith|sunnah|stories|judgement|golden|guidance|"
                     r"life|miracles|verify|courses|search|topics)\.html|(?:life|miracles|verse|surah|answers|prophets|companions|stories|"
                     r"hadith|golden|judgement|angels|sunnah|adhkar)/[a-z0-9-]+\.html)(?=$|[?#])")


def ar_address(page):
    if page in ("", "./") or page.startswith("#") or page.startswith("?"):
        return "ar/" + page
    if page.startswith("index.html"):
        return "ar/" + page[len("index.html"):]
    return ("ar/" + page) if AR_TWIN.match(page) else page


def open_page(ctx, page, lang="en", theme="light", extra="", twin=True):
    if lang == "ar" and twin:
        page = ar_address(page)
    pg = ctx.new_page()
    pg._errors = []
    pg.on("pageerror", lambda e: pg._errors.append(str(e)[:200]))
    # Set the starting language and theme ONCE per tab: an init script runs on
    # every page load, and re-setting them would undo what a scenario switched.
    pg.add_init_script("try{if(!sessionStorage.getItem('iitw-test')){sessionStorage.setItem('iitw-test','1');"
                       "localStorage.setItem('iitw-lang','%s');localStorage.setItem('iitw-theme','%s');%s}}catch(e){}" % (lang, theme, extra))
    pg.goto(BASE + page, wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(600)
    return pg


def switch_language(pg):
    """Press the language switch. On a page with an Arabic twin (ar/…,
    tools/arpages.py) it goes to the other address; on one without (staff,
    login) it translates in place."""
    if pg.evaluate("!!document.querySelector('link[rel=alternate][hreflang=ar]')"):
        with pg.expect_navigation(wait_until="networkidle", timeout=60000):
            pg.click("#langToggle")
        pg.wait_for_timeout(600)
    else:
        pg.click("#langToggle")
        pg.wait_for_timeout(500)


def visible_count(pg, selector):
    return pg.evaluate("s => [...document.querySelectorAll(s)].filter(e => e.getClientRects().length && getComputedStyle(e).display !== 'none').length", selector)


# =============================================================== the header
@scenario
def header_language_switch(ctx):
    pg = open_page(ctx, "index.html", lang="en")
    check(pg.evaluate("document.documentElement.lang") == "en", "page did not start in English")
    switch_language(pg)
    check(pg.evaluate("document.documentElement.lang") == "ar", "the switch did not turn the page Arabic")
    check(pg.evaluate("document.documentElement.dir") == "rtl", "Arabic but not right-to-left")
    check(pg.evaluate("localStorage.getItem('iitw-lang')") == "ar", "the choice was not remembered")
    h = pg.evaluate("document.querySelector('.hero h1, h1').innerText")
    check(re.search("[؀-ۿ]", h), "the main heading is still English after switching: " + h[:60])
    pg.goto(BASE + "quran.html", wait_until="networkidle")
    check(pg.evaluate("document.documentElement.lang") == "ar", "the language did not carry to the next page")
    return pg


@scenario
def arabic_pages_have_their_own_address(ctx):
    """Decision 6 of the improvement programme (28 Dec 2026): every public
    page has an Arabic twin under ar/ (tools/arpages.py) that a search engine
    can index. Its own address and Arabic head, hreflang both ways, every
    path still loading under <base>, and a reader who stays in Arabic."""
    pg = open_page(ctx, "quran.html", lang="en")
    alt = pg.evaluate("[...document.querySelectorAll('link[rel=alternate]')].map(l => l.hreflang + ' ' + l.href)")
    check("ar https://livebythequran.com/ar/quran.html" in alt and
          "x-default https://livebythequran.com/quran.html" in alt, "the English page does not name its twin: %r" % alt)
    switch_language(pg)
    check(pg.url.endswith("/ar/quran.html"), "the switch did not go to the Arabic address: " + pg.url)
    head = pg.evaluate("""({lang: document.documentElement.lang, dir: document.documentElement.dir, title: document.title,
        canon: document.querySelector('link[rel=canonical]').href,
        css: [...document.styleSheets].some(s => s.href && s.href.indexOf('/css/style.css') > 0 && s.cssRules.length > 100),
        nav: [...document.querySelectorAll('nav.main-nav a:not(.nav-login)')].map(a => a.getAttribute('href'))})""")
    check(head["lang"] == "ar" and head["dir"] == "rtl", "the twin is not Arabic, right to left")
    check(re.search("[؀-ۿ]", head["title"]) and not re.search("[A-Za-z]{3}", head["title"]),
          "the twin's title is not Arabic: " + head["title"])
    check(head["canon"] == "https://livebythequran.com/ar/quran.html", "the twin's canonical is " + head["canon"])
    check(head["css"], "the twin did not load the stylesheet: its <base> is wrong")
    check(head["nav"] and all(h.startswith(("ar/", "#")) for h in head["nav"]), "a menu link on the twin leaves Arabic: %r" % head["nav"])
    # the reader under <base>: the surah's text loads from the root
    pg.goto(BASE + "ar/quran.html#surah-2-255", wait_until="networkidle")
    pg.wait_for_selector("#surahModal.open #ayah-255", timeout=20000)
    kursi = pg.evaluate("window.QURAN_TEXT && QURAN_TEXT['2'] ? QURAN_TEXT['2'].a[254].slice(0, 24) : ''")
    check(kursi and kursi in pg.inner_text("#ayah-255"), "al-Kursi did not load in the Arabic reader")
    # an English address, with Arabic chosen, opens the twin
    pg.goto(BASE + "golden.html#overview", wait_until="networkidle")
    check(pg.url.endswith("/ar/golden.html#overview"), "an English address did not open the Arabic twin: " + pg.url)
    # under <base>, "#x" must stay on the page, not go to the home page's #x
    h = pg.evaluate("""(() => { const a = [...document.querySelectorAll('a[href^="#"]')].find(x =>
        x.getAttribute('href').length > 2 && x.getClientRects().length && document.getElementById(x.getAttribute('href').slice(1)));
        a.click(); return a.getAttribute('href'); })()""")
    pg.wait_for_timeout(800)
    check(pg.url.endswith("/ar/golden.html" + h), "a #link on the twin left the page: " + pg.url)
    # links a script draws later are pointed at the twins too
    pg.goto(BASE + "ar/life/character.html", wait_until="networkidle")
    pg.wait_for_timeout(600)
    pg.click(".lq-ref.rp-on")           # a verse's: its card holds links (a hadith's holds none)
    pg.wait_for_selector(".ref-peek a", timeout=15000)
    links = pg.evaluate("[...document.querySelectorAll('.ref-peek a')].map(a => a.getAttribute('href'))")
    check(links and all(l.startswith("ar/") for l in links), "the reference card links out of Arabic: %r" % links)
    pg.keyboard.press("Escape")
    # and back: the English address, with English remembered
    switch_language(pg)
    check(pg.url.endswith("/life/character.html") and "/ar/" not in pg.url, "the switch did not come back: " + pg.url)
    check(pg.evaluate("localStorage.getItem('iitw-lang')") == "en" and pg.evaluate("document.documentElement.lang") == "en",
          "English was not remembered on the way back")
    return pg


@scenario
def header_theme_and_size(ctx):
    pg = open_page(ctx, "index.html")
    before = pg.evaluate("document.documentElement.getAttribute('data-theme')")
    pg.click("#themeToggle")
    after = pg.evaluate("document.documentElement.getAttribute('data-theme')")
    check(before != after and after in ("dark", "light"), "the theme button did nothing (%s -> %s)" % (before, after))
    bg = pg.evaluate("getComputedStyle(document.body).backgroundColor")
    check((after == "dark") == (sum(int(x) for x in re.findall(r"[0-9]+", bg)[:3]) < 200), "the page colour did not follow the theme: " + bg)
    f0 = pg.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")
    pg.click("#textBigger"); pg.click("#textBigger")
    f1 = pg.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")
    check(f1 > f0, "A+ did not enlarge the text (%s -> %s)" % (f0, f1))
    for _ in range(6):
        if pg.evaluate("document.getElementById('textSmaller').disabled"):
            break
        pg.click("#textSmaller")
    f2 = pg.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")
    check(abs(f2 - f0) < 0.5, "A- did not bring the text back to its size (%s vs %s)" % (f2, f0))
    check(pg.evaluate("document.getElementById('textSmaller').disabled"), "A- is not disabled at the smallest size")
    pg.goto(BASE + "hadith.html", wait_until="networkidle")
    check(pg.evaluate("document.documentElement.getAttribute('data-theme')") == after, "the theme did not carry to the next page")
    return pg


@scenario
def header_search_overlay(ctx):
    pg = open_page(ctx, "index.html")
    pg.click("#siteSearchBtn")
    pg.wait_for_timeout(250)
    check(pg.evaluate("!document.getElementById('siteSearchOverlay').hidden"), "the search overlay did not open")
    check(pg.evaluate("document.activeElement && document.activeElement.id") == "siteSearchInput", "the search box did not take the focus")
    pg.keyboard.type("Khalid")
    with pg.expect_navigation(timeout=15000):
        pg.keyboard.press("Enter")
    pg.wait_for_load_state("networkidle")
    pg.wait_for_timeout(900)
    check("search.html" in pg.url and "Khalid" in pg.url, "Enter did not go to the search page with the query: " + pg.url)
    n = pg.evaluate("document.getElementById('searchResults') ? document.getElementById('searchResults').innerText.length : 0")
    check(n > 40, "the search page showed no results for Khalid")
    check("Khalid" in pg.inner_text("#searchResults"), "the results for Khalid do not mention Khalid")
    # Escape and the '/' shortcut
    pg.keyboard.press("/")
    pg.wait_for_timeout(200)
    check(pg.evaluate("!document.getElementById('siteSearchOverlay').hidden"), "'/' did not open the search")
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(200)
    check(pg.evaluate("document.getElementById('siteSearchOverlay').hidden"), "Escape did not close the search")
    return pg


@scenario
def header_more_menu(ctx):
    pg = open_page(ctx, "index.html")
    pg.click(".nav-more-btn")
    pg.wait_for_timeout(200)
    check(pg.get_attribute(".nav-more-btn", "aria-expanded") == "true", "More did not open")
    links = visible_count(pg, ".nav-more-panel a")
    check(links >= 6, "the More menu shows only %d links" % links)
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(200)
    check(pg.get_attribute(".nav-more-btn", "aria-expanded") == "false", "Escape did not close More")
    pg.click(".nav-more-btn")
    href = pg.get_attribute(".nav-more-panel a", "href")
    with pg.expect_navigation(timeout=15000):
        pg.click(".nav-more-panel a")
    check(href.split("#")[0] in pg.url, "a link in More did not navigate")
    return pg


@scenario
def header_phone_menu(ctx):
    pg = ctx.new_page()
    pg._errors = []
    pg.on("pageerror", lambda e: pg._errors.append(str(e)[:200]))
    pg.set_viewport_size({"width": 390, "height": 844})
    pg.goto(BASE + "index.html", wait_until="networkidle")
    check(visible_count(pg, "nav.main-nav a[href='quran.html']") == 0, "the nav should be folded behind the menu button on a phone")
    pg.click(".nav-toggle")
    pg.wait_for_timeout(400)
    check(visible_count(pg, "nav.main-nav a[href='quran.html']") == 1, "the menu button did not show the navigation")
    with pg.expect_navigation(timeout=15000):
        pg.click("nav.main-nav a[href='quran.html']")
    check("quran.html" in pg.url, "the Quran link in the phone menu did not navigate")
    return pg


# =============================================================== the Quran
def visible_surah_numbers(pg):
    return pg.evaluate("""() => [...document.querySelectorAll('#surahGrid .surah-card')]
        .filter(c => c.getClientRects().length && getComputedStyle(c).display !== 'none')
        .map(c => (c.innerText.match(/[0-9]+/) || [''])[0])""")


@scenario
def quran_grid_and_name_search(ctx):
    pg = open_page(ctx, "quran.html")
    check(pg.evaluate("document.querySelectorAll('#surahGrid .surah-card').length") == 114, "the grid does not show 114 surahs")
    for query, want in (("يوسف", "12"), ("36", "36"), ("light", "24"), ("Kahf", "18"), ("الكهف", "18")):
        pg.fill("#surahSearch", query)
        pg.wait_for_timeout(350)
        nums = visible_surah_numbers(pg)
        check(want in nums, "searching the surahs for %r did not show surah %s (showed %s)" % (query, want, nums[:6]))
        check(len(nums) <= 6, "searching for %r left %d surahs showing" % (query, len(nums)))
    pg.fill("#surahSearch", "")
    pg.wait_for_timeout(350)
    check(len(visible_surah_numbers(pg)) == 114, "clearing the search did not bring all 114 back")
    return pg


@scenario
def quran_open_read_and_close(ctx):
    pg = open_page(ctx, "quran.html")
    pg.evaluate("openSurah(SURAHS[17])")
    pg.wait_for_selector("#modalBody #ayah-110", timeout=20000)
    n = pg.evaluate("document.querySelectorAll('#modalBody .ayah-block').length")
    check(n == 110, "al-Kahf opened with %d verses, not 110" % n)
    check(pg.evaluate("document.getElementById('surahModal').classList.contains('open')"), "the reader did not open")
    title = pg.inner_text("#modalTitle")
    check("Kahf" in title, "the reader title is not al-Kahf: " + title[:60])
    first = pg.evaluate("document.querySelector('#ayah-1 .arabic-text').innerText")
    check("ٱلۡحَمۡدُ" in first, "al-Kahf 18:1 does not begin with al-hamd: " + first[:40])
    basmala = pg.evaluate("(document.querySelector('.reader-basmala') || {}).innerText || ''")
    check("بِسۡمِ" in basmala, "the basmala is missing above al-Kahf")
    tr = pg.evaluate("(document.querySelector('#ayah-1') || {}).innerText || ''")
    check("praise" in tr.lower(), "the English translation of 18:1 is missing")
    pg.click("#modalClose")
    pg.wait_for_timeout(300)
    check(not pg.evaluate("document.getElementById('surahModal').classList.contains('open')"), "the close button did not close the reader")
    pg.evaluate("openSurah(SURAHS[8])")
    pg.wait_for_selector("#modalBody #ayah-129", timeout=20000)
    check(pg.evaluate("!document.querySelector('.reader-basmala')"), "at-Tawbah shows a basmala; it must not")
    return pg


@scenario
def quran_muyassar_under_every_verse(ctx):
    """al-Tafsir al-Muyassar (js/muyassar/, tools/build-muyassar.py): on the
    Arabic page every verse carries it and the English line steps aside; the
    source note names the publisher, QuranEnc.com and the version; the
    English page never shows it; switching to Arabic with a surah open fills
    it in; and a deep link still lands on its verse."""
    pg = open_page(ctx, "quran.html", lang="ar")
    pg.evaluate("openSurah(SURAHS[1])")
    pg.wait_for_selector("#modalBody #ayah-286", timeout=20000)
    pg.wait_for_function("document.querySelectorAll('#modalBody .muyassar').length === 286", timeout=20000)
    check(visible_count(pg, "#modalBody .translation-text") == 0, "the English line still shows under verses on the Arabic page")
    v255 = pg.evaluate("document.querySelector('#ayah-255 .muyassar').innerText")
    check("الكرسي" in v255 and v255.startswith("الميسّر"), "2:255 does not carry its Muyassar: " + v255[:60])
    src = pg.evaluate("(document.querySelector('#modalBody .muy-source') || {}).innerText || ''")
    for must in ("التفسير الميسّر", "مجمع الملك فهد", "QuranEnc.com", "الإصدار 1.0.1"):
        check(must in src, "the source note lacks " + must + ": " + src[:80])
    # The English page is the English address since the Arabic twins
    # (tools/arpages.py). (The open surah covers the switch, so go there.)
    pg.evaluate("localStorage.setItem('iitw-lang', 'en')")
    pg.goto(BASE + "quran.html#surah-2-1", wait_until="load", timeout=60000)
    pg.wait_for_selector("#surahModal.open #ayah-286", timeout=30000)
    pg.wait_for_timeout(600)
    check("/ar/" not in pg.url, "the switch did not open the English page: " + pg.url)
    check(visible_count(pg, "#modalBody .muyassar") == 0, "the Muyassar shows on the English page")
    check(visible_count(pg, "#modalBody .translation-text") == 286, "the English line is missing on the English page")
    pg.evaluate("closeModal(); delete window.MUYASSAR; openSurah(SURAHS[17])")
    pg.wait_for_selector("#modalBody #ayah-110", timeout=20000)
    check(pg.evaluate("document.querySelectorAll('#modalBody .muyassar').length") == 0, "the English page loaded the Muyassar")
    pg.evaluate("localStorage.setItem('iitw-lang', 'ar'); iitwApply('ar')")
    pg.wait_for_function("document.querySelectorAll('#modalBody .muyassar').length === 110", timeout=20000)
    check(pg.evaluate("!!document.querySelector('#modalBody .muy-source')"), "switching to Arabic filled the verses but not the source note")
    # a meaning the Muyassar gives a group of verses: once, after the group
    pg.evaluate("closeModal(); openSurah(SURAHS[80])")
    pg.wait_for_function("document.querySelectorAll('#modalBody .muyassar').length === 29", timeout=20000)
    v14 = pg.evaluate("document.querySelector('#ayah-14 .muyassar').innerText")
    check(v14.startswith("الميسّر · الآيات ١–١٤"), "at-Takwir 1-14's meaning is not after verse 14, labelled: " + v14[:50])
    check("بعد الآية ١٤" in pg.evaluate("document.querySelector('#ayah-1 .muyassar').innerText"), "verse 1 does not say where its meaning is")
    check(visible_count(pg, "#ayah-5 .muyassar") == 0, "a verse inside the group repeats the meaning")
    check(visible_count(pg, "#modalBody .translation-text") == 0, "the English line shows under a verse inside a group on the Arabic page")
    check(not pg._errors, "page errors: " + "; ".join(pg._errors[:2]))
    return pg


@scenario
def quran_audio_follows_the_reciter(ctx):
    pg = open_page(ctx, "quran.html")
    asked = []
    pg.on("request", lambda r: asked.append(r.url) if "everyayah.com" in r.url else None)
    pg.evaluate("openSurah(SURAHS[35])")
    pg.wait_for_selector("#modalBody #ayah-1", timeout=20000)
    pg.click("#ayah-1 button[title='Listen to this verse']")
    pg.wait_for_timeout(800)
    check(any(u.endswith("/036001.mp3") for u in asked), "playing Ya-Sin 36:1 did not request 036001.mp3: %s" % asked[-2:])
    # the audio host is blocked in this test, exactly as it is for a reader with no connection
    note = pg.evaluate("(document.getElementById('rqSaveNote') || {}).innerText || ''")
    check("could not be played" in note or "تعذّر" in note, "a verse that could not play said nothing to the reader")
    first = [u for u in asked if u.endswith("/036001.mp3")][0]
    options = pg.evaluate("[...document.querySelectorAll('#reciterSelect option')].map(o => o.value)")
    check(len(options) >= 5, "the reciter list has only %d reciters" % len(options))
    other = [o for o in options if ("/" + o + "/") not in first][0]
    pg.click("#modalClose")
    pg.select_option("#reciterSelect", other)
    pg.wait_for_timeout(300)
    asked.clear()
    pg.evaluate("openSurah(SURAHS[35])")
    pg.wait_for_selector("#modalBody #ayah-2", timeout=20000)
    pg.click("#ayah-2 button[title='Listen to this verse']")
    pg.wait_for_timeout(800)
    check(any(("/" + other + "/") in u and u.endswith("036002.mp3") for u in asked),
          "after choosing %s the verse was not requested from that reciter: %s" % (other, asked[-2:]))
    return pg


@scenario
def quran_tadabbur_and_raghib_panels(ctx):
    # 22 December 2026, the owner: the tadabbur and ar-Raghib al-Isfahani's
    # explanation are ONE explanation. Two panels, each with its own list of
    # verses, "separate the two and do not deliver the whole meaning". So:
    # one button, one list, and one box under each verse with his part inside.
    pg = open_page(ctx, "quran.html")
    pg.evaluate("openSurah(SURAHS[0])")
    pg.wait_for_selector("#modalBody #ayah-7", timeout=20000)
    check(not pg.query_selector("#rqRgBtn"), "ar-Raghib has a button of his own again; his part belongs inside the 🧠 boxes")
    pg.click("#rqTadBtn")
    pg.wait_for_timeout(700)
    tad = pg.evaluate("[...document.querySelectorAll('#modalBody [class*=tad]')].filter(e => e.getClientRects().length).map(e => e.innerText).join(' ').length")
    check(tad > 400, "the Tadabbur panel opened with almost nothing in it (%d characters)" % tad)
    pg.wait_for_selector("#ayah-1 .tad-ayah .rg-ayah .rg-note", timeout=15000)
    rg = pg.inner_text("#tadSurahPanel #rgPanel")
    check(len(rg) > 300, "ar-Raghib's introduction in the 🧠 panel is nearly empty (%d characters)" % len(rg))
    check(re.search("Raghib|الراغب", rg), "ar-Raghib's introduction does not name him")
    lone = pg.evaluate("[...document.querySelectorAll('#modalBody .rg-ayah')].filter(e => !e.closest('.tad-ayah')).length")
    check(lone == 0, "%d of ar-Raghib's verse boxes stand outside the verse's 🧠 box" % lone)
    two = pg.evaluate("[...document.querySelectorAll('#modalBody .ayah-block')].filter(b => b.querySelectorAll(':scope > .tad-ayah').length > 1).length")
    check(two == 0, "%d verses have more than one explanation box" % two)
    pg.click("#rqTadBtn")
    pg.wait_for_timeout(400)
    left = pg.evaluate("[...document.querySelectorAll('#modalBody .tad-ayah, #modalBody .rg-ayah, #rgPanel')].filter(e => e.getClientRects().length).length")
    check(left == 0, "pressing 🧠 again left %d explanation boxes open" % left)
    # Al Imran, the surah he named: ONE list, holding the verses of both,
    # checked against the data read a second way (the runs expanded).
    for k in (2, 6, 40):
        pg.evaluate("openSurah(SURAHS[%d])" % k)
        pg.wait_for_function("window._openSurah && window._openSurah.n === %d && document.getElementById('ayah-' + SURAHS[%d].verses)" % (k + 1, k), timeout=20000)
        pg.click("#rqTadBtn")
        pg.wait_for_timeout(600)
        lists = pg.evaluate("document.querySelectorAll('#tadSurahPanel .tad-coverage').length")
        check(lists == 1, "surah %d: %d lists of explained verses, not one" % (k + 1, lists))
        shown = pg.evaluate("""(() => {
          const out = [], line = document.querySelector('#tadSurahPanel .tad-coverage');
          const n = b => +b.getAttribute('onclick').match(/\\((\\d+)\\)/)[1];
          line.querySelectorAll(':scope > .tad-jump').forEach(b => out.push(n(b)));
          line.querySelectorAll(':scope > .tad-run').forEach(r => {
            const e = r.querySelectorAll('.tad-jump');
            for (let v = n(e[0]); v <= n(e[1]); v++) out.push(v);
          });
          return out.sort((a, b) => a - b);
        })()""")
        # (a passage entry — verses joined by " • " in `ar` — explains every
        # verse from a.n on, and its one box sits under a.n)
        want, first = pg.evaluate("""(() => {
          const s = %d, set = new Set(), first = {};
          (TADABBUR[s].ayat || []).forEach(a => {
            const k = String(a.ar || "").split(" \\u2022 ").length;
            for (let i = 0; i < k; i++) { set.add(a.n + i); first[a.n + i] = a.n; }
          });
          const r = RAGHIB_INDEX[String(s)];
          ((r && r.notes && r.notes.verses) || []).forEach(v => set.add(v));
          return [[...set].sort((a, b) => a - b), first];
        })()""" % (k + 1))
        check(shown == want, "surah %d: the list of explained verses is not the tadabbur's and ar-Raghib's together: %s" % (k + 1, sorted(set(shown) ^ set(want))[:12]))
        boxless = pg.evaluate("((w, f) => w.filter(v => !document.querySelector('#ayah-' + (f[v] || v) + ' > .tad-ayah')).length)(%s, %s)" % (json.dumps(want), json.dumps(first)))
        check(boxless == 0, "surah %d: %d listed verses have no explanation box under them" % (k + 1, boxless))
        pg.click("#rqTadBtn")
    return pg


@scenario
def quran_word_search(ctx):
    pg = open_page(ctx, "quran.html")
    for query, expect in (("الصبر", "4"), ("patience", None), ("قققق", "none")):
        pg.fill("#qWordSearch", query)
        pg.evaluate("iitwQuranWordSearch()")
        pg.wait_for_function("window.iitwQuranReady && iitwQuranReady()", timeout=120000)
        pg.wait_for_timeout(1200)
        out = pg.inner_text("#qWordResults")
        if expect == "none":
            check("Open" not in out and len(out.strip()) > 3, "a nonsense word found results, or said nothing: " + out[:80])
        elif expect:
            check(out.strip().startswith(expect), "searching %r did not find %s verses: %s" % (query, expect, out[:60]))
        else:
            check(out.count("Open") >= 5, "searching the translation for %r found fewer than 5 verses" % query)
    pg.fill("#qWordSearch", "الصبر")
    pg.evaluate("iitwQuranWordSearch()")
    pg.wait_for_timeout(800)
    pg.click("#qWordResults .qs-open")
    pg.wait_for_selector("#surahModal.open #ayah-45", timeout=20000)
    return pg


@scenario
def quran_deep_link_and_resume(ctx):
    pg = open_page(ctx, "quran.html")
    pg.goto(BASE + "quran.html#surah-18-10", wait_until="networkidle")
    pg.wait_for_selector("#surahModal.open #ayah-10", timeout=20000)
    pg.wait_for_timeout(1500)
    inview = pg.evaluate("(() => { const r = document.getElementById('ayah-10').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })()")
    check(inview, "the link to 18:10 opened al-Kahf but not at verse 10")
    pg.goto(BASE + "index.html", wait_until="networkidle")
    pg.wait_for_timeout(800)
    box = pg.evaluate("(() => { const b = document.getElementById('resumeBox'); return b && !b.hidden ? b.innerHTML : ''; })()")
    check("surah-18" in box, "the home page does not offer to continue al-Kahf after reading it")
    with pg.expect_navigation(timeout=15000):
        pg.click("#resumeBox a[href*='surah-18']")
    pg.wait_for_selector("#surahModal.open #ayah-1", timeout=20000)
    return pg


@scenario
def quran_word_lens(ctx):
    pg = open_page(ctx, "quran.html")
    pg.evaluate("openSurah(SURAHS[1])")
    pg.wait_for_selector("#modalBody #ayah-2", timeout=20000)
    pg.evaluate("""() => {
      const el = document.querySelector('#ayah-2 .arabic-text');
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let tn = null, n;
      while ((n = walker.nextNode())) { if (n.nodeValue.trim().length > 3) { tn = n; break; } }
      const text = tn.nodeValue;
      const start = text.length - text.trimStart().length;
      let end = text.indexOf(' ', start); if (end < 0) end = text.length;
      const r = document.createRange(); r.setStart(tn, start); r.setEnd(tn, end);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles: true}));
    }""")
    pg.wait_for_timeout(700)
    shown = pg.evaluate("[...document.querySelectorAll('[class*=wl-]')].some(e => e.getClientRects().length && e.innerText.trim().length > 5)")
    check(shown, "selecting a word in the verse did not open the word panel")
    return pg


# =============================================================== Hadith
@scenario
def hadith_highlights_search_and_books(ctx):
    pg = open_page(ctx, "hadith.html")
    pg.wait_for_timeout(800)
    n = pg.evaluate("document.querySelectorAll('#contentArea .hadith-card, #contentArea .full-hadith-card').length")
    check(n >= 10, "the Highlights show only %d hadith" % n)
    # 19 December 2026: the Highlights in chapters, in the order HADITH_CHAPTERS
    # (js/data.js) gives, every hadith once, a Next line at each chapter's end
    def chapters():
        return pg.evaluate("""() => {
          const secs = [...document.querySelectorAll('#contentArea section.hl-chapter')];
          const cards = [...document.querySelectorAll('#contentArea section.hl-chapter .hadith-card')];
          const titles = cards.map(c => (c.querySelector('.en-only') || c).textContent.trim());
          return { ids: secs.map(s => s.id), want: HADITH_CHAPTERS.map(c => c.id), n: cards.length,
                   total: HADITHS.length, unique: new Set(titles).size, more: !!document.getElementById('hl-more'),
                   next: secs.map(s => s.querySelectorAll(':scope > p.sec-next').length) };
        }""")
    r = chapters()
    check(not r["more"], "a hadith is in no chapter (it shows under More): add it to HADITH_CHAPTERS in js/data.js")
    check(r["ids"] == r["want"], "the chapters are not in the order HADITH_CHAPTERS gives: %s" % r["ids"])
    check(r["n"] == r["total"] == r["unique"], "the chapters show %d cards (%d different) for %d hadiths" % (r["n"], r["unique"], r["total"]))
    check(r["next"] == [1] * (len(r["ids"]) - 1) + [0], "the Next lines are wrong: %s" % r["next"])
    pg.fill("#hadithSearch", "intention")
    pg.wait_for_timeout(1200)
    txt = pg.inner_text("#contentArea").lower()
    check("intention" in txt, "searching the highlights for 'intention' found nothing about intention")
    pg.fill("#hadithSearch", "")
    pg.wait_for_timeout(800)
    pg.click("#collectionTabs button[data-col='bukhari']")
    pg.wait_for_selector(".chapter-btn", timeout=60000)
    books = pg.evaluate("document.querySelectorAll('.chapter-btn').length")
    check(books >= 90, "al-Bukhari shows only %d books" % books)
    pg.click(".chapter-btn >> nth=0")
    pg.wait_for_selector(".full-hadith-card", timeout=20000)
    cards = pg.evaluate("document.querySelectorAll('.full-hadith-card').length")
    check(cards >= 5, "the Book of Revelation opened with %d hadith" % cards)
    first = pg.inner_text(".full-hadith-card >> nth=0")
    check(re.search("[؀-ۿ]{4}", first) and re.search("[A-Za-z]{4}", first), "a hadith card is missing its Arabic or its English")
    pg.click(".back-btn")
    pg.wait_for_selector(".chapter-btn", timeout=10000)
    pg.evaluate("openChapter('bukhari', 8)")
    pg.wait_for_selector("#paginationArea button", timeout=20000)
    before = pg.inner_text(".full-hadith-card >> nth=0")[:80]
    pg.click("#paginationArea button:has-text('2')")
    pg.wait_for_timeout(700)
    after = pg.inner_text(".full-hadith-card >> nth=0")[:80]
    check(before != after, "page 2 of the Book of Prayer shows the same hadith as page 1")
    # back to the Highlights: drawn again, with one Next line per chapter, not two
    pg.click("#collectionTabs button[data-col='curated']")
    pg.wait_for_timeout(600)
    r = chapters()
    check(r["n"] == r["total"] and r["next"] == [1] * (len(r["ids"]) - 1) + [0],
          "back on the Highlights: %d cards, Next lines %s" % (r["n"], r["next"]))
    return pg


# =============================================================== Sunnah
@scenario
def sunnah_categories_and_search(ctx):
    pg = open_page(ctx, "sunnah.html")
    total = pg.evaluate("document.querySelectorAll('#sunnahList .sunnah-card').length")
    check(total == 185, "the Sunnah page shows %d practices, not 185" % total)
    # The All view reads in chapters (19 December 2026): one per category in
    # the order of SUNNAH_CATEGORIES, every practice once and in its own
    # chapter, and a Next line at the foot of each but the last.
    chapters = """() => {
      const secs = [...document.querySelectorAll('#sunnahList section.hl-chapter')];
      const titles = [...document.querySelectorAll('#sunnahList .sunnah-card h3.en-only')].map(h => h.textContent.trim());
      return { ids: secs.map(s => s.id),
               want: SUNNAH_CATEGORIES.filter(c => SUNNAH.some(s => s.cat === c.id)).map(c => 'sn-' + c.id),
               cards: titles.length, unique: new Set(titles).size, total: SUNNAH.length,
               own: secs.every(s => s.querySelectorAll('.sunnah-card').length === SUNNAH.filter(x => 'sn-' + x.cat === s.id).length),
               next: secs.map(s => s.querySelectorAll(':scope > p.sec-next').length) };
    }"""

    def chapters_ok(when):
        g = pg.evaluate(chapters)
        check(g["ids"] == g["want"], "%s: the chapters are %s, not %s" % (when, g["ids"], g["want"]))
        check(g["cards"] == g["unique"] == g["total"],
              "%s: %d cards, %d different, %d practices" % (when, g["cards"], g["unique"], g["total"]))
        check(g["own"], "%s: a chapter holds practices of another category" % when)
        check(g["next"] == [1] * (len(g["ids"]) - 1) + [0], "%s: Next lines per chapter %s" % (when, g["next"]))
    chapters_ok("on load")
    chips = pg.evaluate("document.querySelectorAll('#catChips .chip').length")
    check(chips >= 10, "only %d category chips" % chips)
    pg.click("#catChips .chip >> nth=2")
    pg.wait_for_timeout(500)
    some = pg.evaluate("document.querySelectorAll('#sunnahList .sunnah-card').length")
    label = pg.inner_text("#catChips .chip >> nth=2")
    want = re.search(r"[(]([0-9]+)[)]", label)
    check(0 < some < 185, "choosing a category did not narrow the list (%d)" % some)
    check(want and int(want.group(1)) == some, "the chip says %s but %d practices are shown" % (label.strip(), some))
    # the foot of one category leads on to the next one
    nxt = pg.locator("#sunnahList p.sec-next a")
    check(nxt.count() == 1, "a chosen category has %d Next lines at its foot" % nxt.count())
    if nxt.count() == 1:
        nxt.click()
        pg.wait_for_timeout(700)
        active = pg.inner_text("#catChips .chip.active").strip()
        label3 = pg.inner_text("#catChips .chip >> nth=3").strip()
        check(active == label3, "Next did not open the following category: %s" % active)
        n3 = re.search(r"[(]([0-9]+)[)]", label3)
        shown = pg.evaluate("document.querySelectorAll('#sunnahList .sunnah-card').length")
        check(n3 and int(n3.group(1)) == shown, "the next category shows %d practices; its chip says %s" % (shown, label3))
    pg.click("#catChips .chip >> nth=0")
    pg.wait_for_timeout(400)
    chapters_ok("back on All")
    pg.fill("#sunnahSearch", "sleep")
    pg.wait_for_timeout(1200)
    top = pg.inner_text("#sunnahList .sunnah-card >> nth=0").lower()
    check("sleep" in top or "bed" in top, "the first answer for 'sleep' is not about sleep: " + top[:80])
    pg.fill("#sunnahSearch", "النوم")
    pg.wait_for_timeout(1200)
    top = pg.inner_text("#sunnahList .sunnah-card >> nth=0")
    check("نوم" in top or "sleep" in top.lower(), "the first answer for النوم is not about sleep")
    return pg


# =============================================================== Stories
@scenario
def stories_list_and_search(ctx):
    pg = open_page(ctx, "stories.html")
    # it opens on one section (the end times); the "All" tab shows every story
    first = pg.evaluate("document.querySelectorAll('#storyList .story-card').length")
    check(first >= 3, "the opening section shows only %d stories" % first)
    pg.click("#storyTabs button[data-sec='all']")
    pg.wait_for_timeout(600)
    n = pg.evaluate("document.querySelectorAll('#storyList .story-card').length")
    check(n == 57, "the All tab shows %d stories, not 57" % n)
    pg.fill("#storySearch", "Dajjal")
    pg.wait_for_timeout(1000)
    m = pg.evaluate("[...document.querySelectorAll('#storyList .story-card')].filter(c => c.getClientRects().length).length")
    check(1 <= m <= 20, "searching for Dajjal showed %d stories" % m)
    check("dajjal" in pg.inner_text("#storyList").lower(), "the stories found for Dajjal do not mention him")
    pg.fill("#storySearch", "")
    pg.wait_for_timeout(800)
    back = pg.evaluate("document.querySelectorAll('#storyList .story-card').length")
    check(back >= 3, "clearing the search left %d stories showing" % back)
    return pg


# =============================================================== Prophets and Companions
@scenario
def people_grids_search_and_full_story(ctx):
    for page, box, search, count, query, name in (
            ("companions.html", "#companionsGrid", "#companionSearch", 65, "Khalid", "Khalid"),
            ("prophets.html", "#prophetsGrid", "#prophetSearch", 29, "Yusuf", "Yusuf")):
        pg = open_page(ctx, page)
        n = pg.evaluate("s => document.querySelectorAll(s + ' .person-card').length", box)
        check(n == count, "%s shows %d people, not %d" % (page, n, count))
        pg.fill(search, query)
        pg.wait_for_timeout(700)
        m = pg.evaluate("s => document.querySelectorAll(s + ' .person-card').length", box)
        check(1 <= m <= 3 and name in pg.inner_text(box), "%s: searching %r found %d people" % (page, query, m))
        pg.fill(search, "")
        pg.wait_for_timeout(500)
        btn = pg.query_selector(box + " .life-toggle")
        check(btn is not None, page + " has no 'Read the full story' button")
        before = pg.evaluate("s => document.querySelector(s + ' .person-card').innerText.length", box)
        btn.click()
        pg.wait_for_timeout(700)
        after = pg.evaluate("s => document.querySelector(s + ' .person-card').innerText.length", box)
        check(after > before + 600, "%s: 'Read the full story' opened little or nothing (%d -> %d)" % (page, before, after))
        if pg._errors:
            raise Fail("JavaScript error on %s: %s" % (page, pg._errors[0]))
        pg.close()
    return None


# =============================================================== the Golden Age
@scenario
def golden_list_and_search(ctx):
    pg = open_page(ctx, "golden.html")
    n = pg.evaluate("document.querySelectorAll('#goldList .gold-card').length")
    check(n == 41, "the Golden Age list shows %d figures, not 41" % n)
    pg.fill("#goldSearch", "algebra")
    pg.wait_for_timeout(900)
    check("Khwarizmi" in pg.inner_text("#goldList"), "searching 'algebra' did not find al-Khwarizmi")
    pg.fill("#goldSearch", "الجبر")
    pg.wait_for_timeout(900)
    check(pg.evaluate("document.querySelectorAll('#goldList .gold-card').length") >= 1, "searching الجبر found nobody")
    return pg

@scenario
def quran_tadabbur_covers_the_long_surahs(ctx):
    """The owner asked for fifty more verses explained and connected, seven in
    each of the seven long surahs (HANDOFF PART 39). This holds the count, and
    proves a new panel renders with its links and its science card."""
    pg = open_page(ctx, "quran.html")
    # the page loads one surah at a time now (js/tadabbur/<n>.js): the counts
    # are the hand-written file's, and every surah's own file must agree
    pg.evaluate("async () => { const t = await (await fetch('js/tadabbur.js')).text(); window.TADABBUR = new Function(t + '\\n;return TADABBUR;')(); }")
    counts = pg.evaluate("[2,3,4,5,6,7,9].map(k => (TADABBUR[k].ayat || []).length)")
    check(min(counts) >= 9, "a long surah has fallen below nine explained verses: %s" % counts)
    off = pg.evaluate("""async () => {
      const bad = [];
      for (const k of Object.keys(TADABBUR)) {
        const t = await (await fetch('js/tadabbur/' + k + '.js')).text();
        const w = {}; new Function('window', t)(w);
        if (JSON.stringify(w.TADABBUR[k].ayat) !== JSON.stringify(TADABBUR[k].ayat)) bad.push(k);
      }
      return bad;
    }""")
    check(not off, "js/tadabbur/<n>.js differs from js/tadabbur.js in surahs %s: run tools/build-explain.py" % off)
    total = pg.evaluate("Object.keys(TADABBUR).reduce((n,k) => n + (TADABBUR[k].ayat||[]).length, 0)")
    check(total >= 430, "the tadabbur file has %d verse entries, fewer than the 430 written" % total)
    sci = pg.evaluate("Object.keys(MIRACLES).length")
    check(sci >= 35, "the science panel covers %d surahs, fewer than the 35 written" % sci)
    # a new entry, drawn in full: its own words and the verse it links to
    pg.goto(BASE + "quran.html#surah-9-6", wait_until="networkidle")
    pg.wait_for_selector("#ayah-6 .xp-btn", timeout=20000)
    pg.click("#ayah-6 .xp-btn")
    pg.wait_for_selector("#ayah-6 .tad-ayah[data-full='1']", timeout=15000)
    shown = pg.evaluate("""() => {
      const p = [...document.querySelectorAll('.tad-ayah')].find(x => /ablighhu|أبلِغه/.test(x.innerText));
      if (!p) return null;
      return { links: p.querySelectorAll('.tad-link').length, words: p.querySelectorAll('.tad-word').length };
    }""")
    check(shown, "the new entry on at-Tawbah 6 did not render")
    check(shown["links"] >= 1 and shown["words"] >= 2, "it rendered without its links or its words: %s" % shown)
    return pg

@scenario
def golden_mountain_of_gold_card(ctx):
    """The gc-treasure card: second under "So what do we do now?", after the
    card on the builders who believed in the end times, linking to the full
    section on the Judgement page."""
    pg = open_page(ctx, "golden.html")
    ids = pg.evaluate("[...document.querySelectorAll('#closingEndBox article.gc-card')].map(a => a.id)")
    check(ids[:3] == ["gc-waiting", "gc-treasure", "gc-return"], "the closing cards are in this order: %s" % ids)
    check(pg.evaluate("!!document.querySelector('#gc-treasure .more-link a[href=\"judgement.html#treasure\"]')"),
          "the card does not link to judgement.html#treasure")
    return pg


# =============================================================== the Day of Judgement
@scenario
def judgement_stages_and_journey(ctx):
    """One sequence, told once (December 2026): three parts in the order they
    happen — you (stages 1-2, then the grave), the world (the map, the signs),
    the Day (stages 3-13). The step-by-step journey, the Q&A and the scenes of
    the end open INSIDE the stage they belong to; nothing retells them."""
    pg = open_page(ctx, "judgement.html")
    want = ["stages", "grave", "endmap", "signs", "treasure", "places", "the-day", "angels", "rise", "alone"]
    ids = pg.evaluate("[...document.querySelectorAll('section[id]')].map(s => s.id)")
    got = [i for i in ids if i in want]
    check(got == want, "the sections are out of order: %s" % got)
    nums = pg.evaluate("[...document.querySelectorAll('#judgeListA .judge-num .en-only, #judgeListB .judge-num .en-only')].map(e => +e.textContent)")
    check(nums == list(range(1, 14)), "the stages are not numbered 1 to 13 in order: %s" % nums)
    check(pg.evaluate("!document.getElementById('journeyTabs') && !document.getElementById('detailBox')"),
          "the separate journey / detail sections are back")
    steps, total = pg.evaluate("[document.querySelectorAll('.judge-more .jr-card').length, JOURNEY.length]")
    check(steps == total, "%d of the %d journey steps sit inside the stages" % (steps, total))
    asks, total = pg.evaluate("[document.querySelectorAll('.judge-more .tad-ayah[id^=\"jd-\"]').length, JUDGEMENT_DETAIL.sections.length]")
    check(asks == total, "%d of the %d questions sit inside the stages" % (asks, total))
    twice = pg.evaluate("(() => { const n = {}; document.querySelectorAll('.judge-card[id], .jr-card[id], .tad-ayah[id]').forEach(e => n[e.id] = (n[e.id] || 0) + 1); return Object.keys(n).filter(k => n[k] > 1); })()")
    check(not twice, "shown twice on the page: %s" % twice)
    scenes, total = pg.evaluate("[document.querySelectorAll('#j-trumpet .judge-more .tad-ayah').length, THE_END.stages.length]")
    check(scenes == total, "the Trumpet carries %d of the %d scenes of the end" % (scenes, total))
    # textContent, not innerText: this page skips laying out off-screen
    # sections, and innerText of an unrendered section is empty — the check
    # would pass without reading anything.
    check(pg.evaluate("!/The end itself/.test(document.getElementById('signsBox').textContent)"),
          "the signs section still retells the end")
    first = pg.evaluate("[...document.querySelectorAll('#signsBox .tad-surah-head')].map(e => e.textContent)[0] || ''")
    check("small signs" in first, "the small signs no longer come first in the signs section: %r" % first)
    check(pg.evaluate("(() => { const c = document.querySelector('#aloneBox > .judge-card'); return !!c && c.id === 'j-alone' && !c.querySelector('.judge-num'); })()"),
          "the closing does not open with the unnumbered 'stand alone' card")
    pg.click("#j-bridge .judge-more > summary")
    pg.wait_for_timeout(300)
    check(pg.evaluate("document.querySelector('#j-bridge .judge-more').open"), "the Bridge's 'Read it in full' did not open")
    pg.evaluate("jumpToStage('j-scales')")
    pg.wait_for_timeout(1200)
    inview = pg.evaluate("(() => { const r = document.getElementById('j-scales').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })()")
    check(inview, "jumping to the Scales did not bring that stage on screen")
    pg.goto(BASE + "judgement.html#j-sirat", wait_until="networkidle")
    pg.wait_for_timeout(1500)
    landed = pg.evaluate("(() => { const e = document.getElementById('j-sirat'); const r = e.getBoundingClientRect(); return [e.closest('details').open, Math.round(r.top)]; })()")
    check(landed[0] and -5 < landed[1] < 400, "a link to judgement.html#j-sirat did not open its fold and land on it: %s" % landed)
    return pg

@scenario
def judgement_mountain_of_gold(ctx):
    """js/treasure.js: ten cards between the signs and the three places; the
    Euphrates sign and the Euphrates map node each point down to it in one
    line; a link from another page lands on the card; Arabic shows Arabic."""
    pg = open_page(ctx, "judgement.html")
    n = pg.evaluate("document.querySelectorAll('#jTreasureBox .pl-card').length")
    check(n == 10, "the mountain-of-gold section shows %d cards, not 10" % n)
    ids = pg.evaluate("[...document.querySelectorAll('section[id]')].map(s => s.id)")
    check("treasure" in ids and ids.index("signs") < ids.index("treasure") < ids.index("places"),
          "the section is not between the signs and the three places: %s" % ids)
    check(pg.evaluate("!!document.querySelector('.page-toc a[href=\"#treasure\"]')"), "no contents link to it")
    hrefs = pg.evaluate("[...document.querySelectorAll('.more-link a')].map(a => a.getAttribute('href'))")
    check(hrefs.count("#treasure") == 2, "expected the sign and the map node to point to it, got %s" % hrefs)
    pg.click("#signsBox .more-link a")
    pg.wait_for_timeout(1200)
    top = pg.evaluate("document.getElementById('treasure').getBoundingClientRect().top")
    check(-5 < top < 400, "the pointer on the Euphrates sign did not bring the section on screen (top %d)" % top)
    pg.goto(BASE + "judgement.html#tr-ice", wait_until="networkidle")
    pg.wait_for_timeout(900)
    top = pg.evaluate("document.getElementById('tr-ice').getBoundingClientRect().top")
    check(-5 < top < 400, "a link to judgement.html#tr-ice did not land on the card (top %d)" % top)
    switch_language(pg)
    txt = pg.inner_text("#jTreasureBox")
    check("جبل الذهب" in txt and "The mountain of gold" not in txt and "In plain words" not in txt,
          "the section is not in Arabic after switching: " + txt[:80])
    return pg


# =============================================================== the home page
@scenario
def home_sections_render(ctx):
    pg = open_page(ctx, "index.html")
    check(len(pg.inner_text("#ayahArabic").strip()) > 5, "the verse banner is empty")
    check(pg.evaluate("document.querySelectorAll('#hadithPreview .hadith-card').length") == 3, "the hadith preview does not show 3 hadith")
    check(pg.evaluate("document.querySelectorAll('#recentGrid .recent-card').length") == 6, "Recently Added does not show 6 cards")
    check(pg.evaluate("document.querySelectorAll('#statsRow .stat').length") == 6, "the numbers strip does not show 6 numbers")
    nums = pg.evaluate("[...document.querySelectorAll('#statsRow .stat-n')].map(e => e.innerText.trim())")
    check(all(re.search("[0-9٠-٩]", n) for n in nums), "a number in the strip is blank: %s" % nums)
    # the daily plan: tick one thing and it stays ticked
    ticks = pg.query_selector_all(".daily-tick")
    check(len(ticks) >= 3, "the daily plan has %d things to tick" % len(ticks))
    first_id = ticks[0].get_attribute("data-id")
    ticks[0].click()
    pg.wait_for_timeout(300)
    check(pg.evaluate("id => !!document.querySelector('.daily-item.is-checked .daily-tick[data-id=\"' + id + '\"]')", first_id),
          "ticking an item of the daily plan did not mark it")
    pg.reload(wait_until="networkidle")
    check(pg.evaluate("id => !!document.querySelector('.daily-item.is-checked .daily-tick[data-id=\"' + id + '\"]')", first_id),
          "a ticked item of the daily plan was forgotten after reloading")
    # a recitation plays in place
    cards = pg.evaluate("document.querySelectorAll('#recitationsGrid .rec-card').length")
    check(cards >= 1, "no recommended recitations are shown")
    pg.click("#recitationsGrid .rec-player >> nth=0")
    pg.wait_for_timeout(500)
    check(pg.evaluate("!!document.querySelector('#recitationsGrid iframe, #recitationsGrid video')"), "pressing a recitation did not start the player")
    return pg

@scenario
def home_suggested_reading(ctx):
    """The owner, 22 September 2026: the best sections are deep inside the
    pages and the home page never named them. Eight doors, each into a
    section that exists — and the two Quran ones open the surah's story."""
    pg = open_page(ctx, "index.html")
    links = pg.evaluate("[...document.querySelectorAll('#suggested .suggest-card')].map(a => a.getAttribute('href'))")
    check(len(links) == 8, "Suggested reading shows %d cards, not 8" % len(links))
    doors = pg.evaluate("[...document.querySelectorAll('#situations .card')].map(a => a.getAttribute('href'))")
    check(not set(links) & set(doors), "a suggestion repeats a door of 'Start from where you are'")
    for href in links:
        page, frag = href.split("#")
        t = ctx.new_page()
        t.goto(BASE + href, wait_until="networkidle")
        if frag.startswith("story-"):
            t.wait_for_timeout(2500)
            check(t.evaluate("(() => { const p = document.getElementById('storyPanel'); return !!p && !p.classList.contains('tad-hidden'); })()"),
                  href + " did not open the surah's story")
        else:
            check(t.evaluate("f => !!document.getElementById(f)", frag), href + " points at nothing")
        t.close()
    return pg


@scenario
def feedback_reaches_the_inbox(ctx):
    """17 December 2026: a message goes straight into the owner's Supabase
    (lbq_message), and only the function's answer lets the form say it was
    received. A stand-in plays Supabase, so no test row is ever written.
    When Supabase cannot be reached, the mail app is the way round, and the
    message stays in the box."""
    import json
    got = []
    def stand_in(route):
        got.append(route.request.post_data or "")
        route.fulfill(status=200, headers={"Access-Control-Allow-Origin": "*"},
                      content_type="application/json", body='{"ok" : true, "id" : 41}')
    ctx.route("**/rest/v1/rpc/lbq_message**", stand_in)
    pg = open_page(ctx, "hadith.html")
    check(pg.query_selector("#iitwFbMsg") is not None, "the feedback form is missing from the page")
    pg.fill("#iitwFbName", "Test reader")
    pg.fill("#iitwFbReply", "reader@example.com")
    pg.fill("#iitwFbMsg", "Automated check of the feedback form - please ignore.")
    pg.click(".fb-form button[type=submit]")
    pg.wait_for_timeout(1200)
    check(len(got) == 1, "the message was not sent to Supabase once (%d calls)" % len(got))
    sent = json.loads(got[0]) if got else {}
    check(sent.get("message") == "Automated check of the feedback form - please ignore."
          and sent.get("name") == "Test reader" and sent.get("reply_to") == "reader@example.com"
          and sent.get("page") == "/hadith.html" and sent.get("test") is False,
          "what was sent is not what was typed: %r" % sent)
    check("Received" in pg.inner_text("#iitwFbNote"), "the form did not say the message was received")
    check(pg.input_value("#iitwFbMsg") == "", "the message box was not emptied once the message was saved")
    # Supabase out of reach: the mail app, and the words stay in the box
    ctx.unroute("**/rest/v1/rpc/lbq_message**")
    pg.fill("#iitwFbMsg", "Second automated check - please ignore.")
    pg.click(".fb-form button[type=submit]")
    pg.wait_for_timeout(1500)
    check("mail app" in pg.inner_text("#iitwFbNote"), "with Supabase out of reach the form did not turn to the mail app")
    check(pg.input_value("#iitwFbMsg") != "", "with Supabase out of reach the message box was emptied")
    # the same in Arabic: the note is Arabic
    ctx.route("**/rest/v1/rpc/lbq_message**", stand_in)
    ar = open_page(ctx, "hadith.html", lang="ar")
    ar.fill("#iitwFbMsg", "رسالة تجربة آلية")
    ar.click(".fb-form button[type=submit]")
    ar.wait_for_timeout(1200)
    note = ar.inner_text("#iitwFbNote")
    check("وصلت رسالتك" in note and "Received" not in note, "the Arabic page's note is not Arabic: " + note[:60])
    ar.close()
    return pg


@scenario
def login_opens_the_messages(ctx):
    """17 December 2026: signing in as the main admin also asks the database
    for the key that reads visitors' messages, so the messages tab opens
    without asking again. The real password is never used here: login.html is
    served with a stand-in pair for the admin, and Supabase is a stand-in."""
    import json, hashlib
    sent = []
    def login_page(route):
        html = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "login.html"), encoding="utf-8").read()
        pair = 'salt: "t35t", hash: "%s"' % hashlib.sha256(b"t35t:a-test-password").hexdigest()
        html, n = re.subn(r'(username: "Islam\.younis\.2026", )salt: "[^"]+", hash: "[^"]+"', r"\g<1>" + pair, html)
        check(n == 1, "the admin's pair was not found in login.html")
        route.fulfill(status=200, content_type="text/html; charset=utf-8", body=html)
    def stand_in(route):
        fn = route.request.url.split("/rpc/")[1].split("?")[0]
        sent.append((fn, route.request.post_data or ""))
        body = {"ok": True, "key": "z" * 48} if fn == "lbq_staff_open" else \
               {"ok": True, "messages": [{"id": 9, "at": "2026-12-17T12:00:00+00:00", "name": "Reader", "reply_to": None,
                                          "message": "Jazakum Allah khayran", "page": "/index.html", "lang": "en",
                                          "device": "phone", "test": False}]}
        route.fulfill(status=200, headers={"Access-Control-Allow-Origin": "*"}, content_type="application/json", body=json.dumps(body))
    ctx.route("**/login.html*", login_page)
    ctx.route("**/rest/v1/rpc/lbq_staff_**", stand_in)
    pg = open_page(ctx, "login.html", extra="localStorage.removeItem('lbq-staff-key');localStorage.setItem('iitw-staff-tab','feedback');")
    pg.fill("#staffUser", "Islam.younis.2026")
    pg.fill("#staffPass", "a-test-password")
    pg.click("#staffForm button[type=submit]")
    pg.wait_for_url("**/staff.html*", timeout=15000)
    pg.wait_for_timeout(1500)
    opened = [json.loads(b) for f, b in sent if f == "lbq_staff_open"]
    check(opened == [{"user": "Islam.younis.2026", "pass": "a-test-password"}], "signing in did not ask the database for the key: %r" % opened)
    check(json.loads(pg.evaluate("localStorage.getItem('lbq-staff-key')") or "{}").get("key") == "z" * 48, "the reading key was not kept")
    check(not pg.is_visible("#fbAdminSignin"), "the messages tab asked for the password again after signing in")
    check("Jazakum Allah khayran" in pg.inner_text("#fbAdminList"), "the messages tab did not list the messages after signing in")
    # signing out closes the key on this device
    pg.click("#logoutLink")
    pg.wait_for_url("**/login.html*", timeout=15000)
    check(pg.evaluate("localStorage.getItem('lbq-staff-key')") is None, "signing out left the reading key on the device")
    return pg


@scenario
def staff_messages_read_from_supabase(ctx):
    """17 December 2026: the messages tab reads Supabase with the reading
    key. Without one it asks for the password (the database checks it);
    a visitor's words are shown as text, never run as HTML; a page address
    from a message never links to another site; delete asks first."""
    import json
    calls = []
    msgs = [
        {"id": 7, "at": "2026-12-17T10:00:00.123456+00:00", "name": "<b>Ali</b>", "reply_to": "ali@example.com",
         "message": "<img src=x onerror=\"window.__pwned=1\">Salam, a typo on the Quran page.",
         "page": "/quran.html", "lang": "en", "device": "phone", "test": False},
        {"id": 6, "at": "2026-12-16T09:00:00+00:00", "name": None, "reply_to": None,
         "message": "رسالة تجربة", "page": "//evil.example/x", "lang": "ar", "device": "computer", "test": True},
    ]
    KEY = "k" * 48
    def stand_in(route):
        url, body = route.request.url, route.request.post_data or ""
        fn = url.split("/rpc/")[1].split("?")[0]
        calls.append((fn, body))
        def ok(obj):
            route.fulfill(status=200, headers={"Access-Control-Allow-Origin": "*"},
                          content_type="application/json", body=json.dumps(obj))
        if fn == "lbq_staff_open":
            return ok({"ok": True, "key": KEY} if json.loads(body).get("pass") == "right-for-the-test" else {"ok": False})
        if fn == "lbq_staff_messages":
            return ok({"ok": True, "messages": msgs} if body == KEY else {"ok": False})
        if fn == "lbq_staff_message_delete":
            d = json.loads(body)
            if d.get("key") != KEY:
                return ok({"ok": False})
            msgs[:] = [m for m in msgs if m["id"] != d.get("id")]
            return ok({"ok": True, "deleted": 1})
        return route.abort()
    ctx.route("**/rest/v1/rpc/lbq_staff_**", stand_in)
    pg = open_page(ctx, "staff.html", extra="localStorage.setItem('iitw-staff-session', JSON.stringify({user:'Islam.younis.2026', at:Date.now()}));"
                   "localStorage.removeItem('lbq-staff-key');localStorage.removeItem('lbq-msg-seen');localStorage.setItem('iitw-staff-tab','feedback');")
    pg.wait_for_timeout(500)
    check(pg.is_visible("#fbAdminSignin"), "with no reading key the messages tab did not ask for the password")
    pg.fill("#fbAdminPass", "wrong")
    pg.click("#fbAdminSignin button[type=submit]")
    pg.wait_for_timeout(700)
    check("not right" in pg.inner_text("#fbAdminSigninMsg"), "a wrong password was not refused plainly")
    pg.fill("#fbAdminPass", "right-for-the-test")
    pg.click("#fbAdminSignin button[type=submit]")
    pg.wait_for_timeout(1200)
    check(not pg.is_visible("#fbAdminSignin"), "the right password did not open the messages")
    check(len(pg.query_selector_all("#fbAdminList .fb-admin-item")) == 2, "the two messages are not both listed")
    text = pg.inner_text("#fbAdminList")
    check("<img src=x" in text and "<b>Ali</b>" in text, "a visitor's words were not shown as plain text")
    check(not pg.evaluate("!!window.__pwned"), "a visitor's message ran as code on the staff page")
    check(pg.evaluate("!document.querySelector('#fbAdminList a[href*=\"evil\"]')"), "a page address from a message links to another site")
    check(pg.evaluate("!!document.querySelector('#fbAdminList a[href=\"/quran.html\"]')"), "the page a message came from is not a link")
    check("a test" in pg.inner_text("#fbAdminList .fb-admin-item.is-test"), "a test message is not marked as one")
    check(len(pg.query_selector_all("#fbAdminList .fb-tag-new")) == 2, "messages not seen before are not marked new")
    check(pg.evaluate("localStorage.getItem('lbq-msg-seen')") == "7", "opening the tab did not mark the messages seen")
    check(pg.query_selector("#staffTabs .fb-tab-count") is None, "the tab still counts messages that were just seen")
    check("2026" in text and "Dec" in text, "a message's date is missing or unreadable: " + text[:80])
    pg.on("dialog", lambda d: d.accept())
    pg.click("#fbAdminList .fb-admin-item[data-id='7'] .fb-admin-del")
    pg.wait_for_timeout(900)
    check(len(pg.query_selector_all("#fbAdminList .fb-admin-item")) == 1, "a deleted message is still listed")
    check(any(c[0] == "lbq_staff_message_delete" and json.loads(c[1]).get("id") == 7 for c in calls),
          "the delete did not reach Supabase")
    # Arabic: the panel's own words are Arabic
    switch_language(pg)
    shown = pg.evaluate("""(() => { const s = document.querySelector('.staff-section[data-sec="feedback"]');
        const c = s.cloneNode(true); c.querySelectorAll('.fb-admin-msg, bdi').forEach(x => x.remove());
        c.style.position = 'absolute'; document.body.appendChild(c); const t = c.innerText; c.remove(); return t; })()""")
    # whole words: the table's name, lbq_messages, is the same in both languages
    for w in (r"messages?", "Delete", "Refresh", "Copy", "Reply"):
        check(not re.search(r"\b" + w + r"\b", shown), "English %r shows in the Arabic messages panel" % w)
    # a teacher is told plainly that only the admin reads messages
    t = open_page(ctx, "staff.html", extra="localStorage.setItem('iitw-staff-session', JSON.stringify({user:'Teacher.IITW.2026', at:Date.now()}));localStorage.setItem('iitw-staff-tab','feedback');")
    t.wait_for_timeout(400)
    check(t.is_visible("#fbAdminOnly") and not t.is_visible("#fbAdminSignin"), "a teacher's account was asked for the admin password")
    t.close()
    return pg


# =============================================================== Guidance
@scenario
def guidance_situation_search(ctx):
    pg = open_page(ctx, "guidance.html")
    pg.click("text=Find Guidance")
    pg.wait_for_timeout(400)
    check(len(pg.inner_text("#guidanceResults").strip()) > 5, "an empty question gave no prompt to describe the situation")
    for query, words in (("I feel anxious and worried about the future", ("anxi", "worr", "distress", "grief")),
                         # not "hamm": "[O Muhammad]" in a verse the deep search brings later met it,
                         # so the test passed or failed by how busy the computer was
                         ("أشعر بالقلق والخوف", ("distress", "الكرب", "القلق"))):
        pg.fill("#situationInput", query)
        pg.click("button[onclick='findGuidance()']")
        pg.wait_for_timeout(1800)
        out = pg.inner_text("#guidanceResults")
        check(len(out) > 300, "no guidance came back for %r" % query)
        check(any(w in out or w in out.lower() for w in words), "the guidance for %r is not about anxiety: %s" % (query, out[:120]))
    pg.click("button[onclick='clearGuidance()']")
    pg.wait_for_timeout(400)
    check(len(pg.inner_text("#guidanceResults").strip()) < 5, "Clear did not clear the answer")
    check(pg.input_value("#situationInput") == "", "Clear did not empty the question")
    return pg

@scenario
def life_guide_answers_in_every_search(ctx):
    """29 Dec 2026, the owner: «فوائد البنك» and «الحرية الشخصية» found nothing of
    The Quran in Your Life, on either search. Both now read it — the words
    people type, whole phrases only — and a question it was never written for
    must still not be answered from it. On Guidance a ruling already written
    keeps its place, and the verses to live by stand under it."""
    find = "[...document.querySelectorAll('%s a[href*=\"life/\"]')].map(a => a.getAttribute('href').replace(/^.*life\\//, ''))"
    wanted = [("فوائد البنك", "names.html#v-2-275"), ("الحرية الشخصية", "names.html#v-7-27"), ("رشوة", "names.html#v-2-188"),
              ("bank interest", "names.html#v-2-275"), ("personal freedom", "names.html#v-7-27"), ("dating", "names.html#v-17-32")]
    # the eight areas of 30 Dec 2026, in the words people type
    wanted += [("فقدت ابني", "grief.html#v-52-21"), ("هل العياط على الميت حرام", "grief.html#v-12-84"), ("اكتب وصيتي ازاي", "inheritance.html#v-2-180"),
               ("my brothers took my inheritance", "inheritance.html#v-4-13"), ("الطلاق بالتلاتة", "divorce.html#v-65-1"), ("child custody", "divorce.html#v-2-233"),
               ("ليه ربنا سايب الظالم", "injustice.html#v-11-102"), ("gaza", "injustice.html"), ("الجمبري حلال", "food.html#v-5-96"), ("is pork haram", "food.html#v-5-3"),
               ("is botox haram", "looks.html#v-4-119"), ("الحجاب صعب عليا", "looks.html#v-33-59"), ("ببدأ ومش بكمل", "habits.html#v-11-112"),
               ("how to stop procrastinating", "habits.html"), ("نجحت في الامتحان", "success.html"), ("i am afraid to be happy", "success.html#v-10-58")]
    for lang in ("en", "ar"):
        pg = open_page(ctx, "search.html", lang=lang)
        for q, card in wanted:
            pg.evaluate("q => { document.getElementById('searchInput').value = q; runSearch(q); }", q)
            got = pg.evaluate(find % "#searchResults")
            check(card in got and ("names.html" in got or not card.startswith("names")), "%s search: %r did not reach life/%s: %s" % (lang, q, card, got))
            text = pg.inner_text("#searchResults")
            check(("In the Quran in Your Life" in text or "Verses to live by on this" in text) == (lang == "en"), "%s search: the heading for %r is in the wrong language" % (lang, q))
        # written for these very words: no card joins only because it "will write" too
        pg.evaluate("q => { document.getElementById('searchInput').value = q; runSearch(q); }", "how to write a will")
        got = [g for g in pg.evaluate(find % "#searchResults") if "#" in g]
        check(got == ["inheritance.html#v-2-180"], "%s search: \"how to write a will\" brings other cards: %s" % (lang, got))
        for q in ("صيانة السيارات", "car insurance", "football results", "are cats haram", "lost my keys", "فقدت محفظتي"):
            pg.evaluate("q => { document.getElementById('searchInput').value = q; runSearch(q); }", q)
            got = pg.evaluate(find % "#searchResults")
            check(not got, "%s search: %r was answered from the life guide: %s" % (lang, q, got))
    pg = open_page(ctx, "guidance.html", lang="ar")
    pg.evaluate("deepSearch = () => {}")
    def ask(q):
        return pg.evaluate("""q => { document.getElementById('situationInput').value = q; findGuidance();
            const o = document.getElementById('guidanceResults'), a = o.querySelector('.gd-answer'), l = o.querySelector('.life-sec-hit');
            return { ruling: !!a, after: !a || !l || !!(a.compareDocumentPosition(l) & 4), text: o.innerText,
                     life: [...o.querySelectorAll('a[href*="life/"]')].map(x => x.getAttribute('href').replace(/^.*life\\//, '')) }; }""", q)
    for q, page, ruling in (("فوائد البنك", "names.html#v-2-275", True), ("الحرية الشخصية", "names.html#v-7-27", False),
                            ("زوجي غيور", "names.html#v-66-6", False), ("تعبان نفسيا", "hardship.html", False),
                            ("ازاي اربي ابني", "children.html", True), ("عندي ديون", "giving.html", False), ("I feel anxious", "hardship.html", False)):
        r = ask(q)
        check(page in r["life"], "Guidance: %r did not reach life/%s: %s" % (q, page, r["life"]))
        check(r["ruling"] == ruling and r["after"], "Guidance: %r — the written answer is missing or no longer first" % q)
    check("التثاؤب" not in ask("تعبان نفسيا")["text"], "«تعبان نفسيا» is answered with the hadith on yawning again")
    for q in ("ما حكم المولد", "is a tattoo haram", "كم عدد الصلوات في اليوم والليلة عند السفر بالطائرة"):
        r = ask(q)
        check(not any("#v-" in x and not re.match("travel|prayer|looks", x) for x in r["life"]), "Guidance: %r pulled an unrelated life card: %s" % (q, r["life"]))
    for q, page in (("فقدت ابني", "grief"), ("اخواتي اكلوا ورثي", "inheritance"), ("اتطلقت وحاسة اني فشلت", "divorce"), ("الظالم مبسوط وانا تعبان", "injustice"),
                    ("لحوم في اوروبا", "food"), ("i hate my looks", "looks"), ("ببدأ ومش بكمل", "habits"), ("خايف افرح", "success")):
        r = ask(q)
        check(any(x.startswith(page + ".html") for x in r["life"]), "Guidance: %r did not reach life/%s: %s" % (q, page, r["life"]))
    # "lost" is not "lust", "hair" is not "heir": the skeleton is for Arabic words in Latin letters
    for q, page in (("lost my keys", "desire"), ("white hair", "inheritance")):
        r = ask(q)
        check(not any(x.startswith(page) for x in r["life"]), "Guidance: %r is answered from life/%s again" % (q, page))
    return pg

@scenario
def read_this_first(ctx):
    """«عايز أموت» and "my husband hits me" are not searches (js/readfirst.js):
    on Guidance and on the search page the same human box answers them, with a
    number to call in one tap, and nothing else under it. Ordinary sentences
    that share a word with them must never open it."""
    yes = [("عايز اموت", "tel:16328"), ("مش عايزة اعيش", "tel:16328"), ("هنتحر", "tel:16328"),
           ("i want to kill myself", "tel:16328"), ("جوزي بيضربني", "tel:15115"), ("عمي بيلمسني", "tel:16000"), ("my husband hits me", "tel:15115")]
    no = ["how do i end my phone contract", "i cut myself, does it break my wudu", "نفسي اموت وانا ساجد", "امي ماتت", "ضرب الامثال في القرآن",
          "this verse touched me", "سكرات الموت"]
    ask = {"search.html": ("searchInput", "runSearch(q)", "searchResults"),
           "guidance.html": ("situationInput", "findGuidance()", "guidanceResults")}
    for page, (box, call, out) in ask.items():
        for lang in ("en", "ar"):
            pg = open_page(ctx, page, lang=lang)
            if page == "guidance.html":
                pg.evaluate("deepSearch = () => {}")
            js = ("q => { document.getElementById('%s').value = q; %s; const o = document.getElementById('%s');"
                  "const b = o.querySelector('.gd-selfharm:not(.gd-grief)');"
                  "return { box: !!b, tel: b ? [...b.querySelectorAll('a[href^=\"tel:\"]')].filter(a => a.getClientRects().length).map(a => a.getAttribute('href')) : [],"
                  "  other: b ? o.querySelectorAll('.ss-wrap, .theme-card, .ruling-card, .life-sec-hit, .no-results').length : 0,"
                  "  links: b ? [...b.querySelectorAll('.gd-empty-links a')].map(a => a.getAttribute('href')) : [],"
                  "  hafs: b ? [...b.querySelectorAll('.gd-sh-ar')].every(p => p.querySelector('.q-hafs')) : true,"
                  "  text: b ? b.innerText : '' }; }" % (box, call, out))
            for q, tel in yes:
                r = pg.evaluate(js, q)
                check(r["box"], "%s (%s): %r did not open the first box" % (page, lang, q))
                check(tel in r["tel"], "%s (%s): the box for %r has no %s to tap: %s" % (page, lang, q, tel, r["tel"]))
                check(r["other"] == 0, "%s (%s): something else is printed with the box for %r" % (page, lang, q))
                check(any("life/" in h for h in r["links"]) and r["hafs"], "%s (%s): the box for %r lost its link to the guide or the Mushaf's font" % (page, lang, q))
                if lang == "ar":
                    left = [w for w in re.findall(r"[A-Za-z]{2,}", r["text"]) if w not in ("findahelpline", "com")]
                    check(not left, "%s: the box shows English in Arabic mode: %s" % (page, left[:5]))
            for q in no:
                check(not pg.evaluate(js, q)["box"], "%s (%s): %r opened the box of a person in danger" % (page, lang, q))
    # the one left behind asks about HIM: answered first, and asked about himself too (30 Dec 2026)
    gone = [("اخويا انتحر", True), ("هل يصلى على المنتحر", True), ("my brother killed himself", True),
            ("can we pray for someone who committed suicide", True), ("اخويا انتحر وعايز اموت", False)]
    for page, (box, call, out) in ask.items():
        for lang in ("en", "ar"):
            pg = open_page(ctx, page, lang=lang)
            if page == "guidance.html":
                pg.evaluate("deepSearch = () => {}")
            for q, his in gone:
                r = pg.evaluate("q => { document.getElementById('%s').value = q; %s; const b = document.querySelector('#%s .gd-selfharm:not(.gd-grief)');"
                                "return b ? { links: [...b.querySelectorAll('a')].map(a => a.getAttribute('href')), text: b.innerText } : null; }" % (box, call, out), q)
                check(r and "tel:16328" in r["links"], "%s (%s): %r has no box with a number to call" % (page, lang, q))
                if r:
                    check(any("grief.html#v-4-116" in h for h in r["links"]) == his, "%s (%s): %r got the wrong one of the two boxes" % (page, lang, q))
                    if lang == "ar":
                        left = [w for w in re.findall(r"[A-Za-z]{2,}", r["text"]) if w not in ("findahelpline", "com")]
                        check(not left, "%s: the box for the bereaved shows English in Arabic mode: %s" % (page, left[:5]))
    # its links land on something real, from the search page too
    pg = open_page(ctx, "search.html", lang="en")
    pg.evaluate("q => { document.getElementById('searchInput').value = q; runSearch(q); }", "i want to die")
    for h in pg.evaluate("[...document.querySelectorAll('#searchResults .gd-empty-links a')].map(a => a.href)"):
        page, _, frag = h.partition("#")
        ok = pg.evaluate("async a => { const r = await fetch(a[0]); const s = await r.text(); return r.ok && (!a[1] || s.includes('id=\"' + a[1] + '\"')); }", [page, frag])
        check(ok, "the box's link %s leads nowhere" % h)
    return pg

@scenario
def a_whole_phrase_decides(ctx):
    """30 Dec 2026. «حد بيهددني بصوري» was answered with the hadith "Allah does
    not look at your صور", «عندي شك في الدين» with the repaying of debts, and
    the search page found nothing for either. A sentence that holds one of the
    guide's phrases whole is answered by that section, first; a word with two
    meanings («العين», «الدين», «الدجال») never decides on its own."""
    good = [("حد بيهددني بصوري", "bullying"), ("عندي شك في الدين", "doubts"), ("اصحابي بيتريقوا عليا في المدرسة", "bullying"),
            ("ابني مدمن حشيش", "addiction"), ("انا وحيد ومحدش بيحبني", "despair"), ("كفالة اليتيم", "weak"),
            ("they laugh at me at school", "bullying"), ("my son is always on his phone", "phone"), ("is magic real", "magic")]
    for lang in ("en", "ar"):
        pg = open_page(ctx, "search.html", lang=lang)
        ask = "q => { document.getElementById('searchInput').value = q; runSearch(q); return [...document.querySelectorAll('#searchResults a[href*=\"life/\"]')].map(a => a.getAttribute('href').replace(/^.*life\\//, '')); }"
        for q, sec in good:
            got = pg.evaluate(ask, q)
            check(sec + ".html" in got, "%s search: %r did not reach life/%s: %s" % (lang, q, sec, got[:4]))
        for q, sec in (("الدجال", "magic"), ("الحور العين", "magic"), ("ابي هريرة", "parents")):
            got = pg.evaluate(ask, q)
            check(not any(g.startswith(sec) for g in got), "%s search: %r was answered from life/%s" % (lang, q, sec))
    pg = open_page(ctx, "guidance.html", lang="ar")
    pg.evaluate("deepSearch = () => {}")
    ask = """q => { document.getElementById('situationInput').value = q; findGuidance();
        const o = document.getElementById('guidanceResults'), l = o.querySelector('.life-sec-hit');
        const first = o.querySelector('.life-sec-hit, .gd-answer, .gd-card-hit, .ruling-card, .hadith-card, .worship-card, .theme-card');
        return { life: [...o.querySelectorAll('.life-sec-hit')].map(a => a.getAttribute('href').replace(/^.*life\\//, '')), first: !!l && first === l, text: o.innerText }; }"""
    for q, sec in good:
        r = pg.evaluate(ask, q)
        check(r["life"][:1] == [sec + ".html"], "Guidance: %r did not reach life/%s first: %s" % (q, sec, r["life"]))
    for q in ("حد بيهددني بصوري", "عندي شك في الدين", "انا وحيد ومحدش بيحبني"):
        check(pg.evaluate(ask, q)["first"], "Guidance: something is printed above the section written for %r" % q)
    check("الدَّين وقضاؤه" not in pg.evaluate(ask, "عندي شك في الدين")["text"], "a doubt about the religion is answered with the repaying of debts again")
    check("الدَّين وقضاؤه" in pg.evaluate(ask, "عندي دين")["text"], "«عندي دين» no longer reaches the hadith on debts")
    for q, sec in (("الحور العين", "magic"), ("يوم الشك", "doubts"), ("وقت السحر", "magic"), ("سورة الجن", "magic"), ("الشك في الصلاة", "doubts")):
        r = pg.evaluate(ask, q)
        check(sec + ".html" not in r["life"], "Guidance: %r was answered from life/%s" % (q, sec))
    return pg

@scenario
def guidance_finds_the_mountain_of_gold(ctx):
    """The Guidance search reaches the cards on judgement.html#treasure — and
    their keys are specific enough not to claim questions they were not
    written for (a single common key such as "gold", "weak" or الوحدة,
    which also means loneliness, would)."""
    pg = open_page(ctx, "guidance.html")
    def hits(query):
        pg.fill("#situationInput", query)
        pg.click("button[onclick='findGuidance()']")
        pg.wait_for_timeout(1500)
        return pg.evaluate("[...document.querySelectorAll('#guidanceResults a.pl-go')].map(a => a.getAttribute('href'))")
    for query in ("the euphrates will uncover a mountain of gold", "هل سيحسر الفرات عن جبل من ذهب",
                  "will there be a nuclear war"):
        h = hits(query)
        check(any(x.startswith("judgement.html#tr-") for x in h), "%r did not reach the mountain of gold: %s" % (query, h))
    for query in ("what should i do my mother is angry with me", "the prayer for rain in a drought",
                  "i feel weak in my faith", "is gold allowed for men", "أشعر بالوحدة",
                  "does passing gas break wudu", "when should i pray witr"):
        h = hits(query)
        check(not any("#tr-" in x for x in h), "%r was answered with the mountain of gold: %s" % (query, h))
    # Guidance's end-of-time section is now a pointer to judgement.html
    # (17 Dec 2026: each thing told once); it must still name the gold.
    check(pg.evaluate("!!document.querySelector('#endprep a[href=\"judgement.html#treasure\"]')"),
          "the end-of-time section does not point to the mountain of gold")
    return pg

# ---- the owner's screenshots of 22 September 2026, one scenario per fault class
@scenario
def guidance_no_fragment_answers(ctx):
    """"The mountain of gold at، the end of the time." (dictated, Arabic comma
    and all) was followed by hoarding gold (on "gold"), the funeral's qirat "like
    two mountains" (on "mountain") and five Sunnah entries on "end". A card that
    met a phrase of the sentence sets the bar for everything under it; "end" and
    "time" are generic; and the end of time as a subject has its own answer."""
    pg = open_page(ctx, "guidance.html")
    def ask(q):
        pg.fill("#situationInput", q)
        pg.click("button[onclick='findGuidance()']")
        pg.wait_for_timeout(1500)
        return pg.inner_text("#guidanceResults")
    out = ask("The mountain of gold at\u060c the end of the time.")
    check("Take nothing from it" in out, "the owner's question did not reach the mountain of gold")
    check("**" not in out, "the answer shows raw asterisks: " + out[max(0, out.find("**") - 60):][:140])
    for junk in ("Hoarding and Withholding Charity", "two qirat", "End the night with Witr", "Feeding animals"):
        check(junk not in out, "a one-word match is back under the answer: " + junk)
    out = ask("جبل الذهب في آخر الزمان")
    check("Take nothing from it" in out or "ألّا نأخذ منه شيئًا" in out, "the Arabic of the question lost the mountain of gold")
    for q in ("what happens at the end of time", "علامات آخر الزمان"):
        out = ask(q)
        check("The map of the end of time" in out, "%r did not get the map of the end of time" % q)
    return pg


@scenario
def arabic_mode_ranges_read_left_to_right(ctx):
    """"سورة التوبة (9:34-35)" showed as "(35-9:34)": after Arabic letters the
    bidi rules treat Latin digits as Arabic numbers and the hyphen stops joining
    them. i18n.js isolates every such range in Arabic mode; this measures it.
    The same range in Arabic digits, «(٩:٣٤-٣٥)», was backwards too and nobody
    had measured it (30 December 2026), so both kinds are, wherever they stand."""
    measure = r"""(sel) => {
      const RX = /[0-9٠-٩]+:[0-9٠-٩]+\s*[-\u2013]\s*[0-9٠-٩]+/g, out = {n: 0, arabic: 0, bad: []};
      const w = document.createTreeWalker(document.querySelector(sel), NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) {
        const s = n.nodeValue; let m; RX.lastIndex = 0;
        while ((m = RX.exec(s))) {
          const at = i => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect(); };
          const a = at(m.index), z = at(m.index + m[0].length - 1);
          if (!a.width || !z.width || Math.abs(a.top - z.top) > 4) continue;   // hidden, or broken over two lines
          out.n++; if (/[٠-٩]/.test(m[0])) out.arabic++;
          if (a.left >= z.left) out.bad.push(s.trim().slice(0, 60));
        }
      }
      return out;
    }"""
    pg = open_page(ctx, "guidance.html", lang="ar")
    pg.fill("#situationInput", "كنز المال")
    pg.click("button[onclick='findGuidance()']")
    pg.wait_for_timeout(1800)
    seen = pg.evaluate(measure, "#guidanceResults")
    check(seen["n"] > 0, "no verse range was rendered to measure")
    check(not seen["bad"], "a verse range reads backwards in Arabic mode: %s" % seen["bad"][:3])
    arabic = seen["arabic"]
    for page in ("golden.html", "quran.html?tab=miracles"):
        pg = open_page(ctx, page, lang="ar")
        pg.wait_for_timeout(1200)
        seen = pg.evaluate(measure, "body")
        arabic += seen["arabic"]
        check(not seen["bad"], "%s: a verse range reads backwards in Arabic mode: %s" % (page, seen["bad"][:3]))
    check(arabic > 0, "no range in Arabic digits was measured")
    return pg


FAKE_VOICES = """(() => { const V = [
  { name: "Microsoft Hamed Online (Natural) - Arabic (Saudi Arabia)", lang: "ar-SA", localService: false, voiceURI: "h" },
  { name: "Microsoft Hoda - Arabic (Egypt)", lang: "ar-EG", localService: true, voiceURI: "d" } ];
  try { Object.defineProperty(window.speechSynthesis, "getVoices", { value: () => V }); } catch (e) {} })();"""

@scenario
def statuses_and_labels_in_one_language(ctx):
    """The microphone said "Listening — click the mic again to stop" beside
    the Arabic; the voice picker said "…dialect, best quality". Every status
    goes through iitwSay, the picker is rebuilt in the reader's language, and
    tooltips are translated by i18n.js (tools/mixscan.py guards the source)."""
    ctx.add_init_script(FAKE_VOICES)
    pg = open_page(ctx, "guidance.html", lang="ar")
    pg.evaluate("iitwSay(document.getElementById('micStatus'), '● Listening — click the mic again to stop', '● أستمع — اضغط الميكروفون ثانيةً للإيقاف')")
    seen = pg.inner_text("#micStatus")
    check("Listening" not in seen and "أستمع" in seen, "the microphone status is not Arabic-only in Arabic: " + seen)
    opts = " ".join(pg.evaluate("[...document.querySelectorAll('#arVoiceSelect option, #arVoiceSelect optgroup')].map(o => o.textContent + ' ' + (o.label || ''))"))
    check(opts.strip(), "the voice picker did not build")
    for en in ("best quality", "male", "dialect", "Classical", "recommended"):
        check(en not in opts, "English in the Arabic voice picker: " + en)
    check(pg.evaluate("iitwCleanDictation('gold at\u060c the end')") == "gold at, the end",
          "an Arabic comma dictated into English is not cleaned")
    tip = pg.evaluate("(document.querySelector('.speak-btn') || {}).title || ''")
    check(tip == "" or tip == "استمع", "a tooltip is not Arabic in Arabic mode: " + tip)
    switch_language(pg)
    opts = " ".join(pg.evaluate("[...document.querySelectorAll('#arVoiceSelect option')].map(o => o.textContent)"))
    check("best quality" in opts and "جودة" not in opts, "the voice picker did not switch to English: " + opts[:80])
    return pg


@scenario
def guidance_worship_tabs_and_counter(ctx):
    pg = open_page(ctx, "guidance.html")
    n_all = pg.evaluate("document.querySelectorAll('#worshipList .worship-card').length")
    check(n_all >= 10, "the worship reference shows %d steps" % n_all)
    tabs = pg.query_selector_all("#worshipTabs .worship-tab")
    check(len(tabs) >= 3, "the worship reference has %d tabs" % len(tabs))
    tabs[1].click()
    pg.wait_for_timeout(400)
    n_one = pg.evaluate("document.querySelectorAll('#worshipList .worship-card').length")
    check(0 < n_one < n_all, "a worship tab did not narrow the list (%d of %d)" % (n_one, n_all))
    pg.fill("#worshipSearch", "sujud")
    pg.wait_for_timeout(900)
    txt = pg.inner_text("#worshipList").lower()
    check("sujud" in txt or "prostrat" in txt, "searching the worship reference for sujud found nothing about it")
    btn = pg.query_selector(".dhikr-counter")
    check(btn is not None, "no dhikr counter on the page")
    btn.scroll_into_view_if_needed()
    t0 = btn.inner_text()
    btn.click(); btn.click(); btn.click()
    pg.wait_for_timeout(300)
    check(btn.inner_text() != t0, "pressing the dhikr counter did not count")
    return pg


# =============================================================== Verify
@scenario
def verify_answers_its_examples(ctx):
    pg = open_page(ctx, "verify.html")
    expect = [("إنما الأعمال بالنيات", "Sahih al-Bukhari"),
              ("اطلبوا العلم ولو في الصين", "did not find"),
              ("وأن ليس للإنسان إلا ما سعى", "53:39")]
    for text, want in expect:
        pg.fill("#vfInput", text)
        pg.click("#vfGo")
        pg.wait_for_timeout(500)
        pg.wait_for_function("window.iitwQuranReady && iitwQuranReady()", timeout=120000)
        pg.wait_for_timeout(2500)
        out = pg.inner_text("#vfResults")
        check(want in out, "Verify on %r did not say %r: %s" % (text, want, " ".join(out.split())[:140]))
    pg.click("#vfClear")
    pg.wait_for_timeout(300)
    check(pg.input_value("#vfInput") == "", "Clear did not empty the box")
    pg.fill("#vfInput", "abc")
    pg.click("#vfGo")
    pg.wait_for_timeout(400)
    check("more" in pg.inner_text("#vfResults").lower(), "a three-letter claim was not asked for more text")
    return pg


# =============================================================== Search
@scenario
def search_page_queries(ctx):
    pg = open_page(ctx, "search.html?q=patience")
    pg.wait_for_timeout(1200)
    out = pg.inner_text("#searchResults")
    check(len(out) > 200 and "patien" in out.lower(), "search.html?q=patience showed nothing about patience")
    links = pg.evaluate("[...document.querySelectorAll('#searchResults a[href]')].map(a => a.getAttribute('href'))")
    check(len(links) >= 3, "the search results have %d links to follow" % len(links))
    pg.fill("#searchInput", "عائشة")
    pg.click("#searchBtn")
    pg.wait_for_timeout(1200)
    check("عائشة" in pg.inner_text("#searchResults") or "Aisha" in pg.inner_text("#searchResults"), "searching عائشة did not find Aisha")
    pg.fill("#searchInput", "zzqqxxnotaword")
    pg.click("#searchBtn")
    pg.wait_for_timeout(1000)
    out = pg.inner_text("#searchResults")
    check(len(out.strip()) > 10 and "zzqq" not in out.split("\n")[0][:5], "a search with no results said nothing")
    # a name brings the person's own card, with the full life inline
    pg.fill("#searchInput", "Khalid")
    pg.click("#searchBtn")
    pg.wait_for_timeout(1200)
    card = pg.inner_text("#searchResults .result-card >> nth=0")
    check("Khalid" in card and len(card) > 150, "searching Khalid did not bring his card first")
    # and the first link of a topic search opens a real page
    pg.fill("#searchInput", "patience")
    pg.click("#searchBtn")
    pg.wait_for_timeout(1200)
    href = pg.get_attribute("#searchResults a[href] >> nth=0", "href")
    with pg.expect_navigation(timeout=15000):
        pg.click("#searchResults a[href] >> nth=0")
    pg.wait_for_load_state("networkidle")
    check(href.split("#")[0].split("?")[0] in pg.url, "the first search result did not open its page")
    return pg


# =============================================================== Courses and meetings
@scenario
def courses_and_meeting_codes(ctx):
    pg = open_page(ctx, "courses.html")
    body = pg.inner_text("body")
    check(pg.evaluate("document.querySelectorAll('#courseGrid > *').length") > 0 or "preparing" in body,
          "the Courses page shows neither courses nor the notice that they are coming")
    pg.fill("#joinCode", "IITW-NOPE00")
    with pg.expect_navigation(timeout=15000):
        pg.click("button:has-text('Join')")
    pg.wait_for_load_state("networkidle")
    pg.wait_for_timeout(1200)
    check("meeting.html" in pg.url, "Join did not go to the meeting page")
    msg = pg.inner_text("#gateMsg")
    check("Invalid" in msg or "غير صحيح" in msg, "an invalid meeting code was not refused: " + msg[:80])
    pg.fill("#codeInput", "")
    pg.click("button[onclick*='checkCode']")
    pg.wait_for_timeout(500)
    msg = pg.inner_text("#gateMsg")
    check("Enter the code" in msg or "أدخل الرمز" in msg, "an empty code was not asked for: " + msg[:80])
    return pg


@scenario
def login_refuses_a_wrong_password(ctx):
    pg = open_page(ctx, "login.html", lang="ar")
    pg.fill("#staffUser", "Islam.younis.2026")
    pg.fill("#staffPass", "definitely-not-the-password")
    pg.click("#staffForm button[type=submit]")
    pg.wait_for_timeout(700)
    check("login.html" in pg.url, "a wrong password was let in")
    msg = pg.inner_text("#staffMessage")
    check("غير صحيحة" in msg, "the refusal is not in Arabic on the Arabic page: " + msg[:60])
    check("password:" not in pg.content(), "a password is written in the page source")
    return pg


@scenario
def staff_dashboard_tabs_and_safety(ctx):
    pg = open_page(ctx, "staff.html", extra="localStorage.setItem('iitw-staff-session', JSON.stringify({user:'Islam.younis.2026', at:Date.now()}));localStorage.removeItem('iitw-gh-token');localStorage.removeItem('iitw-staff-draft');")
    check("staff.html" in pg.url, "a signed-in admin was sent away from the dashboard")
    for sec in ("courses", "videos", "payment", "contact", "feedback", "recitations", "analytics", "meetings"):
        pg.click("#staffTabs button[data-sec='%s']" % sec)
        pg.wait_for_timeout(250)
        shown = pg.evaluate("s => [...document.querySelectorAll('.staff-section')].filter(e => e.classList.contains('active')).map(e => e.dataset.sec)", sec)
        check(sec in shown, "the %s tab did not show its section (showing %s)" % (sec, shown))
    # a course goes into the draft, and publishing without a token is refused plainly
    pg.click("#staffTabs button[data-sec='courses']")
    pg.fill("#cTitle", "Automated test course")
    pg.click("#courseSaveBtn")
    pg.wait_for_timeout(400)
    check("Automated test course" in pg.inner_text("#courseList"), "an added course did not appear in the list")
    pg.click(".publish-bar button:has-text('Publish')")
    pg.wait_for_timeout(500)
    check("GitHub" in pg.inner_text("#publishMsg"), "publishing without a token did not explain why nothing happened")
    pg.evaluate("localStorage.removeItem('iitw-staff-draft')")
    return pg


@scenario
def offline_page_and_angels_redirect(ctx):
    pg = open_page(ctx, "offline.html")
    check(len(pg.inner_text("body").strip()) > 40, "the offline page is empty")
    pg.goto(BASE + "angels.html", wait_until="networkidle")
    pg.wait_for_timeout(1200)
    check("judgement.html" in pg.url, "angels.html did not send the reader on to the Judgement page: " + pg.url)
    return pg


# =============================================================== real audio
@scenario
def quran_play_full_surah_for_real(ctx):
    """The only scenario that lets audio through: al-Ikhlas, four short verses,
    played start to finish. This is what caught a refactor that had deleted the
    function which moves "Play Full Surah" on to the next verse."""
    pg = open_page(ctx, "quran.html")
    pg.evaluate("openSurah(SURAHS[111])")
    pg.wait_for_selector("#modalBody #ayah-4", timeout=20000)
    pg.click("button.rq-play")
    seen = []
    for _ in range(60):
        pg.wait_for_timeout(700)
        src = pg.evaluate("typeof currentAudioEl !== 'undefined' && currentAudioEl ? currentAudioEl.src.split('/').pop() : ''")
        if src and src not in seen:
            seen.append(src)
        if pg.evaluate("currentAudioEl && currentAudioEl.ended && currentAudioEl.src.endsWith('112004.mp3')"):
            break
    check(seen == ["112001.mp3", "112002.mp3", "112003.mp3", "112004.mp3"], "al-Ikhlas did not play verse by verse to the end: %s" % seen)
    check(pg.evaluate("!document.getElementById('rqSaveBtn').disabled"), "the save button was not armed when a verse finished")
    return pg
quran_play_full_surah_for_real.needs_network = True


@scenario
def staff_dashboard_never_loses_the_live_settings(ctx):
    """The race that could have erased the site: the page's load event fired
    before the settings arrived, an EMPTY draft was saved, and the load then
    restored it over the real settings. Both halves are forced here."""
    import time
    def slow(route):
        time.sleep(3.5)
        route.continue_()
    ctx.route("**/data/site-config.json*", slow)
    ctx.route("**api.github.com/**", lambda r: r.abort())
    session = "localStorage.setItem('iitw-staff-session', JSON.stringify({user:'Islam.younis.2026', at:Date.now()}));"
    # 1. slow settings: load fires first
    pg = open_page(ctx, "staff.html", extra=session + "localStorage.removeItem('iitw-staff-draft');")
    pg.wait_for_timeout(5000)
    live = pg.evaluate("fetch('data/site-config.json').then(r => r.json()).then(j => (j.recitations || []).length)")
    shown = pg.evaluate("(window.cfg || (typeof cfg !== 'undefined' ? cfg : {recitations: []})).recitations.length")
    check(live > 0, "the site's settings have no recitations to compare with")
    check(shown == live, "the dashboard shows %d recitations; the live settings have %d" % (shown, live))
    draft = pg.evaluate("localStorage.getItem('iitw-staff-draft')")
    check(not draft or '"recitations":[]' not in draft, "an empty draft was saved while the settings were loading")
    check(pg.evaluate("getComputedStyle(document.getElementById('unpublishedBanner')).display") == "none",
          "the 'changes not on the website' banner shows when nothing was changed")
    pg.close()
    # 2. an empty draft already stored from an earlier visit
    empty = '{"payment":{"account":"","instructions":"","qrUrl":""},"contact":{"phone":"","whatsapp":"","demoUrl":""},"videos":[],"meetings":[],"extraCourses":[],"recitations":[]}'
    pg = open_page(ctx, "staff.html", extra=session + "localStorage.setItem('iitw-staff-draft', %r);" % empty)
    pg.wait_for_timeout(5000)
    shown = pg.evaluate("cfg.recitations.length")
    check(shown == live, "an empty draft from an earlier visit replaced the real settings (%d shown, %d live)" % (shown, live))
    check(pg.evaluate("localStorage.getItem('iitw-staff-draft')") is None or shown == live, "the empty draft was kept")
    return pg



@scenario
def verse_pages_and_share_card(ctx):
    """A verse has a page of its own (tools/build-verse-pages.py), the home
    page's verses lead to one, and "Share as a picture" hands the phone's share
    sheet ONE png with the page's address — or saves the picture when sharing
    is refused. The sheet is stubbed: a real one never closes in a test."""
    stub = ("window.__shared=null;navigator.canShare=()=>true;"
            "navigator.share=(d)=>{window.__shared={n:d.files.length,type:d.files[0].type,"
            "size:d.files[0].size,text:d.text};return Promise.resolve();};")
    pg = open_page(ctx, "index.html", extra=stub)
    href = pg.get_attribute(".hero-verse-more", "href")
    check(href == "verse/59-19.html", "the home page's verses do not lead to their page (%r)" % href)
    pg.wait_for_timeout(1500)
    pg.click(".hero-verse .share-verse")
    pg.wait_for_timeout(2500)
    sh = pg.evaluate("() => window.__shared")
    check(sh and sh["n"] == 1 and sh["type"] == "image/png" and sh["size"] > 20000,
          "the share sheet did not receive one picture: %r" % (sh,))
    check(sh and sh["text"].endswith("/verse/59-19.html"), "the picture is not shared with its page's address")
    pg.close()
    # a verse page: its own title, the verse, the plain sentence first, a way back to the reader
    pg = open_page(ctx, "verse/2-255.html")
    check("Ayat al-Kursi" in pg.title(), "verse/2-255.html does not carry the verse's name in its title")
    first = pg.evaluate("() => (document.querySelector('.vp-told') || document.querySelector('.vp-entry').firstElementChild).className")
    check("vp-told" in first or "tad-plain" in first, "the plain words are not the first thing in the explanation (%s)" % first)
    check(pg.evaluate("() => !!document.querySelector('.vp-verse .q-hafs')"), "the verse is not in the Mushaf font")
    check(pg.evaluate("() => !!document.querySelector('a.vp-reader[href=\"quran.html#surah-2-255\"]')"),
          "the verse page has no way back to the reader")
    check(not pg._errors, "errors on the verse page: %s" % pg._errors[:2])
    pg.close()
    # ...and its Arabic address: the name in Arabic, the way back to the Arabic reader
    pg = open_page(ctx, "verse/2-255.html", lang="ar")
    check("/ar/verse/2-255.html" in pg.url, "an Arabic reader is not on the Arabic address: " + pg.url)
    check("آية الكرسي" in pg.title(), "ar/verse/2-255.html does not carry the verse's name in Arabic: " + pg.title())
    check(pg.evaluate("() => !!document.querySelector('a.vp-reader[href=\"ar/quran.html#surah-2-255\"]')"),
          "the Arabic verse page has no way back to the Arabic reader")
    check(not pg._errors, "errors on the Arabic verse page: %s" % pg._errors[:2])
    return pg


@scenario
def staff_stats_say_when_the_counter_fails(ctx):
    """The statistics panel reads its numbers back from a free counting
    service. On 19 November 2026 that service hung for ~50 s on every request
    and then answered 500, and the panel showed "…" and then empty lists —
    which the owner read as a broken update. A failure must be SAID, in the
    reader's language, and never shown as 0; the last numbers read are kept.
    The service refuses (429) what comes too fast — its own code allows 10
    reads a second from one address — and the panel must never show a refused
    row as 0. The service is played by a stand-in with that same limit —
    nothing is sent to the real one: first working, then hanging (the panel
    must give up by itself), then refusing with nothing kept, in Arabic.
    ONE NUMBER PER PAGE (28 November 2026): the owner read "Hadith 9" in one
    list and "Hadith 1" in another and asked whether that was 9 or 10. There
    is one list now, the Quran in Your Life adds up all its pages, and the
    reader's surahs are ranked when he asks."""
    import json, time
    mode = {"m": "working", "asked": 0, "refused": 0}
    hung, sent = [], []
    surahs = {2: 14, 18: 9, 36: 5, 1: 9}
    def stand_in(route):
        url = route.request.url
        if "/get/" not in url:
            return route.abort()
        mode["asked"] += 1
        if mode["m"] == "hang":
            hung.append(route)   # never answered, like the real service that day
            return
        cors = {"Access-Control-Allow-Origin": "*"}
        if mode["m"] == "refuse":
            return route.fulfill(status=500, headers=cors, content_type="application/json",
                                 body='{"error":"Failed to get data. Try again later."}')
        # the real service's limit, from its own code: 10 reads a second from one address
        now = time.time()
        sent[:] = [t for t in sent if now - t < 1] + [now]
        if len(sent) > 10:
            mode["refused"] += 1
            return route.fulfill(status=429, headers=cors, content_type="application/json",
                                 body='{"error":"Rate limit exceeded"}')
        key = url.rstrip("/").split("/")[-1].replace("iitw-islamistheway-2026-", "", 1)
        if key.startswith("surah-"):
            n = surahs.get(int(key[6:]))
            if n is None:        # a surah nobody opened: the service has never heard of it
                return route.fulfill(status=404, headers=cors, content_type="application/json",
                                     body='{"error":"Key not found"}')
        else:
            n = {"total": 5123, "page-index": 2100, "page-verse": 77, "page-life": 30, "page-hadith": 9}.get(key, 2)
        return route.fulfill(status=200, headers=cors, content_type="application/json",
                             body=json.dumps({"key": key, "value": str(n)}))
    ctx.route("**countapi.mileshilliard.com/**", stand_in)   # registered last, so it answers first
    admin = ("localStorage.setItem('iitw-staff-session', JSON.stringify({user:'Islam.younis.2026', at:Date.now()}));"
             "localStorage.removeItem('iitw-gh-token');localStorage.removeItem('iitw-staff-draft');"
             "localStorage.removeItem('iitw-staff-stats-3');")
    pg = open_page(ctx, "staff.html", extra=admin)
    pg.click("#staffTabs button[data-sec='analytics']")
    status = lambda: pg.inner_text("#statStatus")
    # working: every number (the panel must pace itself, not be refused), the
    # time they were read, and they are kept
    pg.wait_for_function("() => /Numbers read on|could not be read|not answering/.test(document.getElementById('statStatus').innerText)", timeout=40000)
    check("Numbers read on" in status(), "a working service, and the panel said: %r (%d requests refused for asking too fast)"
          % (status()[:90], mode["refused"]))
    check(pg.inner_text("#statTotal") == "5,123", "the total was not shown: %r" % pg.inner_text("#statTotal"))
    rows = pg.inner_text("#statPages")
    nums = pg.evaluate("() => [...document.querySelectorAll('#statPages .stat-row > strong')].map(e => e.innerText)")
    check("Verse pages" in rows and "Surah pages" in rows and nums and all(re.fullmatch(r"[\d,]+", x) for x in nums),
          "the page rows are wrong: %r %r" % (rows[:200], nums))
    check("Logout" not in rows, "the Logout link is listed as a page")
    check(pg.locator("#statClicks").count() == 0 and "Sections clicked" not in pg.inner_text("#analyticsPanel"),
          "the menu clicks are still shown beside the pages — the same visits counted twice")
    check("Staff dashboard" not in rows, "the dashboard's own page is listed (staff visits are not counted)")
    areas = pg.evaluate("() => Object.keys((window.LIFE_INDEX || {}).s || {}).length")
    check(areas >= 30, "the panel does not know the areas of life (js/life-index.js): %d" % areas)
    life = pg.evaluate("""() => { const r = [...document.querySelectorAll('#statPages .stat-row')]
        .find(x => /The Quran in Your Life/.test(x.innerText)); return r ? r.querySelector('strong').innerText : null; }""")
    check(life == "{:,}".format(30 + 2 * areas), "the Quran in Your Life row is %r, not its main page and %d areas added up (%s)"
          % (life, areas, "{:,}".format(30 + 2 * areas)))
    check(mode["refused"] == 0, "the panel asked too fast: %d requests refused" % mode["refused"])
    check(pg.evaluate("() => !!localStorage.getItem('iitw-staff-stats-3')"), "a complete read was not kept on the device")
    # the areas of life: no reading of their own
    asked = mode["asked"]
    pg.click(".stat-more[data-more='life']")
    pg.wait_for_timeout(300)
    box = pg.inner_text("#statMore")
    check("main page" in box and box.count("\n") >= areas, "the areas of life breakdown is wrong: %r" % box[:200])
    check(mode["asked"] == asked, "the areas of life asked the service again (%d)" % (mode["asked"] - asked))
    # the surahs: ranked, most first, from their own 114 counters
    pg.click(".stat-more[data-more='surahs']")
    t0 = time.time()
    pg.wait_for_function("() => /Read again/.test(document.getElementById('statMore').innerText)", timeout=40000)
    took = time.time() - t0
    box = pg.inner_text("#statMore")
    order = [x for x in ("Al-Baqarah", "Al-Fatihah", "Al-Kahf", "Ya-Sin") if x in box]
    check(order == ["Al-Baqarah", "Al-Fatihah", "Al-Kahf", "Ya-Sin"] and box.index("Al-Baqarah") < box.index("Al-Fatihah")
          < box.index("Al-Kahf") < box.index("Ya-Sin"), "the surahs are not ranked most-opened first: %r" % box[:300])
    check("Not opened yet: 110 surahs" in box, "the surahs nobody opened are not summed up: %r" % box[-300:])
    nums = pg.evaluate("() => [...document.querySelectorAll('#statMore .stat-row > strong')].map(e => e.innerText)")
    check("could not be read" not in box and len(nums) == 4 and all(re.fullmatch(r"\d+", x) for x in nums),
          "a surah was shown as a failure, or a never-opened one was listed: %r" % nums)
    check(mode["refused"] == 0, "reading the surahs asked too fast: %d refused" % mode["refused"])
    check(took < 30, "the 114 surahs took %.0f s to read" % took)
    # switching the language redraws what was read; it does not ask the service again
    asked = mode["asked"]
    switch_language(pg)
    # every row label is in the dictionary: "Verse pages" stayed English in
    # Arabic, and no audit saw it — the rows are only drawn when the service answers
    shown = "\n".join(pg.inner_text(s) for s in ("#statPages", "#statStatus", ".stat-since", ".stat-how", "#statMore"))
    leaks = [l for l in shown.split("\n") if re.search("[A-Za-z]", l)]
    check(not leaks, "English in the Arabic statistics: %r" % leaks[:4])
    check(re.search("[٠-٩]", pg.inner_text("#statStatus")), "the Arabic date is not in Arabic digits")
    check("البقرة" in pg.inner_text("#statMore"), "the surah names are not Arabic in Arabic mode")
    switch_language(pg)
    check(mode["asked"] == asked, "a language switch asked the counting service %d more times" % (mode["asked"] - asked))
    check(pg.inner_text("#statTotal") == "5,123", "the numbers were lost on a language switch")
    check("Al-Baqarah" in pg.inner_text("#statMore"), "the surah list closed on a language switch")
    # hanging: the panel gives up by itself, says so, and shows the kept numbers
    mode["m"] = "hang"
    pg.click("#statRefresh")
    t0 = time.time()
    pg.wait_for_function("() => /not answering/.test(document.getElementById('statStatus').innerText)", timeout=25000)
    waited = time.time() - t0
    check(waited < 14, "the panel took %.0f s to say the service is not answering" % waited)
    s = status()
    check("last numbers read on this device" in s, "the kept numbers were not offered: %r" % s)
    check(pg.inner_text("#statTotal") == "5,123", "the kept total was not shown: %r" % pg.inner_text("#statTotal"))
    check(pg.evaluate("() => !document.getElementById('statRefresh').disabled"), "Refresh stayed disabled after the failure")
    check(len(hung) == 1, "with the total unanswered, the panel still asked for %d more numbers" % (len(hung) - 1))
    for r in hung:              # release them, or closing the test prints a traceback
        try:
            r.abort()
        except Exception:
            pass
    # refusing, nothing kept, in Arabic: the Arabic sentence alone, and no zeros
    mode["m"] = "refuse"
    pg.evaluate("() => { localStorage.removeItem('iitw-staff-stats-3'); localStorage.setItem('iitw-lang', 'ar'); }")
    pg.reload(wait_until="load")
    pg.wait_for_timeout(600)
    pg.click("#staffTabs button[data-sec='analytics']")
    pg.wait_for_function("() => /لا تستجيب/.test(document.getElementById('statStatus').innerText)", timeout=15000)
    s = status()
    check(not re.search("[A-Za-z]", s), "English showed in the Arabic status line: %r" % s)
    check(pg.inner_text("#statTotal") == "—", "a failed read was shown as a number: %r" % pg.inner_text("#statTotal"))
    lists = pg.inner_text("#statPages")
    check("0" not in lists and "غير متاح" in lists, "the list did not say the numbers are unavailable: %r" % lists[:120])
    pg.evaluate("() => { localStorage.removeItem('iitw-staff-draft'); localStorage.removeItem('iitw-staff-stats-3'); }")
    return pg


@scenario
def reader_live_this_verse(ctx):
    """The owner (28 November 2026): connect each verse with how to live it —
    "put a button if you want more details... go straight away to that page".
    Since 29 December the note is inside the verse's one 🧠 box, for every
    verse: what it asks of you, an example, and for the verses the Quran in
    Your Life holds, the way to the card. Verse pages show the same note."""
    pg = open_page(ctx, "quran.html#surah-2-255")
    pg.wait_for_selector("#ayah-255 .xp-btn", timeout=20000)
    check(pg.locator("#ayah-255 .ayah-live-btn").count() == 0, "the 🌱 note has a button of its own beside the verse's 🧠 button")
    pg.click("#ayah-255 .xp-btn")
    pg.wait_for_selector("#ayah-255 .xp-ask", timeout=15000)
    t = pg.inner_text("#ayah-255 .xp-ask")
    day = visible_count(pg, "#ayah-255 .xp-day") > 0            # a surah told in simple words has its example above
    check("Read it after every prayer" in t and (day or "For example:" in t), "the note is not the card's: %r" % t[:160])
    href = pg.get_attribute("#ayah-255 .xp-life", "href")
    check(href == "life/faith.html#v-2-255", "the link goes to %r" % href)
    check(pg.get_attribute("#ayah-255 .xp-btn", "aria-expanded") == "true", "the button does not say it is open")
    # a passage: every verse of it has the note, and it says which verses it is for
    pg.goto(BASE + "quran.html#surah-59-23", wait_until="networkidle")
    pg.wait_for_selector("#ayah-23 .xp-btn", timeout=20000)
    pg.click("#ayah-23 .xp-btn")
    pg.wait_for_selector("#ayah-23 .xp-ask", timeout=15000)
    t = pg.inner_text("#ayah-23 .xp-ask")
    check("verses 22–24" in t, "a verse of a passage does not say it is read with the others: %r" % t[:160])
    check(pg.get_attribute("#ayah-23 .xp-life", "href") == "life/faith.html#v-59-22",
          "the passage's verse does not link to the passage's card")
    # the link lands on the card
    pg.click("#ayah-23 .xp-life")
    pg.wait_for_load_state("networkidle")
    pg.wait_for_timeout(800)
    check(pg.url.endswith("life/faith.html#v-59-22"), "the link did not open the card: %s" % pg.url)
    check(pg.evaluate("() => { const r = document.getElementById('v-59-22').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }"),
          "the card is not on screen after following the link")
    # the verse page says the same, and links to the same card
    pg.goto(BASE + "verse/2-255.html", wait_until="networkidle")
    check(visible_count(pg, ".vp-life") == 1, "the verse page has no Live this verse box")
    check(pg.get_attribute(".vp-life-more", "href") == "life/faith.html#v-2-255", "the verse page links elsewhere")
    t = pg.inner_text(".vp-life")
    check("Read it after every prayer" in t and (visible_count(pg, ".vp-told .xp-day") > 0 or "For example:" in t), "the verse page's note is not the card's")
    check(visible_count(pg, ".vp-entry .xp-ties") == 1, "the verse page does not show the verses that explain it")
    return pg


@scenario
def every_verse_explained_in_one_box(ctx):
    """js/explain.js, 29 December 2026: a 🧠 button under every verse, and one
    box: its hard words, what it asks of you, the verses that explain it, the
    tadabbur and ar-Raghib. Nothing is fetched before a button is pressed, and
    then only that surah, in that language."""
    asked = []
    ctx.on("request", lambda r: asked.append(r.url.split("?")[0]) if re.search("/js/(explain|tadabbur)/", r.url) else None)
    pg = open_page(ctx, "quran.html#surah-49-12", lang="ar")
    pg.wait_for_selector("#ayah-12 .xp-btn", timeout=20000)
    check(not asked, "explanations were fetched before anyone asked for one: %r" % asked[:3])
    check(not pg.evaluate("[...document.scripts].some(s => /tadabbur\\.js|life-index/.test(s.src))"), "the page loads the whole tadabbur again")
    none = pg.evaluate("[EXPLAIN_NONE.ar['49'] || '', document.querySelectorAll('#modalBody .xp-btn').length]")
    check(none[1] == (18 if not none[0] else none[1]) and none[1] > 10, "al-Hujurat: %r buttons for 18 verses" % none)
    pg.click("#ayah-12 .xp-btn")
    pg.wait_for_selector("#ayah-12 .tad-ayah[data-full='1']", timeout=15000)
    check(sorted(u.split("/js/")[1] for u in asked) == ["explain/ar/49.js", "tadabbur/49.js"], "fetched: %r" % asked)
    check(pg.evaluate("document.querySelectorAll('#modalBody .tad-ayah:not(.tad-hidden)').length") == 1, "one verse's button opened other verses too")
    box = pg.inner_text("#ayah-12 .tad-ayah")
    told = pg.evaluate("!!window.EXPLAIN['ar49'].p")
    for part in ("معاني الكلمات", "QuranEnc.com", "الإصدار", "ماذا تطلب منك الآية", "مثالٌ من يومك" if told else "مثال:", "تشرح هذه الآية", "استشهد بها هنا", "لِمَ هذه الآية"):
        check(part in box, "the box on 49:12 lacks «%s»" % part)
    order = pg.evaluate("[...document.querySelectorAll('#ayah-12 .xp-says, #ayah-12 .tad-plain, #ayah-12 .xp-words, #ayah-12 .xp-ask, #ayah-12 .xp-ties, #ayah-12 .tad-deep-head')].map(e => e.className.replace('xp-sec ', '').split(' ')[0])")
    check(order == (["xp-says", "xp-ask", "xp-words", "xp-ties", "tad-deep-head"] if told else ["tad-plain", "xp-words", "xp-ask", "xp-ties", "tad-deep-head"]),
          "the parts stand in another order: %r" % order)
    # every quoted verse is cut from the Mushaf's own text
    pg.evaluate("Promise.all([...new Set([...document.querySelectorAll('#ayah-12 .xp-tie .tad-ref')].map(e => +iitwRefParse(e.textContent)[0].s))].map(s => iitwQuranNeed(s)))")
    pg.wait_for_timeout(500)
    bad = pg.evaluate("""[...document.querySelectorAll('#ayah-12 .xp-tie')].filter(t => {
        const r = iitwRefParse(t.querySelector('.tad-ref').textContent)[0];
        const v = QURAN_TEXT[String(r.s)].a.slice(r.a - 1, r.b).join(' • ').replace(/\\u00a0/g, ' ');
        const q = t.querySelector('.q-hafs').textContent.replace(/^﴿|﴾$/g, '').replace(/^… | …$/g, '');
        return v.indexOf(q) < 0; }).length""")
    check(bad == 0, "%d quoted verses are not the Mushaf's words" % bad)
    pg.click("#ayah-12 .xp-btn")
    check(visible_count(pg, "#ayah-12 .tad-ayah") == 0, "the button does not close the box again")
    # the whole surah: every box; a passage's note printed once, under its first verse
    pg.goto(BASE + "ar/quran.html#surah-59-1", wait_until="networkidle")
    pg.wait_for_selector("#ayah-24 .xp-btn", timeout=20000)
    pg.click("#rqTadBtn")
    pg.wait_for_selector("#ayah-24 .tad-ayah[data-full='1']", timeout=15000)
    check(visible_count(pg, "#modalBody .tad-ayah") == pg.evaluate("document.querySelectorAll('#modalBody .xp-btn').length"), "the top button did not open every box")
    check(visible_count(pg, "#ayah-22 .xp-ask") == 1 and visible_count(pg, "#ayah-23 .xp-ask") == 0 and visible_count(pg, "#ayah-23 .xp-see") == 1,
          "a passage's note is not printed once, with the way to it from its other verses")
    en = pg.evaluate("[...document.querySelectorAll('#modalBody .xp')].filter(e => e.getClientRects().length).map(e => e.innerText).join(' ').replace(/QuranEnc\\.com/g, '').match(/[A-Za-z]{3,}/)")
    check(not en, "English in the Arabic boxes: %r" % en)
    # a file that cannot be had: what is there is shown, and a way to try again
    ctx.route("**/js/explain/en/112.js*", lambda r: r.abort())
    pg.goto(BASE + "quran.html#surah-112-1", wait_until="networkidle")
    pg.evaluate("localStorage.setItem('iitw-lang', 'en')")
    pg.goto(BASE + "quran.html?x=1#surah-112-1", wait_until="networkidle")
    pg.wait_for_selector("#ayah-1 .xp-btn", timeout=20000)
    pg.click("#ayah-1 .xp-btn")
    pg.wait_for_selector("#ayah-1 .rg-retry", timeout=15000)
    check(pg.locator("#ayah-1 .tad-deep-head").count() == 1, "one missing file hid the part that did arrive")
    ctx.unroute("**/js/explain/en/112.js*")
    pg.click("#ayah-1 .rg-retry")
    pg.wait_for_selector("#ayah-1 .tad-ayah[data-full='1'] .xp-ties", timeout=15000)
    check(visible_count(pg, "#ayah-1 .rg-retry") == 0, "the retry line stayed after the file arrived")
    check(not [e for e in pg._errors if "SecurityError" not in e], "page errors: %r" % pg._errors[:2])
    return pg


@scenario
def a_verse_says_its_own_meaning_first(ctx):
    """The owner, 30 December 2026, on 4:77-78: "it tells me what it wants from
    the whole passage, but not what THIS verse says… I did not understand what
    came before it, so how can I understand what comes after? Use simple words,
    and examples: this is wrong, because the Quran says it is wrong." So in a
    surah that is told (tools/explain/simple/) the box opens with what this
    verse says, then the story, then an example with its wrong and its right,
    then what it asks; and the verses around it stand one tap away. The verse's
    page and the surah's page say the same words."""
    repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    line = next(l for l in open(os.path.join(repo, "tools", "explain", "simple", "4.txt"), encoding="utf-8") if l.startswith("78 |"))
    want = {"en": line.split("|")[1].strip(), "ar": line.split("|")[2].strip()}
    flat = lambda t: re.sub(r"\s+", " ", t).strip()
    for lang in ("en", "ar"):
        pg = open_page(ctx, "quran.html#surah-4-78", lang=lang)
        pg.wait_for_selector("#ayah-78 .xp-btn", timeout=20000)
        pg.click("#ayah-78 .xp-btn")
        pg.wait_for_selector("#ayah-78 .tad-ayah[data-full='1'] .xp-says", timeout=15000)
        check(want[lang] in flat(pg.inner_text("#ayah-78 .xp-says")), "the box does not say what 4:78 says (%s)" % lang)
        parts = pg.evaluate("[...document.querySelectorAll('#ayah-78 .tad-ayah .xp-sec')].filter(e => e.getClientRects().length).map(e => e.className.replace('xp-sec ', '').split(' ')[0])")
        check(parts[:4] == ["xp-says", "xp-day", "xp-ask", "xp-near"], "the parts of the box stand in another order (%s): %r" % (lang, parts))
        check(visible_count(pg, "#ayah-78 .xp-day .xp-no") == 1 and visible_count(pg, "#ayah-78 .xp-day .xp-yes") == 1, "the example does not show the wrong and the right (%s)" % lang)
        check(visible_count(pg, "#ayah-78 .tad-plain-first") == 0, "the old sentence is still there beside the new one (%s)" % lang)
        pg.click("#ayah-78 .xp-near summary")
        near = pg.inner_text("#ayah-78 .xp-near")
        check(("77" in near and "79" in near) if lang == "en" else ("٧٧" in near and "٧٩" in near), "the verses around it are not one tap away (%s)" % lang)
        check(not pg._errors, "errors in the reader: %s" % pg._errors[:2])
        if lang == "ar":            # every box open: a story once, under its first verse; an example once, under its last
            pg.click("#rqTadBtn")
            pg.wait_for_selector("#ayah-10 .tad-ayah[data-full='1']", timeout=20000)
            r = pg.evaluate("""() => { const seen = (v, c) => [...document.querySelectorAll('#ayah-' + v + ' ' + c)].filter(e => e.getClientRects().length).length;
                return { ex: [8, 9, 10].map(v => seen(v, '.xp-day')), near: seen(78, '.xp-near'), says: document.querySelectorAll('#modalBody .xp-says').length }; }""")
            check(r["ex"] == [0, 0, 1], "with every box open, the example on 4:8-10 is printed %r times" % r["ex"])
            check(r["near"] == 0 and r["says"] == 176, "with every box open: %r" % r)
        pg.close()
        # the verse's own page, and the surah's: the same words
        pg = open_page(ctx, "verse/4-78.html", lang=lang)
        check(want[lang] in flat(pg.inner_text(".vp-told .xp-says")), "the verse's page does not say what 4:78 says (%s)" % lang)
        top = pg.evaluate("(() => { const y = s => { const e = [...document.querySelectorAll(s)].find(e => e.getClientRects().length); return e ? e.getBoundingClientRect().top : null; }; return ['.vp-verse', '.vp-told', '.vp-life', '.vp-entry'].map(y); })()")
        check(None not in top and top == sorted(top), "the verse's page stands in another order (%s): %r" % (lang, top))
        desc = pg.get_attribute("meta[name=description]", "content")
        check(desc.startswith("Quran 4:78 in simple words: Death will reach you" if lang == "en" else "الآية ٧٨ من سورة النساء بكلامٍ بسيط: "), "its description: " + desc[:90])
        check(not pg._errors, "errors on the verse's page: %s" % pg._errors[:2])
        pg.goto(BASE + ("ar/" if lang == "ar" else "") + "surah/4.html", wait_until="networkidle")
        check(visible_count(pg, ".xp-says") == 176, "the surah's page tells %d of 176 verses (%s)" % (visible_count(pg, ".xp-says"), lang))
        check(want[lang] in flat(pg.inner_text("#v78 .xp-says")), "the surah's page does not say what 4:78 says (%s)" % lang)
        pg.close()
    # a story with its source, which opens on a tap like every reference of the site
    pg = open_page(ctx, "verse/4-65.html")
    check(visible_count(pg, ".vp-told .xp-story") >= 1, "4:65 has lost its story")
    pg.wait_for_selector(".vp-told .xp-story .tad-ref.rp-on, .vp-told .xp-story .rp-on", timeout=8000)
    return pg


@scenario
def miracles_moon_sea_stars(ctx):
    """Seven cards added 29 December 2026: milk (16:66), the night's sign that
    was dimmed (17:12), springs (39:21), the sea (52:6), the moon that split
    and the photograph (54:1), the places of the stars (56:75) and the
    "ostrich egg" (79:30). Each one is drawn on its surah with its grade, and
    in Arabic nothing English shows."""
    fit, no = "a fit, not a proof", "not established"
    cards = ((16, "mi-16-66", fit), (17, "mi-17-12", fit), (39, "mi-39-21", fit), (52, "mi-52-6", fit),
             (54, "mi-54-1", no), (56, "mi-56-75", fit), (79, "mi-79-30", no))
    pg = open_page(ctx, "quran.html#surah-17")
    for lang in ("en", "ar"):
        pg.evaluate("l => localStorage.setItem('iitw-lang', l)", lang)
        for k, (sn, cid, grade) in enumerate(cards):
            if lang == "en" and k % 3 != 1:
                continue
            pg.goto(BASE + "quran.html#surah-%d" % sn, wait_until="load")
            pg.reload(wait_until="load")         # a change of # alone does not reload the page
            pg.wait_for_selector("#rqMirBtn", timeout=20000)
            pg.click("#rqMirBtn")
            pg.wait_for_selector("#" + cid, timeout=5000)
            t = pg.locator("#" + cid).inner_text()
            if lang == "en":
                check(grade in t.lower(), "%s does not say it is %s" % (cid, grade))
                check("1970" in t if cid == "mi-17-12" else True, "the moon card lost its date")
            else:
                left = re.findall("[A-Za-z]{3,}", t)
                check(not left and len(t) > 300, "%s in Arabic shows English: %r" % (cid, left[:5]))
    return pg


@scenario
def miracles_romans_pharaoh_space(ctx):
    """Three cards added 28 November 2026 (HANDOFF PART 48): the Romans'
    defeat and comeback (30:2-4, strong — a prophecy with a deadline), and two
    popular claims refuted on their own cards: Pharaoh's mummy (10:92) and
    space travel (55:33). Each surah shows the 🔬 button and draws its card
    with its grade; in Arabic nothing English shows."""
    pg = open_page(ctx, "quran.html#surah-30")
    pg.wait_for_selector("#rqMirBtn", timeout=20000)
    pg.click("#rqMirBtn")
    pg.wait_for_timeout(400)
    card = pg.locator("#mi-30-2")
    check(card.count() == 1 and card.is_visible(), "the Romans card is not drawn on surah 30")
    t = card.inner_text()
    check("Heraclius" in t and "strong" in t.lower(), "the Romans card lost its history or its grade: %r" % t[:200])
    for sn, cid, grade in ((10, "mi-10-92", "Not established"), (55, "mi-55-33", "Not established")):
        pg.goto(BASE + "quran.html#surah-%d" % sn, wait_until="networkidle")
        pg.wait_for_selector("#rqMirBtn", timeout=20000)
        pg.click("#rqMirBtn")
        pg.wait_for_timeout(400)
        c = pg.locator("#" + cid)
        check(c.count() == 1 and grade.lower() in c.inner_text().lower(), "%s is not drawn with its grade on surah %d" % (cid, sn))
    pg.evaluate("() => localStorage.setItem('iitw-lang', 'ar')")
    pg.goto(BASE + "quran.html#surah-30", wait_until="networkidle")
    pg.reload(wait_until="networkidle")      # a change of # alone does not reload the page
    pg.wait_for_selector("#rqMirBtn", timeout=20000)
    pg.click("#rqMirBtn")
    pg.wait_for_timeout(400)
    t = pg.locator("#mi-30-2").inner_text()
    check("هرقل" in t and not re.search("[A-Za-z]{3,}", t), "the Arabic Romans card shows English: %r"
          % [w for w in re.findall("[A-Za-z]{3,}", t)][:5])
    return pg


@scenario
def a_ruling_has_an_address_and_names_both_sides(ctx):
    """30 December 2026: guidance.html#ruling-<id> opens the subject the ruling
    stands in; only the first subject used to be drawn, so such a link led
    nowhere. The ruling on bank interest says what is agreed (riba is
    forbidden) and what is not (whether a deposit is a loan), with both sides
    named; and its glossary does not take المحرّم for a mahram, or a year for
    the Sunnah. The money pages of the life guide lead to it."""
    for lang in ("en", "ar"):
        pg = open_page(ctx, "guidance.html#ruling-fq-bank-interest", lang=lang)
        try:        # js/main.js settles an arrival with a second pass 0.7 s after the load: on a busy machine the first look came before it
            pg.wait_for_function("(() => { const e = document.getElementById('ruling-fq-bank-interest'); const t = e ? e.getBoundingClientRect().top : 1e6; return t >= -5 && t < 400; })()", timeout=5000)
        except Exception:
            pass    # the check below says where it stands
        r = pg.evaluate("""() => { const e = document.getElementById('ruling-fq-bank-interest'); return e && e.getClientRects().length
            ? { top: Math.round(e.getBoundingClientRect().top), text: e.innerText, terms: [...e.querySelectorAll('.term-ar')].map(x => x.textContent.trim()) } : null; }""")
        check(r and -5 <= r["top"] < 400, "the link to one ruling does not open it (%s): %s" % (lang, r and r["top"]))
        for name in (("Dar al-Ifta", "International Islamic Fiqh Academy", "Most scholars") if lang == "en" else ("دار الإفتاء المصرية", "مجمع الفقه الإسلامي الدولي", "أكثر العلماء")):
            check(name in r["text"], "the ruling on bank interest does not name %r (%s)" % (name, lang))
        check("محرم" not in r["terms"] and "سنة" not in r["terms"] and "ربا" in r["terms"], "its glossary explains the wrong words: %s" % r["terms"])
        pg.close()
    pg = open_page(ctx, "life/money.html")
    check(visible_count(pg, "a[href='guidance.html#ruling-fq-bank-interest']") == 1, "life/money.html does not lead to the ruling on bank interest")
    return pg


@scenario
def miracle_pages_found_and_honest(ctx):
    """30 December 2026: each card of js/miracles.js has a page of its own
    (tools/build-miracle-pages.py), so that it can be found and sent. The list
    shows every card and its counts are the cards'; the label stands above the
    verse, and the moon's card says that the event is certain and only the
    photo is not; the shared picture carries the page's own address; the
    verse's page and the reader's box lead to it. Both searches find a card by
    a whole phrase, print its label with it, and never by half of one: "a boy
    and a girl" in a question on inheritance is not that card's subject."""
    stub = ("window.__shared=null;navigator.canShare=()=>true;"
            "navigator.share=(d)=>{window.__shared={n:d.files.length,text:d.text};return Promise.resolve();};")
    pg = open_page(ctx, "miracles.html")
    r = pg.evaluate("""() => { const n = g => document.querySelectorAll('.mp-tile .mir-' + g).length;
      return { by: ['strong', 'partial', 'not-established'].map(n), tiles: [...document.querySelectorAll('.mp-tile')].map(a => a.getAttribute('href')),
        said: [...document.querySelectorAll('.mp-labels .mp-n .en-only')].map(x => parseInt(x.textContent)),
        menu: !!document.querySelector('header a[href="miracles.html"]') }; }""")
    check(len(set(r["tiles"])) >= 50 and sum(r["by"]) == len(r["tiles"]), "miracles.html lists %d cards: %s" % (len(r["tiles"]), r["by"]))
    check(r["by"] == r["said"], "miracles.html says %s cards for its labels and shows %s" % (r["said"], r["by"]))
    check(r["menu"], "the menu does not lead to miracles.html")
    dead = pg.evaluate("""async list => { const bad = []; await Promise.all(list.map(async u => {
        const x = await fetch(u); if (!x.ok) bad.push(u); })); return bad; }""", r["tiles"])
    check(not dead, "cards whose page does not open: %s" % dead)
    pg.close()
    for lang in ("en", "ar"):
        pg = open_page(ctx, "miracles/moon-split.html", lang=lang, extra=stub)
        r = pg.evaluate("""() => { const g = document.querySelector('.mp-grade'), v = document.querySelector('.lq-verse .q-hafs');
          return { above: !!(g.compareDocumentPosition(v) & 4), font: getComputedStyle(v).fontFamily, why: g.innerText, blocks: document.querySelectorAll('.mp-block').length,
                   text: document.querySelector('.mp-page').innerText }; }""")
        check(r["above"] and "KFGQPC" in r["font"] and r["blocks"] == 5, "moon-split (%s): the label is not above the verse, or a part is missing: %r" % (lang, {k: r[k] for k in ("above", "font", "blocks")}))
        check(("both Sahihs" if lang == "en" else "ثابتٌ في القرآن والصحيحين") in r["why"], "moon-split (%s): its label no longer says the event is certain: %r" % (lang, r["why"]))
        if lang == "ar":
            left = re.findall("[A-Za-z]{3,}", r["text"])
            check("/ar/miracles/" in pg.url and not left, "the Arabic page shows English: %r" % left[:5])
            left = re.findall("[A-Za-z]{3,}", pg.evaluate("async () => { const d = new DOMParser().parseFromString(await (await fetch('ar/miracles.html')).text(), 'text/html');"
                              " d.querySelectorAll('script,style,.en-only').forEach(x => x.remove()); return d.querySelector('.mp-hub').textContent; }"))
            check(not left, "ar/miracles.html shows English: %r" % left[:5])
        pg.wait_for_timeout(1200)
        pg.click(".share-verse")
        # the picture waits for its fonts: how long that takes is the computer's
        # business, not this test's
        for _ in range(60):
            sh = pg.evaluate("() => window.__shared")
            if sh: break
            pg.wait_for_timeout(250)
        check(sh and sh["n"] == 1 and sh["text"].endswith(("/ar" if lang == "ar" else "") + "/miracles/moon-split.html"), "the picture is not shared with its page (%s): %r" % (lang, sh))
        check(not pg._errors, "errors on the page: %s" % pg._errors[:2])
        pg.close()
    # the verse's own page, and the box under the verse in the reader
    pg = open_page(ctx, "verse/21-30.html")
    check(visible_count(pg, ".vp-miracle a[href='miracles/big-bang.html']") == 1, "verse/21-30.html does not lead to the card about it")
    pg.goto(BASE + "quran.html#surah-21-30", wait_until="load")
    pg.wait_for_selector("#ayah-30 .xp-btn", timeout=20000)
    pg.click("#ayah-30 .xp-btn")
    pg.wait_for_selector("#ayah-30 .tad-ayah[data-full='1']", timeout=15000)
    check(visible_count(pg, "#ayah-30 .vp-miracle a[href='miracles/big-bang.html']") == 1, "the reader's box under 21:30 does not lead to the card about it")
    pg.close()
    # both searches
    ask = {"الانفجار العظيم في القرآن": "big-bang", "is the earth flat in the quran": "round-earth", "معجزة الرقم ١٩": "number-19", "هل القمر كان مضيء زمان": "was-the-moon-once-lit",
           "did the moon really split": "moon-split", "البصمة في القران": "fingertips", "two seas do not mix": "two-seas", "جثة فرعون": "pharaohs-body", "honey in the quran": "honey",
           "scientific miracles in the quran": "", "الإعجاز العلمي في القرآن": ""}
    never = ("i have a boy and a girl how do i divide the inheritance", "عندي ولد وبنت وعايز اقسم الميراث", "child sex abuse", "هل الذهب حرام", "ابني عنده حساسية من اللبن",
             "my car broke down", "i am pregnant and afraid", "كيف أبدأ يومي", "معجزات النبي")
    pg = open_page(ctx, "guidance.html")
    pg.evaluate("deepSearch = () => {}")
    find = """q => { document.getElementById('situationInput').value = q; findGuidance();
      return [...document.querySelectorAll('#guidanceResults .gd-miracles a')].map(a => [a.getAttribute('href').replace('miracles/', '').replace('.html', ''), !!a.querySelector('.mir-grade')]); }"""
    for q, slug in ask.items():
        got = pg.evaluate(find, q)
        check([slug or "miracles", bool(slug)] in got, "Guidance: %r did not reach the card %s with its label: %s" % (q, slug or "(all)", got))
    for q in never:
        check(not pg.evaluate(find, q), "Guidance: %r was answered by a card on the Quran and science" % q)
    first = pg.evaluate("q => { document.getElementById('situationInput').value = q; findGuidance(); const h = document.querySelectorAll('#guidanceResults h3')[1]; return h ? h.textContent : ''; }", "big bang")
    check("what science found" in first, "\"big bang\" is answered first by something else: %r" % first)
    pg.close()
    pg = open_page(ctx, "search.html", lang="ar")
    find = "q => { document.getElementById('searchInput').value = q; runSearch(q); return [...document.querySelectorAll('#searchResults a[href*=\"miracles\"]')].map(a => a.getAttribute('href').replace(/^(ar\\/)?(miracles\\/)?/, '').replace('.html', '')); }"
    for q, slug in ask.items():
        got = pg.evaluate(find, q)
        check((slug or "miracles") in got, "the site search: %r did not reach %s: %s" % (q, slug or "miracles.html", got))
    for q in never:
        got = pg.evaluate(find, q)
        check(not got, "the site search: %r found a card on the Quran and science: %s" % (q, got))
    return pg


TOPIC_FOLDERS = ("answers", "prophets", "companions", "stories", "hadith", "golden", "judgement", "angels", "sunnah", "adhkar")


@scenario
def every_topic_has_a_page(ctx):
    """30 December 2026, tools/build-topic-pages.py: a question, a prophet, a
    Companion, a story, a hadith, a stage of the Day… each has an address of
    its own in each language, so that a search engine has something to show
    for "is music haram" and «قصة سيدنا موسى». topics.html lists them all;
    each holds ONE language, menu included, before any script runs; the
    language switch goes to the same thing in the other language; and every
    source line opens the same verses and hadith in both languages."""
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    there = {d: sorted(f for f in os.listdir(os.path.join(root, d)) if f.endswith(".html")) for d in TOPIC_FOLDERS}
    for d in TOPIC_FOLDERS:
        check(there[d] == sorted(f for f in os.listdir(os.path.join(root, "ar", d)) if f.endswith(".html")), "%s/ and ar/%s/ hold different pages" % (d, d))
    pg = open_page(ctx, "topics.html")
    listed = pg.evaluate("[...document.querySelectorAll('main a[href*=\"/\"], .tp-page a[href*=\"/\"], section a[href*=\"/\"]')].map(a => a.getAttribute('href').split('#')[0])")
    missing = [d + "/" + f for d in TOPIC_FOLDERS for f in there[d] if d + "/" + f not in listed]
    check(not missing, "topics.html does not list %d pages: %s" % (len(missing), missing[:4]))
    want = pg.evaluate("""async () => { const s = document.createElement('script'); s.src = 'js/data.js'; await new Promise(r => { s.onload = r; document.head.appendChild(s); });
        return { prophets: PROPHETS.length, companions: COMPANIONS.length, stories: PROPHET_STORIES.length, hadith: HADITHS.length }; }""")
    check(all(len(there[k]) == n for k, n in want.items()), "not one page for each: data.js has %s" % want)
    # what is WRITTEN in each page, before any script: one language, its menu too
    left = pg.evaluate("""async pages => { const P = new DOMParser(), bad = [];
        const one = async u => { const ar = u.startsWith('ar/'), t = await (await fetch(u)).text(), d = P.parseFromString(t, 'text/html');
          const h1 = d.querySelectorAll('h1').length, main = d.querySelector('h1') && d.querySelector('h1').textContent;
          if (h1 !== 1 || d.documentElement.lang !== (ar ? 'ar' : 'en') || d.querySelector('.' + (ar ? 'en' : 'ar') + '-only') || !d.querySelector('meta[name=description]').content
              || d.querySelector('link[rel=canonical]').getAttribute('href') !== 'https://livebythequran.com/' + u) return bad.push([u, 'head']);
          if (/[A-Za-z]{3}/.test(main) === ar) bad.push([u, main]);
          if (ar && /[A-Za-z]{3}/.test(d.querySelector('header').textContent)) bad.push([u, 'menu', d.querySelector('header').textContent.match(/[A-Za-z]{3,}/)[0]]); };
        for (let i = 0; i < pages.length; i += 24) await Promise.all(pages.slice(i, i + 24).map(one));
        return bad; }""", [x + d + "/" + f for x in ("", "ar/") for d in TOPIC_FOLDERS for f in there[d]] + ["ar/life/money.html", "ar/verse/2-255.html", "ar/surah/67.html", "ar/miracles/moon-split.html"])
    check(not left, "%d pages are not whole in their own language: %s" % (len(left), left[:4]))
    # every source line of the generated pages: the same verses and hadith in both languages
    every = [d + "/" + f for d in TOPIC_FOLDERS + ("life", "miracles") for f in sorted(os.listdir(os.path.join(root, d))) if f.endswith(".html")]
    n, differ = pg.evaluate("""async pages => { const P = new DOMParser(), bad = []; let n = 0;
        const SEL = '.refs, .tad-ref, .lq-ref, .rv-ev-ref, .hadith-meta, .gold-ref, .tf-ref, .pl-ref, .mis-ref, .mis-say-ref, .ap-ref, .rg-qref, .life-sources li, .tp-src, .tp-refs li';
        const get = async u => { const d = P.parseFromString(await (await fetch(u)).text(), 'text/html');
          return [...d.querySelectorAll(SEL)].filter(e => !e.querySelector(SEL)).map(e => iitwRefParse(e.textContent).map(r => r.key).sort().join(' ')).filter(Boolean); };
        for (let i = 0; i < pages.length; i += 24) await Promise.all(pages.slice(i, i + 24).map(async u => { const [a, b] = await Promise.all([get(u), get('ar/' + u)]); n += a.length;
          const k = a.findIndex((x, j) => x !== b[j]); if (k >= 0 || a.length !== b.length) bad.push([u, a[k], b[k]]); }));
        return [n, bad]; }""", every)
    check(n > 1200 and not differ, "source lines that open something else in Arabic (of %d): %s" % (n, differ[:4]))
    check(not pg._errors, "errors on topics.html: %s" % pg._errors[:2])
    pg.close()
    # one page, used: the short answer first, a source that opens, and the switch
    pg = open_page(ctx, "answers/is-music-haram.html", lang="ar")
    order = pg.evaluate("[...document.querySelectorAll('.tp-page h1, .tp-page h2')].map(h => h.textContent.trim())")
    check(order and "الموسيقى" in order[0] and "الإجابة المختصرة" in order[1], "the short answer does not come first: %s" % order[:3])
    pg.click(".tp-src.rp-on >> nth=0")
    pg.wait_for_selector(".ref-peek .rp-item", timeout=10000)
    pg.keyboard.press("Escape")
    switch_language(pg)
    check(pg.url.endswith("/answers/is-music-haram.html") and "/ar/" not in pg.url, "the switch left the question: " + pg.url)
    check(not pg._errors, "errors on the answer's page: %s" % pg._errors[:2])
    return pg


@scenario
def cards_lead_to_their_own_page(ctx):
    """30 December 2026: under each prophet, Companion, story, hadith, question,
    stage… of the main pages stands a link to the page that holds it alone, in
    the language being read; and the end of the page lists them all."""
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    count = lambda d: len([f for f in os.listdir(os.path.join(root, d)) if f.endswith(".html")])
    want = {"prophets.html": count("prophets"), "companions.html": count("companions"), "hadith.html": count("hadith"), "golden.html": count("golden"), "sunnah.html": count("sunnah")}
    for page in ("prophets.html", "companions.html", "hadith.html", "golden.html", "sunnah.html", "stories.html", "judgement.html", "guidance.html"):
        lang = "ar" if page in ("companions.html", "golden.html", "judgement.html", "guidance.html") else "en"
        pg = open_page(ctx, page, lang=lang)
        r = pg.evaluate("""() => ({ cards: [...document.querySelectorAll('.own-page a')].map(a => a.getAttribute('href')),
            list: [...document.querySelectorAll('#topics a')].map(a => a.getAttribute('href')) })""")
        check(r["cards"] and r["list"], "%s: no link to a page of its own" % page)
        wrong = [h for h in r["cards"] + r["list"] if h.startswith("ar/") != (lang == "ar") or not os.path.exists(os.path.join(root, h.split("#")[0]))]
        check(not wrong, "%s (%s): links that leave the language or lead nowhere: %s" % (page, lang, wrong[:3]))
        if page in want:
            check(len(set(r["cards"])) == want[page], "%s: %d cards with a link, %d pages" % (page, len(set(r["cards"])), want[page]))
        check(not pg._errors, "errors on %s: %s" % (page, pg._errors[:2]))
        pg.close()
    pg = open_page(ctx, "prophets.html", lang="ar")
    pg.evaluate("document.querySelector('.own-page a[href$=\"/yunus.html\"]').click()")
    pg.wait_for_url("**/ar/prophets/yunus.html", timeout=10000)
    check("يونس" in pg.inner_text("h1"), "the card of Yunus opened something else: " + pg.inner_text("h1"))
    return pg


@scenario
def search_understands_how_people_ask(ctx):
    """30 December 2026: "people won't search with word to word". The site's
    search knew a name only when nothing else was typed with it: «قصة سيدنا
    يوسف», «من هو عمر بن الخطاب» and "story of prophet Musa" found nobody. The
    first result must be the page about it, and a general word ("patience",
    «الحساب») must not be answered by an angel or an astronomer."""
    first = {"قصة سيدنا يوسف": "prophets/yusuf", "من هو عمر بن الخطاب": "companions/umar", "قصة ابو بكر الصديق": "companions/abu-bakr", "بحث عن خديجة رضي الله عنها": "companions/khadijah",
             "story of prophet musa": "prophets/musa", "who was khalid ibn al walid": "companions/khalid", "jesus in the quran": "prophets/isa", "ام المؤمنين عائشة": "companions/aisha",
             "قصة ام سلمة": "companions/umm-salamah", "النبي صاحب الحوت": "prophets/yunus", "هل الموسيقى حرام": "answers/is-music-haram", "النقاب فرض ولا لأ": "answers/is-niqab-obligatory",
             "is hijab mandatory": "answers/", "does islam allow beating wives": "answers/does-islam-oppress-women", "is islam violent": "answers/is-islam-a-religion-of-terror",
             "الصراط": "judgement/the-bridge-and-the-basin", "قصة الدجال": "judgement/the-dajjal", "ملك الموت": "angels/the-angel-of-death", "angel gabriel": "angels/jibril",
             "who invented algebra": "golden/khwarizmi", "who invented the camera": "golden/ibn-al-haytham", "ابن سينا": "golden/ibn-sina", "anger in islam": "life/hurt", "sahaba": "companions"}
    never = {"patience": "angels/", "الصبر": "angels/", "الحساب": "golden/", "inheritance": "golden/", "is honey halal": "life/money", "after prayer": "angels/", "women": "golden/"}
    pg = open_page(ctx, "search.html")
    find = """q => { document.getElementById('searchInput').value = q; runSearch(q);
        return [...document.querySelectorAll('#searchResults a[href]')].map(a => a.getAttribute('href').replace('.html', '')).filter(h => h.indexOf('guidance?q=') < 0); }"""
    for q, url in first.items():
        got = pg.evaluate(find, q)
        check(got and got[0].startswith(url), "the site search: %r is answered first by %s, not %s" % (q, got[:3], url))
    for q, url in never.items():
        got = pg.evaluate(find, q)
        check(not [h for h in got if h.startswith(url)], "the site search: %r is answered by %s" % (q, [h for h in got if h.startswith(url)][:2]))
    check(not pg._errors, "errors on the search page: %s" % pg._errors[:2])
    pg.close()
    pg = open_page(ctx, "prophets.html", lang="ar")          # the page's own box asks the same scorer
    box = pg.evaluate("""() => { const i = document.querySelector('input[type=search], input[type=text], #prophetSearch, .search-box input'); if (!i) return null;
        i.value = 'قصة سيدنا يونس'; i.dispatchEvent(new Event('input', { bubbles: true })); return i.id || 'x'; }""")
    if box:
        pg.wait_for_timeout(500)
        shown = pg.evaluate("[...document.querySelectorAll('.own-page a')].filter(a => a.getClientRects().length).map(a => a.getAttribute('href'))")
        check(shown and shown[0].endswith("/yunus.html"), "the Prophets page: «قصة سيدنا يونس» shows %s" % shown[:3])
    return pg


# The phone's audio, stubbed: play() records what it was asked to play and
# resolves (or refuses, with ?refuse), and the element is kept so a test can
# end the verse. Nothing is downloaded — everyayah.com is blocked anyway.
AUDIO_STUB = ("window.__played=[];window.__el=null;"
              "HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);window.__el=this;"
              "return (window.__refuse?Promise.reject(Object.assign(new Error('no'),{name:'NotAllowedError'})):Promise.resolve());};"
              "HTMLMediaElement.prototype.pause=function(){};")


@scenario
def every_verse_and_surah_has_a_page(ctx):
    """29 December 2026, tools/build-verse-pages.py: all 6,236 verses and 114
    surahs have an address of their own in each language, for search engines
    (Google's own list of what people typed: verse numbers and the first words
    of a verse). Each address holds ONE language, its files are named by
    content, and the data its scripts fetch later still carries the site's
    stamp."""
    n = {d: len([f for f in os.listdir(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), d)) if f.endswith(".html")])
         for d in ("verse", "ar/verse", "surah", "ar/surah")}
    check(n == {"verse": 6237, "ar/verse": 6237, "surah": 114, "ar/surah": 114}, "pages missing or left over: %r" % n)
    asked = []
    ctx.on("request", lambda r: asked.append(r.url) if "/js/" in r.url else None)
    pg = open_page(ctx, "verse/50-4.html")          # a verse with no tadabbur entry
    check(pg.title().startswith("Quran 50:4 — Surah Qaf, Ayah 4"), "the title does not carry the verse's number: " + pg.title())
    html_en = pg.evaluate("() => fetch(location.pathname).then(r => r.text())")
    check("ar-only" not in html_en.split("</head>")[1] and "?v=" not in html_en,
          "the English address still holds Arabic parts or a version stamp")
    check(visible_count(pg, ".vp-life-card") == 1 and visible_count(pg, ".vp-en") == 1, "no meaning, or not what it asks")
    check(visible_count(pg, ".xp-tie") == 1 and visible_count(pg, ".xp-note") == 1, "the verses that explain it, or the notes, are missing")
    check(all(re.search(r"[?&](h|v)=[0-9a-f]+", u) for u in asked if "/stamp.js" not in u),
          "a file without a version: %r" % [u for u in asked if "?" not in u][:3])
    pg.click(".xp-tie .tad-ref a")
    pg.wait_for_url("**/verse/15-86.html", timeout=8000)
    check(pg.evaluate("() => getComputedStyle(document.querySelector('.vp-verse .q-hafs')).fontFamily").find("KFGQPC") >= 0,
          "the verse is not in the Mushaf's font")
    check(not pg._errors, "errors on a verse page: %s" % pg._errors[:2])
    pg.goto(BASE + "surah/67.html", wait_until="networkidle")
    check(visible_count(pg, ".sp-ayah") == 30 and visible_count(pg, ".sp-ask") >= 5, "Surah al-Mulk's page is not whole")
    check(pg.get_attribute("#v30 .sp-n", "href") == "verse/67-30.html", "a verse there does not lead to its page")
    pg.goto(BASE + "verse/index.html", wait_until="networkidle")
    check(visible_count(pg, ".si-item") == 114, "the list of surahs is not 114")
    pg.close()
    pg = open_page(ctx, "verse/50-4.html", lang="ar")
    check("قد علمنا ما تنقص الأرض منهم" in pg.title(), "the Arabic title does not carry the verse's words: " + pg.title())
    body = pg.evaluate("() => fetch(location.pathname).then(r => r.text())").split("</head>")[1]
    check("en-only" not in body, "the Arabic address still holds English parts")
    check(visible_count(pg, ".vp-mean") == 1 and visible_count(pg, ".xp-words li") == 2, "no Muyassar, or no hard words")
    left = pg.evaluate("() => { const w = document.createTreeWalker(document.querySelector('.verse-page'), 4), o = []; while (w.nextNode()) "
                       "{ const t = w.currentNode; if (t.parentElement.getClientRects().length && /[A-Za-z]{3,}/.test(t.data.replace(/QuranEnc.com/g, ''))) o.push(t.data.trim()); } return o; }")
    check(not left, "English on the Arabic verse page: %r" % left[:3])
    check(not pg._errors, "errors on the Arabic verse page: %s" % pg._errors[:2])
    pg.goto(BASE + "ar/surah/112.html", wait_until="networkidle")
    check(visible_count(pg, ".sp-ayah") == 4 and visible_count(pg, ".sp-basmala") == 1, "al-Ikhlas's Arabic page is not whole")
    return pg


@scenario
def verse_page_carries_raghib(ctx):
    """22 December 2026: a verse page shows ar-Raghib's part INSIDE its
    explanation box, as the reader does (one explanation, not two), and
    "Everything he wrote on this verse" opens his text there too, its page
    tags in Arabic digits although the page loads neither quran.js nor
    data.js."""
    pg = open_page(ctx, "verse/3-7.html", lang="ar")
    check(pg.evaluate("() => !!document.querySelector('.vp-entry .rg-ayah .rg-note')"),
          "verse/3-7.html has no ar-Raghib part inside its explanation box")
    check(pg.evaluate("() => [...document.querySelectorAll('.rg-ayah')].every(e => e.closest('.vp-entry'))"),
          "ar-Raghib's part stands outside the verse page's explanation box")
    pg.click(".vp-entry .rg-full-btn")
    pg.wait_for_selector(".vp-entry .rg-full:not([hidden]) .rg-full-text", timeout=15000)
    tag = pg.inner_text(".vp-entry .rg-full .rg-pg")
    check(re.search("[\u0660-\u0669]", tag) and not re.search("[0-9]", tag),
          "his page tag is not in Arabic digits: %r" % tag)
    check(not pg._errors, "errors on the verse page: %s" % pg._errors[:2])
    return pg


@scenario
def verse_page_listen_and_reciter(ctx):
    """Most readers arrive on a verse page (53 of the first 76 visits counted),
    and could not hear the verse. js/listen.js plays it from everyayah.com in
    the reader's reciter — the same setting as the Quran reader, from the
    one list in js/reciters.js."""
    pg = open_page(ctx, "verse/2-255.html", extra="localStorage.removeItem('iitw-reciter');")
    # on this page now, and on every page this tab opens next (open_page's own
    # init script runs its extras once per tab only)
    pg.evaluate("() => {" + AUDIO_STUB + "}")
    pg.add_init_script(AUDIO_STUB)
    check(visible_count(pg, ".vp-listen.ready") == 1, "the Listen block is not shown on a verse page")
    n = pg.evaluate("() => document.querySelectorAll('.vp-reciter-pick option').length")
    check(n == 16, "the reciter list has %d reciters, not the reader's 16" % n)
    pg.click(".vp-listen-btn")
    pg.wait_for_timeout(200)
    played = pg.evaluate("() => window.__played")
    check(played == ["https://everyayah.com/data/Alafasy_128kbps/002255.mp3"], "Listen played %r" % played)
    check(pg.get_attribute(".vp-listen-btn", "aria-pressed") == "true" and "Stop" in pg.inner_text(".vp-listen-btn"),
          "the button does not offer Stop while playing")
    pg.click(".vp-listen-btn")
    check(pg.get_attribute(".vp-listen-btn", "aria-pressed") == "false", "Stop did not stop")
    # a reciter chosen here is the reader's reciter everywhere
    pg.select_option(".vp-reciter-pick", "Husary_128kbps")
    pg.click(".vp-listen-btn")
    pg.wait_for_timeout(200)
    check(pg.evaluate("() => window.__played[window.__played.length - 1]") ==
          "https://everyayah.com/data/Husary_128kbps/002255.mp3", "the chosen reciter was not the one played")
    pg.goto(BASE + "quran.html", wait_until="networkidle")
    pg.wait_for_timeout(400)
    check(pg.evaluate("() => getReciter()") == "Husary_128kbps", "the Quran reader did not keep the reciter chosen on a verse page")
    check(pg.evaluate("() => typeof ayahAudioUrl === 'function' && RECITERS.length === 16"),
          "the Quran reader lost its reciters when they moved to js/reciters.js")
    # the home page plays both of its verses, one after the other
    pg.goto(BASE + "index.html", wait_until="networkidle")
    pg.wait_for_timeout(400)
    pg.evaluate("() => { window.__played = []; }")
    pg.click(".hero-verse-listen .vp-listen-btn")
    pg.wait_for_timeout(200)
    pg.evaluate("() => window.__el.onended && window.__el.onended()")
    pg.wait_for_timeout(200)
    played = pg.evaluate("() => window.__played")
    check(played == ["https://everyayah.com/data/Husary_128kbps/059019.mp3",
                     "https://everyayah.com/data/Husary_128kbps/059020.mp3"], "the home page played %r" % played)
    # in Arabic: the reciters in Arabic, and a recitation that cannot play says so in Arabic
    pg.evaluate("() => { localStorage.setItem('iitw-lang', 'ar'); }")
    pg.goto(BASE + "verse/2-255.html", wait_until="networkidle")
    pg.wait_for_timeout(400)
    names = pg.evaluate("() => [...document.querySelectorAll('.vp-reciter-pick option')].map(o => o.textContent)")
    check("محمود خليل الحصري" in names and not any(re.search("[A-Za-z]", x) for x in names),
          "the reciter names are not Arabic in Arabic mode: %r" % names[:3])
    pg.evaluate("() => { window.__refuse = true; }")
    pg.click(".vp-listen-btn")
    pg.wait_for_timeout(300)
    msg = pg.inner_text(".vp-listen-msg")
    check("تعذّر تشغيل التلاوة" in msg and not re.search("[A-Za-z]", msg), "a recitation that cannot play did not say so: %r" % msg)
    check(pg.get_attribute(".vp-listen-btn", "aria-pressed") == "false", "the button stayed on Stop after a failure")
    pg.evaluate("() => { localStorage.removeItem('iitw-reciter'); }")
    return pg


@scenario
def every_source_line_reads_in_arabic(ctx):
    """In Arabic mode a source line must be Arabic. Two faults made 387 verse
    pages fail this (25 November 2026): the verse pages had no surah names
    (data.js is not loaded there — js/surah-names.js now is), and 114 source
    lines were prose no translator can do (they now carry refAr/sourceAr).
    This runs the site's own translator over EVERY source line in
    js/tadabbur.js, so a new entry written in English prose fails here."""
    pg = open_page(ctx, "quran.html", lang="ar")
    pg.evaluate("async () => { const t = await (await fetch('js/tadabbur.js')).text(); window.TADABBUR = new Function(t + '\\n;return TADABBUR;')(); }")
    bad = pg.evaluate("""() => {
      const out = [];
      const latin = t => /[A-Za-z]{2,}/.test(String(t).replace(/«[^«»]*»/g, ""));
      const test = (en, ar, where) => {
        if (!en) return;
        const shown = ar ? ar : iitwTranslateReference(en);
        if (latin(shown)) out.push(where + ": " + shown.slice(0, 80));
      };
      Object.keys(TADABBUR).forEach(s => (TADABBUR[s].ayat || []).forEach(a => {
        const w = s + ":" + a.n;
        test(a.ref, a.refAr, w + " ref");
        (a.words || []).forEach(x => test(x.source, x.sourceAr, w + " word"));
        (a.links || []).forEach(x => test(x.ref, x.refAr, w + " link"));
      }));
      return out;
    }""")
    check(not bad, "%d source lines would show English in Arabic mode, e.g. %r" % (len(bad), bad[:3]))
    # and on the verse pages themselves, where data.js is not loaded
    for page in ("verse/59-19.html", "verse/2-195.html", "verse/2-164.html", "verse/17-36.html"):
        pg.goto(BASE + page, wait_until="networkidle")
        pg.wait_for_timeout(300)
        shown = pg.evaluate("() => [...document.querySelectorAll('.tad-ref')].filter(e => e.getClientRects().length)"
                            ".map(e => e.innerText).filter(t => /[A-Za-z]{2,}/.test(t.replace(/«[^«»]*»/g, '')))")
        check(not shown, "%s shows a source line in English in Arabic mode: %r" % (page, shown[:2]))
    return pg


@scenario
def life_guide_sections_and_arabic(ctx):
    """The Quran in Your Life (life.html, life/<id>.html — written by
    tools/build-life-pages.py from js/life/). The menu and the home page lead
    to the guide; the guide leads to every area; every card in a section
    carries its verse in the Mushaf's own font, what it says, how to live it,
    an example, and Listen; a verse chip jumps to its card; every link out of
    the guide lands on a page that exists; and in Arabic mode not one English
    word shows in any of its pages."""
    pg = open_page(ctx, "index.html", extra="localStorage.removeItem('iitw-reciter');")
    pg.evaluate("() => {" + AUDIO_STUB + "}")
    pg.add_init_script(AUDIO_STUB)
    check(pg.evaluate("() => !!document.querySelector('header a[href=\"life.html\"]')"), "the menu does not lead to the guide")
    # Since 28 Dec 2026 the home page's 41 boxes are 8 doors (<details>); the
    # guide is a link inside the Quran door, its count in the link's words.
    HOME_LIFE = "a.card[href=\\\"life.html\\\"], .door-links a[href=\\\"life.html\\\"]"
    check(pg.evaluate("() => !!document.querySelector('" + HOME_LIFE + "')"), "the home page has no card or door link for the guide")
    # ...and its own section, first under the verses (the owner asked for it
    # on 27 November 2026: "very crucial and important")
    check(pg.evaluate("() => { const s = document.querySelector('#live-quran'); return !!s && "
                      "s.querySelectorAll('a.live-tile').length >= 8 && !!s.querySelector('a[href=\"life.html\"]') && "
                      "s.previousElementSibling && s.previousElementSibling.id === 'resume'; }"),
          "the home page has no 'Live by the Quran' section right under the verses")
    # the number of areas the home card promises (check-counts.sh keeps it true)
    areas = int(pg.evaluate("() => (document.querySelector('" + HOME_LIFE + "').textContent"
                            ".match(/across (\\d+) areas/) || [0, 0])[1]"))
    pg.evaluate("() => { const a = document.querySelector('" + HOME_LIFE + "'); const d = a.closest('details'); if (d) d.open = true; a.scrollIntoView(); }")
    pg.click("a.card[href='life.html'], .door-links a[href='life.html']")
    pg.wait_for_load_state("networkidle")
    pg.wait_for_timeout(400)
    tiles = pg.evaluate("() => [...document.querySelectorAll('a.lq-tile')].map(a => "
                        "[a.getAttribute('href'), parseInt(a.querySelector('.lq-tile-count .en-only').textContent)])")
    check(areas > 0 and len(tiles) == areas,
          "the guide lists %d areas of life, the home card promises %d" % (len(tiles), areas))
    check(visible_count(pg, ".lq-intro .lq-card") == 8, "the guide's introduction does not show its 8 verses")
    check(pg.evaluate("() => [...document.querySelectorAll('.lq-intro .lq-card')].every(c => c.querySelector('.q-hafs'))"),
          "a verse in the introduction is not in the Mushaf's text")

    mind = pg.evaluate("() => [...document.querySelectorAll('.lq-feel a')].map(a => a.getAttribute('href'))")
    check(len(mind) >= 12 and all(m.startswith("life/") for m in mind), "\"What is on your mind today?\" has %d links: %r" % (len(mind), mind[:3]))
    # one area, opened from its tile: every card complete, and its count true
    pg.click("a.lq-tile[href='life/money.html']")
    pg.wait_for_load_state("networkidle")
    pg.wait_for_timeout(400)
    check(pg.url.endswith("/life/money.html"), "the money tile opened %s" % pg.url)
    cards = pg.evaluate("""() => [...document.querySelectorAll('.lq-card')].map(c => {
        const v = c.querySelector('.vp-listen');
        const n = v ? (+(v.dataset.to || v.dataset.ayah) - +v.dataset.ayah + 1) : 0;
        return {id: c.id, n, hafs: !!c.querySelector('.lq-verse .q-hafs'), say: !!c.querySelector('.lq-say p'),
                live: !!c.querySelector('.lq-live p'), ex: !!c.querySelector('.lq-ex li'),
                ref: !!c.querySelector('.lq-ref'), listen: !!(v && v.classList.contains('ready'))};
      })""")
    broken = [c["id"] for c in cards if not all(c[k] for k in ("hafs", "say", "live", "ex", "ref", "listen"))]
    check(not broken, "cards missing their verse, meaning, way to live it, example or Listen: %r" % broken[:5])
    want = dict(tiles)["life/money.html"]
    check(sum(c["n"] for c in cards) == want, "money's tile says %d verses, its cards hold %d" % (want, sum(c["n"] for c in cards)))
    font = pg.evaluate("() => getComputedStyle(document.querySelector('.lq-verse .q-hafs')).fontFamily")
    check("KFGQPC Hafs" in font, "the verses are not set in the Mushaf's font (%s)" % font)
    check(pg.evaluate("() => document.fonts.check('24px \"KFGQPC Hafs\"')"), "the Mushaf's font did not load")
    # a moment in the list at the top jumps to its card, clear of the sticky header
    target = pg.evaluate("() => document.querySelectorAll('.lq-whens a')[5].getAttribute('href').split('#')[1]")
    pg.click(".lq-whens a >> nth=5")
    # the site scrolls smoothly, and a long page takes a while: wait for the
    # card to stop moving rather than for a fixed time (on a busy computer it
    # stands still for a moment BEFORE it sets off, too: not taken for the end
    # while it is still far away)
    top = pg.evaluate("""async id => { let last = null;
        for (let i = 0; i < 60; i++) {
          await new Promise(r => setTimeout(r, 150));
          const t = document.getElementById(id).getBoundingClientRect().top;
          if (last !== null && Math.abs(t - last) < 0.5 && t < 400) return t;
          last = t;
        }
        return last; }""", target)
    head = pg.evaluate("() => document.querySelector('header').getBoundingClientRect().bottom")
    check(head - 2 <= top <= 160, "the moment of %s left its card at %dpx (header ends at %dpx)" % (target, top, head))
    # the page is named in the words people search with, and counts its verses truly
    named = pg.evaluate("() => [document.title, document.querySelector('.lq-whens h2 .en-only').textContent]")
    check(named[0].startswith("Quran verses about money") and named[1].startswith("%d Quran verses about money" % want),
          "the money page is called %r" % named)
    # an area with a moment on every card opens with the list of its moments,
    # each leading to its card (30 Dec 2026); the hub asks what is on your mind
    timed = 0
    for page, _ in tiles:
        pg2 = page.split("/")[-1]
        got = pg.evaluate("""async h => { const d = new DOMParser().parseFromString(await (await fetch(h)).text(), 'text/html');
            const cards = [...d.querySelectorAll('.lq-card')], w = [...d.querySelectorAll('.lq-whens a')];
            return { cards: cards.length, when: cards.filter(c => c.querySelector('.lq-when')).length, list: w.length,
                     lost: w.filter(a => !d.getElementById((a.getAttribute('href') || '').split('#')[1])).length,
                     chips: d.querySelectorAll('.lq-chips a').length }; }""", BASE + page)
        check(got["when"] in (0, got["cards"]), "%s: %d of its %d cards have a moment" % (pg2, got["when"], got["cards"]))
        if got["when"]:
            timed += 1
            check(got["list"] == got["cards"] and got["lost"] == 0, "%s: its list of moments does not lead to its cards: %r" % (pg2, got))
        else:
            check(got["chips"] >= got["cards"], "%s: a verse has no chip: %r" % (pg2, got))
    check(timed == len(tiles), "only %d of %d areas open with their moments" % (timed, len(tiles)))
    # Listen plays the card's own verse
    first = cards[0]["id"].split("-")
    pg.evaluate("() => { window.__played = []; }")
    pg.click(".lq-card >> nth=0 >> .vp-listen-btn")
    pg.wait_for_timeout(200)
    played = pg.evaluate("() => window.__played")
    check(played and played[0] == "https://everyayah.com/data/Alafasy_128kbps/%03d%03d.mp3" % (int(first[1]), int(first[2])),
          "Listen on the first card played %r" % played)

    # every link out of the guide lands on a page that exists
    hrefs = set()
    for page in ["life.html"] + [t[0] for t in tiles]:
        pg.goto(BASE + page, wait_until="domcontentloaded")
        hrefs |= set(pg.evaluate("() => [...document.querySelectorAll('.lq-page a[href]')].map(a => a.href)"
                                 ".filter(h => h.startsWith(location.origin)).map(h => h.split('#')[0])"))
    dead = pg.evaluate("""async hs => { const out = [];
        for (const h of hs) { const r = await fetch(h, {method: 'HEAD'}); if (!r.ok) out.push(h + ' ' + r.status); }
        return out; }""", sorted(hrefs))
    check(not dead, "%d links in the guide lead nowhere: %r" % (len(dead), dead[:3]))

    # Arabic mode: every page of it, and the page itself in Arabic
    pg.evaluate("() => { localStorage.setItem('iitw-lang', 'ar'); }")
    for page in ["life.html"] + [t[0] for t in tiles]:
        pg.goto(BASE + page, wait_until="domcontentloaded")
        pg.wait_for_timeout(150)
        leak = pg.evaluate("""() => {
            const out = [], w = document.createTreeWalker(document.querySelector('.lq-page'), NodeFilter.SHOW_TEXT);
            while (w.nextNode()) {
              const t = w.currentNode, el = t.parentElement;
              if (!/[A-Za-z]{2,}/.test(t.textContent) || !el.getClientRects().length) continue;
              out.push(t.textContent.trim().slice(0, 60));
            }
            return out; }""")
        check(not leak, "%s shows English in Arabic mode: %r" % (page, leak[:3]))
        check(pg.evaluate("() => document.documentElement.lang === 'ar' && document.documentElement.dir === 'rtl'"),
              "%s is not set to Arabic, right to left" % page)
    return pg


@scenario
def search_by_voice(ctx):
    """The 🎤 in the search boxes (js/nav.js, VOICE_BOXES). A fake recogniser
    stands in for the voice: it 'hears' window.__voiceSays. Saying a word
    must write it into the box AND search, in every box that has a 🎤; a
    browser with no recogniser must get no 🎤 at all."""
    ctx.add_init_script("""
      window.__voiceSays = 'patience';
      window.SpeechRecognition = function () {};
      window.SpeechRecognition.prototype.start = function () {
        var me = this; window.__voiceLang = me.lang;
        setTimeout(function () {
          if (me.onstart) me.onstart();
          var r = [{ transcript: window.__voiceSays }]; r.isFinal = true;
          if (me.onresult) me.onresult({ resultIndex: 0, results: [r] });
          if (me.onend) me.onend();
        }, 60);
      };
      window.SpeechRecognition.prototype.abort = function () { if (this.onend) this.onend(); };
      window.SpeechRecognition.prototype.stop = function () {};
    """)
    pg = open_page(ctx, "index.html")
    check(pg.evaluate("!!document.querySelector('#askBox .voice-btn')"), "the home ask box has no 🎤")
    with pg.expect_navigation(timeout=15000):
        pg.click("#askBox .voice-btn")
    pg.wait_for_load_state("networkidle")
    check("q=patience" in pg.url, "saying 'patience' in the home box did not search for it: " + pg.url)
    pg.close()

    pg = open_page(ctx, "search.html", lang="ar", extra="window.__voiceSays='يوسف';")
    pg.evaluate("window.__voiceSays = 'يوسف'")
    pg.click("#searchForm .voice-btn")
    pg.wait_for_timeout(1500)
    check(pg.input_value("#searchInput") == "يوسف", "the search page box did not receive the spoken word")
    check("يوسف" in pg.inner_text("#searchResults"), "saying يوسف on the search page found nothing about Yusuf")
    check(pg.evaluate("window.__voiceLang").startswith("ar"), "the Arabic page listened in " + str(pg.evaluate("window.__voiceLang")))
    pg.click("#siteSearchBtn")
    pg.wait_for_timeout(250)
    check(pg.evaluate("!!document.querySelector('#siteSearchOverlay .voice-btn')"), "the header search has no 🎤")
    pg.close()

    pg = open_page(ctx, "hadith.html")
    pg.evaluate("window.__voiceSays = 'intentions'")
    pg.click(".hadith-search-box .voice-btn")
    pg.wait_for_timeout(1500)
    check(pg.input_value("#hadithSearch") == "intentions", "the hadith box did not receive the spoken word")
    check("intention" in pg.inner_text("body").lower(), "saying 'intentions' on the hadith page found nothing")
    pg.close()

    pg = open_page(ctx, "quran.html")
    pg.evaluate("window.__voiceSays = 'orphan'")
    pg.click(".qsearch-row .voice-btn")
    pg.wait_for_timeout(2500)
    check(len(pg.inner_text("#qWordResults")) > 40, "saying 'orphan' in the Quran word search found nothing")
    pg.close()

    pg = ctx.new_page()
    pg.add_init_script("delete window.SpeechRecognition; window.webkitSpeechRecognition = undefined;")
    pg.goto(BASE + "index.html", wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(500)
    check(pg.evaluate("document.querySelectorAll('.voice-btn').length") == 0, "a browser with no recogniser was shown a 🎤")
    return pg


@scenario
def guidance_is_a_conversation(ctx):
    """"Ask the site" (28 Dec 2026): each new question on the Guidance page
    folds the answer before it under that question's words; the same
    question twice is not kept twice; Clear empties the conversation; and a
    question typed into the header search on any page is asked there."""
    pg = open_page(ctx, "guidance.html")
    check("only from this site" in pg.inner_text(".gd-promise"), "the Guidance page does not say it answers from the site only")
    pg.fill("#situationInput", "I feel anxious")
    pg.evaluate("findGuidance()")
    pg.wait_for_timeout(600)
    pg.fill("#situationInput", "is interest haram")
    pg.evaluate("findGuidance()")
    pg.wait_for_timeout(600)
    turns = pg.evaluate("[...document.querySelectorAll('#gdHistoryList .gd-turn > summary')].map(s => s.textContent)")
    check(turns == ["I feel anxious"], "the earlier question was not kept under its words: %r" % (turns,))
    check("interest" in pg.inner_text("#guidanceResults").lower(), "the live answer is not about interest")
    check(pg.evaluate("document.querySelectorAll('#gdHistoryList [id]').length") == 0, "a folded answer kept element ids")
    pg.evaluate("findGuidance()")
    pg.wait_for_timeout(400)
    check(pg.evaluate("document.querySelectorAll('#gdHistoryList .gd-turn').length") == 1, "asking the same question again folded it twice")
    pg.evaluate("clearGuidance()")
    check(pg.evaluate("document.getElementById('gdHistory').hidden"), "Clear left the earlier questions on the page")
    pg.close()

    pg = open_page(ctx, "index.html")
    pg.click("#siteSearchBtn")
    pg.wait_for_timeout(250)
    pg.keyboard.type("how do I pray")
    with pg.expect_navigation(timeout=15000):
        pg.keyboard.press("Enter")
    check("guidance.html?q=" in pg.url, "a question in the header search did not go to the Guidance page: " + pg.url)
    return pg


@scenario
def home_daily_verse_and_rest_days(ctx):
    """The daily goal (28 Dec 2026): the home box carries one explained verse
    a day in Mushaf order, which moves on only the day after it is ticked;
    and two empty days a week do not break the run (iitwRunWithRest in
    js/wird.js, shared with the reading commitment on quran.html)."""
    pg = open_page(ctx, "index.html")
    href = pg.evaluate("(document.querySelector('.daily-tick[data-id=\"verse\"]') || {parentElement: null}).parentElement"
                       " ? document.querySelector('.daily-tick[data-id=\"verse\"]').parentElement.querySelector('a').getAttribute('href') : ''")
    check(href == "verse/1-1.html", "the daily verse of a first visit is not 1:1: " + href)
    pg.click(".daily-tick[data-id='verse']")
    pg.wait_for_timeout(200)
    check(pg.evaluate("dailyVerseToday().key") == "1-1", "ticking the daily verse changed it the same day")
    pg.evaluate("(() => { const v = JSON.parse(localStorage.getItem('iitw-daily-verse')); v.last = '2000-01-01'; localStorage.setItem('iitw-daily-verse', JSON.stringify(v)); })()")
    check(pg.evaluate("dailyVerseToday().key") == "1-2", "the next day did not bring the next explained verse")
    # rest days: a run with one empty day in its week holds; four empty days break it
    r = pg.evaluate("""(() => {
      const k = o => { const d = new Date(); d.setDate(d.getDate() + o); return iitwDayKey(d); };
      const run = days => { const set = new Set(days.map(k)); const first = days.map(k).sort()[0];
                            return iitwRunWithRest(x => set.has(x), first).days; };
      return { kept: run([-1, -2, -3, -5, -6]), broken: run([-1, -12, -13]), today: run([0, -1]) };
    })()""")
    check(r["today"] == 2, "a run of today and yesterday reads %r" % r["today"])
    check(r["broken"] == 1, "a run with a week of empty days between did not break: %r" % r["broken"])
    check(r["kept"] >= 4, "one empty day broke the run (two rest days a week): %r" % r["kept"])
    check(pg.evaluate("!!document.querySelector('.daily-rest')"), "the daily box does not say two rest days a week do not break it")
    return pg


@scenario
def quran_repeat_each_verse(ctx):
    """🔁 Repeat each verse (28 Dec 2026): the button beside Stop cycles
    off → 3 → 5 → 10 and is remembered; with ×3, Play Full Surah recites
    each verse three times before the next, and the button counts while it
    plays. A stand-in player replaces the audio (the recitation hosts are
    blocked in these tests)."""
    pg = open_page(ctx, "quran.html")
    pg.evaluate("openSurah(SURAHS[0])")
    pg.wait_for_selector("#modalBody #ayah-7", timeout=20000)
    check("Repeat: off" in pg.inner_text("#rqRepeatBtn"), "the repeat button does not start off: " + pg.inner_text("#rqRepeatBtn"))
    pg.click("#rqRepeatBtn")
    check("×3" in pg.inner_text("#rqRepeatBtn"), "one tap did not set ×3: " + pg.inner_text("#rqRepeatBtn"))
    check(pg.evaluate("localStorage.getItem('iitw-repeat')") == "3", "the repeat choice was not remembered")
    pg.evaluate("""window.__plays = []; window.__counts = [];
      iitwAudioPlay = function (url, onEnded) {
        window.__plays.push(String(url));
        window.__counts.push(document.getElementById('rqRepeatBtn').innerText);
        setTimeout(onEnded, 5);
      };
      true;""")  # not the function itself: evaluate() calls a function it is handed
    pg.evaluate("playAllAyahs()")
    pg.wait_for_function("window.__plays.length >= 21 && window._lastFinishedAyah === 7", timeout=15000)
    pg.wait_for_timeout(200)
    plays = pg.evaluate("window.__plays")
    check(len(plays) == 21, "al-Fatihah ×3 played %d recitations, not 21: %r" % (len(plays), [u.split("/")[-1] for u in plays]))
    check(plays[0] == plays[1] == plays[2] and plays[3] != plays[2] and plays[3] == plays[5],
          "the verses were not each played three times in a row")
    counts = pg.evaluate("window.__counts")
    check("2 of 3" in counts[1], "the button did not count the repetitions: %r" % counts[:3])
    check("×3" in pg.inner_text("#rqRepeatBtn"), "the button kept counting after the surah ended")
    for want in ("×5", "×10", "Repeat: off"):
        pg.click("#rqRepeatBtn")
        check(want in pg.inner_text("#rqRepeatBtn"), "the repeat button did not cycle to " + want)
    return pg


@scenario
def references_open_where_you_are(ctx):
    """Tap a reference, read it where you are (js/nav.js, REFERENCE PREVIEW,
    28 Dec 2026). A verse opens in the Mushaf text with its surah and verse
    and, on the Arabic page, the Muyassar - a group's meaning once, labelled
    with its verses; a hadith opens by the number printed (Sahih Muslim
    through js/hadith-numbers.js) with its book and number. A stand-in
    answers for the hadith edition, so the test sees exactly which numbers
    were asked for."""
    asked = []
    def edition(route):
        url = route.request.url
        asked.append(url)
        part = url.split("/editions/")[1].replace(".min.json", "")
        ed, n = part.split("/")
        route.fulfill(status=200, content_type="application/json",
                      body=json.dumps({"hadiths": [{"hadithnumber": int(n), "text": "TEXT %s %s" % (ed, n)}]}))
    ctx.route("**/hadith-api@1/editions/**", edition)
    pg = open_page(ctx, "life/character.html", lang="ar")
    pg.wait_for_selector(".lq-ref.rp-on", timeout=10000)
    check(pg.evaluate("iitwRefParse('Sahih Muslim, Book of Prayer').length") == 0, "a reference with no number became tappable")
    pg.evaluate("[...document.querySelectorAll('.lq-ref.rp-on')].find(e => /سورة القلم، الآية ٤(?![٠-٩])/.test(e.textContent)).click()")
    pg.wait_for_selector(".ref-peek .rp-ayah", timeout=10000)
    card = pg.inner_text(".ref-peek")
    check("سورة القلم" in card and "الآية ٤" in card, "the verse card does not name its surah and verse: " + card[:80])
    check(pg.evaluate("document.querySelector('.ref-peek .q-hafs').textContent === '\ufd3f' + QURAN_TEXT['68'].a[3] + '\ufd3e'"),
          "the verse card's text is not the Mushaf text of 68:4")
    check("معنى الآيات ١–٤ معًا" in card, "the Muyassar of 68:1-4 is not labelled as one meaning for the four verses")
    check("التفسير الميسّر" in card, "the verse card does not name the Muyassar")
    pg.keyboard.press("Escape")
    check(pg.evaluate("!document.querySelector('.ref-peek')"), "Escape did not close the card")
    pg.close()
    pg = open_page(ctx, "life/character.html")      # each address holds one language (30 Dec 2026)
    pg.wait_for_selector(".tad-ref.rp-on", timeout=10000)
    pg.evaluate("[...document.querySelectorAll('.tad-ref.rp-on')].find(e => /3559/.test(e.textContent)).click()")
    pg.wait_for_function("document.querySelectorAll('.ref-peek .rp-hadith').length >= 2", timeout=10000)
    first = pg.evaluate("IITW_MUSLIM_NUM['2321'][0]")
    card = pg.inner_text(".ref-peek")
    check("Sahih al-Bukhari · hadith 3559" in card and "TEXT eng-bukhari 3559" in card,
          "al-Bukhari 3559 was not shown by its own number: " + card[:120])
    check("Sahih Muslim · hadith 2321" in card and ("TEXT eng-muslim %d" % first) in card,
          "Sahih Muslim 2321 was not shown through the printed-number table")
    check(not any("eng-muslim/2321." in u for u in asked), "Sahih Muslim's printed number was asked for as a running number")
    check(not any("/ara-" in u for u in asked), "the English page asked for the Arabic text")
    pg.mouse.click(5, 300)
    check(pg.evaluate("!document.querySelector('.ref-peek')"), "a tap outside did not close the card")
    pg.set_viewport_size({"width": 375, "height": 800})
    pg.evaluate("document.querySelector('.lq-ref.rp-on').click()")
    pg.wait_for_selector(".ref-peek.rp-sheet", timeout=5000)
    check(not pg._errors, "page errors: " + "; ".join(pg._errors[:2]))
    ctx.unroute("**/hadith-api@1/editions/**")
    return pg


@scenario
def saved_verses_from_any_page(ctx):
    """«محفوظاتي» (js/nav.js, 28 Dec 2026): ☆ beside every verse in the
    reader and beside a verse page's share button saves it; the More menu on
    any page opens the list, in the Mushaf text with each verse's surah and
    number; removing works; a shared link (#saved=…) shows those verses -
    never an invalid one - and adds them to the reader's own list."""
    pg = open_page(ctx, "quran.html", lang="ar")
    pg.evaluate("localStorage.removeItem('iitw-saved')")
    pg.evaluate("openSurah(SURAHS[1])")
    pg.wait_for_selector("#ayah-255 .save-verse", timeout=20000)
    check(pg.evaluate("document.querySelectorAll('#modalBody .save-verse').length") == 286, "not every verse has its ☆")
    pg.click("#ayah-255 .save-verse")
    check(pg.inner_text("#ayah-255 .save-verse").strip() == "★", "the ☆ did not turn into ★ when saved")
    check(pg.evaluate("localStorage.getItem('iitw-saved')") == '["2-255"]', "the verse was not stored")
    pg.evaluate("closeModal()")
    pg.goto(pg.url.split("/quran.html")[0] + "/life/character.html")
    pg.wait_for_selector("#svMenu", state="attached", timeout=10000)
    check("محفوظاتي (١)" in pg.evaluate("document.getElementById('svMenu').textContent"), "the More menu does not count the saved verse")
    pg.evaluate("document.getElementById('svMenu').click()")
    pg.wait_for_selector(".sv-panel .sv-item", timeout=10000)
    item = pg.inner_text(".sv-panel .sv-item")
    check("سورة البقرة · الآية ٢٥٥" in item, "the saved verse does not show its surah and number: " + item[:60])
    check(pg.evaluate("document.querySelector('.sv-item .q-hafs').textContent === '\ufd3f' + QURAN_TEXT['2'].a[254] + '\ufd3e'"),
          "the saved verse is not the Mushaf text of 2:255")
    pg.click(".sv-item .sv-del")
    check(pg.evaluate("localStorage.getItem('iitw-saved')") == "[]", "removing did not remove the verse")
    pg.keyboard.press("Escape")
    pg.goto(pg.url.split("/life/")[0] + "/verse/94-5.html#saved=1-1,94-5,999-1")
    pg.wait_for_selector(".sv-panel .sv-keep", timeout=10000)
    keys = pg.evaluate("[...document.querySelectorAll('.sv-item')].map(i => i.getAttribute('data-key'))")
    check(keys == ["1-1", "94-5"], "the shared link did not show exactly its valid verses: %r" % keys)
    pg.click(".sv-keep")
    check(pg.evaluate("localStorage.getItem('iitw-saved')") == '["1-1","94-5"]', "adding the shared verses kept the wrong order or missed one")
    pg.keyboard.press("Escape")
    check(pg.evaluate("(document.querySelector('.share-verse + .save-verse') || {}).textContent || ''").startswith("★"),
          "the verse page's ☆ beside its share button does not show it is saved")
    pg.evaluate("localStorage.removeItem('iitw-saved')")
    check(not pg._errors, "page errors: " + "; ".join(pg._errors[:2]))
    return pg


@scenario
def ten_languages_a_surah_page(ctx):
    """30 December 2026: "put the 10 most spoken languages by Muslims". A page in
    one of them (tools/build-lang-pages.py) speaks only that language, buttons
    included, and its visit is recorded in that language."""
    import json
    rows = []
    ctx.route("**supabase.co**", lambda r: (rows.extend(json.loads(r.request.post_data or "[]")), r.fulfill(status=201, body=""))[1])
    pg = open_page(ctx, "tr/surah/112.html?lbq-test=1")
    check(pg.evaluate("document.documentElement.lang") == "tr", "the Turkish page does not say it is Turkish")
    check(visible_count(pg, ".lv") == 4 and visible_count(pg, ".lv-say") == 4, "al-Ikhlas: not four verses, each with its simple explanation")
    check(pg.inner_text(".vp-listen-btn").strip() == "▶ Sureyi dinle", "the listen button: %r" % pg.inner_text(".vp-listen-btn"))
    check(pg.evaluate("document.querySelectorAll('.vp-reciter-pick option').length") > 3, "no reciters to choose from")
    check(pg.get_attribute("#themeToggle", "title") == "Gece modu", "the night button is not in Turkish")
    pg.click("#themeToggle")
    check(pg.evaluate("document.documentElement.getAttribute('data-theme')") == "dark", "the night button does nothing")
    check(pg.get_attribute("#themeToggle", "title") == "Gündüz modu", "the day button is not in Turkish")
    said = pg.evaluate("document.body.innerText")
    for w in ("Listen", "Reciter", "undefined", "استمع"):
        check(w not in said, "a word of another language on the Turkish page: " + w)
    pg.click(".lp-langs summary")
    check(pg.evaluate("document.querySelector('.lp-langs').open") and visible_count(pg, ".lp-langs a") == 12, "the list of languages does not open with its twelve")
    check(pg.inner_text(".lp-langs a[aria-current]") == "Türkçe", "the list does not mark the page's own language")
    pg.keyboard.press("Escape")
    check(not pg.evaluate("document.querySelector('.lp-langs').open"), "Escape does not close the list")
    pg.wait_for_timeout(2800)
    check(any(r["event"] == "view" and r["lang"] == "tr" and r["page"].endswith("/tr/surah/112.html") for r in rows),
          "the visit is not recorded as Turkish: %r" % rows[:2])
    pg.click(".lp-langs summary")
    pg.click(".lp-langs a[lang=ur]")
    pg.wait_for_load_state("networkidle")
    check(pg.url.split("?")[0].endswith("/ur/surah/112.html"), "the list does not lead to the same surah in Urdu: " + pg.url)
    check(pg.evaluate("document.documentElement.dir") == "rtl", "Urdu is not right to left")
    check(re.search("[\u0621-\u064a]", pg.evaluate("document.querySelector('.vp-reciter-pick option').textContent")), "the reciters are not in Arabic letters")
    pg.evaluate("localStorage.setItem('iitw-lang','ar')")
    pg.click(".lp-langs summary")
    pg.click(".lp-langs a[lang=en]")
    pg.wait_for_load_state("networkidle")
    check(pg.url.split("?")[0].endswith("/surah/112.html") and "/ar/" not in pg.url, "English chosen, but the page opened is " + pg.url)
    return pg


@scenario
def ten_languages_long_surah_home_and_missing_sound(ctx):
    """A surah not explained yet in the language says so and leads to where it
    is; "go to verse"; the translator's notes; the list of all surahs; and a
    recitation that cannot play says so in the reader's words."""
    pg = open_page(ctx, "fr/surah/2.html")
    check(pg.evaluate("(document.querySelector('meta[name=robots]') || {}).content") == "noindex, follow", "a page that only repeats a published translation is offered to search engines")
    check(visible_count(pg, ".lv") == 286 and visible_count(pg, ".lv-say") == 0, "al-Baqarah in French: wrong verses")
    pg.fill(".lp-goto input", "255")
    pg.click(".lp-goto button")
    pg.wait_for_timeout(700)
    top = pg.evaluate("document.getElementById('v255').getBoundingClientRect().top")
    check(0 <= top < 260 and pg.url.endswith("#v255"), "go to verse 255 stopped at %s" % top)
    pg.click("#v1 .lv-fn summary")
    check(visible_count(pg, "#v1 .lv-fn p") >= 1, "the translator's note does not open")
    pg.click(".vp-listen-btn")
    pg.wait_for_selector(".vp-listen-msg:not([hidden])", timeout=15000)
    check("internet" in pg.inner_text(".vp-listen-msg"), "no word in French that the sound needs a connection")
    pg.goto(BASE + "bn/index.html", wait_until="networkidle")
    lists = pg.evaluate("[...document.querySelectorAll('.lp-list')].map(l => [...l.querySelectorAll('a')].map(a => parseInt(a.getAttribute('href').split('/').pop())))")
    # what the home must show is read from the translation itself, so the test grows with it
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lang", "explain", "bn.txt"), encoding="utf-8") as f:
        told = sorted(int(x[2:]) for x in f if re.match(r"# \d+\s*$", x))
    check(len(told) >= 28 and lists == [[n for n in told if n == 1 or n > 77], [n for n in told if 1 < n < 78], list(range(1, 115))],
          "the Bengali home does not list its surahs: %r, the translation holds %r" % (lists[:2], told))
    check(pg.evaluate("document.querySelectorAll('link[rel=alternate]').length") == 13, "the home does not name its twelve sisters")
    pg.click(".lp-list a[href='bn/surah/1.html']")
    pg.wait_for_load_state("networkidle")
    check(visible_count(pg, ".lv-say") == 7, "al-Fatihah in Bengali: not seven explained verses")
    pg.goto(BASE + "sw/surah/36.html", wait_until="networkidle")
    check(visible_count(pg, ".lv-say") == 83 and visible_count(pg, ".lv") == 83, "Ya-Sin in Swahili: not every verse has its simple explanation")
    check(pg.query_selector("meta[name=robots]") is None, "an explained surah is still hidden from search engines")
    check("Sahih al-Bukhari 4803" in pg.inner_text("main"), "the source of the note under Ya-Sin 38 is missing")
    return pg


@scenario
def ten_languages_offered_to_their_readers(ctx):
    """One line under the header for a phone that speaks one of the ten, to
    the same surah; closed once, closed for good. Nobody else sees it."""
    pg = open_page(ctx, "surah/112.html")
    check(visible_count(pg, ".lang-offer") == 0, "an English phone in America is offered another language")
    for locale, words, where in (("tr-TR", "Türkçe", "/tr/surah/112.html"), ("en-PK", "اردو", "/ur/surah/112.html")):
        c = ctx.browser.new_context(locale=locale, viewport={"width": 390, "height": 844}, service_workers="block")
        try:
            for host in BLOCK:
                c.route("**" + host + "**", lambda r: r.abort())
            q = open_page(c, "surah/112.html")
            check(visible_count(q, ".lang-offer a") == 1 and words in q.inner_text(".lang-offer"), "%s: not offered its language" % locale)
            check(q.evaluate("document.documentElement.scrollWidth - innerWidth") <= 0, "the offer makes the page wider than the phone")
            href = q.evaluate("document.querySelector('.lang-offer a').href")
            check(href.endswith(where), "%s: the offer leads to %s" % (locale, href))
            q.goto(BASE + "quran.html", wait_until="networkidle")
            check(q.evaluate("document.querySelector('.lang-offer a').href").endswith(where[:4]), "a page with no sister does not lead to the language's home")
            q.click(".lang-offer button")
            q.goto(BASE + "hadith.html", wait_until="networkidle")
            check(visible_count(q, ".lang-offer") == 0, "closed, and back again on the next page")
            check(not q._errors, "page errors: " + "; ".join(q._errors[:2]))
        finally:
            c.close()
    return pg


def main():
    want = [a for a in sys.argv[1:] if not a.startswith("--")]
    part = next((a[7:].split("/") for a in sys.argv[1:] if a.startswith("--part=")), ["1", "1"])
    part, parts = int(part[0]), int(part[1])
    passed, failed, at = [], [], 0
    with sync_playwright() as p:
        args = ["--autoplay-policy=no-user-gesture-required"]
        b = (p.chromium.launch(channel=CHANNEL, headless=True, args=args) if CHANNEL
             else p.chromium.launch(headless=True, args=args))
        for fn in SCENARIOS:
            if want and not any(w in fn.__name__ for w in want):
                continue
            at += 1
            if (at - 1) % parts != part - 1:
                continue
            ctx = b.new_context(viewport={"width": 1280, "height": 900}, service_workers="block")
            # the same minute open_page() gives a page: with two parts side by side a
            # plain pg.goto() has run past Playwright's own 30 seconds and failed for nothing
            ctx.set_default_navigation_timeout(60000)
            blocked = BLOCK if not getattr(fn, "needs_network", False) else ("abacus.jasoncameron.dev", "countapi.mileshilliard.com")
            for host in blocked:
                ctx.route("**" + host + "**", lambda r: r.abort())
            try:
                pg = fn(ctx)
                errs = getattr(pg, "_errors", []) if pg else []
                if errs:
                    raise Fail("JavaScript error: " + errs[0])
                passed.append(fn.__name__)
                print("PASS  " + fn.__name__, flush=True)
            except Fail as e:
                failed.append(fn.__name__)
                print("FAIL  %s — %s" % (fn.__name__, e), flush=True)
            except Exception as e:
                failed.append(fn.__name__)
                print("ERROR %s — %s" % (fn.__name__, str(e).splitlines()[0][:220]), flush=True)
            finally:
                ctx.close()
        b.close()
    print("\n%d passed, %d failed" % (len(passed), len(failed)))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
