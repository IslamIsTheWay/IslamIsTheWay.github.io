# The Quran in ten more languages

The owner, 30 December 2026: "put the 10 most spoken languages by Muslims and put them and make sure
that the translations are done correctly and the explanations are done correctly. All that is crucial."

Urdu, Indonesian, Bengali, Hindi, Persian, Turkish, Hausa, French, Pashto, Swahili (`arpages.LANGS`).
No source ranks languages by their Muslim speakers. This order is our own estimate from Pew's figures
for each country (2020), so never print it as a fact. Punjabi and Javanese have more speakers than some
of these, but no approved translation in the script their speakers read.

`tools/build-lang-pages.py` reads everything here and writes `/<lang>/index.html`,
`/<lang>/surah/1..114.html`, `sitemap-lang.xml`, `js/count.js` and one line of `js/nav.js`.
Never edit those by hand. `bump-version.sh` runs it; `--check` is one of the static checks.

## The two texts of a page, and why they are never mixed

1. **The meaning** (`meaning/<lang>.json`): a published translation from QuranEnc.com, word for word,
   with the translator's notes, the translator's name, the source and the version. **We never translate
   the Quran ourselves and never correct a published translation.** A mistake in one is reported to
   QuranEnc, and a newer version replaces the whole file.
2. **What the verse says in simple words** (`explain/<lang>.txt`): our own explanation
   (`tools/explain/simple/<surah>.txt`), translated line by line. The box says that it is an explanation
   and not the Quran.

## explain/<lang>.txt

    # 97                                     the surah
    1 | text                                 one line for each verse
    story 1-5 | text                         the same keys as in the English file, no more and no fewer
    note 1-5 | text
    ex 1-5 | situation ✗ wrong ✓ right

- A surah is translated whole or not at all: the builder stops when a line is missing or is one too many.
- The sources are not repeated here. The builder takes them from the English file and writes the names of
  the books in the page's language (`bukhari`, `muslim`, `dawud`, `tirmidhi`, `ibnmajah` in `<lang>.txt`)
  and the grade beside those outside the two Sahihs (`hasan`, `sahih`). A new kind of source needs its own
  word there and its line in `BOOKS` or `GRADES` of the builder.
- Translate from the English **and** the Arabic together. Where they differ, the Arabic decides.
- The same style as the source: short everyday sentences, "you" (the polite form where the language has
  one), no rhetoric. Speech in the quotation marks of that language.
- Islamic words as that people says them: namaz / shalat / salla / swala, Khuda is not used for Allah.
- After a Companion's name the customary courtesy, as the readers of that language expect it.
- Then read the whole translation once more against the source, line by line, before it goes out.
- **Hausa, Swahili and Pashto were translated and read again by the same hand that wrote them, and no
  native speaker has read them yet.** Every page has the link "a mistake in the wording?" for that reason.
  Do not say anywhere that they were reviewed.

When the English of a translated surah changes, `--check` prints a NOTE. Read the translations of that
surah again, correct them, then `python tools/build-lang-pages.py --read 97` (or `--read 97 tr ur`).

## <lang>.txt

The words of the pages, `key = text`. In the texts `{s}` is the surah's name, `{n}` its number, `{c}` the
number of verses, `{w}` the translator, `{v}` the version, `{x}` a name or number, `{a}`-`{b}` verses.
`names` holds the 114 names as that people writes them. The home page of a language lists al-Fatihah and
the explained surahs from 78 on under `prayer_h`, every other explained surah under `more_h`.

## Search engines

A surah that has our explanation is in `sitemap-lang.xml` and is tied to its English and Arabic sisters
(hreflang, both ways). A surah with nothing but the published translation is `noindex, follow`: hundreds of
pages that repeat another site's text would count against ours. As soon as its explanation is added, it
joins the sitemap by itself.

## Size

GitHub Pages allows 1 GB. The site holds about 350 MB. For this reason there is one page for each surah and
no page for each verse in these languages.

## What comes next (most read first)

Done: 1, 18, 36, 55, 56, 67, 78-82, 87-114. Next: 83-86, then the rest. Ayat al-Kursi and 2:285-286 are read
every day, but they belong to surah 2 and a surah is translated whole: undecided. The whole explanation is about
400,000 tokens of writing in one language: weeks of work for ten.
