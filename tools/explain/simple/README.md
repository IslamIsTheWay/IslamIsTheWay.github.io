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
