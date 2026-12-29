# New areas for "The Quran in your life" — written, NOT on the site yet (30 December 2026)

He asked (29 Dec) for new areas of life, above all today's problems, with simple
examples that show where, when, how and why to use a verse. Nine areas are
written here in full, English and Arabic: 98 cards. He had to close the laptop,
so they were saved instead of being published in a hurry.

| file | area | cards |
|---|---|---|
| a_phone.txt | Your phone and social media | 12 |
| b_desire.txt | Lowering your eyes: desire and staying clean | 9 |
| c_addiction.txt | Addiction: drugs, drink, gambling, betting apps | 9 |
| d_despair.txt | When you see no way out | 11 |
| e_doubts.txt | When doubts come | 13 |
| f_magic.txt | Magic, the evil eye and horoscopes | 11 |
| g_rumours.txt | News, rumours and "forward this" | 10 |
| h_bullying.txt | Bullying, harassment and blackmail | 12 |
| i_racism.txt | Colour, class and origin | 11 |

`python -X utf8 tools/life-drafts/lifeconv.py tools/life-drafts/*.txt` checks them
(pairs, languages, quotes, hadith numbers): 0 problems on 30 Dec. With `--write`
it writes `js/life/<id>.js`.

What was checked: every hadith was read in its source (number and Arabic wording)
and the grades outside the two Sahihs are al-Albani's. What was NOT done yet: a
second reading of the texts, `build-life-pages.py`'s own checks (typed Quran runs,
Latin letters in the Arabic), pictures on a phone, the site tests.

## To put them on the site

1. `tools/build-life-pages.py`: draw the new optional field `when` / `whenAr` as the
   first line of a card: "🕒 When do you need this verse? / متى تحتاج هذه الآية؟"
   (css in css/style.css above the GENERATED block).
2. `lifeconv.py --write`, then add the nine ids to `js/life/_index.js`. A new part of
   the hub, "Today's problems / مشاكل اليوم": phone, desire, addiction, rumours,
   bullying, racism, magic, doubts, despair (and later injustice).
3. `python -X utf8 tools/build-life-pages.py`, `--set-counts`, `tools/arpages.py`.
4. The checks, `bump-version.sh`, commit, push, look at the live pages.
5. The telephone numbers in the leads were looked up on 30 Dec 2026: Egypt 16023
   (drug fund), 16328 (mental health), 16000 (children), 108 (internet police).
   Look again if this is published much later. findahelpline.com lists other countries.

## Still to write (verses chosen, texts not started)

- inheritance: 4:11, 4:12, 4:13-14, 4:33, 4:176, 2:180-181, 2:182, 4:7, 4:8, 4:19
- divorce: 4:130, 2:232, 2:241, 4:20, 2:236, 2:233, 65:2-3, 2:237, 2:229, 4:35
- grief: 12:84, 3:156, 4:78, 3:145, 21:34-35, 3:144, 13:23-24, 3:169-170, 2:234, 59:10, 2:156
- injustice: 14:42, 3:178, 11:102, 13:17, 7:128-129, 10:88-89, 4:104, 2:250, 8:25, 21:105, 17:81
  (patience, dua, fairness; no incitement)
- food: 5:3, 5:4, 5:5, 5:96, 6:118-119, 6:121, 6:145, 16:114, 18:19, 2:173 (say where scholars differ)
- looks: 64:3, 82:6-8, 4:119, 7:32, 63:4, 7:26, 24:60
- habits: 35:32, 47:17, 19:76, 17:19, 6:160, 11:112, 87:8, 16:92, 76:2-3, 18:103-104
- success: 27:40, 10:58, 28:76, 12:101, 110:1-3, 41:51, 39:49, 108:1-2, 11:9-10

Divorce, inheritance and grief go into "You and your family"; habits, looks, success
and food into "You and yourself". After that, a `when` line for the older 706 cards.
