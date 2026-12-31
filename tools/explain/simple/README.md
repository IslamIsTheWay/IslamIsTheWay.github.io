# «ماذا تقول الآية» — what each verse says, in simple words

The owner, 30 December 2026, after reading the explanation of an-Nisa 77-78 and not
understanding it: the box said what the whole passage wants from him, not what THIS verse says;
it said "they" and never who they are; its words were hard; and it gave no example that shows
what is wrong and what is right, so that he could recognise the verse in his own day.

One file for each surah, `<surah>.txt` (UTF-8, LF). `tools/build-explain.py` reads it
(`read_simple`), checks it and writes it into `js/explain/<ar|en>/<surah>.js`; the reader's 🧠 box
(js/explain.js), the verse page and the surah page (tools/build-verse-pages.py) show it first.

    78 | English | العربية                                EVERY verse has one line, alone, in order
    story 77-78 | English | العربية | source | المصدر      what happened, only if it is authentic
    note 75 | English | العربية | source | المصدر          a fact or a hadith that helps
    ex 77-78 | situation ✗ wrong ✓ right | الموقف ✗ الخطأ ✓ الصواب     from an ordinary day
    # a note for the next writer

THE MEANING
1. Every part of the verse, in the verse's order, in short sentences. Nothing left out.
2. Say who speaks, to whom, and about whom. Never a bare "they" at the start.
3. A verse is also read alone, on its own page: it must be understood there. Join it to the verse
   before it when it goes on from it.
4. A word or a custom people no longer know is explained on the spot, in brackets.
5. Everyday words, about fourteen in a sentence. No rhetoric and no riddles.
6. It is an explanation, never the Quran's own words: not in « », and no six words in a row as they
   stand in the Mushaf (the builder refuses them).
7. The attributes of Allah as they came, without interpreting them and without likening them.
8. A ruling: what the verse says; where the scholars differ, say so in a few words.
9. Light vowels in the Arabic: shadda and tanwin only.
10. From its meaning in al-Tafsir al-Muyassar; where that is short or the scholars differ, read Ibn
    Kathir and as-Sa'di first. A story needs its hadith number, read in the book itself.

THE EXAMPLE
- a scene a reader can meet: home, school, work, the phone, the street, money, illness, marriage;
- ✗ what people do that the verse calls wrong, then ✓ what is right, and why, in the verse's own point;
- not the same scene twice in one surah.

SPELLING, the same in every file (also in ../asks): Makkah, Madinah, Paradise, Hell, "the Fire", zakah, Aad,
"the trumpet is blown" («يُنفخ في البوق»); no "Woe". In the Arabic, speech is written قال: … without « ».

LOOKED UP AND LEFT OUT (weak, or not established): do not bring them back
- Abu Dawud 909, 1402, 1518, 1630, 1680, 2178, 2819, 3001, 3121, 3893, 4703, 5081, 5093, 5142, 5173, 5178;
- at-Tirmidhi 2117, 2459, 2585, 2892, 3064, 3075, 3176, 3187, 3190, 3191, 3199, 3232, 3298;
- Ibn Majah 2703, 3126, 3660, 3819;
- al-Walid ibn al-Mughirah saying of the Quran "it has a sweetness" (74:11); Umar hearing al-Haqqah before
  he believed; Utbah ibn Rabi'ah and Fussilat; the "gharaniq"; Tha'labah who refused zakah (9:75-77);
  the monk Barsisa (59:16); "take five before five" (its chain is broken).
Grades: al-Albani's, as printed at dorar.net or sunnah.com. A tool can misread a grade: look at the page.
