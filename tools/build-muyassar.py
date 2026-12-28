#!/usr/bin/env python
"""al-Tafsir al-Muyassar under every verse: builds js/muyassar/<surah>.js.

WHAT IT IS. "التفسير الميسّر" — the plain explanation of every verse written
by a committee of scholars for the King Fahd Glorious Quran Printing Complex
(Madinah). On the Arabic page of the Quran reader it is the line under each
verse (js/quran.js, iitwMuyHtml), the way Saheeh International is the line
under each verse on the English page. The owner approved "a simple tafsir
for every verse" on 28 December 2026.

WHERE IT COMES FROM. QuranEnc.com (موسوعة القرآن الكريم), key
arabic_moyassar, version VERSION below. QuranEnc's terms, read on its
browse page on 28 December 2026, allow republishing on these conditions,
and every one of them is kept:
  1. no change, addition or deletion to the text — this script writes the
     API's "translation" field exactly as it came, and --check proves it;
  2. name the publisher and the source (the reader prints both above the
     first verse, with a link to the surah on QuranEnc);
  3. name the version number (the same note, and the header of every file);
  4. keep it updated — run --check now and then: it compares the files with
     the API, verse by verse;
  5. no unsuitable advertising (the site has none).

USAGE
  python -X utf8 tools/build-muyassar.py              download, then write
  python -X utf8 tools/build-muyassar.py --from DIR   use DIR/<s>.json saved
                                                      from the same API
  python -X utf8 tools/build-muyassar.py --check      the files are whole and
                                                      match the API (needs
                                                      the network)
  python -X utf8 tools/build-muyassar.py --check-local  the files are whole
                                                      (6236 verses, the same
                                                      count as the Mushaf)
"""
import io, json, os, re, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "js", "muyassar")
KEY = "arabic_moyassar"
VERSION = "1.0.1"
API = "https://quranenc.com/api/v1/translation/sura/" + KEY + "/%d"
HEAD = ("/* Surah %d — %d verses. al-Tafsir al-Muyassar (التفسير الميسّر), King Fahd\n"
        "   Glorious Quran Printing Complex, exactly as published on QuranEnc.com\n"
        "   (key " + KEY + ", version " + VERSION + "). Written by\n"
        "   tools/build-muyassar.py. NEVER EDIT A WORD HERE: the licence allows\n"
        "   republishing only without change. Loaded on demand by js/quran.js. */\n")


def mushaf_counts():
    counts = {}
    for s in range(1, 115):
        t = io.open(os.path.join(ROOT, "js", "quran-text", "%d.js" % s), encoding="utf-8").read()
        d = json.loads(t[t.index("=", t.index("QURAN_TEXT[")) + 1: t.rindex("}") + 1])
        counts[s] = len(d["a"])
    return counts


def fetch(s):
    for attempt in range(4):
        try:
            req = urllib.request.Request(API % s, headers={"User-Agent": "site-builder"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read().decode("utf-8"))["result"]
        except Exception as e:  # noqa: BLE001 - retried, then reported
            err = e
            time.sleep(2 + attempt * 3)
    raise SystemExit("surah %d: the API did not answer (%s)" % (s, err))


def verses_from(result, s, n):
    """The texts in verse order, after proving the reply is the whole surah."""
    got = {}
    for v in result:
        if int(v["sura"]) != s:
            raise SystemExit("surah %d: the reply holds a verse of surah %s" % (s, v["sura"]))
        got[int(v["aya"])] = v["translation"]
    if sorted(got) != list(range(1, n + 1)):
        raise SystemExit("surah %d: %d verses in the Mushaf, the reply has %d" % (s, n, len(got)))
    out = [got[a] for a in range(1, n + 1)]
    for a, t in enumerate(out, 1):
        if not t.strip():
            raise SystemExit("surah %d verse %d: empty" % (s, a))
    return out


def read_file(s):
    p = os.path.join(OUT, "%d.js" % s)
    t = io.open(p, encoding="utf-8").read()
    m = re.search(r'\["%d"\] = (\[.*\]);\s*$' % s, t, re.S)
    if not m:
        raise SystemExit("%s: not in the expected shape" % p)
    return json.loads(m.group(1))


def write_file(s, texts):
    body = ",\n".join(json.dumps(t, ensure_ascii=False) for t in texts)
    txt = (HEAD % (s, len(texts)) +
           '(window.MUYASSAR = window.MUYASSAR || {})["%d"] = [\n%s\n];\n' % (s, body))
    io.open(os.path.join(OUT, "%d.js" % s), "w", encoding="utf-8", newline="\n").write(txt)
    if read_file(s) != texts:
        raise SystemExit("surah %d: the file does not read back as written" % s)


def main():
    args = sys.argv[1:]
    counts = mushaf_counts()
    if "--check-local" in args or "--check" in args:
        bad = total = 0
        for s in range(1, 115):
            try:
                texts = read_file(s)
            except (OSError, SystemExit) as e:
                print("MISSING/BROKEN", s, e)
                bad += 1
                continue
            total += len(texts)
            if len(texts) != counts[s]:
                print("surah %d: %d verses in the Mushaf, %d in the file" % (s, counts[s], len(texts)))
                bad += 1
            if "--check" in args:
                live = verses_from(fetch(s), s, counts[s])
                for a, (x, y) in enumerate(zip(texts, live), 1):
                    if x != y:
                        print("surah %d verse %d differs from QuranEnc — rebuild (the text was updated?)" % (s, a))
                        bad += 1
        print("muyassar: %d verses in 114 files, %d problems" % (total, bad))
        sys.exit(1 if bad else 0)

    src = None
    if "--from" in args:
        src = args[args.index("--from") + 1]
    os.makedirs(OUT, exist_ok=True)
    total = 0
    for s in range(1, 115):
        if src:
            result = json.load(io.open(os.path.join(src, "%d.json" % s), encoding="utf-8"))["result"]
        else:
            result = fetch(s)
        texts = verses_from(result, s, counts[s])
        write_file(s, texts)
        total += len(texts)
    print("wrote js/muyassar/: 114 files, %d verses (QuranEnc %s, version %s)" % (total, KEY, VERSION))


if __name__ == "__main__":
    main()
