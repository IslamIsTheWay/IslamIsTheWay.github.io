# -*- coding: utf-8 -*-
"""The Quran in ten more languages.

    python tools/build-lang-pages.py             write what changed
    python tools/build-lang-pages.py --check     say what is out of date (static checks)
    python tools/build-lang-pages.py --read 97   surah 97's translations were read again after its
                                                 English text changed (all languages; or: --read 97 tr ur)

The owner, 30 December 2026: "put the 10 most spoken languages by Muslims … and make sure that the
translations are done correctly and the explanations are done correctly. All that is crucial."

What it writes: /<lang>/index.html and /<lang>/surah/<n>.html for all 114 surahs, sitemap-lang.xml,
js/count.js (the visitor count, cut out of js/main.js) and the marked line of js/nav.js.

What stands on a surah's page
  * the Arabic text: the same KFGQPC text as everywhere on the site (js/quran-text);
  * the MEANING: a published translation from QuranEnc.com, printed unchanged with its translator's
    notes, translator, source and version (their terms). Never a translation of our own:
    tools/lang/meaning/<lang>.json. (In Urdu the old joined letter forms were turned into the same
    normal letters, which its font needs. Not one word differs.)
  * the SIMPLE EXPLANATION: our own (tools/explain/simple/<surah>.txt), translated line by line:
    tools/lang/explain/<lang>.txt. A surah is either translated whole or not at all.
A surah without its simple explanation holds only the text and the published translation. Such a page
is for readers, not for search engines (noindex): thousands of pages that repeat another site's text
would count against this one.

The words of the pages: tools/lang/<lang>.txt ("key = text"; {s} surah, {n} its number, {c} verses,
{w} translator, {v} version, {x} a name or number, {a}-{b} verses). See tools/lang/README.md."""
import hashlib, html, importlib.util, io, json, os, re, sys
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import arpages                                                    # noqa: E402

spec = importlib.util.spec_from_file_location("bvp", os.path.join(HERE, "build-verse-pages.py"))
bvp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bvp)

SITE = arpages.SITE
LANGS = arpages.LANGS
RTL = ("ur", "fa", "ps")
DIGITS = {"fa": "۰۱۲۳۴۵۶۷۸۹", "ps": "۰۱۲۳۴۵۶۷۸۹", "bn": "০১২৩৪৫৬৭৮৯"}
FONTS = {"ur": "Noto+Nastaliq+Urdu:wght@400;600;700", "ps": "Noto+Naskh+Arabic:wght@400;600;700",
         "fa": "Vazirmatn:wght@400;600;700", "bn": "Noto+Sans+Bengali:wght@400;600;700",
         "ha": "Noto+Sans:wght@400;600;700"}
POPPINS = "Poppins:wght@400;600;700"                              # has Devanagari and the Turkish letters
DATA = os.path.join(HERE, "lang")
MARKS = os.path.join(DATA, "explain", "marks.txt")
esc = lambda s: html.escape(s, quote=False)
att = lambda s: html.escape(s, quote=True)


def read(path):
    return io.open(path, encoding="utf-8").read().replace("\r\n", "\n")


# ---------- the sources ----------
def words(lang):
    w = {}
    for l in read(os.path.join(DATA, lang + ".txt")).split("\n"):
        if " = " in l:
            k, v = l.split(" = ", 1)
            w[k.strip()] = v.strip()
    w["names"] = [x.strip() for x in w["names"].split("|")]
    if len(w["names"]) != 114:
        raise SystemExit("tools/lang/%s.txt: %d surah names" % (lang, len(w["names"])))
    return w


KEY = re.compile(r"^(?:(story|note|ex) )?(\d+)(?:-(\d+))? \| (.*)$")


def key_of(m):
    return (m.group(1) or "v", int(m.group(2)), int(m.group(3) or m.group(2)))


_plain = {}


def source(n):
    """tools/explain/simple/<n>.txt -> [(kind, from, to), source in English], and a mark of its English"""
    if n not in _plain:
        rows, said = [], []
        for l in read(os.path.join(REPO, "tools", "explain", "simple", "%d.txt" % n)).split("\n"):
            m = KEY.match(l)
            if not m:
                continue
            part = [x.strip() for x in m.group(4).split(" | ")]
            k = key_of(m)
            rows.append((k, part[2] if k[0] in ("story", "note") and len(part) > 2 else ""))
            said.append("%s %d %d %s" % (k + (part[0],)))
        _plain[n] = rows, hashlib.md5("\n".join(said).encode("utf-8")).hexdigest()[:8]
    return _plain[n]


def told(lang):
    """tools/lang/explain/<lang>.txt -> {surah: [((kind, from, to), text)]}, line for line the same
    keys as the English, or this stops."""
    out, s = {}, 0
    for i, l in enumerate(read(os.path.join(DATA, "explain", lang + ".txt")).split("\n"), 1):
        if l.startswith("# "):
            s = int(l[2:])
            out[s] = []
        elif l.strip():
            m = KEY.match(l)
            if not m or not s or not m.group(4).strip():
                raise SystemExit("tools/lang/explain/%s.txt line %d: not a line of the format" % (lang, i))
            t = m.group(4).strip()
            if key_of(m)[0] == "ex" and not re.match(r"[^✗✓]+✗[^✗✓]+✓[^✗✓]+$", t):
                raise SystemExit("tools/lang/explain/%s.txt line %d: situation ✗ wrong ✓ right" % (lang, i))
            out[s].append((key_of(m), t))
    for s, rows in out.items():
        want, have = [k for k, _ in source(s)[0]], [k for k, _ in rows]
        if want != have:
            odd = [k for k in want if k not in have] + [k for k in have if k not in want]
            raise SystemExit("tools/lang/explain/%s.txt, surah %d: not the lines of the English text: %s"
                             % (lang, s, odd[:5] or "another order"))
    return out


def marks():
    m = {}
    if os.path.exists(MARKS):
        for l in read(MARKS).split("\n"):
            p = l.split()
            if len(p) == 3:
                m[p[0], int(p[1])] = p[2]
    return m


# ---------- small things ----------
def num(lang, n):
    d = DIGITS.get(lang)
    return "".join(d[int(c)] if c.isdigit() and d else c for c in str(n))


def put(t, **kw):
    for k, v in kw.items():
        t = t.replace("{%s}" % k, v)
    return t


def spaced(lang, t):
    """French keeps its ! ? : ; and « » from being torn off the word beside them."""
    return re.sub(r"« ", "«\u00a0", re.sub(r" ([!?:;»])", "\u00a0\\1", t)) if lang == "fr" else t


BOOKS = {"Sahih al-Bukhari": "bukhari", "Sahih Muslim": "muslim", "Sunan Abi Dawud": "dawud",
         "Jami' at-Tirmidhi": "tirmidhi", "Sunan Ibn Majah": "ibnmajah"}
GRADES = {"outside the two Sahihs, graded Hasan by al-Albani": "hasan",
          "outside the two Sahihs, authenticated by al-Albani": "sahih"}
REF = re.compile(r"^(%s) (\d+(?:, \d+)*)(?: — (.*))?$" % "|".join(BOOKS))


def book(lang, w, ref):
    """The source of a line in the page's language: the book, its number and, outside the two Sahihs, its grade."""
    m = REF.match(ref)
    if not m or m.group(3) and m.group(3) not in GRADES:
        raise SystemExit('a source with no name in the other languages yet: "%s" (BOOKS and GRADES in this '
                         'file, and their lines in every tools/lang/<lang>.txt)' % ref)
    return put(w[BOOKS[m.group(1)]], x=num(lang, m.group(2))) + (" " + w[GRADES[m.group(3)]] if m.group(3) else "")


def verses(lang, w, a, b):
    return put(w["v1"], a=num(lang, a)) if a == b else put(w["v2"], a=num(lang, a), b=num(lang, b))


def address(lang, n=None):
    return "%s/surah/%d.html" % (lang, n) if n else lang + "/"


# ---------- the frame ----------
def frame():
    head, _, _, _ = bvp.shell()
    head = bvp.HEAD_NOISE.sub("", head)
    head = re.sub(r'\n?[ \t]*<link rel="preconnect"[^>]*>', "", head)
    head = re.sub(r"css/style\.css\?v=\d+", bvp.asset("css/style.css"), head)
    head = head.replace('.css" />', '.css" />')
    for must in ('<html lang="en">', '<base href="../" />', "@@TWINS@@", "@@HINTS@@", "fonts.googleapis.com/css2",
                 'content="Live by the Quran"', 'apple-mobile-web-app-title" content="'):
        if must not in head:
            raise SystemExit("verify.html's head changed shape (%s): update frame() in build-lang-pages.py" % must)
    return head


def head_for(form, lang, w, n, title, desc, done):
    """done: {lang: surahs that have their simple explanation}. A surah that has none here is not for
    the search engines, and names no other languages."""
    url = SITE + address(lang, n)
    listed = n is None or n in done[lang]
    h = form.replace('<html lang="en">', '<html lang="%s"%s class="lp">' % (lang, ' dir="rtl"' if lang in RTL else ""))
    if n:
        h = h.replace('<base href="../" />', '<base href="../../" />')
    if listed:
        path = "surah/%d.html" % n if n else "index.html"
        rows = [("en", arpages.en_url(path)), ("ar", arpages.ar_url(path))]
        rows += arpages.lang_twins(path) + [("x-default", arpages.en_url(path))]
        twins = "\n  ".join('<link rel="alternate" hreflang="%s" href="%s" />' % r for r in rows)
    else:
        twins = '<meta name="robots" content="noindex, follow" />'
    h = h.replace("\n  @@HINTS@@", "").replace("@@HINTS@@", "").replace("@@TWINS@@", twins)
    h = re.sub(r"https://fonts\.googleapis\.com/css2\?[^\"]*",
               "https://fonts.googleapis.com/css2?family=%s&display=swap" % FONTS.get(lang, POPPINS), h)
    h = re.sub(r'(<meta property="og:site_name" content=")[^"]*', lambda m: m.group(1) + att(w["site"]), h)
    h = re.sub(r'(<meta property="og:image:alt" content=")[^"]*', lambda m: m.group(1) + att(w["site"] + " — " + w["tag"]), h)
    h = re.sub(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*', lambda m: m.group(1) + att(w["site"]), h)
    h = re.sub(r'(<link rel="stylesheet" href="css/style\.css[^"]*" />)',
               lambda m: m.group(1) + '\n  <link rel="stylesheet" href="%s" />' % bvp.asset("css/lang.css"), h, count=1)
    return h.replace("@@TITLE@@", att(title)).replace("@@DESC@@", att(desc)).replace("@@URL@@", url)


def lang_links(all_w, lang, n):
    """The same page in the other languages: the site's two own ones first."""
    rows = [("en", "English", "surah/%d.html" % n if n else "index.html"),
            ("ar", "العربية", "ar/surah/%d.html" % n if n else "ar/")]
    rows += [(l, all_w[l]["name"], address(l, n)) for l in LANGS]
    return "".join('<a href="%s" lang="%s" hreflang="%s"%s%s>%s</a>' % (
        href, l, l, ' dir="rtl"' if l in RTL or l == "ar" else ' dir="ltr"',
        ' aria-current="true"' if l == lang else (' data-own="%s"' % l if l in ("en", "ar") else ""), esc(name))
        for l, name, href in rows)


def whole(form, all_w, lang, n, title, desc, ld, main, done):
    w = all_w[lang]
    said = {k: w[k] for k in ("smaller", "larger", "night", "day", "listen", "stop", "reciter", "noaudio")}
    scripts = "".join('  <script src="%s"></script>\n' % bvp.asset(s) for s in (
        ("js/count.js", "js/reciters.js", "js/listen.js", "js/reading.js", "js/lang.js") if n else
        ("js/count.js", "js/reading.js", "js/lang.js")))
    return (head_for(form, lang, w, n, title, desc, done) +
            '  <script type="application/ld+json">%s</script>\n</head>\n<body>\n' % ld +
            '  <header class="site-header lp-header"><div class="nav-wrap">'
            '<a href="%s/" class="brand"><img class="logo-mosque" src="img/logo-emblem.png" alt="" width="46" height="46" />'
            '<span class="brand-name">%s</span></a>'
            '<details class="lp-langs"><summary><span aria-hidden="true">🌐</span> <span>%s</span></summary><div>%s</div></details>'
            '</div></header>\n' % (lang, esc(w["site"]), esc(w["name"]), lang_links(all_w, lang, n)) +
            '  <main>\n    <section class="lp-page"><div class="container">\n' + main +
            '    </div></section>\n  </main>\n'
            '  <footer class="site-footer lp-foot"><div class="container"><p><b>%s</b> — %s</p>'
            '<p><a href="%s/">%s</a> · <a href="index.html#feedback" data-own="en">%s</a></p>'
            '<p class="foot-langs">%s</p></div></footer>\n' % (
                esc(w["site"]), esc(w["tag"]), lang, esc(w["all"]), esc(w["mistake"]), lang_links(all_w, lang, None)) +
            '  <script>window.IITW_LP=%s;</script>\n' % json.dumps(said, ensure_ascii=False).replace("</", "<\\/") +
            scripts + "</body>\n</html>\n")


# ---------- a surah ----------
def notes_html(w, t):
    """The translator's notes, as they were published: nothing left out, nothing added."""
    rows = [x.strip() for x in t.split("\n") if x.strip()]
    return '<details class="lv-fn"><summary>%s</summary>%s</details>' % (
        esc(w["fn"]), "".join("<p>%s</p>" % esc(x) for x in rows))


def surah_main(all_w, lang, n, qt, sense, lines):
    w, c = all_w[lang], len(qt)
    s = put(w["surah"], x=w["names"][n - 1])
    f = dict(s=s, n=num(lang, n), c=num(lang, c), w=w["who"])
    o = ['      <nav class="vp-crumbs"><a href="%s/">%s</a> <span aria-hidden="true">›</span> <span>%s</span></nav>\n'
         % (lang, esc(w["all"]), esc(s)),
         '      <h1 class="vp-title">%s</h1>\n' % esc(put(w["h_ex" if lines else "h_pl"], **f)),
         '      <p class="vp-lead">%s' % esc(put(w["l_ex" if lines else "l_pl"], **f))]
    if not lines:
        o.append(' <a href="surah/%d.html" data-own="en">English</a> · <a href="ar/surah/%d.html" data-own="ar" lang="ar">العربية</a>' % (n, n))
    o.append("</p>\n")
    o.append('      <div class="vp-listen" data-surah="%d" data-ayah="1" data-to="%d">'
             '<button type="button" class="vp-listen-btn" aria-pressed="false">▶ %s</button> '
             '<label class="vp-reciter">%s <select class="vp-reciter-pick"></select></label>'
             '<p class="vp-listen-msg" role="status" hidden></p></div>\n' % (n, c, esc(w["listen"]), esc(w["reciter"])))
    if c > 20:
        o.append('      <form class="lp-goto" hidden><label>%s <input type="number" inputmode="numeric" min="1" max="%d" /></label> '
                 '<button type="submit">↓</button></form>\n' % (esc(w["goto"]), c))
    if n not in (1, 9):
        o.append('      <p class="lv-bas" dir="rtl" lang="ar"><span class="q-hafs">%s</span></p>\n' % bvp.surah_text(1)["a"][0])
    refs = dict(source(n)[0]) if lines else {}
    by = {}
    for k, t in lines or ():
        by.setdefault((k[0], k[2] if k[0] == "ex" else k[1]), []).append((k, spaced(lang, t)))
    for v in range(1, c + 1):
        row = sense[v - 1]
        o.append('      <div class="lv" id="v%d"><p class="lv-ar" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></p>'
                 '<p class="lv-tr"><b>%s</b> <span>%s</span></p>' % (v, qt[v - 1], num(lang, v), esc(row[0]).replace("\n", "<br>")))
        if len(row) > 1:
            o.append(notes_html(w, row[1]))
        for k, t in by.get(("v", v), ()):
            o.append('<div class="lv-say"><b>💬 %s</b> %s</div>' % (esc(w["says"]), esc(t)))
        o.append("</div>\n")
        for kind, icon in (("story", "📖"), ("note", "💡")):
            for k, t in by.get((kind, v), ()):
                o.append('      <div class="lv-st"><b>%s %s</b> <small>(%s)</small> %s <small class="lv-src">%s</small></div>\n' % (
                    icon, esc(w[kind]), esc(verses(lang, w, k[1], k[2])), esc(t), esc(book(lang, w, refs[k])) if refs[k] else ""))
        for k, t in by.get(("ex", v), ()):
            when, wrong, right = [x.strip() for x in re.split("[✗✓]", t)]
            o.append('      <div class="lv-ex"><b>☀️ %s</b> <small>(%s)</small> %s<p>❌ <b>%s:</b> %s</p><p>✅ <b>%s:</b> %s</p></div>\n' % (
                esc(w["ex"]), esc(verses(lang, w, k[1], k[2])), esc(when), esc(w["no"]), esc(wrong), esc(w["yes"]), esc(right)))
    t = title_of(all_w, lang, n, c, bool(lines))
    o.append('      <p class="lp-send"><a href="https://wa.me/?text=%s" target="_blank" rel="noopener">%s</a></p>\n' % (
        quote(t + "\n" + SITE + address(lang, n)), esc(w["wa"])))
    o.append('      <p class="lp-src">%s%s</p>\n' % (esc(put(w["src_tr"], w=w["who"], v=sense.version)),
                                                    " " + esc(w["src_ex"]) if lines else ""))
    turn = lambda i, a, b: '<a href="%s">%s%s%s</a>' % (address(lang, i), a, esc(put(w["surah"], x=w["names"][i - 1])), b)
    back, on = ("→ ", " ←") if lang in RTL else ("← ", " →")
    o.append('      <nav class="vp-pager">%s%s</nav>\n' % (turn(n - 1, back, "") if n > 1 else "<span></span>",
                                                         turn(n + 1, "", on) if n < 114 else ""))
    return "".join(o)


def title_of(all_w, lang, n, c, ex):
    w = all_w[lang]
    return spaced(lang, put(w["t_ex" if ex else "t_pl"], s=put(w["surah"], x=w["names"][n - 1]), n=num(lang, n), c=num(lang, c), w=w["who"]))


# ---------- a language's home ----------
def home_main(all_w, lang, counts, done):
    w = all_w[lang]
    li = lambda n: ('<li><a href="%s"><span class="lp-n">%s</span> <span class="lp-name">%s</span>%s<span class="lp-c">%s%s</span></a></li>' % (
        address(lang, n), num(lang, n), esc(w["names"][n - 1]),
        "" if lang in RTL else ' <span class="lp-ar" lang="ar" dir="rtl">%s</span>' % ARABIC[n - 1],
        "💬 " if n in done[lang] else "", esc(put(w["count"], c=num(lang, counts[n - 1])))))
    group = lambda k, ns: '      <h2 class="lp-h2">%s</h2>\n      <ul class="lp-list">%s</ul>\n' % (
        esc(w[k]), "".join(li(n) for n in ns)) if ns else ""
    short = [n for n in sorted(done[lang]) if n == 1 or n > 77]      # al-Fatihah and Juz Amma: what people pray with
    return ('      <h1 class="vp-title">%s</h1>\n      <p class="vp-lead">%s</p>\n' % (esc(w["home_h1"]), esc(w["home_lead"])) +
            group("prayer_h", short) + group("more_h", sorted(done[lang] - set(short))) +
            '      <h2 class="lp-h2">%s</h2>\n      <p class="vp-lead">%s</p>\n      <ul class="lp-list">%s</ul>\n'
            '      <p class="lp-src">%s %s</p>\n' % (
                esc(w["all_h"]), esc(w["all_p"]), "".join(li(n) for n in range(1, 115)),
                esc(put(w["src_tr"], w=w["who"], v=Meaning(lang).version)), esc(w["src_ex"])))


class Meaning(list):
    """The published translation of one language: [surah][verse] = [text] or [text, notes]"""
    kept = {}

    def __new__(cls, lang):
        if lang not in cls.kept:
            d = json.loads(read(os.path.join(DATA, "meaning", lang + ".json")))
            me = list.__new__(cls)
            list.__init__(me, d["suras"])
            me.version = d["version"]
            cls.kept[lang] = me
        return cls.kept[lang]

    def __init__(self, lang):
        pass

    def of(self, n):
        rows = Rows(self[n - 1])
        rows.version = self.version
        return rows


class Rows(list):
    version = ""


ARABIC = []


# ---------- the visitor count, without the rest of js/main.js ----------
PART = re.compile(r"^/\* >>> js/count\.js.*?\*/\n(.*?)^/\* <<< js/count\.js \*/$", re.S | re.M)


def count_js():
    src = read(os.path.join(REPO, "js", "main.js"))
    parts = PART.findall(src)
    if len(parts) != src.count(">>> js/count.js") or len(parts) < 4:
        raise SystemExit("js/main.js: the parts marked for js/count.js are not whole")
    body = re.sub(r"(?m)^[ \t]*/\*.*?\*/[ \t]*\n", "", "".join(parts), flags=re.S)
    return ("/* The visitor count for the pages in the ten other languages. WRITTEN BY\n"
            "   tools/build-lang-pages.py from the marked parts of js/main.js: change it there. */\n" + body)


OFFER = re.compile(r"(/\* >>> offers: tools/build-lang-pages\.py \*/).*?(/\* <<< offers \*/)", re.S)


def nav_js(all_w):
    src = read(os.path.join(REPO, "js", "nav.js"))
    rows = "{" + ", ".join("%s: %s" % (l, json.dumps(all_w[l]["offer"], ensure_ascii=False)) for l in LANGS) + "}"
    if not OFFER.search(src):
        raise SystemExit("js/nav.js: the line of offers is gone")
    return OFFER.sub(lambda m: m.group(1) + rows + m.group(2), src)


# ---------- all of it ----------
def build():
    # named by what it will hold, not by the copy on the disk (there may be none yet)
    bvp._asset["js/count.js"] = "js/count.js?h=" + hashlib.md5(count_js().encode("utf-8")).hexdigest()[:10]
    all_w = {l: words(l) for l in LANGS}
    lines = {l: told(l) for l in LANGS}
    done = {l: set(lines[l]) for l in LANGS}
    for l in LANGS:
        if done[l] != arpages.explained(l):
            raise SystemExit("arpages.explained(%s) reads tools/lang/explain another way" % l)
    qt = {n: bvp.surah_text(n)["a"] for n in range(1, 115)}
    if not ARABIC:
        m = re.search(r"IITW_SURAH_NAMES = (\{.*?\});", read(os.path.join(REPO, "js", "surah-names.js")), re.S)
        ARABIC.extend(json.loads(m.group(1)).values())
    counts, form, files = [len(qt[n]) for n in range(1, 115)], frame(), {}
    for l in LANGS:
        w, sense = all_w[l], Meaning(l)
        if [len(x) for x in sense] != counts:
            raise SystemExit("tools/lang/meaning/%s.json: its verses are not the Quran's %d" % (l, sum(counts)))
        home = SITE + l + "/"
        files[l + "/index.html"] = whole(form, all_w, l, None, w["home_title"], w["home_desc"], bvp.crumbs_json([(w["site"], None)]),
                                         home_main(all_w, l, counts, done), done)
        for n in range(1, 115):
            ex, s = lines[l].get(n), put(w["surah"], x=w["names"][n - 1])
            f = dict(s=s, n=num(l, n), c=num(l, counts[n - 1]), w=w["who"])
            files["%s/surah/%d.html" % (l, n)] = whole(
                form, all_w, l, n, title_of(all_w, l, n, counts[n - 1], bool(ex)), spaced(l, put(w["d_ex" if ex else "d_pl"], **f)),
                bvp.crumbs_json([(w["site"], home), (s, None)]), surah_main(all_w, l, n, qt[n], sense.of(n), ex), done)
    return files, all_w, done, qt


def sitemap(days, done):
    rows = []
    for l in LANGS:
        for n in [None] + sorted(done[l]):
            path = "%s/surah/%d.html" % (l, n) if n else l + "/index.html"
            rows.append("  <url><loc>%s</loc><lastmod>%s</lastmod></url>" % (SITE + address(l, n), days[path]))
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            "\n".join(rows) + "\n</urlset>\n")


SAID = re.compile(r'<div class="lv" id="v(\d+)"><p class="lv-ar" dir="rtl" lang="ar"><span class="q-hafs">﴿(.*?)﴾</span></p>'
                  r'<p class="lv-tr"><b>[^<]*</b> <span>(.*?)</span></p>(?:<details class="lv-fn"><summary>.*?</summary>(.*?)</details>)?', re.S)


def true_to_source(files, qt):
    """Read the finished pages back: every verse, its Arabic, the published translation and its notes,
    letter for letter. The one thing on these pages that must never be wrong."""
    bad, seen = [], 0
    squeeze = lambda t: re.sub(r"\s+", " ", t).strip()
    for l in LANGS:
        for n in range(1, 115):
            rows, sense = SAID.findall(files["%s/surah/%d.html" % (l, n)]), Meaning(l)[n - 1]
            if len(rows) != len(sense):
                bad.append("%s %d: %d verses" % (l, n, len(rows)))
                continue
            for (v, ar, tr, fn), row, a in zip(rows, sense, qt[n]):
                seen += 1
                clean = lambda x: squeeze(html.unescape(re.sub(r"<br>|</p>", " ", x).replace("<p>", "")))
                if ar != a or clean(tr) != squeeze(row[0]) or clean(fn) != squeeze(row[1] if len(row) > 1 else ""):
                    bad.append("%s %d:%s" % (l, n, v))
    return bad, seen


def main():
    if "--read" in sys.argv:
        a = sys.argv[sys.argv.index("--read") + 1:]
        m, n = marks(), int(a[0])
        for l in (a[1:] or [x for x in LANGS if n in told(x)]):
            m[l, n] = source(n)[1]
        io.open(MARKS, "w", encoding="utf-8", newline="").write(
            "".join("%s %d %s\n" % (l, s, m[l, s]) for l, s in sorted(m, key=lambda k: (LANGS.index(k[0]), k[1]))))
        print("read again: surah %d" % n)
        return 0
    files, all_w, done, qt = build()
    bad, seen = true_to_source(files, qt)
    if bad:
        print("NOT THE PUBLISHED TEXT: %d verses (%s)" % (len(bad), ", ".join(bad[:5])))
        return 1
    m = marks()
    old = [(l, n) for l in LANGS for n in sorted(done[l]) if m.get((l, n)) != source(n)[1]]
    if old:
        print("NOTE: the English explanation changed after it was translated, read these again and then run --read: "
              + ", ".join("%s %d" % x for x in old[:12]) + (" … (%d)" % len(old) if len(old) > 12 else ""))
    marks_text, days = bvp.site_days(files, lambda p: p.split("/")[0] in LANGS)
    out = dict(files)
    out["sitemap-lang.xml"] = sitemap(days, done)
    out["tools/explain/site-lastmod.txt"] = marks_text
    out["js/count.js"] = count_js()
    out["js/nav.js"] = nav_js(all_w)
    stale = [p for p, t in out.items() if not os.path.exists(os.path.join(REPO, p)) or read(os.path.join(REPO, p)) != t]
    extra = []
    for l in LANGS:
        for d in (l, l + "/surah"):
            p = os.path.join(REPO, d)
            extra += [d + "/" + x for x in (os.listdir(p) if os.path.isdir(p) else []) if x.endswith(".html") and d + "/" + x not in files]
    if "--check" in sys.argv:
        if stale or extra:
            print("language pages out of date (%d, e.g. %s): run python tools/build-lang-pages.py"
                  % (len(stale) + len(extra), ", ".join((stale + extra)[:3])))
            return 1
        print("language pages: up to date (%d pages, %d verses read back letter for letter)" % (len(files), seen))
        return 0
    for p in extra:
        os.remove(os.path.join(REPO, p))
    for p in stale:
        full = os.path.join(REPO, p)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        # js/nav.js keeps the line endings it has here
        crlf = p == "js/nav.js" and b"\r\n" in io.open(full, "rb").read()
        io.open(full, "w", encoding="utf-8", newline="\r\n" if crlf else "").write(out[p])
    print("language pages: %d in %d languages, %d verses read back letter for letter, %d files written, %d removed"
          % (len(files), len(LANGS), seen, len(stale), len(extra)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
