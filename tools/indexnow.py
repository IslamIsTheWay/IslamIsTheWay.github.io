# -*- coding: utf-8 -*-
"""Tell IndexNow — Bing (and through it DuckDuckGo and Yahoo), Yandex, Seznam,
Naver — about every page in the LIVE sitemaps (sitemap.xml, sitemap-ar.xml). Google does not use IndexNow;
for Google the sitemap goes through Search Console.

    python tools/indexnow.py            submit every page in the sitemap
    python tools/indexnow.py URL ...    submit only these pages
    python tools/indexnow.py --surah 4 18 78-114    submit the pages of these surahs
                                        (the surah and each of its verses, both languages)

The key is the 32-hex-digit .txt file at the site root (its name and its
content are the key). Run it after deploying, never before: IndexNow fetches
pages and the key file from the live site. The first submission for a new key
can answer 403 "SiteVerificationNotCompleted" — wait a few minutes and run
it again. After a domain change, HOST changes and the key file must be on the
new domain."""
import glob, io, json, os, re, sys, urllib.request, urllib.error

sys.stdout.reconfigure(encoding="utf-8")
REPO = os.environ.get("IITW_ROOT", os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HOST = "livebythequran.com"

keys = [os.path.basename(p)[:-4] for p in glob.glob(os.path.join(REPO, "*.txt"))
        if re.fullmatch(r"[0-9a-f]{32}\.txt", os.path.basename(p))]
if len(keys) != 1:
    raise SystemExit("expected exactly one IndexNow key file at the root, found %d" % len(keys))
KEY = keys[0]

only = None
if len(sys.argv) > 1 and sys.argv[1] == "--surah":
    only = set()
    for a in sys.argv[2:]:
        lo, _, hi = a.partition("-")
        only.update(range(int(lo), int(hi or lo) + 1))
if len(sys.argv) > 1 and only is None:
    urls = sys.argv[1:]
else:
    # Both sitemaps: the English pages, and their Arabic twins under ar/
    # (sitemap-ar.xml, written by tools/arpages.py since 28 December 2026), and
    # the pages in the ten other languages (tools/build-lang-pages.py).
    urls = []
    for name in ("sitemap.xml", "sitemap-ar.xml", "sitemap-lang.xml"):
        sm = urllib.request.urlopen("https://%s/%s" % (HOST, name), timeout=60).read().decode("utf-8")
        urls += re.findall(r"<loc>([^<]+)</loc>", sm)
if only is not None:
    here = re.compile(r"/(?:surah/(\d+)|verse/(\d+)-\d+)\.html$")
    urls = [u for u in urls for m in [here.search(u)] if m and int(m.group(1) or m.group(2)) in only]
urls = [u for u in urls if u.startswith("https://%s/" % HOST)]
print("pages to submit:", len(urls))

# IndexNow takes 10,000 addresses at a time; the two sitemaps hold more.
for i in range(0, len(urls), 10000):
    part = urls[i:i + 10000]
    body = json.dumps({"host": HOST, "key": KEY, "keyLocation": "https://%s/%s.txt" % (HOST, KEY),
                       "urlList": part}).encode("utf-8")
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, method="POST",
                                 headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            print(len(part), "pages, IndexNow answered:", r.status, r.reason, "(200/202 = accepted)")
    except urllib.error.HTTPError as e:
        print(len(part), "pages, IndexNow answered:", e.code, e.reason, e.read()[:300].decode("utf-8", "replace"))
        sys.exit(1)
