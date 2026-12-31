# -*- coding: utf-8 -*-
"""A page for every verse and every surah — for search engines, and to share.

WHY. Google cannot list content that only appears behind a #link. Every
explanation on the Quran page lived inside quran.html and was reachable only as
quran.html#surah-2-255, so someone searching "meaning of Ayat al-Kursi" could
never land on the explanation of it. Until 29 December 2026 only the verses in
js/tadabbur.js had a page. Google Search Console, read that day, showed what
people type: verse numbers ("24 30", "47-38", "quran 8 30") and the first words
of a verse. So now:

  verse/<surah>-<ayah>.html   all 6,236 verses: the verse, its meaning, what it
                              asks of you with an example, its hard words, the
                              verses that explain it, and, where they exist, the
                              tadabbur entry and ar-Raghib's part;
  surah/<n>.html              all 114 surahs: every verse with its meaning and,
                              under each passage, what it asks;
  verse/index.html            the 114 surahs, each leading to its page.

ONE LANGUAGE PER ADDRESS. Every page is written twice, here: the English one at
its address and the Arabic one under ar/ (tools/arpages.py makes its head and
links). Each keeps only its own language (only(), below): half the weight, and
a search engine reads one language. A reader who switches goes to the other
address (js/i18n.js); offline, sw.js opens the verse in the reader instead.

NO VERSION STAMP IN THEM. 12,700 pages must not change on every release, so
they name their files by content (css/style.css?h=<hash>, asset() below) and
change only when one of those files does. js/stamp.js, which has no version,
tells their scripts the site's stamp for the data files they fetch later.

RULES THIS KEEPS.
  * The Quran is never typed: the verse comes from js/quran-text, the same
    source the reader uses, and every quotation inside the explanation is the
    one already in js/tadabbur.js (cut from the Mushaf when it was written).
    Titles and descriptions carry the verse's first words in everyday spelling
    (tools/explain/plain-spelling.txt, the King Fahd Complex's own).
  * One renderer: the markup mirrors iitwTadabburAyahHtml in js/quran.js and
    js/explain.js, with the same classes, so a verse page looks like the box it
    came from. The plain sentence comes FIRST, as it does there.
  * <base href="../"> lets the pages reuse the site's header, footer, styles
    and scripts unchanged. The one same-page link in the footer (#feedback) is
    rewritten to name this page, because under <base> a bare "#" would point
    at the home page.

Run by ./bump-version.sh after tools/build-explain.py.

    python tools/build-verse-pages.py           write the pages
    python tools/build-verse-pages.py --check   exit 1 if the pages are out of date
"""
import datetime, hashlib, html, io, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arpages   # the Arabic twins: hreflang links and the hints for ar/<page>

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, "verse")
SITE = "https://livebythequran.com/"
NL = "\n"


# ---------------------------------------------------------------- reading JS data
KEY = re.compile(r"([A-Za-z_$][\w$]*|\d+)\s*:")


def js_literal(src, start):
    """Convert the JS object/array literal beginning at src[start] to Python.
    Handles comments, unquoted keys, single-quoted strings, trailing commas."""
    out, depth, i, n = [], 0, start, len(src)
    last = ""
    while i < n:
        c = src[i]
        if c in "\"'":
            j, buf = i + 1, []
            while j < n:
                ch = src[j]
                if ch == "\\":
                    buf.append(src[j:j + 2]); j += 2; continue
                if ch == c:
                    break
                buf.append(ch); j += 1
            s = "".join(buf)
            if c == "'":
                s = s.replace("\\'", "'").replace('"', '\\"')
            out.append('"' + s + '"'); last = '"'; i = j + 1
            continue
        if src.startswith("//", i):
            j = src.find("\n", i); i = n if j < 0 else j; continue
        if src.startswith("/*", i):
            j = src.find("*/", i + 2); i = n if j < 0 else j + 2; continue
        if c == "`":
            raise ValueError("template literal in data at offset %d" % i)
        if last in ("{", ",") and not c.isspace():
            m = KEY.match(src, i)
            if m:
                out.append('"' + m.group(1) + '":'); last = ":"; i = m.end(); continue
        if c in "{[":
            depth += 1
        elif c in "}]":
            depth -= 1
        out.append(c)
        if not c.isspace():
            last = c
        i += 1
        if depth == 0:
            break
    text = re.sub(r",(\s*[}\]])", r"\1", "".join(out))
    return json.loads(text)


def load_const(path, name):
    s = io.open(path, encoding="utf-8").read()
    m = re.search(r"\bconst\s+" + name + r"\s*=\s*", s)
    if not m:
        raise SystemExit("%s not found in %s" % (name, path))
    return js_literal(s, m.end())


def surah_text(n):
    t = io.open(os.path.join(REPO, "js", "quran-text", "%d.js" % n), encoding="utf-8").read()
    i = t.index("QURAN_TEXT[")
    return json.loads(t[t.index("=", i) + 1: t.rindex("}") + 1])


# ---------------------------------------------------------------- rendering
# These mirror js/quran.js exactly — change one, change the other.
TAD_STRENGTH = {
    "quran":    ("The Quran", "قرآن", "t-quran"),
    "hadith":   ("Hadith — graded, see reference", "حديث — مع درجته", "t-hadith"),
    "lugha":    ("Language — from a named lexicon", "لغة — من معجمٍ مسمّى", "t-lugha"),
    "tafsir":   ("A scholar's reading — not revelation", "قول مفسّر — لا وحي", "t-tafsir"),
    "qiraah":   ("A difference in the established recitations", "اختلاف قراءات متواترة", "t-qiraah"),
    "ikhtilaf": ("The scholars differed — both views given", "خلافٌ بين أهل العلم — والقولان مذكوران", "t-ikhtilaf"),
    "note":     ("A note on coverage", "بيان عن حدود ما أُنجز", "t-note"),
}


def para(text, rtl=False):
    if not text:
        return ""
    out = []
    for p in str(text).split("\n\n"):
        p = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", p.replace("\n", "<br>"))
        out.append("<p" + (' dir="rtl"' if rtl else "") + ">" + p + "</p>")
    return "".join(out)


def badge(k):
    s = TAD_STRENGTH.get(k)
    if not s:
        return ""
    return ('<span class="tad-badge %s"><span class="en-only">%s</span>'
            '<span class="ar-only" dir="rtl">%s</span></span>' % (s[2], s[0], s[1]))


def ar_digits(n):
    return str(n).translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))


REF = re.compile(r"\((\d{1,3}):(\d{1,3})")

# A handful of verses are known by a name; the name is what people search for.
NAMED = {
    (2, 255): ("Ayat al-Kursi", "آية الكرسي"),
    (24, 35): ("the Verse of Light", "آية النور"),
    (2, 282): ("the Verse of Debt", "آية الدَّين"),
}


def tad_ref(en, ar):
    """A source line in the reader's language — the same as iitwTadRef() in
    js/quran.js (keep them together). A line with its own Arabic (refAr /
    sourceAr) is written out twice, one per language; a canonical citation
    is left to i18n.js to translate."""
    if not en:
        return ""
    if not ar:
        return '<div class="tad-ref" dir="auto">' + en + '</div>'
    return ('<div class="tad-ref en-only">' + en + '</div>'
            '<div class="tad-ref ar-only" dir="rtl">' + ar + '</div>')


def entry_html(surah, a, explained, meta, words=""):
    """words: the hard words' block, which comes straight after the plain
    sentence — the plain sentence is always the first thing."""
    h = []
    if a.get("plain"):
        h.append('<div class="tad-plain tad-plain-first">'
                 '<div class="tad-plain-label">💬 <span class="en-only">In plain words</span>'
                 '<span class="ar-only" dir="rtl">بكلامٍ بسيط</span></div>'
                 '<div class="en-only">' + para(a["plain"]) + '</div>'
                 '<div class="ar-only" dir="rtl">' + para(a.get("plainAr"), True) + '</div></div>')
    h.append(words)
    if a.get("why"):
        h.append('<div class="tad-sec"><div class="en-only">' + para(a["why"]) + '</div>'
                 '<div class="ar-only">' + para(a.get("whyAr"), True) + '</div>' +
                 tad_ref(a.get("ref"), a.get("refAr")) +
                 (badge(a["strength"]) if a.get("strength") else "") + '</div>')
    if a.get("misunderstood"):
        h.append('<div class="tad-misread">'
                 '<div class="tad-misread-label">⚠ <span class="en-only">What people get wrong here</span>'
                 '<span class="ar-only" dir="rtl">ما يُخطئ الناس فيه هنا</span></div>'
                 '<div class="en-only">' + para(a["misunderstood"]) + '</div>'
                 '<div class="ar-only" dir="rtl">' + para(a.get("misunderstoodAr"), True) + '</div></div>')
    for w in a.get("words") or []:
        head = (('<span class="en-only">' + w["w"] + '</span><span class="ar-only tad-w-concept">' + w["wAr"] + '</span>')
                if w.get("wAr") else w["w"])
        x = ('<div class="tad-word"><div class="tad-word-head"><span class="tad-w" dir="rtl">' + head + '</span>'
             '<span class="tad-translit en-only">' + w.get("t", "") + '</span></div>'
             '<div class="tad-word-body"><div class="en-only">' + para(w.get("meaning")) + '</div>'
             '<div class="ar-only">' + para(w.get("meaningAr"), True) + '</div>')
        if w.get("instead"):
            x += ('<div class="tad-instead"><div class="tad-instead-label"><span class="en-only">Why this word and not another</span>'
                  '<span class="ar-only" dir="rtl">لِمَ هذه الكلمة دون غيرها</span></div>'
                  '<div class="en-only">' + para(w["instead"]) + '</div>'
                  '<div class="ar-only">' + para(w.get("insteadAr"), True) + '</div></div>')
        x += (tad_ref(w.get("source"), w.get("sourceAr")) +
              (badge(w["strength"]) if w.get("strength") else "") + '</div></div>')
        h.append(x)
    for l in a.get("links") or []:
        x = ('<div class="tad-link"><div class="tad-link-label">🔗 <span class="en-only">Where the thought is completed</span>'
             '<span class="ar-only" dir="rtl">حيث يتمّ المعنى</span></div>')
        if l.get("ar"):
            x += '<div class="tad-link-ar" dir="rtl">' + l["ar"] + '</div>'
        if l.get("en"):
            x += '<div class="tad-link-en en-only">' + l["en"] + '</div>'
        x += ((tad_ref(l.get("ref"), l.get("refAr")) or '<div class="tad-ref" dir="auto"></div>') +
              '<div class="en-only">' + para(l.get("how")) + '</div>'
              '<div class="ar-only">' + para(l.get("howAr"), True) + '</div>')
        m = REF.search(l.get("ref", ""))
        if m:
            s2, a2 = int(m.group(1)), int(m.group(2))
            x += ('<a class="vp-linkpage" href="verse/%d-%d.html"><span class="en-only">Read its explanation →</span>'
                  '<span class="ar-only" dir="rtl">اقرأ شرحها ←</span></a>' % (s2, a2))
        h.append(x + '</div>')
    df = a.get("differ")
    if df:
        x = ('<div class="tad-differ"><div class="tad-differ-head">⚖️ <span class="en-only">' + df.get("title", "") + '</span>'
             '<span class="ar-only" dir="rtl">' + df.get("titleAr", "") + '</span></div>')
        for v in df.get("views") or []:
            x += ('<div class="tad-view"><div class="tad-who"><span class="en-only">' + v.get("who", "") + '</span>'
                  '<span class="ar-only" dir="rtl">' + v.get("whoAr", "") + '</span></div>'
                  '<div class="en-only">' + para(v.get("view")) + '</div>'
                  '<div class="ar-only">' + para(v.get("viewAr"), True) + '</div></div>')
        x += ('<div class="tad-weight"><div class="en-only">' + para(df.get("weight")) + '</div>'
              '<div class="ar-only">' + para(df.get("weightAr"), True) + '</div></div>' +
              badge(df.get("strength") or "ikhtilaf") + '</div>')
        h.append(x)
    return "".join(h)


# ---------------------------------------------------------------- ar-Raghib
# His part of the verse's box, as in the Quran reader since 22 December 2026:
# ONE explanation, the tadabbur first and his part inside the same box,
# marked 📜 (the owner: two panels "separate the two and do not deliver the
# whole meaning"). Mirrors rgVerseHtml / rgNoteHtml / rgSrcHtml /
# rgIntroSrcHtml / rgRefParts in js/raghib.js - change one, change the other.
# "Everything he wrote on this verse" is the reader's own button: the page
# loads js/raghib-index.js and js/raghib.js (RG_SCRIPTS), which fetch his
# full text on the press, exactly as in the reader. Only pages with that
# button load them.
RG_SCRIPTS = ["raghib-index.js", "raghib.js"]
RG_BOOKS = {
    "D": ("al-Dhari'a ila Makarim al-Shari'a", "الذريعة إلى مكارم الشريعة", 1390),
    "T": ("Tafsil al-Nash'atayn wa-Tahsil al-Sa'adatayn", "تفصيل النشأتين وتحصيل السعادتين", 21562),
    "M": ("al-Mufradat fi Gharib al-Quran", "المفردات في غريب القرآن", 0),
}
_RG = {}


def rg_index():
    if "index" not in _RG:
        _RG["index"] = load_const(os.path.join(REPO, "js", "raghib-index.js"), "RAGHIB_INDEX")
    return _RG["index"]


def rg_part(name):
    """js/raghib/<name>.js: `(window.RAGHIB = ...)["<name>"] = [ ...JSON... ];`"""
    key = "part:" + name
    if key not in _RG:
        t = io.open(os.path.join(REPO, "js", "raghib", name + ".js"), encoding="utf-8").read()
        i = t.index("] = [") + 4
        _RG[key] = json.loads(t[i:t.rindex("]") + 1])
    return _RG[key]


def rg_ref(ref, surahs):
    m = re.match(r"^(\d+):(\d+)(?:-(\d+))?(?:–(\d+):(\d+))?$", str(ref))
    if not m:
        en = ar = str(ref)
    else:
        s1 = surahs.get(int(m.group(1)))
        if m.group(4):
            s2 = surahs.get(int(m.group(4)))
            en = ((s1["name"] + " ") if s1 else "") + m.group(1) + ":" + m.group(2) + " – " + \
                 ((s2["name"] + " ") if s2 else "") + m.group(4) + ":" + m.group(5)
            ar = (s1["arabic"] if s1 else m.group(1)) + ": " + ar_digits(m.group(2)) + " – " + \
                 (s2["arabic"] if s2 else m.group(4)) + ": " + ar_digits(m.group(5))
        else:
            a = m.group(2) + "–" + m.group(3) if m.group(3) else m.group(2)
            en = ((s1["name"] + " ") if s1 else "") + m.group(1) + ":" + a
            ar = (s1["arabic"] if s1 else m.group(1)) + ": " + ar_digits(a)
    return '<span class="en-only">' + en + '</span><span class="ar-only" dir="rtl">' + ar + '</span>'


def rg_para(text, rtl=False):
    if not text:
        return ""
    return "".join('<p' + (' dir="rtl"' if rtl else '') + '>' + p + '</p>' for p in str(text).split("\n"))


def rg_pages(n, ar):
    """As rgPagesText in js/raghib.js: the pages a note's words sit on, as runs."""
    d = ar_digits if ar else str
    runs = []
    if n.get("pg"):
        for p in n["pg"]:
            if runs and p == runs[-1][1] + 1:
                runs[-1][1] = p
            else:
                runs.append([p, p])
    else:
        runs.append([n.get("p"), n.get("pe") or n.get("p")])
    many = len(runs) > 1 or runs[0][0] != runs[0][1]
    return many, ("، " if ar else ", ").join(d(a) if a == b else d(a) + "–" + d(b) for a, b in runs)


def rg_src(n):
    p, pe = n.get("p"), n.get("pe")
    two = bool(pe) and pe != p
    if n.get("book"):
        b = RG_BOOKS.get(n["book"], (n["book"], n["book"], 0))
        link = ''
        if n.get("sid") and b[2]:
            link = (' <a href="https://shamela.ws/book/%d/%s" target="_blank" rel="noopener">'
                    '<span class="en-only">read the page ↗</span><span class="ar-only">اقرأ الصفحة ↗</span></a>'
                    % (b[2], n["sid"]))
        many, txt = rg_pages(n, False)
        return ('<div class="rg-src">📚 <span class="en-only">Ar-Raghib al-Isfahani, <em>' + b[0] + '</em>, ' +
                ("pp. " if many else "p. ") + txt + ' (al-Maktaba al-Shamela)</span>'
                '<span class="ar-only" dir="rtl">الراغب الأصفهاني، «' + b[1] + '»، ص' +
                rg_pages(n, True)[1] + ' (المكتبة الشاملة)</span>' +
                link + '</div>')
    pages = "%s–%s" % (p, pe) if two else str(p)
    pages_ar = ar_digits(p) + "–" + ar_digits(pe) if two else ar_digits(p)
    link = ''
    if n.get("sid"):
        link = (' <a href="https://shamela.ws/book/9231/%s" target="_blank" rel="noopener">'
                '<span class="en-only">read the page ↗</span><span class="ar-only">اقرأ الصفحة ↗</span></a>' % n["sid"])
    return ('<div class="rg-src">📚 <span class="en-only">Tafsir Ar-Raghib al-Isfahani, vol. %s, %s%s'
            ' (al-Maktaba al-Shamela)</span>' % (n.get("v"), "pp. " if two else "p. ", pages) +
            '<span class="ar-only" dir="rtl">تفسير الراغب الأصفهاني، ج' + ar_digits(n.get("v")) + ' ص' + pages_ar +
            ' (المكتبة الشاملة)</span>' + link + '</div>')


def rg_note(n, surahs):
    h = '<div class="rg-note">'
    h += ('<h4 class="rg-h"><span class="en-only">' + n["h"] + '</span><span class="ar-only" dir="rtl">' +
          n["hAr"] + '</span></h4>')
    h += ('<div class="rg-said" dir="rtl" lang="ar"><div class="rg-label"><span class="en-only">In his own words '
          '(Arabic)</span><span class="ar-only">قال الراغب</span></div><p>' +
          str(n["said"]).replace(" ... ", " … ") + '</p></div>')
    h += ('<div class="rg-plain"><div class="rg-label">💬 <span class="en-only">What he is saying, in plain words'
          '</span><span class="ar-only">المعنى بكلامٍ بسيط</span></div>'
          '<div class="en-only">' + rg_para(n.get("en")) + '</div>'
          '<div class="ar-only" dir="rtl">' + rg_para(n.get("ar"), True) + '</div></div>')
    if n.get("links"):
        h += ('<div class="rg-links"><div class="rg-label">🔗 <span class="en-only">The verses he connects it with'
              '</span><span class="ar-only">الآيات التي ربطها بها</span></div>')
        for l in n["links"]:
            h += ('<div class="rg-link"><div class="rg-link-q" dir="rtl" lang="ar">' + l["q"] + '</div>'
                  '<div class="rg-link-ref">' + rg_ref(l["ref"], surahs) + '</div>' +
                  ('<div class="rg-link-why en-only">' + l["en"] + '</div>' if l.get("en") else "") +
                  ('<div class="rg-link-why ar-only" dir="rtl">' + l["ar"] + '</div>' if l.get("ar") else "") +
                  '</div>')
        h += '</div>'
    return h + rg_src(n) + '</div>'


def rg_verse_html(sn, n, surahs):
    """His part of verse sn:n, or "" where he has nothing on it."""
    idx = rg_index().get(str(sn))
    if not idx:
        return ""
    notes = []
    for part in (idx.get("notes") or {}).get("parts") or []:
        if part[2] <= n <= part[3]:
            notes = [x for x in rg_part(part[0]) if x["a"][0] <= n <= x["a"][1]]
    chunk = any(n in c[2] for c in idx.get("full") or [])
    none = sn <= 5 and not notes and not chunk
    if not notes and not chunk and not none:
        return ""
    h = '<div class="rg-ayah" data-rg="%d">' % n
    h += ('<div class="rg-ayah-head">📜 <span class="en-only">Ar-Raghib al-Isfahani\'s explanation of this verse'
          '</span><span class="ar-only" dir="rtl">شرح الراغب الأصفهاني لهذه الآية</span></div>')
    h += "".join(rg_note(x, surahs) for x in notes)
    if chunk:
        h += ('<button type="button" class="rg-full-btn" onclick="iitwRaghibFull(this,%d,%d)">📖 '
              '<span class="en-only">%s (Arabic)</span><span class="ar-only" dir="rtl">%s</span></button>'
              '<div class="rg-full" hidden></div>'
              % (sn, n, "Everything he wrote on this verse" if notes else "Read what he wrote on this verse",
                 "كلّ ما كتبه على هذه الآية" if notes else "اقرأ ما كتبه على هذه الآية"))
    elif none:
        h += ('<div class="rg-none"><span class="en-only">Nothing of Ar-Raghib\'s commentary on this verse survives '
              'in the printed text of his tafsir.</span><span class="ar-only" dir="rtl">لم يصلنا من كلام الراغب على '
              'هذه الآية شيءٌ في النصّ المطبوع من تفسيره.</span></div>')
    return h + '</div>'


def plain_text(s, limit):
    s = re.sub(r"<[^>]+>|\*\*", "", s or "").replace("\n", " ").strip()
    s = re.sub(r"\s+", " ", s)
    if len(s) <= limit:
        return s
    return s[:limit].rsplit(" ", 1)[0].rstrip(",;:—-") + "…"


# ---------------------------------------------------------------- the life guide
# The Quran in Your Life (js/life/, built by build-life-pages.py) holds 856
# verses, each with how to live it. The owner asked (28 November 2026) that a
# verse lead to it — "if this verse talks about this... put a button... go
# straight away to that page". So every verse page whose verse is in the guide
# shows its "Live it" note and a link to the card, and the Quran reader's 🌱
# button reads the same notes from js/life-index.js, which build-life-pages.py
# writes from life_links() below. It is read here and not imported from that
# builder, because that builder imports this file.
LIFE_DIR = os.path.join(REPO, "js", "life")
LIFE_Q = re.compile(r"\{q (\d{1,3}):(\d{1,3})(?: (\d{1,3})-(\d{1,3}) ([^\s{}]+))?\}")
LIFE_REF = re.compile(r"\s*(\d{1,3}):(\d{1,3})(?:\s*-\s*(\d{1,3}))?\s*")


def life_entry(path, key):
    """The object assigned in  (window.LIFE = window.LIFE || {})["key"] = {...}"""
    s = io.open(path, encoding="utf-8").read()
    m = re.search(r'\[\s*"%s"\s*\]\s*=\s*' % re.escape(key), s)
    if not m:
        raise SystemExit('%s: no ["%s"] = {...} in it' % (path, key))
    return js_literal(s, m.end())


_life_text = {}


def life_html(t):
    """A card's note as HTML: escaped, **bold**, and each {q s:a i-j word} cut
    from the Mushaf's own text in its own face — the cut the life pages make
    (build-life-pages.py checks each marker's word; this only renders)."""
    def cut(m):
        n = int(m.group(1))
        if n not in _life_text:
            _life_text[n] = surah_text(n)
        w = _life_text[n]["a"][int(m.group(2)) - 1].replace(" ", " ").strip().split()
        if m.group(3):
            w = w[int(m.group(3)): int(m.group(4)) + 1]
        return '<span class="q-hafs">﴿' + " ".join(w) + "﴾</span>"
    t = html.escape(t or "", quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    return LIFE_Q.sub(cut, t).replace("\n\n", "<br><br>").replace("\n", "<br>")


def life_links():
    """(surah, verse) -> the guide's cards that hold that verse, in the guide's
    own order. A card is a dict: sec, icon, title, titleAr (escaped), s, a1,
    a2, anchor (its id on life/<sec>.html) and live, liveAr (HTML)."""
    if not os.path.isdir(LIFE_DIR):
        return {}
    index = life_entry(os.path.join(LIFE_DIR, "_index.js"), "_index")
    out = {}
    for part in index["parts"]:
        for sid in part["sections"]:
            path = os.path.join(LIFE_DIR, sid + ".js")
            if not os.path.exists(path):
                continue    # a section still being written: the life build refuses to publish it
            sec = life_entry(path, sid)
            for it in sec["items"]:
                m = LIFE_REF.fullmatch(it["v"])
                if not m:
                    raise SystemExit("js/life/%s.js: not a verse reference: %r" % (sid, it["v"]))
                s, a1 = int(m.group(1)), int(m.group(2))
                a2 = int(m.group(3)) if m.group(3) else a1
                card = dict(sec=sid, icon=sec.get("icon", ""), title=html.escape(sec["title"], quote=False),
                            titleAr=html.escape(sec["titleAr"], quote=False), s=s, a1=a1, a2=a2,
                            anchor="v-%d-%d" % (s, a1), live=life_html(it["live"]), liveAr=life_html(it["liveAr"]),
                            ex=life_html((it.get("ex") or [""])[0]), exAr=life_html((it.get("exAr") or [""])[0]))
                for a in range(a1, a2 + 1):
                    out.setdefault((s, a), []).append(card)
    return out


# ---------------------------------------------------------------- the parts every verse has
# js/explain/<ar|en>/<surah>.js, written by tools/build-explain.py (run it
# first): the same parts the reader's 🧠 box shows (js/explain.js), in the same
# words. Keep the two together.
XP_BOOKS = {"k": ("Ibn Kathir", "ابن كثير"), "s": ("ash-Shanqiti", "الشنقيطي"),
            "w": ("Tantawi", "طنطاوي"), "b": ("al-Baghawi", "البغوي")}
_xp = {}


def xp(lang, s):
    if (lang, s) not in _xp:
        t = io.open(os.path.join(REPO, "js", "explain", lang, "%d.js" % s), encoding="utf-8").read()
        _xp[lang, s] = json.loads(t[t.index("]=", t.rindex("EXPLAIN")) + 2: t.rindex("}") + 1])
    return _xp[lang, s]


def xp_words(s, n):
    """the hard words, word for word from QuranEnc.com, on the Arabic page"""
    t = (xp("ar", s).get("w") or {}).get(str(n))
    if not t:
        return ""
    rows = []
    for l in t.split("\n"):
        if l.strip():
            w, c, m = l.partition(":")
            rows.append("<li><b>%s</b>:%s</li>" % (html.escape(w, quote=False), html.escape(m, quote=False)) if c
                        else "<li>%s</li>" % html.escape(l, quote=False))
    return ('<div class="xp ar-only" dir="rtl" lang="ar"><div class="xp-sec xp-words"><div class="xp-label">📚 معاني الكلمات</div>'
            '<ul>%s</ul><div class="xp-src">بنصّها من <a href="https://quranenc.com/ar/browse/arabic_seraj/%d" target="_blank" '
            'rel="noopener">موسوعة القرآن الكريم QuranEnc.com</a>، الإصدار ١٫٠٫١</div></div></div>' % ("".join(rows), s))


def told(lang, s):
    """what each verse of the surah says, in simple words: [0, verse 1, verse 2 …]
    (tools/explain/simple/), or None for a surah that is not told yet"""
    return xp(lang, s).get("p")


def told_parts(lang, s, n, label=True, once=False):
    """What the verse says, the story behind it and an example from the day:
    saysHtml, storyHtml and dayHtml in js/explain.js, in the same words. once: on
    a surah's page a story stands under the first of its verses and an example
    under the last, not under each."""
    x, ar = xp(lang, s), lang == "ar"
    num = ar_digits if ar else str
    says = '<div class="xp-label">💬 %s</div>' % ("ماذا تقول الآية بكلامٍ بسيط" if ar else "What this verse says, in simple words")
    h = '<div class="xp-sec xp-says">%s<p>%s</p></div>' % (says if label else "", x["p"][n])
    for a, b, text, source, kind in x.get("y") or []:
        if not a <= n <= b or once and n != a:
            continue
        name = (("💡 معلومةٌ تساعدك" if ar else "💡 Good to know") if kind else
                (("📖 القصّة وراء الآيات %s–%s" if ar else "📖 The story behind verses %s–%s") % (num(a), num(b)) if b > a else
                 ("📖 القصّة وراء الآية" if ar else "📖 The story behind this verse")))
        h += ('<div class="xp-sec xp-story"><div class="xp-label">%s</div><p>%s</p><div class="tad-ref">%s</div></div>'
              % (name, text, source))
    for a, b, when, wrong, right in x.get("x") or []:
        if not a <= n <= b or once and n != b:
            continue
        h += ('<div class="xp-sec xp-day"><div class="xp-label">☀️ %s</div><p>%s</p><p class="xp-no"><b>❌ %s</b> %s</p>'
              '<p class="xp-yes"><b>✅ %s</b> %s</p></div>'
              % ("مثالٌ من يومك" if ar else "An example from your day", when, "الخطأ:" if ar else "Wrong:", wrong,
                 "الصواب:" if ar else "Right:", right))
    return ('<div class="xp ar-only" dir="rtl" lang="ar">%s</div>' if ar else '<div class="xp en-only">%s</div>') % h


def near_html(lang, s, n):
    """the verse before and the verse after, in simple words (nearHtml in js/explain.js)"""
    p, ar = told(lang, s), lang == "ar"
    rows = "".join('<p><b><a href="verse/%d-%d.html">%s %s</a>:</b> %s</p>'
                   % (s, v, ("قبلها، الآية" if v < n else "بعدها، الآية") if ar else ("Before it, verse" if v < n else "After it, verse"),
                      ar_digits(v) if ar else v, p[v]) for v in (n - 1, n + 1) if 1 <= v < len(p))
    if not rows:
        return ""
    return (('<div class="xp ar-only" dir="rtl" lang="ar">%s</div>' if ar else '<div class="xp en-only">%s</div>')
            % ('<details class="xp-sec xp-near"><summary>↕ %s</summary>%s</details>'
               % ("الآية التي قبلها والتي بعدها، بكلامٍ بسيط" if ar else "The verse before it and the one after it, in simple words", rows)))


def told_html(s, n):
    """The first thing on the page of a verse whose surah is told in simple
    words. THE OWNER, 30 December 2026, on 4:77-78: "I tried to understand, and I
    did not… it says what it wants from the whole passage, but not what this
    verse says\"."""
    if not told("en", s):
        return ""
    return ('<section class="vp-told"><h2><span class="en-only">💬 What verse %d says, in simple words</span>'
            '<span class="ar-only" dir="rtl">💬 ماذا تقول الآية %s بكلامٍ بسيط</span></h2>%s</section>\n'
            % (n, ar_digits(n), "".join(told_parts(l, s, n, label=False) for l in ("en", "ar"))))


def ask_block(cards, n, s):
    """What the verse asks, after what it says: the reader's own 🌱 part
    (askHtml in js/explain.js), with the way to its cards in the life guide."""
    en, ar = ask_of("en", s, n), ask_of("ar", s, n)
    if not cards and not en:
        return ""
    h = ['<aside class="vp-life" aria-labelledby="vp-life-h">',
         '<h2 class="vp-life-h" id="vp-life-h"><span class="en-only">🌱 What this verse asks of you</span>'
         '<span class="ar-only" dir="rtl">🌱 ماذا تطلب منك الآية</span></h2><div class="vp-life-card">']
    if en:
        if en[1] > en[0]:
            h.append('<p class="vp-life-range"><span class="en-only">Read with verses %d–%d, as one passage.</span>'
                     '<span class="ar-only" dir="rtl">تُقرأ مع الآيات %s–%s مقطعًا واحدًا.</span></p>'
                     % (en[0], en[1], ar_digits(en[0]), ar_digits(en[1])))
        own = any(r[0] <= n <= r[1] for r in xp("en", s).get("x") or [])      # its example is above, with the wrong and the right
        ex = lambda r, t: '<p class="xp-ex"><b>%s</b> %s</p>' % (t, r[3]) if len(r) > 3 and r[3] and not own else ""
        h.append('<div class="en-only"><p>%s</p>%s</div><div class="ar-only" dir="rtl"><p>%s</p>%s</div>'
                 % (en[2], ex(en, "For example:"), ar[2], ex(ar, "مثال:")))
    for c in cards or []:
        h.append('<a class="btn btn-primary vp-life-more" href="life/%s.html#%s"><span class="en-only">More examples, and hadith: %s →</span>'
                 '<span class="ar-only" dir="rtl">أمثلةٌ وأحاديث أكثر: %s ←</span></a> ' % (c["sec"], c["anchor"], c["title"], c["titleAr"]))
    h.append("</div></aside>\n")
    return "".join(h)


def verse_href(ref):
    """'24:30-31' -> the page of its first verse"""
    return "verse/%s.html" % ref.split("-")[0].replace(":", "-")


def xp_notes(s, n):
    """the translator's notes, on the English page (noteHtml in js/explain.js)"""
    t = (xp("en", s).get("n") or {}).get(str(n))
    if not t:
        return ""
    ps = lambda x: "".join("<p>%s</p>" % html.escape(p, quote=False) for p in x.split("\n") if p.strip())
    return ('<div class="xp en-only"><div class="xp-sec xp-note"><div class="xp-label">📝 A translator’s notes on this verse</div>'
            '<div class="xp-note-verse">%s</div>%s<div class="xp-src">Abdullah Hasan Yaqoub’s translation and notes, word for word '
            'from <a href="https://quranenc.com/en/browse/english_yacob/%d" target="_blank" rel="noopener">QuranEnc.com</a>, '
            'version 1.0.2</div></div></div>' % (ps(t[0]), ps(t[1]), s))


_muy = {}


def muyassar(s):
    """js/muyassar/<surah>.js: one meaning per verse, or the same one on each
    verse of a group the Muyassar explains together."""
    if s not in _muy:
        t = io.open(os.path.join(REPO, "js", "muyassar", "%d.js" % s), encoding="utf-8").read()
        _muy[s] = json.loads(t[t.index("] = [") + 4: t.rindex("]") + 1])
    return _muy[s]


def muy_group(s, n):
    """the verses that share verse n's meaning, as iitwMuyGroup in js/quran.js"""
    m = muyassar(s)
    i = j = n
    while i > 1 and m[i - 2] == m[n - 1]:
        i -= 1
    while j < len(m) and m[j] == m[n - 1]:
        j += 1
    return i, j


MUY_SRC = ('<div class="xp-src">من «التفسير الميسّر»، الصادر عن مجمع الملك فهد لطباعة المصحف الشريف، بنصّه من '
           '<a href="https://quranenc.com/ar/browse/arabic_moyassar/%d" target="_blank" rel="noopener">موسوعة القرآن الكريم '
           'QuranEnc.com</a>، الإصدار ١٫٠٫١</div>')


def meaning_html(s, n, en):
    """what the verse says, as published: Saheeh International in English, the
    Muyassar in Arabic -> (English, Arabic)"""
    i, j = muy_group(s, n)
    label = "المعنى" if i == j else "معنى الآيات %s–%s معًا" % (ar_digits(i), ar_digits(j))
    if told("ar", s):
        label += " في «التفسير الميسّر»"
    return ((('<p class="vp-en en-only">“%s”<span class="vp-src">Translation of the meaning: Saheeh International</span></p>\n' % en)
             if en else ""),
            '<div class="vp-mean ar-only" dir="rtl" lang="ar"><p><b>%s:</b> %s</p>%s</div>\n'
            % (label, html.escape(muyassar(s)[n - 1], quote=False), MUY_SRC % s))


def xp_ties(s, n, entry, surahs):
    """the verses that explain it, but not one the entry already quotes"""
    has = {m.group(1) for l in (entry or {}).get("links") or [] for m in [re.search(r"(\d+:\d+)", l.get("ref") or "")] if m}
    out = []
    for i, lang in enumerate(("en", "ar")):
        rows = [r for r in (xp(lang, s).get("r") or {}).get(str(n)) or [] if r[0].split("-")[0] not in has]
        if not rows:
            return ""
        h = ""
        for r in rows:
            y, v = r[0].split(":")
            by = [XP_BOOKS[k][i] for k in r[1]]
            if lang == "ar":
                h += ('<div class="xp-tie"><div class="xp-tie-ar" dir="rtl"><span class="q-hafs">﴿%s﴾</span></div>'
                      '<div class="tad-ref"><a href="%s">سورة %s (%s:%s)</a></div><div class="xp-by">استشهد بها هنا: %s</div></div>'
                      % (r[2], verse_href(r[0]), surahs[int(y)]["arabic"], ar_digits(y), ar_digits(v), "، و".join(by)))
            else:
                h += ('<div class="xp-tie"><div class="xp-tie-en">“%s”</div><div class="tad-ref"><a href="%s">Surah %s (%s)</a></div>'
                      '<div class="xp-by">Quoted here by %s</div></div>'
                      % (html.escape(r[2], quote=False), verse_href(r[0]), surahs[int(y)]["name"], r[0], " and ".join(by)))
        label = (("Verses that explain this one" if len(rows) > 1 else "A verse that explains this one") if lang == "en"
                 else ("آياتٌ تشرح هذه الآية" if len(rows) > 1 else "آيةٌ تشرح هذه الآية"))
        out.append('<div class="xp %s-only"%s><div class="xp-sec xp-ties"><div class="xp-label">🔗 %s</div>%s</div></div>'
                   % (lang, ' dir="rtl" lang="ar"' if lang == "ar" else "", label, h))
    return "".join(out)


def ask_of(lang, s, n):
    return next((r for r in xp(lang, s).get("a") or [] if r[0] <= n <= r[1]), None)


def life_block(cards, n, s):
    """The verse page's "What this verse asks of you" box: each life card's
    note with its first example, and the way to the card itself, where its
    other examples and hadith are — or, for a verse the life guide does not
    hold, the note written for it (tools/explain/asks/)."""
    en, ar = ask_of("en", s, n), ask_of("ar", s, n)
    if not cards and not en:
        return ""
    h = ['<aside class="vp-life" aria-labelledby="vp-life-h">',
         '<h2 class="vp-life-h" id="vp-life-h"><span class="en-only">🌱 What this verse asks of you</span>'
         '<span class="ar-only" dir="rtl">🌱 ماذا تطلب منك الآية</span></h2>']
    ex = lambda x, t: ('<p class="xp-ex"><b>%s</b> %s</p>' % (t, x)) if x else ""
    if not cards:
        joint = ('<p class="vp-life-range"><span class="en-only">Read with verses %d–%d, as one passage.</span>'
                 '<span class="ar-only" dir="rtl">تُقرأ مع الآيات %s–%s مقطعًا واحدًا.</span></p>'
                 % (en[0], en[1], ar_digits(en[0]), ar_digits(en[1]))) if en[1] > en[0] else ""
        h.append('<div class="vp-life-card">%s<div class="en-only"><p>%s</p>%s</div><div class="ar-only" dir="rtl"><p>%s</p>%s</div></div>'
                 % (joint, en[2], ex(en[3] if len(en) > 3 else "", "For example:"), ar[2], ex(ar[3] if len(ar) > 3 else "", "مثال:")))
    for c in cards or []:
        joint = ""
        if c["a2"] > c["a1"]:
            joint = ('<p class="vp-life-range"><span class="en-only">Read with verses %d–%d, as one passage.</span>'
                     '<span class="ar-only" dir="rtl">تُقرأ مع الآيات %s–%s مقطعًا واحدًا.</span></p>'
                     % (c["a1"], c["a2"], ar_digits(c["a1"]), ar_digits(c["a2"])))
        h.append('<div class="vp-life-card">'
                 '<p class="vp-life-sec"><span class="en-only">%s From <a href="life/%s.html">%s</a></span>'
                 '<span class="ar-only" dir="rtl">%s من باب <a href="life/%s.html">%s</a></span></p>%s'
                 '<div class="en-only"><p>%s</p>%s</div><div class="ar-only" dir="rtl"><p>%s</p>%s</div>'
                 '<a class="btn btn-primary vp-life-more" href="life/%s.html#%s">'
                 '<span class="en-only">Examples, hadith and more →</span>'
                 '<span class="ar-only" dir="rtl">أمثلة وأحاديث والمزيد ←</span></a></div>'
                 % (c["icon"], c["sec"], c["title"], c["icon"], c["sec"], c["titleAr"], joint,
                    c["live"], ex(c["ex"], "For example:"), c["liveAr"], ex(c["exAr"], "مثال:"), c["sec"], c["anchor"]))
    h.append("</aside>\n")
    return "".join(h)


# ---------------------------------------------------------------- the page shell
def shell():
    """Head, header and footer of verify.html, re-pointed for a page one
    folder down. Everything else about the site comes along unchanged."""
    s = io.open(os.path.join(REPO, "verify.html"), encoding="utf-8").read()
    head = arpages.strip(s[:s.index("</head>")])
    head = re.sub(r"<title>.*?</title>", "<title>@@TITLE@@</title>", head, flags=re.S)
    head = re.sub(r'<meta name="description" content="[^"]*"\s*/?>',
                  '<meta name="description" content="@@DESC@@" />', head)
    head = re.sub(r'<link rel="canonical" href="[^"]*"\s*/?>',
                  '<link rel="canonical" href="@@URL@@" />', head)
    head = re.sub(r'(<meta property="og:title" content=")[^"]*', r"\1@@TITLE@@", head)
    head = re.sub(r'(<meta property="og:description" content=")[^"]*', r"\1@@DESC@@", head)
    head = re.sub(r'(<meta property="og:url" content=")[^"]*', r"\1@@URL@@", head)
    head = re.sub(r'(<meta name="twitter:title" content=")[^"]*', r"\1@@TITLE@@", head)
    head = re.sub(r'(<meta name="twitter:description" content=")[^"]*', r"\1@@DESC@@", head)
    head = head.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n  <base href="../" />', 1)
    assert "<base href" in head, "verify.html's head changed shape; update shell()"
    # The hreflang links to the Arabic twin, and the twin's Arabic title and
    # description (tools/arpages.py reads them to write ar/<page>).
    head = head.replace('<link rel="canonical" href="@@URL@@" />',
                        '<link rel="canonical" href="@@URL@@" />\n  @@TWINS@@', 1)
    head = head.replace('<meta name="description" content="@@DESC@@" />',
                        '<meta name="description" content="@@DESC@@" />\n  @@HINTS@@', 1)
    assert "@@TWINS@@" in head and "@@HINTS@@" in head, "verify.html's head changed shape; update shell()"
    header = s[s.index("<header"):s.index("</header>") + 9]
    footer = s[s.index("<footer"):s.index("</footer>") + 9]
    stamp = re.search(r'css/style\.css\?v=(\d+)', s).group(1)
    return head, header, footer, stamp


# reciters.js + listen.js: the "Listen" under the verse. After main.js
# (listen.js says its failures through iitwSay), before i18n.js (which fires
# "iitw-lang", on which listen.js rebuilds the reciter names).
# surah-names.js: BEFORE i18n.js, which reads it to translate "Surah X".
_asset = {}


def asset(path):
    """css/style.css?h=<hash>: the file named by what is in it. Line endings
    are normalised, so every checkout names it alike."""
    if path not in _asset:
        raw = io.open(os.path.join(REPO, path), "rb").read().replace(b"\r\n", b"\n")
        _asset[path] = path + "?h=" + hashlib.md5(raw).hexdigest()[:10]
    return _asset[path]


CLOSE = {}


def only(s, drop):
    """s without its elements of the other language: class "ar-only" on the
    English page, "en-only" on the Arabic one. Nothing else is touched."""
    out, pos, seek = [], 0, 0
    mine = re.compile(r'<([a-zA-Z][a-zA-Z0-9]*)[^<>]*?\sclass="[^"]*(?<![\w-])%s(?![\w-])[^"]*"[^<>]*>' % drop)
    while True:
        k = s.find(drop, seek)
        if k < 0:
            break
        m = mine.match(s, s.rfind("<", 0, k))
        if not m or m.end() <= k:           # the words, not a class
            seek = k + len(drop)
            continue
        out.append(s[pos:m.start()])
        name, depth = m.group(1).lower(), 1
        if name not in CLOSE:
            CLOSE[name] = re.compile(r"<(/?)%s(?=[\s>/])" % name, re.I)
        for c in CLOSE[name].finditer(s, m.end()):
            depth += -1 if c.group(1) else 1
            if not depth:
                break
        if depth:
            raise SystemExit("only(%s): <%s> is never closed" % (drop, name))
        pos = seek = s.index(">", c.end()) + 1
    out.append(s[pos:])
    return "".join(out)


HEAD_NOISE = re.compile(r"\n?[ \t]*<!--.*?-->|/\*.*?\*/\s*", re.S)


# The words a mould is filled with; none can occur in a real page.
MOULD = dict(rel="dir/@PATH@.html", title="@TITLE.EN@", desc="@DESC.EN@", title_ar="عنوانٌ@هنا", desc_ar="وصفٌ@هنا", ld="@LD@", body="@BODY@")


ROOT_REL = "@PATH@.html"        # a page that is not in a folder: topics.html, life.html


def mould(head, header, footer, stamp, scripts, ctx, rel=None):
    """A page's two addresses, finished but for its own words: the English and,
    through tools/arpages.py, its Arabic twin; one language in each. rel is
    ROOT_REL for a page of the site's root (head without its <base>)."""
    m = dict(MOULD, rel=rel or MOULD["rel"])
    src = page(m["title"], m["desc"], SITE + m["rel"], header, footer, head, m["body"], stamp, m["rel"],
               '  <script type="application/ld+json">%s</script>\n' % m["ld"], scripts_list=scripts,
               title_ar=m["title_ar"], desc_ar=m["desc_ar"], by_content=True)
    return two_addresses(src, m["rel"], ctx)


def two_addresses(src, rel, ctx):
    """A finished page that holds both languages -> [the English address, the
    Arabic one], each with its own language alone. A search engine reads what
    is written, not what is hidden: a page with both languages in it, one of
    them hidden, is half a page in the wrong language to it."""
    out = []
    for t, drop in ((arpages.HINT_RE.sub("", src), "ar-only"), (arpages.arabic(src, rel, ctx), "en-only")):
        i = t.index("</head>")
        out.append(HEAD_NOISE.sub("", t[:i]) + only(t[i:], drop))
    return out


def each_language(files):
    """{path: page with both languages} -> {path: English, ar/path: Arabic},
    for the builders of life/ and miracles/, whose pages are not poured into a
    mould (30 December 2026: until then those pages carried both languages)."""
    ctx = {"pages": set(arpages.twins()) | set(files), "SURAH_AR": {},
           "AR": load_const(os.path.join(REPO, "js", "i18n.js"), "AR")}
    out = {}
    for rel, src in files.items():
        out[rel], out["ar/" + rel] = two_addresses(src, rel, ctx)
    return out


def stale_files(files, folders):
    """pages in these folders (and under ar/) that no builder writes any more"""
    out = []
    for d in [x + f for f in folders for x in ("", "ar/")]:
        p = os.path.join(REPO, d)
        out += [d + "/" + f for f in (sorted(os.listdir(p)) if os.path.isdir(p) else [])
                if f.endswith(".html") and d + "/" + f not in files]
    return out


def fill(form, rel, title, desc, ld, body, arabic=False, root=False):
    m = dict(MOULD, rel=ROOT_REL) if root else MOULD
    # the mould was made before the page had a name: its sisters in the ten
    # other languages (a surah explained there) are named here
    sisters = arpages.lang_twins(rel)
    if sisters:
        last = '<link rel="alternate" hreflang="x-default"'
        form = form.replace(last, "".join('<link rel="alternate" hreflang="%s" href="%s" />\n  ' % x for x in sisters) + last, 1)
    return (form.replace(m["title_ar" if arabic else "title"], html.escape(title, quote=True))
                .replace(m["desc_ar" if arabic else "desc"], html.escape(desc, quote=True))
                .replace(m["rel"], rel).replace(m["ld"], ld).replace(m["body"], body))


def crumbs_json(trail):
    return json.dumps({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        dict({"@type": "ListItem", "position": i, "name": name}, **({"item": url} if url else {}))
        for i, (name, url) in enumerate(trail, 1)]}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


SCRIPTS = ["share.js", "main.js", "reciters.js", "listen.js", "reading.js", "nav.js",
           "surah-names.js", "i18n.js"]

# Hear the verse (js/listen.js). Hidden by CSS until listen.js has filled the
# reciter list and marked it ready, so a reader never sees a button that
# does nothing.
LISTEN = ('<div class="vp-listen" data-surah="%d" data-ayah="%d">'
          '<button type="button" class="vp-listen-btn"><span aria-hidden="true">▶</span> '
          '<span class="en-only">Listen</span><span class="ar-only" dir="rtl">استمع</span></button>'
          '<label class="vp-reciter"><span class="en-only">Reciter</span><span class="ar-only" dir="rtl">القارئ</span> '
          '<select class="vp-reciter-pick" aria-label="Reciter"></select></label>'
          '<p class="vp-listen-msg" role="status" hidden></p></div>\n')


def crumbs_ld(trail):
    """A schema.org BreadcrumbList for Google: trail is [(name, url), ...],
    the last item (this page) with url None. Written into the page's head."""
    items = []
    for i, (name, url) in enumerate(trail, 1):
        it = {"@type": "ListItem", "position": i, "name": name}
        if url:
            it["item"] = url
        items.append(it)
    data = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items}
    return ('  <script type="application/ld+json">%s</script>\n'
            % json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/"))


def page(title, desc, url, header, footer, head, body, stamp, self_path, ld="", scripts_list=None,
         title_ar=None, desc_ar=None, by_content=False, crumb_ar=None):
    """title/desc are the English page's; title_ar/desc_ar its Arabic twin's
    (ar/<self_path>, written by tools/arpages.py from the hint tags); crumb_ar
    is the page's short Arabic name for the twin's breadcrumb."""
    if not (title_ar and desc_ar):
        raise SystemExit(self_path + ": no Arabic title/description for its Arabic twin")
    foot = footer.replace('href="#feedback"', 'href="%s#feedback"' % self_path)
    if by_content:      # see "NO VERSION STAMP IN THEM" at the top
        head = re.sub(r"css/style\.css\?v=\d+", asset("css/style.css"), head)
        scripts = '  <script src="js/stamp.js"></script>\n' + "".join(
            '  <script src="%s"></script>\n' % asset("js/" + j) for j in (scripts_list or SCRIPTS))
    else:
        scripts = "".join('  <script src="js/%s?v=%s"></script>\n' % (j, stamp) for j in (scripts_list or SCRIPTS))
    out = (head.replace("@@TITLE@@", html.escape(title, quote=True))
               .replace("@@DESC@@", html.escape(desc, quote=True))
               .replace("@@URL@@", url)
               .replace("@@TWINS@@", arpages.twin_block(self_path))
               .replace("@@HINTS@@", arpages.hints(title_ar, desc_ar, crumb_ar)) + ld +
           "</head>\n<body>\n" + header + "\n" + body + "\n" + foot + "\n" + scripts +
           "</body>\n</html>\n")
    return out


# ---------------------------------------------------------------- titles and descriptions
# The verse's first words as people type them, in the Arabic title: Google
# Search Console (29 December 2026) showed readers searching by the words of a
# verse and by its number, so the title carries both.
_plain = {}
YA = re.compile(r"(?<![\u0621-\u064a])(و?يا)(?!بس|سين)([\u0621-\u064a]{2,})")
# never the last word of a cut opening: a verse stopped on one of these says
# nothing, or says something else
WEAK = set("من في على إلى عن أن إن ما لا إلا لم لن أو ثم قد لو ألا بل هل يا ويا كل ذا الذين الذي التي وما ولا فلا وإن "
           "فإن وإذا إذا إذ وإذ كما حتى ولو أم بين مع عند غير بعد قبل وهو هو هم وهم كان كانوا وكان ليس إنا إنما وأن "
           "ولكن لكن وقد ولقد لقد فإذا فلما ولما لما وعلى وفي ومن فمن كانت والذين والذي أيها له لهم لكم به بها فيها "
           "فيه منه منها عليه عليهم عليكم هذا هذه ذلك تلك الله ويل فويل".split())


def spelled(s, n):
    if not _plain:
        for l in io.open(os.path.join(REPO, "tools", "explain", "plain-spelling.txt"), encoding="utf-8"):
            if not l.startswith("#"):
                k, t = l.rstrip("\r\n").split("\t")
                _plain[tuple(int(x) for x in k.split(":"))] = YA.sub(r"\1 \2", t)
    return _plain[s, n]


def opening(s, n, limit):
    words, out = spelled(s, n).split(), []
    for w in words:
        if out and len(" ".join(out + [w])) > limit:
            break
        out.append(w)
    while len(out) < len(words) and len(out) > 2 and out[-1] in WEAK:
        out.pop()
    return " ".join(out) + ("…" if len(out) < len(words) else "")


def verse_titles(meta, s, n):
    name = NAMED.get((s, n))
    a = ar_digits(n)
    if name:
        return ("%s (Quran %d:%d): meaning in simple words" % (name[0][0].upper() + name[0][1:], s, n),
                "تفسير %s — سورة %s، الآية %s: «%s»" % (name[1], meta["arabic"], a, opening(s, n, 30)))
    return ("Quran %d:%d — Surah %s, Ayah %d: meaning in simple words" % (s, n, meta["name"], n),
            "تفسير «%s» — سورة %s، الآية %s" % (opening(s, n, 38), meta["arabic"], a))


def verse_descs(meta, s, n, en, entry, asks):
    """our own words, each page's its own: the plain sentence where there is
    one, else the verse's opening and what it asks"""
    if told("en", s):
        out = []
        for lang, head in (("en", "Quran %d:%d in simple words: " % (s, n)),
                           ("ar", "الآية %s من سورة %s بكلامٍ بسيط: " % (ar_digits(n), meta["arabic"]))):
            p, k = told(lang, s), n + 1
            t = p[n]
            while len(t) < 100 and k < len(p):          # a short verse, with the ones after it
                t, k = t + " " + p[k], k + 1
            out.append(plain_text(html.unescape(head + t), 158))
        return tuple(out)
    if entry and entry.get("plain") and entry.get("plainAr"):
        return plain_text(entry["plain"], 155), plain_text(entry["plainAr"], 155)
    first = "“%s” — " % plain_text(en, 62) if en else ""
    if asks:
        return (plain_text(first + asks[0][2], 158), plain_text("«%s»: %s" % (opening(s, n, 40), asks[1][2]), 158))
    return (plain_text(first + "its meaning in simple words, the verses that explain it, and how to read it today.", 158),
            "معنى الآية %s من سورة %s بكلامٍ بسيط، ومعاني كلماتها الصعبة، والآيات التي تشرحها." % (ar_digits(n), meta["arabic"]))


def under_entry(ayat, n):
    """The verse a passage's entry stands on, when the tadabbur explains verse
    n inside it (entryOf in js/explain.js)."""
    if any(e["n"] == n for e in ayat):
        return 0
    return next((e["n"] for e in reversed(ayat)
                 if e["n"] < n < e["n"] + len(str(e.get("ar") or "").split(" • "))), 0)


# ---------------------------------------------------------------- the verse page
def miracle_links():
    """(surah, verse) -> the cards of js/miracles.js about it, whose pages are
    miracles/<slug>.html (tools/build-miracle-pages.py)."""
    out = {}
    for s, cards in load_const(os.path.join(REPO, "js", "miracles.js"), "MIRACLES").items():
        for c in cards:
            r = c["v"].split(":")[1].split("-")
            for a in range(int(r[0]), int(r[-1]) + 1):
                out.setdefault((int(s), a), []).append(c)
    return out


def miracle_html(cards):
    """One line under the explanation; the same words as mirHtml in js/explain.js."""
    out = ""
    for c in cards:
        no = c["grade"] == "not-established"
        out += ('<p class="vp-miracle">🔬 <span class="en-only">%s <a href="miracles/%s.html">%s →</a></span>'
                '<span class="ar-only" dir="rtl">%s <a href="miracles/%s.html">%s ←</a></span></p>\n'
                % ("What people say about this verse:" if no else "This verse and what science found:", c["slug"], html.escape(c["title"], quote=False),
                   "ممّا يُقال عن هذه الآية:" if no else "هذه الآية وما اكتشفه العلم:", c["slug"], html.escape(c["titleAr"], quote=False)))
    return out


def verse_body(sn, n, meta, qt, entry, ayat, cards, surahs, miracles=()):
    last = len(qt["a"])
    en = (qt.get("e") or [""] * last)[n - 1] or ""
    verse = qt["a"][n - 1].replace("\u00a0", " ").strip()
    name = NAMED.get((sn, n))
    asks = [ask_of("en", sn, n), ask_of("ar", sn, n)]
    rg = rg_verse_html(sn, n, surahs)
    if not entry and "rg-none" in rg:
        rg = ""
    parts = xp_ties(sn, n, entry, surahs) + xp_notes(sn, n) + rg
    simple = told_html(sn, n)
    mean = meaning_html(sn, n, en)
    life = ask_block(cards, n, sn) if simple else life_block(cards, n, sn)
    if simple:                          # then the verses around it, then the published meaning, then the rest
        life += "".join(near_html(l, sn, n) for l in ("en", "ar")) + mean[1]
    box = '<div class="tad-ayah vp-entry" style="display:block;">%s</div>\n'
    if entry and simple:
        inner = life + box % (entry_html(sn, dict(entry, plain=""), None, meta, xp_words(sn, n)) + parts)
    elif entry:
        inner = box % (entry_html(sn, entry, None, meta, xp_words(sn, n)) + parts) + life
    else:
        u = under_entry(ayat, n)
        parts = xp_words(sn, n) + parts
        if u:
            parts += ('<a class="vp-linkpage" href="verse/%d-%d.html"><span class="en-only">🧠 Explained word by word together '
                      'with verse %d →</span><span class="ar-only" dir="rtl">🧠 شُرحت كلمةً كلمةً مع الآية %s ←</span></a>'
                      % (sn, u, u, ar_digits(u)))
        inner = life + (box % parts if parts else "")
    inner = simple + inner + miracle_html(miracles)
    nav = '<nav class="vp-pager">'
    if n > 1:
        nav += ('<a href="verse/%d-%d.html"><span class="en-only">← Verse %d</span>'
                '<span class="ar-only" dir="rtl">→ الآية %s</span></a>' % (sn, n - 1, n - 1, ar_digits(n - 1)))
    nav += ('<a href="quran.html#surah-%d-%d" class="vp-reader"><span class="en-only">Open in the Quran reader</span>'
            '<span class="ar-only" dir="rtl">افتحها في المصحف</span></a>' % (sn, n))
    if n < last:
        nav += ('<a href="verse/%d-%d.html"><span class="en-only">Verse %d →</span>'
                '<span class="ar-only" dir="rtl">الآية %s ←</span></a>' % (sn, n + 1, n + 1, ar_digits(n + 1)))
    nav += ('</nav>\n<p class="vp-all"><a href="surah/%d.html#v%d"><span class="en-only">The whole of Surah %s, verse by verse, '
            'with its meaning →</span><span class="ar-only" dir="rtl">سورة %s كاملةً، آيةً آيةً، بمعانيها ←</span></a></p>'
            % (sn, n, meta["name"], meta["arabic"]))
    # Share as a picture (js/share.js): the verse is read from the page itself,
    # so its Arabic is never written twice. Its sentence is the plain one, or
    # what the verse asks (never one that quotes the Mushaf inside it: the
    # picture draws the sentence in the page's own typeface).
    own = [((told(l, sn) or [""] * (n + 1))[n] or (entry or {}).get(k) or "", a[2] if a and "q-hafs" not in a[2] else "") for l, k, a in
           (("en", "plain", asks[0]), ("ar", "plainAr", asks[1]))]
    nav += ('<div class="vp-share"><button type="button" class="share-verse" data-surah="%d" data-ayah="%d"'
            ' data-verse-from=".vp-verse .q-hafs" data-ref="%s" data-ref-ar="%s" data-plain="%s" data-plain-ar="%s">'
            '<span class="en-only">Share as a picture</span><span class="ar-only" dir="rtl">شارك صورة</span></button></div>'
            % (sn, n, html.escape("%s %d:%d" % (meta["name"], sn, n), quote=True),
               html.escape("سورة %s، الآية %s" % (meta["arabic"], ar_digits(n)), quote=True),
               html.escape(plain_text(own[0][0] or own[0][1], 2000), quote=True),
               html.escape(plain_text(own[1][0] or own[1][1], 2000), quote=True)))
    h1 = (("%s — Quran %d:%d" % (name[0][0].upper() + name[0][1:], sn, n),
           "تفسير %s — سورة %s، الآية %s" % (name[1], meta["arabic"], ar_digits(n))) if name else
          ("Quran %d:%d — Surah %s, verse %d" % (sn, n, meta["name"], n),
           "تفسير الآية %s من سورة %s" % (ar_digits(n), meta["arabic"])))
    return (
        '<section class="verse-page"><div class="container">\n'
        '<nav class="vp-crumbs"><a href="quran.html"><span class="en-only">Quran Library</span>'
        '<span class="ar-only" dir="rtl">مكتبة القرآن</span></a> › '
        '<a href="surah/%d.html"><span class="en-only">Surah %s</span><span class="ar-only" dir="rtl">سورة %s</span></a> › '
        '<span class="en-only">Verse %d</span><span class="ar-only" dir="rtl">الآية %s</span></nav>\n'
        '<h1 class="vp-title"><span class="en-only">%s</span><span class="ar-only" dir="rtl">%s</span></h1>\n'
        '<div class="tad-verse-ar vp-verse" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></div>\n'
        '%s%s%s%s\n</div></section>'
        % (sn, meta["name"], meta["arabic"], n, ar_digits(n), h1[0], h1[1], verse,
           LISTEN % (sn, n), mean[0] if simple else "".join(mean), inner, nav)), rg


# ---------------------------------------------------------------- the surah page
def surah_body(sn, meta, qt, surahs, story):
    last = len(qt["a"])
    e = qt.get("e") or [""] * last
    muy = muyassar(sn)
    asks = {}
    for i, lang in enumerate(("en", "ar")):
        for r in xp(lang, sn).get("a") or []:
            asks.setdefault((r[0], r[1]), [None, None])[i] = r
    ends = {}
    for (a, b), pair in asks.items():
        if pair[0] and pair[1]:
            ends.setdefault(b, []).append((a, b, pair))
    makkan = not meta["place"].lower().startswith("med")
    h = ['<section class="verse-page surah-page"><div class="container">\n'
         '<nav class="vp-crumbs"><a href="quran.html"><span class="en-only">Quran Library</span>'
         '<span class="ar-only" dir="rtl">مكتبة القرآن</span></a> › '
         '<a href="verse/index.html"><span class="en-only">All the surahs</span><span class="ar-only" dir="rtl">كلّ السور</span></a> › '
         '<span class="en-only">Surah %s</span><span class="ar-only" dir="rtl">سورة %s</span></nav>\n'
         '<h1 class="vp-title"><span class="en-only">Surah %s: every verse, in simple words</span>'
         '<span class="ar-only" dir="rtl">تفسير سورة %s بكلامٍ بسيط، آيةً آيةً</span></h1>\n'
         % (meta["name"], meta["arabic"], meta["name"], meta["arabic"]),
         ('<p class="vp-lead"><span class="en-only">Surah %d of the Quran, “%s”: %d verses, %s. Here is each verse with what it '
          'says in simple words, the story behind it, an example from an ordinary day, and 🌱 what it asks of you. The link under a '
          'verse opens its own page: the verses that explain it, and more.</span>'
          '<span class="ar-only" dir="rtl">السورة رقم %s في المصحف، %s، وعدد آياتها %s. هنا كلّ آيةٍ وماذا تقول بكلامٍ بسيط، والقصّة '
          'وراءها، ومثالٌ من يومك، و🌱 ما تطلبه منك. والرابط تحت الآية يفتح صفحتها: معاني كلماتها، والآيات التي تشرحها، والمزيد.</span></p>\n'
          if told("en", sn) else
          '<p class="vp-lead"><span class="en-only">Surah %d of the Quran, “%s”: %d verses, %s. Here is each verse with its '
          'meaning and, under each passage, 🌱 what it asks of you today, with an example. The link under a verse opens its own '
          'page: the verses that explain it, and more.</span>'
          '<span class="ar-only" dir="rtl">السورة رقم %s في المصحف، %s، وعدد آياتها %s. هنا كلّ آيةٍ ومعناها، وتحت كلّ مقطعٍ 🌱 ما '
          'يطلبه منك اليوم بمثالٍ من الحياة. والرابط تحت الآية يفتح صفحتها: معاني كلماتها، والآيات التي تشرحها، والمزيد.</span></p>\n')
         % (sn, meta["meaning"], last,
            "revealed in Makkah" if makkan else "revealed in Madinah",
            ar_digits(sn), "مكّيّة" if makkan else "مدنيّة", ar_digits(last)),
         '<p class="sp-open"><a class="btn btn-primary" href="quran.html#surah-%d"><span class="en-only">Read and listen in the '
         'Quran reader</span><span class="ar-only" dir="rtl">اقرأها واستمع إليها في المصحف</span></a></p>\n' % sn]
    if story:
        rows = "".join('<li><a href="surah/%d.html#v%d"><span class="en-only">%d–%d</span><span class="ar-only" dir="rtl">%s–%s</span></a> '
                       '<span class="en-only">%s</span><span class="ar-only" dir="rtl">%s</span></li>'
                       % (sn, m["from"], m["from"], m["to"], ar_digits(m["from"]), ar_digits(m["to"]), m["h"], m["hAr"])
                       for m in story["movements"])
        h.append('<div class="sp-story"><h2><span class="en-only">%s</span><span class="ar-only" dir="rtl">%s</span></h2>'
                 '<p class="en-only">%s</p><p class="ar-only" dir="rtl">%s</p><ul>%s</ul></div>\n'
                 % (story["title"], story["titleAr"], story["oneLine"], story["oneLineAr"], rows))
    if last > 25:
        step = 10 if last <= 130 else 20
        h.append('<nav class="sp-jump"><span class="en-only">Go to verse</span><span class="ar-only" dir="rtl">اذهب إلى الآية</span> %s</nav>\n'
                 % " ".join('<a href="surah/%d.html#v%d"><span class="en-only">%d</span><span class="ar-only">%s</span></a>'
                            % (sn, v, v, ar_digits(v)) for v in [1] + list(range(step, last + 1, step))))
    if sn not in (1, 9):
        h.append('<div class="sp-basmala" dir="rtl" lang="ar"><span class="q-hafs">%s</span></div>\n'
                 % surah_text(1)["a"][0].replace("\u00a0", " ").strip())
    for n in range(1, last + 1):
        i, j = muy_group(sn, n)
        mean = ""
        if told("en", sn):
            mean = "".join(told_parts(l, sn, n, label=False, once=True) for l in ("en", "ar"))
        elif n == j:
            mean = ('<p class="sp-mean ar-only" dir="rtl">%s%s</p>'
                    % ("" if i == j else "<b>معنى الآيات %s–%s معًا:</b> " % (ar_digits(i), ar_digits(j)),
                       html.escape(muy[n - 1], quote=False)))
        h.append('<div class="sp-ayah" id="v%d"><div class="sp-ar" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></div>%s%s'
                 '<a class="sp-n" href="verse/%d-%d.html"><span class="en-only">Quran %d:%d explained →</span>'
                 '<span class="ar-only" dir="rtl">شرح الآية %s ←</span></a></div>\n'
                 % (n, qt["a"][n - 1].replace("\u00a0", " ").strip(),
                    ('<p class="sp-mean en-only">%s</p>' % e[n - 1]) if e[n - 1] else "", mean, sn, n, sn, n, ar_digits(n)))
        for a, b, (x, y) in ends.get(n, []):
            one = a == b
            if any(r[0] <= b and r[1] >= a for r in xp("en", sn).get("x") or []):
                x, y = x[:3], y[:3]         # the passage has its examples above, with the wrong and the right
            h.append('<div class="sp-ask"><p class="en-only"><b>🌱 What %s of you:</b> %s</p><p class="ar-only" dir="rtl"><b>🌱 %s:</b> %s</p>%s%s</div>\n'
                     % ("verse %d asks" % a if one else "verses %d–%d ask" % (a, b), x[2],
                        "ماذا تطلب منك الآية %s" % ar_digits(a) if one else "ماذا تطلب منك الآيات %s–%s" % (ar_digits(a), ar_digits(b)), y[2],
                        ('<p class="xp-ex en-only"><b>For example:</b> %s</p>' % x[3]) if len(x) > 3 and x[3] else "",
                        ('<p class="xp-ex ar-only" dir="rtl"><b>مثال:</b> %s</p>' % y[3]) if len(y) > 3 and y[3] else ""))
    if told("en", sn):
        h.append('<p class="xp-src en-only">Translation of the meaning: Saheeh International. What each verse says in simple words is written for '
                 'this site from its meaning in al-Tafsir al-Muyassar, checked in Ibn Kathir where it is hard.</p>'
                 '<p class="xp-src ar-only" dir="rtl">الشرح بكلامٍ بسيط كُتب لهذا الموقع من معنى الآيات في «التفسير الميسّر»، مع الرجوع إلى '
                 'تفسير ابن كثير فيما يصعب.</p>\n')
    else:
        h.append('<p class="xp-src en-only">Translation of the meaning: Saheeh International.</p><div class="ar-only" dir="rtl">%s</div>\n' % (MUY_SRC % sn))
    nav = '<nav class="vp-pager">'
    if sn > 1:
        p = surahs[sn - 1]
        nav += ('<a href="surah/%d.html"><span class="en-only">← Surah %s</span><span class="ar-only" dir="rtl">→ سورة %s</span></a>'
                % (sn - 1, p["name"], p["arabic"]))
    nav += ('<a href="verse/index.html" class="vp-reader"><span class="en-only">All 114 surahs</span>'
            '<span class="ar-only" dir="rtl">كلّ السور</span></a>')
    if sn < 114:
        p = surahs[sn + 1]
        nav += ('<a href="surah/%d.html"><span class="en-only">Surah %s →</span><span class="ar-only" dir="rtl">سورة %s ←</span></a>'
                % (sn + 1, p["name"], p["arabic"]))
    h.append(nav + "</nav>\n</div></section>")
    return "".join(h)


def index_body(surahs):
    rows = "".join(
        '<a class="si-item" id="s%d" href="surah/%d.html"><span class="si-n"><span class="en-only">%d</span><span class="ar-only">%s</span></span>'
        '<span class="si-name"><span class="en-only">%s</span><span class="ar-only" dir="rtl">%s</span></span>'
        '<span class="si-sub"><span class="en-only">%s · %d verses</span><span class="ar-only" dir="rtl">عدد الآيات %s</span></span></a>\n'
        % (n, n, n, ar_digits(n), m["name"], m["arabic"], m["meaning"], m["verses"], ar_digits(m["verses"]))
        for n, m in sorted(surahs.items()))
    return ('<section class="verse-page"><div class="container">\n'
            '<h1 class="vp-title"><span class="en-only">Every verse of the Quran, in simple words</span>'
            '<span class="ar-only" dir="rtl">كلّ آيات القرآن، بكلامٍ بسيط</span></h1>\n'
            '<p class="vp-lead"><span class="en-only">Choose a surah: every verse is there with its meaning, and each has its own page, '
            'with what it asks of you and an example from today, its hard words, and the verses of the Quran that explain it.</span>'
            '<span class="ar-only" dir="rtl">اختر سورة: تجد فيها كلّ آيةٍ ومعناها، ولكلّ آيةٍ صفحتها: ما تطلبه منك بمثالٍ من يومك، '
            'ومعاني كلماتها الصعبة، والآيات التي تشرحها من القرآن نفسه.</span></p>\n'
            '<div class="si-list">\n%s</div>\n</div></section>' % rows)


def build():
    """Every address this file writes (verse/, surah/ and their twins under
    ar/) -> its text; and js/surah-names.js."""
    tad = load_const(os.path.join(REPO, "js", "tadabbur.js"), "TADABBUR")
    surahs = {s["n"]: s for s in load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")}
    stories = load_const(os.path.join(REPO, "js", "surah-story.js"), "SURAH_STORY")
    head, header, footer, stamp = shell()
    life = life_links()
    explained = {(int(k), a["n"]) for k, v in tad.items() for a in v.get("ayat", [])}
    # js/surah-names.js is written by this same run, so the pages name the file
    # it is about to be, not the one on the disk
    names_js = surah_names_js(explained)
    _asset["js/surah-names.js"] = "js/surah-names.js?h=" + hashlib.md5(names_js.encode("utf-8")).hexdigest()[:10]

    # what tools/arpages.py needs to make a twin: every page that has one
    pages = set(arpages.TOP) | {"verse/index.html", MOULD["rel"]}
    index = life_entry(os.path.join(LIFE_DIR, "_index.js"), "_index")
    pages |= {"life/%s.html" % s for part in index["parts"] for s in part["sections"]}
    pages |= {"surah/%d.html" % s for s in surahs}
    miracles = miracle_links()
    pages |= {"miracles/%s.html" % c["slug"] for cards in miracles.values() for c in cards}
    pages |= {"verse/%d-%d.html" % (s, n) for s, m in surahs.items() for n in range(1, m["verses"] + 1)}
    ctx = {"pages": pages, "AR": load_const(os.path.join(REPO, "js", "i18n.js"), "AR"), "SURAH_AR": {}}
    moulds = {k: mould(head, header, footer, stamp, k and SCRIPTS + RG_SCRIPTS, ctx) for k in (False, True)}
    # links to a page with a twin, in the words this file and the tadabbur write
    # (arpages.relink, which reads any page, is 20 times slower)
    href = re.compile(r'(<a\b[^<>]*?\shref=")([^"#?]+)')
    twin = lambda m: m.group(1) + ("ar/" + m.group(2) if m.group(2) in pages else m.group(2))
    attrs = {"en": re.compile(r' data-(?:ref|plain)-ar="[^"]*"'), "ar": re.compile(r' data-(?:ref|plain)="[^"]*"')}
    here = {"Quran Library": "مكتبة القرآن", "Every verse, in simple words": "كلّ الآيات بكلامٍ بسيط"}
    here.update(("Surah " + m["name"], "سورة " + m["arabic"]) for m in surahs.values())

    files = {}

    def add(rel, titles, descs, body, trail, raghib=False):
        """trail: [(name, page or None)], the page itself last"""
        en, ar = moulds[raghib]
        name_ar = lambda n: here[n] if n in here else "الآية " + ar_digits(n[6:])
        files[rel] = fill(en, rel, titles[0], descs[0], crumbs_json([(n, SITE + p if p else None) for n, p in trail]),
                          attrs["en"].sub("", only(body, "ar-only")))
        for v in (titles[1], descs[1]):
            if not arpages.ARABIC.search(v) or arpages.LATIN_WORD.search(v):
                raise SystemExit("%s: this title or description is not Arabic: %s" % (rel, v[:90]))
        files["ar/" + rel] = fill(ar, rel, titles[1], descs[1],
                                  crumbs_json([(name_ar(n), arpages.ar_url(p) if p else None) for n, p in trail]),
                                  href.sub(twin, attrs["ar"].sub("", only(body, "en-only"))), True)

    for sn, meta in sorted(surahs.items()):
        qt = surah_text(sn)
        ayat = sorted((tad.get(str(sn)) or {}).get("ayat", []), key=lambda x: x["n"])
        entries = {a["n"]: a for a in ayat}
        for n in range(1, len(qt["a"]) + 1):
            entry = entries.get(n)
            body, rg = verse_body(sn, n, meta, qt, entry, ayat, life.get((sn, n)), surahs, miracles.get((sn, n), ()))
            en = (qt.get("e") or [""] * 300)[n - 1] or ""
            asks = [ask_of("en", sn, n), ask_of("ar", sn, n)]
            add("verse/%d-%d.html" % (sn, n), verse_titles(meta, sn, n),
                verse_descs(meta, sn, n, en, entry, asks if asks[0] and asks[1] else None), body,
                [("Quran Library", "quran.html"), ("Surah " + meta["name"], "surah/%d.html" % sn),
                 ("Verse %d" % n, None)], "rg-full-btn" in rg)
        many = len(qt["a"])
        add("surah/%d.html" % sn,
            ("Surah %s (Quran %d): meaning of every verse in simple words" % (meta["name"], sn),
             "تفسير سورة %s بكلامٍ بسيط: معنى كلّ آية وما تطلبه منك" % meta["arabic"]),
            ("Surah %s, “%s”: its %d verses one by one, each with its meaning in simple words, what it asks of you today with an "
             "example, and the verses that explain it." % (meta["name"], meta["meaning"], many),
             "سورة %s آيةً آية: معنى كلّ آيةٍ من آياتها، وعددها %s، بكلامٍ بسيط، وما تطلبه منك اليوم بمثالٍ من الحياة، والآيات التي تشرحها."
             % (meta["arabic"], ar_digits(many))),
            surah_body(sn, meta, qt, surahs, stories.get(str(sn))),
            [("Quran Library", "quran.html"), ("Surah " + meta["name"], None)])
    add("verse/index.html",
        ("Every verse of the Quran explained in simple words — all 114 surahs",
         "تفسير القرآن كاملًا بكلامٍ بسيط: كلّ السور، آيةً آية"),
        ("Every verse of the Quran with its meaning in simple words, what it asks of you with an example from today, its hard words, "
         "and the verses that explain it. Choose a surah.",
         "كلّ آيات القرآن بمعانيها بكلامٍ بسيط، وما تطلبه منك كلّ آيةٍ بمثالٍ من يومك، ومعاني الكلمات الصعبة، والآيات التي تشرحها. اختر سورة."),
        index_body(surahs), [("Quran Library", "quran.html"), ("Every verse, in simple words", None)])
    return files, names_js


LASTMOD = os.path.join(REPO, "tools", "explain", "pages-lastmod.txt")


def lastmod(files):
    """The day each page's own words last changed (its body, not its head, its
    scripts or its markup), kept in tools/explain/pages-lastmod.txt: "path
    page-hash words-hash day". A search engine that finds the dates true spends
    its visits on the pages that changed. The words are only taken out of a
    page whose body differs. Returns the new file's text and path -> day."""
    old = {}
    if os.path.exists(LASTMOD):
        for l in io.open(LASTMOD, encoding="utf-8"):
            p = l.split()
            if len(p) == 4:
                old[p[0]] = p[1:]
    today = datetime.date.today().isoformat()
    md5 = lambda s: hashlib.md5(s.encode("utf-8")).hexdigest()[:8]
    days, rows = {}, []
    for path in sorted(files):
        if path.startswith("ar/"):
            continue
        body = "".join(t[t.index('<section class="verse-page'): t.index("</section>")] for t in (files[path], files["ar/" + path]))
        was, h = old.get(path), md5(body)
        if was and was[0] == h:
            w, day = was[1], was[2]
        else:
            w = md5(re.sub(r"(?:<[^>]+>|\s)+", " ", body))
            day = was[2] if was and was[1] == w else today
        days[path] = day
        rows.append("%s %s %s %s\n" % (path, h, w, day))
    return "".join(rows), days


SITE_LASTMOD = os.path.join(REPO, "tools", "explain", "site-lastmod.txt")


def site_days(files, mine):
    """The same for the other generated pages (life/, miracles/, …), in
    tools/explain/site-lastmod.txt: "path words-hash day". Every generator
    keeps its own rows (those for which mine(path) is true) and leaves the
    others' alone. Returns the new file's text and path -> day."""
    old = {}
    if os.path.exists(SITE_LASTMOD):
        for l in io.open(SITE_LASTMOD, encoding="utf-8"):
            p = l.split()
            if len(p) == 3:
                old[p[0]] = p[1:]
    today, days = datetime.date.today().isoformat(), {}
    rows = {p: v for p, v in old.items() if not mine(p)}
    for path, text in files.items():
        body = text[text.index("<section"): text.rindex("</section>")]
        w = hashlib.md5(re.sub(r"(?:<[^>]+>|\s)+", " ", body).encode("utf-8")).hexdigest()[:8]
        was = old.get(path)
        days[path] = was[1] if was and was[0] == w else today
        rows[path] = [w, days[path]]
    return "".join("%s %s %s\n" % (p, rows[p][0], rows[p][1]) for p in sorted(rows)), days


BUILT = ("life.html", "miracles.html", "topics.html")     # pages of the root that a builder writes


def root_days(sm):
    """The day each MAIN page (index.html, quran.html, …) last changed. What
    such a page says is mostly drawn from its own scripts, so the page counts
    as changed when its text or one of those scripts did: not the scripts that
    every page loads (menus, sharing, translation), and not the stamps."""
    shared = {"main.js", "nav.js", "i18n.js", "share.js", "stamp.js", "sitesearch.js", "account.js", "offline.js", "listen.js",
              "reciters.js", "surah-names.js"}
    files = {}
    for loc in re.findall(r"<loc>%s([a-z-]*(?:\.html)?)</loc>" % re.escape(SITE), sm):
        name = loc or "index.html"
        if name in BUILT or not os.path.exists(os.path.join(REPO, name)):
            continue            # written, and dated, by their own builders
        t = io.open(os.path.join(REPO, name), encoding="utf-8").read()
        body = re.sub(r"\?v=\d+", "", t[t.index("<main") if "<main" in t else t.index("</header>"): t.rindex("</body>")])
        own = sorted(set(re.findall(r'src="js/([a-z0-9-]+\.js)', t)) - shared)
        marks = [hashlib.md5(io.open(os.path.join(REPO, "js", j), "rb").read().replace(b"\r\n", b"\n")).hexdigest()
                 for j in own if os.path.exists(os.path.join(REPO, "js", j))]
        files[name] = "<section>" + body + " ".join(marks) + "</section>"
    return site_days(files, lambda p: "/" not in p and p not in BUILT)


def sitemap_text(files, days, roots=None):
    """sitemap.xml with the hand-written root entries kept (only their day is
    written here, see root_days) and the verse and surah pages after them —
    regenerated every run."""
    sm = io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read()
    for name, day in (roots or {}).items():
        loc = "<loc>%s%s</loc>" % (SITE, "" if name == "index.html" else name)
        sm = re.sub(re.escape(loc) + r"(?:<lastmod>[^<]*</lastmod>)?", lambda m: loc + "<lastmod>%s</lastmod>" % day, sm, count=1)
    keep = [l for l in sm.split(NL) if l.strip() and "/verse/" not in l and "/surah/" not in l and "</urlset>" not in l]
    rows = []
    for path in sorted((p for p in files if not p.startswith("ar/")), key=lambda p: (
            not p.endswith("index.html"), not p.startswith("surah/")) + tuple(int(x) for x in re.findall(r"\d+", p))):
        pri = "0.8" if path.endswith("index.html") else "0.7" if path.startswith("surah/") else "0.6"
        rows.append("  <url><loc>%s%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>"
                    % (SITE, path, days[path], pri))
    return NL.join(keep + rows + ["</urlset>"]) + NL


NAMES_JS = os.path.join(REPO, "js", "surah-names.js")


def surah_names_js(explained=None):
    """js/surah-names.js — the 114 names, generated from SURAHS in js/data.js.

    i18n.js turns "Surah Al-Hashr" into «سورة الحشر» with a map it builds from
    SURAHS — and the verse pages do not load data.js (half a megabyte), so the
    map was EMPTY there: 387 of the 444 verse pages said «سورة Al-Hashr» in
    Arabic (found 25 November 2026). This file gives i18n.js the names on any
    page without data.js. Generated, never typed: data.js stays the one list."""
    surahs = load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")
    names = {s["name"]: s["arabic"] for s in sorted(surahs, key=lambda s: s["n"])}
    return ("/* GENERATED by tools/build-verse-pages.py from SURAHS in js/data.js - do not edit.\n"
            "   For i18n.js on pages that do not load data.js (the verse pages): without it\n"
            "   a reference read «سورة Al-Hashr» in Arabic. See surah_names_js(). */\n"
            "window.IITW_SURAH_NAMES = " + json.dumps(names, ensure_ascii=False) + ";\n"
            "/* By number, [name, arabic, verses]: js/raghib.js names the verses he links\n"
            "   on the verse pages, which do not load SURAHS. */\n"
            "window.IITW_SURAH_LIST = " + json.dumps([[s["name"], s["arabic"], s["verses"]]
                                                     for s in sorted(surahs, key=lambda s: s["n"])],
                                                    ensure_ascii=False) + ";\n" + verse_list_js(explained))


def verse_list_js(explained):
    """IITW_VERSE_PAGES: every verse with a tadabbur entry, in the order of the
    Mushaf - the home page's daily "verse to reflect on" walks it
    (js/daily.js). Every OTHER verse has a page too, but this list stays the
    explained ones: it is a reflection a day, not a reading plan."""
    if not explained:
        return ""
    return ("/* Every verse with a tadabbur entry, in Mushaf order: the home page's daily verse (js/daily.js). */\n"
            "window.IITW_VERSE_PAGES = " + json.dumps(["%d-%d" % k for k in sorted(explained)]) + ";\n")


DIRS = ("verse", "surah", "ar/verse", "ar/surah")


def main():
    files, names_js = build()
    marks, days = lastmod(files)
    out = dict(files)
    site_marks, roots = root_days(io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read())
    out["sitemap.xml"] = sitemap_text(files, days, roots)
    out["tools/explain/site-lastmod.txt"] = site_marks
    out["js/surah-names.js"] = names_js
    out["tools/explain/pages-lastmod.txt"] = marks
    stale, extra = [], []
    for rel, text in out.items():
        p = os.path.join(REPO, rel)
        if not os.path.exists(p) or io.open(p, encoding="utf-8", newline="").read().replace("\r\n", "\n") != text:
            stale.append(rel)
    for d in DIRS:
        p = os.path.join(REPO, d)
        extra += [d + "/" + x for x in (os.listdir(p) if os.path.isdir(p) else []) if x.endswith(".html") and d + "/" + x not in files]
    if "--check" in sys.argv:
        if stale or extra:
            print("verse pages out of date (%d, e.g. %s): run python tools/build-verse-pages.py"
                  % (len(stale) + len(extra), ", ".join((stale + extra)[:3])))
            return 1
        print("verse and surah pages: up to date (%d)" % len(files))
        return 0
    for d in DIRS:
        os.makedirs(os.path.join(REPO, d), exist_ok=True)
    for rel in extra:
        os.remove(os.path.join(REPO, rel))
    for rel in stale:
        io.open(os.path.join(REPO, rel), "w", encoding="utf-8", newline="").write(out[rel])
    print("verse and surah pages: %d in both languages, %d files written, %d removed" % (len(files), len(stale), len(extra)))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
