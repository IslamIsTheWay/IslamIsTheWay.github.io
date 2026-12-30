#!/usr/bin/env python3
"""The reference preview, checked twice (js/nav.js, REFERENCE PREVIEW).

1. THE READING, IMPLEMENTED TWICE. Every reference line on the pages
   below is read by the page's own JavaScript (window.iitwRefParse) and,
   separately, by the Python twin here, written from the same rules. Any
   line the two read differently is printed: one of them is wrong.

2. EVERY HADITH NUMBER EXISTS. Each distinct (book, number) the site cites
   is fetched from the edition the preview reads - the same per-hadith
   files, through js/hadith-numbers.js for Sahih Muslim. A number the
   edition lacks is printed with the line that cites it: either the
   site's number is wrong, or the preview will say it cannot show it.

    python -X utf8 tools/refcheck.py http://localhost:8791
    python -X utf8 tools/refcheck.py http://localhost:8791 --no-fetch   # step 1 only
"""
import io, json, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions"
PAGES = ["index.html", "sunnah.html", "hadith.html", "golden.html", "prophets.html", "angels.html",
         "judgement.html", "companions.html", "stories.html", "life.html", "verify.html",
         "guidance.html?q=I%20feel%20anxious%20about%20the%20future",
         "guidance.html?q=how%20do%20I%20treat%20my%20parents",
         "guidance.html?q=I%20lost%20my%20job"]
PAGES += ["life/" + f for f in sorted(os.listdir(os.path.join(ROOT, "life"))) if f.endswith(".html")]
PAGES += ["miracles.html"] + ["miracles/" + f for f in sorted(os.listdir(os.path.join(ROOT, "miracles"))) if f.endswith(".html")]
PAGES += ["verse/" + f for f in ("1-1.html", "2-255.html", "2-286.html", "3-190.html", "18-10.html", "94-5.html")]

VC = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,
      227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,
      24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,
      21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6]

BOOK_NAMES = [
    r"Sahih\s+al-Bukhari", r"Sahih\s+Muslim", r"Sunan\s+Ab[ui]\s+Dawud", r"Jami['\u2019]?\s+at-Tirmidhi",
    r"Sunan\s+an-Nasa['\u2019]?i", r"Sunan\s+Ibn\s+Majah", r"Musnad\s+Ahmad",
    r"صحيح\s+البخاري", r"صحيح\s+مسلم", r"سنن\s+أبي\s+داود", r"جامع\s+الترمذي", r"سنن\s+النسائي",
    r"سنن\s+ابن\s+ماجه", r"مسند\s+أحمد",
    r"al-Bukhari", r"Bukhari", r"Muslim", r"Ab[ui]\s+Dawud", r"at-Tirmidhi", r"Tirmidhi", r"an-Nasa['\u2019]?i",
    r"Nasa['\u2019]?i", r"Ibn\s+Majah", r"Ahmad",
    r"البخاري", r"مسلم", r"أبو\s+داود", r"أبي\s+داود", r"الترمذي", r"النسائي", r"ابن\s+ماجه", r"أحمد"]
BOOK_RE = re.compile("(" + "|".join(BOOK_NAMES) + ")")
NUMS = r"(\d{1,5}(?:\s*(?:,|،|and|&|و)\s*\d{1,5})*)"
FULL_NUM = re.compile(r"\s*[,،]?\s*(?:(?:Book|Kitab|كتاب)[^,،\d]*[,،]\s*)?"
                      r"(?:(?:Hadith|hadith|No\.?|no\.|#|حديث|رقم)\s*)?\(?\s*" + NUMS)
BARE_NUM = re.compile(r"\s*[,،]?\s*\(?\s*" + NUMS)
Q_RE = re.compile(r"(^|[^\d:./])(\d{1,3}):(\d{1,3})(?:\s*-\s*(\d{1,3}))?(?![\d:])")


def book_id(name):
    for pat, i in ((r"Bukhari|البخاري", "bukhari"), (r"Muslim|مسلم", "muslim"), (r"Dawud|داود", "abudawud"),
                   (r"Tirmidhi|الترمذي", "tirmidhi"), (r"Nasa|النسائي", "nasai"), (r"Majah|ماجه", "ibnmajah")):
        if re.search(pat, name):
            return i
    return ""


def norm(t):
    t = "".join(chr(ord(c) - 0x660 + 48) if "\u0660" <= c <= "\u0669" else
                chr(ord(c) - 0x6F0 + 48) if "\u06F0" <= c <= "\u06F9" else c for c in t or "")
    t = re.sub("[\u200e\u200f\u061c]", "", t)
    return re.sub(r"(\d)\s*[\u2013\u2012]\s*(\d)", r"\1-\2", t)


def parse(text):
    t = norm(text)
    out, seen = [], set()
    pos = 0
    while True:
        m = Q_RE.search(t, pos)
        if not m:
            break
        pos = m.end()
        s, a = int(m.group(2)), int(m.group(3))
        b = int(m.group(4)) if m.group(4) else a
        if s < 1 or s > 114 or a < 1 or b < a or b > VC[s - 1]:
            continue
        k = "q:%d:%d-%d" % (s, a, b)
        if k not in seen:
            seen.add(k)
            out.append((m.start(), k))
    hits = [(m.group(1), m.start(), m.end()) for m in BOOK_RE.finditer(t)]
    for i, (name, at, end) in enumerate(hits):
        bid = book_id(name)
        if not bid:
            continue
        seg = t[end:hits[i + 1][1] if i + 1 < len(hits) else len(t)]
        seg = re.split("[\u2014;\u061b\u00b7|\n]", re.sub(r"\([^)\d]*\)", " ", seg))[0]
        full = re.match(r"(Sahih|Sunan|Jami|Musnad|صحيح|سنن|جامع|مسند)", name)
        nm = (FULL_NUM if full else BARE_NUM).match(seg)
        if not nm:
            continue
        for x in re.split(r"\s*(?:,|،|and|&|و)\s*", nm.group(1)):
            if not x.isdigit() or int(x) == 0:
                continue
            k = "%s:%d" % (bid, int(x))
            if k not in seen:
                seen.add(k)
                out.append((at, k))
    out.sort(key=lambda p: p[0])
    return [k for _, k in out]


JS = """() => { const out = []; document.querySelectorAll('[data-rp]').forEach(e => {
  const t = e.textContent; out.push([t, window.iitwRefParse(t).map(r => r.k === 'q' ? 'q:' + r.s + ':' + r.a + '-' + r.b : r.key), e.getAttribute('data-rp')]); });
  return out; }"""


def main():
    base = sys.argv[1].rstrip("/")
    fetch = "--no-fetch" not in sys.argv
    from playwright.sync_api import sync_playwright
    lines = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel="msedge", headless=True)
        for lang in ("en", "ar"):
            ctx = b.new_context(viewport={"width": 1200, "height": 900})
            ctx.add_init_script("try{localStorage.setItem('iitw-lang','%s')}catch(e){}" % lang)
            pg = ctx.new_page()
            for path in PAGES:
                pg.goto(base + "/" + path, wait_until="load")
                pg.wait_for_timeout(1800)
                for t, js, mark in pg.evaluate(JS):
                    lines.append((path, lang, t, js, mark))
            ctx.close()
        b.close()
    diffs = 0
    cites = {}
    for path, lang, t, js, mark in lines:
        py = parse(t)
        if py != js:
            diffs += 1
            if diffs <= 20:
                print("READ DIFFERENTLY (%s, %s): %s\n   js %s\n   py %s" % (path, lang, " ".join(t.split())[:120], js, py))
        for k in py:
            if not k.startswith("q:"):
                cites.setdefault(k, (path, " ".join(t.split())[:110]))
    # each line is on the page in both languages: count them once, per language, never summed
    for lang in ("en", "ar"):
        mine = [l for l in lines if l[1] == lang]
        print("%s: %d reference lines on %d pages, %d of them tappable"
              % (lang, len(mine), len(PAGES), sum(1 for l in mine if l[4] == "1")))
    print("%d read differently by the page and by the Python twin" % diffs)
    if not fetch:
        return 1 if diffs else 0

    table = io.open(os.path.join(ROOT, "js", "hadith-numbers.js"), encoding="utf-8").read()
    muslim = json.loads(table[table.index("= {") + 2:table.rindex("}") + 1])

    def first_run(k):
        bk, n = k.split(":")
        if bk == "muslim":
            runs = muslim.get(n)
            return (bk, runs[0]) if runs else (bk, None)
        return (bk, int(n))

    def exists(k):
        bk, run = first_run(k)
        if run is None:
            return k, "not in the edition's Muslim table"
        # the CDN refuses bursts: a failed fetch is tried again, slower, before it counts
        last = None
        for wait in (0, 2, 6):
            time.sleep(wait)
            try:
                with urllib.request.urlopen("%s/eng-%s/%d.min.json" % (API, bk, run), timeout=60) as r:
                    d = json.loads(r.read().decode("utf-8"))
                ok = d["hadiths"][0]["text"].strip()
                return k, None if ok else "the edition has the number but no text (the card says so)"
            except Exception as e:
                last = e
        return k, "missing (%s)" % last.__class__.__name__

    with ThreadPoolExecutor(4) as ex:
        res = list(ex.map(exists, sorted(cites)))
    bad = [(k, why) for k, why in res if why]
    for k, why in bad:
        print("NUMBER NOT FOUND %s - %s\n   cited on %s: %s" % (k, why, cites[k][0], cites[k][1]))
    print("%d distinct hadith numbers cited; %d not found in the edition" % (len(cites), len(bad)))
    return 1 if (diffs or bad) else 0


if __name__ == "__main__":
    sys.exit(main())
