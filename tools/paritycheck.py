# -*- coding: utf-8 -*-
"""paritycheck.py — the English and the Arabic must say the same thing.

The owner (15 December 2026): "the English is not different than the Arabic.
So sometimes the English is something and the Arabic doesn't mention it. Make
sure that that doesn't happen."

Every data file in js/ pairs a text with its Arabic: title / titleAr,
detail / detailAr, plain / plainAr, h / hAr, en / ar ... and js/i18n.js maps
each English string of the static pages to its Arabic. This reads every pair
and reports the ones where one side says noticeably more than the other:

  LENGTH      the Arabic is far shorter (or longer) than its English, counted
              in letters: Arabic letters without tashkeel against English
              letters. The same content in Arabic runs at about 0.64 of the
              English here — half of all pairs between 0.59 and 0.69 (December
              2026; run with --stats to see the spread now). Flagged: under
              0.42 or over 1.0, about two thirds and one and a half times that.
  PARAGRAPHS  one side has more paragraphs (blank-line breaks) than the other.
  NUMBERS     a number of two digits or more in one language (a year, a
              count, a hadith number) that the other does not carry, in either
              digit style.

Pairs whose Arabic is Mushaf text (a verse beside its translation) are
skipped: a verse is not a translation of its English.

  python tools/paritycheck.py            the report, worst first
  python tools/paritycheck.py --stats    how the letter ratio is spread
  python tools/paritycheck.py --file js/golden.js   one file only
"""
import re, sys, os, glob, statistics, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.stdout.reconfigure(encoding="utf-8")

# Pairs that differ by design, with the reason, and what the design excuses:
# "all", or "shape" (length and paragraphs only — the numbers are still checked).
# Keep this list short.
STRUCTURAL = {
    # A dhikr's English "meaning" opens with its translation; the Arabic shows
    # the dhikr itself above it, so its "meaningAr" carries only the note.
    ("js/data.js", "meaning"): "all",
    # An end-times detail opens with the hadith in Arabic. The English then
    # translates it; the Arabic explains its hard words instead (a reader of
    # Arabic needs the gloss, not a translation). Same content, different shape.
    ("js/endmap.js", "detail"): "shape",
}

SKIP = {"js/tadabbur.js", "js/life-index.js", "js/miracles-index.js", "js/recent.js", "js/surah-names.js",
        "js/quran-search.js", "js/sitesearch.js", "js/main.js", "js/nav.js"}
# tadabbur.js is checked too, but on its own: it is 4 MB and has its own tools.

STR = r'"((?:[^"\\]|\\.)*)"'
FIELD = re.compile(r'(?<![\w$.])([A-Za-z_]\w*)\s*:\s*' + STR)
I18N = re.compile(r'^\s*' + STR + r'\s*:\s*' + STR, re.M | re.S)

MUSHAF = re.compile(r'[ۖ-ۭٱ]')        # Madinah marks, alif wasla
AR_LETTER = re.compile(r'[ء-غف-يٱ-ۓ]')
EN_LETTER = re.compile(r'[A-Za-z]')
TAG = re.compile(r'<[^>]+>')
AR_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")


def unescape(s):
    s = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), s)
    return s.replace('\\"', '"').replace("\\n", "\n").replace("\\'", "'")


# Arabic quoted INSIDE the English (a hadith in bold, a word) is on both sides;
# it is taken out of the Arabic before the Arabic is measured.
AR_RUN = re.compile(r"[\u0600-\u06FF][\u0600-\u06FF\s،؛؟.,:«»()*]{15,}")
TASHKEEL = re.compile(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640*«»]")


def flat(s):
    return re.sub(r"\s+", " ", TASHKEEL.sub("", s)).strip()


def arabic_own(en, ar):
    """The Arabic minus whatever Arabic the English already quotes."""
    a = flat(ar)
    for run in AR_RUN.findall(en):
        r = flat(run).strip(" .،,:")
        if len(r) >= 12:
            a = a.replace(r, " ")
    return a


HONORIFIC = re.compile(r"رضي الله عن(ه|ها|هما|هم)|عليه(ما)? السلام|رحمه(ا|م)? الله|صلى الله عليه وسلم")


def letters(s, rx):
    s = TAG.sub(" ", s)
    if rx is AR_LETTER:
        s = HONORIFIC.sub(" ", re.sub(r"[\u064B-\u065F\u0670\u0640]", "", s))
    return len(rx.findall(s))


def paras(s):
    return len([p for p in re.split(r"\n\s*\n", TAG.sub(" ", s)) if p.strip()])


def numbers(s, arabic=False):
    s = TAG.sub(" ", s)
    if arabic:
        s = s.translate(AR_DIGITS).replace("٬", "").replace("٫", ".")
        s = re.sub(r"^\s*\d+\s*·\s*", "", s)                 # "١٠ · …" list numbering
        s = re.sub(r"(\d+)\s*(ألف|آلاف)", lambda m: m.group(1) + "000", s)
        s = re.sub(r"(\d+)\s*مليون", lambda m: m.group(1) + "000000", s)
    else:                                               # "200 million" is ٢٠٠ مليون
        s = re.sub(r"(\d+)[ -]thousand\b", lambda m: m.group(1) + "000", s)
        s = re.sub(r"(\d+)[ -]million\b", lambda m: m.group(1) + "000000", s)
    s = re.sub(r"(?<=\d),(?=\d{3}\b)", "", s)          # 1,400 -> 1400
    s = re.sub(r"\b(\d\d)(\d\d)\s*[-–]\s*(\d\d)\b",     # 1872-76 -> 1872-1876
               lambda m: m.group(1) + m.group(2) + "-" + m.group(1) + m.group(3), s)
    out = set()
    for n in re.findall(r"\d+(?:\.\d+)?", s):
        if "." in n:
            n = n.rstrip("0").rstrip(".")
        n = n.lstrip("0") or "0"
        if len(n.split(".")[0]) >= 2 or "." in n:
            out.add(n)
    return out


# A number written out in words in the Arabic ("مئة وستٌّ وتسعون" for 196,
# "السبعينيات" for the 1970s) is the same number. Each part of the number must
# be there as a word: 196 needs مئة, تسع(ين|ون) and ست.
UNIT = {1: "(واحد|إحدى|احدى|أحد|حادي|أول|أوّل)", 2: "(اثن|اثنت|ثنت|ثاني)", 3: "(ثلاث|ثالث)",
        4: "(أربع|رابع)", 5: "(خمس|خامس)", 6: "(ست|سِت|سادس)", 7: "(سبع|سابع)",
        8: "(ثمان|ثامن)", 9: "(تسع|تاسع)"}
TENS = {2: "عشر(ين|ون)", 3: "ثلاث(ين|ون)", 4: "أربع(ين|ون)", 5: "خمس(ين|ون)", 6: "ست(ين|ون)",
        7: "سبع(ين|ون)", 8: "ثمان(ين|ون)", 9: "تسع(ين|ون)"}
DECADE = {0: "العقد الأول", 1: "العقد الثاني", 2: "عشرينيات", 3: "ثلاثينيات", 4: "أربعينيات",
          5: "خمسينيات", 6: "ستينيات", 7: "سبعينيات", 8: "ثمانينيات", 9: "تسعينيات"}


def in_words(n, ar, en):
    a = re.sub(r"[\u064B-\u065F\u0670\u0640]", "", ar).replace("أوّل", "أول")
    if n == "2.5" and re.search(r"ربع\s*(ال)?عشر", a):
        return True                             # 2.5% is ربع العشر, a quarter of a tenth
    if "." in n:
        whole, frac = n.split(".")
        return frac == "5" and "نصف" in a and (whole == "0" or in_words(whole, a, ""))
    y = int(n)
    if 1000 <= y <= 2099 and y % 10 == 0 and re.search(r"\b%ss\b" % n, en):
        if y % 100 == 0 and in_words(str(y // 100 + 1), "قرن " + a, ""):
            return True                         # the 1300s: the 14th century
        if DECADE[(y // 10) % 10] in a:
            return True                         # the 1890s: تسعينيات القرن التاسع عشر
    if y >= 100 and y % 100 == 0 and "قرن" in a and in_words(str(y // 100), a, ""):
        return True                             # 1400 years: أربعة عشر قرنًا
    parts = []
    th, rest = divmod(y, 1000)
    if th:
        parts.append("(ألف|آلاف|ألفين|ألفان)")
        if th >= 3:
            parts.append(UNIT.get(th % 10, "") if th < 10 else "")
    h, rest = divmod(rest, 100)
    if h == 1:
        parts.append("(مئة|مائة|مئه)")
    elif h == 2:
        parts.append("(مئت|مائت)")
    elif h:
        parts.append(UNIT[h] + "\\s?(مئة|مائة)")
    t, u = divmod(rest, 10)
    if t == 1:
        parts.append("عشر")
        if u:
            parts.append(UNIT[u])
    else:
        if t:
            parts.append(TENS[t])
        if u:
            parts.append(UNIT[u])
    return bool(parts) and all(re.search(p, a) for p in parts if p)


def surah_names():
    text = open(os.path.join(ROOT, "js", "surah-names.js"), encoding="utf-8").read()
    names = re.findall(r'"[^"]+":\s*"([^"]+)"', text)
    return {str(i + 1): alif(re.sub(r"[\u064B-\u065F\u0670]", "", n)) for i, n in enumerate(names)}


def alif(s):
    return re.sub("[أإآٱ]", "ا", s)


SURAH = surah_names()


def surah_named(n, ar, en):
    """n is the surah number of an "n:v" in the English, and the Arabic names the surah."""
    a = alif(re.sub(r"[\u064B-\u065F\u0670\u0640]", "", ar))
    return n in SURAH and re.search(r"(?<!\d)%s:\d" % n, en) and SURAH[n] in a


def same_year(n, others):
    """1085 CE in the English, 478 AH in the Arabic: the same date."""
    if "." in n:
        return False
    y = int(n)
    if not 600 <= y <= 2100:
        return False
    h = (y - 622) * 33 / 32
    return any("." not in o and abs(int(o) - h) <= 1.5 for o in others)


def pairs_in_data(path):
    text = open(path, encoding="utf-8").read()
    fields = [(m.group(1), m.group(2), m.start(), m.end()) for m in FIELD.finditer(text)]
    out = []

    def same_object(a, b):                   # no brace between the two fields
        lo, hi = (a, b) if a[2] < b[2] else (b, a)
        between = text[lo[3]:hi[2]]
        return "{" not in between and "}" not in between

    for i, (k, v, pos, end) in enumerate(fields):
        want = "ar" if k == "en" else (k + "Ar" if not k.endswith("Ar") and k != "ar" else None)
        if not want:
            continue
        partner = None
        for f in fields[i + 1:i + 40]:           # after it, in the same object
            if f[0] == k or not same_object(fields[i], f):
                break
            if f[0] == want:
                partner = f
                break
        if partner is None:                      # or just before it
            for f in reversed(fields[max(0, i - 40):i]):
                if f[0] == k or not same_object(fields[i], f):
                    break
                if f[0] == want:
                    partner = f
                    break
        if partner:
            out.append((k, unescape(v), unescape(partner[1]), text.count("\n", 0, pos) + 1))
    return out


def pairs_in_i18n(path):
    text = open(path, encoding="utf-8").read()
    return [("i18n", unescape(m.group(1)), unescape(m.group(2)), text.count("\n", 0, m.start()) + 1)
            for m in I18N.finditer(text)
            if EN_LETTER.search(m.group(1)) and AR_LETTER.search(m.group(2))]


# The pages themselves: an English element and the Arabic one right after it,
# <span class="en-only">…</span><span class="ar-only">…</span> and the same with
# p, div, h2, h3, li — written straight into the HTML, not through js/.
HTML_PAIR = re.compile(
    r'<(span|p|div|h[1-6]|li|strong)\b[^>]*class="[^"]*\ben-only\b[^"]*"[^>]*>((?:(?!</\1>|<\1\b).)*)</\1>\s*'
    r'<(span|p|div|h[1-6]|li|strong)\b[^>]*(?:class="[^"]*\bar-only\b[^"]*"|dir="rtl")[^>]*>((?:(?!</\3>|<\3\b).)*)</\3>', re.S)


def pairs_in_html(path):
    text = open(path, encoding="utf-8").read()
    text = re.sub(r"<script\b.*?</script>", lambda m: "\n" * m.group(0).count("\n"), text, flags=re.S)
    return [("html", html.unescape(m.group(2)), html.unescape(m.group(4)), text.count("\n", 0, m.start()) + 1)
            for m in HTML_PAIR.finditer(text)]


def vowelled(ar):
    a = len(AR_LETTER.findall(ar))
    return a >= 20 and len(re.findall(r"[\u064B-\u0652]", ar)) >= 0.5 * a


def untranslated(en):
    """English text that is mostly Arabic: a quotation nobody translated."""
    a = len(AR_LETTER.findall(en))
    e = len(EN_LETTER.findall(TAG.sub(" ", en)))
    return a >= 40 and a > 0.6 * e


def audit(files):
    rows = []
    for path in files:
        rel = os.path.relpath(path, ROOT).replace("\\", "/")
        prs = (pairs_in_i18n(path) if rel == "js/i18n.js" else
               pairs_in_html(path) if rel.endswith(".html") else pairs_in_data(path))
        for key, en, ar, line in prs:
            if not ar.strip() or not en.strip():
                continue
            if untranslated(en) and not MUSHAF.search(en):
                rows.append(dict(file=rel, line=line, key=key, el=0, al=0, ratio=0,
                                 flags=["ARABIC QUOTED, NOT TRANSLATED IN THE ENGLISH"], gap=999, en=en, ar=ar))
                continue
            if MUSHAF.search(ar):
                continue
            why = STRUCTURAL.get((rel, key))
            if why == "all":
                continue
            el, al = letters(en, EN_LETTER), letters(arabic_own(en, ar), AR_LETTER)
            if el < 40:                          # labels and names: not a sentence
                continue
            ratio = al / el
            pe, pa = paras(en), paras(ar)
            ne, na = numbers(en), numbers(ar, True)
            num = lambda n: float(n)
            miss_ar = sorted((n for n in ne - na if not same_year(n, na) and not in_words(n, ar, en)
                              and not surah_named(n, ar, en)), key=num)
            miss_en = sorted((n for n in na - ne if not any(same_year(e, {n}) for e in ne)), key=num)
            flags = []
            if why == "shape":
                pe = pa = ratio = 0.64
            if ratio < 0.42 and el >= 120 and not vowelled(ar):
                flags.append("ARABIC SHORT %.2f" % ratio)
            if ratio > 1.0 and al >= 120:
                flags.append("ARABIC LONG %.2f" % ratio)
            if pe != pa:
                flags.append("PARAGRAPHS en %d / ar %d" % (pe, pa))
            if miss_ar:
                flags.append("NOT IN ARABIC: " + " ".join(miss_ar))
            if miss_en:
                flags.append("NOT IN ENGLISH: " + " ".join(miss_en))
            # how much is missing, in English letters: the size of the gap
            gap = abs(el * 0.64 - al) / 0.64 if flags else 0
            rows.append(dict(file=rel, line=line, key=key, el=el, al=al, ratio=ratio,
                             flags=flags, gap=gap, en=en, ar=ar))
    return rows


def main():
    args = sys.argv[1:]
    if "--file" in args:
        files = [os.path.join(ROOT, args[args.index("--file") + 1])]
    else:
        files = sorted(f for f in glob.glob(os.path.join(ROOT, "js", "*.js"))
                       if os.path.relpath(f, ROOT).replace("\\", "/") not in SKIP
                       and not f.endswith(".min.js"))
        files += sorted(glob.glob(os.path.join(ROOT, "*.html")))
        if "--tadabbur" in args:
            files = [os.path.join(ROOT, "js", "tadabbur.js")]
    rows = audit(files)
    if "--stats" in args:
        rs = sorted(r["ratio"] for r in rows if r["el"] >= 120)
        q = lambda p: rs[int(p * (len(rs) - 1))]
        print("pairs with 120+ English letters: %d" % len(rs))
        print("ratio Arabic/English letters: p5 %.2f  p25 %.2f  median %.2f  p75 %.2f  p95 %.2f"
              % (q(.05), q(.25), statistics.median(rs), q(.75), q(.95)))
        return
    bad = sorted((r for r in rows if r["flags"]), key=lambda r: -r["gap"])
    by_file = {}
    for r in bad:
        by_file[r["file"]] = by_file.get(r["file"], 0) + 1
    print("pairs read: %d   flagged: %d" % (len(rows), len(bad)))
    print("by file: " + ", ".join("%s %d" % kv for kv in sorted(by_file.items(), key=lambda kv: -kv[1])))
    limit = int(args[args.index("--top") + 1]) if "--top" in args else 40
    for r in bad[:limit]:
        print("\n%s:%d  [%s]  %s" % (r["file"], r["line"], r["key"], " | ".join(r["flags"])))
        print("   EN: " + r["en"].replace("\n", " ¶ ")[:300])
        print("   AR: " + r["ar"].replace("\n", " ¶ ")[:300])
    if "--check" in args:
        sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
