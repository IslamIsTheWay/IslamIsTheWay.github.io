/* ============================================================
   الرحلة — FROM YOUR DEATH TO YOUR FINAL HOME, STEP BY STEP
   ============================================================
   The owner's instruction, and it sets the standard for this file:

     "I want the extreme extreme details... don't forget the simple box for
      each and every one so it's easier for the simple person to understand.
      I don't want that page to be hard, like scholars to actually open to
      search for information. I want normal people to open the page and
      understand what will happen, based on the references."

   So every stage here has TWO layers:
     1. the detail, with the verse or the hadith and its grading, and
     2. a plain-words box that says the same thing in short lines, listed,
        with no term left unexplained.

   THREE RULES THIS FILE KEEPS, because the subject makes them non-negotiable:

   1. NOTHING IS HERE WITHOUT A SOURCE. Every block names the Quran verse or
      the hadith and where it is. Where a report is outside the two Sahihs,
      the scholar who authenticated it is named.

   2. WEAK IS LABELLED WEAK, beside the strong, never blended into it. A
      da'if report about the Hereafter is not a small matter: people build
      their picture of the next life out of these pieces.

   3. SPECULATION IS NOT SCRIPTURE. The lecture this was built from explains
      some events with modern physics and chemistry — separating water into
      hydrogen and oxygen, and so on. That is a speaker's own reasoning. It
      is NOT in the Quran or the Sunnah and it is not repeated here as though
      it were. Where the texts describe something without explaining the
      mechanism, this file describes it and stops there.

   ORDER: the sequence follows the texts — death, the grave, the end of the
   world, the raising, the standing, the reckoning, the Bridge, and the two
   destinations.

   WHERE IT SHOWS (December 2026): no longer a separate section. Each step
   opens under the stage it belongs to on judgement.html ("Read it in
   full"), so the page tells the sequence once. Steps whose content the page
   already told elsewhere were removed rather than repeated — the grave
   section, the Trumpet scenes (THE_END in signs.js), the angels, the
   intercession card and the "two firsts" question each carry their own.
   Before adding a step, check the page does not already say it.
   ============================================================ */

const JOURNEY = [

/* ============================================================
   PHASE 1 — DEATH AND THE GRAVE
   ============================================================ */
{
  id: "j-soul-taken",
  phase: "death",
  icon: "🕯️",
  title: "The soul is taken — and the angels who come depend on who you were",
  titleAr: "قبض الروح — والملائكة الذين يحضرون على قدر مَن كنت",
  lead: "Two completely different arrivals, described in one long hadith. Same event, opposite experience.",
  leadAr: "حضوران مختلفان تمامًا، جاءا في حديثٍ واحدٍ طويل. الحدث واحد، والتجربة على النقيض.",
  body: [
    { h: "The believer: angels with white faces, and a shroud from Paradise",
      hAr: "المؤمن: ملائكةٌ بيض الوجوه، وكفنٌ من الجنّة",
      en: "Al-Bara ibn Azib رضي الله عنه said they went out with the Prophet ﷺ to a funeral, and he sat and spoke. He said that when the believing servant is leaving this world and going to the next, angels come down to him from the sky <strong>with white faces, as if their faces were the sun</strong>. They have with them a shroud from Paradise and perfume from Paradise, and they sit from him as far as the eye can see.\n\nThen the Angel of Death comes and sits at his head and says: <em>“O good soul, come out to forgiveness from Allah and His pleasure.”</em> And the soul <strong>flows out as a drop flows from the mouth of a waterskin</strong>.",
      ar: "عن البراء بن عازب رضي الله عنه قال: خرجنا مع النبيّ ﷺ في جنازة، فجلس وجلسنا حوله، فقال: إنّ العبد المؤمن إذا كان في انقطاعٍ من الدنيا وإقبالٍ من الآخرة نزل إليه ملائكةٌ من السماء <strong>بيض الوجوه، كأنّ وجوههم الشمس</strong>، معهم كفنٌ من أكفان الجنّة وحَنوطٌ من حَنوط الجنّة، حتى يجلسوا منه مدَّ البصر.\n\nثمّ يجيء ملك الموت عليه السلام حتى يجلس عند رأسه فيقول: أيّتها النفس الطيّبة، اخرجي إلى مغفرةٍ من الله ورضوان. فتخرج <strong>تسيل كما تسيل القطرة من فِي السقاء</strong>.",
      ref: "Musnad Ahmad 18534, and Sunan Abu Dawud 4753 — the long hadith of al-Bara ibn Azib",
      strength: "Sahih — authenticated by al-Albani; al-Hakim graded it sahih on the conditions of the two Shaykhs" },
    { h: "The smell — and this is the part people remember",
      hAr: "الرائحة — وهذا أكثر ما يعلق في النفوس",
      en: "When the angels take that soul, they do not leave it in the Angel of Death's hand for an instant before they take it and put it in that shroud and that perfume — and <strong>there comes out of it a scent like the best musk found on the face of the earth</strong>.\n\nThey carry it up, and they do not pass a gathering of angels without their asking: <em>“What is this good soul?”</em> And they say: <em>“So-and-so, son of so-and-so”</em> — calling him by the best of the names he was called by in the world.\n\nFor the wicked soul the same sequence runs in reverse: the angels come <strong>black-faced</strong>, with sackcloth; the soul is torn out <em>“as a skewer with many prongs is pulled out of wet wool”</em>; and when it is taken, <strong>there comes out of it a stench like the foulest smell of a corpse on the face of the earth</strong>. The angels they pass ask: “What is this wicked soul?” and they name him by the worst of his names.",
      ar: "فإذا أخذها لم يدعوها في يده طرفة عينٍ حتى يأخذوها فيجعلوها في ذلك الكفن وذلك الحَنوط، <strong>ويخرج منها كأطيب نفحة مِسكٍ وُجدت على وجه الأرض</strong>.\n\nفيصعدون بها، فلا يمرّون على ملأٍ من الملائكة إلا قالوا: ما هذه الروح الطيّبة؟ فيقولون: فلان ابن فلان — بأحسن أسمائه التي كان يُسمّى بها في الدنيا.\n\nوأمّا الروح الخبيثة فالترتيب نفسه معكوسًا: تنزل إليه ملائكةٌ <strong>سود الوجوه</strong> معهم المُسوح، وتُنتزع روحه <em>كما يُنتزع السَّفُّود الكثير الشُّعَب من الصوف المبلول</em>، فإذا أُخذت <strong>خرج منها كأنتن ريح جيفةٍ وُجدت على وجه الأرض</strong>، فلا يمرّون بها على ملأٍ من الملائكة إلا قالوا: ما هذه الروح الخبيثة؟ فيقولون: فلان ابن فلان، بأقبح أسمائه التي كان يُسمّى بها في الدنيا.",
      ref: "The same hadith of al-Bara ibn Azib — Musnad Ahmad 18534, Sunan Abu Dawud 4753",
      strength: "Sahih — authenticated by al-Albani" }
  ],
  plain: {
    lead: "This is the first thing that happens, and it has already been decided by how you lived. Nothing new is being judged yet — <strong>what arrives simply matches what you were</strong>.",
    leadAr: "هذا أوّل ما يقع، وقد استقرّ أمره بما عشتَ عليه. فليس هناك حكمٌ جديدٌ بعدُ، <strong>وإنّما جاء ما يوافق ما كنتَ عليه</strong>.",
    groups: [
      { head: "If you were a believer",
        headAr: "إن كنتَ مؤمنًا",
        points: [
          { en: "Angels come down <strong>with faces like the sun</strong>, carrying a shroud and perfume from Paradise.",
            ar: "تنزل ملائكةٌ <strong>وجوههم كالشمس</strong>، معهم كفنٌ وطِيبٌ من الجنّة — و<strong>الكفن</strong> هو الثوب الذي يُلَفّ به الميّت، و<strong>الطِّيب (الحَنوط)</strong> ما يُطيَّب به." },
          { en: "The Angel of Death speaks to you <strong>gently</strong>: come out to forgiveness and pleasure.",
            ar: "ويخاطبك ملك الموت <strong>برفق</strong>: اخرجي إلى مغفرةٍ ورضوان." },
          { en: "The soul <strong>flows out easily</strong> — like a drop running from a waterskin.",
            ar: "فتخرج الروح <strong>سهلةً</strong> كما تسيل القطرة من فم السقاء." },
          { en: "And it <strong>smells of musk</strong> — the best scent on earth.",
            ar: "و<strong>لها ريح المسك</strong>، أطيب ما يوجد على الأرض." }
        ] },
      { head: "If you were not",
        headAr: "وإن كنتَ على غير ذلك",
        points: [
          { en: "The angels who come are <strong>black-faced</strong>, and they bring sackcloth.",
            ar: "تنزل ملائكةٌ <strong>سود الوجوه</strong>، ومعهم <strong>المُسوح</strong> — وهي <strong>ثيابٌ خشنةٌ غليظة</strong> من شَعر، على عكس كفن الجنّة." },
          { en: "The soul is <strong>dragged out</strong> — the hadith compares it to a many-pronged skewer pulled through wet wool.",
            ar: "وتُنتزع الروح <strong>انتزاعًا</strong>؛ شبّهه الحديث بـ<strong>السَّفُّود</strong> — وهو <strong>سيخٌ حديدٌ ذو شُعَبٍ كثيرة (كالخطّاف)</strong> — يُنزع من <strong>صوفٍ مبلول</strong>، فيتعلّق به ما يتعلّق ويتمزّق." },
          { en: "And it <strong>stinks</strong> — the hadith says like the foulest corpse on the earth.",
            ar: "و<strong>لها نتنٌ</strong>؛ قال الحديث: كأنتن جيفةٍ على وجه الأرض." }
        ] },
      { head: "The detail worth stopping at",
        headAr: "التفصيل الذي يستوقف",
        points: [
          { en: "The angels <strong>call you by name</strong> as the soul is carried up — the believer by the best name he was known by, the other by the worst.",
            ar: "الملائكة <strong>تناديك باسمك</strong> وهي تصعد بالروح: المؤمن بأحسن أسمائه، والآخر بأقبحها." },
          { en: "So <strong>your reputation among the angels is already settled</strong> before you have been asked a single question.",
            ar: "فـ<strong>اسمك عند الملائكة قد استقرّ</strong> قبل أن تُسأل سؤالًا واحدًا." }
        ] }
    ]
  }
},
{
  id: "j-ascent",
  phase: "death",
  icon: "🪜",
  title: "The soul is carried up through the seven heavens — and a gate is either opened or refused",
  titleAr: "يُعرَج بالروح إلى السماوات السبع — فيُفتح لها أو يُغلق دونها",
  lead: "What happens above the sky, and the one sentence that decides whether the gates open.",
  leadAr: "ما يقع فوق السماء، والكلمة التي بها يُفتح الباب أو يُردّ.",
  body: [
    { h: "For the believer: “Write the book of My servant in Illiyyun”",
      hAr: "في المؤمن: اكتبوا كتاب عبدي في عِلّيّين",
      en: "The angels carry the soul up, and <strong>ask for it to be opened</strong> at each heaven. It is opened for them, and the close angels of every heaven see it off to the next, until they reach the seventh.\n\nThen Allah عز وجل says: <em>“Write the book of My servant in Illiyyun, and return him to the earth — for from it I created them, to it I return them, and from it I bring them out a second time.”</em>",
      ar: "فيصعدون بها، فلا يمرّون على سماءٍ إلا <strong>استفتحوا</strong> لها، فيُفتح لهم، فيشيّعها من كلّ سماءٍ مقرّبوها إلى السماء التي تليها، حتى يُنتهى بها إلى السماء السابعة.\n\nفيقول الله عزّ وجلّ: اكتبوا كتاب عبدي في عِلّيّين، وأعيدوه إلى الأرض؛ فإنّي منها خلقتهم، وفيها أعيدهم، ومنها أُخرجهم تارةً أخرى.",
      ref: "The hadith of al-Bara ibn Azib — Musnad Ahmad 18534, Sunan Abu Dawud 4753",
      strength: "Sahih — authenticated by al-Albani" },
    { h: "For the other: the gates of the sky are not opened at all",
      hAr: "وفي الآخر: لا تُفتح له أبواب السماء",
      en: "The wicked soul is carried up, and <strong>they ask for it to be opened and it is not opened for it</strong>. Then the Prophet ﷺ recited: <em>“The gates of the heaven will not be opened for them, nor will they enter Paradise until a camel passes through the eye of a needle”</em> (Surah Al-A'raf 7:40).\n\nAllah عز وجل says: <em>“Write his book in Sijjin, in the lowest earth”</em> — and his soul is <strong>flung down</strong>. Then the Prophet ﷺ recited: <em>“And whoever associates partners with Allah, it is as though he fell from the sky and the birds snatched him, or the wind blew him to a far-off place”</em> (Surah Al-Hajj 22:31).",
      ar: "ويُصعَد بالروح الخبيثة، <strong>فيُستفتح لها فلا يُفتح لها</strong>. ثمّ قرأ النبيُّ ﷺ: ﴿لَا تُفَتَّحُ لَهُمۡ أَبۡوَٰبُ ٱلسَّمَآءِ وَلَا يَدۡخُلُونَ ٱلۡجَنَّةَ حَتَّىٰ يَلِجَ ٱلۡجَمَلُ فِي سَمِّ ٱلۡخِيَاطِۚ﴾ [الأعراف: ٤٠].\n\nفيقول الله عزّ وجلّ: اكتبوا كتابه في سِجِّينٍ في الأرض السفلى، <strong>فتُطرح روحه طرحًا</strong>. ثمّ قرأ: ﴿وَمَن يُشۡرِكۡ بِٱللَّهِ فَكَأَنَّمَا خَرَّ مِنَ ٱلسَّمَآءِ فَتَخۡطَفُهُ ٱلطَّيۡرُ أَوۡ تَهۡوِي بِهِ ٱلرِّيحُ فِي مَكَانٖ سَحِيقٖ﴾ [الحج: ٣١].",
      ref: "The same hadith; the verses are Surah Al-A'raf 7:40 and Surah Al-Hajj 22:31",
      strength: "Sahih — authenticated by al-Albani; the two verses are Quran" }
  ],
  plain: {
    lead: "Two words are worth learning here, because the rest of this makes more sense once you have them.",
    leadAr: "كلمتان تُتعلَّمان هنا، وبهما يتّضح ما بعدهما.",
    groups: [
      { head: "The two words",
        headAr: "الكلمتان",
        points: [
          { en: "<strong>عِلِّيُّون (Illiyyun)</strong> — think of it as <strong>the record book the good people's names are written in</strong>. The word itself comes from <em>uluww</em>, meaning <strong>height</strong> — it is kept up high. Surah Al-Mutaffifin (83:18–19).",
            ar: "<strong>عِلِّيُّون</strong> — اجعله في ذهنك <strong>السجلّ الذي تُكتب فيه أسماء أهل الخير وأعمالهم</strong>. والكلمة من <em>العُلوّ</em> أي <strong>الارتفاع</strong>، فهو محفوظٌ في الأعلى. سورة المطفّفين (٨٣:١٨–١٩)." },
          { en: "<strong>سِجِّين (Sijjin)</strong> — <strong>the record book for the wicked</strong>, and the word is connected to <em>sijn</em>, <strong>a prison</strong>. It is kept down in the lowest earth. Surah Al-Mutaffifin (83:7–8).",
            ar: "<strong>سِجِّين</strong> — <strong>سجلّ أهل الفجور</strong>، والكلمة قريبةٌ من <em>السِّجن</em>، أي <strong>الحبس</strong>. وهو محفوظٌ في الأرض السفلى. سورة المطفّفين (٨٣:٧–٨)." },
          { en: "So one name means <strong>up</strong> and the other means <strong>locked away below</strong> — the two words are opposites on purpose.",
            ar: "فاسمٌ معناه <strong>العلوّ</strong>، والآخر معناه <strong>الحبس في الأسفل</strong> — والكلمتان متقابلتان عن قصد." }
        ] },
      { head: "What happens, in order",
        headAr: "ما يقع مرتَّبًا",
        points: [
          { en: "The angels carry the soul up and <strong>knock at each heaven</strong> in turn.",
            ar: "تصعد الملائكة بالروح <strong>فتستفتح كلَّ سماء</strong> سماءً بعد سماء." },
          { en: "For the believer: <strong>it opens every time</strong>, and the angels of each heaven escort it to the next — all the way to the seventh.",
            ar: "فأمّا المؤمن <strong>فيُفتح له في كلّ مرّة</strong>، ويشيّعه من كلّ سماءٍ مقرّبوها إلى التي تليها، حتى السابعة." },
          { en: "For the other: <strong>it does not open at all.</strong> The verse the Prophet ﷺ recited says the gates of the sky are not opened for them.",
            ar: "وأمّا الآخر <strong>فلا يُفتح له</strong>؛ والآية التي تلاها النبيُّ ﷺ: ﴿لَا تُفَتَّحُ لَهُمۡ أَبۡوَٰبُ ٱلسَّمَآءِ﴾." },
          { en: "The believer's record is written in Illiyyun. The other's is written in Sijjin, and <strong>his soul is thrown back down</strong> — the Quran compares it to falling from the sky and being snatched by birds.",
            ar: "فيُكتب كتاب المؤمن في عِلِّيّين، ويُكتب كتاب الآخر في سِجِّين، <strong>وتُطرح روحه</strong> — وشبّه القرآن ذلك بمن ﴿خَرَّ مِنَ ٱلسَّمَآءِ فَتَخۡطَفُهُ ٱلطَّيۡرُ﴾." },
          { en: "Then <strong>both are returned to the body in the grave.</strong> This is the point most people do not realise: the soul goes up and <strong>comes back</strong>.",
            ar: "ثمّ <strong>تُعاد كلتاهما إلى الجسد في القبر</strong>. وهذا ما يغيب عن أكثر الناس: تصعد الروح <strong>ثمّ ترجع</strong>." }
        ] }
    ]
  }
},
{
  id: "j-washing",
  phase: "death",
  icon: "🤲",
  title: "Meanwhile, on this side: how your body is washed, wrapped and carried",
  titleAr: "وفي هذه الجهة: كيف يُغسَّل بدنك ويُكفَّن ويُحمَل",
  lead: "What the people you leave behind are obliged to do — and every part of it is a sunnah with a text.",
  leadAr: "ما يجب على من تتركهم خلفك — وكلُّ جزءٍ منه سنّةٌ عليها دليل.",
  body: [
    { h: "The washing",
      hAr: "الغُسل",
      en: "Umm Atiyyah رضي الله عنها said the Prophet ﷺ came to them when his daughter died and said: <em>“Wash her three times, or five, or more than that if you see fit, with water and lotus leaves, and put camphor — or something of camphor — in the last one.”</em>\n\nThe washing begins with <strong>the right side and the places of wudu</strong>. He ﷺ said: <em>“Begin with the right side and the places of wudu of her.”</em>",
      ar: "عن أمّ عطيّة رضي الله عنها قالت: دخل علينا النبيُّ ﷺ حين تُوفّيت ابنته فقال: «اغسلنها ثلاثًا أو خمسًا أو أكثر من ذلك إن رأيتنّ ذلك، بماءٍ وسِدر، واجعلن في الآخرة كافورًا أو شيئًا من كافور».\n\nويُبدأ في الغسل بـ<strong>الميامن ومواضع الوضوء</strong>؛ قال ﷺ: «ابدأن بميامنها ومواضع الوضوء منها».",
      ref: "Sahih al-Bukhari, Book of Funerals, Hadith 1253 and 1254; also narrated by Muslim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" },
    { h: "The shroud, and the one exception",
      hAr: "الكفن، والاستثناء الوحيد",
      en: "Aishah رضي الله عنها said the Prophet ﷺ was shrouded in <strong>three white Yemeni cloths of cotton</strong>, among which there was neither a shirt nor a turban.\n\nThere is one case where the ordinary washing and shrouding is <strong>forbidden</strong>: the one who dies in ihram. Of a man who fell from his mount and died, the Prophet ﷺ said: <em>“Wash him with water and lotus leaves, and shroud him in his two garments. Do not perfume him and do not cover his head — for he will be raised on the Day of Resurrection saying the talbiyah.”</em>",
      ar: "عن عائشة رضي الله عنها أنّ النبيّ ﷺ كُفِّن في <strong>ثلاثة أثوابٍ بيضٍ سَحُوليّة</strong> من كُرسُف، ليس فيها قميصٌ ولا عمامة.\n\nوهناك حالةٌ واحدةٌ يُمنع فيها ذلك: المُحرِم؛ قال ﷺ في الذي وقصته راحلته: «اغسلوه بماءٍ وسِدر، وكفّنوه في ثوبيه، ولا تُحنّطوه ولا تُخمّروا رأسه؛ فإنّه يُبعث يوم القيامة مُلبّيًا».",
      ref: "Sahih al-Bukhari, Book of Funerals, Hadith 1264 (the shroud) and Hadith 1265–1266 (the one in ihram); also narrated by Muslim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" },
    { h: "Carried quickly, and the reward for those who stay",
      hAr: "الإسراع بها، وأجر من يبقى",
      en: "He ﷺ said: <em>“Hurry with the funeral. If it was righteous, it is good that you are advancing it towards. And if it was otherwise, it is an evil you are putting off your necks.”</em>\n\nAnd: <em>“Whoever attends the funeral until it is prayed over has a qirat, and whoever attends it until it is buried has two qirats.”</em> He was asked what the two qirats were, and said: <em>“Like two enormous mountains.”</em>",
      ar: "قال ﷺ: «أسرعوا بالجنازة؛ فإن تكُ صالحةً فخيرٌ تُقدّمونها إليه، وإن تكُ سوى ذلك فشرٌّ تضعونه عن رقابكم».\n\nوقال ﷺ: «من شهد الجنازة حتى يُصلّى عليها فله قيراط، ومن شهدها حتى تُدفن فله قيراطان». قيل: وما القيراطان؟ قال: «مثل الجبلين العظيمين».",
      ref: "Sahih al-Bukhari, Book of Funerals, Hadith 1315 (hurry with it) and Hadith 1325 (the two qirats); both also narrated by Muslim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" }
  ],
  plain: {
    lead: "This part is often skipped, but it is the one part of the whole journey that <strong>other people do for you</strong> — and it is the last service anyone can render you.",
    leadAr: "كثيرًا ما يُتجاوَز هذا الموضع، وهو الوحيد في الرحلة كلّها الذي <strong>يفعله غيرُك عنك</strong>، وهو آخر ما يُسدى إليك.",
    groups: [
      { head: "What is done to the body",
        headAr: "ما يُصنع بالبدن",
        points: [
          { en: "<strong>Washed an odd number of times</strong> — three, five, or more — with water and <em>sidr</em> (lotus leaves, used as a cleanser).",
            ar: "<strong>يُغسَّل وترًا</strong> — ثلاثًا أو خمسًا أو أكثر — بماءٍ و<em>سِدر</em> (ورق النبق يُستعمل للتنظيف)." },
          { en: "<strong>Camphor in the last washing</strong> — a white substance with a strong clean scent.",
            ar: "<strong>ويُجعل الكافور في الغسلة الأخيرة</strong>، وهو مادّةٌ بيضاء طيّبة الرائحة." },
          { en: "Begin with <strong>the right side and the parts washed in wudu</strong>.",
            ar: "ويُبدأ بـ<strong>الميامن ومواضع الوضوء</strong>." },
          { en: "Wrapped in <strong>three plain white cloths</strong> — no shirt, no turban. This is how the Prophet ﷺ himself was shrouded.",
            ar: "ويُكفَّن في <strong>ثلاثة أثوابٍ بيضٍ</strong>، لا قميص ولا عمامة، وهكذا كُفِّن النبيُّ ﷺ." },
          { en: "<strong>One exception:</strong> someone who dies in ihram is not perfumed and his head is not covered — because he is raised on the Day of Resurrection still saying <em>labbayk</em>.",
            ar: "<strong>واستثناءٌ واحد:</strong> من مات مُحرِمًا لا يُطيَّب ولا يُغطّى رأسه، فإنّه يُبعث يوم القيامة مُلبّيًا." }
        ] },
      { head: "And what the living get out of it",
        headAr: "وما ينال الأحياءَ من ذلك",
        points: [
          { en: "The funeral is <strong>carried quickly</strong>, not delayed.",
            ar: "<strong>ويُسرَع بالجنازة</strong> ولا تُؤخَّر." },
          { en: "Whoever prays over it earns <strong>one qirat</strong>; whoever stays until burial earns <strong>two</strong> — and he ﷺ said each is <strong>like an enormous mountain</strong> of reward.",
            ar: "من صلّى عليها فله <strong>قيراط</strong>، ومن بقي حتى تُدفن فله <strong>قيراطان</strong>، و<strong>القيراط</strong> في الأصل جزءٌ يسير، لكنّه ﷺ فسّره هنا فقال إنّ كلّ واحدٍ منهما <strong>مثل الجبل العظيم</strong> أجرًا." }
        ] }
    ]
  }
},
{
  id: "j-sun-sweat",
  phase: "rising",
  icon: "☀️",
  title: "The standing — the sun brought near, and sweat to the measure of your deeds",
  titleAr: "الموقف — تدنو الشمس، ويكون العرق على قدر العمل",
  lead: "Where everyone is standing, how near the sun comes, and the sweat — measured by what each person did.",
  leadAr: "أين يقف الناس، وكم تدنو الشمس، والعَرَق — على قدر ما عمل كلُّ أحد.",
  body: [
    { h: "The sun, and the sweat",
      hAr: "الشمس والعرق",
      en: "The Prophet ﷺ said: <em>“The sun will be brought near to the creation on the Day of Resurrection until it is about a mile from them.”</em> Sulaym ibn Amir said: by Allah, I do not know whether he meant the distance or the instrument used to apply kohl.\n\n<em>“And people will be in sweat according to their deeds. Among them will be one who is in it up to his ankles, one up to his knees, one up to his waist, and one whom the sweat will bridle completely”</em> — and he ﷺ pointed to his mouth.",
      ar: "قال النبيُّ ﷺ: «تُدنى الشمس يوم القيامة من الخلق حتى تكون منهم كمقدار ميل». قال سُليم بن عامر: فوالله ما أدري ما يعني بالميل، أمسافة الأرض أم الميل الذي تُكتحل به العين.\n\n«فيكون الناس على قدر أعمالهم في العرق؛ فمنهم من يكون إلى كعبيه، ومنهم من يكون إلى ركبتيه، ومنهم من يكون إلى حَقْويه، ومنهم من يُلجمه العرق إلجامًا» — وأشار ﷺ بيده إلى فيه.",
      ref: "Sahih Muslim, Book of Paradise, Hadith 2864 — from al-Miqdad ibn al-Aswad",
      strength: "Sahih — Narrated by Muslim" },
  ],
  plain: {
    lead: "Two things to picture: the ground everyone is standing on, and the sweat — which does <strong>not</strong> behave the way you expect. (How long the Day lasts is the next card.)",
    leadAr: "أمران تتصوّرهما: الأرضُ التي يقف عليها الناس، والعَرَقُ — وهو <strong>لا</strong> يجري على ما تتوقّع. (وأمّا كم يطول اليوم ففي البطاقة التالية.)",
    groups: [
      { head: "Where you are standing",
        headAr: "أين تقف",
        points: [
          { en: "You are standing on <strong>open, flat ground</strong> with no hills, no trees and <strong>no shade of any kind</strong> — nothing to stand behind or under.",
            ar: "تقف في <strong>أرضٍ مستويةٍ مكشوفة</strong>، لا جبل فيها ولا شجر و<strong>لا ظلَّ إطلاقًا</strong>، ليس فيها ما تستتر به أو تستظلّ." },
          { en: "The sun is brought down to <strong>about a mile away</strong>. The narrator himself said he did not know whether the Prophet ﷺ meant the distance or the little rod used to put kohl on the eye — <strong>and he admitted that rather than guess</strong>.",
            ar: "وتدنو الشمس حتى تكون <strong>كمقدار ميل</strong>. وقال الراوي نفسه إنّه لا يدري: أراد المسافة أم الميل الذي يُكتحل به؟ <strong>فصرّح بعدم علمه ولم يظنّ</strong>." },
          { en: "And everybody who ever lived is <strong>packed into that one place at the same time</strong> — every human being from Adam onwards, crowded together, with no room.",
            ar: "ويُحشر <strong>الخلق كلّهم في صعيدٍ واحدٍ في وقتٍ واحد</strong> — كلُّ من عاش منذ آدم، مزدحمين لا يجدون فُسحة." }
        ] },
      { head: "The sweat — and read this part slowly, because it is not what you expect",
        headAr: "العرق — واقرأ هذا على مهل، فإنّه ليس كما تتوقّع",
        note: "This is the detail people miss. Sweat in this world runs DOWNWARD — off your forehead, down your back, towards the ground. On that Day it does the opposite: it RISES. It gathers on the ground and comes UP the body — first the ankles, then the knees, then the waist, until for some it reaches the mouth. That is why the hadith measures it by how HIGH it has reached on a person, which would make no sense for sweat that runs down and drains away.",
        noteAr: "هذا ما يغفل عنه الناس. فعرق الدنيا ينزل إلى <strong>أسفل</strong>: عن الجبين، وعلى الظهر، إلى الأرض. وأمّا يوم القيامة فبالعكس: <strong>يعلو</strong>؛ يجتمع في الأرض ثمّ يرتفع في البدن — إلى الكعبين، فالركبتين، فالحَقْوين، حتى يبلغ الفم في بعضهم. ولهذا قدّره الحديث بـ<strong>مبلغه ارتفاعًا</strong> في الإنسان، وهذا لا يستقيم في عرقٍ ينحدر ويذهب.",
        points: [
          { en: "Everyone sweats — but <strong>not the same amount</strong>. The measure is <strong>your own deeds</strong>, not the heat.",
            ar: "يعرق الجميع، ولكن <strong>لا بقدرٍ واحد</strong>؛ والمقياس <strong>عملك أنت</strong> لا شدّة الحرّ." },
          { en: "Some are in it <strong>up to the ankles</strong>.",
            ar: "فمنهم من يبلغه <strong>إلى كعبيه</strong>." },
          { en: "Some <strong>up to the knees</strong>.",
            ar: "ومنهم <strong>إلى ركبتيه</strong>." },
          { en: "Some <strong>up to the waist</strong>.",
            ar: "ومنهم <strong>إلى حَقْويه</strong> — و<strong>الحَقْو</strong> هو <strong>الخَصْر</strong>، أي وسط الجسم عند الحزام." },
          { en: "And some until the sweat <strong>bridles them</strong> — the Prophet ﷺ pointed to his own mouth as he said it. A bridle is the strap that goes into a horse's mouth: the sweat has risen that far.",
            ar: "ومنهم من <strong>يُلجمه العرق إلجامًا</strong> — وأشار ﷺ بيده إلى فمه وهو يقولها. و<strong>اللِّجام</strong> هو الحديدة التي تُوضع في <strong>فم الدابّة</strong> لتُقاد بها؛ فالمعنى أنّ العرق بلغ <strong>فمه</strong>." },
          { en: "So two people stand <strong>side by side in the same heat</strong>, and one is dry to the ankle while the other is drowning in it. <strong>The difference between them is not the weather. It is what they brought.</strong>",
            ar: "فيقف اثنان <strong>جنبًا إلى جنبٍ في الحرّ نفسه</strong>، فهذا إلى كعبه وذاك يغرق فيه. <strong>وليس الفارق بينهما الجوّ، وإنّما ما قدّماه.</strong>" }
        ] },
    ]
  }
},
{
  id: "j-hawd",
  phase: "account",
  icon: "🫗",
  title: "The Basin (الحوض) — a drink after which you are never thirsty again",
  titleAr: "الحوض — شربةٌ لا تظمأ بعدها أبدًا",
  lead: "After all that thirst, this is the first relief — and not everyone reaches it.",
  leadAr: "بعد ذلك العطش كلّه، هذا أوّل الفرج — ولا يبلغه كلُّ أحد.",
  body: [
    { h: "What it is",
      hAr: "ما هو",
      en: "The Prophet ﷺ said: <em>“My Basin is a month's journey across. Its water is whiter than milk, its scent better than musk, and its drinking-vessels are like the stars of the sky. <strong>Whoever drinks from it will never be thirsty again.</strong>”</em>",
      ar: "قال النبيُّ ﷺ: «حوضي مسيرة شهر، ماؤه أبيض من اللبن، وريحه أطيب من المسك، وكيزانه كنجوم السماء، <strong>من شرب منه فلا يظمأ أبدًا</strong>».",
      ref: "Sahih al-Bukhari, Book of Softening the Hearts, Hadith 6579; also Sahih Muslim, Book of Virtues, Hadith 2292 — from Abdullah ibn Amr",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" },
    { h: "And the people turned away from it",
      hAr: "والذين يُذادون عنه",
      en: "He ﷺ said that men he recognises will be driven away from it, and he will say: <em>“My Lord, my companions!”</em> And it will be said: <em>“You do not know what they invented after you.”</em> So he says: <em>“Away, away with whoever changed after me.”</em>",
      ar: "وقال ﷺ إنّه يُذاد عنه رجالٌ يعرفهم، فيقول: «أصحابي أصحابي»، فيُقال: «إنّك لا تدري ما أحدثوا بعدك»، فيقول: «سحقًا سحقًا لمن بدّل بعدي».",
      ref: "Sahih al-Bukhari, Book of Softening the Hearts, Hadith 6582; also narrated by Muslim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" }
  ],
  plain: {
    lead: "Remember the state everyone is in by now: <strong>the sun a mile away, no shade, and sweat rising up the body.</strong> This is the first drink after all of that.",
    leadAr: "تذكّر حال الناس إلى هذا الموضع: <strong>الشمس على قدر ميل، ولا ظلّ، والعرق يعلو في الأبدان</strong>. فهذه أوّل شربةٍ بعد ذلك كلّه.",
    groups: [
      { head: "What it is like",
        headAr: "صفته",
        points: [
          { en: "It is <strong>a month's travel across</strong> — not a pool, a landscape.",
            ar: "<strong>مسيرة شهرٍ عرضًا</strong> — فليس بِرْكةً، بل كالبلد." },
          { en: "The water is <strong>whiter than milk</strong> and <strong>smells better than musk</strong>.",
            ar: "وماؤه <strong>أبيض من اللبن</strong>، و<strong>ريحه أطيب من المسك</strong>." },
          { en: "The cups around it are <strong>as many, and as bright, as the stars</strong>.",
            ar: "وكيزانه <strong>كنجوم السماء</strong> كثرةً وإضاءة." },
          { en: "And the promise on it: <strong>one drink, and you are never thirsty again — ever.</strong>",
            ar: "ووعده: <strong>شربةٌ واحدة فلا تظمأ بعدها أبدًا</strong>." }
        ] },
      { head: "The hard part of this hadith",
        headAr: "الشقّ الصعب من الحديث",
        points: [
          { en: "Some people <strong>are driven away from it in front of him ﷺ</strong>, and he recognises them.",
            ar: "ويُذاد عنه أناسٌ <strong>على مرأًى منه ﷺ</strong> وهو يعرفهم." },
          { en: "He objects on their behalf — <em>my companions!</em> — and is told: <strong>you do not know what they invented after you.</strong>",
            ar: "فيشفع لهم: <em>أصحابي!</em> فيُقال: <strong>إنّك لا تدري ما أحدثوا بعدك</strong>." },
          { en: "So <strong>being counted among his people is not automatic</strong>. What decides it is whether you kept to what he actually left, or changed it.",
            ar: "فـ<strong>الانتساب إليه ليس ضمانًا</strong>، وإنّما العبرة بحفظ ما تركه أو تبديله." }
        ] }
    ]
  }
},
{
  id: "j-books-scales",
  phase: "account",
  icon: "📜",
  title: "The book in your hand — and which hand decides everything before you read a word",
  titleAr: "الكتاب في يدك — وباليد التي تأخذه به يُعلَم المصير قبل أن تقرأ حرفًا",
  lead: "You know the result from how the book arrives, not from what is written in it.",
  leadAr: "تعرف النتيجة من كيفيّة وصول الكتاب، لا ممّا فيه.",
  body: [
  ],
  plain: {
    lead: "Two separate things happen here and people mix them up: <strong>you are handed a record</strong>, and then <strong>your deeds are weighed</strong>.",
    leadAr: "أمران منفصلان يقعان هنا، وكثيرًا ما يُخلط بينهما: <strong>تُعطى الكتاب</strong>، ثمّ <strong>تُوزن الأعمال</strong>.",
    groups: [
      { head: "First: the book",
        headAr: "أوّلًا: الكتاب",
        note: "Here is the unusual part. You do not find out your result by READING the book. You find out by WHICH HAND it arrives in. The verdict is delivered by the manner of handing it over — before a single line has been read.",
        noteAr: "وهنا الأمر اللافت: لا تعرف نتيجتك <strong>بقراءة</strong> الكتاب، وإنّما <strong>باليد التي يُدفع بها إليك</strong>. فالحكم يُعلَم من هيئة التسليم قبل أن يُقرأ منه سطرٌ واحد.",
        points: [
          { en: "<strong>In the right hand</strong> — the Quran calls it an <em>easy reckoning</em>, which the Prophet ﷺ explained as <strong>simply being shown your deeds and passed</strong>, without being argued with over them. And the man goes back to his family <strong>happy</strong>.",
            ar: "<strong>باليمين</strong> — وسمّاه القرآن <em>حِسابًا يسيرًا</em>، وفسّره النبيُّ ﷺ بأنّه <strong>أن تُعرَض عليك أعمالك فقط ثمّ تُجاوَز</strong> من غير أن تُناقَش فيها. ثمّ يرجع إلى أهله <strong>فرحًا مسرورًا</strong>." },
          { en: "<strong>Behind his back</strong> — reaching backwards for it, not taking it in front of him. And the Quran says he will <em>call for thubur</em>: <strong>thubur means ruin and destruction</strong> — he starts calling out for his own end, wishing he were finished with rather than facing what is coming.",
            ar: "<strong>من وراء ظهره</strong> — يمدّ يده إلى خلفه ليأخذه، لا يتناوله أمامه. وقال القرآن إنّه <em>يدعو ثُبورًا</em>، و<strong>الثُّبور معناه: الهلاك والدمار</strong> — أي يصيح داعيًا على نفسه بالهلاك، يتمنّى أن يُقضى عليه ولا يرى ما هو مُقبِلٌ عليه." },
          { en: "So the manner of the handover <strong>is the verdict</strong> — and everyone around you can see which it was.",
            ar: "فطريقة تسليم الكتاب <strong>هي الحكم نفسه</strong> — ومن حولك يرى بأيّ يدٍ أخذتَه." },
          { en: "What is in it: <strong>everything</strong>. The criminals themselves say it — <em>it leaves nothing small or great except that it has counted it.</em>",
            ar: "وما فيه: <strong>كلُّ شيء</strong>؛ ويقولها المجرمون أنفسهم: <em>﴿لَا يُغَادِرُ صَغِيرَةٗ وَلَا كَبِيرَةً إِلَّآ أَحۡصَىٰهَاۚ﴾</em>." },
          { en: "And they <strong>find what they did actually present in front of them</strong> — not a description of it. The deed itself.",
            ar: "و<strong>يجدون ما عملوا حاضرًا</strong> بين أيديهم، لا وصفًا له، بل العمل نفسه." }
        ] },
      { head: "Then: the Scales",
        headAr: "ثمّ: الموازين",
        points: [
          { en: "They are set up <strong>so that nobody is wronged by even a little</strong> — that is what the verse says they are for.",
            ar: "تُوضع <strong>حتى لا تُظلم نفسٌ شيئًا</strong>، وهذا ما نصّت عليه الآية في الغرض منها." },
          { en: "How sensitive is it? The Quran gives two measures. <strong>The weight of a mustard seed</strong> — mustard seed is one of the smallest seeds there is, the size of a pinhead. And <strong>the weight of a dharrah</strong>: <strong>dharrah means a speck of dust, or the smallest ant</strong> — the thing you can barely see floating in a beam of sunlight.",
            ar: "وما مقدار دقّتها؟ ذكر القرآن مقياسين. <strong>﴿مِثۡقَالَ حَبَّةٖ مِّنۡ خَرۡدَلٍ﴾</strong> — و<strong>الخَردل</strong> من <strong>أصغر البذور</strong>، حبّته في حجم رأس الدبّوس. و<strong>مثقال ذرّة</strong> — و<strong>الذرّة</strong> هي <strong>الهباءة الصغيرة جدًّا</strong> التي تراها تسبح في شعاع الشمس، أو النملة الصغيرة." },
          { en: "Both are chosen to say the same thing: <strong>there is no amount too small to be counted</strong> — of good, or of bad.",
            ar: "والمقياسان معًا يقولان شيئًا واحدًا: <strong>ليس هناك مقدارٌ أصغر من أن يُحسَب</strong>، لا في الخير ولا في الشرّ." },
          { en: "So <strong>nothing is too small to count</strong> — which cuts both ways, and is meant to.",
            ar: "فـ<strong>لا شيء أصغر من أن يُحسب</strong>، وهذا في الجهتين معًا، وذلك مقصود." },
        ] }
    ]
  }
},
{
  id: "j-najwa",
  phase: "account",
  icon: "🤫",
  title: "Alone with Allah, behind a screen — and the sins are covered before they are forgiven",
  titleAr: "النجوى — ويُستَر عليه ثمّ يُغفَر له",
  lead: "The believer's reckoning is private. The other is announced in front of everyone.",
  leadAr: "حسابُ المؤمن سِرٌّ، والآخر يُنادى به على رؤوس الخلائق.",
  body: [
    { h: "The private conversation",
      hAr: "النجوى",
      en: "Ibn Umar رضي الله عنهما said he heard the Prophet ﷺ say: <em>“Allah will bring the believer near and place His screen over him and cover him. He will say: do you know such a sin? Do you know such a sin? He says: yes, my Lord — until he has made him admit his sins and he sees within himself that he is ruined.</em>\n\n<em>“Allah says: I covered them for you in the world, and I forgive them for you today. Then he is given the book of his good deeds.</em>\n\n<em>“But as for the disbelievers and the hypocrites, the witnesses will say: these are the ones who lied against their Lord. Indeed, the curse of Allah is upon the wrongdoers.”</em>",
      ar: "عن ابن عمر رضي الله عنهما قال: سمعتُ النبيّ ﷺ يقول: «إنّ الله يُدني المؤمن فيضع عليه كنفه ويستره، فيقول: أتعرف ذنب كذا؟ أتعرف ذنب كذا؟ فيقول: نعم أي ربّ، حتى إذا قرّره بذنوبه ورأى في نفسه أنّه هلك، قال: سترتُها عليك في الدنيا، وأنا أغفرها لك اليوم. فيُعطى كتاب حسناته.\n\nوأمّا الكفّار والمنافقون فيقول الأشهاد: ﴿هَٰٓؤُلَآءِ ٱلَّذِينَ كَذَبُواْ عَلَىٰ رَبِّهِمۡۚ أَلَا لَعۡنَةُ ٱللَّهِ عَلَى ٱلظَّٰلِمِينَ﴾».",
      ref: "Sahih al-Bukhari, Book of Oppressions, Hadith 2441; also narrated by Muslim in the Book of Repentance — the verse is Surah Hud 11:18",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" },
    { h: "And He speaks to each one with no interpreter",
      hAr: "ويكلّمه ربُّه ليس بينهما ترجمان",
      en: "The Prophet ﷺ said: <em>“There is not one of you but his Lord will speak to him, with no interpreter between them. He will look to his right and see nothing but what he sent ahead. He will look to his left and see nothing but what he sent ahead. He will look in front of him and see nothing but the Fire facing him. So protect yourselves from the Fire, even with half a date.”</em>",
      ar: "قال النبيُّ ﷺ: «ما منكم من أحدٍ إلا سيُكلّمه ربُّه ليس بينه وبينه ترجمان، فينظر أيمن منه فلا يرى إلا ما قدّم، وينظر أشأم منه فلا يرى إلا ما قدّم، وينظر بين يديه فلا يرى إلا النار تلقاء وجهه؛ فاتّقوا النار ولو بشقّ تمرة».",
      ref: "Sahih al-Bukhari, Book of Tawhid, Hadith 7512, and Book of Zakat, Hadith 1413; also narrated by Muslim — from Adiy ibn Hatim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" }
  ],
  plain: {
    lead: "This is one of the most merciful scenes in the whole subject, and it is often told badly. <strong>The believer is not exposed. He is screened.</strong>",
    leadAr: "هذا من أرحم ما في الباب، وكثيرًا ما يُساء نقله. <strong>فالمؤمن لا يُفضح، بل يُستر</strong>.",
    groups: [
      { head: "What happens to the believer",
        headAr: "ما يقع للمؤمن",
        points: [
          { en: "He is brought <strong>near</strong>, and Allah <strong>puts His screen over him</strong> so that nobody else sees or hears.",
            ar: "يُدنى، و<strong>يضع الله عليه كنفه</strong> فلا يرى ولا يسمع أحدٌ سواه." },
          { en: "He is asked, sin by sin: <strong>do you know this one?</strong> And he admits each one.",
            ar: "ويُسأل ذنبًا ذنبًا: <strong>أتعرف ذنب كذا؟</strong> فيُقرّ بكلّ واحد." },
          { en: "He reaches the point where <strong>he is certain he is finished</strong>.",
            ar: "حتى يبلغ الموضع الذي <strong>يوقن فيه أنّه هلك</strong>." },
          { en: "And then: <strong>“I covered them for you in the world, and I forgive them for you today.”</strong>",
            ar: "ثمّ يقال له: <strong>«سترتُها عليك في الدنيا، وأنا أغفرها لك اليوم»</strong>." }
        ] },
      { head: "And to the other",
        headAr: "وما يقع للآخر",
        points: [
          { en: "There is <strong>no screen</strong>. The witnesses announce it <strong>in front of everyone</strong>: these are the ones who lied against their Lord.",
            ar: "<strong>لا سِتر</strong>؛ ويقول الأشهاد <strong>على رؤوس الخلائق</strong>: ﴿هَٰٓؤُلَآءِ ٱلَّذِينَ كَذَبُواْ عَلَىٰ رَبِّهِمۡۚ﴾." }
        ] },
      { head: "And this happens to every single person",
        headAr: "وهذا واقعٌ بكلّ أحد",
        points: [
          { en: "<strong>“There is not one of you but his Lord will speak to him, with no interpreter between them.”</strong> Not a select few. Everyone.",
            ar: "<strong>«ما منكم من أحدٍ إلا سيُكلّمه ربُّه ليس بينه وبينه ترجمان»</strong> — لا لطائفةٍ مخصوصة، بل للجميع." },
          { en: "He looks right: <strong>only what he sent ahead</strong>. Left: <strong>only what he sent ahead</strong>. In front: <strong>the Fire</strong>.",
            ar: "ينظر عن يمينه <strong>فلا يرى إلا ما قدّم</strong>، وعن شماله <strong>فلا يرى إلا ما قدّم</strong>، وبين يديه <strong>النار</strong>." },
          { en: "And the Prophet ﷺ ended it with the smallest possible instruction: <strong>“protect yourselves from the Fire, even with half a date.”</strong>",
            ar: "وختمه ﷺ بأيسر ما يكون من الأمر: <strong>«فاتّقوا النار ولو بشقّ تمرة»</strong>." }
        ] }
    ]
  }
},
{
  id: "j-sirat",
  phase: "end2",
  icon: "🌉",
  title: "The Bridge over Hell — and the speeds people cross at",
  titleAr: "الصراط على متن جهنّم — وسرعات الناس عليه",
  lead: "Everyone crosses. Nobody goes around it. The difference is only how fast.",
  leadAr: "يمرّ الجميع، ولا مَعدِل عنه. وإنّما الفرق في السرعة.",
  body: [
    { h: "The bridge, the hooks, and the speeds",
      hAr: "الجسر والكلاليب والسرعات",
      en: "The Prophet ﷺ said: <em>“The bridge will be set over Hell… and I will be the first of the messengers to cross with his nation. None will speak that Day but the messengers, and the messengers' words that Day will be: O Allah, save, save (اللهم سلّم سلّم).</em>\n\n<em>“In Hell there are hooks like the thorns of the Sa'dan. Have you seen the thorns of the Sa'dan?”</em> They said yes. He said: <em>“They are like the thorns of the Sa'dan, except that none knows their size but Allah. They snatch people according to their deeds.</em>\n\n<em>“Among them is the believer who remains because of his deeds, and among them is the one who is dealt a heavy blow and then delivered.”</em>\n\nAnd of the speeds: they pass <em>“like the blink of an eye, like lightning, like the wind, like birds, like the finest horses and riding-camels. So one is delivered safe and sound, one is scratched and let go, and one is dumped into the Fire of Hell.”</em>",
      ar: "قال النبيُّ ﷺ: «ويُضرب الجسر على جهنّم… وأكون أوّل من يجوز من الرسل بأمّته، ولا يتكلّم يومئذٍ أحدٌ إلا الرسل، ودعوى الرسل يومئذٍ: اللهمّ سلّم سلّم.\n\nوفي جهنّم كلاليب مثل شوك السَّعدان، هل رأيتم شوك السعدان؟» قالوا: نعم. قال: «فإنّها مثل شوك السعدان، غير أنّه لا يعلم قدر عِظَمها إلا الله، تخطف الناس بأعمالهم.\n\nفمنهم المؤمن بقي بعمله، ومنهم المُجازى حتى يُنجّى».\n\nوفي السرعات: يمرّون «كطرف العين، وكالبرق، وكالريح، وكالطير، وكأجاويد الخيل والركاب؛ فناجٍ مُسلَّم، ومخدوشٌ مُرسَل، ومَكْدوسٌ في نار جهنّم».",
      ref: "Sahih al-Bukhari, Book of Adhan, Hadith 806; and Sahih Muslim, Book of Faith, Hadith 182 and 183 — from Abu Hurayrah and Abu Sa'id al-Khudri",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" }
  ],
  plain: {
    lead: "Two things people get wrong about the Bridge. First, <strong>everybody goes over it</strong>. Second, <strong>the Prophet ﷺ crosses first and then stands there praying for the rest</strong>.",
    leadAr: "أمران يُخطئ فيهما الناس في الصراط: أوّلهما أنّ <strong>الجميع يمرّون عليه</strong>، والثاني أنّ <strong>النبيّ ﷺ يجوز أوّلًا ثمّ يقف يدعو لمن بعده</strong>.",
    groups: [
      { head: "What is under it and on it",
        headAr: "ما تحته وما عليه",
        points: [
          { en: "It is laid <strong>over Hell</strong>. There is no other route.",
            ar: "يُضرب <strong>على متن جهنّم</strong>، ولا طريق سواه." },
          { en: "On it are <strong>hooks like the thorns of the Sa'dan</strong> — a desert plant with hard curved thorns — <strong>except that nobody knows their size but Allah</strong>.",
            ar: "وعليه <strong>كلاليب مثل شوك السَّعدان</strong> — نبتٌ صحراويٌّ شوكه صُلبٌ مُعقَّف — <strong>غير أنّه لا يعلم قدر عِظَمها إلا الله</strong>." },
          { en: "They <strong>snatch people according to their deeds</strong>. Not at random.",
            ar: "و<strong>تخطف الناس بأعمالهم</strong> لا اعتباطًا." }
        ] },
      { head: "The speeds — and they are the deeds, not luck",
        headAr: "السرعات — وهي الأعمال لا الحظّ",
        points: [
          { en: "Like <strong>the blink of an eye</strong>.",
            ar: "<strong>كطرف العين</strong>." },
          { en: "Like <strong>lightning</strong>.",
            ar: "و<strong>كالبرق</strong>." },
          { en: "Like <strong>the wind</strong>.",
            ar: "و<strong>كالريح</strong>." },
          { en: "Like <strong>birds</strong>.",
            ar: "و<strong>كالطير</strong>." },
          { en: "Like <strong>the finest horses and camels</strong>.",
            ar: "و<strong>كأجاويد الخيل والركاب</strong>." },
          { en: "And then the three outcomes in the hadith's own words: <strong>one delivered safe, one scratched and let go, and one dumped into the Fire</strong>.",
            ar: "ثمّ الأحوال الثلاثة بلفظ الحديث: <strong>ناجٍ مُسلَّم، ومخدوشٌ مُرسَل، ومَكْدوسٌ في النار</strong>." }
        ] },
      { head: "And what he ﷺ is doing the whole time",
        headAr: "وما يصنعه ﷺ في ذلك كلّه",
        points: [
          { en: "He crosses <strong>first, with his nation</strong>.",
            ar: "يجوز <strong>أوّلًا بأمّته</strong>." },
          { en: "<strong>Nobody speaks that Day except the messengers</strong> — and what they say is two words, repeated: <strong>اللهم سلّم سلّم</strong> — “O Allah, save them, save them.”",
            ar: "و<strong>لا يتكلّم هناك إلا الرسل</strong>، وكلمتهم مكرّرة: <strong>اللهمّ سلّم سلّم</strong>." },
          { en: "So he is <strong>already across</strong>, and he is still asking for you.",
            ar: "فهو <strong>قد جاز</strong>، ولا يزال يسأل لك." }
        ] }
    ]
  }
},
{
  id: "j-qantarah",
  phase: "end2",
  icon: "⚖️",
  title: "The Qantarah — where debts between people are settled, after you thought you were safe",
  titleAr: "القنطرة — حيث تُقتصّ المظالم بعد أن ظننتَ أنّك نجوت",
  lead: "You have crossed the Bridge. Paradise is in sight. And there is one more stop.",
  leadAr: "قد جاوزتَ الصراط، والجنّة تُرى. وبقي موقفٌ واحد.",
  body: [
    { h: "The bridge after the Bridge",
      hAr: "القنطرة بعد الصراط",
      en: "The Prophet ﷺ said: <em>“The believers will be delivered from the Fire, and they will be detained on a bridge between Paradise and the Fire. There they will settle with one another the wrongs done between them in the world, until when they are cleaned and purified they will be permitted to enter Paradise.”</em>",
      ar: "قال النبيُّ ﷺ: «يخلص المؤمنون من النار، فيُحبَسون على قنطرةٍ بين الجنّة والنار، فيُقتصّ لبعضهم من بعضٍ مظالم كانت بينهم في الدنيا، حتى إذا هُذّبوا ونُقّوا أُذن لهم بدخول الجنّة».",
      ref: "Sahih al-Bukhari, Book of Softening the Hearts, Hadith 6535, and Book of Oppressions, Hadith 2440 — from Abu Sa'id al-Khudri",
      strength: "Sahih — Narrated by al-Bukhari" },
  ],
  plain: {
    lead: "This is the part that should change how you treat people <strong>this week</strong>, and it is the one most people have never heard.",
    leadAr: "هذا الموضع هو الذي ينبغي أن يغيّر معاملتك للناس <strong>هذا الأسبوع</strong>، وهو أقلّ ما سمع الناس به.",
    groups: [
      { head: "What the Qantarah is",
        headAr: "ما القنطرة",
        points: [
          { en: "A <strong>bridge between Paradise and the Fire</strong>, after the Sirat has already been crossed.",
            ar: "<strong>قنطرةٌ بين الجنّة والنار</strong>، بعد مجاوزة الصراط." },
          { en: "The believers are <strong>held there</strong> — not thrown back, but <strong>not let in yet either</strong>.",
            ar: "<strong>يُحبَس عليها المؤمنون</strong> — لا يُردّون، و<strong>لا يُؤذن لهم بعدُ</strong>." },
          { en: "There, <strong>the wrongs people did to each other are settled</strong> between them.",
            ar: "وفيها <strong>يُقتصّ بعضهم من بعضٍ في المظالم</strong>." },
          { en: "Only <strong>when they are cleaned and purified</strong> are they permitted to enter.",
            ar: "ولا يُؤذن لهم <strong>حتى يُهذَّبوا ويُنقَّوا</strong>." }
        ] },
    ]
  }
},
{
  id: "j-paradise-entry",
  phase: "end2",
  icon: "🚪",
  title: "Eight gates — and the first meal",
  titleAr: "ثمانية أبواب — وأوّل الطعام",
  lead: "How many gates there are, who is called from which, and what is served first.",
  leadAr: "كم بابًا، ومن يُدعى من أيّها، وما يُقدَّم أوّلًا.",
  body: [
    { h: "Eight gates — and some are called from more than one",
      hAr: "ثمانية أبواب — ومنهم من يُدعى من أكثر من باب",
      en: "The Prophet ﷺ said: <em>“Whoever spends a pair of anything in the way of Allah will be called from the gates of Paradise: O servant of Allah, this is good. So whoever was of the people of prayer will be called from the gate of prayer; whoever was of the people of jihad, from the gate of jihad; whoever was of the people of fasting, from the gate of Ar-Rayyan; whoever was of the people of charity, from the gate of charity.”</em>\n\nAbu Bakr رضي الله عنه asked whether anyone would be called from all of them, and he ﷺ said yes — and that he hoped Abu Bakr would be one of them.\n\nAnd he ﷺ said: <em>“In Paradise there are eight gates, among them a gate called Ar-Rayyan, which none enters but those who fast.”</em>",
      ar: "قال النبيُّ ﷺ: «من أنفق زوجين في سبيل الله نُودي من أبواب الجنّة: يا عبد الله، هذا خير. فمن كان من أهل الصلاة دُعي من باب الصلاة، ومن كان من أهل الجهاد دُعي من باب الجهاد، ومن كان من أهل الصيام دُعي من باب الريّان، ومن كان من أهل الصدقة دُعي من باب الصدقة».\n\nفسأل أبو بكر رضي الله عنه: هل يُدعى أحدٌ من تلك الأبواب كلّها؟ قال: «نعم، وأرجو أن تكون منهم».\n\nوقال ﷺ: «في الجنّة ثمانية أبواب، فيها بابٌ يُسمّى الريّان لا يدخله إلا الصائمون».",
      ref: "Sahih al-Bukhari, Book of the Beginning of Creation, Hadith 3257, Book of Fasting, Hadith 1896–1897, and Book of the Virtues of the Companions, Hadith 3666; also narrated by Muslim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" },
    { h: "The first thing eaten",
      hAr: "أوّل ما يُؤكَل",
      en: "In the long hadith of Abdullah ibn Salam, the Prophet ﷺ was asked what the first thing the people of Paradise eat is, and said: <em>“The extra lobe of the fish's liver (زيادة كبد الحوت).”</em>\n\nAnd of what it is eaten with: the Prophet ﷺ said that on the Day of Resurrection <em>“the earth will be one loaf of bread, which the Almighty will turn over in His hand as one of you turns over his loaf when travelling — a hospitality-gift for the people of Paradise.”</em>",
      ar: "في حديث عبد الله بن سلام الطويل سُئل النبيُّ ﷺ عن أوّل ما يأكل أهل الجنّة فقال: «<strong>زيادة كبد الحوت</strong>».\n\nوقال ﷺ: «تكون الأرض يوم القيامة خُبزةً واحدة، يتكفّؤها الجبّار بيده كما يتكفّأ أحدكم خُبزته في السفر — نُزُلًا لأهل الجنّة».",
      ref: "Sahih al-Bukhari, Book of the Stories of the Prophets, Hadith 3329 (the liver); Sahih al-Bukhari, Book of Softening the Hearts, Hadith 6520 (the earth as a loaf); both also in Sahih Muslim",
      strength: "Sahih — Agreed upon (al-Bukhari and Muslim)" }
  ],
  plain: {
    lead: "Two details here that are often told wrongly — one of them a number.",
    leadAr: "تفصيلان يُخطئ الناس في نقلهما، وأحدهما عدد.",
    groups: [
      { head: "The number of gates",
        headAr: "عدد الأبواب",
        points: [
          { en: "<strong>Paradise has EIGHT gates.</strong> Not seven. The hadith says eight explicitly.",
            ar: "<strong>للجنّة ثمانية أبواب</strong>، لا سبعة؛ والحديث نصٌّ في الثمانية." },
          { en: "It is <strong>Hell</strong> that has <strong>seven</strong> gates — <em>“It has seven gates”</em> (Surah Al-Hijr 15:44). The two numbers get swapped constantly.",
            ar: "وإنّما <strong>لجهنّم سبعة أبواب</strong> — ﴿لَهَا سَبۡعَةُ أَبۡوَٰبٖ﴾ [الحجر: ٤٤]. وكثيرًا ما يقع الخلط بين العددين." },
          { en: "The gates are named for <strong>the deeds</strong>: a gate of prayer, a gate of jihad, a gate of charity, and <strong>Ar-Rayyan</strong> — which <strong>only those who fasted</strong> enter.",
            ar: "والأبواب مسمّاةٌ بـ<strong>الأعمال</strong>: باب الصلاة، وباب الجهاد، وباب الصدقة، و<strong>الريّان</strong> الذي <strong>لا يدخله إلا الصائمون</strong>." },
          { en: "And some people are <strong>called from all of them</strong> — the Prophet ﷺ said he hoped Abu Bakr would be one of them.",
            ar: "ومنهم من <strong>يُدعى من الأبواب كلّها</strong>؛ ورجا النبيُّ ﷺ أن يكون أبو بكر منهم." }
        ] },
      { head: "The first meal",
        headAr: "أوّل الطعام",
        points: [
          { en: "The first food is <strong>زيادة كبد الحوت</strong> — the <strong>extra lobe of the fish's liver</strong>, the choicest part of it.",
            ar: "أوّل الطعام <strong>زيادة كبد الحوت</strong>، وهي أطيب ما فيه." },
          { en: "And the bread: the Prophet ﷺ said <strong>the earth itself becomes one loaf</strong> on that Day — a welcome-gift for the people of Paradise.",
            ar: "وأمّا الخبز فقال ﷺ إنّ <strong>الأرض تكون خُبزةً واحدة</strong> يوم القيامة، نُزُلًا لأهل الجنّة." }
        ] }
    ]
  }
}
,
{
  id: "j-jannah-life",
  phase: "end2",
  icon: "🏡",
  title: "Living there — the body you get, the food, the age you stay, and what fills the day",
  titleAr: "الحياة هناك — البدن الذي تُعطاه، والطعام، والسنّ الذي تثبت عليه، وبِمَ يُقضى اليوم",
  lead: "What ordinary life in Paradise is actually like, from the texts — not what people imagine.",
  leadAr: "كيف تكون الحياة المعتادة في الجنّة كما جاءت في النصوص، لا كما يتخيّل الناس.",
  body: [
    { h: "The body you enter with",
      hAr: "البدن الذي تدخل به",
      en: "The Prophet ﷺ said: <em>“The first group to enter Paradise will be in the form of the moon on the night it is full. They will not spit in it, nor blow their noses, nor relieve themselves. Their vessels and combs will be of gold and silver, their censers of aloeswood, and their sweat will be musk.</em>\n\n<em>“Each of them will have two wives; the marrow of their shins will be seen through the flesh from beauty. There is no disagreement between them and no hatred. Their hearts are as one heart, glorifying Allah morning and evening.”</em>\n\nAnd: <em>“The people of Paradise will enter Paradise hairless, beardless, with their eyes anointed with kohl, aged thirty or thirty-three years.”</em>",
      ar: "قال النبيُّ ﷺ: «أوّل زمرةٍ تدخل الجنّة على صورة القمر ليلة البدر، لا يبصقون فيها ولا يمتخطون ولا يتغوّطون، آنيتهم وأمشاطهم الذهب والفضّة، ومجامرهم الألوّة، ورشحهم المسك.\n\nولكلّ واحدٍ منهم زوجتان، يُرى مخّ سوقهما من وراء اللحم من الحسن، لا اختلاف بينهم ولا تباغض، قلوبهم قلبٌ واحد، يسبّحون الله بكرةً وعشيًّا».\n\nوقال ﷺ: «يدخل أهل الجنّة الجنّة جُردًا مُردًا مُكحّلين، أبناء ثلاثٍ وثلاثين».",
      ref: "Sahih al-Bukhari, Book of the Beginning of Creation, Hadith 3245, and Sahih Muslim, Book of Paradise, Hadith 2834 (the first group); Jami at-Tirmidhi 2545 (aged thirty-three)",
      strength: "The first is Sahih — agreed upon. The report about their age is in at-Tirmidhi and is authenticated by al-Albani; it is outside the two Sahihs" },
    { h: "Eating, drinking, and no waste at all",
      hAr: "الأكل والشراب، ولا فضلات",
      en: "The Companions asked: <em>“Messenger of Allah, do we eat in Paradise?”</em> He said: <em>“Yes, by the One in whose hand is my soul — one of them will be given the strength of a hundred men in eating, drinking, desire and intercourse.”</em> A man asked: <em>“And what happens to what he eats?”</em> He said: <em>“He needs only to sweat and to breathe — and his stomach becomes flat.”</em>\n\nOf the fruit and meat: <em>“And We will provide them with fruit and meat from whatever they desire”</em> (52:22), and its fruit is <em>“neither limited nor forbidden”</em> (56:33) — never out of season and never withheld.",
      ar: "قال الصحابة: يا رسول الله، أنأكل في الجنّة؟ قال: «نعم، والذي نفسي بيده، إنّ الرجل منهم ليُعطى قوّة مئة رجلٍ في الأكل والشرب والشهوة والجماع». فقال رجل: فما بال ما يأكل؟ قال: «حاجة أحدهم عَرَقٌ يفيض من جلده ونَفَس، فإذا بطنه قد ضَمُر».\n\nوفي الثمر واللحم: ﴿وَأَمۡدَدۡنَٰهُم بِفَٰكِهَةٖ وَلَحۡمٖ مِّمَّا يَشۡتَهُونَ﴾ [الطور: ٢٢]، وثمرها ﴿لَّا مَقۡطُوعَةٖ وَلَا مَمۡنُوعَةٖ﴾ [الواقعة: ٣٣]، فلا ينقطع بفصلٍ ولا يُمنع.",
      ref: "Musnad Ahmad and the sunan collections (the strength of a hundred and the sweat); Surah At-Tur 52:22; Surah Al-Waqi'ah 56:33",
      strength: "The hadith is authenticated by al-Albani and sits outside the two Sahihs. The two verses are Quran" },
    { h: "What is under it, and what is said in it",
      hAr: "ما تحتها، وما يُقال فيها",
      en: "The gardens are described again and again as ones <em>“beneath which rivers flow”</em>. And of the four kinds: <em>“rivers of water unaltered, rivers of milk the taste of which never changes, rivers of wine delicious to the drinkers, and rivers of purified honey”</em> (47:15).\n\nAs for what is heard there: <em>“They will hear no ill speech therein, nor any sinful talk — only the saying: peace, peace”</em> (56:25–26). And: <em>“Their call therein will be: Glory to You, O Allah — and their greeting therein: peace. And the last of their call will be: praise be to Allah, Lord of the worlds”</em> (10:10).\n\nAnd the removal of what was between people: <em>“And We will remove whatever is in their breasts of resentment, brothers, on thrones facing one another”</em> (15:47).",
      ar: "وُصفت الجنّات مرّةً بعد مرّةٍ بأنّها ﴿تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُ﴾. وفي أصنافها: ﴿أَنۡهَٰرٞ مِّن مَّآءٍ غَيۡرِ ءَاسِنٖ وَأَنۡهَٰرٞ مِّن لَّبَنٖ لَّمۡ يَتَغَيَّرۡ طَعۡمُهُۥ وَأَنۡهَٰرٞ مِّنۡ خَمۡرٖ لَّذَّةٖ لِّلشَّٰرِبِينَ وَأَنۡهَٰرٞ مِّنۡ عَسَلٖ مُّصَفّٗىۖ﴾ [محمد: ١٥].\n\nوأمّا ما يُسمع فيها: ﴿لَا يَسۡمَعُونَ فِيهَا لَغۡوٗا وَلَا تَأۡثِيمًا • إِلَّا قِيلٗا سَلَٰمٗا سَلَٰمٗا﴾ [الواقعة: ٢٥–٢٦]، و﴿دَعۡوَىٰهُمۡ فِيهَا سُبۡحَٰنَكَ ٱللَّهُمَّ وَتَحِيَّتُهُمۡ فِيهَا سَلَٰمٞۚ وَءَاخِرُ دَعۡوَىٰهُمۡ أَنِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ﴾ [يونس: ١٠].\n\nوفي نزع ما كان بين الناس: ﴿وَنَزَعۡنَا مَا فِي صُدُورِهِم مِّنۡ غِلٍّ إِخۡوَٰنًا عَلَىٰ سُرُرٖ مُّتَقَٰبِلِينَ﴾ [الحجر: ٤٧].",
      ref: "Surah Muhammad 47:15; Surah Al-Waqi'ah 56:25–26; Surah Yunus 10:10; Surah Al-Hijr 15:47",
      strength: "Quran" }
  ],
  plain: {
    lead: "This is the part that was missing, and it is the part worth wanting. Below is <strong>ordinary life</strong> there — the body, the food, the age, the company, and what actually fills a day.",
    leadAr: "هذا هو الموضع الذي كان ناقصًا، وهو الذي يُشتاق إليه حقًّا. وفيما يلي <strong>الحياة المعتادة</strong> هناك: البدن، والطعام، والسنّ، والصحبة، وبِمَ يُقضى اليوم.",
    groups: [
      { head: "The body you live in there",
        headAr: "البدن الذي تعيش به",
        note: "The strange detail worth naming: there is NO WASTE in Paradise at all. No spitting, no blowing the nose, no toilet. You still eat and drink — with the strength of a hundred men — but what you eat leaves the body as a light sweat that smells of musk, and a breath. Nothing about the body there is unpleasant to be near.",
        noteAr: "والتفصيل اللافت الذي يحسن التصريح به: <strong>لا فضلات في الجنّة أبدًا</strong>؛ لا بُصاق ولا مُخاط (أي ما يخرج من الأنف) ولا <strong>خلاء</strong> (أي لا حاجةَ إلى دخول الحمّام). ومع ذلك تأكل وتشرب — بقوّة مئة رجل — ولكن ما تأكله يخرج <strong>عَرَقًا لطيفًا ريحه المسك ونَفَسًا</strong>. فليس في البدن هناك ما يُستكره منه شيء.",
        points: [
          { en: "The first group enters <strong>looking like the full moon</strong>.",
            ar: "تدخل أوّل زمرةٍ <strong>على صورة القمر ليلة البدر</strong>." },
          { en: "<strong>Nobody ages.</strong> The report says they are all about <strong>thirty-three</strong> — and they stay that way.",
            ar: "و<strong>لا يهرم أحد</strong>؛ جاء أنّهم <strong>أبناء ثلاثٍ وثلاثين</strong>، ويبقون كذلك." },
          { en: "<strong>No illness, no tiredness, no dying.</strong> Nothing wears out.",
            ar: "و<strong>لا مرض ولا تعب ولا موت</strong>، ولا يبلى شيء." },
          { en: "Their <strong>sweat is musk</strong>, and their combs and vessels are gold and silver.",
            ar: "و<strong>رشحهم المسك</strong>، وأمشاطهم وآنيتهم الذهب والفضّة." }
        ] },
      { head: "What you eat and drink",
        headAr: "ما تأكل وتشرب",
        points: [
          { en: "The Companions asked this exact question — <em>do we eat in Paradise?</em> — and the answer was <strong>yes</strong>.",
            ar: "سأل الصحابة هذا السؤال بعينه — <em>أنأكل في الجنّة؟</em> — فكان الجواب: <strong>نعم</strong>." },
          { en: "<strong>Fruit and meat, whatever you want</strong> — and the fruit is <em>never cut off and never withheld</em>: no season, no shortage, nothing out of reach.",
            ar: "<strong>فاكهةٌ ولحمٌ ممّا تشتهي</strong>، وثمرها <em>﴿لَّا مَقۡطُوعَةٖ وَلَا مَمۡنُوعَةٖ﴾</em>: لا فصلَ لها ولا انقطاع ولا مانع." },
          { en: "<strong>Four kinds of rivers</strong>, named in the Quran: <strong>water</strong> that never goes stale, <strong>milk</strong> whose taste never turns, <strong>wine</strong> that is a pleasure to those who drink it — and there is no drunkenness or headache in it — and <strong>purified honey</strong>.",
            ar: "و<strong>أنهارٌ أربعة</strong> سمّاها القرآن: <strong>ماءٌ</strong> غير آسن، و<strong>لبنٌ</strong> لم يتغيّر طعمه، و<strong>خمرٌ</strong> لذّةٌ للشاربين لا سُكر فيها ولا صُداع، و<strong>عسلٌ</strong> مُصفّى." }
        ] },
      { head: "Who you are with, and what a day is like",
        headAr: "مع من تكون، وكيف يكون اليوم",
        points: [
          { en: "<strong>Nobody there dislikes anybody.</strong> Allah says He <em>removes whatever was in their breasts of resentment</em> — so old grudges are not merely forgiven, they are <strong>taken out of you</strong>.",
            ar: "<strong>لا يبغض أحدٌ أحدًا هناك</strong>؛ قال الله إنّه <em>ينزع ﴿مَا فِي صُدُورِهِم مِّنۡ غِلٍّ﴾</em> — فليست الأحقاد تُغفر فقط، بل <strong>تُنزع منك</strong>." },
          { en: "They sit <strong>facing one another</strong> — the Quran's own picture of it is brothers on couches, looking at each other.",
            ar: "ويجلسون <strong>متقابلين</strong>؛ وصورة القرآن لذلك: ﴿إِخۡوَٰنًا عَلَىٰ سُرُرٖ مُّتَقَٰبِلِينَ﴾." },
          { en: "<strong>You hear nothing ugly.</strong> No pointless talk, no insult, no lie — the Quran says the only thing said is <em>peace, peace</em>.",
            ar: "و<strong>لا تسمع قبيحًا</strong>: لا لغو ولا تأثيم ولا كذب؛ قال القرآن إنّ الذي يُقال فيها: <em>سلامًا سلامًا</em>." },
          { en: "And what they say themselves: they begin with <em>Glory to You, O Allah</em>, they greet one another with <em>peace</em>, and <strong>the last of it is: praise be to Allah, Lord of the worlds</strong>.",
            ar: "وأمّا كلامهم فيبدأ بـ<em>سبحانك اللهمّ</em>، وتحيّتهم بينهم <em>سلام</em>، و<strong>آخر دعواهم: الحمد لله ربّ العالمين</strong>." }
        ] }
    ]
  }
},
{
  id: "j-jannah-greatest",
  phase: "end2",
  icon: "✨",
  title: "The thing they themselves say is better than everything else in it",
  titleAr: "ما يقولون هم إنّه أحبّ إليهم ممّا سواه",
  lead: "After all of it has been given, they are offered one more thing.",
  leadAr: "بعد أن أُعطوا ذلك كلّه، يُعرض عليهم شيءٌ آخر.",
  body: [
    { h: "The offer, and the answer",
      hAr: "العرض والجواب",
      en: "The Prophet ﷺ said: <em>“When the people of Paradise have entered Paradise, Allah تبارك وتعالى will say: do you want anything more, that I may increase it for you?</em>\n\n<em>“They will say: have You not brightened our faces? Have You not admitted us into Paradise and saved us from the Fire?</em>\n\n<em>“So He will lift the veil — and they will not have been given anything more beloved to them than looking at their Lord عز وجل.”</em>\n\nAnd of the same: <em>“Faces that Day will be radiant, looking at their Lord”</em> (75:22–23). And He says: <em>“For those who did good is the best, and more”</em> (10:26) — which the Prophet ﷺ explained as the looking at His face.",
      ar: "قال النبيُّ ﷺ: «إذا دخل أهل الجنّة الجنّة، يقول الله تبارك وتعالى: تريدون شيئًا أزيدكم؟\n\nفيقولون: ألم تُبيّض وجوهنا؟ ألم تُدخلنا الجنّة وتُنجّنا من النار؟\n\nفيكشف الحجاب، فما أُعطوا شيئًا أحبّ إليهم من النظر إلى ربّهم عزّ وجلّ».\n\nوفي معناه: ﴿وُجُوهٞ يَوۡمَئِذٖ نَّاضِرَةٌ • إِلَىٰ رَبِّهَا نَاظِرَةٞ﴾ [القيامة: ٢٢–٢٣]، وقوله: ﴿لِّلَّذِينَ أَحۡسَنُواْ ٱلۡحُسۡنَىٰ وَزِيَادَةٞۖ﴾ [يونس: ٢٦]، وفسّرها النبيُّ ﷺ بالنظر إلى وجهه سبحانه.",
      ref: "Sahih Muslim, Book of Faith, Hadith 181 — from Suhayb ar-Rumi; Surah Al-Qiyamah 75:22–23; Surah Yunus 10:26",
      strength: "Sahih — Narrated by Muslim; the verses are Quran" }
  ],
  plain: {
    lead: "Read the order of this carefully, because it is the whole point of the page.",
    leadAr: "انظر ترتيب هذا المشهد، فإنّ فيه مقصود الصفحة كلّها.",
    groups: [
      { points: [
          { en: "They are <strong>already inside</strong>. Everything on the previous card has already been given to them.",
            ar: "هم <strong>قد دخلوا</strong>، وأُعطوا كلّ ما في البطاقة السابقة." },
          { en: "Then they are asked: <strong>do you want anything more?</strong>",
            ar: "ثمّ يُقال لهم: <strong>تريدون شيئًا أزيدكم؟</strong>" },
          { en: "And their answer is that they <strong>cannot think of anything left to ask for</strong> — You brightened our faces, You let us in, You saved us from the Fire. What else is there?",
            ar: "فيكون جوابهم أنّهم <strong>لا يجدون ما يسألونه بعدُ</strong>: بيّضتَ وجوهنا، وأدخلتنا الجنّة، ونجّيتنا من النار، فماذا بقي؟" },
          { en: "<strong>Then the veil is lifted, and they look at their Lord.</strong>",
            ar: "<strong>فيُكشف الحجاب، فينظرون إلى ربّهم</strong>." },
          { en: "And the hadith's verdict on it: <strong>they were never given anything they loved more than that</strong> — more than the gardens, the rivers, the company, all of it.",
            ar: "وحكم الحديث على ذلك: <strong>ما أُعطوا شيئًا قطُّ أحبّ إليهم منه</strong> — أحبّ من الجنّات والأنهار والصحبة وذلك كلّه." },
          { en: "Which tells you what the whole journey was actually for. <strong>Paradise was never the point. It was where the point could finally be reached.</strong>",
            ar: "وفي هذا بيان ما كانت الرحلة كلّها لأجله: <strong>فما كانت الجنّة هي المقصود، وإنّما هي الموضع الذي يُدرَك فيه المقصود</strong>." }
        ] }
    ]
  }
}

];
