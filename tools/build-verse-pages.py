# -*- coding: utf-8 -*-
"""Give every explained verse a page of its own — for search engines, and to share.

WHY. Google cannot list content that only appears behind a #link. Every
explanation on the Quran page lived inside quran.html and was reachable only as
quran.html#surah-2-255, and Google's own guidance is not to use fragments to
load different content. So the whole site could appear in search results as at
most the 13 pages in sitemap.xml, and someone searching "meaning of Ayat
al-Kursi" could never land on the explanation of it.

WHAT. verse/<surah>-<ayah>.html for every entry in js/tadabbur.js, with the
explanation in the HTML itself — both languages, its own title, description,
canonical URL and social-preview tags — and verse/index.html listing them all.

RULES THIS KEEPS.
  * The Quran is never typed: the verse comes from js/quran-text, the same
    source the reader uses, and every quotation inside the explanation is the
    one already in js/tadabbur.js (cut from the Mushaf when it was written).
  * One renderer: the markup mirrors iitwTadabburAyahHtml in js/quran.js, with
    the same classes, so a verse page looks like the panel it came from. The
    plain sentence comes FIRST, as it does there.
  * <base href="../"> lets the pages reuse the site's header, footer, styles
    and scripts unchanged. The one same-page link in the footer (#feedback) is
    rewritten to name this page, because under <base> a bare "#" would point
    at the home page.

Run by ./bump-version.sh after it stamps the root pages, so these pages always
carry the same ?v= stamp as the rest of the site.

    python tools/build-verse-pages.py           write the pages
    python tools/build-verse-pages.py --check   exit 1 if the pages are out of date
"""
import io, json, os, re, sys, html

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
        if m and (int(m.group(1)), int(m.group(2))) in explained:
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
                      '<div class="tad-ref">سورة %s (%s:%s)</div><div class="xp-by">استشهد بها هنا: %s</div></div>'
                      % (r[2], surahs[int(y)]["arabic"], ar_digits(y), ar_digits(v), "، و".join(by)))
            else:
                h += ('<div class="xp-tie"><div class="xp-tie-en">“%s”</div><div class="tad-ref">Surah %s (%s)</div>'
                      '<div class="xp-by">Quoted here by %s</div></div>'
                      % (html.escape(r[2], quote=False), surahs[int(y)]["name"], r[0], " and ".join(by)))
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
         title_ar=None, desc_ar=None):
    """title/desc are the English page's; title_ar/desc_ar its Arabic twin's
    (ar/<self_path>, written by tools/arpages.py from the two hint tags)."""
    if not (title_ar and desc_ar):
        raise SystemExit(self_path + ": no Arabic title/description for its Arabic twin")
    foot = footer.replace('href="#feedback"', 'href="%s#feedback"' % self_path)
    scripts = "".join('  <script src="js/%s?v=%s"></script>\n' % (j, stamp) for j in (scripts_list or SCRIPTS))
    out = (head.replace("@@TITLE@@", html.escape(title, quote=True))
               .replace("@@DESC@@", html.escape(desc, quote=True))
               .replace("@@URL@@", url)
               .replace("@@TWINS@@", arpages.twin_block(self_path))
               .replace("@@HINTS@@", arpages.hints(title_ar, desc_ar)) + ld +
           "</head>\n<body>\n" + header + "\n" + body + "\n" + foot + "\n" + scripts +
           "</body>\n</html>\n")
    return out


def build():
    tad = load_const(os.path.join(REPO, "js", "tadabbur.js"), "TADABBUR")
    surahs = {s["n"]: s for s in load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")}
    head, header, footer, stamp = shell()

    explained = set()
    for k, v in tad.items():
        for a in v.get("ayat", []):
            explained.add((int(k), a["n"]))

    life = life_links()
    files = {}
    index_rows = []
    for sn in sorted(int(k) for k in tad):
        meta = surahs[sn]
        qt = surah_text(sn)
        ayat = sorted(tad[str(sn)].get("ayat", []), key=lambda x: x["n"])
        links_here = []
        for i, a in enumerate(ayat):
            n = a["n"]
            verse = qt["a"][n - 1].replace(" ", " ").strip()
            en = (qt.get("e") or [None] * 300)[n - 1] or ""
            name = NAMED.get((sn, n))
            ttl_en = "%s %d:%d%s — explained simply" % (meta["name"], sn, n,
                                                         (" (" + name[0] + ")") if name else "")
            ttl_ar = "شرح الآية %s من سورة %s%s" % (ar_digits(n), meta["arabic"],
                                                   (" — " + name[1]) if name else "")
            # One language per address since the Arabic twins (tools/arpages.py,
            # 28 Dec 2026): this page's title and description are English, the
            # twin's Arabic. They used to carry both, to be found in both.
            title = ttl_en
            desc = plain_text(a.get("plain"), 155)
            desc_ar = plain_text(a.get("plainAr"), 155)
            rg_html = rg_verse_html(sn, n, surahs)
            fname = "%d-%d.html" % (sn, n)
            url = SITE + "verse/" + fname
            prev_a = ayat[i - 1]["n"] if i > 0 else None
            next_a = ayat[i + 1]["n"] if i + 1 < len(ayat) else None
            nav = '<nav class="vp-pager">'
            if prev_a:
                nav += ('<a href="verse/%d-%d.html"><span class="en-only">← Verse %d</span>'
                        '<span class="ar-only" dir="rtl">الآية %s →</span></a>' % (sn, prev_a, prev_a, ar_digits(prev_a)))
            nav += ('<a href="quran.html#surah-%d-%d" class="vp-reader"><span class="en-only">Open in the Quran reader</span>'
                    '<span class="ar-only" dir="rtl">افتحها في المصحف</span></a>' % (sn, n))
            if next_a:
                nav += ('<a href="verse/%d-%d.html"><span class="en-only">Verse %d →</span>'
                        '<span class="ar-only" dir="rtl">← الآية %s</span></a>' % (sn, next_a, next_a, ar_digits(next_a)))
            nav += "</nav>"
            # Share as a picture (js/share.js): the verse is read from the page
            # itself, so its Arabic is never written twice.
            nav += ('<div class="vp-share"><button type="button" class="share-verse" data-surah="%d" data-ayah="%d"'
                    ' data-verse-from=".vp-verse .q-hafs" data-ref="%s" data-ref-ar="%s" data-plain="%s" data-plain-ar="%s">'
                    '<span class="en-only">Share as a picture</span><span class="ar-only" dir="rtl">شارك صورة</span></button></div>'
                    % (sn, n, html.escape("%s %d:%d" % (meta["name"], sn, n), quote=True),
                       html.escape("سورة %s، الآية %s" % (meta["arabic"], ar_digits(n)), quote=True),
                       html.escape(plain_text(a.get("plain"), 2000), quote=True),
                       html.escape(plain_text(a.get("plainAr"), 2000), quote=True)))
            body = (
                '<section class="verse-page"><div class="container">\n'
                '<nav class="vp-crumbs"><a href="quran.html"><span class="en-only">Quran Library</span>'
                '<span class="ar-only" dir="rtl">مكتبة القرآن</span></a> › '
                '<a href="verse/index.html#s%d"><span class="en-only">%s</span><span class="ar-only" dir="rtl">%s</span></a> › '
                '<span class="en-only">Verse %d</span><span class="ar-only" dir="rtl">الآية %s</span></nav>\n'
                '<h1 class="vp-title"><span class="en-only">%s %d:%d%s — explained simply</span>'
                '<span class="ar-only" dir="rtl">%s</span></h1>\n'
                '<div class="tad-verse-ar vp-verse" dir="rtl" lang="ar"><span class="q-hafs">﴿%s﴾</span></div>\n'
                '%s'
                '%s'
                '<div class="tad-ayah vp-entry" style="display:block;">%s</div>\n'
                '%s'
                '%s\n'
                '</div></section>'
            ) % (sn, meta["name"], meta["arabic"], n, ar_digits(n),
                 meta["name"], sn, n, (" — " + name[0]) if name else "",
                 ttl_ar,
                 verse,
                 LISTEN % (sn, n),
                 ('<p class="vp-en en-only">“' + en + '”</p>\n') if en else "",
                 entry_html(sn, a, explained, meta, xp_words(sn, n)) + xp_ties(sn, n, a, surahs) + rg_html,
                 life_block(life.get((sn, n)), n, sn),
                 nav)
            files[fname] = page(title, desc, url, header, footer, head, body, stamp, "verse/" + fname,
                                crumbs_ld([("Quran Library", SITE + "quran.html"),
                                           ("Surah " + meta["name"], SITE + "verse/index.html#s%d" % sn),
                                           ("Verse %d" % n, None)]),
                                scripts_list=(SCRIPTS + RG_SCRIPTS) if "rg-full-btn" in rg_html else None,
                                title_ar=ttl_ar, desc_ar=desc_ar)
            links_here.append('<a href="verse/%d-%d.html">%s</a>' % (sn, n, ar_digits(n) if False else n))
        index_rows.append(
            '<div class="vp-index-surah" id="s%d"><h2><span class="en-only">%d. %s</span>'
            '<span class="ar-only" dir="rtl">%s. %s</span></h2><div class="vp-index-verses">%s</div></div>'
            % (sn, sn, meta["name"], ar_digits(sn), meta["arabic"], " ".join(
                '<a href="verse/%d-%d.html"><span class="en-only">%d:%d</span><span class="ar-only">%s</span></a>'
                % (sn, a["n"], sn, a["n"], ar_digits(a["n"])) for a in ayat)))

    total = sum(len(v.get("ayat", [])) for v in tad.values())
    idx_body = (
        '<section class="verse-page"><div class="container">\n'
        '<h1 class="vp-title"><span class="en-only">Every explained verse</span>'
        '<span class="ar-only" dir="rtl">كلّ الآيات المشروحة</span></h1>\n'
        '<p class="vp-lead"><span class="en-only">Each verse here has its own page: what it says in plain words, why it '
        'is worded the way it is, what people get wrong about it, and where the Quran completes the thought — with '
        'every claim graded. %d explanations across all 114 surahs.</span>'
        '<span class="ar-only" dir="rtl">لكلّ آيةٍ هنا صفحتُها: ما تقوله بكلامٍ بسيط، ولماذا جاءت بهذه الألفاظ، وما يُخطئ '
        'الناسُ فيه، وأين يُتمّ القرآنُ معناها — مع درجة كلّ قول. %s شرحًا في سور القرآن كلّها.</span></p>\n'
        '%s\n</div></section>'
    ) % (total, ar_digits(total), "\n".join(index_rows))
    files["index.html"] = page("Every explained verse of the Quran, in plain words",
                               "%d explanations of the Quran's verses in plain words — what each says, why it is "
                               "worded that way, and where the Quran completes it." % total,
                               SITE + "verse/index.html", header, footer, head, idx_body, stamp, "verse/index.html",
                               title_ar="كل الآيات المشروحة من القرآن، بكلامٍ بسيط",
                               desc_ar="%s شرحًا لآيات القرآن بكلامٍ بسيط: ما تقوله كل آية، ولماذا جاءت بهذه "
                                       "الألفاظ، وأين يُتمّ القرآن معناها." % ar_digits(total))
    return files


def sitemap_text(files):
    """sitemap.xml with the hand-written root entries kept as they are and the
    verse pages written after them — regenerated every run, so a verse added
    to js/tadabbur.js is in the sitemap the next time the site is built."""
    sm = io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read()
    keep = [l for l in sm.split(NL) if l.strip() and "/verse/" not in l and "</urlset>" not in l]
    rows = []
    for name in sorted(files, key=lambda n: (n != "index.html",) + tuple(
            int(x) for x in re.findall(r"\d+", n))):
        pri = "0.8" if name == "index.html" else "0.6"
        rows.append("  <url><loc>%sverse/%s</loc><changefreq>monthly</changefreq><priority>%s</priority></url>"
                    % (SITE, name, pri))
    return NL.join(keep + rows + ["</urlset>"]) + NL


NAMES_JS = os.path.join(REPO, "js", "surah-names.js")


def surah_names_js(files=None):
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
                                                    ensure_ascii=False) + ";\n" + verse_list_js(files))


def verse_list_js(files):
    """IITW_VERSE_PAGES: every verse page, in the order of the Mushaf - the
    home page's daily "verse to reflect on" walks it (js/daily.js). Written
    with the pages, so a newly explained verse joins it the day it is out."""
    if not files:
        return ""
    keys = sorted((int(a), int(b)) for a, b in
                  (k[:-5].split("-") for k in files if k.endswith(".html") and "-" in k))
    return ("/* Every verse page, in Mushaf order: the home page's daily verse (js/daily.js). */\n"
            "window.IITW_VERSE_PAGES = " + json.dumps(["%d-%d" % k for k in keys]) + ";\n")


def main():
    files = build()
    sm = sitemap_text(files)
    names_js = surah_names_js(files)
    if "--check" in sys.argv:
        stale = []
        for name, content in files.items():
            p = os.path.join(OUT, name)
            if not os.path.exists(p) or io.open(p, encoding="utf-8").read() != content:
                stale.append(name)
        if io.open(os.path.join(REPO, "sitemap.xml"), encoding="utf-8").read() != sm:
            stale.append("sitemap.xml")
        if not os.path.exists(NAMES_JS) or io.open(NAMES_JS, encoding="utf-8").read() != names_js:
            stale.append("js/surah-names.js")
        if stale:
            print("verse pages out of date (%d): run python tools/build-verse-pages.py" % len(stale))
            return 1
        print("verse pages: up to date (%d)" % len(files))
        return 0
    os.makedirs(OUT, exist_ok=True)
    keep = set(files)
    for old in os.listdir(OUT):
        if old.endswith(".html") and old not in keep:
            os.remove(os.path.join(OUT, old))
    for name, content in files.items():
        io.open(os.path.join(OUT, name), "w", encoding="utf-8", newline="").write(content)
    io.open(os.path.join(REPO, "sitemap.xml"), "w", encoding="utf-8", newline="").write(sm)
    io.open(NAMES_JS, "w", encoding="utf-8", newline="").write(names_js)
    print("wrote %d verse pages and the index, %d sitemap entries, and js/surah-names.js"
          % (len(files) - 1, len(files)))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
