# -*- coding: utf-8 -*-
"""The Quran and what science found — القرآن وما اكتشفه العلم.

Until 30 December 2026 the cards of js/miracles.js opened only from a button
inside the Quran reader, so nobody could find one from Google, send one to a
friend, or even know that they were there. The owner asked (29 December 2026)
for more of them and, above everything, for pages that people can find. So
each card has a page of its own:

    miracles.html            all of them, by subject, each with its label
    miracles/<slug>.html     one page for each card
    js/miracles-index.js     what the site search and the Guidance page read
    sitemap.xml, sw.js       their rows, and their names for reading offline

ALL THE WORDS ARE IN js/miracles.js (read the six rules at its head first);
only the few sentences of miracles.html itself are here, in HUB.

THE VERSE IS CUT, NEVER TYPED, and this script looks: the quotation of a card
must stand letter for letter in js/quran-text, and so must every ﴿…﴾ inside a
sentence, in one of the card's own verses or another verse of its surah. The
Arabic fields go through the same tests as the life guide's (four words in a
row that stand in the Quran, typed in ordinary letters, stop the build), and
so does English inside the Arabic.

    python tools/build-miracle-pages.py            write everything
    python tools/build-miracle-pages.py --check    exit 1 if anything is out of
                                                   date or a card is broken

Run by bump-version.sh after build-life-pages.py (it borrows that file's
parts, and through it the shell of the verse pages) and before arpages.py,
which writes the Arabic pages.
"""
import html, importlib.util, io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("blp", os.path.join(HERE, "build-life-pages.py"))
blp = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(blp)
bvp = blp.bvp

REPO, SITE, NL = bvp.REPO, bvp.SITE, "\n"
two, esc, paras, D = blp.two, blp.esc, blp.paras, bvp.ar_digits
OUT = os.path.join(REPO, "miracles")
INDEX = "js/miracles-index.js"
GRADES = ("strong", "partial", "not-established")
CUT = re.compile(r"﴿([^﴿﴾]*)﴾")

# The words of miracles.html itself. The rest comes from MIRACLES_INTRO.
HUB = dict(
    title="Scientific miracles in the Quran: what holds up, and what does not",
    titleAr="الإعجاز العلمي في القرآن: ما يثبت وما لا يثبت",
    h1="Scientific miracles in the Quran", h1Ar="الإعجاز العلمي في القرآن",
    desc="%d claims checked one by one: the Big Bang, the embryo, the two seas, the Romans, iron, black holes, the number 19. What each verse says, "
         "what the first scholars understood, and what we know today.",
    descAr="%s موضوعًا فُحصت واحدًا واحدًا: الانفجار العظيم، والجنين، والبحران، والروم، والحديد، والثقوب السوداء، والرقم ١٩. ماذا تقول الآية، وكيف فهمها الأوائل، "
           "وماذا نعرف اليوم.",
    how="How this was checked", howAr="كيف فحصناها",
    howText="For each verse we opened the old books of tafsir, at-Tabari, al-Qurtubi and Ibn Kathir, and wrote what they understood before any of "
            "this was known. And each discovery has its date and the name of who made it, so that you can check it yourself.",
    howTextAr="رجعنا في كلّ آيةٍ إلى كتب التفسير القديمة: الطبري والقرطبي وابن كثير، وكتبنا ما فهموه قبل أن يُعرف شيءٌ من هذا. ولكلّ اكتشافٍ "
              "تاريخه واسم صاحبه، لتتأكّد منه بنفسك.",
    look="The Quran itself asks you to look", lookAr="القرآن نفسه يطلب منك أن تنظر",
    # a verse nobody argues about: it asks the reader to look at the world
    lookAt=(88, 17, 20))

BLOCKS = [  # field, icon, English, Arabic, class
    ("says", "📖", "What the verse says", "ماذا تقول الآية", "mp-says"),
    ("classical", "🕰️", "How the first Muslims understood it", "كيف فهمها المسلمون الأوائل", "mp-classical"),
    ("science", "🔬", "What we know today", "ماذا نعرف اليوم", "mp-science"),
    ("when", "📅", "Since when we know it", "منذ متى نعرفه", "mp-when"),
    ("caution", "⚠️", "Before you share it", "قبل أن تنشرها", "mp-caution")]


# ---------------------------------------------------------------- loading and checking
def load():
    path = os.path.join(REPO, "js", "miracles.js")
    intro, data = bvp.load_const(path, "MIRACLES_INTRO"), bvp.load_const(path, "MIRACLES")
    cards = []
    for s, items in data.items():
        for c in items:
            c["sura"] = int(s)
            cards.append(c)
    return intro, cards


def spelled_words(s, a):
    return " " + " ".join(blp.bare(bvp.spelled(s, a))) + " "


def check(intro, cards):
    bad, ids, slugs = [], set(), set()
    groups = {g["id"] for g in intro["groups"]}
    for c in cards:
        w = c.get("id", "?")
        for k in ("id", "slug", "group", "ayah", "v", "title", "topic", "phrase", "short", "verse", "verseEn", "says", "classical", "science",
                  "when", "grade", "caution", "keys"):
            if not c.get(k):
                bad.append("%s: no %s" % (w, k))
        for k in ("title", "topic", "short", "says", "classical", "science", "when", "caution"):
            if not c.get(k + "Ar"):
                bad.append("%s: no %sAr" % (w, k))
        if bad and bad[-1].startswith(w):
            continue
        if c["id"] in ids or c["slug"] in slugs or not re.fullmatch(r"[a-z0-9-]+", c["slug"]):
            bad.append("%s: its id or slug is taken, or not a file name: %s" % (w, c["slug"]))
        ids.add(c["id"]); slugs.add(c["slug"])
        if c["grade"] not in GRADES or c["group"] not in groups:
            bad.append("%s: grade %s, group %s" % (w, c["grade"], c["group"]))
        # a claim that the verse does not say must never stand among the others
        if (c["grade"] == "not-established") != (c["group"] == "claims"):
            bad.append("%s: %s in the group %s" % (w, c["grade"], c["group"]))
        s, a1, a2 = blp.parse_ref(c["v"])
        c["s"], c["a1"], c["a2"] = s, a1, a2
        if s != c["sura"] or not a1 <= c["ayah"] <= a2:
            bad.append("%s: v is %s, but it stands at %d:%d" % (w, c["v"], c["sura"], c["ayah"]))
        # the quotation, letter for letter
        parts = c["verse"].split(" ۝ ")
        text = [blp.verse_ar(s, a, a) for a in range(a1, a2 + 1)]
        if len(parts) != len(text) or not all(p.strip() in t for p, t in zip(parts, text)):
            bad.append("%s: its verse is not the Mushaf's %s" % (w, c["v"]))
        words = lambda t: " ".join(re.findall(r"[a-z]+", t.lower()))
        if words(c["verseEn"]) not in words(" ".join((blp.surah(s).get("e") or [""] * 300)[a - 1] or "" for a in range(a1, a2 + 1))):
            bad.append("%s: its English is not the translation's" % w)
        if not any(" " + " ".join(blp.bare(c["phrase"])) + " " in spelled_words(s, a) for a in range(a1, a2 + 1)):
            bad.append("%s: «%s» is not in %s" % (w, c["phrase"], c["v"]))
        whole = " ".join(blp.verse_ar(s, a, a) for a in range(1, len(blp.surah(s)["a"]) + 1))
        for k in ("title", "topic", "short", "says", "classical", "science", "when", "caution", "why"):
            for f in (k, k + "Ar"):
                t = c.get(f) or ""
                for q in CUT.findall(t):
                    near = " ".join(blp.verse_ar(int(x), int(y), int(y)) for x, y in ELSEWHERE.get(w, []))
                    if q not in whole and q not in near:
                        bad.append("%s %s: ﴿%s﴾ is not in surah %d" % (w, f, q, s))
                bad += blp.qmark_problems(CUT.sub(" ", t), "%s %s" % (w, f))
                if f.endswith("Ar"):
                    m = blp.LATIN.search(CUT.sub(" ", t))
                    if m:
                        bad.append("%s %s: English inside the Arabic: %s" % (w, f, m.group(0)))
                    if t and re.search(r"[0-9]", t):
                        bad.append("%s %s: Western digits inside the Arabic" % (w, f))
                elif t and re.search(r"[٠-٩]", t):
                    bad.append("%s %s: Arabic digits inside the English" % (w, f))
        if len(c["short"]) > 190 or len(c["shortAr"]) > 190:
            bad.append("%s: its one line is %d/%d characters" % (w, len(c["short"]), len(c["shortAr"])))
    for f in ("howTextAr", "descAr", "titleAr"):
        bad += blp.qmark_problems(HUB[f], "hub " + f)
    return bad


# A sentence may quote a verse of another surah: which, by hand.
ELSEWHERE = {"mi-2-22": [(21, 32)], "mi-16-15": [(78, 7)]}


# ---------------------------------------------------------------- a card's page
def grade_pill(intro, g):
    G = intro["grades"][g]
    return '<span class="mir-grade mir-%s">%s</span>' % (g, two(esc(G["en"]), esc(G["ar"])))


def why_of(intro, c):
    G = intro["grades"][c["grade"]]
    return two(esc(c.get("why") or G["why"]), esc(c.get("whyAr") or G["whyAr"]))


def verse_box(ar, s, a1, a2, surahs, en):
    meta = surahs[s]
    return ('<div class="tad-verse-ar lq-verse" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></div>\n<p class="lq-ref">%s</p>\n%s\n'
            '<p class="lq-en en-only">“%s”</p>\n'
            % (ar, two(blp.ref_en(meta, s, a1, a2), blp.ref_ar(meta, s, a1, a2)), blp.LISTEN % (s, a1, a2), esc(en)))


def quoted(html_text):
    """The Mushaf's words inside a sentence, in the Mushaf's own letters from
    the first byte: main.js would wrap them too, but only after it has run."""
    return CUT.sub(lambda m: '<span class="q-hafs">﴿%s﴾</span>' % m.group(1), html_text)


def share_button(c, surahs):
    meta = surahs[c["s"]]
    a = lambda t: html.escape(bvp.plain_text(CUT.sub(lambda m: m.group(1), t), 2000), quote=True)
    # The picture carries the verse as this page quotes it, the one line, and
    # this page's own address (data-path), where the label and the rest are.
    return ('<div class="vp-share"><button type="button" class="share-verse" data-surah="%d" data-ayah="%d" data-path="miracles/%s.html"'
            ' data-verse-from=".lq-verse .q-hafs" data-ref="%s" data-ref-ar="%s" data-plain="%s" data-plain-ar="%s">%s</button></div>'
            % (c["s"], c["a1"], c["slug"], a(blp.ref_en(meta, c["s"], c["a1"], c["a2"])), a(blp.ref_ar(meta, c["s"], c["a1"], c["a2"])),
               a(c["short"]), a(c["shortAr"]), two("Share as a picture", "شارك صورة")))


def card_body(c, prev, nxt, intro, surahs):
    g = next(x for x in intro["groups"] if x["id"] == c["group"])
    h = ['<section class="lq-page mp-page"><div class="container">']
    h.append('<nav class="vp-crumbs"><a href="miracles.html">%s</a> › <a href="miracles.html#g-%s">%s</a></nav>'
             % (two("Scientific miracles", "الإعجاز العلمي"), g["id"], two(esc(g["en"]), esc(g["ar"]))))
    h.append('<h1 class="lq-title mp-title">%s</h1>' % two(esc(c["topic"]), esc(c["topicAr"])))
    h.append('<p class="mp-sub">%s</p>' % two(esc(c["title"]), esc(c["titleAr"])))
    h.append('<div class="mp-grade mir-card-%s">%s<p>%s</p></div>' % (c["grade"], grade_pill(intro, c["grade"]), why_of(intro, c)))
    h.append(verse_box(c["verse"], c["s"], c["a1"], c["a2"], surahs, c["verseEn"]))
    h.append('<div class="mp-short"><h2 class="lq-label"><span aria-hidden="true">💡</span> %s</h2><p>%s</p></div>'
             % (two("In one line", "الخلاصة"), two(quoted(esc(c["short"])), quoted(esc(c["shortAr"])))))
    for k, icon, en, ar, cls in BLOCKS:
        h.append('<div class="mp-block %s"><h2 class="lq-label"><span aria-hidden="true">%s</span> %s</h2>'
                 '<div class="en-only">%s</div><div class="ar-only">%s</div></div>'
                 % (cls, icon, two(en, ar), quoted(paras(c[k])), quoted(paras(c[k + "Ar"], True))))
    h.append('<p class="lq-links"><a href="verse/%d-%d.html">%s</a> · <a href="quran.html#surah-%d-%d">%s</a></p>'
             % (c["s"], c["ayah"], two("The whole verse and its meaning →", "الآية كاملةً ومعناها ←"),
                c["s"], c["ayah"], two("Open it in the Quran reader", "افتحها في المصحف")))
    h.append(share_button(c, surahs))
    pager = ['<nav class="vp-pager lq-pager">']
    if prev:
        pager.append('<a href="miracles/%s.html">%s</a>' % (prev["slug"], two("← " + esc(prev["title"]), "→ " + esc(prev["titleAr"]))))
    pager.append('<a href="miracles.html" class="vp-reader">%s</a>' % two("All the verses", "كلّ الآيات"))
    if nxt:
        pager.append('<a href="miracles/%s.html">%s</a>' % (nxt["slug"], two(esc(nxt["title"]) + " →", esc(nxt["titleAr"]) + " ←")))
    h.append("".join(pager) + "</nav>")
    h.append("</div></section>")
    return NL.join(h)


# ---------------------------------------------------------------- miracles.html
def count_ar(n):
    """«٣٧ موافقة» — how many cards carry a label"""
    return ("بطاقةٌ واحدة" if n == 1 else "بطاقتان" if n == 2 else "%s بطاقات" % D(n) if n <= 10 else "%s بطاقة" % D(n))


def hub_body(intro, cards, surahs):
    I, s, a1, a2 = intro, *HUB["lookAt"]
    h = ['<section class="lq-page lq-hub mp-hub"><div class="container">']
    h.append('<h1 class="lq-title">%s</h1>' % two(HUB["h1"], HUB["h1Ar"]))
    h.append('<div class="lq-lead"><div class="en-only">%s</div><div class="ar-only">%s</div></div>' % (paras(I["lead"]), paras(I["leadAr"], True)))
    # the labels first: a reader must know what they mean before the list
    h.append('<div class="mp-labels"><h2>%s</h2>' % two("What the labels mean", "ماذا تعني الكلمات المكتوبة على البطاقات"))
    for g in GRADES:
        n = sum(1 for c in cards if c["grade"] == g)
        h.append('<div class="mp-grade mir-card-%s">%s<p>%s <span class="mp-n">%s</span></p></div>'
                 % (g, grade_pill(I, g), two(esc(I["grades"][g]["why"]), esc(I["grades"][g]["whyAr"])),
                    two("%d card%s" % (n, "" if n == 1 else "s"), count_ar(n))))
    h.append('<p class="mp-notice">%s</p></div>' % two(esc(I["notice"]), esc(I["noticeAr"])))
    h.append('<nav class="lq-chips mp-jump" aria-label="Subjects">%s</nav>'
             % "".join('<a href="miracles.html#g-%s"><span aria-hidden="true">%s</span>&nbsp;%s</a>' % (g["id"], g["icon"], two(esc(g["en"]), esc(g["ar"])))
                       for g in I["groups"]))
    h.append('<div class="lq-parts">')
    for g in I["groups"]:
        mine = [c for c in cards if c["group"] == g["id"]]
        h.append('<div class="lq-part" id="g-%s"><h2><span aria-hidden="true">%s</span> %s</h2><div class="lq-grid">'
                 % (g["id"], g["icon"], two(esc(g["en"]), esc(g["ar"]))))
        for c in mine:
            meta = surahs[c["s"]]
            h.append('<a class="lq-tile mp-tile" href="miracles/%s.html" id="%s"><span class="lq-tile-title">%s</span>'
                     '<span class="lq-tile-lead">%s</span><span class="mp-foot">%s<span class="mp-ref">%s</span></span></a>'
                     % (c["slug"], c["id"], two(esc(c["title"]), esc(c["titleAr"])), two(quoted(esc(c["short"])), quoted(esc(c["shortAr"]))),
                        grade_pill(I, c["grade"]), two(c["v"].replace("-", "–"), blp.short_ar(surahs, c["v"]))))
        h.append("</div></div>")
    h.append("</div>")
    h.append('<div class="lq-card mp-look"><h2>%s</h2>\n%s<p>%s</p></div>'
             % (two(HUB["look"], HUB["lookAr"]), verse_box(blp.verse_ar(s, a1, a2), s, a1, a2, surahs, blp.verse_en(s, a1, a2)),
                two(esc(I["foot"]), esc(I["footAr"]))))
    h.append('<div class="lq-how mp-how"><h2>%s</h2><p>%s</p></div>' % (two(HUB["how"], HUB["howAr"]), two(HUB["howText"], HUB["howTextAr"])))
    h.append("</div></section>")
    return NL.join(h)


# ---------------------------------------------------------------- everything
def in_order(intro, cards):
    """The order of miracles.html, which the previous and next links follow:
    by subject, the strongest first, then in the order of the Mushaf."""
    at = {g["id"]: i for i, g in enumerate(intro["groups"])}
    return sorted(cards, key=lambda c: (at[c["group"]], GRADES.index(c["grade"]), c["s"], c["ayah"]))


def titles(c, surahs):
    meta = surahs[c["s"]]
    v = c["v"].replace("-", "–")
    en = "%s (%s): the verse and what science found" % (c["topic"].rstrip("?"), v) if not c["topic"].endswith("?") \
        else "%s Quran %s and what science found" % (c["topic"], v)
    return en, "%s — «%s»، سورة %s" % (c["topicAr"], c["phrase"], meta["arabic"])


def build():
    intro, cards = load()
    problems = check(intro, cards)
    if problems:
        raise SystemExit("js/miracles.js is not ready:\n  " + "\n  ".join(problems))
    surahs = {s["n"]: s for s in bvp.load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")}
    cards = in_order(intro, cards)
    head, header, footer, stamp = bvp.shell()
    root_head = head.replace('\n  <base href="../" />', "", 1)
    clean = lambda t, n=158: bvp.plain_text(CUT.sub(lambda m: m.group(1), t), n).strip()
    files = {}
    for i, c in enumerate(cards):
        rel = "miracles/%s.html" % c["slug"]
        t = titles(c, surahs)
        files[rel] = bvp.page(t[0], clean(c["short"]), SITE + rel, header, footer, head,
                              card_body(c, cards[i - 1] if i else None, cards[i + 1] if i + 1 < len(cards) else None, intro, surahs),
                              stamp, rel, bvp.crumbs_ld([(HUB["h1"], SITE + "miracles.html"), (c["title"], None)]),
                              title_ar=t[1], desc_ar=clean(c["shortAr"]), crumb_ar=c["titleAr"])
    files["miracles.html"] = bvp.page(HUB["title"], HUB["desc"] % len(cards), SITE + "miracles.html", header, footer, root_head,
                                      hub_body(intro, cards, surahs), stamp, "miracles.html",
                                      title_ar=HUB["titleAr"], desc_ar=HUB["descAr"] % D(len(cards)))
    return files, intro, cards, surahs


def index_js(intro, cards, surahs):
    """js/miracles-index.js — for the site search (js/sitesearch.js), for the
    question box of guidance.html, and for the verse pages' link:
        [slug, grade, "s:a", title, Arabic title, one line, its Arabic, keys]"""
    plain = lambda t: CUT.sub(lambda m: m.group(1), t)
    rows = [[c["slug"], c["grade"], c["v"], c["title"], c["titleAr"], plain(c["short"]), plain(c["shortAr"]), c["keys"]] for c in cards]
    G = {g: [intro["grades"][g]["en"], intro["grades"][g]["ar"]] for g in GRADES}
    return ("/* GENERATED by tools/build-miracle-pages.py from js/miracles.js - do not edit.\n"
            "   The Quran and what science found, one row for each page of miracles/: read by\n"
            "   the site search (js/sitesearch.js) and by the Guidance page's question box.\n"
            "   See index_js(). */\n"
            "window.MIRACLES_INDEX = " + json.dumps({"g": G, "c": rows}, ensure_ascii=False, separators=(",", ":")) + ";\n")


def sitemap_text(cards, days):
    """After the hand-written rows and before the life guide's: the order that
    build-life-pages.py and build-verse-pages.py keep, so none undoes another."""
    sm = io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read()
    lines = [l for l in sm.split(NL) if l.strip() and "</urlset>" not in l and "/miracles/" not in l and "/miracles.html<" not in l]
    later = lambda l: "/life/" in l or "/life.html<" in l or "/verse/" in l or "/surah/" in l
    row = lambda p, pri: "  <url><loc>%s%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>" % (SITE, p, days[p], pri)
    rows = [row("miracles.html", "0.8")] + [row("miracles/%s.html" % s, "0.7") for s in sorted(c["slug"] for c in cards)]
    return NL.join([l for l in lines if not later(l)] + rows + [l for l in lines if later(l)] + ["</urlset>"]) + NL


SW_LIST = re.compile(r"const MIRACLE_PAGES = \[[^\]]*\];")


def sw_text(cards):
    """sw.js with the list of these pages, so that each opens with no connection."""
    sw = io.open(os.path.join(REPO, "sw.js"), encoding="utf-8").read()
    if not SW_LIST.search(sw):
        raise SystemExit("sw.js has no 'const MIRACLE_PAGES = [...];'")
    ids = ['"%s"' % c["slug"] for c in cards]
    rows = [", ".join(ids[i:i + 5]) for i in range(0, len(ids), 5)]
    return SW_LIST.sub(lambda m: "const MIRACLE_PAGES = [\n  " + ",\n  ".join(rows) + "\n];", sw, count=1)


def main():
    files, intro, cards, surahs = build()
    marks, days = bvp.site_days(files, lambda p: p == "miracles.html" or p.startswith("miracles/"))
    count = len(files)
    out = bvp.each_language(files)
    extra = bvp.stale_files(out, ["miracles"])
    out[INDEX] = index_js(intro, cards, surahs)
    out["sitemap.xml"] = sitemap_text(cards, days)
    out["tools/explain/site-lastmod.txt"] = marks
    out["sw.js"] = sw_text(cards)
    same = lambda rel, t: os.path.exists(os.path.join(REPO, rel)) and io.open(os.path.join(REPO, rel), encoding="utf-8").read() == t
    stale = [r for r, t in out.items() if not same(r, t)]
    if "--check" in sys.argv:
        if stale or extra:
            print("miracle pages out of date (%d, e.g. %s): run python tools/build-miracle-pages.py" % (len(stale) + len(extra), (stale + extra)[0]))
            return 1
        print("miracle pages: up to date (%d in each language)" % count)
        return 0
    for d in ("miracles", "ar/miracles"):
        os.makedirs(os.path.join(REPO, d), exist_ok=True)
    for f in extra:
        os.remove(os.path.join(REPO, f))
    for rel in stale:
        io.open(os.path.join(REPO, rel), "w", encoding="utf-8", newline="").write(out[rel])
    by = {g: sum(1 for c in cards if c["grade"] == g) for g in GRADES}
    print("wrote miracles.html and %d pages: %s; %d files changed" % (len(cards), ", ".join("%d %s" % (n, g) for g, n in by.items()), len(stale)))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
