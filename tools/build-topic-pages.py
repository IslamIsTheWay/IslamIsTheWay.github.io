# -*- coding: utf-8 -*-
"""A PAGE OF ITS OWN FOR EVERY TOPIC — صفحةٌ وحدها لكلّ موضوع (30 December 2026)

The owner, 30 December 2026: "make sure that it appears more often when you
search about something of Islam or the Quran or how to live or the problems
that we face". Until that day a question, a prophet, a Companion, a story, a
hadith was a CARD, drawn by a script inside a long page, with no address of
its own and no title of its own: a search engine had nothing to show for "is
music haram", «قصة سيدنا موسى» or «من هو أبو بكر الصديق». So each has a page
now, named with the words people type, in both languages:

    answers/      the rulings of js/scholars.js and the hard questions of js/misunderstood.js
    prophets/     companions/                         js/data.js + js/lives.js
    stories/      hadith/                             js/data.js
    judgement/    angels/                             js/judgement.js, signs.js, journey.js, grave.js, angels.js
    sunnah/       adhkar/                             js/sunnah.js, js/adhkar.js
    golden/                                           js/golden.js + js/golden-lives.js
    topics.html                                       every one of them, by subject
    ar/…                                              the Arabic page of each

THE WORDS COME FROM js/, never from here. Only the names of the pages, the
short answers and the few sentences that spoke of "the card above" are in
tools/topics/words.py; the Arabic of source lines that js/ gives in English
only is in tools/topics/refs-ar.json. Correct a text in js/, run this again,
and the page follows.

ONE LANGUAGE ON EACH ADDRESS, written whole into the file (no script draws it,
no hidden half in the other language): the reader who looks at the page and
the search engine that reads it see the same words.

Run by ./bump-version.sh, after the verse, life and miracle pages and before
tools/arpages.py.
    python tools/build-topic-pages.py           write the pages, sitemap rows, js/topics-index.js and the lists on the main pages
    python tools/build-topic-pages.py --check   exit 1 if anything is out of date
"""
import datetime, html, importlib.util, io, json, os, re, sys
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))


def module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


blp = module("blp", os.path.join(HERE, "build-life-pages.py"))
bvp = blp.bvp
arpages = bvp.arpages
W = module("words", os.path.join(HERE, "topics", "words.py"))
REPO, SITE, NL, D = bvp.REPO, bvp.SITE, "\n", bvp.ar_digits
REFS_AR = json.load(io.open(os.path.join(HERE, "topics", "refs-ar.json"), encoding="utf-8"))
FOLDERS = [f[0] for f in W.FAMILIES]
if sorted(FOLDERS) != sorted(arpages.TOPICS):
    raise SystemExit("FAMILIES in tools/topics/words.py and TOPICS in tools/arpages.py name different folders")
HUB = "topics.html"
INDEX = "js/topics-index.js"
SCRIPTS = ["main.js", "reading.js", "nav.js", "surah-names.js", "i18n.js"]
problems = []


# ---------------------------------------------------------------- one language at a time
class Lang:
    def __init__(self, ar):
        self.ar = ar

    def __call__(self, en, ar):
        return ar if self.ar else en

    def of(self, o, k):
        """the field k of a record, in this language"""
        if not self.ar:
            return o.get(k) or ""
        v = o.get(k + "Ar")
        if not v and o.get(k):
            problems.append("no %sAr in %s" % (k, o.get("id") or o.get("title") or str(o)[:60]))
        return v or ""

    def pair(self, o):
        return o["ar" if self.ar else "en"]

    def n(self, x):
        return D(x) if self.ar else str(x)

    def src(self, en, ar=None):
        """a source line; its Arabic from the record, or from refs-ar.json"""
        if not self.ar:
            return en or ""
        if ar or not en:
            return ar or ""
        if en not in REFS_AR:
            problems.append("no Arabic for the source line %r: add it to tools/topics/refs-ar.json" % en)
        return REFS_AR.get(en, "")


EN, AR = Lang(False), Lang(True)
KINDS = {"quran": ("The Quran", "القرآن الكريم"), "hadith": ("Authentic hadith", "حديثٌ صحيح"), "tafsir": ("A scholar's explanation", "شرحُ عالِم"),
         "scholar": ("A scholar's words", "كلامُ عالِم"), "history": ("History", "تاريخ"), "sira": ("Biography of the Prophet ﷺ", "السيرة النبوية")}
SAID = {}


def said(t):
    for old, new in W.SAY:
        if old in t:
            SAID[old] = SAID.get(old, 0) + 1
            t = t.replace(old, new)
    return t


# ---------------------------------------------------------------- text -> html
TAGS = re.compile(r"&lt;(/?(?:strong|em|b|i))&gt;|&lt;(br)\s*/?&gt;")
LINK = re.compile(r"\[([^\[\]]+)\]\(([a-z0-9/#.-]+)\)")
CUT = re.compile(r"﴿([^﴿﴾]*)﴾")
WEST = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
IN_BRACKETS = re.compile(r"(?<=[(（])([0-9٠-٩]{1,3}):([0-9٠-٩]{1,3})(?:[-–]([0-9٠-٩]{1,3}))?(?=[)،,;؛ ])")
LENGTH = {}


def verses_of(s):
    if not LENGTH:
        LENGTH.update({x["n"]: x["verses"] for x in SURAH_LIST})
    return LENGTH.get(s, 0)


def verse_link(m):
    s, a = int(m.group(1).translate(WEST)), int(m.group(2).translate(WEST))
    if not (1 <= a <= verses_of(s)):
        return m.group(0)
    return '<a href="verse/%d-%d.html">%s</a>' % (s, a, m.group(0))


def inline(t):
    t = html.escape(said(t), quote=False)
    t = TAGS.sub(lambda m: "<%s>" % (m.group(1) or m.group(2)), t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t, flags=re.S)
    t = IN_BRACKETS.sub(verse_link, t)
    t = LINK.sub(lambda m: '<a href="%s">%s</a>' % (m.group(2), m.group(1)), t)
    return CUT.sub(lambda m: '<span class="q-hafs">﴿%s﴾</span>' % m.group(1), t)


NUMBERED = re.compile(r"^\s*([0-9٠-٩]{1,2})[.)]\s+")


def kind_of(line):
    return "ul" if line.lstrip().startswith("• ") else "ol" if NUMBERED.match(line) else "p"


def paras(t):
    """paragraphs, lists of "• …" lines and numbered lists"""
    groups = []
    for part in re.split(r"\n\s*\n", (t or "").strip()):
        first = True
        for line in (x for x in part.split("\n") if x.strip()):
            k = kind_of(line)
            # a list goes on over the empty lines between its items
            if groups and groups[-1][0] == k and (k != "p" or not first):
                groups[-1][1].append(line)
            else:
                groups.append((k, [line]))
            first = False
    out = []
    for k, lines in groups:
        if k == "p":
            out.append("<p>%s</p>" % "<br>".join(inline(x.strip()) for x in lines))
        elif k == "ul":
            out.append('<ul class="bd-list">%s</ul>' % "".join("<li>%s</li>" % inline(x.strip()[2:]) for x in lines))
        else:
            at = int(NUMBERED.match(lines[0]).group(1).translate(WEST))
            out.append('<ol class="mis-ol"%s>%s</ol>' % (' start="%d"' % at if at != 1 else "",
                                                       "".join("<li>%s</li>" % inline(NUMBERED.sub("", x)) for x in lines)))
    return "".join(out)


def bare(t):
    """the words alone, for a title, a description or a message"""
    t = LINK.sub(r"\1", said(t or ""))
    t = re.sub(r"<[^>]+>|\*\*|[﴿﴾]", "", t)
    return re.sub(r"\s+", " ", t).strip()


MARKS = re.compile("[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]")
unmark = lambda t: MARKS.sub("", t).replace("ٱ", "ا")
is_quran = lambda t: "ٱ" in t or "ۡ" in t


def arabic_words(t):
    """the Arabic text of a hadith, a du'a or a verse, in a box of its own"""
    t = (t or "").strip()
    if not t:
        return ""
    if is_quran(t) and "﴿" not in t:
        return '<div class="tad-verse-ar lq-verse" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></div>' % html.escape(t.replace(" • ", " ۝ "), quote=False)
    return '<div class="tp-ar" dir="rtl" lang="ar">%s</div>' % inline(t)


def box(icon, name, inner, cls=""):
    return ('<div class="mp-block%s"><h2 class="lq-label"><span aria-hidden="true">%s</span> %s</h2>%s</div>' % (" " + cls if cls else "", icon, name, inner)) if inner else ""


def short_box(L, inner, name=None):
    return ('<div class="mp-short"><h2 class="lq-label"><span aria-hidden="true">💡</span> %s</h2>%s</div>'
            % (name or L("The short answer", "الإجابة المختصرة"), inner))


def grade(L, o):
    """how sure it is, in words: a sentence of the record, or one of KINDS"""
    s = o.get("strength") or ""
    if s in KINDS:
        return L(*KINDS[s])
    return L.src(s, o.get("strengthAr"))


def source(L, ref, ref_ar=None, how=""):
    t = L.src(ref, ref_ar)
    if not t:
        return ""
    return '<p class="tp-src"><b>%s</b> %s%s</p>' % (L("Source:", "المصدر:"), inline(t), (' <span class="tp-how">%s</span>' % inline(how)) if how else "")


def in_text(L, text):
    """a verse or hadith given under a point: Arabic on the Arabic page, and
    the Arabic words with no translation of their own on neither twice"""
    return arabic_words(text)


# ---------------------------------------------------------------- the content
load = lambda f, name: bvp.load_const(os.path.join(REPO, "js", f), name)
SURAH_LIST = load("data.js", "SURAHS")
SURAHS = {s["n"]: s for s in SURAH_LIST}
LIFE_INDEX, LIFE = blp.load()
AREAS = {s["id"]: s for s in LIFE}
TERMS = load("terms.js", "TERMS")


class Page:
    def __init__(self, fam, slug, h1, title=None, desc=None, body=None, sub=None, life=(), refs=(), group=None, keys=(), item=None, about=None):
        self.fam, self.slug, self.rel = fam, slug, "%s/%s.html" % (fam, slug)
        self.h1, self.title, self.desc, self.body, self.sub = h1, title or h1, desc, body, sub
        self.life, self.group, self.keys, self.item = list(life), group, list(keys), item
        self.verses = refs_in(refs)


PLACE = re.compile(r"\(?\b(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?")


def refs_in(texts):
    """[(surah, first, last)…] named in some source lines, once each"""
    out = []
    for t in texts:
        for s, a, b in PLACE.findall(t or ""):
            s, a, b = int(s), int(a), int(b or a)
            if 1 <= s <= 114 and 1 <= a <= b <= SURAHS[s]["verses"] and not any(x[0] == s and x[1] <= a <= x[2] for x in out):
                out.append((s, a, b))
    return out


def verse_name(L, s, a, b):
    return blp.ref_ar(SURAHS[s], s, a, b) if L.ar else "Quran %d:%d%s (Surah %s)" % (s, a, "–%d" % b if b > a else "", SURAHS[s]["name"])


def verses_box(L, p, limit=6):
    """the verses the page's sources name, each with what it asks of us"""
    rows = []
    for s, a, b in p.verses[:limit]:
        ask = bvp.ask_of("ar" if L.ar else "en", s, a)
        if ask and re.search(r"(?:hadith|verse) (?:below|above)|الحديث (?:بالأسفل|أدناه|الآتي|التالي)", ask[2]):
            ask = None      # it speaks of what stands next to it on the verse's own page
        rows.append('<li><a href="verse/%d-%d.html">%s</a>%s</li>' % (s, a, verse_name(L, s, a, b), " " + ask[2] if ask else ""))
    if not rows:
        return ""
    return box("📖", L("Read the verses in simple words", "اقرأ الآيات بكلامٍ بسيط"),
               '<p class="tp-note">%s</p><ul class="tp-verses">%s</ul>'
               % (L("Each verse opens on a page of its own, with its meaning. Next to it: what it asks of us.",
                    "كلّ آيةٍ تفتح في صفحةٍ وحدها مع معناها. وبجانبها ما تطلبه منّا."), "".join(rows)))


def life_box(L, p):
    """the same subject in the reader's own day: js/life"""
    rows, seen = [], set()
    for s, a, b in p.verses:
        for sec in sorted(LIFE, key=lambda x: x["id"] not in p.life):
            for it in sec["items"]:
                t, x, y = blp.parse_ref(it["v"])
                if t == s and x <= b and a <= y and it.get("when") and (t, x) not in seen and len(rows) < 3:
                    seen.add((t, x))
                    rows.append('<li><a href="life/%s.html#v-%d-%d">%s</a></li>' % (sec["id"], t, x, blp.bold(L.of(it, "when"))))
    tiles = "".join('<a href="life/%s.html"><span aria-hidden="true">%s</span>&nbsp;%s</a>' % (i, AREAS[i]["icon"], html.escape(L.of(AREAS[i], "title"), quote=False))
                    for i in p.life)
    if not rows and not tiles:
        return ""
    return box("🌱", L("Live it today", "عِشها اليوم"),
               ('<p class="tp-note">%s</p><ul class="tp-when">%s</ul>' % (L("A moment from an ordinary day, and the verse for it:", "موقفٌ من يومٍ عاديّ، والآية التي تناسبه:"), "".join(rows)) if rows else "")
               + ('<p class="tp-note">%s</p><div class="lq-chips">%s</div>' % (L("The Quran in your life, by subject:", "القرآن في حياتك، حسب الموضوع:"), tiles) if tiles else ""))


BY_ID = {}      # (family, id of the record) -> its page


def people_box(L, name, icon, links):
    links = [x for x in links if x]
    if not links:
        return ""
    return box(icon, name, '<ul class="tp-verses">%s</ul>' % "".join('<li><a href="%s">%s</a></li>' % (p.rel, html.escape(L(*p.h1), quote=False)) for p in links))


# ---------------------------------------------------------------- 1. answers
def term_words():
    strip = lambda s: MARKS.sub("", s or "")
    return [(t, sorted([t["en"]] + list(t.get("alt") or []), key=len, reverse=True), strip(t["ar"])) for t in TERMS]


NOT_TERMS = [re.compile("[ء-ي]*م[\u064b-\u0652]*ح[\u064b-\u0652]*ر[\u064b-\u0650\u0652]*\u0651[\u064b-\u0652]*م[ء-\u0652]*"),
             re.compile(r"[ء-ي]*سنة(?=[ ،]*[٠-٩0-9])"), re.compile(r"([٠-٩0-9]|ألف|مئة|مائة|كلّ?|منذ)[ ،]+سنة(?![ء-ي])"),
             re.compile("[ء-ي]*جماعة[\u064b-\u0652]* من(?![ء-ي])")]


def terms_in(L, text):
    """iitwFindTerms of js/terms.js: the religious words this text uses, in its own language"""
    if not L.ar:
        text = text.lower()
        return [t for t, names, a in term_words() if any(re.search(r"(^|[^a-z])%s([^a-z]|$)" % re.escape(n.lower()), text) for n in names)]
    for rx in NOT_TERMS:
        text = rx.sub(" ", text)
    words = set()
    for w in re.split(r"[^ء-ي]+", MARKS.sub("", text)):
        if not w:
            continue
        words.add(w)
        root = re.sub(r"^(وال|فال|بال|كال|لل|ال|و|ف|ب|ك|ل)", "", w)
        if len(root) >= 3:
            words |= {root, re.sub(r"[ةه]$", "", root)}
        words.add(re.sub(r"[ةه]$", "", w))
    return [t for t, names, a in term_words() if len(a) >= 3 and a in words]


def ruling_body(L, p):
    r = p.item
    out = [short_box(L, paras(L(*p.short)))]
    out.append(box("📝", L("In detail", "بالتفصيل"), paras(L.of(r, "answer")) + '<ul class="ruling-points">%s</ul>' % "".join(
        "<li>%s</li>" % inline(L.pair(x)) for x in r.get("points") or [])))
    out.append(box("📖", L("The proof", "الدليل"), "".join(
        '<div class="tp-proof">%s%s%s</div>' % (arabic_words(e["ar"]), "" if L.ar else "<p>“%s”</p>" % inline(e["en"].strip("“”\"")), source(L, e["ref"], e.get("refAr")))
        for e in r.get("evidence") or [])))
    out.append(box("🎓", L("Who said it", "من قال به"), "".join(
        '<div class="ruling-scholar"><div class="rs-name">%s</div>%s<div class="rs-work">%s</div></div>'
        % (html.escape(L.of(s, "name"), quote=False), paras(L.of(s, "view")), inline(L.of(s, "work"))) for s in r.get("scholars") or [])))
    out.append(box("⚖️", L("Where the scholars differ", "أين اختلف العلماء"), paras(L.of(r, "difference"))) if r.get("difference") else "")
    found = terms_in(L, " ".join([L.of(r, "question"), L.of(r, "answer"), L.of(r, "difference")] + [L.pair(x) for x in r["points"]] + [L.of(x, "view") for x in r["scholars"]]))
    if found:
        out.append(box("📚", L("Words explained", "معاني الكلمات"), '<dl class="tp-terms">%s</dl>' % "".join(
            "<dt>%s</dt><dd>%s</dd>" % (html.escape(L(t["en"], t["ar"]), quote=False), inline(L(t["def"], t["defAr"]))) for t in found)))
    out.append(box("🔎", L("Check it yourself", "تحقّق بنفسك"), paras(L.of(r, "verify"))) if r.get("verify") else "")
    return out


def more(L, inner, name=None):
    """the long part of a subject, folded: the reader opens what he wants,
    and it is in the page for anyone who searches"""
    return '<details class="tp-more"><summary>%s</summary>%s</details>' % (name or L("Read the details and the proof", "اقرأ التفاصيل والدليل"), inner) if inner else ""


def claim_body(L, p):
    s = p.item
    out = ['<div class="mis-claim"><div class="mis-claim-label">%s</div>%s</div>' % (L("What people say", "ما يقوله الناس"), paras(L.of(s, "claim")))]
    out.append(short_box(L, paras(L(*p.short))))
    out.append('<div class="mis-say"><div class="mis-say-head">⏱️ %s</div><div class="mis-say-body">%s</div>%s</div>' % (
        L("If you have one minute, say this", "إن كان معك دقيقةٌ واحدة، فقل هذا"), paras(L.of(s, "say")),
        '<div class="mis-say-proof"><div class="mis-say-proof-label">%s</div>%s%s</div>' % (
            L("And the text that settles it", "والنصّ الذي يحسم الأمر"),
            arabic_words(s["sayProofAr"]) if L.ar else "<p>“%s”</p>" % inline(s["sayProof"].strip("“”\"")), source(L, s["sayRef"], s.get("sayRefAr"))) if s.get("sayProof") else ""))
    out.append(box("📝", L("The answer", "الجواب"), paras(L.of(s, "lead")) + paras(L.of(s, "answer"))))
    for c in s["cards"]:
        rows = "".join(
            '<div class="mis-ctx-row"><span class="mis-ctx-tag">%s</span> <span class="mis-ctx-ref">%s</span>%s%s%s</div>'
            % (inline(L.of(x, "tag")), inline(L.src(x.get("ref"), x.get("refAr"))), arabic_words(x.get("ar")), "" if L.ar or not x.get("en") else '<p class="mis-ctx-en">%s</p>' % inline(x["en"]),
               "<p>%s</p>" % inline(L.of(x, "how")) if x.get("how") else "") for x in c.get("context") or [])
        long = paras(L.of(c, "body")) + ('<div class="mis-ctx">%s</div>' % rows if rows else "") + source(L, c.get("ref"), c.get("refAr"), grade(L, c))
        # on guidance.html it stands under the long text, and says so
        plain = re.sub(r"^(In plain words|بعبارة أخرى): ", "", L.of(c, "plain")) if c.get("plain") else ""
        plain = paras(plain[:1].upper() + plain[1:])
        out.append('<div class="mp-block"><h2 class="tp-h">%s</h2>%s%s</div>' % (inline(L.of(c, "title")), plain, more(L, long) if plain else long))
    out.append(box("🤝", L("To end with", "وفي الختام"), paras(L.of(s, "close"))) if s.get("close") else "")
    return out


def answers():
    rulings = {r["id"]: r for r in load("scholars.js", "FIQH_RULINGS")}
    claims = {s["id"]: s for s in load("misunderstood.js", "MISUNDERSTOOD")["sections"]}
    for i in list(rulings) + list(claims):
        if i not in [a[0] for a in W.ANSWERS]:
            problems.append("%s has no page: add it to ANSWERS in tools/topics/words.py" % i)
    for i, slug, h1, title, short, life in W.ANSWERS:
        r = rulings.get(i) or claims[i]
        texts = [e["ref"] for e in r.get("evidence") or []] + [r.get("sayRef")] + [x.get("ref") for c in r.get("cards") or [] for x in c.get("context") or []] + [
            c.get("ref") for c in r.get("cards") or []]
        p = Page("answers", slug, h1, title, short, ruling_body if i in rulings else claim_body, life=life, refs=texts, keys=r.get("keys") or [], item=r, group="rulings" if i in rulings else "claims")
        p.short = short
        yield i, p


# ---------------------------------------------------------------- 2. prophets and Companions
LIVES = load("lives.js", "FULL_LIVES")
LABELS_AR = load("lives.js", "LIFE_LABELS_AR")
WOMEN = set(re.findall(r'"([a-z-]+)"', re.search(r"const WOMEN_IDS = new Set\(\[(.*?)\]\)", io.open(os.path.join(REPO, "js", "data.js"), encoding="utf-8").read(), re.S).group(1)))
NAMED_ONLY = {"shith", "yusha", "samuel", "danyal"}


def life_sources(L, who):
    rows = ["<li>%s</li>" % inline(x) for x in who.get("refsAr" if L.ar else "refs") or []]
    for s in LIVES[who["id"]]["sources"]:
        i = s.find(": ")
        name, cite = (s[: i + 1], s[i + 2:]) if i > 0 else ("", s)
        if L.ar and name and name not in LABELS_AR:
            problems.append("no Arabic for the label %r" % name)
        rows.append("<li>%s %s</li>" % ("<b>%s</b>" % inline(LABELS_AR.get(name, "") if L.ar else name) if name else "", inline(L.src(cite))))
    return box("📚", L("Where each part comes from", "مصادر ما سبق"), '<ul class="tp-verses tp-refs">%s</ul>' % "".join(rows))


def prophet_body(L, p):
    w, v = p.item, LIVES[p.item["id"]]
    out = [short_box(L, paras(L.of(w, "summary")), L("In short", "باختصار"))]
    name = L(re.sub(r"\s*\(.*?\)", "", w["name"]), w["arabic"])
    for k, icon, en, ar in (("message", "📣", "His message", "رسالته"), ("before", "🕰️", "The world he was sent into", "الحال التي بُعث فيها"),
                            ("islam", "🌙", "How his call began", "كيف بدأت دعوته"), ("change", "⛰️", "What he faced", "ما الذي لقيه"),
                            ("greatest", "⭐", "What %s is most remembered for" % name, "أعظم ما يُذكر به"), ("death", "🤲", "How his story ended", "كيف انتهت قصته")):
        if v.get(k):
            out.append(box(icon, L(en, ar), paras(L.of(v, k))))
    out.append(life_sources(L, w))
    return out


def companion_body(L, p):
    w, v = p.item, LIVES[p.item["id"]]
    she = w["id"] in WOMEN
    name = L(w["name"], w["arabic"])
    out = [short_box(L, paras(L.of(w, "summary")), L("In short", "باختصار"))]
    for k, icon, en, ar in (("before", "🕰️", "Before Islam", "قبل الإسلام"),
                            ("islam", "🌙", "How did %s become a Muslim?" % ("she" if she else "he"), "كيف أسلم%s %s؟" % ("ت" if she else "", w["arabic"])),
                            ("change", "🔄", "What changed in %s life" % ("her" if she else "his"), "ما الذي تغيّر في حيات%s" % ("ها" if she else "ه")),
                            ("greatest", "⭐", "What %s is most remembered for" % name, "أعظم ما %s به" % ("تُذكر" if she else "يُذكر")),
                            ("death", "🤲", "How did %s die?" % name, "كيف تُوفّي%s %s؟" % ("ت" if she else "", w["arabic"]))):
        if v.get(k):
            out.append(box(icon, L(en, ar), paras(L.of(v, k))))
    out.append(life_sources(L, w))
    out.append(people_box(L, L("Stories with %s in them" % ("her" if she else "him"), "قصصٌ وردت فيها" if she else "قصصٌ ورد فيها"), "📖",
                          [BY_ID.get(("stories", i)) for i, x in W.STORIES.items() if w["id"] in x[2]]))
    out.append(people_box(L, L("Hadith that %s passed on to us" % ("she" if she else "he"), "أحاديث روتها لنا" if she else "أحاديث رواها لنا"), "📜",
                          [BY_ID.get(("hadith", i)) for i, h in enumerate(HADITHS) if W.NARRATORS.get(h["narrator"]) == w["id"]]))
    return out


# the title sits a line above the short text, so it says who he was to a reader who has never heard of him
def people():
    for w in load("data.js", "PROPHETS"):
        i = w["id"]
        en, ar = w["name"], w["arabic"]
        h1 = ("The story of Prophet %s" % en, "قصة سيدنا %s عليه السلام" % ar)
        title = ("The story of Prophet %s in Islam, in simple words" % en, "قصة سيدنا %s عليه السلام مختصرة بكلام بسيط" % ar)
        if i in W.PROPHETS:
            h1, title = W.PROPHETS[i]
        yield "prophets", i, Page("prophets", i, h1, title, (w["summary"], w["summaryAr"]), prophet_body, sub=(w["title"], w["titleAr"]), item=w,
                                  refs=[x for x in w["refs"] + LIVES[i]["sources"]], keys=[en, ar], group="named" if i not in NAMED_ONLY else "others")
    for w in load("data.js", "COMPANIONS"):
        i, she = w["id"], w["id"] in WOMEN
        en, ar = w["name"], w["arabic"]
        pray = "رضي الله عنها" if she else "رضي الله عنه"
        h1 = ("Who was %s?" % en, "من %s %s %s؟" % ("هي" if she else "هو", ar, pray))
        title = ("Who was %s? %s life, Islam and death" % (en, "Her" if she else "His"),
                 "من %s %s؟ قصة %s وحيات%s ووفات%s" % (("هي", ar, "إسلامها", "ها", "ها") if she else ("هو", ar, "إسلامه", "ه", "ه")))
        yield "companions", i, Page("companions", i, h1, title, (w["summary"], w["summaryAr"]), companion_body, sub=(w["title"], w["titleAr"]), item=w,
                                    refs=w["refs"] + LIVES[i]["sources"], keys=[en, ar], group="women" if she else "men")


# ---------------------------------------------------------------- 3. stories and hadith
STORY_PARTS = {s["id"]: s for s in load("data.js", "STORY_SECTIONS")}
STORIES = load("data.js", "PROPHET_STORIES")
HADITHS = load("data.js", "HADITHS")
CHAPTERS = load("data.js", "HADITH_CHAPTERS")


def plain_box(L, o, name=None):
    """{lead, groups: [{head, points: [{en, ar}]}]} or a text"""
    if not o:
        return ""
    if isinstance(o, str):
        return box("💬", name or L("In plain words", "بكلامٍ بسيط"), paras(o))
    h = paras(L.of(o, "lead")) if o.get("lead") else ""
    for g in o.get("groups") or []:
        if g.get("head"):
            h += '<h3 class="tp-h3">%s</h3>' % inline(L.of(g, "head"))
        h += '<ul class="bd-list">%s</ul>' % "".join("<li>%s</li>" % inline(L.pair(x)) for x in g.get("points") or [])
    return box("💬", name or L("In plain words", "بكلامٍ بسيط"), h)


def story_body(L, p):
    s = p.item
    out = [box("📖", L("The story", "القصة"), paras(L.of(s, "story")) + ('<div class="tp-proof">%s</div>' % arabic_words(s["arabic"]) if s.get("arabic") else "")
               + source(L, s["ref"], s.get("refAr"), grade(L, s)))]
    out.append(box("🌿", L("What does this story teach us?", "ماذا نتعلّم من القصة؟"), paras(L.of(s, "lesson"))))
    out.append(plain_box(L, s.get("plain")))
    out.append(people_box(L, L("Who is in this story?", "من ورد في هذه القصة؟"), "🤝", [BY_ID.get(("companions", i)) for i in p.who]))
    part = STORY_PARTS[s["section"]]
    out.append(people_box(L, L("More stories: %s" % part["en"], "قصصٌ أخرى: %s" % part["ar"]), "📚",
                          [BY_ID[("stories", x["id"])] for x in STORIES if x["section"] == s["section"] and x["id"] != s["id"]]))
    return out


def stories():
    for s in STORIES:
        if s["id"] not in W.STORIES:
            problems.append("the story %s has no name in tools/topics/words.py" % s["id"])
            continue
        h1, life, who = W.STORIES[s["id"]]
        p = Page("stories", s["id"], h1, (h1[0], unmark(h1[1])), (s["story"], s["storyAr"]), story_body, sub=(s["theme"], s.get("themeAr")), life=life, item=s,
                 refs=[s["ref"]], keys=s.get("keys") or [], group=s["section"])
        p.who = who
        yield s["id"], p


SAHIH = re.compile(r"(Sahih al-Bukhari|Sahih Muslim|Jami[‘' a-z-]*at-Tirmidhi|Sunan Ab[iu] Dawud|Sunan Ibn Majah|Sunan an-Nasa'i|Musnad Ahmad)[^;]*?Hadith (\d+)")
BOOKS = {"Sahih al-Bukhari": ("Bukhari", "البخاري"), "Sahih Muslim": ("Muslim", "مسلم")}


def hadith_body(L, p):
    h = p.item
    who = BY_ID.get(("companions", W.NARRATORS.get(h["narrator"])))
    name = html.escape(L.src(h["narrator"], h.get("narratorAr")), quote=False)
    out = ['<div class="mp-block tp-hadith">%s%s<p class="tp-by">%s %s</p>%s</div>'
           % (arabic_words(h["arabic"]), "" if L.ar else '<p class="tp-says">“%s”</p>' % inline(h["text"]),
              L("Told by", "رواه عن النبيّ ﷺ:" if h["narrator"] not in ("Aisha bint Abu Bakr", "Aishah") else "روته عن النبيّ ﷺ:"),
              '<a href="%s">%s</a>' % (who.rel, name) if who else name, source(L, h["ref"], h.get("refAr"), grade(L, h)))]
    out.append(box("💡", L("What does it mean?", "ما معنى الحديث؟"), paras(L.of(h, "explain"))))
    ch = next(c for c in CHAPTERS if h["title"] in c["titles"])
    out.append(people_box(L, L("More hadith: %s" % ch["en"], "أحاديث أخرى: %s" % ch["ar"]), "📜",
                          [BY_ID[("hadith", i)] for i, x in enumerate(HADITHS) if x["title"] in ch["titles"] and x is not h]))
    return out


def hadith():
    if len(HADITHS) != len(W.HADITH):
        problems.append("js/data.js has %d hadith, HADITH in tools/topics/words.py %d" % (len(HADITHS), len(W.HADITH)))
    letters = lambda t: re.sub(r"[^ء-ي ]", "", unmark(t).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي"))
    for i, (h, (slug, en, ar, life)) in enumerate(zip(HADITHS, W.HADITH)):
        for part in re.split(r"[؟:،.!…]\s*", ar):
            if letters(part).strip() and letters(part).split() and " ".join(letters(part).split()) not in " ".join(letters(h["arabic"]).split()):
                problems.append("hadith %d (%s): «%s» is not in its text: %s" % (i, slug, part, unmark(h["arabic"])[:140]))
        m = SAHIH.search(h["ref"])
        where = (" (%s %s)" % (BOOKS[m.group(1)][0], m.group(2)), " (%s %s)" % (BOOKS[m.group(1)][1], D(m.group(2)))) if m and m.group(1) in BOOKS else ("", "")
        end = "" if en[-1] in "?" else ""
        h1 = ("“%s”%s: the meaning of the hadith" % (en, end), "شرح حديث «%s»" % ar)
        title = ("“%s”: meaning of the hadith%s" % (en, where[0]), "شرح حديث «%s»%s" % (ar, where[1]))
        if len(title[0]) > 88:
            title = ("“%s”: the hadith explained" % en, title[1])
        yield i, Page("hadith", slug, h1, title, ("%s: %s" % (h["title"], h["explain"]), "%s: %s" % (h["titleAr"], h["explainAr"])), hadith_body,
                      sub=(h["title"], h["titleAr"]), life=life, item=h, keys=h.get("keys") or [], group=next((c["id"] for c in CHAPTERS if h["title"] in c["titles"]), None))


# ---------------------------------------------------------------- 4. the Day of Judgement and the angels
STAGES = {s["id"]: s for s in load("judgement.js", "JUDGEMENT_STAGES")}
MAJOR = {s["id"]: s for s in load("signs.js", "MAJOR_SIGNS")}
MINOR, SIGNS, MEET, END = (load("signs.js", n) for n in ("MINOR_SIGNS", "SIGNS_INTRO", "MEETING_ALLAH", "THE_END"))
DETAIL = {s["id"]: s for s in load("signs.js", "JUDGEMENT_DETAIL")["sections"]}
JOURNEY = {s["id"]: s for s in load("journey.js", "JOURNEY")}
GRAVE = load("grave.js", "GRAVE")
ANGELS = load("angels.js", "ANGELS")
ANGEL_GROUPS = {g["id"]: g for g in load("angels.js", "ANGEL_GROUPS")}
# what judgement.html opens under "Read it in full" at each stage
STAGE_MORE = {"j-death": ["j-soul-taken", "j-ascent", "j-washing"], "j-standing": ["j-sun-sweat"], "j-rights": ["j-najwa"], "j-scales": ["j-books-scales"],
              "j-bridge": ["j-hawd", "j-sirat", "j-qantarah"], "j-gates": ["j-paradise-entry", "j-jannah-life", "j-jannah-greatest"]}
SEE_ALSO = {"j-trumpet": ["end"], "j-standing": ["jd-length", "j-shafaah"], "j-questions": ["jd-first"], "j-bridge": ["jd-out", "jd-last-man"], "j-gates": ["meet"],
            "sg-dajjal": ["ten"], "end": ["j-trumpet", "j-standing"], "meet": ["j-gates"], "jd-length": ["j-standing"], "jd-first": ["j-questions"],
            "jd-out": ["jd-last-man", "j-bridge"], "jd-last-man": ["jd-out", "j-gates"], "j-death": ["j-grave"], "j-grave": ["j-trumpet"], "j-rights": ["j-questions"],
            "j-scales": ["j-records"], "j-records": ["j-scales"], "j-shafaah": ["j-standing"], "j-shade": ["j-standing"], "j-faces": ["j-records"], "j-alone": ["j-rights"],
            "minor": ["ten"], "ten": ["minor"]}
SIGN_IDS = ["sg-dukhan", "sg-dajjal", "sg-dabbah", "sg-sun", "sg-isa", "sg-yajuj", "sg-khusuf", "sg-khusuf", "sg-khusuf", "sg-nar"]
WHAT_FOR_YOU = ("What does it mean for me?", "ماذا يعني هذا لي؟")


def said_in(L, x):
    """a part of js/signs.js or js/journey.js: {h, en, ar, verse(s), ref, strength}"""
    return (inline(L.of(x, "h")), paras(L.pair(x)))


def verses_shown(L, vs):
    return "".join('<div class="tp-proof">%s%s%s</div>' % (arabic_words(v.get("ar")), "" if L.ar else "<p>%s</p>" % inline(v["en"]) if v.get("en") else "",
                                                          source(L, v.get("ref"), v.get("refAr")))
                   for v in vs if v.get("ar") or not L.ar)


def not_proven(L, o, name=None):
    return ('<div class="tp-not"><b>%s</b> %s</div>' % (name or L("Not proven:", "لم يثبت:"), paras(L.of(o, "notEstablished")))) if o.get("notEstablished") else ""


def stage_body(L, p):
    s = p.item
    out = [short_box(L, paras(L.of(s, "plain")), L("In plain words", "بكلامٍ بسيط"))]
    pts = "".join('<li>%s%s%s</li>' % (inline(L.pair(x)), arabic_words(x.get("quran")), source(L, x.get("ref"), x.get("refAr"))) for x in s["points"])
    out.append(box("📖", L("What the Quran and the hadith say", "ماذا يقول القرآن والحديث"), paras(L.of(s, "lead")) + '<ul class="tp-points">%s</ul>' % pts))
    out.append(box("📌", L("Good to know", "ومن المهمّ أن تعرف"), paras(L.of(s, "note"))) if s.get("note") else "")
    if s["id"] == "j-grave":
        out += grave_parts(L)
    for i in STAGE_MORE.get(s["id"], []):
        j = JOURNEY[i]
        h = paras(L.of(j, "lead"))
        for b in j["body"]:
            h += '<h3 class="tp-h3">%s</h3>%s%s' % (inline(L.of(b, "h")), paras(L.pair(b)), source(L, b.get("ref"), b.get("refAr"), grade(L, b)))
        plain = j.get("plain")
        if plain:
            h += '<h3 class="tp-h3">%s</h3>%s' % (L(*WHAT_FOR_YOU), (paras(L.of(plain, "lead")) if plain.get("lead") else "") + "".join(
                '<ul class="bd-list">%s</ul>' % "".join("<li>%s</li>" % inline(L.pair(x)) for x in g["points"]) for g in plain.get("groups") or []))
        out.append('<div class="mp-block"><h2 class="tp-h"><span aria-hidden="true">%s</span> %s</h2>%s</div>' % (j.get("icon") or "", inline(L.of(j, "title")), h))
    return out + see_also(L, s["id"])


def grave_parts(L):
    out = []
    for g in GRAVE["groups"]:
        h = ""
        for x in g["items"]:
            h += '<h3 class="tp-h3">%s</h3>%s%s%s%s%s%s' % (
                inline(L.of(x, "title")), paras(L.of(x, "simple")), paras(L.of(x, "plain")),
                ('<p><b>%s</b></p>%s' % (L("For example", "مثال"), paras(L.of(x, "example")))) if x.get("example") else "",
                arabic_words(x["proofAr"]) if L.ar else "<p>“%s”</p>" % inline(x["proof"].strip("“”\"")), source(L, x["ref"], x.get("refAr"), grade(L, x)),
                paras(L.of(x, "note")) if x.get("note") else "")
        out.append('<div class="mp-block"><h2 class="tp-h"><span aria-hidden="true">%s</span> %s</h2>%s</div>' % (g["icon"], inline(L.of(g, "title")), h))
    return out


def see_also(L, i):
    return [people_box(L, L("Read next", "اقرأ بعدها"), "➡️", [BY_ID.get(("judgement", x)) for x in SEE_ALSO.get(i, [])]
                       + [BY_ID.get(("stories", x["id"])) for x in STORIES if i == "sg-dajjal" and x["section"] == "endtimes"])]


def sign_body(L, p):
    s = p.item
    pts = "".join("<li>%s%s</li>" % (inline(L.pair(x)), source(L, x.get("ref"), x.get("refAr"))) for x in s["points"])
    return [short_box(L, paras(L.of(s, "plain")), L("In plain words", "بكلامٍ بسيط")),
            box("📖", L("What the hadith say", "ماذا تقول الأحاديث"), '<ul class="tp-points">%s</ul>' % pts),     # its lead is the line under the title
            box("🚫", L("What is not proven", "ما لم يثبت"), paras(L.of(s, "notEstablished"))) if s.get("notEstablished") else "",
            people_box(L, L("The other great signs", "العلامات الكبرى الأخرى"), "🗺️", [BY_ID[("judgement", "ten")]] + [
                BY_ID[("judgement", x)] for x in MAJOR if x != s["id"]])] + see_also(L, s["id"])


def ten_body(L, p):
    h, k, t, o = SIGNS["hadith"], SIGNS["nobodyKnows"], SIGNS["theTen"], SIGNS["orderDetail"]
    rows = "".join('<li><a href="%s">%s</a></li>' % (BY_ID[("judgement", i)].rel, inline(re.sub(r"^[٠-٩]+ · ", "", L.pair(x)))) for i, x in zip(SIGN_IDS, t["items"]))
    out = [short_box(L, paras(L.of(t, "lead")) + '<ol class="mis-ol">%s</ol>' % rows, L("The ten signs", "العلامات العشر")),
           box("📜", L("The hadith they come from", "الحديث الذي ذُكرت فيه"), arabic_words(h["ar"]) + ("" if L.ar else paras(h["en"])) + source(L, h["ref"], h.get("refAr")) + paras(L.of(h, "plain"))),
           box("⏳", inline(L.of(k, "title")), paras(L.pair(k)) + verses_shown(L, k["verses"])),
           box("🔢", inline(L.of(o, "title")), paras(L.of(o, "lead")) + paras(L.of(o, "plain")))]
    for b in o["blocks"]:
        if "from 1 to 8" in b["h"]:
            continue        # it explains the numbers on judgement.html's own cards
        out.append('<div class="mp-block"><h2 class="tp-h">%s</h2>%s%s%s</div>' % (inline(L.of(b, "h")), paras(L.pair(b)),
                                                                              arabic_words(b["quote"]) if b.get("quote") and L.ar else "", source(L, b["ref"], b.get("refAr"), grade(L, b))))
    out.append(box("🚫", L("What is not proven", "ما لم يثبت"), paras(L.of(o, "notEstablished"))))
    return out + see_also(L, "ten")


STATUS = {"happened": ("it has happened", "حدثت"), "mixed": ("part of it has happened, and part is still to come", "حدث بعضها، وبقي بعضها"),
          "disputed": ("scholars differ: has it happened or not?", "اختلف العلماء: هل حدثت أم لا؟"), "notyet": ("it has not happened yet", "لم تحدث بعد")}


def minor_body(L, p):
    out = [short_box(L, paras(L.of(MINOR, "lead")) + '<ul class="bd-list">%s</ul>' % "".join(
        "<li>%s: <b>%s</b></li>" % (inline(L.of(x, "h")), L(*STATUS[x["status"]])) for x in MINOR["items"]), L("In short", "باختصار"))]
    for x in MINOR["items"]:
        out.append('<div class="mp-block"><h2 class="tp-h">%s</h2>%s%s%s</div>' % (
            inline(L.of(x, "h")), paras(L.pair(x)), ('<h3 class="tp-h3">%s</h3>%s' % (L("When?", "متى؟"), paras(L.of(x, "when")))) if x.get("when") else "",
            source(L, x["ref"], x.get("refAr"), grade(L, x))))
    out.append(box("🚫", L("What is not proven", "ما لم يثبت"), paras(L.of(MINOR, "notEstablished"))))
    return out + see_also(L, "minor")


def meet_body(L, p):
    out = [short_box(L, paras(L.of(MEET, "lead")), L("In short", "باختصار"))]
    for x in MEET["sections"]:
        out.append('<div class="mp-block"><h2 class="tp-h">%s</h2>%s%s</div>' % (inline(L.of(x, "h")), paras(L.pair(x)), source(L, x["ref"], x.get("refAr"), grade(L, x))))
    return out + see_also(L, "meet")


def end_body(L, p):
    out = [short_box(L, paras(L.of(END, "lead")) + '<ol class="mis-ol">%s</ol>' % "".join("<li>%s</li>" % inline(L.of(x, "h")) for x in END["stages"]), L("In short", "باختصار"))]
    for x in END["stages"]:
        out.append('<div class="mp-block"><h2 class="tp-h">%s</h2>%s%s%s%s</div>' % (
            inline(L.of(x, "h")), paras(L.pair(x)), verses_shown(L, x.get("verses") or [x["verse"]]), paras(L.of(x, "plain")), not_proven(L, x)))
        # a hadith given only in English words still names its book in Arabic
        v = x.get("verse")
        if L.ar and v and not v.get("ar"):
            out[-1] = out[-1].replace("</div>", source(L, v["ref"], v.get("refAr")) + "</div>", 1) if out[-1].count("</div>") == 1 else out[-1]
    return out + see_also(L, "end")


def detail_body(L, p):
    s = p.item
    refs = "".join("<li>%s</li>" % inline(x) for x in (s["refsAr"] if L.ar else s["refs"]))
    return [box("📖", L("The answer", "الجواب"), paras(L.pair(s)) + '<div class="tp-src"><b>%s</b><ul class="tp-refs">%s</ul></div>' % (L("Sources:", "المصادر:"), refs)),
            box("💬", L(*WHAT_FOR_YOU), paras(L.of(s, "plain")))] + see_also(L, s["id"])


def judgement():
    for i, (slug, h1, life) in W.JUDGEMENT.items():
        title = (h1[0], unmark(h1[1]))
        if i in STAGES or i in MAJOR:
            s = STAGES.get(i) or MAJOR[i]
            yield i, Page("judgement", slug, h1, title, (s["plain"], s["plainAr"]), stage_body if i in STAGES else sign_body, life=life, item=s,
                          refs=[x.get("ref") for x in s["points"]] + [b.get("ref") for j in STAGE_MORE.get(i, []) for b in JOURNEY[j]["body"]],
                          sub=(s.get("sum"), s.get("sumAr")) if s.get("sum") else (s["lead"], s["leadAr"]) if i in MAJOR else None, group="day" if i in STAGES else "signs")
        elif i in DETAIL:
            s = DETAIL[i]
            yield i, Page("judgement", slug, h1, title, (s["en"], s["ar"]), detail_body, life=life, item=s, refs=s["refs"], group="ask")
        else:
            s, body, desc, refs, group = {
                "ten": (SIGNS, ten_body, (SIGNS["theTen"]["lead"] + " " + ", ".join(x["en"] for x in SIGNS["theTen"]["items"][:6]) + "…",
                                          SIGNS["theTen"]["leadAr"] + " " + "، ".join(re.sub(r"^[٠-٩]+ · ", "", x["ar"]) for x in SIGNS["theTen"]["items"][:6]) + "…"),
                        [b["ref"] for b in SIGNS["orderDetail"]["blocks"]] + [v["ref"] for v in SIGNS["nobodyKnows"]["verses"]], "signs"),
                "minor": (MINOR, minor_body, (MINOR["lead"] + " " + "; ".join(x["h"] for x in MINOR["items"][:4]) + "…",
                                              MINOR["leadAr"] + " " + "؛ ".join(x["hAr"] for x in MINOR["items"][:4]) + "…"), [x["ref"] for x in MINOR["items"]], "signs"),
                "meet": (MEET, meet_body, (MEET["sections"][0]["en"], MEET["sections"][0]["ar"]), [x["ref"] for x in MEET["sections"]], "ask"),
                "end": (END, end_body, (END["stages"][0]["en"], END["stages"][0]["ar"]), [v["ref"] for x in END["stages"] for v in (x.get("verses") or [x["verse"]])], "signs"),
            }[i]
            yield i, Page("judgement", slug, h1, title, desc, body, life=life, item=s, refs=refs, sub=None, group=group)
    for i in list(STAGES) + list(MAJOR) + list(DETAIL):
        if i not in W.JUDGEMENT:
            problems.append("%s has no page: add it to JUDGEMENT in tools/topics/words.py" % i)


def angel_part(L, a, alone):
    pts = "".join("<li>%s%s</li>" % (inline(L.pair(x)), source(L, x.get("ref"), x.get("refAr"))) for x in a.get("points") or [])
    return [arabic_words(a.get("arabic")) + paras(L.of(a, "detail")) + ('<ul class="tp-points">%s</ul>' % pts if pts else "") + source(L, a["ref"], a.get("refAr"), grade(L, a)),
            paras(L.of(a, "plain"))]


def angel_body(L, p):
    what, me = angel_part(L, p.item, True)
    return [box("🕊️", L("What the Quran and the hadith say", "ماذا يقول القرآن والحديث"), what), box("💬", L(*WHAT_FOR_YOU), me),
            people_box(L, L("More about the angels", "المزيد عن الملائكة"), "📚", [BY_ID[("angels", x)] for x in ANGEL_ORDER if BY_ID[("angels", x)] is not p])]


def angel_group_body(L, p):
    out = [short_box(L, '<ul class="bd-list">%s</ul>' % "".join("<li>%s</li>" % inline(L.of(a, "name")) for a in p.item), L("On this page", "في هذه الصفحة"))]
    for a in p.item:
        what, me = angel_part(L, a, False)
        out.append('<div class="mp-block"><h2 class="tp-h">%s</h2><p class="tp-note">%s</p>%s%s</div>' % (inline(L.of(a, "name")), inline(L.of(a, "role")), what, me))
    out.append(people_box(L, L("More about the angels", "المزيد عن الملائكة"), "📚", [BY_ID[("angels", x)] for x in ANGEL_ORDER if BY_ID[("angels", x)] is not p]))
    return out


ANGEL_ORDER = [a[0] for a in W.ANGELS] + list(W.ANGEL_GROUPS)


def angels():
    by = {a["id"]: a for a in ANGELS}
    own = {a[0] for a in W.ANGELS}
    for i, slug, h1 in W.ANGELS:
        a = by[i]
        yield i, Page("angels", slug, h1, (h1[0], unmark(h1[1])), (a["detail"], a["detailAr"]), angel_body, sub=(a["role"], a["roleAr"]), item=a,
                      refs=[a["ref"]] + [x.get("ref") for x in a.get("points") or []], keys=a.get("keys") or [], group="one", life=["hereafter"] if i in ("ang-malik-full", "ang-death-full", "ang-israfil") else [])
    for g in {a["group"] for a in ANGELS} - set(W.ANGEL_GROUPS) - {"named"}:
        problems.append("the angels' group %s has no page in tools/topics/words.py" % g)
    for g, (slug, h1) in W.ANGEL_GROUPS.items():
        mine = [a for a in ANGELS if a["group"] == g and a["id"] not in own]
        yield g, Page("angels", slug, h1, (h1[0], unmark(h1[1])),
                      ("; ".join(a["name"] for a in mine), "؛ ".join(a["nameAr"] for a in mine)), angel_group_body, item=mine, refs=[a["ref"] for a in mine],
                      keys=[k for a in mine for k in a.get("keys") or []], group="many")
    for a in ANGELS:
        if a["group"] == "named" and a["id"] not in own:
            problems.append("the angel %s has no page in tools/topics/words.py" % a["id"])


# ---------------------------------------------------------------- 5. the Sunnah and the adhkar
SUNNAH = load("sunnah.js", "SUNNAH")
SUNNAH_PARTS = load("sunnah.js", "SUNNAH_CATEGORIES")
DHIKR = load("adhkar.js", "ADHKAR")


def things(n, ar=False):
    if not ar:
        return str(n)
    return "%s سنن" % D(n) if 3 <= n <= 10 else "%s سنّةً" % D(n)


def sunnah_body(L, p):
    out = [short_box(L, paras(L.of(p.item, "lead")) if p.item.get("lead") else paras(p.item["leadAr" if L.ar else "leadEn"]), L("In short", "باختصار"))]
    out.append('<div class="mp-block"><ol class="tp-sunnah">%s</ol></div>' % "".join(
        "<li id=\"s-%d\"><h2 class=\"tp-h\">%s</h2>%s%s%s</li>" % (
            n, inline(L.of(s, "title")), paras(L.of(s, "detail")), arabic_words(s.get("arabic")), source(L, s["ref"], s.get("refAr"), grade(L, s)))
        for n, s in enumerate(SUNNAH) if s["cat"] == p.item["id"]))
    return out


def sunnah():
    for c in SUNNAH_PARTS:
        if c["id"] not in W.SUNNAH:
            problems.append("the Sunnah part %s has no page in tools/topics/words.py" % c["id"])
            continue
        mine = [s for s in SUNNAH if s["cat"] == c["id"]]
        en, ar, life = W.SUNNAH[c["id"]]
        h1 = (en % len(mine), ar % things(len(mine), True))
        yield c["id"], Page("sunnah", c["id"], h1, (h1[0], unmark(h1[1])),
                            ("; ".join(s["title"].rstrip(".") for s in mine[:5]) + "…", "؛ ".join(s["titleAr"].rstrip(".") for s in mine[:5]) + "…"), sunnah_body, life=life, item=c,
                            refs=[s["ref"] for s in mine], group="all")


def adhkar_body(L, p):
    out = []
    for d in p.item:
        out.append('<div class="mp-block" id="d-%s"><h2 class="tp-h">%s</h2>%s%s<p class="tp-by"><b>%s</b> %s</p>%s%s</div>' % (
            d["id"], inline(L.of(d, "title")), arabic_words(d["arabic"]), "" if L.ar else '<p class="tp-says">“%s”</p>' % inline(d["en"]), L("How many times:", "كم مرّة:"),
            inline(L.of({"c": d.get("countEn") or str(d["count"]), "cAr": d.get("countAr") or D(d["count"])}, "c")),
            paras(L.of(d, "virtue")) if d.get("virtue") else "", source(L, d["ref"], d.get("refAr"), grade(L, d))))
    out.append(people_box(L, L("More adhkar", "أذكارٌ أخرى"), "🤲", [BY_ID[("adhkar", x)] for x in W.ADHKAR if BY_ID[("adhkar", x)] is not p]))
    return out


def adhkar():
    for c in {d["cat"] for d in DHIKR} - set(W.ADHKAR):
        problems.append("the adhkar %s have no page in tools/topics/words.py" % c)
    for c, (slug, h1, life) in W.ADHKAR.items():
        mine = [d for d in DHIKR if d["cat"] == c]
        yield c, Page("adhkar", slug, h1, (h1[0], unmark(h1[1])), (". ".join(d["title"].rstrip(".") for d in mine) + ". " + (mine[0].get("virtue") or ""),
                                                         "؛ ".join(d["titleAr"] for d in mine) + ". " + (mine[0].get("virtueAr") or "")), adhkar_body, life=life, item=mine,
                      refs=[d["ref"] for d in mine], keys=[k for d in mine for k in d.get("keys") or []], group="all")


# ---------------------------------------------------------------- 6. the Golden Age
FIGURES = load("golden.js", "GOLDEN_FIGURES")
GLIVES = load("golden-lives.js", "GOLDEN_LIVES")
LIFE_OF = {"g-khwarizmi": "al-khwarizmi", "g-ibn-al-haytham": "ibn-al-haytham", "g-zahrawi": "al-zahrawi", "g-ibn-an-nafis": "ibn-al-nafis", "g-biruni": "al-biruni",
           "g-qarawiyyin": "fatima-al-fihri", "g-ibn-khaldun": "ibn-khaldun"}
SCIENCES = [("math", "Mathematics", "الرياضيات"), ("astronomy", "Astronomy", "الفلك"), ("medicine", "Medicine", "الطبّ"), ("optics", "Light and weight", "الضوء والأوزان"),
            ("chemistry", "Chemistry", "الكيمياء"), ("engineering", "Engineering", "الهندسة والآلات"), ("earth", "The map of the world", "الجغرافيا والرحلات"),
            ("society", "Society and thought", "المجتمع والفكر"), ("institutions", "Schools, hospitals and paper", "المدارس والمستشفيات والورق")]


def golden_body(L, p):
    f = p.item
    life = GLIVES.get(LIFE_OF.get(f["id"]))
    facts = [(L("Name in old European books", "اسمه في كتب أوروبا القديمة"), f.get("latin")) if f.get("latin") and not L.ar else None,
             (L("When", "متى"), L.of(f, "years")), (L("Where", "أين"), L.of(f, "place"))]
    out = [short_box(L, paras(L.of(f, "plain")), L("In short", "باختصار")),
           '<ul class="tp-facts">%s</ul>' % "".join("<li><b>%s:</b> %s</li>" % (a, inline(b)) for a, b in filter(None, facts) if b)]
    out.append(box("🔭", L("What was done", "ماذا أنجز"), paras(L.of(f, "detail"))))
    if life:
        out.append(box("🕰️", L("The life", "حياته" if f["id"] != "g-qarawiyyin" else "حياتها"), '<ul class="bd-list"><li><b>%s</b> %s</li><li><b>%s</b> %s</li></ul>' % (
            L("Born:", "الميلاد:"), inline(L.of(life, "born")), L("Died:", "الوفاة:"), inline(L.of(life, "died"))) + paras(L.of(life, "life"))))
        out.append(box("💡", L("The discovery", "الاكتشاف" if f["id"] != "g-qarawiyyin" else "ما أسّسته"), paras(L.of(life, "discovery"))))
    if f.get("works"):
        out.append(box("📚", L("Books and works", "الكتب والأعمال"), '<ul class="bd-list">%s</ul>' % "".join("<li><b>%s</b>: %s</li>" % (inline(L.of(w, "t")), inline(L.of(w, "d"))) for w in f["works"])))
    after = paras(L.of(f, "after")) + (paras(L.of(life, "after")) if life and life.get("after") else "")
    out.append(box("🌍", L("What happened next", "وماذا حدث بعد ذلك"), after))
    today = f.get("todayAr" if L.ar else "today") or []
    out.append(box("📱", L("What you use of it today", "ماذا تستعمل منه اليوم"), '<ul class="bd-list">%s</ul>' % "".join("<li>%s</li>" % inline(x) for x in today)) if today else "")
    src = (life or {}).get("sourcesAr" if L.ar else "sources") or []
    out.append(box("🔎", L("How we know it", "كيف نعرف ذلك"), paras(L.of(f, "strength")) + ('<ul class="tp-refs">%s</ul>' % "".join("<li>%s</li>" % inline(x) for x in src) if src else "")))
    out.append(people_box(L, L("Others in the same field", "آخرون في العلم نفسه"), "🤝", [BY_ID[("golden", x["id"])] for x in FIGURES if x["cat"] == f["cat"] and x is not f]))
    return out


def golden():
    for f in FIGURES:
        if f["id"] not in W.GOLDEN:
            problems.append("%s has no name in tools/topics/words.py" % f["id"])
            continue
        a, b, en, ar = W.GOLDEN[f["id"]]
        whole = isinstance(a, tuple)
        h1 = a if whole else ("Who was %s?" % a, "من %s %s؟" % ("هي" if f["id"] == "g-qarawiyyin" else "هو", b))
        title = ("%s %s" % (h1[0], en) if en else h1[0], unmark("%s %s" % (h1[1], ar) if ar else h1[1]))
        yield f["id"], Page("golden", f["id"][2:], h1, title, (f["plain"] + " " + f["detail"], f["plainAr"] + " " + f["detailAr"]), golden_body, item=f, keys=f.get("keys") or [],
                            sub=(f["headline"], f["headlineAr"]), group=f["cat"], life=["mind", "work"])


# ---------------------------------------------------------------- putting a page together
def share_box(L, p):
    url = SITE + ("ar/" if L.ar else "") + p.rel
    text = quote("%s\n%s" % (bare(L(*p.h1)), url), safe="")
    return ('<p class="tp-share"><a class="tp-wa" href="https://wa.me/?text=%s" target="_blank" rel="noopener">%s</a> '
            '<a class="tp-fb" href="https://www.facebook.com/sharer/sharer.php?u=%s" target="_blank" rel="noopener">%s</a></p>'
            % (text, L("Send it on WhatsApp", "أرسلها على واتساب"), quote(url, safe=""), L("Share it on Facebook", "شاركها على فيسبوك")))


ON_MAIN = {"answers": ("This question on the Guidance page, with all the others", "هذا السؤال في صفحة التوجيه، ومعه بقيّة الأسئلة"), "prophets": ("All the prophets on one page", "كلّ الأنبياء في صفحةٍ واحدة"),
           "companions": ("All the Companions on one page", "كلّ الصحابة في صفحةٍ واحدة"), "stories": ("All the stories on one page", "كلّ القصص في صفحةٍ واحدة"),
           "hadith": ("Read Sahih al-Bukhari and Sahih Muslim", "اقرأ صحيح البخاري وصحيح مسلم"), "golden": ("The Golden Age of Islam, from the beginning", "العصر الذهبيّ للإسلام من أوّله"),
           "judgement": ("The whole Day of Judgement, stage by stage", "يوم القيامة كاملًا، مرحلةً مرحلة"), "angels": ("The angels on the Day of Judgement page", "الملائكة في صفحة يوم القيامة"),
           "sunnah": ("All the sunnahs on one page", "كلّ السنن في صفحةٍ واحدة"), "adhkar": ("All the adhkar, with a counter", "كلّ الأذكار مع العدّاد")}
# where the same thing stands on its main page
AT = {"answers": {"rulings": "#ruling-%s", "claims": "#%s"}, "angels": "#angels", "adhkar": "#adhkar", "stories": "#%s", "golden": "#%s"}


def on_main(p):
    page = next(f[1] for f in W.FAMILIES if f[0] == p.fam)
    at = AT.get(p.fam, "")
    if isinstance(at, dict):
        at = at[p.group]
    return page + (at % p.item["id"] if "%s" in at else at)


def section(L, p, prev, nxt):
    fam = next(f for f in W.FAMILIES if f[0] == p.fam)
    arrow = L((" →", "← "), (" ←", "→ "))
    h = ['<section class="lq-page mp-page tp-page"><div class="container">']
    h.append('<nav class="vp-crumbs"><a href="topics.html">%s</a> › <a href="topics.html#t-%s">%s</a></nav>' % (L("All topics", "كلّ المواضيع"), p.fam, L(*fam[2])))
    h.append('<h1 class="lq-title mp-title">%s</h1>' % html.escape(L(*p.h1), quote=False))
    if p.sub and L(*p.sub) and bare(L(*p.sub)).strip("؟?") != bare(L(*p.h1)).strip("؟?"):
        h.append('<p class="mp-sub">%s</p>' % inline(L(*p.sub)))
    h += [x for x in p.body(L, p) if x]
    h.append(verses_box(L, p))
    h.append(life_box(L, p))
    h.append('<p class="lq-links"><a href="%s">%s%s</a></p>' % (on_main(p), L(*ON_MAIN[p.fam]), arrow[0]))
    h.append(share_box(L, p))
    nav = ['<nav class="vp-pager lq-pager">']
    if prev:
        nav.append('<a href="%s">%s%s</a>' % (prev.rel, arrow[1], html.escape(L(*prev.h1), quote=False)))
    nav.append('<a href="topics.html#t-%s" class="vp-reader">%s</a>' % (p.fam, L(*fam[2])))
    if nxt:
        nav.append('<a href="%s">%s%s</a>' % (nxt.rel, html.escape(L(*nxt.h1), quote=False), arrow[0]))
    h.append("".join(nav) + "</nav>")
    h.append("</div></section>")
    return NL.join(x for x in h if x)


def described(t, n=155):
    """whole sentences where they fit, else cut at a word"""
    t = bare(t)
    if len(t) <= n:
        return t
    end = max(t.rfind(x, 0, n) for x in (". ", "؟ ", "? ", "! "))
    return t[: end + 1] if end > 70 else bvp.plain_text(t, n)


# ---------------------------------------------------------------- topics.html
GROUPS = {
    "answers": [("rulings", "Is it allowed? What do I do?", "هل يجوز؟ وماذا أفعل؟"), ("claims", "What people say about Islam", "ما يُقال عن الإسلام")],
    "prophets": [("named", "", ""), ("others", "Not named in the Quran", "لم تُذكر أسماؤهم في القرآن")],
    "companions": [("men", "Men", "الرجال"), ("women", "Women", "النساء")],
    "stories": [(s["id"], s["en"], s["ar"]) for s in sorted(STORY_PARTS.values(), key=lambda x: x["order"])],
    "hadith": [(c["id"], c["en"], c["ar"]) for c in CHAPTERS],
    "judgement": [("day", "From death to Paradise", "من الموت إلى الجنّة"), ("signs", "The signs of the Hour, and the end", "علامات الساعة والنهاية"), ("ask", "Questions about that Day", "أسئلةٌ عن ذلك اليوم")],
    "angels": [("one", "", ""), ("many", "", "")],
    "golden": SCIENCES}


def links(L, pages):
    return '<ul class="tp-list">%s</ul>' % "".join('<li><a href="%s">%s</a></li>' % (p.rel, html.escape(L(*p.h1), quote=False)) for p in pages)


def hub_section(L, pages):
    h = ['<section class="lq-page lq-hub mp-hub tp-page tp-hub"><div class="container">', '<h1 class="lq-title">%s</h1>' % L(*W.HUB["h1"]),
         '<div class="lq-lead"><p>%s</p></div>' % L(*W.HUB["lead"]),
         '<nav class="lq-chips mp-jump">%s</nav>' % "".join('<a href="topics.html#t-%s"><span aria-hidden="true">%s</span>&nbsp;%s</a>' % (f[0], f[4], L(*f[2])) for f in W.FAMILIES),
         '<p class="tp-note">%s <a href="life.html">%s</a> · <a href="verse/index.html">%s</a> · <a href="miracles.html">%s</a></p>' % (
             L("Also, each with its own pages:", "وأيضًا، ولكلٍّ منها صفحاته:"), L("The Quran in your life", "القرآن في حياتك"), L("Every verse of the Quran", "كلّ آيات القرآن"),
             L("Scientific miracles in the Quran", "الإعجاز العلمي في القرآن"))]
    for fam, main, name, lead, icon in W.FAMILIES:
        mine = [p for p in pages if p.fam == fam]
        h.append('<div class="lq-part" id="t-%s"><h2><span aria-hidden="true">%s</span> %s</h2><p class="tp-note">%s</p>' % (fam, icon, L(*name), L(*lead)))
        for g, en, ar in GROUPS.get(fam) or [(None, "", "")]:
            some = [p for p in mine if g is None or p.group == g]
            if some:
                h.append(('<h3 class="tp-h3">%s</h3>' % L(en, ar) if en else "") + links(L, some))
        if GROUPS.get(fam) and {p.group for p in mine} - {g[0] for g in GROUPS[fam]}:
            problems.append("%s: no heading on topics.html for the group %s" % (fam, {p.group for p in mine} - {g[0] for g in GROUPS[fam]}))
        h.append("</div>")
    h.append("</div></section>")
    return NL.join(h)


# ---------------------------------------------------------------- everything
def collect():
    pages = []

    def add(fam, i, p):
        BY_ID[(fam, i)] = p
        pages.append(p)
    for i, p in answers():
        add("answers", i, p)
    for fam, i, p in people():
        add(fam, i, p)
    for fam, make in (("stories", stories), ("hadith", hadith), ("judgement", judgement), ("angels", angels), ("sunnah", sunnah), ("adhkar", adhkar), ("golden", golden)):
        for i, p in make():
            add(fam, i, p)
    order = {f: n for n, f in enumerate(FOLDERS)}
    # inside a family, the order of topics.html
    at = {(fam, g[0]): n for fam, gs in GROUPS.items() for n, g in enumerate(gs)}
    pages.sort(key=lambda p: (order[p.fam], at.get((p.fam, p.group), 0)))
    return pages


LEFT = re.compile(r"\b(?:this|the|these|every|next) cards?\b|\bthis section\b|\bcards? (?:above|below)\b|section above|stage above|lower on this page|on this page, under|"
                  r"البطاق|بطاقة صفته|القسم المتقدّم|أسفل هذه الصفحة|هذا القسم|(?<![ء-ي])أدناه(?![ء-ي])", re.I)


def check_text(L, p, body):
    """nothing half-translated, nothing that speaks of a card that is not here"""
    where = ("ar/" if L.ar else "") + p.rel
    text = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", re.sub(r'<span class="q-hafs">.*?</span>', " ", body)))
    text = html.unescape(text)
    for m in LEFT.finditer(text):
        near = text[max(0, m.start() - 70): m.end() + 70]
        if not any(x in near for x in W.CARDS_THAT_ARE_MEANT):
            problems.append("%s: “…%s…”: write it for a page of its own in SAY (tools/topics/words.py)" % (where, near))
    if L.ar:
        text = re.sub(r"[\w.-]+\.(?:org|net|com|sa|eg|html)\b[\w./-]*", " ", text)
        latin = [w for w in re.findall(r"[A-Za-z]{3,}", text) if w not in W.LATIN_THAT_IS_MEANT]
        if latin:
            problems.append("%s: English inside the Arabic: %s: …%s…" % (where, " ".join(latin), text[max(0, text.find(latin[0]) - 40): text.find(latin[0]) + 40]))
        m = re.search(r"[0-9]", text)
        if m:
            problems.append("%s: Western digits inside the Arabic: …%s…" % (where, text[max(0, m.start() - 40): m.end() + 30]))
    elif re.search(r"[٠-٩]", re.sub(r'<(div|span)[^>]*dir="rtl".*?</\1>', " ", body)):
        problems.append("%s: Arabic digits inside the English" % where)


def build():
    pages = collect()
    seen = {}
    for p in pages:
        if p.rel in seen or not re.fullmatch(r"[a-z0-9-]+", p.slug):
            problems.append("%s is there twice, or is not a file name" % p.rel)
        seen[p.rel] = p
    todo = {}       # path -> (page, English section, Arabic section)
    for fam in FOLDERS:
        mine = [p for p in pages if p.fam == fam]
        for n, p in enumerate(mine):
            some = [section(L, p, mine[n - 1] if n else None, mine[n + 1] if n + 1 < len(mine) else None) for L in (EN, AR)]
            for L, b in zip((EN, AR), some):
                check_text(L, p, b)
            todo[p.rel] = (p, some)
    hub = Page("topics", "topics", W.HUB["h1"], W.HUB["title"], (W.HUB["desc"][0] % len(pages), W.HUB["desc"][1] % D(len(pages))))
    hub.rel = HUB
    todo[HUB] = (hub, [hub_section(EN, pages), hub_section(AR, pages)])

    for old, _ in W.SAY:
        if old not in SAID:
            problems.append("SAY in tools/topics/words.py: nobody says this any more: %s" % old[:90])
    for t in words_ar():
        problems.extend(blp.qmark_problems(t, "tools/topics/words.py"))
    # a link inside the site must lead somewhere
    have = set(todo) | set(arpages.TOP) | {"index.html"}
    for rel, (p, some) in todo.items():
        for path in set(re.findall(r'<a\b[^<>]*?\shref="([^"#?:]+)', "".join(some))):
            if path not in ("https", "http", "mailto") and path not in have and not os.path.exists(os.path.join(REPO, path)):
                problems.append("%s links to %s, which does not exist" % (rel, path))
    if problems:
        raise SystemExit("the topic pages are not ready (%d):\n  %s" % (len(set(problems)), "\n  ".join(sorted(set(problems))[:60])))

    marks, days = bvp.site_days({rel: some[0] + some[1] for rel, (p, some) in todo.items()}, is_ours)
    return write_out(todo, days), marks, days, pages


def words_ar():
    """every Arabic sentence that tools/topics/words.py holds"""
    def walk(x):
        if isinstance(x, str):
            if arpages.ARABIC.search(x):
                yield CUT.sub(" ", x)
        elif isinstance(x, dict):
            for v in x.values():
                yield from walk(v)
        elif isinstance(x, (list, tuple)):
            for v in x:
                yield from walk(v)
    # not SAY (its words are quoted from js/) and not the hadith's own openings
    for name in ("ANSWERS", "PROPHETS", "STORIES", "GOLDEN", "JUDGEMENT", "ANGELS", "ANGEL_GROUPS", "SUNNAH", "ADHKAR", "FAMILIES", "HUB"):
        yield from walk(getattr(W, name))


def write_out(todo, days):
    head, header, footer, stamp = bvp.shell()
    twins = set(arpages.twins()) | set(todo) | {bvp.MOULD["rel"], bvp.ROOT_REL}
    ctx = {"pages": twins, "AR": bvp.load_const(os.path.join(REPO, "js", "i18n.js"), "AR"), "SURAH_AR": {}}
    inner = bvp.mould(head, header, footer, stamp, SCRIPTS, ctx)
    root = bvp.mould(head.replace('\n  <base href="../" />', "", 1), header, footer, stamp, SCRIPTS, ctx, bvp.ROOT_REL)
    href = re.compile(r'(<a\b[^<>]*?\shref=")([^"#?:]+)(?=["#?])')
    twin = lambda m: m.group(1) + ("ar/" + m.group(2) if m.group(2) in twins else m.group(2))
    files = {}
    for rel, (p, some) in todo.items():
        fam = next((f for f in W.FAMILIES if f[0] == p.fam), None)
        for L, form, text in zip((EN, AR), root if rel == HUB else inner, some):
            title, desc = unmark(L(*p.title)) if L.ar else L(*p.title), described(L(*p.desc))
            if L.ar and (not arpages.ARABIC.search(title) or arpages.LATIN_WORD.search(title + desc)):
                raise SystemExit("ar/%s: this title or description is not Arabic: %s | %s" % (rel, title, desc))
            url = (arpages.ar_url if L.ar else arpages.en_url)
            trail = [(L("All topics", "كلّ المواضيع"), None if rel == HUB else url(HUB))]
            if rel != HUB:
                trail += [(L(*fam[2]), url(HUB) + "#t-" + p.fam), (bare(L(*p.h1)), None)]
            ld = "[%s,%s]" % (bvp.crumbs_json(trail), article(L, rel, title, desc, days[rel], url(rel))) if rel != HUB else bvp.crumbs_json(trail)
            files[("ar/" if L.ar else "") + rel] = bvp.fill(form, rel, title, desc, ld, href.sub(twin, text) if L.ar else text, L.ar, root=rel == HUB)
    return files


def article(L, rel, title, desc, day, url):
    org = {"@type": "Organization", "name": L("Live by the Quran", arpages.SITE_AR), "url": SITE}
    return json.dumps({"@context": "https://schema.org", "@type": "Article", "headline": title[:110], "description": desc, "inLanguage": L("en", "ar"),
                       "mainEntityOfPage": url, "dateModified": day, "author": org, "publisher": org}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def is_ours(path):
    return path == HUB or path.split("/")[0] in FOLDERS and "/" in path


def sitemap_text(days):
    """after the hand-written rows, before miracles/, life/, verse/ and surah/,
    which their own builders keep in that order"""
    sm = io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read()
    path = lambda l: re.search(r"<loc>%s([^<]*)</loc>" % re.escape(SITE), l)
    of = lambda l: path(l).group(1) if path(l) else ""
    lines = [l for l in sm.split(NL) if l.strip() and "</urlset>" not in l and not is_ours(of(l))]
    later = lambda l: of(l) in ("life.html", "miracles.html") or of(l).split("/")[0] in ("life", "miracles", "verse", "surah") and "/" in of(l)
    rows = ["  <url><loc>%s%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>" % (SITE, r, days[r], "0.8" if r == HUB else "0.7")
            for r in sorted(days, key=lambda r: (r != HUB, FOLDERS.index(r.split("/")[0]) if "/" in r else -1, r))]
    return NL.join([l for l in lines if not later(l)] + rows + [l for l in lines if later(l)] + ["</urlset>"]) + NL


# the folders whose pages the site search finds by what is written here; it knows
# the others (stories, hadith, people…) from the data files it reads itself
SEARCHED = ("answers", "judgement", "angels", "golden")


def index_js(pages):
    """js/topics-index.js, for the site search (js/sitesearch.js, js/main.js):
    {folder: [[id of the record, file name, title, its Arabic, and for the
    folders of SEARCHED: one line, its Arabic, the phrases people type]…]}"""
    ids = {p.rel: i for (fam, i), p in BY_ID.items()}
    out = {}
    for p in pages:
        row = [ids[p.rel], p.slug, bare(p.h1[0]), bare(p.h1[1])]
        if p.fam in SEARCHED:
            # "=word" in js/scholars.js is a mark for the Guidance page's own matcher
            own = [k.lstrip("=").strip() for k in p.keys]
            alone = lambda k: k in W.NAMES_ALONE if p.fam == "angels" else k not in W.NOT_ALONE if p.fam == "golden" else True
            keys = [k for k in own if (" " in k or alone(k)) and k not in W.NOT_ANGELS] + list(W.KEYS.get(ids[p.rel], [])) + [bare(x) for x in list(p.h1) + list(p.title)]
            row += [described(p.desc[0]), described(p.desc[1]), list(dict.fromkeys(k.strip() for k in keys if k.strip()))]
        out.setdefault(p.fam, []).append(row)
    for fam in ("prophets", "companions", "stories"):       # js/main.js and js/sitesearch.js go by the record's own id
        for r in out[fam]:
            if r[0] != r[1]:
                problems.append("%s/%s.html is not named after its record, %s" % (fam, r[1], r[0]))
    if problems:
        raise SystemExit("js/topics-index.js:\n  " + "\n  ".join(problems))
    return ("/* GENERATED by tools/build-topic-pages.py - do not edit. The pages that hold one thing:\n"
            "   for each folder [id of the record, file name, title, Arabic title], and for some also a\n"
            "   line, its Arabic and the phrases people type. iitwTopic(folder, id) gives the address.\n"
            "   Read by the site search (js/sitesearch.js). */\n"
            "window.TOPICS_INDEX = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n"
            "window.iitwTopic = function (folder, id) {\n"
            "  var r = (window.TOPICS_INDEX[folder] || []).filter(function (x) { return x[0] === id; })[0];\n"
            "  return r ? folder + \"/\" + r[1] + \".html\" : \"\";\n"
            "};\n")


BLOCK = re.compile(r"[ \t]*<!-- topics: tools/build-topic-pages\.py -->.*?<!-- /topics -->\n?", re.S)
ON_PAGE = {"guidance.html": ["answers", "adhkar"], "prophets.html": ["prophets"], "companions.html": ["companions"], "stories.html": ["stories"], "hadith.html": ["hadith"],
           "golden.html": ["golden"], "judgement.html": ["judgement", "angels"], "sunnah.html": ["sunnah"]}


OWN_PAGE = ("Open it on a page of its own, easy to send", "افتحها في صفحةٍ وحدها، يسهل إرسالها")


def main_page(rel, pages):
    """the list of links at the end of a main page. The page itself is drawn
    by a script; these links are in its text from the first byte. Each link
    says which card it belongs to (data-for), and iitwOwnPage(folder, id)
    gives a card its own link out of this list."""
    s = io.open(os.path.join(REPO, rel), encoding="utf-8").read()
    ids = {p.rel: i for (fam, i), p in BY_ID.items()}
    h = ["  <!-- topics: tools/build-topic-pages.py -->", '  <section class="tp-end" id="topics"><div class="container">']
    for fam in ON_PAGE[rel]:
        f = next(x for x in W.FAMILIES if x[0] == fam)
        some = [p for p in pages if p.fam == fam]
        h.append('    <details class="tp-more"><summary><span aria-hidden="true">%s</span> %s</summary><ul class="tp-list">%s</ul></details>' % (
            f[4], blp.two("%s: each on a page of its own (%d)" % (f[2][0], len(some)), "%s: كلٌّ في صفحةٍ وحده (%s)" % (f[2][1], D(len(some)))),
            "".join('<li><a href="%s" data-for="%s:%s">%s</a></li>' % (p.rel, fam, ids[p.rel], blp.two(*[html.escape(x, quote=False) for x in p.h1])) for p in some)))
        for p in some:
            if not re.fullmatch(r"[a-z0-9-]+", str(ids[p.rel])):
                raise SystemExit("%s: the id %r cannot stand in data-for" % (p.rel, ids[p.rel]))
    h.append('    <p class="tp-note"><a href="topics.html">%s</a></p>' % blp.two("All topics of the site →", "كلّ مواضيع الموقع ←"))
    h.append("    <script>/* a card's link to its own page, out of the list above */window.iitwOwnPage=function(f,i){"
             "var a=document.querySelector('#topics [data-for=\"'+f+\":\"+i+'\"]');"
             "return a?'<p class=\"own-page\"><a href=\"'+a.getAttribute(\"href\")+'\">%s</a></p>':\"\"}</script>" % blp.two(*OWN_PAGE).replace("'", "\\'"))
    h += ["  </div></section>", "  <!-- /topics -->", ""]
    block = NL.join(h)
    if BLOCK.search(s):
        return BLOCK.sub(lambda m: block, s, 1)
    at = s.index("  <footer")
    return s[:at] + block + NL + s[at:]


def main():
    files, marks, days, pages = build()
    out = dict(files)
    out["tools/explain/site-lastmod.txt"] = marks
    out["sitemap.xml"] = sitemap_text(days)
    out[INDEX] = index_js(pages)
    if "--no-main" not in sys.argv:
        for rel in ON_PAGE:
            out[rel] = main_page(rel, pages)
    disk = lambda rel: io.open(os.path.join(REPO, rel), encoding="utf-8").read() if os.path.exists(os.path.join(REPO, rel)) else None
    stale = [r for r, t in out.items() if disk(r) != t]
    extra = bvp.stale_files(files, FOLDERS)
    if "--check" in sys.argv:
        if stale or extra:
            print("topic pages out of date (%d, e.g. %s): run python tools/build-topic-pages.py" % (len(stale) + len(extra), ", ".join((stale + extra)[:3])))
            return 1
        print("topic pages: up to date (%d in both languages)" % len(files))
        return 0
    for rel in extra:
        os.remove(os.path.join(REPO, rel))
    for rel in stale:
        q = os.path.join(REPO, rel)
        os.makedirs(os.path.dirname(q), exist_ok=True)
        io.open(q, "w", encoding="utf-8", newline="").write(out[rel])
    by = {f: sum(1 for p in pages if p.fam == f) for f in FOLDERS}
    print("topic pages: %d in each language (%s), %d files written, %d removed" % (len(pages), ", ".join("%s %d" % x for x in by.items()), len(stale), len(extra)))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
