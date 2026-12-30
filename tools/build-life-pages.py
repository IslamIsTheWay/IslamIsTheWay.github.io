# -*- coding: utf-8 -*-
"""The Quran in Your Life — القرآن في حياتك.

The owner asked (26 November 2026) for a page that teaches how to LIVE by the
Quran: "Muslims nowadays are treating the Quran like a holy thing, not as a
holy thing that we need to understand and learn and think about to actually
implement it in our lives." Every verse here is laid out the way he asked:
the verse, what it says, how to live it, and simple everyday examples.

    js/life/_index.js     the hub's introduction, and the order of the parts
                          and sections
    js/life/<id>.js       one area of life each — its verses and their notes

From those this writes:

    life.html             the hub: why live by the Quran, and every section
    life/<id>.html        one page per area of life
    js/life-index.js      every verse in the guide, with its "Live it" note: the
                          Quran reader's 🌱 button and the staff panel read it

THE VERSES ARE NEVER TYPED. Each card cuts its verse from js/quran-text (the
Madinah Mushaf's own text, KFGQPC Hafs, and its English) by surah and verse
number, exactly as the verse pages do — consecutive verses joined with " ۝ ".
A source file carries only the reference ("31:13", "2:262-264").

Where a verse has its own explanation page (verse/<s>-<a>.html, from
js/tadabbur.js), the card links to it instead of repeating it.

    python tools/build-life-pages.py            write the pages
    python tools/build-life-pages.py --check    exit 1 if a page is out of date
                                                or a source entry is broken
    python tools/build-life-pages.py --counts   exit 1 if the home card, the
                                                Recently Added blurb or their
                                                Arabic state the wrong number
                                                of verses or areas (run by
                                                check-counts.sh)
    python tools/build-life-pages.py --set-counts  write the real numbers into
                                                those six places (after adding
                                                verses or a section)

Run by bump-version.sh after build-verse-pages.py (it borrows that file's
shell, so a new nav link reaches these pages the same way).
"""
import html, importlib.util, io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("bvp", os.path.join(HERE, "build-verse-pages.py"))
bvp = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(bvp)

REPO = bvp.REPO
SITE = bvp.SITE
# A companion's words (Ibn Mas'ud explaining a verse) are not a hadith of the
# Prophet ﷺ, and the badge must not say they are.
bvp.TAD_STRENGTH.setdefault("athar", ("A companion's words — see reference",
                                      "قولُ صحابيّ — انظر المرجع", "t-tafsir"))
DATA = os.path.join(REPO, "js", "life")
OUT = os.path.join(REPO, "life")
NL = "\n"

AR_DIGITS = bvp.ar_digits


# ---------------------------------------------------------------- loading
def load_entry(path, key):
    """The object assigned in  (window.LIFE = window.LIFE || {})["key"] = {...}"""
    s = io.open(path, encoding="utf-8").read()
    m = re.search(r'\[\s*"%s"\s*\]\s*=\s*' % re.escape(key), s)
    if not m:
        raise SystemExit('%s: no ["%s"] = {...} in it' % (path, key))
    return bvp.js_literal(s, m.end())


def load():
    index = load_entry(os.path.join(DATA, "_index.js"), "_index")
    sections = []
    for part in index["parts"]:
        # --draft builds what is written so far; without it a missing section
        # is an error, so a page can never go out with a hole in it
        if "--draft" in sys.argv:
            part["sections"] = [sid for sid in part["sections"]
                                if os.path.exists(os.path.join(DATA, sid + ".js"))]
        for sid in part["sections"]:
            sec = load_entry(os.path.join(DATA, sid + ".js"), sid)
            if sec.get("id") != sid:
                raise SystemExit("js/life/%s.js: its id says %r" % (sid, sec.get("id")))
            sec["_part"] = part
            sections.append(sec)
    index["parts"] = [p for p in index["parts"] if p["sections"]]
    return index, sections


# ---------------------------------------------------------------- verses
_text = {}


def surah(n):
    if n not in _text:
        _text[n] = bvp.surah_text(n)
    return _text[n]


def parse_ref(v):
    m = re.fullmatch(r"\s*(\d{1,3}):(\d{1,3})(?:\s*-\s*(\d{1,3}))?\s*", v)
    if not m:
        raise ValueError("not a verse reference: %r" % v)
    s, a1 = int(m.group(1)), int(m.group(2))
    a2 = int(m.group(3)) if m.group(3) else a1
    if not (1 <= s <= 114):
        raise ValueError("no surah %d" % s)
    n = len(surah(s)["a"])
    if not (1 <= a1 <= a2 <= n):
        raise ValueError("%s: surah %d has %d verses" % (v, s, n))
    return s, a1, a2


def verses_in(items):
    """How many VERSES the cards hold — not how many cards. A card can hold a
    run (59:22-24 is three verses), and the tiles said "17 verses" over cards
    that held 23."""
    return sum(a2 - a1 + 1 for _, a1, a2 in (parse_ref(it["v"]) for it in items))


def verse_ar(s, a1, a2):
    return " ۝ ".join(surah(s)["a"][a - 1].replace(" ", " ").strip() for a in range(a1, a2 + 1))


def verse_en(s, a1, a2):
    e = surah(s).get("e") or []
    parts = []
    for a in range(a1, a2 + 1):
        t = (e[a - 1] if a - 1 < len(e) else "") or ""
        parts.append(("(%d) " % a if a2 > a1 else "") + t.strip())
    return " ".join(parts)


def ref_en(meta, s, a1, a2):
    return "%s %d:%d%s" % (meta["name"], s, a1, ("–%d" % a2) if a2 > a1 else "")


def ref_ar(meta, s, a1, a2):
    if a2 == a1:
        return "سورة %s، الآية %s" % (meta["arabic"], AR_DIGITS(a1))
    if a2 == a1 + 1:
        return "سورة %s، الآيتان %s و%s" % (meta["arabic"], AR_DIGITS(a1), AR_DIGITS(a2))
    return "سورة %s، الآيات %s–%s" % (meta["arabic"], AR_DIGITS(a1), AR_DIGITS(a2))


# ---------------------------------------------------------------- quoting
# A verse quoted INSIDE a sentence is never typed either. The source writes
#   {q 3:134 5-9}   words 5..9 of 3:134 (numbered as tools/quran-cut.py's
#                   words() prints them, from 0)
#   {q 112:1}       the whole verse
# and the page gets ﴿…﴾ with the Mushaf's own letters.
#   {q 4:19 21-22 وعاشروهن}   a word range ALWAYS names its first word, in
#                   plain letters: a word number is easy to get wrong (15-16
#                   was written for this phrase first, and is a different
#                   phrase), and the build stops if the word does not match.
QMARK = re.compile(r"\{q (\d{1,3}):(\d{1,3})(?: (\d{1,3})-(\d{1,3}) ([^\s{}]+))?\}")
_MARKS = re.compile("[ؐ-ًؚ-ٰٟۖ-ۭـ]")


def plain_word(w):
    """The word's consonants, for comparing a hint with the Mushaf's word. The
    alefs go: the Mushaf writes many long a's as a small mark (ٱلۡكَٰظِمِينَ)
    where ordinary spelling writes an alef (الكاظمين) — the same word. A word
    number pointing at a DIFFERENT word still differs in its consonants."""
    w = _MARKS.sub("", w)
    w = re.sub("[ٱآأإا]", "", w)
    return w.replace("ى", "ي")
# The Madinah Mushaf's own marks (the small sukun ۡ, the wasla ٱ) never occur
# in ordinary Arabic — so a source field holding one, outside a {q} marker,
# holds typed Quran text. The build stops on it.
#   And the Quran brackets themselves: only the generator writes ﴿ ﴾, so a
#   source field holding one holds a typed quotation. (The small-sukun test
#   alone missed «وَكَانَ أَبُوهُمَا صَٰلِحٗا», which has none — its open
#   tanween ٗ is the Madinah mark there, so that is checked too.)
MADINAH = re.compile("[ۡٱٖٗٞۥۦ﴾﴿]")


def qwords(s, a):
    return surah(s)["a"][a - 1].replace(" ", " ").strip().split()


def qcut(m):
    s, a = int(m.group(1)), int(m.group(2))
    w = qwords(s, a)
    if m.group(3):
        w = w[int(m.group(3)): int(m.group(4)) + 1]
    return "﴿" + " ".join(w) + "﴾"


# Quran TYPED from memory, in ordinary spelling, has none of those marks — and
# the first nine sections of this page held about 190 such runs (Yusuf's
# «لا تثريب عليكم اليوم…», whole verses retold word for word in plain
# letters) before this test existed. So every field is also compared, word by
# word, with the whole Mushaf: four words in a row that stand in the Quran in
# that order are a quotation, and a quotation is cut ({q …}) or put in your
# own words. Both sides are reduced to bare letters first (no marks, no alefs
# or hamzas, ى = ي, ة = ه; the Mushaf's و and small ya that spell a long a and
# a ي read as such), so a difference of spelling cannot hide a quotation.
#   A hadith's own words may echo the Quran for a few words — the Prophet ﷺ
# spoke its language: «لا يكلّمهم الله يوم القيامة», and «من كان يؤمن بالله
# واليوم الآخر», six words that are also 65:2 — so in a hadith's text the run
# must reach eight words before it counts. (Where a hadith recites a verse,
# the card says so — «ثم تلا هذه الآية» — and does not type the verse.)
RUN, RUN_HADITH = 4, 8
_grams = {}
# The words of the shahada stand in the Quran (37:35, 47:19), but a sentence
# that says a man «يشهد أن لا إله إلا الله» states the creed; it does not
# quote a verse. Only formulas said as creed or dhikr belong in this list —
# each added by hand, never a phrase retold from a verse.
SAID_AS_CREED = ["أن لا إله إلا الله", "لا إله إلا الله",
                 # the words the Prophet ﷺ taught for anger (al-Bukhari 6115)
                 "أعوذ بالله من الشيطان الرجيم",
                 # said by Ibrahim and by Muhammad, peace be upon them (al-Bukhari 4563)
                 "حسبنا الله ونعم الوكيل"]


def creed_spans(t):
    """(start, end) of every creed formula in the word list t. A run that lies
    wholly inside one is the creed; a run that reaches past it — «فاعلم أنه لا
    إله إلا الله واستغفر لذنبك», a verse — is still a quotation."""
    spans = []
    for c in (tuple(bare(c)) for c in SAID_AS_CREED):
        spans += [(i, i + len(c)) for i in range(len(t) - len(c) + 1) if tuple(t[i:i + len(c)]) == c]
    return spans


def bare(text, mushaf=False):
    if mushaf:
        text = text.replace("وٰ", "ا").replace("ۧ", "ي")
    text = _MARKS.sub("", text)
    # every seat of the hamza goes too: the Mushaf often writes it on a bare
    # stroke (سَيِّـَٔاتِ, رُءُوس) where ordinary spelling writes ئ or ؤ (سيّئات,
    # رؤوس), and «typed» words were slipping past on that difference alone
    text = re.sub("[ٱآأإاءؤئ]", "", text)
    text = text.replace("ى", "ي").replace("ة", "ه")
    return [w for w in re.split(r"[^ء-ي]+", text) if w]


def quran_grams(n):
    if n not in _grams:
        g = {}
        for s in range(1, 115):
            for a, v in enumerate(surah(s)["a"], 1):
                t = bare(v.replace(" ", " "), True)
                for i in range(len(t) - n + 1):
                    g.setdefault(tuple(t[i:i + n]), (s, a))
        _grams[n] = g
    return _grams[n]


def typed_runs(text, n=RUN):
    """(words, (surah, verse)) for each run of n or more words of `text`,
    outside {q} markers, that stands in the Mushaf in that order."""
    g = quran_grams(n)
    out = []
    for seg in QMARK.sub("\x00", text or "").split("\x00"):
        t = bare(seg)
        creed = creed_spans(t)
        i = 0
        while i <= len(t) - n:
            if tuple(t[i:i + n]) in g:
                j = i + n
                while j < len(t) and tuple(t[j - n + 1:j + 1]) in g:
                    j += 1
                if not any(a <= i and j <= b for a, b in creed):
                    out.append((" ".join(t[i:j]), g[tuple(t[i:i + n])]))
                i = j
            else:
                i += 1
    return out


# Short phrases of the Quran are too short for the 4-word test, and six of
# them sat in « » — the HADITH marks — in the site's own sentences: «سمعنا
# وأطعنا» (2:285), «ميثاقًا غليظًا» (4:21), «من قريب» (4:17)… So a «…» of two
# or three words that stand together in a verse is refused too, outside a
# hadith's own text. What people SAY is not a quotation of the verse it also
# stands in; those few are listed here, by hand.
SAID_IN_MARKS = ["الحمد لله", "سبحان الله", "إن شاء الله", "ما شاء الله", "الله أكبر",
                 "بسم الله", "أستغفر الله", "لا إله إلا الله",
                 "حسبي الله", "توكلت على الله", "لا أعلم"]


def marked_quran(text):
    said = {tuple(bare(x)) for x in SAID_IN_MARKS}
    out = []
    for q in re.findall(r"«([^«»]+)»", QMARK.sub(" ", text or "")):
        t = tuple(bare(q))
        if 2 <= len(t) < RUN and t not in said and t in quran_grams(len(t)):
            out.append((q, quran_grams(len(t))[t]))
    return out


def qmark_problems(text, where, run=RUN):
    out = []
    for words, (s, a) in typed_runs(text, run):
        out.append("%s: typed Quran «%s» (%d:%d) — say it in your own words, or cut it "
                   "with {q %d:%d first-last word}" % (where, words, s, a, s, a))
    if run == RUN:      # not inside a hadith's own words
        for q, (s, a) in marked_quran(text):
            out.append("%s: «%s» is the Quran (%d:%d) in hadith marks — cut it with "
                       "{q %d:%d first-last word}" % (where, q, s, a, s, a))
    for m in QMARK.finditer(text or ""):
        s, a = int(m.group(1)), int(m.group(2))
        try:
            n = len(qwords(s, a))
        except (IndexError, ValueError, OSError, KeyError):
            out.append("%s: %s is not a verse" % (where, m.group(0)))
            continue
        if m.group(3) and not (0 <= int(m.group(3)) <= int(m.group(4)) < n):
            out.append("%s: %s — that verse has words 0-%d" % (where, m.group(0), n - 1))
        elif m.group(3):
            first = plain_word(qwords(s, a)[int(m.group(3))])
            if plain_word(m.group(5)) != first:
                out.append("%s: %s — word %s of %d:%d is %s" % (where, m.group(0), m.group(3), s, a, first))
    if MADINAH.search(QMARK.sub("", text or "")):
        out.append("%s: typed Quran text — write {q surah:verse first-last} instead" % where)
    return out


# ---------------------------------------------------------------- checking
LATIN = re.compile(r"[A-Za-z]{2,}")
ARABIC = re.compile(r"[ء-ي]")


def check_section(sec):
    """Everything a reader would trip on, before a page is written."""
    bad = []
    sid = sec.get("id")
    for k in ("title", "titleAr", "lead", "leadAr", "icon", "tile", "tileAr"):
        if not sec.get(k):
            bad.append("%s: no %s" % (sid, k))
    # `find`: what this section is called by somebody who searches for it,
    # "Quran verses about …" / «آيات عن …», in the words people really type
    # (Google's own suggestions, 30 December 2026: he asked that the pages come
    # up when people search with words of their own). The page's title and the
    # heading of its list are made from it, with the number of verses.
    if sid != "introduction" and not (str(sec.get("find")).startswith("Quran verses ") and str(sec.get("findAr")).startswith("آيات ")):
        bad.append('%s: `find` must begin "Quran verses …" and `findAr` «آيات …»' % sid)
    ks = sec.get("keys") or []
    if sid != "introduction" and (len([k for k in ks if re.search("[A-Za-z]", k)]) < 5 or len([k for k in ks if re.search("[\u0621-\u064a]", k)]) < 5):
        bad.append("%s: `keys` needs at least five phrases in each language — the words people type, "
                   "or no search on the site can find the section" % sid)
    for k in ("lead", "leadAr", "tile", "tileAr"):
        bad += qmark_problems(sec.get(k), "%s %s" % (sid, k))
    seen = set()
    for i, it in enumerate(sec.get("items", [])):
        where = "%s #%d (%s)" % (sid, i + 1, it.get("v"))
        texts = [(k, it.get(k)) for k in ("when", "whenAr", "say", "sayAr", "live", "liveAr", "note", "noteAr")]
        texts += [("ex", x) for x in it.get("ex") or []] + [("exAr", x) for x in it.get("exAr") or []]
        for hd in it.get("hadith") or []:
            texts += [("hadith " + k, hd.get(k)) for k in ("en", "ar", "src", "srcAr")]
        for k, t in texts:
            bad += qmark_problems(t, "%s %s" % (where, k), RUN_HADITH if k == "hadith ar" else RUN)
        try:
            s, a1, a2 = parse_ref(it.get("v", ""))
        except ValueError as e:
            bad.append("%s: %s" % (where, e))
            continue
        if (s, a1) in seen:
            bad.append("%s: the same verse twice in this section" % where)
        seen.add((s, a1))
        for k in ("say", "sayAr", "live", "liveAr"):
            if not it.get(k):
                bad.append("%s: no %s" % (where, k))
        # `when`: the moment a reader needs this verse. All the cards of a
        # section have one or none has: the section's list of moments is built
        # from them, and a card without one would be missing from it.
        if bool(it.get("when")) != bool(it.get("whenAr")):
            bad.append("%s: `when` in one language only" % where)
        if bool(it.get("when")) != bool(sec["items"][0].get("when")):
            bad.append("%s: some cards of this section have `when` and some have not" % where)
        ex, exar = it.get("ex") or [], it.get("exAr") or []
        # Two at least: the owner asked for two examples on every verse (27
        # November 2026), "just in case that one isn't understandable".
        if len(ex) < 2 or len(ex) != len(exar):
            bad.append("%s: %d examples in English, %d in Arabic — every card needs two or more, "
                       "the same number in both" % (where, len(ex), len(exar)))
        # the Arabic half must be Arabic (a quoted «title» may stay as written)
        for k in ("whenAr", "sayAr", "liveAr", "noteAr"):
            t = re.sub(r"«[^«»]*»", "", it.get(k) or "")
            if t and LATIN.search(t):
                bad.append("%s: English inside %s: %r" % (where, k, LATIN.search(t).group(0)))
        for t in exar:
            t2 = re.sub(r"«[^«»]*»", "", t)
            if LATIN.search(t2):
                bad.append("%s: English inside an Arabic example: %r" % (where, LATIN.search(t2).group(0)))
        for h in it.get("hadith") or []:
            for k in ("en", "ar", "src", "srcAr"):
                if not h.get(k):
                    bad.append("%s: a hadith with no %s" % (where, k))
            if h.get("srcAr") and LATIN.search(re.sub(r"«[^«»]*»", "", h["srcAr"])):
                bad.append("%s: English inside a hadith's Arabic source" % where)
    return bad


# ---------------------------------------------------------------- rendering
def esc(t):
    return html.escape(t or "", quote=False)


def two(en, ar, tag="span"):
    return ('<%s class="en-only">%s</%s><%s class="ar-only" dir="rtl">%s</%s>'
            % (tag, en, tag, tag, ar, tag))


def bold(t):
    return QMARK.sub(qcut, re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", esc(t)))


def paras(t, rtl=False):
    if not t:
        return ""
    return "".join('<p%s>%s</p>' % (' dir="rtl"' if rtl else "", bold(p).replace("\n", "<br>"))
                   for p in str(t).split("\n\n"))


def lead_paras(t, rtl=False):
    """A lead may give a helpline: its number is one tap to call. The numbers
    were looked up on 30 December 2026 (see js/readfirst.js)."""
    def call(m):
        west = m.group(0).translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))
        return '<a class="gd-tel" href="tel:%s">%s</a>' % (west, m.group(0))
    return re.sub(r"16328|16023|16000|١٦٣٢٨|١٦٠٢٣|١٦٠٠٠|(?<=internet is )108|(?<=الإنترنت )١٠٨", call, paras(t, rtl))


LISTEN = ('<div class="vp-listen lq-listen" data-surah="%d" data-ayah="%d" data-to="%d">'
          '<button type="button" class="vp-listen-btn"><span aria-hidden="true">▶</span> '
          '<span class="en-only">Listen</span><span class="ar-only" dir="rtl">استمع</span></button>'
          '<p class="vp-listen-msg" role="status" hidden></p></div>')


def card(it, surahs, explained, sid):
    s, a1, a2 = parse_ref(it["v"])
    meta = surahs[s]
    anchor = "v-%d-%d" % (s, a1)
    h = ['<article class="lq-card" id="%s">' % anchor]
    # The moment first, then the verse: he asked (29 December 2026) that each
    # verse show where, when and why it is used. It is the card's heading, so
    # a reader who scrolls stops at his own moment, and a screen reader can
    # jump from one to the next.
    if it.get("when"):
        h.append('<h2 class="lq-when"><span aria-hidden="true">🕒</span> %s</h2>' % two(bold(it["when"]), bold(it["whenAr"])))
    h.append('<div class="tad-verse-ar lq-verse" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></div>'
             % verse_ar(s, a1, a2))
    h.append('<p class="lq-ref">%s</p>' % two(ref_en(meta, s, a1, a2), ref_ar(meta, s, a1, a2)))
    h.append(LISTEN % (s, a1, a2))
    en = verse_en(s, a1, a2)
    if en:
        h.append('<p class="lq-en en-only">“%s”</p>' % esc(en))
    h.append('<div class="lq-say"><div class="lq-label">💬 %s</div>%s%s</div>'
             % (two("What it says", "ماذا تقول"), '<div class="en-only">' + paras(it["say"]) + '</div>',
                '<div class="ar-only">' + paras(it["sayAr"], True) + '</div>'))
    h.append('<div class="lq-live"><div class="lq-label">🌱 %s</div>%s%s</div>'
             % (two("Live it", "كيف تعيشها"), '<div class="en-only">' + paras(it["live"]) + '</div>',
                '<div class="ar-only">' + paras(it["liveAr"], True) + '</div>'))
    lab = ("For example", "مثال من يومك") if len(it["ex"]) == 1 else ("For example", "أمثلة من يومك")
    h.append('<div class="lq-ex"><div class="lq-label">☕ %s</div>'
             '<ul class="en-only">%s</ul><ul class="ar-only" dir="rtl">%s</ul></div>'
             % (two(*lab), "".join("<li>%s</li>" % bold(x) for x in it["ex"]),
                "".join("<li>%s</li>" % bold(x) for x in it["exAr"])))
    for hd in it.get("hadith") or []:
        h.append('<div class="lq-hadith"><div class="lq-label">📜 %s</div>'
                 '<div class="en-only">%s</div><div class="ar-only" dir="rtl">%s</div>'
                 '<div class="tad-ref en-only">%s</div><div class="tad-ref ar-only" dir="rtl">%s</div>%s</div>'
                 % (two("From the Sunnah", "من السنّة"), paras(hd["en"]), paras(hd["ar"], True),
                    esc(hd["src"]), esc(hd["srcAr"]), bvp.badge(hd.get("s", "hadith"))))
    if it.get("note"):
        h.append('<div class="lq-note">%s%s</div>'
                 % ('<div class="en-only">' + paras(it["note"]) + '</div>',
                    '<div class="ar-only">' + paras(it.get("noteAr"), True) + '</div>'))
    links = []
    own = next(((s, a) for a in range(a1, a2 + 1) if (s, a) in explained), None)
    if own:
        links.append('<a href="verse/%d-%d.html">%s</a>'
                     % (own[0], own[1], two("Read the full explanation →", "اقرأ الشرح كاملًا ←")))
    links.append('<a href="quran.html#surah-%d-%d">%s</a>'
                 % (s, a1, two("Open in the Quran reader", "افتحها في المصحف")))
    h.append('<p class="lq-links">%s</p>' % " · ".join(links))
    h.append("</article>")
    return "".join(h)


def crumbs(sec=None):
    root = '<a href="life.html">%s</a>' % two("The Quran in your life", "القرآن في حياتك")
    if not sec:
        return ""
    return '<nav class="vp-crumbs">%s › %s</nav>' % (root, two(esc(sec["title"]), esc(sec["titleAr"])))


def section_body(sec, prev, nxt, surahs, explained):
    n = verses_in(sec["items"])
    h = ['<section class="lq-page"><div class="container">', crumbs(sec)]
    h.append('<h1 class="lq-title"><span aria-hidden="true">%s</span> %s</h1>'
             % (sec["icon"], two(esc(sec["title"]), esc(sec["titleAr"]))))
    h.append('<div class="lq-lead">%s%s</div>'
             % ('<div class="en-only">' + lead_paras(sec["lead"]) + '</div>',
                '<div class="ar-only">' + lead_paras(sec["leadAr"], True) + '</div>'))
    if all(it.get("when") for it in sec["items"]):
        h.append('<nav class="lq-whens" aria-labelledby="lq-whens-h"><h2 class="lq-whens-h" id="lq-whens-h">%s</h2>'
                 '<p class="lq-count">%s</p><ul>%s</ul></nav>'
                 % (two(esc(counted(sec, n)), esc(counted(sec, n, True))),
                    two("Which of these is you today? Tap it to go to its verse.",
                        "أيّ هذه المواقف موقفك اليوم؟ اضغط عليه لتصل إلى آيته."),
                    "".join('<li><a href="life/%s.html#v-%d-%d"><span class="lq-whens-t">%s</span><span class="lq-whens-r">%s</span></a></li>'
                            % ((sec["id"],) + parse_ref(it["v"])[:2] +
                               (two(bold(it["when"]), bold(it["whenAr"])), two(it["v"], short_ar(surahs, it["v"]))))
                            for it in sec["items"])))
        return section_rest(h, sec, prev, nxt, surahs, explained)
    chips = "".join('<a href="life/%s.html#v-%d-%d">%s</a>'
                    % ((sec["id"],) + parse_ref(it["v"])[:2] + (two(it["v"], AR_DIGITS(it["v"])),))
                    for it in sec["items"])
    h.append('<nav class="lq-chips" aria-label="Verses in this section">'
             '<span class="lq-count">%s</span>%s</nav>'
             % (two("%d verses in this section:" % n if n != 1 else "1 verse:",
                    ("%s في هذا القسم:" % arabic_count(n))), chips))
    return section_rest(h, sec, prev, nxt, surahs, explained)


def counted(sec, n, ar=False):
    """"29 Quran verses about money, …" / «٢٩ آية عن الرزق…»"""
    return arabic_count(n) + sec["findAr"][len("آيات"):] if ar else "%d %s" % (n, sec["find"])


def moments(sec, ar=False):
    """What a search result says under the title: two of the page's own
    moments, so that a reader sees his own day in it, then what is there. The
    same two in both languages."""
    n = verses_in(sec["items"])
    fits = lambda x: x and len(x) <= 64 and not re.search("[“”«»{?؟]", x)
    two_of = [it for it in sec["items"] if fits(it.get("when")) and fits(it.get("whenAr"))][:2]
    if len(two_of) < 2:
        return ""
    if ar:
        return ("لمواقف مثل «%s» أو «%s»: %s بمعانيها بكلامٍ بسيط، وكيف تعيشها، وأمثلة من يومك."
                % (tuple(it["whenAr"].rstrip(".") for it in two_of) + (arabic_count(n),)))
    low = lambda x: x[0].lower() + x[1:].rstrip(".")
    return ("For moments like “%s” or “%s”: %d Quran verses with simple meanings and everyday examples."
            % (tuple(low(it["when"]) for it in two_of) + (n,)))


def titled(sec, ar=False):
    """The page's name in a search result: the words people type come first."""
    t = sec["findAr" if ar else "find"]
    if t[-1] in "?؟" or len(t) > (56 if ar else 66):
        return t
    return t + ("، مع شرح بسيط وأمثلة" if ar else ": simple meaning and examples")


def short_ar(surahs, v):
    """«فصّلت ٢٠–٢٢»: an Arabic reader knows a surah by its name, not its number"""
    s, a1, a2 = parse_ref(v)
    return "%s %s%s" % (surahs[s]["arabic"], AR_DIGITS(a1), "–" + AR_DIGITS(a2) if a2 > a1 else "")


def outside(href):
    """a link to another website opens beside this one"""
    return ' target="_blank" rel="noopener"' if href.startswith("http") else ""


def section_rest(h, sec, prev, nxt, surahs, explained):
    """the cards, what else is on the site, and the way to the next section"""
    for it in sec["items"]:
        h.append(card(it, surahs, explained, sec["id"]))
    if sec.get("see"):
        h.append('<div class="lq-see"><div class="lq-label">🔗 %s</div><ul>%s</ul></div>'
                 % (two("More on this elsewhere on the site", "وفي الموقع أيضًا"),
                    "".join('<li><a href="%s"%s>%s</a></li>' % (x["href"], outside(x["href"]), two(esc(x["en"]), esc(x["ar"])))
                            for x in sec["see"])))
    pager = ['<nav class="vp-pager lq-pager">']
    if prev:
        pager.append('<a href="life/%s.html">%s</a>' % (prev["id"], two("← " + esc(prev["title"]), "→ " + esc(prev["titleAr"]))))
    pager.append('<a href="life.html" class="vp-reader">%s</a>' % two("All areas of life", "كلّ أبواب الحياة"))
    if nxt:
        pager.append('<a href="life/%s.html">%s</a>' % (nxt["id"], two(esc(nxt["title"]) + " →", esc(nxt["titleAr"]) + " ←")))
    pager.append("</nav>")
    h.append("".join(pager))
    h.append("</div></section>")
    return "\n".join(h)


def arabic_count(n):
    if n == 1:
        return "آية واحدة"
    if n == 2:
        return "آيتان"
    if 3 <= n <= 10:
        return "%s آيات" % AR_DIGITS(n)
    return "%s آية" % AR_DIGITS(n)


def hub_body(index, sections, surahs, explained):
    h = ['<section class="lq-page lq-hub"><div class="container">']
    h.append('<h1 class="lq-title">%s</h1>' % two(esc(index["title"]), esc(index["titleAr"])))
    h.append('<div class="lq-lead">%s%s</div>'
             % ('<div class="en-only">' + paras(index["lead"]) + '</div>',
                '<div class="ar-only">' + paras(index["leadAr"], True) + '</div>'))
    # how to use these pages: first and short. The owner, 15 December 2026:
    # the explanation belongs at the top, where it explains, not at the end
    # of the page where nobody goes. It replaced the lead's second paragraph,
    # which said the same thing.
    h.append('<div class="lq-how"><h2>%s</h2>%s%s</div>'
             % (two(esc(index["howTitle"]), esc(index["howTitleAr"])),
                '<ol class="en-only">' + "".join("<li>%s</li>" % bold(x) for x in index["how"]) + "</ol>",
                '<ol class="ar-only" dir="rtl">' + "".join("<li>%s</li>" % bold(x) for x in index["howAr"]) + "</ol>"))
    # what people come with, in their own words, each leading to its place
    if index.get("feel"):
        h.append('<nav class="lq-feel" aria-labelledby="lq-feel-h"><h2 id="lq-feel-h">%s</h2><div class="lq-chips">%s</div></nav>'
                 % (two(esc(index["feelTitle"]), esc(index["feelTitleAr"])),
                    "".join('<a href="%s">%s</a>' % (x["href"], two(esc(x["en"]), esc(x["ar"]))) for x in index["feel"])))
    # then the contents, so a reader who came for one thing reaches it at once
    h.append('<nav class="lq-parts" aria-label="Areas of life">')
    for part in index["parts"]:
        h.append('<div class="lq-part"><h2>%s</h2><div class="lq-grid">' % two(esc(part["title"]), esc(part["titleAr"])))
        for sid in part["sections"]:
            sec = next(x for x in sections if x["id"] == sid)
            h.append('<a class="lq-tile" href="life/%s.html"><span class="lq-tile-icon" aria-hidden="true">%s</span>'
                     '<span class="lq-tile-title">%s</span><span class="lq-tile-lead">%s</span>'
                     '<span class="lq-tile-count">%s</span></a>'
                     % (sid, sec["icon"], two(esc(sec["title"]), esc(sec["titleAr"])),
                        two(esc(sec["tile"]), esc(sec["tileAr"])),
                        two("%d verses" % verses_in(sec["items"]), arabic_count(verses_in(sec["items"])))))
        h.append("</div></div>")
    h.append("</nav>")
    # why live by it: the introduction, in the Quran's own words
    h.append('<div class="lq-intro"><h2>%s</h2>' % two(esc(index["whyTitle"]), esc(index["whyTitleAr"])))
    for it in index["why"]:
        h.append(card(it, surahs, explained, "why"))
    h.append("</div>")
    if index.get("listen"):
        L = index["listen"]
        h.append('<div class="lq-podcast"><div class="lq-label">🎧 %s</div>'
                 '<p><a href="%s" target="_blank" rel="noopener" dir="rtl" lang="ar">%s</a></p>%s%s</div>'
                 % (two("Recommended listening", "استماعٌ نوصي به"), L["href"], esc(L["title"]),
                    '<div class="en-only">' + paras(L["note"]) + '</div>',
                    '<div class="ar-only">' + paras(L["noteAr"], True) + '</div>'))
    h.append("</div></section>")
    return "\n".join(h)


def build():
    index, sections = load()
    problems = []
    for sec in sections:
        problems += check_section(sec)
    intro = dict(id="introduction", title="-", titleAr="-", lead="-", leadAr="-", icon="-",
                 tile="-", tileAr="-", items=index["why"])
    problems += check_section(intro)
    # the hub's own words go through the same test as a card's
    hub = [("title", index.get("titleAr")), ("lead", index.get("leadAr")), ("lead", index.get("lead")),
           ("why title", index.get("whyTitleAr")), ("how title", index.get("howTitleAr")),
           ("listening note", (index.get("listen") or {}).get("noteAr"))]
    hub += [("how", x) for x in index.get("how", []) + index.get("howAr", [])]
    hub += [("part title", p.get("titleAr")) for p in index["parts"]]
    hub += [("feel", x.get("ar")) for x in index.get("feel") or []]
    # a link to a card must find it: a verse taken out of a section would
    # leave the reader at the top of a long page with no word why
    anchors = {"life/%s.html#v-%d-%d" % ((sec["id"],) + parse_ref(it["v"])[:2]) for sec in sections for it in sec["items"]}
    anchors |= {"life/%s.html" % sec["id"] for sec in sections}
    for where, x in [("hub", x) for x in index.get("feel") or []] + [(sec["id"], x) for sec in sections for x in sec.get("see") or []]:
        if x["href"].startswith("life/") and x["href"] not in anchors:
            problems.append("%s links to %s, which is not in the guide" % (where, x["href"]))
    for sec in sections:
        hub += [("%s title" % sec["id"], sec.get("titleAr"))]
        hub += [("%s see" % sec["id"], x.get("ar")) for x in sec.get("see") or []]
    for k, t in hub:
        problems += qmark_problems(t, "hub " + k)
    if problems:
        raise SystemExit("js/life is not ready:\n  " + "\n  ".join(problems))
    surahs = {s["n"]: s for s in bvp.load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")}
    tad = bvp.load_const(os.path.join(REPO, "js", "tadabbur.js"), "TADABBUR")
    explained = {(int(k), a["n"]) for k, v in tad.items() for a in v.get("ayat", [])}
    head, header, footer, stamp = bvp.shell()
    root_head = head.replace('\n  <base href="../" />', "", 1)

    def desc_of(entry, ar=False):
        # What a search result or a shared link shows. Cut at a word, with
        # "…" — a raw slice stopped mid-word ("your chi", "وا") in both
        # languages. Same cut as the verse pages' (bvp.plain_text). One
        # language per address since the Arabic twins (tools/arpages.py):
        # the English here, the Arabic on ar/<page>.
        return bvp.plain_text(entry["leadAr" if ar else "lead"].split("\n")[0], 155).strip()

    files = {}
    for i, sec in enumerate(sections):
        prev = sections[i - 1] if i > 0 else None
        nxt = sections[i + 1] if i + 1 < len(sections) else None
        files["life/%s.html" % sec["id"]] = bvp.page(
            titled(sec), moments(sec) or desc_of(sec), SITE + "life/%s.html" % sec["id"], header, footer, head,
            section_body(sec, prev, nxt, surahs, explained), stamp, "life/%s.html" % sec["id"],
            bvp.crumbs_ld([("The Quran in Your Life", SITE + "life.html"), (sec["title"], None)]),
            title_ar=titled(sec, True), crumb_ar=sec["titleAr"],
            desc_ar=moments(sec, True) or desc_of(sec, True))
    files["life.html"] = bvp.page(
        "Quran verses by topic: %d areas of life, with simple meaning and examples" % len(sections),
        desc_of(index),
        SITE + "life.html", header, footer, root_head,
        hub_body(index, sections, surahs, explained), stamp, "life.html",
        title_ar="آيات القرآن حسب الموضوع: %s بابًا من أبواب الحياة، بشرح بسيط وأمثلة" % AR_DIGITS(len(sections)), desc_ar=desc_of(index, True))
    return files, sections


def mine(path):
    return path == "life.html" or path.startswith("life/")


def sitemap_text(days):
    """The site's own rows, then these pages, then the verse and surah pages'
    rows — the order build-verse-pages.py keeps too (it keeps every row that is
    not its own, then writes its own after them), so neither undoes the other."""
    sm = io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read()
    lines = [l for l in sm.split(NL) if l.strip() and "</urlset>" not in l]
    ours = lambda l: ("/life/" in l) or ("/life.html<" in l)
    theirs = lambda l: "/verse/" in l or "/surah/" in l
    root = [l for l in lines if not ours(l) and not theirs(l)]
    verse = [l for l in lines if theirs(l)]
    rows = []
    for name in sorted(days, key=lambda n: (n != "life.html", n)):
        rows.append("  <url><loc>%s%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>"
                    % (SITE, name, days[name], "0.9" if name == "life.html" else "0.8"))
    return NL.join(root + rows + verse + ["</urlset>"]) + NL


SW_LIST = re.compile(r"const LIFE_SECTIONS = \[[^\]]*\];")


def sw_text(sections):
    """sw.js with its list of these pages brought up to date, so every section
    opens with no connection. Kept here for the same reason as the sitemap
    rows: a section added to js/life/ can then never be the one page missing
    from the offline cache."""
    sw = io.open(os.path.join(REPO, "sw.js"), encoding="utf-8").read()
    if not SW_LIST.search(sw):
        raise SystemExit("sw.js has no 'const LIFE_SECTIONS = [...];' — the life pages' offline list")
    ids = ['"%s"' % s["id"] for s in sections]
    rows = [", ".join(ids[i:i + 7]) for i in range(0, len(ids), 7)]
    block = "const LIFE_SECTIONS = [\n  " + ",\n  ".join(rows) + "\n];"
    return SW_LIST.sub(lambda m: block, sw, count=1)


LIFE_INDEX = "js/life-index.js"
LIFE_FIND = "js/life-find.js"


def life_index_js(sections):
    """js/life-index.js — what the Quran reader needs to put a 🌱 "Live this
    verse" button on every verse this guide holds, and what the staff panel
    needs to add up its pages:

        s   section id -> [icon, title, Arabic title]
        c   the cards: [section id, "s:a" or "s:a-b", live (HTML), Arabic live (HTML)]
        v   "s:a" -> the cards that hold that verse (a passage puts its card
            on each of its verses)

    The notes come from bvp.life_links(), the same as the verse pages' "Live
    this verse" box, so the reader and the verse pages always say the same."""
    links = bvp.life_links()
    secs = {sec["id"]: [sec.get("icon", ""), esc(sec["title"]), esc(sec["titleAr"])] for sec in sections}
    cards, seen, at = [], {}, {}
    for (s, a) in sorted(links):
        for c in links[(s, a)]:
            key = (c["sec"], c["s"], c["a1"])
            if key not in seen:
                seen[key] = len(cards)
                ref = "%d:%d" % (c["s"], c["a1"]) + ("-%d" % c["a2"] if c["a2"] > c["a1"] else "")
                cards.append([c["sec"], ref, c["live"], c["liveAr"]])
            at.setdefault("%d:%d" % (s, a), []).append(seen[key])
    missing = sorted({c[0] for c in cards} - set(secs))
    if missing:
        raise SystemExit("js/life-index.js: cards from sections the guide does not list: %s" % missing)
    data = json.dumps({"s": secs, "c": cards, "v": at}, ensure_ascii=False, separators=(",", ":"))
    return ("/* GENERATED by tools/build-life-pages.py from js/life/ — do not edit.\n"
            "   The Quran in Your Life, verse by verse: the reader's 🌱 \"Live this verse\"\n"
            "   button (js/quran.js) and the staff panel's list of its pages read it.\n"
            "   See life_index_js(). */\n"
            "window.LIFE_INDEX = " + data + ";\n")


def life_find_js(sections):
    """js/life-find.js — what a search needs beside js/life-index.js: each
    section's one-line summary and `keys` (the sentences people really type,
    both languages), and the few cards that carry `keys` of their own. Until
    29 Dec 2026 no search on this site knew the life guide existed: «فوائد
    البنك» and «الحرية الشخصية» could not reach any of its sections."""
    secs = {sec["id"]: [esc(plain_q(sec["tile"])), esc(plain_q(sec["tileAr"])), sec["keys"]] for sec in sections}
    cards = {}
    for sec in sections:
        for it in sec["items"]:
            if it.get("keys"):
                s, a1, a2 = parse_ref(it["v"])
                cards["%s|%d:%d" % (sec["id"], s, a1) + ("-%d" % a2 if a2 > a1 else "")] = it["keys"]
    data = json.dumps({"s": secs, "c": cards}, ensure_ascii=False, separators=(",", ":"))
    return ("/* GENERATED by tools/build-life-pages.py from js/life/ (`keys`) — do not edit.\n"
            "   Read with js/life-index.js by the site search (js/sitesearch.js) and by\n"
            "   the Guidance page's question box. See life_find_js(). */\n"
            "window.LIFE_FIND = " + data + ";\n")


def plain_q(text):
    """A summary without its {q …} cuts: a search result shows plain text."""
    return QMARK.sub("", text or "").strip()


def count_claims(sections, fix=False):
    """The home card, the Recently Added blurb and their Arabic in js/i18n.js
    say how many verses and areas of life this guide holds. Typed numbers have
    gone stale on this site before (see check-counts.sh), so each one is read
    out of its file and compared with the count: every verse once, however
    many sections it appears in."""
    seen = set()
    for sec in sections:
        for it in sec["items"]:
            s, a1, a2 = parse_ref(it["v"])
            seen.update((s, a) for a in range(a1, a2 + 1))
    want = (len(seen), len(sections))
    west = lambda t: int(t.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")))
    # index.html also carries the Arabic inline (the home page's ar-only
    # span, since the new home page) — it went stale at 974 until 28 Dec 2026.
    claims = [("index.html", r"(\d+) verses across (\d+) areas of life"),
              ("index.html", r"([٠-٩]+) آيةً في ([٠-٩]+) بابًا"),
              ("js/i18n.js", r"(\d+) verses across (\d+) areas of life"),
              ("js/i18n.js", r"([٠-٩]+) آيةً في ([٠-٩]+) بابًا"),
              ("build-recent.py", r"(\d+) verses in (\d+) sections"),
              ("js/i18n.js", r"(\d+) verses in (\d+) sections"),
              ("js/i18n.js", r"([٠-٩]+) آيةً في ([٠-٩]+) قسمًا")]
    if fix:
        # Rewrite each claim with the real numbers — in Arabic digits where
        # the claim is written in them. The English sentence is also the
        # i18n.js KEY of its Arabic, so key and translation change together.
        for path in sorted({p for p, _ in claims}):
            full = os.path.join(REPO, path)
            text = io.open(full, encoding="utf-8").read()
            for p, rx in claims:
                if p != path:
                    continue
                arabic = "٠-٩" in rx
                num = (lambda n: AR_DIGITS(n)) if arabic else str
                def put(m, num=num):
                    s = m.group(0)
                    s = s[:m.start(1) - m.start(0)] + num(want[0]) + s[m.end(1) - m.start(0):]
                    shift = len(num(want[0])) - (m.end(1) - m.start(1))
                    a, b = m.start(2) - m.start(0) + shift, m.end(2) - m.start(0) + shift
                    return s[:a] + num(want[1]) + s[b:]
                text = re.sub(rx, put, text)
            io.open(full, "w", encoding="utf-8", newline="").write(text)
    bad = 0
    for path, rx in claims:
        found = re.findall(rx, io.open(os.path.join(REPO, path), encoding="utf-8").read())
        if not found:
            print("MISSING   %s: nothing matches %s" % (path, rx))
            bad += 1
        for v, n in found:
            got = (west(v), west(n))
            ok = got == want
            bad += not ok
            print("%s %s: %d verses, %d areas%s" % ("ok       " if ok else "MISMATCH ", path, got[0], got[1],
                  "" if ok else " — the guide has %d verses in %d areas" % want))
    return 1 if bad else 0


def main():
    if "--counts" in sys.argv or "--set-counts" in sys.argv:
        return count_claims(load()[1], fix="--set-counts" in sys.argv)
    files, sections = build()
    marks, days = bvp.site_days(files, mine)
    count = len(files)
    files = bvp.each_language(files)
    extra = bvp.stale_files(files, ["life"])
    sm = sitemap_text(days)
    sw = sw_text(sections)
    li = life_index_js(sections)
    lf = life_find_js(sections)
    if "--check" in sys.argv:
        stale = [n for n, c in files.items()
                 if not os.path.exists(os.path.join(REPO, n)) or io.open(os.path.join(REPO, n), encoding="utf-8").read() != c] + extra
        if io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read() != sm:
            stale.append("sitemap.xml")
        if io.open(os.path.join(REPO, "sw.js"), encoding="utf-8").read() != sw:
            stale.append("sw.js")
        if not os.path.exists(bvp.SITE_LASTMOD) or io.open(bvp.SITE_LASTMOD, encoding="utf-8").read() != marks:
            stale.append("tools/explain/site-lastmod.txt")
        lip = os.path.join(REPO, LIFE_INDEX)
        if not os.path.exists(lip) or io.open(lip, encoding="utf-8").read() != li:
            stale.append(LIFE_INDEX)
        lfp = os.path.join(REPO, LIFE_FIND)
        if not os.path.exists(lfp) or io.open(lfp, encoding="utf-8").read() != lf:
            stale.append(LIFE_FIND)
        if stale:
            print("life pages out of date (%d): run python tools/build-life-pages.py" % len(stale))
            return 1
        print("life pages: up to date (%d in each language)" % count)
        return 0
    for d in ("life", "ar/life"):
        os.makedirs(os.path.join(REPO, d), exist_ok=True)
    for old in extra:
        os.remove(os.path.join(REPO, old))
    for name, content in files.items():
        io.open(os.path.join(REPO, name), "w", encoding="utf-8", newline="").write(content)
    io.open(os.path.join(REPO, "sitemap.xml"), "w", encoding="utf-8", newline="").write(sm)
    io.open(os.path.join(REPO, "sw.js"), "w", encoding="utf-8", newline="").write(sw)
    io.open(bvp.SITE_LASTMOD, "w", encoding="utf-8", newline="").write(marks)
    io.open(os.path.join(REPO, LIFE_INDEX), "w", encoding="utf-8", newline="").write(li)
    io.open(os.path.join(REPO, LIFE_FIND), "w", encoding="utf-8", newline="").write(lf)
    cards = sum(len(s["items"]) for s in sections)
    distinct = {(s, a) for sec in sections for s, a1, a2 in (parse_ref(it["v"]) for it in sec["items"])
                for a in range(a1, a2 + 1)}
    print("wrote life.html, %d section pages and %s: %d cards, %d different verses"
          % (len(sections), LIFE_INDEX, cards, len(distinct)))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
