#!/bin/bash
# Re-stamp css/js links so browsers always pick up the latest files instead of
# serving a stale cached copy. Run this before committing front-end changes.
cd "$(dirname "$0")"
# A generator that stops must never look like a finished release: each is
# reported, the rest still run, and the script then ends with an error, so
# that nothing is committed half built. (29 December 2026: the verse pages had
# stopped, "did not run" scrolled past, and the exit code said all was well.)
FAILED=""
PY=python; python -c "" 2>/dev/null || PY=python3
run() { $PY -X utf8 "$@" || { FAILED="$FAILED $1"; echo "!! $1 DID NOT RUN"; }; }
# "Recently Added" is written from git, not typed: which cards appear, in
# what order, and the day each part of the site was last worked on. This runs
# BEFORE the stamping below, because the stamp touches every HTML file and
# the generator reads the working tree to date today's own work.
run build-recent.py

# The phone copies of the background photographs are served by a generated
# block in css/style.css. Regenerated here so a background added today is
# not still costing a phone 1500 pixels tomorrow. (The copies themselves are
# written by ./shrink-images.py, which is run by hand when a photo is added.)
run phone-photos.py

V=$(date +%Y%m%d%H%M)
for f in *.html; do
  sed -i -E 's#(href="css/style\.css)(\?v=[0-9]+)?"#\1?v='"$V"'"#g' "$f"
  # The character class MUST include the hyphen. It was [a-z0-9]+, which
  # silently skipped every hyphenated filename — js/scholars-books.js went
  # un-stamped from the day it was added, so the Guidance page kept serving a
  # cached copy of it while every other file updated. (The digits were added
  # for i18n.js for the same class of reason.)
  sed -i -E 's#(src="js/[a-z0-9-]+\.js)(\?v=[0-9]+)?"#\1?v='"$V"'"#g' "$f"
done
echo "assets stamped v=$V"
# The verse and surah pages carry no stamp (12,700 pages must not change on
# every release): this one small file tells their scripts which version it is.
printf '/* Written by bump-version.sh: the version of the site, for the verse and\n   surah pages, which name their own files by content. */\nwindow.IITW_STAMP = "%s";\n' "$V" > js/stamp.js

# What the 🧠 button under every verse opens (js/explain/, js/tadabbur/): from
# js/tadabbur.js, js/life/ and tools/explain/. BEFORE the verse pages, which
# print the same parts.
run tools/build-explain.py

# The Quran in ten more languages (/tr/, /ur/ …), sitemap-lang.xml and
# js/count.js. Before the verse pages, because it writes a line of js/nav.js,
# which they name by its content.
run tools/build-lang-pages.py

# A page for every verse and every surah, in both languages (verse/, surah/,
# ar/verse/, ar/surah/). After the stamp above: verse pages name main.js,
# style.css… by their content, so whatever this script writes comes first.
run tools/build-verse-pages.py

# The Quran in Your Life (life.html, life/*.html) — built from js/life/*.js,
# with the same shell and the same stamp, so it runs after the verse pages.
run tools/build-life-pages.py

# The Quran and what science found (miracles.html, miracles/*.html) — built from
# js/miracles.js, with the life guide's parts, so after it.
run tools/build-miracle-pages.py

# A page for each prophet, Companion, story, hadith, question, stage of the
# Day… (answers/, prophets/, … and topics.html), in both languages, and the
# list of them at the end of each main page. After the pages it links to.
run tools/build-topic-pages.py

# The Arabic twins of the hand-written pages (ar/<page>), copied from the
# finished English ones, and sitemap-ar.xml for all of them, so this runs
# last: after the stamp and after every generator. See tools/arpages.py.
run tools/arpages.py

if [ -n "$FAILED" ]; then echo "!! NOT READY TO COMMIT — failed:$FAILED"; exit 1; fi
