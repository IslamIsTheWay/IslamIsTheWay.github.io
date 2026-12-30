# -*- coding: utf-8 -*-
"""DOES THE SITE WORK WITH NO CONNECTION? The owner's own test, automated.

He asked (28 December 2026): "when I'm outside, I can click on the icon for
the website and it opens normally with the saved information in. Just you
could not see the videos in the last of the main page, but other than that,
you can watch it and read it normally ... I want that to be done properly."

So: a fresh phone-sized browser with the service worker ON opens the site
once, online, the way a visitor does before going out; waits until the site
says it is saved (js/main.js, iitwWarmOfflineCache); then the connection is
CUT and every page and feature a reader reaches from the icon is opened.
Anything that does not open, opens empty, or throws is a failure. Then the
same with a connection that never answers — a phone outside with one bar of
signal, which is not the same thing as airplane mode.

    python -X utf8 tools/offlinecheck.py           English reader
    python -X utf8 tools/offlinecheck.py --ar      Arabic reader
    python -X utf8 tools/offlinecheck.py --books   also save the hadith books first

IT RUNS ITS OWN SERVER (port 8797; 8798 with --ar), because "offline" must be offline for
the service worker too: the browser's own offline switch does not stop
requests the worker makes, and a test that left them running would pass
with the connection still there. So the connection is cut by STOPPING the
server (its own process, by its handle — nothing else is touched), and the
weak signal is a server that takes every request and answers none.

The service worker is allowed (functest.py blocks it); Edge is used, as
everywhere here. Nothing is sent anywhere: the visitors' inbox is played by
a stand-in.
"""
import json, os, re, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AR = "--ar" in sys.argv
PORT = 8798 if AR else 8797              # the two languages can run side by side
BASE = "http://localhost:%d/" % PORT
BOOKS = "--books" in sys.argv
P = "ar/" if AR else ""
results = []


def note(name, ok, detail=""):
    results.append((name, ok, detail))
    print(("PASS  " if ok else "FAIL  ") + name + ("" if ok else " — " + detail), flush=True)


def opened(pg):
    """Not the not-saved page, and something written on it."""
    title = pg.title()
    body = pg.evaluate("document.body ? document.body.innerText.length : 0")
    bad = "Not saved on this device" in title or "غير محفوظة" in title
    return (not bad and body > 400), "%s (%d characters)" % (title[:70], body)


def serve():
    """The site, from this folder, on PORT — until stopped."""
    proc = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", REPO],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(50):
        try:
            socket.create_connection(("127.0.0.1", PORT), 0.2).close()
            return proc
        except OSError:
            time.sleep(0.1)
    raise SystemExit("the test server did not start on %d" % PORT)


HANG = ("import socket,time\n"
        "s=socket.socket();s.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)\n"
        "s.bind(('127.0.0.1',%d));s.listen(100);held=[]\n"
        "while True:\n  held.append(s.accept())\n" % PORT)


def stop(proc):
    if proc and proc.poll() is None:
        proc.terminate()
        try:
            proc.wait(5)
        except Exception:
            proc.kill()


def main():
    errors = []
    inbox = []
    server = serve()
    hang = None
    try:
        return run(errors, inbox, server)
    finally:
        stop(server)


def run(errors, inbox, server):
    hang = None
    with sync_playwright() as p:
        b = p.chromium.launch(channel="msedge", headless=True)
        ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                            service_workers="allow")

        def stand_in(route):
            inbox.append(route.request.post_data or "")
            route.fulfill(status=200, content_type="application/json", body='{"ok":true,"id":1}',
                          headers={"Access-Control-Allow-Origin": "*"})
        ctx.route(re.compile(r"supabase\.co/rest/v1/rpc/lbq_message"), stand_in)
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: errors.append((pg.url, str(e)[:160])))
        pg.add_init_script("try{if(!sessionStorage.getItem('oc')){sessionStorage.setItem('oc','1');"
                           "localStorage.setItem('iitw-lang','%s');}}catch(e){}" % ("ar" if AR else "en"))

        # ---- online, once: what a visitor does before going out
        pg.goto(BASE + P + "index.html", wait_until="networkidle", timeout=90000)
        stamp = pg.evaluate("iitwSiteStamp()")
        t0 = time.time()
        st = None
        while time.time() - t0 < 900:
            st = pg.evaluate("JSON.parse(localStorage.getItem('iitw-offline') || 'null')")
            if st and st.get("ready") and st.get("stamp") == stamp:
                break
            pg.wait_for_timeout(2000)
        ok = bool(st and st.get("ready") and st.get("stamp") == stamp)
        note("the site says it is saved for offline use", ok, "after %d s: %r" % (time.time() - t0, st))
        if ok:
            print("      saved %d files in %.0f s (%d the server no longer has)" % (st["total"], time.time() - t0, st.get("missing", 0)), flush=True)
        # every file in the worker's list really is in the cache
        missing = pg.evaluate("""async () => {
            const reg = await navigator.serviceWorker.ready;
            const info = await iitwAskWorker(reg.active);
            const extras = await iitwOfflineExtras();
            const out = [], kinds = {fonts: 0, pictures: 0, raghib: 0};
            for (const u of info.list.concat(extras)) if (!(await caches.match(u, {ignoreSearch: true}))) out.push(u);
            extras.forEach(u => { if (/gstatic/.test(u)) kinds.fonts++; else if (/^img\\//.test(u)) kinds.pictures++; else if (/raghib/.test(u)) kinds.raghib++; });
            return [info.list.length + extras.length, out, kinds];
        }""")
        note("every file the site needs is in the cache (%d; typefaces %d, pictures %d, ar-Raghib %d)"
             % (missing[0], missing[2]["fonts"], missing[2]["pictures"], missing[2]["raghib"]), not missing[1],
             "%d missing, e.g. %r" % (len(missing[1]), missing[1][:5]))
        toast = pg.evaluate("(document.getElementById('svToast') || {}).innerText || ''")
        note("the reader is told the site is saved", ("✓" in toast) or not ok, "no toast: %r" % toast[:80])

        if BOOKS:
            pg.evaluate("iitwOpenOffline()")
            pg.wait_for_selector(".off-books-btn", timeout=20000)
            pg.click(".off-books-btn")
            t0 = time.time()
            done = False
            while time.time() - t0 < 900:
                done = pg.evaluate("(JSON.parse(localStorage.getItem('iitw-offline-books') || '{}').ready) || false")
                if done:
                    break
                pg.wait_for_timeout(2000)
            note("the hadith books are saved", bool(done), "not saved after 15 minutes")
            pg.evaluate("iitwCloseOffline()")

        # ---- the connection is cut: the server stops, and the browser goes offline
        stop(server)
        ctx.set_offline(True)
        probe = pg.evaluate("""Promise.all([
            fetch('https://example.com/?' + Date.now(), {mode: 'no-cors'}).then(() => 'reached', () => 'blocked'),
            fetch('probe-' + Date.now() + '.txt').then(r => String(r.status), () => 'blocked')])""")
        note("the connection is really cut (for the page and for the worker)",
             probe[0] == "blocked" and probe[1] in ("504", "blocked"), "still reached: %r" % (probe,))

        def page(name, path, extra=None, wait=1200):
            try:
                pg.goto(BASE + path, wait_until="load", timeout=30000)
                pg.wait_for_timeout(wait)
                ok, detail = opened(pg)
                if ok and extra:
                    ok, detail = extra()
                note(name, ok, detail)
            except Exception as e:
                note(name, False, str(e).splitlines()[0][:160])

        def has(sel, n=1):
            def f():
                got = pg.evaluate("s => [...document.querySelectorAll(s)].filter(e => e.getClientRects().length).length", sel)
                return (got >= n), "%s: %d shown, expected at least %d" % (sel, got, n)
            return f

        def home_check():
            ok, d = has("#dailyBox *", 3)()
            if not ok:
                return ok, d
            pg.wait_for_timeout(800)
            notice = pg.evaluate("(() => { const n = document.getElementById('offNotice'); return n && !n.hidden ? n.innerText : ''; })()")
            if "📴" not in notice:
                return False, "the page does not say it is the saved copy"
            vid = pg.evaluate("(() => { const s = document.getElementById('recitationsSection'); "
                              "return s && s.style.display !== 'none' ? (s.querySelector('.rec-offline') || {}).innerText || 'cards' : 'hidden'; })()")
            if vid == "cards":
                return False, "the videos section shows its cards with no connection"
            return True, ""
        page("home page (the saved copy, and the videos say they need a connection)", P + "index.html", home_check)
        page("home page from the installed icon (start_url index.html)", "index.html", has("h1"))
        if AR:
            note("...and an Arabic reader lands on the Arabic home page", "/ar/" in pg.url, pg.url)

        def reader():
            pg.wait_for_selector("#surahModal.open #ayah-255", timeout=15000)
            kursi = pg.evaluate("QURAN_TEXT['2'].a[254].slice(0, 20)")
            if kursi not in pg.inner_text("#ayah-255"):
                return False, "al-Kursi's text is not in the reader"
            pg.wait_for_timeout(1500)
            if AR:
                m = pg.evaluate("(document.querySelector('#ayah-255 .muyassar') || {innerText: ''}).innerText.length")
                if m < 20:
                    return False, "the Muyassar is missing under 2:255"
            else:
                e = pg.evaluate("(document.querySelector('#ayah-255 .translation-text') || {innerText: ''}).innerText.length")
                if e < 20:
                    return False, "the translation is missing under 2:255"
            return True, ""
        page("Quran reader, al-Baqarah 255", P + "quran.html#surah-2-255", reader, 2500)

        def last_surah():
            pg.wait_for_selector("#surahModal.open #ayah-6", timeout=15000)
            return True, ""
        page("Quran reader, an-Nas", P + "quran.html#surah-114-1", last_surah, 2500)

        def explained():
            if "/verse/2-286.html" in pg.url:
                return has(".vp-verse .q-hafs")()
            if "quran.html#explain-2-286" not in pg.url:
                return False, "landed on " + pg.url
            pg.wait_for_selector("#surahModal.open #ayah-286", timeout=15000)
            pg.wait_for_timeout(1500)
            open_box = pg.evaluate("[...document.querySelectorAll('#modalBody .tad-ayah')].filter(e => !e.classList.contains('tad-hidden') && e.getClientRects().length).length")
            return (open_box > 0), "the reader opened, but with no explanation showing"
        page("an explained verse never opened before (opens in the reader, explained)", P + "verse/2-286.html", explained, 3500)
        def simple(s, a):
            """A verse no older explanation covers: still its page's place in the reader, its box open."""
            def f():
                if "/verse/%d-%d.html" % (s, a) in pg.url:
                    return has(".vp-verse .q-hafs")()
                if "quran.html#explain-%d-%d" % (s, a) not in pg.url:
                    return False, "landed on " + pg.url
                pg.wait_for_selector("#surahModal.open #ayah-%d" % a, timeout=15000)
                pg.wait_for_timeout(1500)
                n = pg.evaluate("a => { const b = document.querySelector('#modalBody .tad-ayah[data-x=\"' + a + '\"]'); "
                                "return b && b.getClientRects().length ? b.innerText.length : 0 }", a)
                return n > 60, "the reader opened, but the verse's box holds %d letters" % n
            return f
        page("a verse with no older explanation, never opened before (opens in the reader)", P + "verse/50-4.html", simple(50, 4), 3500)
        page("the list of the surahs", P + "verse/index.html", has("a[href*='surah/']", 114))
        def surah_page():
            if "/surah/67.html" in pg.url:
                return has(".sp-ayah", 30)()
            if "quran.html#surah-67" not in pg.url:
                return False, "landed on " + pg.url
            pg.wait_for_selector("#surahModal.open #ayah-30", timeout=15000)
            return True, ""
        page("a surah's page never opened before (opens in the reader)", P + "surah/67.html", surah_page, 3000)
        page("The Quran in Your Life", P + "life.html", has("a[href*='life/']", 20))
        page("a life section", P + "life/children.html", has(".lq-verse, .lq-card, article", 5))
        page("Hadith: the highlights", P + "hadith.html", None, 2500)
        for name, path in (("Sunnah", "sunnah.html"), ("Stories", "stories.html"), ("Judgement Day", "judgement.html"),
                           ("Golden Age", "golden.html"), ("Prophets", "prophets.html"), ("Companions", "companions.html"),
                           ("Courses", "courses.html")):
            page(name, P + path)
        page("Guidance: a question", P + "guidance.html?q=" + ("الصبر" if AR else "patience"), None, 3000)
        page("Search: a name", P + "search.html?q=" + ("موسى" if AR else "Musa"), None, 2500)
        page("Verify", P + "verify.html")

        # the page of one thing (answers/, prophets/ …) never opened before: the main page that holds the same thing
        page("All topics", P + "topics.html", has("a[href*='answers/']", 10))
        for name, path, main in (("an answer's own page", "answers/is-music-haram.html", "guidance.html"),
                                 ("a prophet's own page", "prophets/yusuf.html", "prophets.html"),
                                 ("a stage of the Judgement", "judgement/the-scales.html", "judgement.html")):
            page(name + " never opened before (opens where the site holds it)", P + path,
                 (lambda m: lambda: ((P + m) in pg.url, "landed on " + pg.url))(main), 1800)

        # a page that is not saved and stands nowhere else: the not-saved page, in the reader's language, styled,
        # its links at the root
        try:
            pg.goto(BASE + P + "nowhere/no-such-page.html", wait_until="load", timeout=30000)
            pg.wait_for_timeout(800)
            got = pg.evaluate("""(() => ({ title: document.title, lang: document.documentElement.lang,
                rules: [...document.styleSheets].reduce((n, s) => { try { return n + s.cssRules.length } catch (e) { return n } }, 0),
                link: (() => { const a = [...document.querySelectorAll('.cta-row a')].find(x => x.getClientRects().length);
                               return a ? new URL(a.href).pathname : '' })() }))()""")
            want_title = "غير محفوظة" if AR else "Not saved on this device"
            want_link = "/ar/" if AR else "/index.html"
            ok = (want_title in got["title"] and got["lang"] == ("ar" if AR else "en") and got["rules"] > 500
                  and got["link"] == want_link)
            note("a page not saved says so, in the reader's language, styled, with working links", ok, repr(got))
        except Exception as e:
            note("a page not saved says so", False, str(e).splitlines()[0][:160])

        def saved_panel():
            pg.evaluate("iitwOpenSaved()")
            pg.wait_for_selector(".sv-panel", timeout=8000)
            return True, ""
        page("my saved verses", P + "index.html", saved_panel, 1500)

        def off_panel():
            pg.evaluate("iitwOpenOffline()")
            pg.wait_for_selector(".off-panel .off-status .off-ok", timeout=8000)
            t = pg.inner_text(".off-panel .off-status")
            return ("✓" in t), "the panel does not say it is saved: " + t[:80]
        page("the «without internet» panel says it is saved", P + "index.html", off_panel, 1500)

        def ref_card():
            pg.click(".rp-on")
            pg.wait_for_selector(".rp-ayah", timeout=15000)
            return True, ""
        page("tap a Quran reference", P + "life/character.html", ref_card, 1200)

        def hadith_card():
            n = pg.evaluate("""(() => { const e = [...document.querySelectorAll('.rp-on')].find(x => /Bukhari|البخاري/.test(x.textContent));
                                       if (!e) return 0; e.click(); return 1; })()""")
            if not n:
                return False, "no Bukhari reference on the page to tap"
            pg.wait_for_timeout(2500)
            if BOOKS:
                t = pg.evaluate("(document.querySelector('.rp-hadith') || {innerText: ''}).innerText.length")
                return (t > 30), "the hadith's text did not come from the saved book"
            t = pg.evaluate("(document.querySelector('.off-open-link') || {innerText: ''}).innerText")
            return bool(t), "no way to the saved books is offered"
        page("tap a hadith reference" + (" (from the saved book)" if BOOKS else " (says where to save the books)"),
             P + "sunnah.html", hadith_card, 1500)

        def fonts():
            pg.wait_for_timeout(1500)
            f = pg.evaluate("""document.fonts ? [...document.fonts].filter(x => x.status === 'loaded').map(x => x.family.replace(/"/g, '')) : []""")
            want = ["Amiri"] if AR else ["Poppins"]
            miss = [w for w in want if w not in f]
            return (not miss), "fonts not available offline: %r (loaded: %r)" % (miss, sorted(set(f)))
        page("the site's typefaces", P + "quran.html", fonts, 2000)

        def pictures():
            pg.wait_for_timeout(1200)
            bad = pg.evaluate("""[...document.images].filter(i => i.getClientRects().length && i.complete && !i.naturalWidth
                                   && !/ytimg|youtube/.test(i.src)).map(i => i.src)""")
            bg = pg.evaluate("""(async () => {
                const urls = new Set();
                document.querySelectorAll('*').forEach(e => {
                  const m = /url\\("?([^")]+)"?\\)/.exec(getComputedStyle(e).backgroundImage || '');
                  if (m && /\\/img\\//.test(m[1])) urls.add(m[1]);
                });
                const out = [];
                for (const u of urls) if (!(await caches.match(u, {ignoreSearch: true}))) out.push(u);
                return out;
            })()""")
            return (not bad and not bg), "pictures missing: %r %r" % (bad[:3], bg[:3])
        page("pictures on the home page", P + "index.html", pictures, 1500)

        def switch():
            # on a phone the switch is inside the menu: pressed the way the menu's own button would
            pg.evaluate("document.getElementById('langToggle').click()")
            pg.wait_for_timeout(2500)
            ok, d = opened(pg)
            want = "en" if AR else "ar"
            got = pg.evaluate("document.documentElement.lang")
            return (ok and got == want), "after the switch: lang %s, %s" % (got, d)
        page("switching language with no connection", P + "hadith.html", switch, 1200)
        # the reader's own language again, for what follows
        pg.evaluate("localStorage.setItem('iitw-lang', '%s')" % ("ar" if AR else "en"))

        def message():
            pg.fill("#iitwFbMsg", "offlinecheck: a test message written with no connection")
            pg.click("#feedback button[type=submit]")
            pg.wait_for_timeout(800)
            t = pg.inner_text("#iitwFbNote")
            kept = pg.evaluate("JSON.parse(localStorage.getItem('iitw-outbox') || '[]').length")
            return ("📴" in t and kept == 1), "note %r, kept %d" % (t[:60], kept)
        page("a message written with no connection is kept", P + "index.html", message, 1200)

        # ---- the connection comes back: the message goes by itself
        ctx.set_offline(False)
        pg.wait_for_timeout(5000)
        left = pg.evaluate("JSON.parse(localStorage.getItem('iitw-outbox') || '[]').length")
        note("...and is sent by itself when the connection comes back",
             left == 0 and any("offlinecheck" in x for x in inbox), "left %d, inbox %r" % (left, [x[:40] for x in inbox]))

        # ---- one bar of signal: a server that takes every request and answers none
        # the browser's own short-lived copies go first, so the worker's saved copy is all there is
        ctx.new_cdp_session(pg).send("Network.clearBrowserCache")
        hang = subprocess.Popen([sys.executable, "-c", HANG], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            time.sleep(1.0)
            t0 = time.time()
            try:
                pg.goto(BASE + P + "quran.html", wait_until="domcontentloaded", timeout=30000)
                took = time.time() - t0
                ok, d = opened(pg)
                # 3 s for the page (sw.js SLOW_PAGE_MS), then every saved file at once
                note("a phone with one bar of signal still opens the saved page (%.1f s)" % took, ok and took < 6, d)
            except Exception as e:
                note("a phone with one bar of signal still opens the saved page", False, str(e).splitlines()[0][:160])
        finally:
            b.close()
            stop(hang)
    kinds = sorted(set(e[1][:110] for e in errors))
    note("no script errors with no connection", not errors, "%d: %r" % (len(errors), kinds[:4]))
    bad = [r for r in results if not r[1]]
    print("\n%d checks, %d failed" % (len(results), len(bad)))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
