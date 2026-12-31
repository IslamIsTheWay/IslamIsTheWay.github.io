"""ARABIC PAGES WITH THEIR OWN ADDRESS — ar/<page> (28 December 2026)

Until now the Arabic site was the English address translated in the browser
(js/i18n.js), so a search engine saw only the English of every page and an
Arabic search could not find an Arabic page. The owner approved separate
Arabic addresses (decision 6 of the improvement programme, 28 Dec 2026).
This writes them.

AN ARABIC TWIN is the English page, copied, with:
  * <html lang="ar" dir="rtl" class="lang-ar">: Arabic from the first byte,
    so the halves (.en-only / .ar-only) and the direction are right before
    any script runs, and a crawler that runs no script still reads Arabic;
  * <base href="../"> ("../../" one folder down): every css/js/img path, and
    every path a script builds ("js/quran-text/2.js"), keeps resolving from
    the site root, exactly as on the life/ and verse/ pages;
  * an Arabic <title>, description and social-preview tags, taken from the
    two hint tags the English page carries (iitw:title-ar, iitw:desc-ar).
    Hand-written pages have them in their <head>; the generated ones get them
    from build-verse-pages.py / build-life-pages.py;
  * its own canonical, and hreflang links between the two (on both pages);
  * links to a page that has a twin pointed at the twin (ar/quran.html…),
    so a reader stays in Arabic. js/i18n.js does the same for the links that
    scripts draw later;
  * a line in its <head> that records Arabic as the reader's language, so
    the scripts that read the choice directly agree with the address.
  * the words that stand in the page once, in English (the menu, the end of
    the page, headings, buttons), written in Arabic from js/i18n.js's own
    dictionary (arabic_words, 30 December 2026). Until then a browser did it
    after the page had loaded: a search engine that runs no script read an
    Arabic page with an English menu, and a reader on a slow line saw it.
What scripts draw later is still translated in the browser, by the same
dictionary; most of the content is written in both languages (.en-only /
.ar-only).

THE ENGLISH PAGE gets the hreflang links and one line after them: a reader
who chose Arabic is sent to the Arabic address before anything is drawn.
Crawlers are never sent (they keep no stored choice anyway).

WHICH PAGES: TOP below and every page of FOLDERS. Pages that are not for
search (login, staff, meeting, offline, 404, home-preview, the angels
redirect) have no twin and still switch language in place.

WHO WRITES THEM: this file writes the twins of the HAND-WRITTEN pages of the
root. Every generated page is written with its twin by its own builder, one
language in each (bvp.each_language and bvp.mould, with arabic() below).

THE TRAPS, all met on the life/ and verse/ pages before:
  * Under <base>, href="#x" means the HOME page's #x. The "#x" links are left
    as written (main.js and golden.html read them as ids) and js/i18n.js keeps
    a click on one on its own page.
  * Switching language goes to the other address (js/i18n.js). An in-place
    switch would leave the address in the wrong language.
  * sw.js and js/i18n.js carry the TOP list too; --check compares them.

Run by ./bump-version.sh after the verse and life pages are built.
    python tools/arpages.py           write ar/, sitemap-ar.xml and the links
    python tools/arpages.py --check   exit 1 if any of it is out of date
"""
import html, importlib.util, io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
SITE = "https://livebythequran.com/"
NL = "\n"

# The pages of the root with a twin. The same list is IITW_TWIN_TOP in js/i18n.js
# and AR_TOP in sw.js.
TOP = ["index.html", "quran.html", "prophets.html", "companions.html", "hadith.html",
       "sunnah.html", "stories.html", "judgement.html", "golden.html", "guidance.html",
       "life.html", "miracles.html", "topics.html", "verify.html", "courses.html", "search.html"]

# Of those, the ones a builder writes, with their twins; and the folders whose
# builders do the same (the same names stand in js/i18n.js and js/nav.js).
BUILT = ("life.html", "miracles.html", "topics.html")
TOPICS = ("answers", "prophets", "companions", "stories", "hadith", "golden", "judgement", "angels", "sunnah", "adhkar")
FOLDERS = ("life", "miracles", "verse", "surah") + TOPICS

SITE_AR = "عِش بالقرآن"
IMAGE_ALT_AR = "عِش بالقرآن — القرآن والحديث والأنبياء والصحابة، بكلامٍ بسيط"


def read(rel):
    return io.open(os.path.join(REPO, rel), encoding="utf-8").read()


def write(rel, text):
    p = os.path.join(REPO, rel)
    d = os.path.dirname(p)
    if not os.path.isdir(d):
        os.makedirs(d)
    io.open(p, "w", encoding="utf-8", newline="").write(text)


def twins():
    """Every English page that has an Arabic twin, as a path from the root."""
    pages = list(TOP)
    for d in FOLDERS:
        p = os.path.join(REPO, d)
        pages += sorted(d + "/" + f for f in (os.listdir(p) if os.path.isdir(p) else []) if f.endswith(".html"))
    return pages


# The ten other languages (tools/build-lang-pages.py), by how many Muslims speak and read them.
LANGS = ("ur", "id", "bn", "hi", "fa", "tr", "ha", "fr", "ps", "sw")
_explained = {}


def explained(lang):
    """The surahs whose simple explanation stands in this language: only their pages are for search engines."""
    if lang not in _explained:
        p = os.path.join(HERE, "lang", "explain", lang + ".txt")
        t = io.open(p, encoding="utf-8").read() if os.path.exists(p) else ""
        _explained[lang] = set(int(n) for n in re.findall(r"^# (\d+)[ \r]*$", t, re.M))
    return _explained[lang]


def lang_twins(path):
    """[(language, address)]: the same page in the other languages. A surah's page where it is explained,
    and the site's home <-> each language's own first page. Both sides must name each other."""
    m = re.match(r"surah/(\d+)\.html$", path)
    if m:
        return [(l, "%s%s/%s" % (SITE, l, path)) for l in LANGS if int(m.group(1)) in explained(l)]
    return [(l, SITE + l + "/") for l in LANGS if explained(l)] if path == "index.html" else []


def en_url(path):
    return SITE if path == "index.html" else SITE + path


def ar_url(path):
    return SITE + "ar/" if path == "index.html" else SITE + "ar/" + path


# ------------------------------------------------------------ the <head> lines
# A reader who chose Arabic, on an English page that has a twin, goes to the
# twin before anything is drawn. Never a crawler: a search engine must read
# both pages, and Google's renderer keeps no stored choice in any case.
# Inside a function: a top-level "var t" here was a global, and the Sunnah
# page's own "let t" then failed to load its whole script (0 practices shown).
# "iitw-stay": set by sw.js when, with no connection, the Arabic address was
# not saved and this English page was — it shows Arabic in place instead of
# sending the reader back to a page that cannot open.
REDIRECT = ('<script>/* Chose Arabic: open the Arabic address (tools/arpages.py). */(function(){'
            'try{if(localStorage.getItem("iitw-lang")==="ar"&&!sessionStorage.getItem("iitw-stay")&&'
            '!/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)){'
            'var t=document.querySelector(\'link[hreflang="ar"]\');'
            'if(t)location.replace(new URL(t.href).pathname+location.search+location.hash)}}catch(e){}})();</script>')

# On the Arabic page: the address is the choice. Written just before </head>,
# after the storage stand-in, so the scripts that read "iitw-lang" directly
# (listen.js, share.js, main.js, the Verify and Guidance pages) agree with it.
CHOOSE_AR = '<script>try{localStorage.setItem("iitw-lang","ar")}catch(e){}</script>'

TWINS_RE = re.compile(r"<!-- twins: tools/arpages\.py -->.*?<!-- /twins -->", re.S)
HINT_RE = re.compile(r'\n?[ \t]*<meta name="iitw:(?:title|desc|crumb)-ar" content="[^"]*"\s*/?>')
CRUMB_RE = re.compile(r'<meta name="iitw:crumb-ar" content="([^"]+)"')


def twin_block(path, arabic=False):
    lines = ["<!-- twins: tools/arpages.py -->",
             '<link rel="alternate" hreflang="en" href="%s" />' % en_url(path),
             '<link rel="alternate" hreflang="ar" href="%s" />' % ar_url(path)]
    lines += ['<link rel="alternate" hreflang="%s" href="%s" />' % x for x in lang_twins(path)]
    lines.append('<link rel="alternate" hreflang="x-default" href="%s" />' % en_url(path))
    if not arabic:
        lines.append(REDIRECT)
    lines.append("<!-- /twins -->")
    return "\n  ".join(lines)


def hints(title_ar, desc_ar, crumb_ar=None):
    """The two tags an English page carries for its twin's Arabic head, and a
    third where the page's short Arabic name in the breadcrumb is not simply
    the beginning of its title."""
    crumb = '\n  <meta name="iitw:crumb-ar" content="%s" />' % html.escape(crumb_ar, quote=True) if crumb_ar else ""
    return ('<meta name="iitw:title-ar" content="%s" />\n  <meta name="iitw:desc-ar" content="%s" />'
            % (html.escape(title_ar, quote=True), html.escape(desc_ar, quote=True))) + crumb


def strip(head):
    """A page's head made into a template (build-verse-pages.py copies
    verify.html's): without that page's own twins block and hints."""
    head = re.sub(r"\n?[ \t]*" + TWINS_RE.pattern, "", head, flags=re.S)
    return HINT_RE.sub("", head)


def with_twins(src, path):
    """The English page with its twins block right after the canonical link."""
    block = twin_block(path)
    if TWINS_RE.search(src):
        return TWINS_RE.sub(lambda m: block, src, 1)
    m = re.search(r'<link rel="canonical" href="[^"]*"\s*/?>', src)
    if not m:
        raise SystemExit("%s: no canonical link to put the hreflang links after" % path)
    return src[:m.end()] + "\n  " + block + src[m.end():]


LATIN_WORD = re.compile(r"[A-Za-z]{3,}")
ARABIC = re.compile(r"[\u0621-\u064a]")


def hint(src, which, path):
    m = re.search(r'<meta name="iitw:%s-ar" content="([^"]*)"' % which, src)
    if not m or not m.group(1).strip():
        raise SystemExit("%s has no iitw:%s-ar tag: write the Arabic %s of its twin in its <head>"
                         % (path, which, "title" if which == "title" else "description"))
    v = html.unescape(m.group(1))
    if not ARABIC.search(v) or LATIN_WORD.search(v):
        raise SystemExit("%s: the Arabic %s is not Arabic: %s" % (path, which, v[:90]))
    return v


# ------------------------------------------------------------ links
SCHEME = re.compile(r"^(?:[a-zA-Z][a-zA-Z0-9+.\-]*:|//)")
TAG_RE = re.compile(r"<(?:a|form)\b(?:[^>\"']|\"[^\"]*\"|'[^']*')*>", re.I)
ATTR_RE = re.compile(r"(\s(?:href|action)\s*=\s*)(?:\"([^\"]*)\"|'([^']*)')", re.I)
SCRIPT_RE = re.compile(r"(<script\b[^>]*>.*?</script>)", re.S | re.I)


def twin_href(raw, pages):
    """'quran.html#surah-2-255' -> 'ar/quran.html#surah-2-255'; None when the
    link is not to a page with a twin. Paths are read from the site root, as
    every page here reads them (from the root, or under <base href="../">).
    The same rule as iitwTwinHref in js/i18n.js."""
    if not raw or raw[0] == "#" or SCHEME.match(raw):
        return None
    lead = "/" if raw[0] == "/" else ""
    body = raw[len(lead):]
    cuts = [i for i in (body.find("?"), body.find("#")) if i >= 0]
    cut = min(cuts) if cuts else len(body)
    path, rest = body[:cut], body[cut:]
    if path in (".", "./"):
        path = "index.html"
    elif path.startswith("./"):
        path = path[2:]
    if not path or path.startswith("ar/") or path not in pages:
        return None
    return lead + "ar/" + path + rest


def relink(s, pages):
    """Every <a href> and <form action> outside the scripts, pointed at the
    twin. Inside scripts, links are drawn into the page later and js/i18n.js
    re-points them there, so the scripts stay byte-for-byte the English ones."""
    def attr(a):
        raw = a.group(2) if a.group(2) is not None else a.group(3)
        new = twin_href(raw, pages)
        if new is None:
            return a.group(0)
        q = '"' if a.group(2) is not None else "'"
        return a.group(1) + q + new + q
    parts = SCRIPT_RE.split(s)
    for i in range(0, len(parts), 2):
        parts[i] = TAG_RE.sub(lambda m: ATTR_RE.sub(attr, m.group(0)), parts[i])
    return "".join(parts)


# ------------------------------------------------------------ structured data
def ar_digits(n):
    return str(n).translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))


def crumb_ar(name, last, title_ar, ctx):
    if name in ctx["AR"]:
        return ctx["AR"][name]
    if name.startswith("Surah ") and name[6:] in ctx["SURAH_AR"]:
        return "سورة " + ctx["SURAH_AR"][name[6:]]
    m = re.match(r"^Verse (\d+)$", name)
    if m:
        return "الآية " + ar_digits(m.group(1))
    if last:
        return title_ar.split(" — ")[0].split(" | ")[0]
    raise SystemExit("no Arabic for the breadcrumb %r: add it to AR in js/i18n.js" % name)


def twin_url(url, pages):
    if not url.startswith(SITE):
        return url
    rest = url[len(SITE):]
    path, _, frag = rest.partition("#")
    path = path or "index.html"
    if path not in pages:
        return url
    return ar_url(path) + ("#" + frag if frag else "")


def ld_ar(raw, title_ar, ctx):
    """A BreadcrumbList in Arabic, pointing at the twins. Any other block (the
    home page's WebSite graph) is the same site in both languages: kept."""
    try:
        data = json.loads(raw.replace("<\\/", "</"))
    except ValueError:
        return raw
    if not isinstance(data, dict) or data.get("@type") != "BreadcrumbList":
        return raw
    items = data.get("itemListElement", [])
    for i, it in enumerate(items):
        it["name"] = crumb_ar(it.get("name", ""), i == len(items) - 1, title_ar, ctx)
        if "item" in it:
            it["item"] = twin_url(it["item"], ctx["pages"])
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


# ------------------------------------------------------------ the twin
# A tag (a ">" may stand inside a quoted value), a comment, or a whole script or
# style: between two of them stands one text node, as the browser sees it.
PIECE_RE = re.compile(r"""(<!--.*?-->|<(script|style)\b.*?</\2\s*>|</?[a-zA-Z](?:[^>"']|"[^"]*"|'[^']*')*>)""", re.S | re.I)
SAID_RE = re.compile(r"""(\s(?:placeholder|title|aria-label)=")([^"]*)(")""")


def arabic_words(s, AR):
    """The words of a page's body that js/i18n.js translates in the browser
    (iitwTranslateDom), translated here: the same dictionary, the same rule —
    a whole text node, its spaces collapsed — and the same three attributes.
    What the dictionary does not hold is left for the browser."""
    flat = lambda t: " ".join(t.split())
    if "" not in AR:            # once for each dictionary: its keys with the spaces collapsed
        for k in list(AR):
            AR.setdefault(flat(k), AR[k])
        AR[""] = ""
    def said(m):
        t = AR.get(flat(html.unescape(m.group(2))))
        return m.group(1) + html.escape(t, quote=True) + m.group(3) if t else m.group(0)
    out, at = [], 0
    def text(t):
        ar = AR.get(flat(html.unescape(t))) if t.strip() else None
        if not ar:
            return t
        a = len(t) - len(t.lstrip())
        b = len(t.rstrip())
        return t[:a] + html.escape(ar, quote=False) + t[b:]
    for m in PIECE_RE.finditer(s):
        out.append(text(s[at:m.start()]))
        out.append(m.group(1) if m.group(2) or m.group(1).startswith("<!--") else SAID_RE.sub(said, m.group(1)))
        at = m.end()
    return "".join(out) + text(s[at:])


def must_sub(s, old, new, path):
    if old not in s:
        raise SystemExit("%s: expected %r in the page" % (path, old))
    return s.replace(old, new, 1)


def arabic(src, path, ctx):
    title_ar = hint(src, "title", path)
    desc_ar = hint(src, "desc", path)
    crumb = CRUMB_RE.search(src)
    crumb = html.unescape(crumb.group(1)) if crumb else title_ar
    e = lambda t: html.escape(t, quote=True)
    s = must_sub(src, '<html lang="en">', '<html lang="ar" dir="rtl" class="lang-ar">', path)
    base = '<base href="%s" />' % ("../" * (path.count("/") + 1))
    if '<base href="../" />' in s:
        s = s.replace('<base href="../" />', base, 1)
    else:
        s = must_sub(s, '<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n  ' + base, path)
    s = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % html.escape(title_ar, quote=False),
               s, count=1, flags=re.S)
    for pat, val in [
            (r'(<meta name="description" content=")[^"]*', desc_ar),
            (r'(<meta property="og:title" content=")[^"]*', title_ar),
            (r'(<meta property="og:description" content=")[^"]*', desc_ar),
            (r'(<meta name="twitter:title" content=")[^"]*', title_ar),
            (r'(<meta name="twitter:description" content=")[^"]*', desc_ar),
            (r'(<meta property="og:url" content=")[^"]*', ar_url(path)),
            (r'(<link rel="canonical" href=")[^"]*', ar_url(path)),
            (r'(<meta property="og:site_name" content=")[^"]*', SITE_AR),
            (r'(<meta property="og:image:alt" content=")[^"]*', IMAGE_ALT_AR)]:
        s = re.sub(pat, lambda m, v=val: m.group(1) + e(v), s, count=1)
    if 'property="og:locale"' not in s:
        s = re.sub(r'(<meta property="og:site_name" content="[^"]*"\s*/?>)',
                   lambda m: m.group(1) + '\n  <meta property="og:locale" content="ar_AR" />', s, count=1)
    if not TWINS_RE.search(s):
        raise SystemExit("%s has no hreflang block: rebuild it (bump-version.sh)" % path)
    s = TWINS_RE.sub(lambda m: twin_block(path, arabic=True), s, 1)
    s = HINT_RE.sub("", s)
    s = must_sub(s, "</head>", "  " + CHOOSE_AR + "\n</head>", path)
    s = re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)',
               lambda m: m.group(1) + ld_ar(m.group(2), crumb, ctx) + m.group(3), s, flags=re.S)
    s = relink(s, ctx["pages"])
    i = s.index("<body")
    return s[:i] + arabic_words(s[i:], ctx["AR"])


# ------------------------------------------------------------ the sitemap
def sitemap_ar(pages):
    """sitemap-ar.xml: the twin of every page sitemap.xml lists, with the
    same priority. A file of its own, named in robots.txt, so the two
    generators that write sitemap.xml never have to know about it."""
    sm = read("sitemap.xml")
    rows = []
    for m in re.finditer(r"<url><loc>([^<]+)</loc>(.*?)</url>", sm):
        loc, rest = m.group(1), m.group(2)
        if not loc.startswith(SITE):
            continue
        path = loc[len(SITE):] or "index.html"
        if path in pages:
            rows.append("  <url><loc>%s</loc>%s</url>" % (ar_url(path), rest))
    return ('<?xml version="1.0" encoding="UTF-8"?>' + NL +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + NL +
            NL.join(rows) + NL + "</urlset>" + NL)


def robots_text():
    r = read("robots.txt")
    for name in ("sitemap-ar.xml", "sitemap-lang.xml"):       # the second: tools/build-lang-pages.py
        line = "Sitemap: " + SITE + name
        if line not in r:
            r = r.rstrip("\n") + NL + line + NL
    return r


def js_list(rel, name):
    m = re.search(r"const %s = (\[[^\]]*\]);" % name, read(rel))
    if not m:
        return None
    return json.loads(re.sub(r",\s*\]", "]", m.group(1)))


# ------------------------------------------------------------ build
def build():
    spec = importlib.util.spec_from_file_location("bvp", os.path.join(HERE, "build-verse-pages.py"))
    bvp = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(bvp)
    pages = twins()
    ctx = {"pages": set(pages),
           "AR": bvp.load_const(os.path.join(REPO, "js", "i18n.js"), "AR"),
           "SURAH_AR": {x["name"]: x["arabic"] for x in bvp.load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")}}
    problems = []
    for rel, name in (("js/i18n.js", "IITW_TWIN_TOP"), ("sw.js", "AR_TOP")):
        got = js_list(rel, name)
        if got != TOP:
            problems.append("%s: %s is %s, not TOP in tools/arpages.py" % (rel, name, got))
    for rel in ("js/i18n.js", "js/nav.js"):
        if "|".join(FOLDERS) not in read(rel):
            problems.append("%s: the list of folders is not FOLDERS in tools/arpages.py (%s)" % (rel, "|".join(FOLDERS)))
    if problems:
        raise SystemExit("\n".join(problems))
    out = {}
    for p in TOP:
        if p in BUILT:
            continue
        src = read(p)
        new = with_twins(src, p)
        if new != src:
            out[p] = new
    for p in TOP:
        if p not in BUILT:
            out["ar/" + p] = arabic(out.get(p) or read(p), p, ctx)
    out["sitemap-ar.xml"] = sitemap_ar(ctx["pages"])
    out["robots.txt"] = robots_text()
    return out


def existing_twins():
    """the pages under ar/ that this file answers for: not a builder's"""
    found = []
    root = os.path.join(REPO, "ar")
    for d, _, files in os.walk(root):
        for f in files:
            if f.endswith(".html"):
                found.append(os.path.relpath(os.path.join(d, f), REPO).replace(os.sep, "/"))
    theirs = tuple("ar/%s/" % d for d in FOLDERS)
    return [p for p in found if not p.startswith(theirs) and p[3:] not in BUILT]


def main():
    check = "--check" in sys.argv
    out = build()
    stale = [rel for rel, text in sorted(out.items())
             if not os.path.exists(os.path.join(REPO, rel)) or read(rel) != text]
    extra = [rel for rel in existing_twins() if rel not in out]
    if check:
        if stale or extra:
            print("Arabic pages out of date: %d to write, %d to remove (e.g. %s) - run python tools/arpages.py"
                  % (len(stale), len(extra), ", ".join((stale + extra)[:4])))
            sys.exit(1)
        print("Arabic pages: %d twins up to date" % sum(1 for r in out if r.startswith("ar/")))
        return
    for rel in stale:
        write(rel, out[rel])
    for rel in extra:
        os.remove(os.path.join(REPO, rel))
    print("wrote %d of %d Arabic twins, removed %d; sitemap-ar.xml %d pages"
          % (sum(1 for r in stale if r.startswith("ar/")), sum(1 for r in out if r.startswith("ar/")),
             len(extra), out["sitemap-ar.xml"].count("<url>")))


if __name__ == "__main__":
    main()
