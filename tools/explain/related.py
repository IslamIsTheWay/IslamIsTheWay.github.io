# -*- coding: utf-8 -*-
"""Which verses explain this verse — taken from four books, not from anybody's memory.

THE OWNER, 29 December 2026: "explain the verses by the verses connected to
them, and link them in some way", for the whole Quran.

THE SOURCES. Ibn Kathir (d. 774 AH) explains a verse by quoting others:
«كما قال تعالى: ﴿…﴾ [محمد: ٣١]». Muhammad al-Amin ash-Shanqiti (d. 1393 AH)
wrote a whole tafsir of that kind, أضواء البيان في إيضاح القرآن بالقرآن.
Muhammad Sayyid Tantawi (التفسير الوسيط) goes verse by verse and says «وشبيه
بهذه الآية قوله تعالى»; al-Baghawi (d. 516 AH) says «نظيره قوله تعالى». Nothing of their prose is copied here: only the FACT that, explaining verse X,
the book quotes verse Y. The words of Y are then cut from the Mushaf's own text.

HOW A LINK EARNS ITS PLACE
  1. the book prints the quotation in ﴿…﴾ with the surah and number after it;
  2. the quoted words are found in that very verse of the Mushaf, letter by
     letter after both are reduced to their consonants (the printed books use
     ordinary spelling, the Mushaf its own). When the number printed beside it
     is off, or there is none, the words themselves decide — only if one verse
     in the whole Quran holds them; otherwise the quotation is dropped;
  3. the words before it introduce it as an explanation (كما قال, كقوله,
     بيّنه بقوله, …) or continue such a list; the rest rank below;
  4. verses read together with X already (its own passage) are left out;
  5. Ibn Kathir and al-Baghawi often explain several verses in one passage.
     The verse meant is the one whose words they quoted last;
  6. a verse is also quoted for its GRAMMAR («كاذبة» is a noun like «لاغية»),
     which explains nothing to a reader. So the two verses are compared by the
     roots of their words (rare roots weigh more): a link one book makes with
     no shared root stays only if Ibn Kathir or ash-Shanqiti makes it, in so
     many words, right after quoting the verse, and not in a grammar note.
At most five are kept for a verse, those most of the books quote first. A verse
with fewer gets the verses it is itself quoted to explain: the tie is the same.

    python -X utf8 tools/explain/related.py DIR     DIR holds one folder of <s>.json for
                                                    each of BOOKS (the files of
                                                    github.com/spa5k/tafsir_api), and
                                                    morph.txt beside or above it (the
                                                    roots: github.com/mustafa0x/quran-morphology)
writes tools/explain/related.json: {"2:155": [["47:31", "k", 0, 7], …]}
   (words 0-7 of the verse, or a passage "10:96-97" whole;
    k = Ibn Kathir, s = ash-Shanqiti, w = Tantawi, b = al-Baghawi)
"""
import io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
KEEP = 5
BOOKS = (("k", "ar-tafsir-ibn-kathir"), ("s", "adwa-al-bayan"), ("w", "ar-tafsir-al-wasit"), ("b", "ar-tafsir-al-baghawi"))

NAMES = """الفاتحة|البقرة|آل عمران|النساء|المائدة|الأنعام|الأعراف|الأنفال|التوبة,براءة|يونس|هود|يوسف|الرعد|إبراهيم|الحجر|النحل|الإسراء,بني إسرائيل|الكهف|مريم|طه|الأنبياء|الحج|المؤمنون|النور|الفرقان|الشعراء|النمل|القصص|العنكبوت|الروم|لقمان|السجدة|الأحزاب|سبأ,سبإ|فاطر|يس|الصافات|ص|الزمر|غافر,المؤمن|فصلت|الشورى|الزخرف|الدخان|الجاثية|الأحقاف|محمد,القتال|الفتح|الحجرات|ق|الذاريات|الطور|النجم|القمر|الرحمن|الواقعة|الحديد|المجادلة|الحشر|الممتحنة|الصف|الجمعة|المنافقون|التغابن|الطلاق|التحريم|الملك|القلم|الحاقة|المعارج|نوح|الجن|المزمل|المدثر|القيامة|الإنسان,الدهر|المرسلات|النبأ,النبإ|النازعات|عبس|التكوير|الانفطار|المطففين|الانشقاق|البروج|الطارق|الأعلى|الغاشية|الفجر|البلد|الشمس|الليل|الضحى|الشرح|التين|العلق|القدر|البينة|الزلزلة|العاديات|القارعة|التكاثر|العصر|الهمزة|الفيل|قريش|الماعون|الكوثر|الكافرون|النصر|المسد|الإخلاص|الفلق|الناس""".split("|")

MARKS = re.compile("[\u0610-\u061a\u064b-\u065f\u06d6-\u06dc\u06df-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0640]")
WEAK = re.compile("[اأإآٱىويءؤئٰۥۦ\u0670\u0654\u0655\u06e5\u06e6]")


def bare(t):
    return re.sub("[أإآٱ]", "ا", MARKS.sub("", t.replace("\u0670", ""))).replace("ى", "ي")


def bones(t):
    t = WEAK.sub("", MARKS.sub("", t))
    return re.sub("[^\u0621-\u064a]", "", t.replace("ة", "ت"))


SURAH = {}
for _i, _n in enumerate(NAMES):
    for _x in _n.split(","):
        SURAH[bare(_x)] = _i + 1


def mushaf():
    out = {}
    for s in range(1, 115):
        t = io.open(os.path.join(ROOT, "js", "quran-text", "%d.js" % s), encoding="utf-8").read()
        d = json.loads(t[t.index("=", t.index("QURAN_TEXT[")) + 1: t.rindex("}") + 1])
        for a, v in enumerate(d["a"], 1):
            words = v.split(" ")
            chars, owner = [], []
            for i, w in enumerate(words):
                b = bones(w)
                chars.append(b); owner += [i] * len(b)
            out[(s, a)] = (words, "".join(chars), owner)
    return out


def find(m, ref, quote):
    """the words i..j of verse `ref` that the quotation holds, or None"""
    if ref not in m: return None
    b = bones(quote)
    if len(b) < 3: return None
    words, text, owner = m[ref]
    at = text.find(b)
    if at < 0: return None
    return owner[at], owner[at + len(b) - 1]


REF = re.compile(r"((?:﴿[^﴿﴾]+﴾[\s.،,]*(?:الآي(?:ة|ات|تين|تان)?[\s.،,]*)?)+)\[\s*(?:سورة\s+)?([^\[\]﴿﴾:]{1,24}?)\s*:\s*([٠-٩0-9][٠-٩0-9\s،,و\-–:]*)\]")
CUE = re.compile("(شبيه|في هذا المعني|في معني هذه|في معناها|كما قال|كما في قول|كقول|وكقول|مثل قول|ومثل|نظير|ونظير|شبيه|كما اخبر|كما بين|بينه|بين ذلك|وبين|بينت|اوضح|يوضح|وضح|صرح|يدل عل|يدل ل|ويدل|دل علي|يشهد|يفسر|فسر|في الايه الاخري|في ايه اخري|في موضع|في مواضع|في ايات|مبينا|وهذا كقول|وهذه الايه كقول|وهذه كقول|كما اشار|اشار ال|الي هذا|كما ذكر|كما تقدم|ومن الايات|من الايات|ومن ادله|كما وصف|كما امر|كما حك)")
CHAIN = re.compile("^(?:و|ف|ثم )?(?:قال|قوله|كقوله|وقوله|قول|وفي|في|قال تعالي|جل|عز|الله|تعالي|سبحانه|ايضا|:| )+")
DIG = {ord(c): str(i) for i, c in enumerate("٠١٢٣٤٥٦٧٨٩")}


def numbers(t):
    t = t.translate(DIG)
    out = []
    for part in re.split("[،,و]", t):
        n = [int(x) for x in re.findall(r"\d+", part)]
        if len(n) >= 2 and re.search("[-–]", part) and 0 <= n[1] - n[0] <= 25: out += range(n[0], n[1] + 1)
        else: out += n
    return out


def strip_notes(t):
    t = re.sub(r"\[\[.*?\]\]", " ", t, flags=re.S)
    return MARKS.sub("", t)


def everywhere(m):
    """the whole Mushaf as one line of consonants, to find a quotation the book
    gives without its number"""
    line, start = [], []
    at = 0
    for v in sorted(m):
        start.append((at, v)); line.append(m[v][1]); at += len(m[v][1]) + 1
    return "|".join(line), start


def find_alone(m, whole, quote):
    """the one verse of the Quran that holds these words; None if none or several"""
    b = bones(quote)
    if len(b) < 10: return None
    line, start = whole
    at = line.find(b)
    if at < 0 or line.find(b, at + 1) >= 0: return None
    lo, hi = 0, len(start) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if start[mid][0] <= at: lo = mid
        else: hi = mid - 1
    return start[lo][1]


def pieces(q):
    """a printed quotation may run over several verses: «… * …», «… . …»"""
    return [x for x in re.split(r"\s*(?:\*|\.\.+|…|\.(?=\s)|الي قوله|إلى قوله)\s*", q) if bones(x)]


def scan(text, own, m, whole, stats):
    """every quotation of another verse in this passage, with the verse of the
    passage being explained when it is made: (here, surah, first, last, words, cue, sure)"""
    t = strip_notes(text)
    if "﴿" not in t:                             # Tantawi's edition prints the verses in ( … )
        t = re.sub(r"\(\s*([^()]{3,900}?)\s*\)", lambda x: "﴿" + x.group(1) + "﴾", t)
    here, seen_at, last_end, last_cue, got = own[0], 0, -999, 0, []
    events = [(x.start(), "ref", x) for x in REF.finditer(t)]
    taken = [(x.start(), x.end()) for _, _, x in events]
    for q in re.finditer(r"﴿([^﴿﴾]+)﴾", t):
        if not any(a <= q.start() < b for a, b in taken): events.append((q.start(), "bare", q))
    for pos, kind, x in sorted(events, key=lambda e: e[0]):
        found = []                              # the verses quoted, in order
        if kind == "bare":
            mine = [v for v in own if any(find(m, v, p) for p in pieces(x.group(1)))]
            if mine: here, seen_at = mine[0], pos; continue   # the passage's own words: where we are in it
            for p in pieces(x.group(1)):
                v = find_alone(m, whole, p)
                if v: found.append((v, find(m, v, p)))
            if not found: continue
            stats["found by its words"] += 1
        else:
            name = SURAH.get(bare(x.group(2)).strip())
            if not name: stats["name"] += 1; continue
            nums = numbers(x.group(3))
            for q in re.findall(r"﴿([^﴿﴾]+)﴾", x.group(1)):
                for p in pieces(q):
                    v = next(((name, a) for a in nums if find(m, (name, a), p)), None)
                    if not v:                   # the number printed is off by a verse or two
                        v = find_alone(m, whole, p)
                        if v and v[0] != name: v = None
                    if v: found.append((v, find(m, v, p)))
            stats["ok" if found else "dropped: not in the Mushaf there"] += 1
            if not found: continue
        before = bare(t[max(0, pos - 70): pos]).split("﴾")[-1]
        grammar = bool(GRAMMAR.search(bare(t[max(0, pos - 130): pos])))
        cue = 3 if CUE.search(before) else 0
        if not cue and pos - last_end < 45 and last_cue and CHAIN.match(before.strip() or " "): cue = 2
        last_end, last_cue = x.end(), cue
        run = [found[0]]
        for f in found[1:] + [None]:
            if f and f[0][0] == run[-1][0][0] and f[0][1] in (run[-1][0][1], run[-1][0][1] + 1): run.append(f); continue
            first, last = run[0][0], run[-1][0]
            if first in own: here, seen_at = first, pos
            else:
                words = (min(r[1][0] for r in run), max(r[1][1] for r in run)) if first == last else None
                got.append((here, first[0], first[1], last[1], words, cue, (len(own) == 1 or pos - seen_at < 500) and not grammar))
            if f: run = [f]
    return got


GRAMMAR = re.compile("(مصدر|معطوف|عطف علي|مفعول|اعراب|منصوب|مجزوم|مرفوع|مجرور|محذوف|ضمير|قراءه|قرا |قرئ|قراءات|لغه|لغات|زائده|صله|جواب الشرط|استثناء|بمعني|اسم فاعل|صفه ل|خبر ل|تقديم وتاخير|الامر هنا|واللام|والباء|والفاء|والواو|التفات|مجاز|وضع|يقال|ومنه|منه قول|اصل ال|واصله|العرب|لفظ|كلمه |الماده|اطلاق|يطلق|تطلق)")


def roots(src):
    """the roots of every word: {(surah, verse): {word: root}}, and how rare each is"""
    import collections, math
    p = next(x for x in (os.path.join(src, "morph.txt"), os.path.join(src, "..", "morph.txt")) if os.path.exists(x))
    at, df = collections.defaultdict(dict), collections.Counter()
    for l in io.open(p, encoding="utf-8"):
        c = l.rstrip("\n").split("\t")
        r = re.search(r"ROOT:([^|]+)", c[3]) if len(c) > 3 else None
        if r:
            s, a, w, _ = map(int, c[0].split(":"))
            at[(s, a)][w - 1] = r.group(1)
    for v in at: df.update(set(at[v].values()))
    return at, {r: math.log(6236 / n) for r, n in df.items()}


def alike(R, m, v, ref, w):
    """how much of the meaning the two verses share: the weight of their common roots"""
    at, weight = R
    mine = set(at[v].values())
    theirs = set()
    for a in range(ref[1], ref[2] + 1):
        d = at[(ref[0], a)]
        whole = not w or (d and max(d) >= len(m[(ref[0], a)][0]))        # words counted differently: take the verse
        theirs |= {r for i, r in d.items() if whole or w[0] <= i <= w[1]}
    return sum(weight[r] for r in mine & theirs if weight[r] > 1.7)


def load(folder, s):
    d = json.load(io.open(os.path.join(folder, "%d.json" % s), encoding="utf-8"))
    return [(x["ayah"], x.get("text") or "") for x in (d if isinstance(d, list) else d.get("ayahs", d))]


def main(src):
    import collections
    m = mushaf()
    whole, R = everywhere(m), roots(src)
    links = collections.defaultdict(dict)       # verse -> (surah, first, last) -> what is known of it
    for key, folder in BOOKS:
        stats = collections.Counter()
        for s in range(1, 115):
            rows = load(os.path.join(src, folder), s)
            i = 0
            while i < len(rows):
                j = i
                while j + 1 < len(rows) and rows[j + 1][1] == rows[i][1] and rows[i][1]: j += 1
                own = [(s, rows[k][0]) for k in range(i, j + 1)]
                for n, (v, su, a1, a2, w, cue, sure) in enumerate(scan(rows[i][1], own, m, whole, stats)):
                    if a2 - a1 > 4: continue                             # a whole story, not an explanation
                    ref = next((r for r in links[v] if r[0] == su and r[1] <= a1 and a2 <= r[2]), None)
                    if not ref:
                        ref = (su, a1, a2)
                        inside = [r for r in links[v] if r[0] == su and a1 <= r[1] and r[2] <= a2]
                        old = [links[v].pop(r) for r in inside]
                        links[v][ref] = {"sure": any(o["sure"] for o in old), "w": w, "cue": max([0] + [o["cue"] for o in old]),
                                         "src": set().union(*[o["src"] for o in old]) if old else set(),
                                         "n": sum(o["n"] for o in old), "at": min([n] + [o["at"] for o in old])}
                    e = links[v][ref]
                    e["sure"] = e["sure"] or sure
                    e["cue"] = max(e["cue"], cue); e["src"].add(key); e["n"] += 1; e["at"] = min(e["at"], n)
                    if w and e["w"] and ref[1] == ref[2]: e["w"] = (min(w[0], e["w"][0]), max(w[1], e["w"][1]))
                i = j + 1
        print(folder, dict(stats))
    sizes = collections.Counter(s for s, _ in m)
    no = {tuple(l.split()) for l in io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "not-ties.txt"), encoding="utf-8")
          if l.strip() and not l.startswith("#")}       # read by eye and left out
    good = collections.defaultdict(list)
    for v in links:
        for ref, e in links[v].items():
            if ref[0] == v[0] and (ref[1] - 5 <= v[1] <= ref[2] + 5 or sizes[v[0]] <= 20): continue   # read with it already
            if ("%d:%d" % v, "%d:%d" % ref[:2]) in no: continue
            same, books = alike(R, m, v, ref, e["w"]), len(e["src"])
            main = bool(e["src"] & {"k", "s"})
            if not (same >= 3 or (same >= 1.7 and main and e["cue"]) or (main and e["cue"] == 3 and e["sure"])
                    or (books >= 2 and e["sure"] and main)): continue
            score = e["cue"] + 3 * (books - 1) + min(same, 9) * .45 + min(e["n"] - 1, 2) * .5 - min(e["at"], 20) * .06
            good[v].append((-score, ref, e["w"], "".join(k for k, _ in BOOKS if k in e["src"]), same >= 1.7 or books > 1))
    back = collections.defaultdict(list)          # the other way round
    for v in good:
        for score, ref, w, src, close in good[v]:
            if ref[1] == ref[2] and close: back[(ref[0], ref[1])].append((score, v + (v[1],), None, src, True))
    out = {}
    for v in sorted(set(good) | set(back)):
        rows = sorted((r for r in good[v] if r[4]), key=lambda r: (r[0], r[1]))[:KEEP]
        if len(rows) < 2:                         # a link with no shared word: only where there is little else
            rows += sorted((r for r in good[v] if not r[4]), key=lambda r: (r[0], r[1]))[:2 - len(rows)]
        for r in sorted(back[v], key=lambda r: (r[0], r[1])):
            if len(rows) >= KEEP: break
            if not any(x[1][0] == r[1][0] and x[1][1] <= r[1][1] <= x[1][2] for x in rows): rows.append(r)
        out["%d:%d" % v] = [["%d:%d" % r[:2] + ("-%d" % r[2] if r[2] > r[1] else ""), src]
                           + (list(w) if w and r[1] == r[2] else []) for _, r, w, src, _ in rows]
    p = os.path.join(HERE, "related.json")
    io.open(p, "w", encoding="utf-8", newline="").write(
        "{\n" + ",\n".join('"%s":%s' % (k, json.dumps(x, separators=(",", ":"))) for k, x in out.items()) + "\n}\n")
    n = sum(len(x) for x in out.values())
    if "--weak" in sys.argv:                      # links with no shared root: to be read by eye
        for v in sorted(good):
            for r in sorted(good[v], key=lambda r: (r[0], r[1])):
                if not r[4] and ["%d:%d" % r[1][:2] + ("-%d" % r[1][2] if r[1][2] > r[1][1] else ""), r[3]] == [x for y in out.get("%d:%d" % v, []) for x in [y[:2]] if x[0].startswith("%d:%d" % r[1][:2])][:1][0:1][0] if any(y[0].startswith("%d:%d" % r[1][:2]) for y in out.get("%d:%d" % v, [])) else False:
                    print("weak %d:%d %d:%d" % (v + r[1][:2]))
    print("%d verses have verses that explain them, %d links (%d made by two books or more), %d KB"
          % (len(out), n, sum(1 for x in out.values() for y in x if len(y[1]) > 1), os.path.getsize(p) // 1024))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main(sys.argv[1])
