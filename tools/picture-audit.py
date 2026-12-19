"""Audit every picture on the site (added 19 December 2026; see
HANDOFF/IMPROVEMENTS-BACKLOG.md).

    python tools/picture-audit.py <output folder>

Prints, for each image under the repo: size, pixels, where it is used (with
the line that uses it), exact duplicates (same bytes) and near-duplicates
(dHash; a "-sm" phone variant of the same file is expected). Writes a
numbered contact sheet, site_pictures_sheet.jpg, plus site_pictures_legend.txt,
into the output folder, so the pictures can be judged side by side (or given
to Gemini). Read-only on the repo. Needs Pillow.

Different crops of one photograph are NOT caught by dHash: mosque-blue-1 (in
the home gallery until 19 December 2026) and mosque-night were the same shot,
and only the sheet showed it. Look at the sheet as well.
"""
import os, re, sys, hashlib
from collections import defaultdict
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace("\\", "/")
OUT = sys.argv[1]
IMG_EXT = (".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif")
TXT_EXT = (".html", ".js", ".css", ".json", ".webmanifest", ".xml")
SKIP = {".git", ".claude", "node_modules", "HANDOFF", "tools", "tests"}

imgs, texts = [], {}
for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if d not in SKIP]
    for f in fn:
        p = os.path.join(dp, f).replace("\\", "/")
        rel = p[len(ROOT) + 1:]
        if f.lower().endswith(IMG_EXT):
            imgs.append(rel)
        elif f.lower().endswith(TXT_EXT):
            try:
                texts[rel] = open(p, encoding="utf-8").read()
            except Exception:
                pass

def group(rel):
    for g in ("verse/", "life/"):
        if rel.startswith(g) and rel.count("/") == 1:
            return g + "*"
    return rel

def dhash(im, n=16):
    g = im.convert("L").resize((n + 1, n), Image.LANCZOS)
    px = g.tobytes()
    return [px[r * (n + 1) + c] > px[r * (n + 1) + c + 1] for r in range(n) for c in range(n)]

rows = []
for rel in sorted(imgs):
    p = ROOT + "/" + rel
    b = open(p, "rb").read()
    base = os.path.basename(rel)
    refs, ctx = defaultdict(int), []
    for t, s in texts.items():
        if base in s:
            refs[group(t)] += s.count(base)
            if group(t) == t:
                ctx += ["%s: %s" % (t, l.strip()[:170]) for l in s.splitlines() if base in l]
    try:
        im = Image.open(p)
        im.load()
        w, h = im.size
        dh = dhash(im)
    except Exception:
        w = h = 0
        dh = None
    rows.append(dict(rel=rel, kb=len(b) // 1024, w=w, h=h, md5=hashlib.md5(b).hexdigest(),
                     dh=dh, refs=dict(sorted(refs.items())), ctx=ctx[:6]))

print("IMAGES:", len(rows))
for i, r in enumerate(rows, 1):
    rs = ", ".join("%s(%d)" % (k, v) if v > 1 else k for k, v in r["refs"].items()) or "UNUSED"
    print("%2d. %-34s %5dKB %5dx%-5d %s" % (i, r["rel"], r["kb"], r["w"], r["h"], rs[:150]))

print("\nEXACT DUPLICATES (same bytes):")
by = defaultdict(list)
for r in rows:
    by[r["md5"]].append(r["rel"])
for v in by.values():
    if len(v) > 1:
        print("  ", v)

print("\nNEAR-DUPLICATES (dHash 16x16, distance <= 60 of 256):")
for i in range(len(rows)):
    for j in range(i + 1, len(rows)):
        a, c = rows[i], rows[j]
        if a["dh"] and c["dh"]:
            d = sum(x != y for x, y in zip(a["dh"], c["dh"]))
            if d <= 60:
                same = a["rel"].replace("-sm", "") == c["rel"].replace("-sm", "")
                print("   %3d  %-30s %-30s %s" % (d, a["rel"], c["rel"], "size variant" if same else "LOOK"))

print("\nWHERE EACH PICTURE IS USED (top-level pages, css, js):")
for r in rows:
    if not re.search(r"favicon|icon-", r["rel"]):
        print(" ", r["rel"])
        for c in r["ctx"]:
            print("      ", c)

sheet = [r for r in rows if not re.search(r"-sm\.|favicon|icon-|apple-touch", r["rel"])]
TW, TH, LH, COLS = 330, 210, 44, 4
S = Image.new("RGB", (COLS * TW, ((len(sheet) + COLS - 1) // COLS) * (TH + LH)), "white")
D = ImageDraw.Draw(S)
try:
    F = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 15)
    F2 = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 13)
except Exception:
    F = F2 = ImageFont.load_default()
legend = []
for k, r in enumerate(sheet):
    x, y = (k % COLS) * TW, (k // COLS) * (TH + LH)
    try:
        im = Image.open(ROOT + "/" + r["rel"]).convert("RGB")
        im.thumbnail((TW - 10, TH - 6))
        S.paste(im, (x + (TW - im.width) // 2, y + (TH - im.height) // 2))
    except Exception:
        pass
    D.text((x + 6, y + TH + 2), "%d. %s" % (k + 1, os.path.basename(r["rel"])), fill="black", font=F)
    D.text((x + 6, y + TH + 21), "%dx%d  %dKB" % (r["w"], r["h"], r["kb"]), fill="#555", font=F2)
    legend.append("%d. %s (%dx%d, %dKB) used in: %s" % (k + 1, r["rel"], r["w"], r["h"], r["kb"],
                  ", ".join(r["refs"]) or "nowhere"))
S.save(os.path.join(OUT, "site_pictures_sheet.jpg"), quality=86)
open(os.path.join(OUT, "site_pictures_legend.txt"), "w", encoding="utf-8").write("\n".join(legend))
print("\nSHEET:", os.path.join(OUT, "site_pictures_sheet.jpg"), S.size, len(sheet), "pictures")
