# -*- coding: utf-8 -*-
"""ar-Raghib al-Isfahani's al-Mufradat fi Gharib al-Quran on the Quran page.

WHY. On 22 December 2026 the owner asked for ar-Raghib's explanation in every
surah ("ابدأ أضف المفردات لباقي السور"). His tafsir stops at the end of
al-Ma'idah; beyond it his dictionary is the source: he explains a word by its
root and cites the verses that use it (8,228 citations across the Quran). This
tool turns hand-written notes (tools/raghib/notes/<surah>.txt) into
js/raghib/<surah>.js. Every word of his that a note quotes is checked against
the book, letter by letter, and the page is READ from where the words sit,
never typed. (The pipeline of September 2026 lived in a session scratchpad and
was lost; this one lives in the repo.)

THE BOOK. OpenITI 0502RaghibIsbahani.Mufradat.Shamela0023636-ara1 (ed. Safwan
'Adnan al-Dawudi, Dar al-Qalam, 1412 AH), the edition the notes for surahs
6-10 were checked against. Fetched once into IITW_RAGHIB_CACHE (default
C:\\Users\\User\\.claude\\iitw-raghib-cache\\mufradat). A PageV01Pyyy marker
CLOSES page yyy: the text before it is page yyy. A verse is cited as
"words [السورة/ N]".

    python tools/raghib/mufradat.py cites 12           every verse of surah 12 he cites: entry, page, his words around it
    python tools/raghib/mufradat.py verse 14:7         every place he cites 14:7, his words around it as printed
    python tools/raghib/mufradat.py show "phrase" [n]  the passage around a phrase, as printed, with page tags
    python tools/raghib/mufradat.py check 12           check notes/12.txt against the book; prints each problem
    python tools/raghib/mufradat.py write 12 13 ...    check, then write js/raghib/<s>.js and js/raghib-index.js

THE NOTES FILE (tools/raghib/notes/<surah>.txt). One note per block:
    === 29                     the verse (or 29-30)
    h: English heading
    hAr: Arabic heading
    said: his words; excerpts joined by " ... "; a verse he quotes is written
          {8:29|the words as the book prints them} and comes out as
          ﴿the Mushaf's own words﴾ (tools/tadabbur/tad_lib.QF)
    en: what he is saying, in plain English (a new line = a new paragraph)
    ar: the same in plain Arabic
    link: 48:4 | the verse's words (a locator) | English label | Arabic label
A value runs on over the following lines until the next key. {s:a|words}
works in every field. A ﴿ typed into a note is refused: the Quran is never
typed. Restate in en/ar only what holds: where his science is of his age, keep
it to his words; a weak report is never restated as the Prophet's words.
"""
import bisect, hashlib, io, json, os, re, sys, unicodedata, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
os.environ.setdefault("IITW_ROOT", REPO)
sys.path.insert(0, os.path.join(REPO, "tools", "tadabbur"))
import tad_lib  # noqa: E402  (QF, the surah names; puts stdout in UTF-8)

CACHE = os.environ.get("IITW_RAGHIB_CACHE", r"C:\Users\User\.claude\iitw-raghib-cache\mufradat")
BOOK_FILE = "Mufradat.Shamela0023636-ara1.txt"
BOOK_URL = ("https://raw.githubusercontent.com/OpenITI/0525AH/master/data/0502RaghibIsbahani/"
            "0502RaghibIsbahani.Mufradat/0502RaghibIsbahani.Mufradat.Shamela0023636-ara1")
NOTES = os.path.join(HERE, "notes")
OUT = os.path.join(REPO, "js", "raghib")
INDEX = os.path.join(REPO, "js", "raghib-index.js")
PART_BYTES = 160 * 1024
PAGE = re.compile(r"PageV(\d+)P(\d+)")
# A citation never holds a "[": without that, an editor's "[" earlier in the
# entry swallowed everything up to the next citation (4 places, 22 Dec).
CITE = re.compile(r"\[([^\[\]/\n]+)/\s*(\d+)(?:\s*[-–]\s*(\d+))?\s*\]")


# ------------------------------------------------------------------ letters
_SWAP = {"ٱ": "ا", "ى": "ي", "ة": "ه", "ء": "", "ی": "ي", "ک": "ك", "ـ": ""}


def letter(c):
    """One character as compared: no marks, one spelling of hamza and alif."""
    if unicodedata.combining(c):
        return ""
    c = _SWAP.get(c, c)
    if not c:
        return ""
    b = unicodedata.normalize("NFD", c)[0]
    b = _SWAP.get(b, b)
    return b if "\u0621" <= b <= "\u064a" else ""


def letters(s):
    return "".join(letter(c) for c in s)


# ------------------------------------------------------------------ the book
_BOOK = {}


def book():
    """clean: the running text, markup gone, entry headings on lines of their
    own. ends: [(offset in clean where page p ENDS, p)]. nb/nboff: its letters
    and where each sits in clean."""
    if _BOOK:
        return _BOOK
    path = os.path.join(CACHE, BOOK_FILE)
    if not os.path.exists(path):
        os.makedirs(CACHE, exist_ok=True)
        urllib.request.urlretrieve(BOOK_URL, path)
    raw = io.open(path, encoding="utf-8").read()
    i = raw.find("#META#Header#End#")
    if i >= 0:
        raw = raw[i + len("#META#Header#End#"):]
    parts, ends, n = [], [], 0
    for line in raw.split("\n"):
        line = line.rstrip("\r")
        if line.startswith("### "):
            seg = "\n" + line.strip() + "\n"
        else:
            seg = re.sub(r"^(# |~~)", "", line) + " "
        seg = re.sub(r"\s*\bms\d+\b\s*", " ", seg)
        m = PAGE.search(seg)
        while m:
            ends.append((n + m.start(), int(m.group(2))))
            seg = seg[:m.start()] + seg[m.end():]
            m = PAGE.search(seg)
        parts.append(seg)
        n += len(seg)
    clean = "".join(parts)
    blank = CITE.sub(lambda m: " " * len(m.group(0)), clean)   # a citation is not his words
    nb, off = [], []
    for k, c in enumerate(blank):
        l = letter(c)
        if l:
            nb.append(l)
            off.append(k)
    _BOOK.update(clean=clean, ends=ends, end_at=[e[0] for e in ends], nb="".join(nb), off=off)
    return _BOOK


def page_at(x):
    b = book()
    i = bisect.bisect_right(b["end_at"], x)
    return b["ends"][min(i, len(b["ends"]) - 1)][1]


def heading_before(x):
    c = book()["clean"]
    i = c.rfind("\n### ", 0, x)
    return c[i + 1:c.find("\n", i + 1)].replace("### |", "").strip() if i >= 0 else ""


def shown(a, b):
    """clean[a:b] with a page tag where each page ends."""
    bk = book()
    out, k = [], a
    for pos, p in bk["ends"]:
        if a <= pos < b:
            out.append(bk["clean"][k:pos])
            out.append(" ⟦end of p.%d⟧ " % p)
            k = pos
    out.append(bk["clean"][k:b])
    return re.sub(r"[ \t]+", " ", "".join(out))


# ------------------------------------------------------------------ surah names
_NAMES = {}
ALIAS = {"عم": 78, "النبا": 78, "الدهر": 76, "الانسان": 76, "بنياسرايل": 17, "المومن": 40,
         "حمالسجده": 41, "السجدهحم": 41, "الملايكه": 35, "براءه": 9, "التحريم": 66}


def surah_no(name):
    if not _NAMES:
        for n, s in ((s["n"], s) for s in tad_lib.bvp.load_const(os.path.join(REPO, "js", "data.js"), "SURAHS")):
            _NAMES[letters(s["arabic"])] = n
        for k, v in ALIAS.items():
            _NAMES.setdefault(k, v)
    k = letters(name)
    if k.startswith("سوره"):
        k = k[4:]
    return _NAMES.get(k)


def citations():
    if "cites" not in _BOOK:
        out = []
        for m in CITE.finditer(book()["clean"]):
            s = surah_no(m.group(1))
            if not s:
                continue
            a1 = int(m.group(2))
            a2 = int(m.group(3)) if m.group(3) else a1
            out.append((s, a1, a2, m.start(), m.end()))
        _BOOK["cites"] = out
    return _BOOK["cites"]


_TAD = {}


def tadabbur_verses(s):
    """The verses of surah s that have a tadabbur box (js/tadabbur.js)."""
    if not _TAD:
        tad = tad_lib.bvp.load_const(os.path.join(REPO, "js", "tadabbur.js"), "TADABBUR")
        for k, v in tad.items():
            _TAD[int(k)] = {a["n"] for a in v.get("ayat", [])}
    return _TAD.get(s, set())


# ------------------------------------------------------------------ finding his words
def find(text, after=0):
    """(start, end) in clean of `text` (book spelling) — the occurrence at or
    after `after` if there is one — or (None, how far it matched)."""
    bk = book()
    t = letters(text)
    if not t:
        return None, 0
    i0 = bisect.bisect_left(bk["off"], after)
    i = bk["nb"].find(t, i0)
    if i < 0:
        i = bk["nb"].find(t)
    if i < 0:
        lo, hi = 0, len(t)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if bk["nb"].find(t[:mid]) >= 0:
                lo = mid
            else:
                hi = mid - 1
        return None, lo
    return (bk["off"][i], bk["off"][i + len(t) - 1] + 1), None


_GRAMS = {}


def quran_grams(n):
    """Every n words in a row of the Mushaf (js/quran-text), as letters."""
    if n not in _GRAMS:
        g = set()
        for sn in range(1, 115):
            t = io.open(os.path.join(REPO, "js", "quran-text", "%d.js" % sn), encoding="utf-8").read()
            i = t.index("QURAN_TEXT[")
            d = json.loads(t[t.index("=", i) + 1: t.rindex("}") + 1])
            for v in d["a"]:
                w = [x for x in (letters(y) for y in v.replace("\u00a0", " ").split()) if x]
                for k in range(len(w) - n + 1):
                    g.add(tuple(w[k:k + n]))
        _GRAMS[n] = g
    return _GRAMS[n]


def _runs(seg, n):
    raw = [x for x in seg.split() if letters(x)]
    w = [letters(x) for x in raw]
    g = quran_grams(n)
    return [" ".join(raw[k:k + n]) for k in range(len(w) - n + 1) if tuple(w[k:k + n]) in g]


def unquoted_runs(text):
    """The rule of the site's own sentences (CLAUDE.md, the life pages): the
    Quran is quoted from js/quran-text, never retold word for word — four of a
    verse's words in a row outside ﴿﴾ is a verse typed loose; and « » are the
    hadith marks, so two words that stand together in a verse may not sit in
    them."""
    found = []
    for seg in re.split(r"﴿[^﴾]*﴾|«[^»]*»|\n", text):
        found += _runs(seg, 4)
    for seg in re.findall(r"«([^»]*)»", text):
        found += ["«%s»" % r for r in _runs(seg, 2)]
    return found


QREF = re.compile(r"\{(\d{1,3}):(\d{1,3})\|([^}]*)\}")


def book_form(s):
    return QREF.sub(lambda m: m.group(3), s)


CHAIN = re.compile(r"\{\d{1,3}:\d{1,3}\|[^}]*\}(?:\s*\{\d{1,3}:\d{1,3}\|[^}]*\})+")


def _one(m):
    return tad_lib.QF(int(m.group(1)), int(m.group(2)), m.group(3).strip())


def _chain(m):
    """{56:77|…}{56:78|…}: one quotation running on into the next verse is
    one ﴿…﴾, its verses joined with " ۝ " (as check-quran.sh reads them)."""
    refs = [(int(a), int(b), w.strip()) for a, b, w in QREF.findall(m.group(0))]
    if any(refs[i + 1][:2] != (refs[i][0], refs[i][1] + 1) for i in range(len(refs) - 1)):
        return QREF.sub(_one, m.group(0))
    return "﴿" + " ۝ ".join(tad_lib.QF(a, b, w).strip("﴿﴾") for a, b, w in refs) + "﴾"


def mushaf_form(s):
    return QREF.sub(_one, CHAIN.sub(_chain, s))


# ------------------------------------------------------------------ the notes
KEYS = ("h", "hAr", "said", "en", "ar", "link")


def read_notes(s):
    path = os.path.join(NOTES, "%d.txt" % s)
    text = io.open(path, encoding="utf-8").read()
    notes, cur, key = [], None, None
    for line in text.split("\n"):
        line = line.rstrip("\r")
        m = re.match(r"^===\s*(\d+)(?:\s*-\s*(\d+))?\s*$", line)
        if m:
            cur = {"a": [int(m.group(1)), int(m.group(2) or m.group(1))], "links": []}
            notes.append(cur)
            key = None
            continue
        m = re.match(r"^(%s):\s?(.*)$" % "|".join(KEYS), line)
        if m and cur is not None:
            key = m.group(1)
            if key == "link":
                cur["links"].append(m.group(2))
            else:
                cur[key] = m.group(2)
            continue
        if cur is not None and key and line.strip():
            if key == "link":
                cur["links"][-1] += " " + line.strip()
            else:
                cur[key] += "\n" + line.strip()
    return notes


def build_note(s, n, problems):
    where = "%d:%d" % (s, n["a"][0])
    for k in ("h", "hAr", "said", "en", "ar"):
        if not n.get(k, "").strip():
            problems.append("%s: no %s" % (where, k))
        if "﴿" in n.get(k, "") or "﴾" in n.get(k, ""):
            problems.append("%s: a ﴿ typed into %s — write {s:a|words}" % (where, k))
    pieces, spans, after = [], [], 0
    for ex in [e.strip() for e in n.get("said", "").split(" ... ") if e.strip()]:
        found, got = find(book_form(ex), after)
        if not found:
            t = letters(book_form(ex))
            problems.append("%s: not in the book after %d of %d letters: …%s…" % (
                where, got, len(t), book_form(ex)[:90]))
            continue
        spans.append(found)
        after = found[1]
        pieces.append(ex)
    if not spans:
        return None
    out = {"a": n["a"]}
    try:
        out["h"] = mushaf_form(n["h"])
        out["hAr"] = mushaf_form(n["hAr"])
        out["said"] = mushaf_form(" ... ".join(pieces))
        out["en"] = mushaf_form(n["en"])
        out["ar"] = mushaf_form(n["ar"])
        links = []
        for l in n["links"]:
            f = [x.strip() for x in l.split("|")]
            if len(f) != 4 or not re.match(r"^\d{1,3}:\d{1,3}$", f[0]):
                problems.append("%s: a link must be 's:a | words | English | Arabic': %r" % (where, l[:80]))
                continue
            ls, la = (int(x) for x in f[0].split(":"))
            links.append({"ref": f[0], "q": tad_lib.QF(ls, la, f[1]), "en": f[2], "ar": f[3]})
        out["links"] = links
    except SystemExit as e:                      # QF found no such words in the verse
        problems.append("%s: %s" % (where, e))
        return None
    for k in ("said", "hAr", "ar"):
        for r in unquoted_runs(out[k]):
            problems.append("%s: Mushaf words loose in %s (write {s:a|…}): %s" % (where, k, r))
    for l in out["links"]:
        for r in unquoted_runs(l["ar"]):
            problems.append("%s: Mushaf words loose in a link label: %s" % (where, r))
    pages = sorted({q for (a, b) in spans for q in range(page_at(a), page_at(b - 1) + 1)})
    out.update(v=1, p=pages[0], pe=pages[-1], book="M")
    if len(pages) != pages[-1] - pages[0] + 1:      # not one run: name each page (rgPagesText)
        out["pg"] = pages
    return out


HEAD = ("/* Ar-Raghib al-Isfahani (d. 502 AH) on Surah %d — GENERATED by tools/raghib/mufradat.py\n"
        "   from tools/raghib/notes/%d.txt, checked letter by letter against his al-Mufradat fi\n"
        "   Gharib al-Quran (OpenITI Shamela0023636, ed. al-Dawudi; page = the printed edition).\n"
        "   `said` is his own words; `en`/`ar` explain them in plain language; `links` are the\n"
        "   verses he connects it to, in the Mushaf's text. Do not edit by hand: edit the notes\n"
        "   and run the tool. */\n")


def note_line(o):
    return json.dumps(o, ensure_ascii=False)


def write_surah(s, notes):
    """js/raghib/<s>.js, or <s>-1.js, <s>-2.js … past PART_BYTES. Returns the parts."""
    notes = sorted(notes, key=lambda o: o["a"][0])
    groups, cur, size = [], [], 0
    for o in notes:
        b = len(note_line(o).encode("utf-8")) + 4
        if cur and size + b > PART_BYTES and o["a"][0] != cur[-1]["a"][0]:
            groups.append(cur)
            cur, size = [], 0
        cur.append(o)
        size += b
    if cur:
        groups.append(cur)
    for old in os.listdir(OUT):
        if re.match(r"^%d(-\d+)?\.js$" % s, old):
            os.remove(os.path.join(OUT, old))
    parts = []
    for k, g in enumerate(groups, 1):
        name = str(s) if len(groups) == 1 else "%d-%d" % (s, k)
        body = (HEAD % (s, s) + '(window.RAGHIB = window.RAGHIB || {})["%s"] = [\n' % name +
                ",\n".join("  " + note_line(o) for o in g) + "\n];\n")
        data = body.encode("utf-8")
        io.open(os.path.join(OUT, name + ".js"), "wb").write(data)
        parts.append([name, hashlib.sha1(data).hexdigest()[:10], g[0]["a"][0], g[-1]["a"][1]])
    return parts


def update_index(s, notes, parts):
    text = io.open(INDEX, encoding="utf-8").read()
    m = re.search(r"const RAGHIB_INDEX = (\{.*?\});\n", text, re.S)
    idx = json.loads(m.group(1))
    verses = sorted({a for o in notes for a in range(o["a"][0], o["a"][1] + 1)})
    entry = idx.get(str(s), {})
    entry["notes"] = {"n": len(notes), "verses": verses, "parts": parts}
    idx[str(s)] = entry
    idx = {k: idx[k] for k in sorted(idx, key=int)}
    new = text[:m.start(1)] + json.dumps(idx, ensure_ascii=False, separators=(",", ":")) + text[m.end(1):]
    io.open(INDEX, "w", encoding="utf-8", newline="").write(new)


def check(s, quiet=False):
    problems = []
    raw = read_notes(s)
    built = [b for b in (build_note(s, n, problems) for n in raw) if b]
    seen = {}
    for b in built:
        if b["a"][0] in seen:
            problems.append("%d:%d has two notes" % (s, b["a"][0]))
        seen[b["a"][0]] = 1
    if not quiet:
        for b in built:
            print("%d:%d  p.%s  %s" % (s, b["a"][0], ",".join(map(str, b["pg"])) if "pg" in b else
                                     "%d%s" % (b["p"], "-%d" % b["pe"] if b["pe"] != b["p"] else ""), b["h"][:70]))
        print("surah %d: %d notes, problems: %d" % (s, len(built), len(problems)))
        for p in problems:
            print("  ✗", p)
    return built, problems, len(raw)


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 1
    cmd = argv[1]
    if cmd == "cites":
        # --explained: only where he goes on to explain the verse itself ("أي:",
        # "يعني", "فمعناه", "قيل" straight after it). T = the verse has a tadabbur
        # box already, so his note joins it.
        s = int(argv[2])
        only = "--explained" in argv
        bk = book()
        tad = tadabbur_verses(s)
        rows = sorted((c for c in citations() if c[0] == s), key=lambda c: (c[1], c[3]))
        shown_n = 0
        for (_, a1, a2, st, en) in rows:
            after = bk["clean"][en:en + 40]
            if only and not re.match(r"^\s*[،,]?\s*(\(?\s*أي|أى|يعني|يعنى|فمعناه|معناه|قيل|فإنه|فهو|وقيل)", after):
                continue
            shown_n += 1
            ctx = re.sub(r"\s+", " ", bk["clean"][max(0, st - 150):min(len(bk["clean"]), en + 220)])
            print("%s %d:%s  [%s] p.%d  …%s…" % ("T" if a1 in tad else " ", s, a1 if a1 == a2 else "%d-%d" % (a1, a2),
                                              heading_before(st), page_at(st), ctx))
        print("%d of %d citations of surah %d" % (shown_n, len(rows), s))
        return 0
    if cmd == "verse":
        # verse 14:7 [before] [after]: every place he cites it, with his words
        # around it as printed (page ends tagged)
        vs, va = (int(x) for x in argv[2].split(":"))
        before = int(argv[3]) if len(argv) > 3 else 350
        after = int(argv[4]) if len(argv) > 4 else 600
        bk = book()
        rows = [c for c in citations() if c[0] == vs and c[1] <= va <= c[2]]
        for (_, a1, a2, st, en) in rows:
            print("—— [%s] p.%d" % (heading_before(st), page_at(st)))
            print(shown(max(0, st - before), min(len(bk["clean"]), en + after)).replace("\n", " ¶ "))
        print("%d citations of %d:%d" % (len(rows), vs, va))
        return 0
    if cmd == "show":
        found, got = find(argv[2])
        if not found:
            print("not found (matched %d letters)" % got)
            return 1
        width = int(argv[3]) if len(argv) > 3 else 1200
        a, b = found
        print("[%s] p.%d" % (heading_before(a), page_at(a)))
        print(shown(max(0, a - width // 3), min(len(book()["clean"]), b + width)))
        return 0
    if cmd in ("check", "write"):
        bad = 0
        for s in (int(x) for x in argv[2:]):
            built, problems, total = check(s)
            if problems or len(built) != total:
                bad += 1
                continue
            if cmd == "write":
                parts = write_surah(s, built)
                update_index(s, built, parts)
                print("wrote js/raghib/%s and the index" % ", ".join(p[0] + ".js" for p in parts))
        return 1 if bad else 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
