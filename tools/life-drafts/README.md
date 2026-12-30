# Writing a new area for "The Quran in Your Life"

Seventeen areas (200 cards) were written in this short form on 29–30 December 2026.
They are on the site: `js/life/<id>.js` is their source now, so change them THERE.
This folder keeps the converter for the next area.

## The form

One text file, one line per piece, English and Arabic side by side (capital letter =
English, small letter = Arabic):

```
## id | icon | English title | Arabic title
T: tile text            t: نصّ البلاطة
K: words people type, both languages, separated by commas
D: the lead (¶ = blank line)      d: المقدّمة
> life/other.html | link text | نصّ الرابط
= 4:11                  a card: surah:verse or surah:from-to
K: words people type for this card
W/w  the moment: "When ..." / «حين ...»
S/s  what the verse says, in plain words
L/l  how to live it (why, and what to do)
E/e  an example from today (two or three)
H: hadith | الحديث | source | المصدر
N/n  a note: where scholars differ, what is weak
```

## The steps

1. `python -X utf8 tools/life-drafts/lifeconv.py <file>` checks it: pairs, languages,
   quotes, hadith numbers, the same verse twice in one area. With `--write` it writes
   `js/life/<id>.js`.
2. Add the id to a part in `js/life/_index.js` (and a door to "What is on your mind today?").
3. `tools/build-life-pages.py`, then `--set-counts`, `tools/arpages.py`,
   `tools/build-explain.py`, `tools/build-verse-pages.py`.
4. Ask both searches the sentences people really type, and add short phrases (two or
   three words) to the K lines until each one reaches its card. Never one rare word.
5. The checks, `bump-version.sh`, commit, push, look at the live pages.

## The rules it was written by

- Every hadith is read in its source first: number and wording. A grade outside the two
  Sahihs is al-Albani's and is named.
- Quran is never typed, not even three words of it: the card shows the Mushaf text itself.
- Short everyday sentences, "you", a real example, no preaching. What is only one view
  among scholars is called that.
- Telephone numbers (Egypt 16328, 16023, 16000, 15115, 108) were looked up on 30 Dec 2026:
  look again before using them in a new place much later.
