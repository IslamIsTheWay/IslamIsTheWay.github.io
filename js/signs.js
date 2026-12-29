/* ============================================================
   THE SIGNS OF THE HOUR — أشراط الساعة
   ------------------------------------------------------------
   How the world itself ends: the part of the Judgement page between
   "when you die" and "the Day".

   The rules for this file, because no other subject collects so many
   weak and invented stories:
     - the list of ten is the Prophet's ﷺ own list (Sahih Muslim 2901),
       and nothing is added to it
     - every sign carries its verse or its hadith, with the number that
       sunnah.com prints, checked against the text
     - a hadith outside the two Sahihs says so, with its grade. Abu
       Dawud 4286 (the Mahdi brought out against his will) is weak: do
       not use it
     - `notEstablished` says what is famous and NOT proven
     - no date, and no name of a living person, a country or a war
     - short everyday sentences; an old word is explained where it
       appears; English and Arabic say the same
   ============================================================ */

const SIGNS_INTRO = {
  title: "The signs of the Hour, one by one",
  titleAr: "علامات الساعة، واحدةً واحدة",

  lead: "First you will read the small signs. Many of them have already happened. After them come the ten big signs, near the end.",
  leadAr: "ستقرأ أوّلًا العلامات الصغرى، وكثيرٌ منها قد حدث. وبعدها العلامات العشر الكبرى، قرب النهاية.",

  /* Deliberately first. The commonest abuse of this subject is a
     date, and the Quran closes that door in two separate places. */
  nobodyKnows: {
    title: "Nobody knows when. Whoever gives you a date is wrong",
    titleAr: "لا أحد يعلم متى. ومن أعطاك تاريخًا فقد أخطأ",
    en: "People asked the Prophet ﷺ: “When is the Hour?” Allah told him to answer: only my Lord knows it. You can read the verse below.\n\nSo if someone tells you a year, or says that this war is the sign, or that we are surely the last people, he is speaking against a clear verse.\n\nAnother time a man asked him: “When is the Hour?” The Prophet ﷺ did not give him a date. He asked him: “What have you prepared for it?” (Sahih al-Bukhari 3688). This is the question that matters.",
    ar: "سأل الناس النبيّ ﷺ: «متى الساعة؟». فأمره الله أن يجيب بأنّ علمها عند الله وحده. وستقرأ الآية هنا بالأسفل.\n\nفإذا أعطاك أحدٌ سنة، أو قال إنّ هذه الحرب هي العلامة، أو إنّنا آخر الناس بالتأكيد، فهو يخالف آيةً واضحة.\n\nومرّةً أخرى سأله رجل: «متى الساعة؟». فلم يعطه النبيّ ﷺ تاريخًا، بل سأله: «وَمَاذَا أَعْدَدْتَ لَهَا؟» (صحيح البخاري ٣٦٨٨). وهذا هو السؤال المهمّ.",
    verses: [
      {
        ar: "يَسۡـَٔلُونَكَ عَنِ ٱلسَّاعَةِ أَيَّانَ مُرۡسَىٰهَاۖ قُلۡ إِنَّمَا عِلۡمُهَا عِندَ رَبِّيۖ لَا يُجَلِّيهَا لِوَقۡتِهَآ إِلَّا هُوَۚ ثَقُلَتۡ فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۚ لَا تَأۡتِيكُمۡ إِلَّا بَغۡتَةٗۗ",
        en: "“They ask you about the Hour: when will it come? Say: only my Lord knows it. Nobody but Him will show it at its time. It is heavy in the heavens and on the earth. It will come to you only suddenly.”",
        ref: "Surah Al-A'raf (7:187)", refAr: "سورة الأعراف (٧:١٨٧)"
      },
      {
        ar: "إِنَّ ٱللَّهَ عِندَهُۥ عِلۡمُ ٱلسَّاعَةِ",
        en: "“Allah alone has the knowledge of the Hour.”",
        ref: "Surah Luqman (31:34)", refAr: "سورة لقمان (٣١:٣٤)"
      }
    ],
    strength: "quran"
  },

  hadith: {
    ar: "إِنَّهَا لَنْ تَقُومَ حَتَّى تَرَوْنَ قَبْلَهَا عَشْرَ آيَاتٍ. فَذَكَرَ الدُّخَانَ وَالدَّجَّالَ وَالدَّابَّةَ وَطُلُوعَ الشَّمْسِ مِنْ مَغْرِبِهَا وَنُزُولَ عِيسَى ابْنِ مَرْيَمَ ﷺ وَيَأْجُوجَ وَمَأْجُوجَ وَثَلَاثَةَ خُسُوفٍ: خَسْفٌ بِالْمَشْرِقِ وَخَسْفٌ بِالْمَغْرِبِ وَخَسْفٌ بِجَزِيرَةِ الْعَرَبِ، وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ الْيَمَنِ تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ",
    en: "The Prophet ﷺ came to the Companions while they were talking. He asked them what they were talking about, and they said: “The Hour.” He said: “It will not come until you see ten signs before it.” Then he named them: the smoke, the Dajjal, the Beast, the sun rising from the west, the coming down of Isa son of Maryam ﷺ, Gog and Magog, and three landslides: one in the east, one in the west and one in the Arabian Peninsula. “And the last of that is a fire that comes out of Yemen and drives the people to the place where they are gathered.”",
    ref: "Sahih Muslim 2901 — Hudhayfah ibn Usayd al-Ghifari", refAr: "صحيح مسلم ٢٩٠١ — عن حذيفة بن أسيد الغفاري",
    strength: "hadith",
    plain: "This hadith is where the name “the ten big signs” comes from. Every card below explains one thing from it. We added nothing to it.\n\nLook at the last words. The Prophet ﷺ told us which sign is the last one. He did not tell us which one is the first.",
    plainAr: "من هذا الحديث جاء اسم «العلامات العشر الكبرى». وكلّ بطاقةٍ هنا بالأسفل تشرح شيئًا واحدًا منه. ولم نزد عليه شيئًا.\n\nوانظر إلى آخر كلماته. لقد أخبرنا النبيّ ﷺ أيّ علامةٍ هي الأخيرة. ولم يخبرنا أيّها الأولى."
  },

  /* The hadith names six things, then THREE landslides, then the fire.
     A reader who counts the clauses gets eight and wonders where the
     other two went, so the landslides are numbered separately here —
     that is how the list makes ten, and it is how the scholars counted
     it. */
  theTen: {
    title: "Let us count them: why are they ten?",
    titleAr: "لنعدّها: لماذا هي عشر؟",
    lead: "Six signs, then three landslides, then the fire. Six and three and one make ten.",
    leadAr: "ستّ علامات، ثمّ ثلاثة خسوف، ثمّ النار. ستّةٌ وثلاثةٌ وواحد: عشرة.",
    items: [
      { en: "The Smoke", ar: "١ · الدُّخَان" },
      { en: "The Dajjal", ar: "٢ · الدَّجَّال" },
      { en: "The Beast of the earth", ar: "٣ · دَابَّة الأرض" },
      { en: "The rising of the sun from its west", ar: "٤ · طلوع الشمس من مغربها" },
      { en: "Isa son of Maryam comes down", ar: "٥ · نزول عيسى ابن مريم عليه السلام" },
      { en: "Gog and Magog (Ya'juj and Ma'juj)", ar: "٦ · يأجوج ومأجوج" },
      { en: "A landslide in the east", ar: "٧ · خَسْفٌ بالمشرق" },
      { en: "A landslide in the west", ar: "٨ · خَسْفٌ بالمغرب" },
      { en: "A landslide in the Arabian peninsula", ar: "٩ · خَسْفٌ بجزيرة العرب" },
      { en: "The fire that drives people to the gathering: the last one", ar: "١٠ · النار التي تسوق الناس إلى المحشر، وهي الأخيرة", mark: true }
    ],
    plain: "Many people say “the ten signs”, but when they count, they find only seven or eight. Why? Because three of the ten are the same thing in three places: the ground sinks and swallows what is on it.\n\nCount them as three, and you will have ten.",
    plainAr: "كثيرٌ من الناس يقولون «العلامات العشر»، لكنّهم إذا عدّوها وجدوا سبعًا أو ثمانيًا فقط. لماذا؟ لأنّ ثلاثًا من العشر شيءٌ واحدٌ في ثلاثة أماكن: تهبط الأرض وتبتلع ما عليها.\n\nفعُدّها ثلاثًا، وستجدها عشرًا."
  },

  /* WHICH COMES FIRST AND WHICH COMES LAST.
     Built to separate three different grades of claim, because the
     popular treatments of this subject present one confident sequence
     with nothing marked. What a text NAILS DOWN, what a chain of events
     inside one narration establishes, and what is a scholar's
     reconciliation, are three different things. */
  orderDetail: {
    title: "Which one comes first, and which one comes last?",
    titleAr: "أيّها يأتي أوّلًا، وأيّها يأتي آخرًا؟",
    lead: "Everyone asks this question, and many people answer it with a full list and no proof. Here you will read what is certain, what is likely, and what nobody knows.",
    leadAr: "الجميع يسأل هذا السؤال، وكثيرٌ من الناس يجيبون عنه بقائمةٍ كاملةٍ بلا دليل. وهنا ستقرأ ما هو مؤكّد، وما هو الأرجح، وما لا يعرفه أحد.",
    blocks: [
      {
        h: "Certain: the fire is the last",
        hAr: "مؤكّد: النار هي الأخيرة",
        en: "The hadith says it in clear words: the last of the ten is a fire that comes out of Yemen and drives the people to the place where they are gathered.\n\nAfter this fire there is no other sign. What comes next is the Hour itself.",
        ar: "قالها الحديث بكلماتٍ واضحة: آخر العشر نارٌ تخرج من اليمن، وتسوق الناس إلى المكان الذي يُجمعون فيه.\n\nوبعد هذه النار ليست هناك علامةٌ أخرى. وما يأتي بعدها هو الساعة نفسها.",
        quote: "وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ الْيَمَنِ تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ",
        ref: "Sahih Muslim 2901 — Hudhayfah ibn Usayd", refAr: "صحيح مسلم ٢٩٠١ — عن حذيفة بن أسيد",
        strength: "hadith"
      },
      {
        h: "Certain: the sun from the west and the Beast come close together",
        hAr: "مؤكّد: طلوع الشمس من مغربها والدابّة متقاربتان",
        en: "Abdullah ibn Amr heard the Prophet ﷺ say: “The first signs to come out are the sun rising from the west, and the Beast coming out to people in the morning. Whichever comes first, the other follows soon after it.”\n\nDoes “first” here mean the first of all ten? No. When the sun rises from the west, the door of repentance closes. But in the time of Isa عليه السلام people still believe, and it is accepted. So Isa comes before that, and the Dajjal comes before Isa. The next two boxes explain it.",
        ar: "سمع عبد الله بن عمرو النبيَّ ﷺ يقول إنّ أوّل العلامات خروجًا: طلوع الشمس من مغربها، وخروج الدابّة على الناس في الضحى. وأيّهما جاءت أوّلًا، فالأخرى بعدها بقليل.\n\nفهل معنى «أوّل» هنا أنّها أوّل العشر كلّها؟ لا. فحين تطلع الشمس من مغربها يُغلق باب التوبة. أمّا في زمن عيسى عليه السلام فالناس ما زالوا يؤمنون، ويُقبل ذلك منهم. إذن عيسى قبلها، والدجّال قبل عيسى. والبطاقتان التاليتان تشرحان ذلك.",
        quote: "إِنَّ أَوَّلَ الْآيَاتِ خُرُوجًا طُلُوعُ الشَّمْسِ مِنْ مَغْرِبِهَا وَخُرُوجُ الدَّابَّةِ عَلَى النَّاسِ ضُحًى",
        ref: "Sahih Muslim 2941 — Abdullah ibn Amr", refAr: "صحيح مسلم ٢٩٤١ — عن عبد الله بن عمرو",
        strength: "hadith"
      },
      {
        /* Added because a reader of this page raised exactly this objection:
           repentance is still open when Isa descends, so he cannot come after
           the sun has risen from the west. He is right, and the point is a
           proof rather than only a reconciliation — so it is given its own
           block instead of being buried in the scholars' note below. */
        h: "How do we know that Isa comes before the sun rises from the west?",
        hAr: "كيف نعرف أنّ عيسى ينزل قبل طلوع الشمس من مغربها؟",
        en: "Put two texts next to each other.\n\nThe first: when the sun rises from the west, new faith does not help anyone.\n\nThe second: when Isa عليه السلام comes down, people believe. The Quran says that every one of the People of the Book, the Jews and the Christians, will believe in him before his death. Abu Hurairah read this verse when he told people that Isa will come down.\n\nSo in the time of Isa the door is still open. That is why he comes before the sun rises from the west. The Dajjal and Gog and Magog are in his time, so they come before it too.",
        ar: "ضع نصّين أحدهما بجانب الآخر.\n\nالأوّل: حين تطلع الشمس من مغربها لا ينفع الإيمان الجديد أحدًا: ﴿لَا يَنفَعُ نَفۡسًا إِيمَٰنُهَا لَمۡ تَكُنۡ ءَامَنَتۡ مِن قَبۡلُ﴾.\n\nوالثاني: حين ينزل عيسى عليه السلام يؤمن الناس. قال الله عن أهل الكتاب، وهم اليهود والنصارى: ﴿وَإِن مِّنۡ أَهۡلِ ٱلۡكِتَٰبِ إِلَّا لَيُؤۡمِنَنَّ بِهِۦ قَبۡلَ مَوۡتِهِۦۖ﴾. وكان أبو هريرة يقرأ هذه الآية حين يخبر الناس بنزول عيسى.\n\nإذن في زمن عيسى ما زال الباب مفتوحًا. ولهذا ينزل قبل أن تطلع الشمس من مغربها. والدجّال ويأجوج ومأجوج في زمنه، فهم قبلها أيضًا.",
        quote: "وَإِن مِّنۡ أَهۡلِ ٱلۡكِتَٰبِ إِلَّا لَيُؤۡمِنَنَّ بِهِۦ قَبۡلَ مَوۡتِهِۦۖ",
        ref: "Surah An-Nisa (4:159); Sahih al-Bukhari 3448 and 4635", refAr: "سورة النساء (٤:١٥٩)؛ وصحيح البخاري ٣٤٤٨ و٤٦٣٥",
        strength: "quran"
      },
      {
        h: "Then why does the hadith call the sun “the first”?",
        hAr: "فلماذا سمّى الحديث الشمس «أوّل» العلامات؟",
        en: "Ibn Hajar wrote the famous explanation of Sahih al-Bukhari, and there he gave an answer. He said that the big signs are of two kinds.\n\nIn the first kind, life on the earth changes. It begins with the Dajjal and ends when Isa عليه السلام dies. In the second kind, the sky itself changes. It begins when the sun rises from the west, and it ends with the Hour. So the sun is the first of the second kind.\n\nThis is how a scholar understood it. It is not a verse or a hadith.",
        ar: "كتب ابن حجر الشرح المشهور لصحيح البخاري، وأجاب فيه عن هذا السؤال. قال إنّ العلامات الكبرى نوعان.\n\nفي النوع الأوّل تتغيّر الحياة على الأرض. يبدأ بالدجّال، وينتهي بموت عيسى عليه السلام. وفي النوع الثاني تتغيّر السماء نفسها. يبدأ بطلوع الشمس من مغربها، وينتهي بقيام الساعة. فالشمس هي أوّل النوع الثاني.\n\nوهذا فهم عالِم، وليس آيةً ولا حديثًا.",
        ref: "Ibn Hajar al-Asqalani, Fath al-Bari", refAr: "ابن حجر العسقلاني، «فتح الباري»",
        strength: "tafsir"
      },
      {
        h: "Another hadith also says “the first”: a fire",
        hAr: "وحديثٌ آخر يقول أيضًا «أوّل»: نارٌ",
        en: "Abdullah ibn Salam was a scholar of the Jews of Madinah. Before he became a Muslim, he asked the Prophet ﷺ three questions, and he said that only a prophet knows the answers. One of them was: “What is the first sign of the Hour?” He ﷺ said: “A fire that gathers the people from the east to the west.”\n\nBut in the hadith of the ten, the fire is the last. How can both be true? Ibn Hajar said: it is the last of the ten signs, and it is the first of the things after which nothing of this world is left. Other scholars gave other answers.\n\nBoth hadith are sahih. How exactly they fit together, nobody can say for sure.",
        ar: "كان عبد الله بن سلام من علماء اليهود في المدينة. وقبل أن يُسلم سأل النبيّ ﷺ ثلاثة أسئلة، وقال إنّه لا يعرف جوابها إلّا نبيّ. وكان منها: «ما أوّل علامات الساعة؟». فقال ﷺ إنّها نارٌ تجمع الناس من المشرق إلى المغرب.\n\nلكنّ النار في حديث العشر هي الأخيرة. فكيف يصحّ الاثنان؟ قال ابن حجر: هي آخر العلامات العشر، وهي أوّل ما يكون بعده لا يبقى شيءٌ من أمور الدنيا. ولعلماء آخرين أجوبةٌ أخرى.\n\nوالحديثان صحيحان. أمّا كيف يجتمعان بالضبط فلا يستطيع أحدٌ أن يجزم.",
        ref: "Sahih al-Bukhari 3329; Sahih Muslim 2901; Ibn Hajar, Fath al-Bari",
        refAr: "صحيح البخاري ٣٣٢٩؛ وصحيح مسلم ٢٩٠١؛ وابن حجر، «فتح الباري»",
        strength: "hadith"
      },
      {
        h: "Certain: the Dajjal, then Isa, then Gog and Magog",
        hAr: "مؤكّد: الدجّال، ثمّ عيسى، ثمّ يأجوج ومأجوج",
        en: "One long hadith tells their story from beginning to end. The Dajjal comes out. Isa عليه السلام comes down and kills him. And while Isa is still on the earth, Gog and Magog come out, and Allah ends them after his du'a.\n\nSo you can say it with confidence: first the Dajjal, then Isa, then Gog and Magog.",
        ar: "حكى حديثٌ طويلٌ واحدٌ قصّتهم من أوّلها إلى آخرها. يخرج الدجّال. فينزل عيسى عليه السلام فيقتله. ثمّ يخرج يأجوج ومأجوج وعيسى ما زال في الأرض، فيدعو الله، فيُنهيهم الله.\n\nفتستطيع أن تقولها وأنت واثق: الدجّال أوّلًا، ثمّ عيسى، ثمّ يأجوج ومأجوج.",
        ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an", refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان",
        strength: "hadith"
      },
      {
        h: "The list of the ten is not in order. Here is the proof",
        hAr: "قائمة العشر ليست مرتّبة، وهذا هو الدليل",
        en: "Hudhayfah ibn Usayd told this hadith, and Sahih Muslim gives it in two forms. In the first, the list begins with the smoke, the Dajjal and the Beast. In the second, it begins with the three landslides, and the smoke is number four.\n\nEven one of the signs is different: in the second form, one narrator said that the tenth is Isa عليه السلام coming down, and another said that it is a wind that throws people into the sea.\n\nSo the list tells us what will happen. It does not tell us when.",
        ar: "روى حذيفة بن أسيد هذا الحديث، وذكره صحيح مسلم بصورتين. في الأولى تبدأ القائمة بالدخان والدجّال والدابّة. وفي الثانية تبدأ بالخسوف الثلاثة، والدخان رقم أربعة.\n\nبل اختلفت علامةٌ منها أيضًا: ففي الصورة الثانية قال أحد الرواة إنّ العاشرة نزول عيسى عليه السلام، وقال الآخر إنّها ريحٌ تُلقي الناس في البحر.\n\nفالقائمة تخبرنا بما سيحدث. ولا تخبرنا متى.",
        ref: "Sahih Muslim 2901, both forms", refAr: "صحيح مسلم ٢٩٠١، بالصورتين",
        strength: "hadith"
      },
      {
        h: "Then why do the cards here have numbers from 1 to 8?",
        hAr: "فلماذا تحمل البطاقات هنا أرقامًا من ١ إلى ٨؟",
        en: "The numbers only help you to find a card. They are not the order in which things happen. And there are eight cards for ten signs, because the three landslides share one card.\n\nThe Trumpet has no card here, because it is not one of the ten. The signs come before the Hour, and the Trumpet is the Hour itself. You will find it in part 3 of this page.",
        ar: "الأرقام تساعدك فقط على أن تجد البطاقة. وليست هي الترتيب الذي تحدث به الأشياء. وهي ثماني بطاقاتٍ لعشر علامات، لأنّ الخسوف الثلاثة في بطاقةٍ واحدة.\n\nوليس للنفخ في الصور بطاقةٌ هنا، لأنّه ليس من العشر. فالعلامات قبل الساعة، والصور هو الساعة نفسها. وستجده في القسم الثالث من هذه الصفحة.",
        ref: "Sahih Muslim 2901 — Hudhayfah ibn Usayd",
        refAr: "صحيح مسلم ٢٩٠١ — عن حذيفة بن أسيد",
        strength: "hadith"
      },
      {
        h: "Why does the order matter at all? Because a door closes",
        hAr: "ولماذا يهمّنا الترتيب أصلًا؟ لأنّ بابًا سيُغلق",
        en: "The Prophet ﷺ named three things. When they have come out, faith will not help a soul that did not believe before: the sun rising from the west, the Dajjal, and the Beast of the earth.\n\nSo the signs are not a guessing game. They show us where the door closes. What you do before that is the part that is still in your hands.",
        ar: "ذكر النبيّ ﷺ ثلاثة أشياء، إذا خرجت لم ينفع الإيمان من لم يؤمن قبل ذلك: طلوع الشمس من مغربها، والدجّال، ودابّة الأرض.\n\nفالعلامات ليست لعبة تخمين. إنّها ترينا أين يُغلق الباب. وما تفعله قبل ذلك هو الجزء الذي ما زال في يدك.",
        quote: "ثَلَاثٌ إِذَا خَرَجْنَ ﴿لَا يَنفَعُ نَفۡسًا إِيمَٰنُهَا لَمۡ تَكُنۡ ءَامَنَتۡ مِن قَبۡلُ﴾: طُلُوعُ الشَّمْسِ مِنْ مَغْرِبِهَا، وَالدَّجَّالُ، وَدَابَّةُ الْأَرْضِ",
        ref: "Sahih Muslim 158 — Abu Hurairah", refAr: "صحيح مسلم ١٥٨ — عن أبي هريرة",
        strength: "hadith"
      }
    ],
    notEstablished: "A full list of the ten signs, numbered from the first to the last. And whoever looks at the news and tells you: “Now we are at this sign.” No text gives us that.",
    notEstablishedAr: "قائمةٌ كاملةٌ للعلامات العشر، مرقّمةٌ من الأولى إلى الأخيرة. ومن ينظر إلى الأخبار ويقول لك: «نحن الآن عند هذه العلامة». ليس عندنا نصٌّ يعطينا ذلك.",
    plain: "What do we know?\n\n1. The Dajjal comes out.\n\n2. Isa عليه السلام comes down and kills him.\n\n3. Gog and Magog come out while Isa is still here, and Allah ends them.\n\n4. After that, as scholars understood it, the sun rises from the west and the Beast comes out, close to each other.\n\n5. The fire from Yemen is the last of the ten.\n\nWhat do we not know? Where the smoke and the three landslides fit between these.\n\n**What it means for you:** do not count signs. When the sun rises from the west, it is too late for the one who did not believe. Today it is not too late.",
    plainAr: "ماذا نعرف؟\n\n١. يخرج الدجّال.\n\n٢. ينزل عيسى عليه السلام فيقتله.\n\n٣. يخرج يأجوج ومأجوج وعيسى ما زال في الأرض، فيُنهيهم الله.\n\n٤. بعد ذلك، كما فهم العلماء، تطلع الشمس من مغربها وتخرج الدابّة، قريبتين بعضهما من بعض.\n\n٥. نار اليمن آخر العشر.\n\nوماذا لا نعرف؟ أين يأتي الدخان والخسوف الثلاثة بين هذه.\n\n**ماذا يعني هذا لك؟** لا تشغل نفسك بعدّ العلامات. فحين تطلع الشمس من مغربها يفوت الوقت على من لم يؤمن. واليوم لم يفت الوقت."
  },

  notice: "Everything here comes from the Quran and the hadith, and the source is written under each part. Where something famous is not proven, we say so. We do not guess the future, and we give no date, because none was given to us.",
  noticeAr: "كلّ ما هنا من القرآن والحديث، والمصدر مكتوبٌ تحت كلّ جزء. وإذا كان الشيء مشهورًا وهو غير ثابتٍ قلنا ذلك. ونحن لا نخمّن المستقبل، ولا نعطي تاريخًا، لأنّنا لم نُعطَ تاريخًا."
};

const MAJOR_SIGNS = [
  {
    id: "sg-dajjal",
    order: 1,
    name: "The Dajjal",
    nameAr: "الدجّال",
    plain: "A man will come and say that he is God. He will do things that look impossible: he tells the sky to rain, and it rains. He is the biggest trial that people will see until the Hour.\n\nOne thing will always show you that he lies: he is blind in one eye, and your Lord is not. Whatever he shows you, remember this.",
    plainAr: "سيأتي رجلٌ يقول إنّه الربّ. وسيفعل أشياء تبدو مستحيلة: يأمر السماء أن تمطر فتمطر. وهو أكبر فتنةٍ يراها الناس إلى يوم القيامة.\n\nوشيءٌ واحدٌ سيكشف لك كذبه دائمًا: إنّه أعور، لا يرى بإحدى عينيه، وربّك ليس بأعور. فمهما أراك، تذكّر هذا.",
    lead: "The word “dajjal” means a great liar. Every prophet warned his people about him.",
    leadAr: "كلمة «دجّال» معناها الكذّاب الكبير. وكلّ نبيٍّ حذّر قومه منه.",
    points: [
      { en: "**How do you know him?** He is blind in one eye, and it looks like a grape that stands out. Between his eyes is written “kafir”, which means “disbeliever”. Every believer can read it, even one who cannot read or write.",
        ar: "**كيف تعرفه؟** هو أعور، وعينه كحبّة عنبٍ بارزة. ومكتوبٌ بين عينيه: «كافر». يقرؤها كلّ مؤمن، حتّى الذي لا يعرف القراءة والكتابة.",
        ref: "Sahih al-Bukhari 3439 and 7131; Sahih Muslim 2934", refAr: "صحيح البخاري ٣٤٣٩ و٧١٣١؛ وصحيح مسلم ٢٩٣٤" },
      { en: "**How long does he stay?** Forty days. One day is as long as a year, one as long as a month, one as long as a week, and the other days are like ours. The Companions asked: “On the day that is like a year, is the prayer of one day enough for us?” The Prophet ﷺ said: “No. Work out the times.” So even on that day, the prayer does not stop.",
        ar: "**كم يبقى؟** أربعين يومًا. يومٌ طوله سنة، ويومٌ طوله شهر، ويومٌ طوله أسبوع، وباقي الأيّام مثل أيّامنا. فسأل الصحابة: «في اليوم الذي كسنة، هل تكفينا صلاة يومٍ واحد؟». فقال النبيّ ﷺ: «لَا، اقْدُرُوا لَهُ قَدْرَهُ»، أي احسبوا أوقات الصلاة. فحتّى في ذلك اليوم لا تتوقّف الصلاة.",
        ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an", refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان" },
      { en: "**What protects you?** Learn the first ten verses of Surah Al-Kahf by heart. And at the end of every prayer, before the salam, ask Allah to protect you from the trial of the Dajjal. The Prophet ﷺ told us to do both.",
        ar: "**ما الذي يحميك منه؟** احفظ أوّل عشر آياتٍ من سورة الكهف. وفي آخر كلّ صلاة، قبل السلام، اطلب من الله أن يحميك من فتنة الدجّال: «وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ». والأمران علّمنا إيّاهما النبيّ ﷺ.",
        ref: "Sahih Muslim 809 and 588", refAr: "صحيح مسلم ٨٠٩ و٥٨٨" },
      { en: "**Where can he not go?** He will walk over every land except Makkah and Madinah. Angels stand on every road to them.",
        ar: "**أين لا يستطيع أن يدخل؟** سيمشي في كلّ بلد، إلّا مكّة والمدينة. فعلى كلّ طريقٍ إليهما ملائكةٌ تحرسه.",
        ref: "Sahih al-Bukhari 1881; Sahih Muslim 2943", refAr: "صحيح البخاري ١٨٨١؛ وصحيح مسلم ٢٩٤٣" },
      { en: "**How does it end?** Isa عليه السلام comes down and kills him. So we know the end of this story before it begins.",
        ar: "**كيف ينتهي أمره؟** ينزل عيسى عليه السلام فيقتله. فنحن نعرف نهاية هذه القصّة قبل أن تبدأ.",
        ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an", refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان" }
    ],
    notEstablished: "The year in which he comes, and which living man, company or country he is. People made such guesses in every century, and every time they were wrong.",
    notEstablishedAr: "السنة التي يخرج فيها، وأنّه فلانٌ الحيّ أو شركةٌ أو دولةٌ بعينها. خمّن الناس مثل هذا في كلّ قرن، وأخطؤوا في كلّ مرّة.",
    strength: "hadith"
  },
  {
    id: "sg-isa",
    order: 2,
    name: "Isa, son of Maryam, comes down",
    nameAr: "نزول عيسى ابن مريم",
    plain: "Isa عليه السلام was not killed and did not die on a cross. Allah raised him up to Himself. Near the end he comes back to the earth, as a just ruler. He does not bring a new religion. He follows this one.\n\nHe is the one who kills the Dajjal.",
    plainAr: "عيسى عليه السلام لم يُقتل ولم يمت على صليب. رفعه الله إليه. وقرب النهاية ينزل إلى الأرض حاكمًا عادلًا. ولا يأتي بدينٍ جديد، بل يتبع هذا الدين.\n\nوهو الذي يقتل الدجّال.",
    lead: "He is a great prophet, and he will live again among people as a follower of Islam.",
    leadAr: "هو نبيٌّ عظيم، وسيعيش بين الناس مرّةً أخرى متّبعًا للإسلام.",
    points: [
      { en: "“By the One in whose hand is my soul, the son of Maryam will soon come down among you as a just judge.” He breaks the cross: he shows people that he is a servant of Allah and not a god. He ends the jizyah, the tax that non-Muslims paid. And there is so much money that nobody takes it.",
        ar: "«وَالَّذِي نَفْسِي بِيَدِهِ لَيُوشِكَنَّ أَنْ يَنْزِلَ فِيكُمُ ابْنُ مَرْيَمَ حَكَمًا مُقْسِطًا». ويكسر الصليب: أي يُبيّن للناس أنّه عبدٌ لله وليس إلهًا. ويُنهي الجزية، وهي المال الذي كان يدفعه غير المسلمين. ويكثر المال حتّى لا يأخذه أحد.",
        ref: "Sahih al-Bukhari 2222 — Abu Hurairah", refAr: "صحيح البخاري ٢٢٢٢ — عن أبي هريرة" },
      { en: "**Where does he come down?** At the white minaret in the east of Damascus, with his hands on the wings of two angels.",
        ar: "**أين ينزل؟** عند المنارة البيضاء في شرق دمشق، ويداه على أجنحة ملكين.",
        ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an", refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان" },
      { en: "**He prays behind a Muslim.** The leader of the Muslims says to him: “Come and lead us in prayer.” He says: “No. You are leaders of one another. This is an honour from Allah to this nation.” So he does not come to replace this religion. He lives by it.",
        ar: "**يصلّي خلف رجلٍ من المسلمين.** يقول له أمير المسلمين: «تعال صلِّ لنا». فيقول: «لا، إنّ بعضكم على بعضٍ أمراء، تكرمةَ الله هذه الأمّة». فهو لا يأتي ليغيّر هذا الدين، بل ليعيش به.",
        ref: "Sahih Muslim 156 — Jabir ibn Abdullah", refAr: "صحيح مسلم ١٥٦ — عن جابر بن عبد الله" },
      { en: "**He dies like every human being.** He stays on the earth for forty years, then he dies, and the Muslims pray over him.",
        ar: "**يموت كما يموت كلّ إنسان.** يبقى في الأرض أربعين سنة، ثمّ يموت، ويصلّي عليه المسلمون.",
        ref: "Sunan Abu Dawud 4324 — outside the two Sahihs, graded Sahih by al-Albani", refAr: "سنن أبي داود ٤٣٢٤ — خارج الصحيحين، وصحّحه الألباني" }
    ],
    notEstablished: "The year in which he comes, what he does year by year, and that he will be buried beside the Prophet ﷺ. The reports about his grave are weak.",
    notEstablishedAr: "السنة التي ينزل فيها، وما يفعله سنةً بسنة، وأنّه سيُدفن بجانب النبيّ ﷺ. فالأخبار عن قبره ضعيفة.",
    strength: "hadith"
  },
  {
    id: "sg-yajuj",
    order: 3,
    name: "Gog and Magog — Ya'juj and Ma'juj",
    nameAr: "يأجوج ومأجوج",
    plain: "They are a very large number of people, and today a barrier holds them back. When it is opened, they spread over the earth, and nobody can fight them.\n\nThey do not lose a battle. Isa عليه السلام and the believers pray to Allah, and Allah ends them with something very small.",
    plainAr: "هم عددٌ كبيرٌ جدًّا من الناس، ويحبسهم اليوم سدّ. فإذا فُتح انتشروا في الأرض، ولا يقدر أحدٌ على قتالهم.\n\nوهم لا يُهزمون في معركة. بل يدعو عيسى عليه السلام والمؤمنون الله، فيُنهيهم الله بشيءٍ صغيرٍ جدًّا.",
    lead: "The Quran speaks about them twice: in Surah Al-Kahf and in Surah Al-Anbiya.",
    leadAr: "تكلّم القرآن عنهم مرّتين: في سورة الكهف، وفي سورة الأنبياء.",
    points: [
      { en: "“Until, when Gog and Magog are let out, and they come down fast from every high place.”",
        ar: "﴿حَتَّىٰٓ إِذَا فُتِحَتۡ يَأۡجُوجُ وَمَأۡجُوجُ وَهُم مِّن كُلِّ حَدَبٖ يَنسِلُونَ﴾",
        ref: "Surah Al-Anbiya (21:96)", refAr: "سورة الأنبياء (٢١:٩٦)" },
      { en: "**The barrier.** Dhul-Qarnayn built it from iron and melted copper. Then he said: “This is a mercy from my Lord. And when the promise of my Lord comes, He will make it flat.” So the barrier was never built to last for ever.",
        ar: "**السدّ.** بناه ذو القرنين من الحديد والنحاس المذاب. ثمّ قال: ﴿هَٰذَا رَحۡمَةٞ مِّن رَّبِّيۖ فَإِذَا جَآءَ وَعۡدُ رَبِّي جَعَلَهُۥ دَكَّآءَۖ﴾. فهذا السدّ لم يُبنَ ليبقى إلى الأبد.",
        ref: "Surah Al-Kahf (18:94-98)", refAr: "سورة الكهف (١٨:٩٤-٩٨)" },
      { en: "**How many are they?** The first of them pass by Lake Tiberias and drink what is in it. The last of them pass by and say: “There was water here once.”",
        ar: "**كم عددهم؟** يمرّ أوّلهم ببحيرة طبريّة فيشربون ما فيها. ويمرّ آخرهم فيقولون: «لقد كان هنا ماءٌ يومًا ما».",
        ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an", refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان" },
      { en: "**How do they end?** Isa عليه السلام and the believers are held on the mountain, and they have almost no food. They pray to Allah. He sends worms into the necks of Gog and Magog, and in the morning they are all dead. What no army could stop, a du'a ended.",
        ar: "**كيف ينتهون؟** يُحاصَر عيسى عليه السلام والمؤمنون في الجبل، ولا يكاد يبقى عندهم طعام. فيدعون الله. فيُرسل الله دودًا في رقاب يأجوج ومأجوج، فيُصبحون موتى كلّهم. فالذي لم يوقفه جيش، أنهاه دعاء.",
        ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an", refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان" }
    ],
    notEstablished: "Where the barrier is today, and which people of our time they are. The Quran and the sound hadith do not say it.",
    notEstablishedAr: "مكان السدّ اليوم، وأيّ شعبٍ من شعوب زماننا هم. فالقرآن والأحاديث الصحيحة لم تذكر ذلك.",
    strength: "quran"
  },
  {
    id: "sg-sun",
    order: 4,
    name: "The sun rises from the west",
    nameAr: "طلوع الشمس من مغربها",
    plain: "One morning the sun comes up from the wrong side. Everybody sees it, and everybody believes. But for the one who did not believe before, it is too late.\n\nWhy does this matter to you today? Because until that morning the door is open, day and night.",
    plainAr: "في صباحٍ من الأيّام تطلع الشمس من الجهة الأخرى. يراها الناس كلّهم، فيؤمنون كلّهم. لكنّ الوقت فات على من لم يؤمن قبل ذلك.\n\nفلماذا يهمّك هذا اليوم؟ لأنّ الباب مفتوحٌ حتّى ذلك الصباح، في الليل والنهار.",
    lead: "After this sign, the door of repentance closes.",
    leadAr: "بعد هذه العلامة يُغلق باب التوبة.",
    points: [
      { en: "“The Hour will not come until the sun rises from the west. When people see it, everyone on the earth will believe. That is the time when faith will not help a soul that did not believe before.”",
        ar: "«لَا تَقُومُ السَّاعَةُ حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا، فَإِذَا رَآهَا النَّاسُ آمَنَ مَنْ عَلَيْهَا، فَذَاكَ حِينَ لَا يَنْفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِنْ قَبْلُ»",
        ref: "Sahih al-Bukhari 4635 — Abu Hurairah", refAr: "صحيح البخاري ٤٦٣٥ — عن أبي هريرة" },
      { en: "The Quran says the same: on the Day when some of the signs of your Lord come, faith will not help a soul that did not believe before.",
        ar: "والقرآن يقول الشيء نفسه: ﴿يَوۡمَ يَأۡتِي بَعۡضُ ءَايَٰتِ رَبِّكَ لَا يَنفَعُ نَفۡسًا إِيمَٰنُهَا لَمۡ تَكُنۡ ءَامَنَتۡ مِن قَبۡلُ﴾.",
        ref: "Surah Al-An'am (6:158)", refAr: "سورة الأنعام (٦:١٥٨)" },
      { en: "**Until then the door is open.** Allah stretches out His hand at night, so that the one who sinned by day can come back. And He stretches it out by day, so that the one who sinned at night can come back. This goes on until the sun rises from the west.",
        ar: "**والباب مفتوحٌ حتّى ذلك الوقت.** يبسط الله يده في الليل ليتوب من أخطأ في النهار. ويبسط يده في النهار ليتوب من أخطأ في الليل. ويستمرّ هذا حتّى تطلع الشمس من مغربها.",
        ref: "Sahih Muslim 2759 — Abu Musa", refAr: "صحيح مسلم ٢٧٥٩ — عن أبي موسى" }
    ],
    strength: "hadith"
  },
  {
    id: "sg-dabbah",
    order: 5,
    name: "The Beast of the earth",
    nameAr: "دابّة الأرض",
    plain: "Allah will bring a creature out of the earth, and it will speak to people. The Quran says so.\n\nWhat does it look like, and where does it come out? The Quran does not say, and no sahih hadith tells us. So we stop there too.",
    plainAr: "سيُخرج الله مخلوقًا من الأرض يكلّم الناس. هكذا قال القرآن.\n\nفما شكله؟ ومن أين يخرج؟ لم يقل القرآن ذلك، ولم يخبرنا به حديثٌ صحيح. فنقف نحن أيضًا عند هذا.",
    lead: "In the Quran it is called “dabbah”, which means a creature that moves on the earth.",
    leadAr: "سمّاها القرآن «دابّة»، والدابّة كلّ مخلوقٍ يتحرّك على الأرض.",
    points: [
      { en: "“And when the word comes true against them, We will bring out for them a creature from the earth that speaks to them, because the people were not sure of Our signs.” The verse also tells us why it comes: people had lost their certainty.",
        ar: "﴿وَإِذَا وَقَعَ ٱلۡقَوۡلُ عَلَيۡهِمۡ أَخۡرَجۡنَا لَهُمۡ دَآبَّةٗ مِّنَ ٱلۡأَرۡضِ تُكَلِّمُهُمۡ أَنَّ ٱلنَّاسَ كَانُواْ بِـَٔايَٰتِنَا لَا يُوقِنُونَ﴾. والآية تخبرنا أيضًا لماذا تخرج: لأنّ الناس فقدوا يقينهم.",
        ref: "Surah An-Naml (27:82)", refAr: "سورة النمل (٢٧:٨٢)" },
      { en: "**When does it come?** Close to the sun rising from the west. Whichever of the two comes first, the other follows soon after it.",
        ar: "**متى تخرج؟** قريبًا من طلوع الشمس من مغربها. فأيّهما جاءت أوّلًا، جاءت الأخرى بعدها بقليل.",
        ref: "Sahih Muslim 2941 — Abdullah ibn Amr", refAr: "صحيح مسلم ٢٩٤١ — عن عبد الله بن عمرو" },
      { en: "**It does not come to convince people.** The Prophet ﷺ counted three things, and when they have come out, new faith does not help: the sun rising from the west, the Dajjal, and the Beast of the earth.",
        ar: "**وهي لا تأتي لتُقنع الناس.** فقد عدّ النبيّ ﷺ ثلاثة أشياء، إذا خرجت لم ينفع الإيمان الجديد: طلوع الشمس من مغربها، والدجّال، ودابّة الأرض.",
        ref: "Sahih Muslim 158 — Abu Hurairah", refAr: "صحيح مسلم ١٥٨ — عن أبي هريرة" }
    ],
    notEstablished: "Its shape, its size, and the place it comes from. The report that it carries the ring of Sulayman and the staff of Musa is weak (Jami at-Tirmidhi 3187).",
    notEstablishedAr: "شكلها، وحجمها، والمكان الذي تخرج منه. والخبر الذي يقول إنّ معها خاتم سليمان وعصا موسى ضعيف (جامع الترمذي ٣١٨٧).",
    strength: "quran"
  },
  {
    id: "sg-dukhan",
    order: 6,
    name: "The Smoke",
    nameAr: "الدخان",
    plain: "A smoke covers the people, and it hurts them. The Quran calls it a painful punishment.\n\nDid it happen already? Even the Companions differed about it. So we give you both answers.",
    plainAr: "دخانٌ يغطّي الناس ويؤلمهم. وسمّاه القرآن عذابًا أليمًا.\n\nفهل حدث بالفعل؟ اختلف فيه الصحابة أنفسهم. فنعطيك الجوابين معًا.",
    lead: "A whole surah has this name: Surah Ad-Dukhan, the Smoke. It is also one of the ten signs.",
    leadAr: "وفي القرآن سورةٌ بهذا الاسم: سورة الدخان. وهو أيضًا من العلامات العشر.",
    points: [
      { en: "“So wait for the Day when the sky brings a clear smoke that covers the people. This is a painful punishment.” Then the people say: “Our Lord, take the punishment away from us. We believe.”",
        ar: "﴿فَٱرۡتَقِبۡ يَوۡمَ تَأۡتِي ٱلسَّمَآءُ بِدُخَانٖ مُّبِينٖ • يَغۡشَى ٱلنَّاسَۖ هَٰذَا عَذَابٌ أَلِيمٞ﴾. ثمّ يقول الناس: ﴿رَّبَّنَا ٱكۡشِفۡ عَنَّا ٱلۡعَذَابَ إِنَّا مُؤۡمِنُونَ﴾.",
        ref: "Surah Ad-Dukhan (44:10-12)", refAr: "سورة الدخان (٤٤:١٠-١٢)" },
      { en: "**First answer: it has already happened.** Ibn Mas'ud said: Quraysh fought the truth, and then a hard hunger hit them. A man looked at the sky and saw something like smoke, because he was so hungry.",
        ar: "**الجواب الأوّل: لقد حدث.** قال ابن مسعود: لمّا حاربت قريشٌ الحقّ أصابها جوعٌ شديد. فكان الرجل ينظر إلى السماء فيرى شيئًا كالدخان من شدّة الجوع.",
        ref: "Sahih al-Bukhari 4774 and 4821 — Ibn Mas'ud", refAr: "صحيح البخاري ٤٧٧٤ و٤٨٢١ — عن ابن مسعود" },
      { en: "**Second answer: it is still to come.** The Prophet ﷺ counted the smoke among the ten signs before the Hour. So many scholars said that it has not come yet. Ibn Kathir chose this answer.",
        ar: "**الجواب الثاني: لم يأتِ بعد.** عدّ النبيّ ﷺ الدخان من العلامات العشر التي قبل الساعة. فقال كثيرٌ من العلماء إنّه لم يأتِ بعد. واختار ابن كثير هذا الجواب.",
        ref: "Sahih Muslim 2901; Tafsir Ibn Kathir on 44:10", refAr: "صحيح مسلم ٢٩٠١؛ وتفسير ابن كثير للآية ٤٤:١٠" }
    ],
    notEstablished: "That the smoke of a war, a fire or a volcano in our time is this smoke. No verse and no hadith says so.",
    notEstablishedAr: "أنّ دخان حربٍ أو حريقٍ أو بركانٍ في زماننا هو هذا الدخان. لم تقل ذلك آيةٌ ولا حديث.",
    strength: "quran"
  },
  {
    id: "sg-khusuf",
    order: 7,
    name: "The three landslides",
    nameAr: "الخسوف الثلاثة",
    plain: "The ground sinks and swallows what is on it. This happens in three places: one in the east, one in the west and one in the Arabian Peninsula.\n\nThis is all that the hadith says about them.",
    plainAr: "تهبط الأرض وتبتلع ما عليها. ويحدث هذا في ثلاثة أماكن: في المشرق، وفي المغرب، وفي جزيرة العرب.\n\nوهذا كلّ ما قاله الحديث عنها.",
    lead: "They are three different events, so they count as three of the ten signs.",
    leadAr: "هي ثلاثة أحداثٍ مختلفة، ولذلك تُحسب ثلاث علاماتٍ من العشر.",
    points: [
      { en: "The hadith gives three directions. It does not say how big they are, what causes them, or when they come.",
        ar: "ذكر الحديث ثلاث جهات. ولم يقل كم حجمها، ولا ما سببها، ولا متى تأتي.",
        ref: "Sahih Muslim 2901 — Hudhayfah ibn Usayd", refAr: "صحيح مسلم ٢٩٠١ — عن حذيفة بن أسيد" }
    ],
    notEstablished: "That an earthquake or a landslide of our time is one of the three, or that a certain city will be hit. This is only a guess.",
    notEstablishedAr: "أنّ زلزالًا أو انهيارًا أرضيًّا في زماننا واحدٌ من الثلاثة، أو أنّ مدينةً بعينها ستُصاب. هذا تخمينٌ فقط.",
    strength: "hadith"
  },
  {
    id: "sg-nar",
    order: 8,
    name: "The fire from Yemen, the last sign",
    nameAr: "نار اليمن، آخر العلامات",
    plain: "This is the last of the ten signs. A fire comes out of Yemen and drives the people in front of it to the place where they are gathered.\n\nAfter it there is no other sign to wait for.",
    plainAr: "هذه آخر العلامات العشر. نارٌ تخرج من اليمن، وتسوق الناس أمامها إلى المكان الذي يُجمعون فيه.\n\nوليس بعدها علامةٌ أخرى ننتظرها.",
    lead: "The hadith itself says that it is the last one.",
    leadAr: "الحديث نفسه قال إنّها الأخيرة.",
    points: [
      { en: "“And the last of that is a fire that comes out of Yemen and drives the people to the place where they are gathered.”",
        ar: "«وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ الْيَمَنِ تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ»",
        ref: "Sahih Muslim 2901 — Hudhayfah ibn Usayd", refAr: "صحيح مسلم ٢٩٠١ — عن حذيفة بن أسيد" },
      { en: "**It drives the people and stays with them.** Where they rest at noon, it rests with them. Where they sleep at night, it stays with them. In the morning and in the evening it is with them.",
        ar: "**تسوق الناس وتبقى معهم.** إذا استراحوا وقت الظهر استراحت معهم، وإذا باتوا في مكانٍ باتت معهم. وهي معهم في الصباح والمساء.",
        ref: "Sahih al-Bukhari 6522; Sahih Muslim 2861 — Abu Hurairah", refAr: "صحيح البخاري ٦٥٢٢؛ وصحيح مسلم ٢٨٦١ — عن أبي هريرة" },
      { en: "**Did he tell people what to do?** Yes. The Companions asked: “What do you tell us to do then?” He ﷺ said: “Go to ash-Sham.” Ash-Sham is the land of Syria, Palestine, Jordan and Lebanon.",
        ar: "**هل أخبر الناس ماذا يفعلون؟** نعم. سأله الصحابة: «فماذا تأمرنا؟». فقال ﷺ: «عَلَيْكُمْ بِالشَّامِ». والشام هي أرض سوريا وفلسطين والأردنّ ولبنان.",
        ref: "Jami at-Tirmidhi 2217 — outside the two Sahihs, graded Sahih by al-Albani", refAr: "جامع الترمذي ٢٢١٧ — خارج الصحيحين، وصحّحه الألباني" }
    ],
    strength: "hadith"
  }
];

/* ------------------------------------------------------------
   THE MOMENT OF MEETING ALLAH — لحظة لقاء الله
   Rendered on guidance.html, because it is not information about
   the future so much as a question about this week. The Judgement
   page tells you what happens; this asks what you do now.
   ------------------------------------------------------------ */
const MEETING_ALLAH = {
  title: "The moment of meeting Allah",
  titleAr: "لحظة لقاء الله",
  lead: "Everything about that Day leads to one moment: people meet their Lord. The Quran shows us two groups: faces that look at Him, and people who are kept away from Him.",
  leadAr: "كلّ ما نعرفه عن ذلك اليوم يصل إلى لحظةٍ واحدة: يلقى الناس ربّهم. والقرآن يُرينا فريقين: وجوهًا تنظر إليه، وناسًا يُحجبون عنه.",

  sections: [
    {
      h: "The best gift in Paradise: to see Allah",
      hAr: "أجمل ما في الجنّة: أن ترى الله",
      en: "“Faces, on that Day, will be bright, looking at their Lord.” The Prophet ﷺ said it in clear words too: “You will see your Lord with your own eyes.”\n\nSurah Yunus says that those who did good will have the best reward, “and more”. What is this “more”? The Prophet ﷺ explained it: Allah takes away the veil, and they look at Him. Nothing they were given is dearer to them than this.\n\nSo Paradise is not the last gift. Seeing Him is.",
      ar: "﴿وُجُوهٞ يَوۡمَئِذٖ نَّاضِرَةٌ • إِلَىٰ رَبِّهَا نَاظِرَةٞ﴾. وقالها النبيّ ﷺ بكلماتٍ واضحةٍ أيضًا: «إِنَّكُمْ سَتَرَوْنَ رَبَّكُمْ عِيَانًا».\n\nوفي سورة يونس: ﴿لِّلَّذِينَ أَحۡسَنُواْ ٱلۡحُسۡنَىٰ وَزِيَادَةٞۖ﴾. فما هذه الزيادة؟ شرحها النبيّ ﷺ: يكشف الله الحجاب، فينظرون إليه. ولم يُعطَوا شيئًا أحبّ إليهم من ذلك.\n\nفليست الجنّة هي آخر الهدايا. بل رؤيته هو سبحانه.",
      ref: "Surah Al-Qiyamah (75:22-23); Surah Yunus (10:26); Sahih al-Bukhari 7435; Sahih Muslim 181", refAr: "سورة القيامة (٧٥:٢٢-٢٣)؛ وسورة يونس (١٠:٢٦)؛ وصحيح البخاري ٧٤٣٥؛ وصحيح مسلم ١٨١",
      strength: "quran"
    },
    {
      h: "And those who are kept away from Him",
      hAr: "والذين يُحجبون عنه",
      en: "“No! On that Day they will be kept away from their Lord by a veil.” Here, not seeing Allah is a punishment.\n\nThe scholar ash-Shafi'i noticed something beautiful in it. If not seeing Him is a punishment for some people, then seeing Him is a gift for others. This is how he understood the verse. It is not a verse itself.",
      ar: "﴿كـَلَّآ إِنَّهُمۡ عَن رَّبِّهِمۡ يَوۡمَئِذٖ لَّمَحۡجُوبُونَ﴾. فعدم رؤية الله هنا عقوبة.\n\nولاحظ الإمام الشافعيّ في الآية شيئًا جميلًا. إذا كان الحجاب عنه عقوبةً لقوم، فرؤيته هديّةٌ لقومٍ آخرين. وهذا فهمه للآية، وليس آيةً بذاته.",
      ref: "Surah Al-Mutaffifin (83:15)", refAr: "سورة المطفّفين (٨٣:١٥)",
      strength: "tafsir"
    },
    {
      h: "The request that comes too late",
      hAr: "الطلب الذي يأتي متأخّرًا",
      en: "When death comes to one of them, he says: “My Lord, send me back, so that I can do good in what I left behind.” The answer is one word: no.\n\nLook at what he asks for. He does not ask for money, or for more years to enjoy. He asks for one more chance to do something good.\n\nYou have this chance today. What he calls “what I left behind” is your life now: this evening, your family, your money, your free hour.",
      ar: "﴿حَتَّىٰٓ إِذَا جَآءَ أَحَدَهُمُ ٱلۡمَوۡتُ قَالَ رَبِّ ٱرۡجِعُونِ • لَعَلِّيٓ أَعۡمَلُ صَٰلِحٗا فِيمَا تَرَكۡتُۚ﴾. والجواب كلمةٌ واحدة: ﴿كـَلَّآ﴾.\n\nانظر ماذا يطلب. لا يطلب مالًا، ولا سنواتٍ أخرى ليستمتع بها. يطلب فرصةً واحدةً أخرى ليعمل شيئًا صالحًا.\n\nوهذه الفرصة عندك اليوم. فالذي سمّاه ﴿فِيمَا تَرَكۡتُۚ﴾ هو حياتك الآن: هذا المساء، وعائلتك، ومالك، وساعتك الفارغة.",
      ref: "Surah Al-Mu'minun (23:99-100)", refAr: "سورة المؤمنون (٢٣:٩٩-١٠٠)",
      strength: "quran"
    },
    {
      h: "What should you do this week?",
      hAr: "ماذا تفعل هذا الأسبوع؟",
      en: "A man asked the Prophet ﷺ: “When is the Hour?” He did not give him a date. He asked him: “What have you prepared for it?” The man said: “Nothing, except that I love Allah and His Messenger.” He ﷺ said: “You will be with those you love.”\n\nSo do not ask “when?”. Ask “what have I prepared?”. Choose one thing that you would love to have with you on that Day, and do it tonight: two rak'ahs, a debt that you pay, a person that you forgive.",
      ar: "سأل رجلٌ النبيّ ﷺ: «متى الساعة؟». فلم يعطه تاريخًا، بل سأله: «وَمَاذَا أَعْدَدْتَ لَهَا؟». فقال الرجل: «لا شيء، إلّا أنّي أحبّ الله ورسوله». فقال ﷺ: «أَنْتَ مَعَ مَنْ أَحْبَبْتَ».\n\nفلا تسأل: «متى؟». اسأل: «ماذا أعددتُ؟». واختر شيئًا واحدًا تحبّ أن يكون معك في ذلك اليوم، وافعله الليلة: ركعتين، أو دَينًا تردّه، أو شخصًا تسامحه.",
      ref: "Sahih al-Bukhari 3688 — Anas ibn Malik", refAr: "صحيح البخاري ٣٦٨٨ — عن أنس بن مالك",
      strength: "hadith"
    }
  ],

  notice: "This part explains what the Quran and the sahih hadith say. It is not a fatwa, and it does not guess the future.",
  noticeAr: "هذا القسم يشرح ما قاله القرآن والأحاديث الصحيحة. وليس فتوى، ولا يخمّن المستقبل."
};


/* ------------------------------------------------------------
   THE END ITSELF — the blasts, the collapse, and the re-creation
   ------------------------------------------------------------
   The Judgement page had the Trumpet as a single stage. This is
   what the Quran describes happening between the last sign and
   the standing: the blast, the sky and seas and mountains coming
   apart, everything dying, the earth left flat and empty, and
   then the raising.

   A WARNING THAT BELONGS ON THIS SECTION SPECIFICALLY.
   This is where scientific-sounding explanation gets attached to
   verses — the seas burning explained by splitting water into
   hydrogen and oxygen, time contracting explained by relativity.
   None of that is tafsir, and no early scholar read them so. It
   is also a bad trade: a verse tied to a scientific claim rises
   and falls with that claim, and the Quran is not in need of the
   support. The verses are given here as they are, and
   `notEstablished` says where the popular version runs past the
   text.
   ------------------------------------------------------------ */

const THE_END = {
  title: "From the last sign until people rise again",
  titleAr: "من آخر علامةٍ إلى أن يقوم الناس",
  lead: "What does the Quran tell us about the time between the last sign and the moment when everyone stands up again?",
  leadAr: "ماذا يخبرنا القرآن عن الوقت بين آخر علامةٍ واللحظة التي يقوم فيها الجميع؟",

  stages: [
    {
      h: "The first blow: everyone alive dies",
      hAr: "النفخة الأولى: يموت كلّ حيّ",
      plain: "One sound, and this life is over for everyone at the same moment. Nobody finishes what he was doing.\n\n**What it means for you:** do not leave the important things for later: a prayer, a “forgive me”, a debt.",
      plainAr: "صوتٌ واحد، وتنتهي هذه الحياة على الجميع في اللحظة نفسها. ولا يُكمل أحدٌ ما كان يفعله.\n\n**ماذا يعني هذا لك؟** لا تؤجّل الأشياء المهمّة: صلاةً، أو كلمة «سامحني»، أو دَينًا عليك.",
      en: "The end does not come slowly, year after year. It comes with one sound. Everyone in the heavens and on the earth falls dead.\n\nThe verse adds: “except those whom Allah wills”. Some people tried to guess who they are. But the verse does not name them, so we do not guess.",
      ar: "لا تأتي النهاية ببطء، سنةً بعد سنة. إنّها تأتي بصوتٍ واحد. فيموت كلّ من في السماوات والأرض.\n\nوتستثني الآية: ﴿إِلَّا مَن شَآءَ ٱللَّهُۖ﴾. وحاول بعض الناس أن يخمّنوا من هم. لكنّ الآية لم تسمّهم، فلا نخمّن نحن.",
      verse: { ar: "وَنُفِخَ فِي ٱلصُّورِ فَصَعِقَ مَن فِي ٱلسَّمَٰوَٰتِ وَمَن فِي ٱلۡأَرۡضِ إِلَّا مَن شَآءَ ٱللَّهُۖ", en: "“The Trumpet will be blown, and everyone in the heavens and on the earth will fall dead, except those whom Allah wills.”", ref: "Surah Az-Zumar (39:68)", refAr: "سورة الزمر (٣٩:٦٨)" },
      strength: "quran"
    },
    {
      h: "The mountains, the seas and the sky",
      hAr: "الجبال والبحار والسماء",
      plain: "Everything that looks fixed today will move one day. Only what you did for Allah stays.\n\n**What it means for you:** enjoy your house, your car and your job, but do not build your whole heart on them.",
      plainAr: "كلّ ما يبدو ثابتًا اليوم سيتحرّك يومًا ما. ولا يبقى إلّا ما عملتَه لله.\n\n**ماذا يعني هذا لك؟** استمتع ببيتك وسيّارتك وعملك، لكن لا تعلّق قلبك كلّه بها.",
      en: "When we want to say that something never moves, we say: like a mountain. The Quran tells us that exactly these things will go.\n\nThe mountains move and become like soft wool. The seas are set on fire. The sky becomes like melted metal, and then it splits open.\n\nThe Quran shows us the picture. It does not tell us how it happens.",
      ar: "حين نريد أن نقول إنّ شيئًا لا يتحرّك أبدًا نقول: كالجبل. والقرآن يخبرنا أنّ هذه الأشياء بالذات ستزول.\n\nتتحرّك الجبال وتصير كالصوف الناعم. وتشتعل البحار. وتصير السماء كالمعدن المذاب، ثمّ تنشقّ.\n\nالقرآن يُرينا الصورة. ولا يخبرنا كيف يحدث ذلك.",
      verses: [
        { ar: "وَسُيِّرَتِ ٱلۡجِبَالُ فَكَانَتۡ سَرَابًا", en: "“And the mountains will be moved away and become like a mirage.”", ref: "Surah An-Naba (78:20)", refAr: "سورة النبأ (٧٨:٢٠)" },
        { ar: "وَتَكُونُ ٱلۡجِبَالُ كَٱلۡعِهۡنِ ٱلۡمَنفُوشِ", en: "“And the mountains will be like soft wool, pulled apart.”", ref: "Surah Al-Qari'ah (101:5)", refAr: "سورة القارعة (١٠١:٥)" },
        { ar: "وَإِذَا ٱلۡبِحَارُ سُجِّرَتۡ", en: "“And when the seas are set on fire.”", ref: "Surah At-Takwir (81:6)", refAr: "سورة التكوير (٨١:٦)" },
        { ar: "يَوۡمَ تَكُونُ ٱلسَّمَآءُ كَٱلۡمُهۡلِ", en: "“The Day when the sky will be like melted metal.”", ref: "Surah Al-Ma'arij (70:8)", refAr: "سورة المعارج (٧٠:٨)" },
        { ar: "فَإِذَا ٱنشَقَّتِ ٱلسَّمَآءُ فَكَانَتۡ وَرۡدَةٗ كَٱلدِّهَانِ", en: "“And when the sky splits open and becomes red like a rose, like oil.”", ref: "Surah Ar-Rahman (55:37)", refAr: "سورة الرحمن (٥٥:٣٧)" }
      ],
      notEstablished: "Some people today explain these verses with chemistry or physics. They say, for example, that the seas burn because water turns into hydrogen and oxygen. No early scholar said this, and no verse says it. If the theory is wrong one day, people will think that the verse is wrong. So we leave the verses as they are.",
      notEstablishedAr: "بعض الناس اليوم يفسّرون هذه الآيات بالكيمياء أو الفيزياء. فيقولون مثلًا إنّ البحار تشتعل لأنّ الماء يتحوّل إلى هيدروجين وأكسجين. ولم يقل هذا أحدٌ من العلماء الأوائل، ولا قالته آية. وإذا ظهر يومًا أنّ النظريّة خطأ، فسيظنّ الناس أنّ الآية خطأ. فنترك الآيات كما هي.",
      strength: "quran"
    },
    {
      h: "The earth is flat and empty, and Allah asks one question",
      hAr: "الأرض فارغةٌ مستوية، والله يسأل سؤالًا واحدًا",
      plain: "Today many people think that they own something: a house, a company, a country. On that Day nobody owns anything.\n\n**What it means for you:** use what you have while it is still in your hands.",
      plainAr: "اليوم يظنّ كثيرٌ من الناس أنّهم يملكون شيئًا: بيتًا، أو شركة، أو بلدًا. وفي ذلك اليوم لا يملك أحدٌ شيئًا.\n\n**ماذا يعني هذا لك؟** استعمل ما عندك في الخير وهو ما زال في يدك.",
      en: "The earth is stretched out. It throws out what is inside it and becomes empty. There is no mountain, no building, no place to hide.\n\nThen the question comes: “Who does the kingdom belong to today?” And the answer: “To Allah, the One, the All-Powerful.” Some scholars said that this is when nobody is left alive to answer. Others said that it is when all people stand before Him.\n\nAnd a sahih hadith says that Allah will hold the earth and fold up the heavens, and say: “I am the King. Where are the kings of the earth?” (Sahih al-Bukhari 4812)",
      ar: "تُمدّ الأرض، وتُخرج ما في داخلها، وتصير فارغة. فلا جبل، ولا مبنى، ولا مكان يختبئ فيه أحد.\n\nثمّ يأتي السؤال: ﴿لِّمَنِ ٱلۡمُلۡكُ ٱلۡيَوۡمَۖ﴾. والجواب: ﴿لِلَّهِ ٱلۡوَٰحِدِ ٱلۡقَهَّارِ﴾. وقال بعض العلماء إنّ هذا حين لا يبقى أحدٌ حيًّا ليجيب. وقال آخرون إنّه حين يقف الناس كلّهم أمامه.\n\nوفي حديثٍ صحيحٍ أنّ الله يقبض الأرض ويطوي السماوات ثمّ يقول: «أَنَا الْمَلِكُ، أَيْنَ مُلُوكُ الْأَرْضِ؟» (صحيح البخاري ٤٨١٢).",
      verses: [
        { ar: "وَإِذَا ٱلۡأَرۡضُ مُدَّتۡ • وَأَلۡقَتۡ مَا فِيهَا وَتَخَلَّتۡ", en: "“And when the earth is stretched out, and throws out what is in it and becomes empty.”", ref: "Surah Al-Inshiqaq (84:3-4)", refAr: "سورة الانشقاق (٨٤:٣-٤)" },
        { ar: "لِّمَنِ ٱلۡمُلۡكُ ٱلۡيَوۡمَۖ لِلَّهِ ٱلۡوَٰحِدِ ٱلۡقَهَّارِ", en: "“Who does the kingdom belong to today? To Allah, the One, the All-Powerful.”", ref: "Surah Ghafir (40:16)", refAr: "سورة غافر (٤٠:١٦)" }
      ],
      strength: "quran"
    },
    {
      h: "“Forty”, and one small bone that stays",
      hAr: "«أربعون»، وعظمٌ صغيرٌ يبقى",
      plain: "You will come back as yourself, not as a copy of yourself.\n\n**What it means for you:** learn from Abu Hurairah. When someone asks you about the religion and you are not sure, say: “I do not know.”",
      plainAr: "ستعود أنت نفسك، لا نسخةٌ منك.\n\n**ماذا يعني هذا لك؟** تعلّم من أبي هريرة. إذا سألك أحدٌ عن شيءٍ في الدين ولستَ متأكّدًا، فقل: «لا أعلم».",
      en: "Between the first blow and the second there are “forty”. Forty what? People asked Abu Hurairah: “Forty days?” He said: “I will not say.” “Forty months?” “I will not say.” “Forty years?” “I will not say.” He would not say something that he was not sure of.\n\nThe same hadith says that everything in the body decays, except one small bone at the bottom of the back. From it people are put together again.",
      ar: "بين النفخة الأولى والثانية «أربعون». أربعون ماذا؟ سأل الناس أبا هريرة: «أربعون يومًا؟». قال: «أبيتُ»، أي لا أقول. «أربعون شهرًا؟». قال: «أبيتُ». «أربعون سنة؟». قال: «أبيتُ». فلم يقل شيئًا ليس متأكّدًا منه.\n\nوفي الحديث نفسه أنّ كلّ شيءٍ في الجسد يبلى، إلّا عظمًا صغيرًا في أسفل الظهر، اسمه عَجْبُ الذَّنَب. ومنه يُركَّب الناس مرّةً أخرى.",
      verse: { ar: "", en: "“Between the two blows of the Trumpet there are forty.” … “Everything of a person decays except the tailbone. From it the body is put together again.”", ref: "Sahih al-Bukhari 4814 and 4935; Sahih Muslim 2955 — Abu Hurairah", refAr: "صحيح البخاري ٤٨١٤ و٤٩٣٥؛ وصحيح مسلم ٢٩٥٥ — عن أبي هريرة" },
      strength: "hadith"
    },
    {
      h: "People come out of the earth like plants",
      hAr: "يخرج الناس من الأرض كما يخرج النبات",
      plain: "You see this every year: dry, dead ground, then rain, then green plants. The One who does this can bring you back too.",
      plainAr: "أنت ترى هذا كلّ سنة: أرضٌ جافّةٌ ميّتة، ثمّ مطر، ثمّ زرعٌ أخضر. والذي يفعل هذا قادرٌ أن يعيدك أنت أيضًا.",
      en: "Allah sends down water from the sky, and people grow out of the earth the way plants grow after rain (Sahih Muslim 2955).\n\nThen they are gathered on a new ground. It is white with a little red, like a loaf of pure bread. There is no mark on it: no house, no road, nothing that you know.",
      ar: "يُنزل الله ماءً من السماء، فيخرج الناس من الأرض كما ينبت الزرع بعد المطر (صحيح مسلم ٢٩٥٥).\n\nثمّ يُجمعون على أرضٍ جديدة. لونها أبيض فيه حمرةٌ قليلة، كرغيف الخبز النقيّ. وليس عليها علامة: لا بيت، ولا طريق، ولا شيء تعرفه.",
      verse: { ar: "", en: "“People will be gathered on the Day of Resurrection on a white land with a little red in it, like a loaf of pure bread.” The narrator added: there is no mark on it for anyone.", ref: "Sahih al-Bukhari 6521 — Sahl ibn Sa'd", refAr: "صحيح البخاري ٦٥٢١ — عن سهل بن سعد" },
      strength: "hadith"
    }

  ]
};

/* Minor signs. A short, strictly-sourced set — not an attempt at a
   complete list, and it says so. The long popular lists mix authentic
   narrations with weak ones freely, which is what this site does not do. */
const MINOR_SIGNS = {
  title: "The small signs: some have already happened",
  titleAr: "العلامات الصغرى: بعضها قد حدث",
  lead: "Not all of the signs are in the future. Under each one you will read whether it has happened, and how we know.",
  leadAr: "ليست كلّ العلامات في المستقبل. وتحت كلّ علامةٍ ستقرأ هل حدثت أم لا، وكيف عرفنا.",
  items: [
    {
      h: "The Prophet ﷺ himself",
      hAr: "النبيّ ﷺ نفسه",
      en: "The first sign is that he ﷺ was sent to us. He said: “I was sent, and the Hour, like these two.” And he held his pointing finger and his middle finger close together.\n\nWhat does that mean? The two fingers are neighbours, and there is no other finger between them. He is the last prophet. After him we do not wait for another prophet. What comes next is the Hour.",
      ar: "أوّل علامةٍ أنّ الله أرسل إلينا النبيّ ﷺ. قال: «بُعِثْتُ أَنَا وَالسَّاعَةُ كَهَاتَيْنِ»، وضمّ إصبعيه: السبّابة والوسطى.\n\nفما معنى ذلك؟ الإصبعان جارتان، وليس بينهما إصبعٌ أخرى. وهو ﷺ آخر الأنبياء، فلا ننتظر بعده نبيًّا آخر. والذي يأتي بعده هو الساعة.",
      status: "happened",
      when: "Around the year 610 CE, when the Quran began to come down to him. That was about thirteen years before he moved to Madinah.",
      whenAr: "نحو سنة ٦١٠م، حين بدأ القرآن ينزل عليه. وكان ذلك قبل الهجرة إلى المدينة بنحو ثلاث عشرة سنة.",
      ref: "Sahih al-Bukhari 6503 and 6504; Sahih Muslim 2951 — Sahl ibn Sa'd and Anas",
      refAr: "صحيح البخاري ٦٥٠٣ و٦٥٠٤؛ وصحيح مسلم ٢٩٥١ — عن سهل بن سعد وأنس",
      strength: "hadith"
    },
    {
      h: "The moon split in two",
      hAr: "انشقاق القمر",
      en: "The people of Makkah asked the Prophet ﷺ to show them a sign. The moon split into two parts, and he said to them: “Be witnesses.”\n\nSurah Al-Qamar begins with it: “The Hour has come near, and the moon has split.”",
      ar: "طلب أهل مكّة من النبيّ ﷺ أن يُريهم آية. فانشقّ القمر نصفين، وقال لهم: «اشْهَدُوا».\n\nوبهذا تبدأ سورة القمر: ﴿ٱقۡتَرَبَتِ ٱلسَّاعَةُ وَٱنشَقَّ ٱلۡقَمَرُ﴾.",
      status: "happened",
      when: "In Makkah, before the Hijrah. More than one Companion told us about it.\n\nWhich year? The hadith does not say. Some historians said about five years before the Hijrah, but that is only what they thought was likely.",
      whenAr: "في مكّة، قبل الهجرة. وأخبرنا بذلك أكثر من صحابيّ.\n\nفي أيّ سنة؟ لم يذكر الحديث ذلك. وقال بعض المؤرّخين إنّه كان قبل الهجرة بنحو خمس سنوات، لكنّ هذا هو ما رأوه أقرب فقط.",
      ref: "Surah Al-Qamar (54:1); Sahih al-Bukhari 3636 and 3637; Sahih Muslim 2800 and 2802",
      refAr: "سورة القمر (٥٤:١)؛ وصحيح البخاري ٣٦٣٦ و٣٦٣٧؛ وصحيح مسلم ٢٨٠٠ و٢٨٠٢",
      strength: "quran"
    },
    {
      h: "Time passes quickly",
      hAr: "يمرّ الوقت بسرعة",
      en: "The Prophet ﷺ said that near the Hour the times will come close together. Another hadith explains it: a year is like a month, a month is like a week, a week is like a day, a day is like an hour, and an hour is like the time that a small flame burns.",
      ar: "أخبر النبيّ ﷺ أنّ الزمان يتقارب قبل الساعة. وشرح ذلك حديثٌ آخر: تكون السنة كالشهر، والشهر كالأسبوع، والأسبوع كاليوم، واليوم كالساعة، والساعة كوقت احتراق شعلةٍ صغيرة.",
      status: "disputed",
      when: "Nobody can give it a date, because the scholars did not agree on what it means.\n\nSome said: the blessing goes out of time. The day ends, and you have done nothing in it. Others said: far places come near to each other. And later scholars thought of fast travel and of phones.\n\nAll of these are ways to understand it. So we do not choose one of them and say: “This is about our century.”",
      whenAr: "لا يستطيع أحدٌ أن يعطيه تاريخًا، لأنّ العلماء لم يتّفقوا على معناه.\n\nقال بعضهم: تذهب البركة من الوقت. ينتهي اليوم ولم تفعل فيه شيئًا. وقال آخرون: تصير الأماكن البعيدة قريبة. وفكّر علماء متأخّرون في السفر السريع والهواتف.\n\nوكلّ هذه طرقٌ لفهمه. فلا نختار واحدةً منها ونقول: «هذا عن قرننا».",
      ref: "Sahih al-Bukhari 7061; Jami at-Tirmidhi 2332 (outside the two Sahihs, graded Sahih by al-Albani)",
      refAr: "صحيح البخاري ٧٠٦١؛ وجامع الترمذي ٢٣٣٢ (خارج الصحيحين، وصحّحه الألباني)",
      strength: "hadith",
      plain: "**What it means for you:** try it tonight. Put the phone in another room for one hour, and read, pray, or sit with your family. You will see how long an hour really is.",
      plainAr: "**ماذا يعني هذا لك؟** جرّب الليلة. ضع الهاتف في غرفةٍ أخرى ساعةً واحدة، واقرأ، أو صلِّ، أو اجلس مع عائلتك. وسترى كم هي طويلةٌ هذه الساعة."
    },
    {
      h: "The Mahdi: what is sure, and what is not?",
      hAr: "المهديّ: ما الثابت، وما غير الثابت؟",
      en: "Almost every Muslim has heard of the Mahdi. The word means “the one whom Allah guides”. Let us see what the hadith say about him, and how strong each one is.\n\n**What is in al-Bukhari and Muslim?** An army marches to attack the Ka'bah, where a man has gone to be safe. When the army is on an open, empty land, the earth swallows it. That is all. The hadith does not call this man the Mahdi. It does not say how many soldiers there are, or which country they come from.\n\n**Where is he called the Mahdi?** In other books, like the Sunan of Abu Dawud. There we read that he is from the family of the Prophet ﷺ, from the children of Fatimah, that he has the same name as the Prophet ﷺ, and that he fills the earth with justice after it was full of injustice (Abu Dawud 4282 and 4284, both accepted by al-Albani).\n\n**Do all scholars accept these hadith?** Ibn Taymiyyah, Ibn Kathir, as-Suyuti and al-Albani said: there are many of them, and together they are strong. Ibn Khaldun looked at them one by one, and he found most of them weak. These are all real scholars.\n\n**Is he one of the ten big signs?** No. The hadith of the ten does not mention him.\n\n**Is he the only “mahdi”?** No. The Prophet ﷺ told us to hold on to his way, and to the way of the rightly guided caliphs after him. His word for them was “al-mahdiyyin”, the guided ones (Abu Dawud 4607, graded Sahih by al-Albani). So Abu Bakr, Umar, Uthman and Ali were guided too, and people did not sit and wait for them.\n\n**Who are the twelve rulers?** He ﷺ said that there will be twelve rulers, all from Quraysh, his tribe (al-Bukhari 7222, Muslim 1821). Are they the twelve imams of the Shia? No. The hadith speaks about people who rule, and it says “from Quraysh”, which is the whole tribe and not one family. Of those twelve imams, only Ali and his son al-Hasan ever ruled. Then who are the twelve? The scholars gave different answers, and nobody can say it for sure.\n\n**When does he come?** Nobody knows. Some people put four things together: the twelve rulers; the thirty years of the first caliphs (Abu Dawud 4646 and 4647); the caliphate reaching the holy land (2535); and a peace with the Romans before a great battle (4292). From this they said: first the Muslims become strong and united, and he comes at the end of that time, not at its beginning. The hadith themselves are accepted. But this order is an idea of people. No hadith says it.\n\n**One thing is sure in every case.** When Isa عليه السلام comes down, he finds Muslims who pray together, with their imam in front of them (Muslim 156). They are people who live their religion every day. They are not sitting and waiting for someone to save them.",
      ar: "كلّ مسلمٍ تقريبًا سمع بالمهديّ. ومعنى الكلمة: الذي يهديه الله. فلننظر ماذا تقول الأحاديث عنه، وما قوّة كلّ واحدٍ منها.\n\n**ماذا في البخاري ومسلم؟** يسير جيشٌ ليهاجم الكعبة، وقد لجأ إليها رجلٌ يطلب الأمان. فإذا كان الجيش في أرضٍ واسعةٍ خالية ابتلعته الأرض. هذا كلّ شيء. والحديث لا يسمّي هذا الرجل بالمهديّ. ولا يذكر عدد الجنود، ولا البلد الذي جاؤوا منه.\n\n**وأين سُمّي المهديّ؟** في كتبٍ أخرى، مثل سنن أبي داود. وفيها أنّه من عائلة النبيّ ﷺ، من أولاد فاطمة، وأنّ اسمه كاسم النبيّ ﷺ، وأنّه يملأ الأرض عدلًا بعد أن امتلأت ظلمًا (أبو داود ٤٢٨٢ و٤٢٨٤، وقبلهما الألباني).\n\n**هل يقبل كلّ العلماء هذه الأحاديث؟** قال ابن تيمية وابن كثير والسيوطي والألباني: هي كثيرة، وبعضها يقوّي بعضًا. ونظر فيها ابن خلدون واحدًا واحدًا، فوجد أكثرها ضعيفًا. وكلّ هؤلاء علماء حقيقيّون.\n\n**هل هو من العلامات العشر الكبرى؟** لا. حديث العشر لم يذكره.\n\n**هل هو «المهديّ» الوحيد؟** لا. أمرنا النبيّ ﷺ أن نتمسّك بطريقته وبطريقة الخلفاء الراشدين بعده. وسمّاهم «المهديّين»، أي الذين هداهم الله (أبو داود ٤٦٠٧، وصحّحه الألباني). فأبو بكر وعمر وعثمان وعليّ كانوا مهديّين أيضًا، ولم يجلس الناس ينتظرونهم.\n\n**من هم الحكّام الاثنا عشر؟** أخبر ﷺ أنّه سيكون اثنا عشر حاكمًا، كلّهم من قريش، وهي قبيلته (البخاري ٧٢٢٢، ومسلم ١٨٢١). فهل هم الأئمّة الاثنا عشر عند الشيعة؟ لا. فالحديث عن ناسٍ يحكمون، ويقول «من قريش»، وهي القبيلة كلّها لا عائلةٌ واحدة. ولم يحكم من أولئك الأئمّة الاثني عشر إلّا عليٌّ وابنه الحسن. فمن هم الاثنا عشر إذن؟ أعطى العلماء أجوبةً مختلفة، ولا يستطيع أحدٌ أن يجزم.\n\n**متى يأتي؟** لا أحد يعلم. جمع بعض الناس أربعة أشياء معًا: الحكّام الاثني عشر؛ والثلاثين سنةً للخلفاء الأوائل (أبو داود ٤٦٤٦ و٤٦٤٧)؛ ووصول الخلافة إلى الأرض المقدّسة (٢٥٣٥)؛ والصلح مع الروم قبل معركةٍ كبيرة (٤٢٩٢). ثمّ قالوا: يقوى المسلمون ويتّحدون أوّلًا، ويأتي هو في آخر ذلك الزمان لا في أوّله. والأحاديث نفسها مقبولة. لكنّ هذا الترتيب فكرةٌ من الناس، ولم يقله حديث.\n\n**وشيءٌ واحدٌ ثابتٌ في كلّ حال.** حين ينزل عيسى عليه السلام يجد مسلمين يصلّون معًا، وإمامهم أمامهم (مسلم ١٥٦). فهم ناسٌ يعيشون دينهم كلّ يوم. وليسوا جالسين ينتظرون من ينقذهم.",
      quote: "يَعُوذُ عَائِذٌ بِالْبَيْتِ فَيُبْعَثُ إِلَيْهِ بَعْثٌ فَإِذَا كَانُوا بِبَيْدَاءَ مِنَ الْأَرْضِ خُسِفَ بِهِمْ",
      status: "disputed",
      when: "No hadith gives a date, and nobody has one.\n\nSo do not wait for him with your hands folded. Allah will not ask you: “Did the Mahdi come in your time?” He will ask you what you did.\n\nYou can read more on the Guidance page, under **Waiting for the Mahdi**.",
      whenAr: "لم يعطِ أيّ حديثٍ تاريخًا، ولا يعرفه أحد.\n\nفلا تنتظره وأنت جالسٌ بلا عمل. لن يسألك الله: «هل جاء المهديّ في زمانك؟». بل سيسألك ماذا عملت.\n\nوتستطيع أن تقرأ أكثر في صفحة التوجيه، تحت عنوان **انتظار المهديّ**.",
      ref: "The army: Sahih Muslim 2882–2884, Sahih al-Bukhari 2118 · The Mahdi: Sunan Abu Dawud 4282 and 4284 · The guided caliphs: Abu Dawud 4607 · The twelve: Sahih al-Bukhari 7222, Sahih Muslim 1821 · The idea about the order: Abu Dawud 4646, 4647, 2535 and 4292 · Isa and the imam: Sahih Muslim 156 · Ibn Khaldun, al-Muqaddimah",
      refAr: "الجيش: صحيح مسلم ٢٨٨٢–٢٨٨٤، وصحيح البخاري ٢١١٨ · المهديّ: سنن أبي داود ٤٢٨٢ و٤٢٨٤ · الخلفاء المهديّون: أبو داود ٤٦٠٧ · الاثنا عشر: صحيح البخاري ٧٢٢٢، وصحيح مسلم ١٨٢١ · فكرة الترتيب: أبو داود ٤٦٤٦ و٤٦٤٧ و٢٥٣٥ و٤٢٩٢ · عيسى والإمام: صحيح مسلم ١٥٦ · ابن خلدون، «المقدّمة»",
      strength: "hadith",
      notEstablished: "• **How many soldiers are in that army.** “Forty thousand” and other numbers are not in the hadith.\n\n• **Which country they come from.** The hadith names no country. When people name one today, innocent people can get hurt.\n\n• **A year, or “our generation”.** In every century some people were sure that it was their time. All of them were wrong.\n\n• **A man who is alive now.** Many men said “I am the Mahdi”, or others said it about them. In 1979 armed men took over the Sacred Mosque in Makkah because of such a claim, and hundreds of people died.\n\n• **That we can stop working because he will come.** No hadith says this.\n\n• **That he is the last caliph.** No hadith says this either.",
      notEstablishedAr: "• **عدد الجنود في ذلك الجيش.** «أربعون ألفًا» وغيرها من الأرقام ليست في الحديث.\n\n• **البلد الذي جاؤوا منه.** لم يذكر الحديث أيّ بلد. وحين يسمّي الناس اليوم بلدًا قد يتأذّى أبرياء.\n\n• **سنةٌ معيّنة، أو «جيلنا نحن».** في كلّ قرنٍ كان ناسٌ متأكّدين أنّه زمانهم. وأخطؤوا كلّهم.\n\n• **رجلٌ حيٌّ الآن.** كثيرٌ من الرجال قالوا «أنا المهديّ»، أو قاله الناس عنهم. وفي سنة ١٩٧٩م احتلّ مسلّحون المسجد الحرام في مكّة بسبب ادّعاءٍ كهذا، ومات مئات الناس.\n\n• **أنّنا نستطيع أن نترك العمل لأنّه سيأتي.** لم يقل ذلك أيّ حديث.\n\n• **أنّه آخر الخلفاء.** ولم يقل ذلك أيّ حديثٍ أيضًا."
    },
    {
      h: "Swords and horses: will our machines stop working?",
      hAr: "السيوف والخيل: هل ستتوقّف آلاتنا؟",
      en: "Some hadith about the end of time speak of swords, horses, bows and shields. So people ask: will our machines stop? Will people fight with swords again?\n\n**What do the hadith say?** One of them says that the Muslims will use the bows, arrows and shields of Gog and Magog as firewood for seven years (Sunan Ibn Majah 4076, graded Sahih by al-Albani). Look well: these weapons belong to Gog and Magog, and people burn them like wood.\n\n**Does any text say that the machines will stop?** We do not know of any verse or any sahih hadith that says it. It is an idea that people get when they read the word “sword”.\n\n**So what does “sword” mean here?** There are two answers. Some say: it is a real sword, and the old weapons will come back. Others say: the Prophet ﷺ used words that his listeners knew, so “sword” means war, just as “the pen” means writing. Nobody can prove one of the two.\n\n**What should you do?** The same thing in both cases. The Prophet ﷺ read the verse about preparing all the strength you can, and said three times: “Strength is shooting” (Sahih Muslim 1917). He warned the one who learns to shoot and then leaves it (1919). And he said that there is good in horses until the Day of Resurrection (Sahih al-Bukhari 2849). So learn useful skills, and keep your body strong.\n\n**The verse says “all that you can”.** In his time, shooting decided the battle. In our time, strength is also knowledge, factories and computers. The Golden Age page speaks about this.\n\n**And can someone far away switch off the devices that we buy from him?** This is a real worry of our time, and you can read about it on the Golden Age page. But no hadith speaks about it.",
      ar: "بعض الأحاديث عن آخر الزمان تذكر السيوف والخيل والأقواس والدروع. فيسأل الناس: هل ستتوقّف آلاتنا؟ هل سيقاتل الناس بالسيوف من جديد؟\n\n**ماذا تقول الأحاديث؟** في أحدها أنّ المسلمين سيستعملون أقواس يأجوج ومأجوج وسهامهم ودروعهم حطبًا سبع سنين (سنن ابن ماجه ٤٠٧٦، وصحّحه الألباني). فانظر جيّدًا: هذه أسلحة يأجوج ومأجوج، والناس يحرقونها كالخشب.\n\n**هل يقول أيّ نصٍّ إنّ الآلات ستتوقّف؟** لا نعرف آيةً ولا حديثًا صحيحًا يقول ذلك. إنّها فكرةٌ تأتي للناس حين يقرؤون كلمة «سيف».\n\n**فما معنى «السيف» هنا؟** هناك جوابان. قال بعضهم: هو سيفٌ حقيقيّ، وستعود الأسلحة القديمة. وقال آخرون: تكلّم النبيّ ﷺ بكلماتٍ يعرفها من يسمعه، فالسيف معناه الحرب، كما أنّ «القلم» معناه الكتابة. ولا يستطيع أحدٌ أن يُثبت أحد الجوابين.\n\n**فماذا تفعل أنت؟** الشيء نفسه في الحالتين. قرأ النبيّ ﷺ: ﴿وَأَعِدُّواْ لَهُم مَّا ٱسۡتَطَعۡتُم مِّن قُوَّةٖ﴾، ثمّ قال ثلاث مرّات: «أَلَا إِنَّ الْقُوَّةَ الرَّمْيُ» (صحيح مسلم ١٩١٧). وحذّر من تعلّم الرمي ثمّ تركه (١٩١٩). وأخبر أنّ في الخيل خيرًا إلى يوم القيامة (صحيح البخاري ٢٨٤٩). فتعلّم مهاراتٍ نافعة، وحافظ على قوّة جسمك.\n\n**والآية تقول: كلّ ما تستطيعون.** في زمانه كان الرمي هو الذي يحسم المعركة. وفي زماننا القوّة أيضًا علمٌ ومصانع وحواسيب. وصفحة العصر الذهبيّ تتكلّم عن هذا.\n\n**وهل يستطيع أحدٌ من بعيدٍ أن يُطفئ الأجهزة التي نشتريها منه؟** هذا قلقٌ حقيقيٌّ في زماننا، وتستطيع أن تقرأ عنه في صفحة العصر الذهبيّ. لكن لم يتكلّم عنه أيّ حديث.",
      quote: "الْخَيْلُ فِي نَوَاصِيهَا الْخَيْرُ إِلَى يَوْمِ الْقِيَامَةِ",
      status: "disputed",
      when: "This question has no date, because it is not about one event. It is about how we understand some words in the hadith.\n\nBut the answer matters. Someone who thinks “everything will be destroyed anyway” stops learning and stops building. The Prophet ﷺ taught us the opposite: if the Hour comes and you have a small palm tree in your hand, plant it if you can (Musnad Ahmad 12981, graded Sahih by al-Albani).",
      whenAr: "ليس لهذا السؤال تاريخ، لأنّه ليس عن حدثٍ واحد. إنّه عن فهمنا لبعض الكلمات في الأحاديث.\n\nلكنّ الجواب مهمّ. فمن يظنّ أنّ «كلّ شيءٍ سيُدمَّر على أيّ حال» يترك التعلّم والبناء. والنبيّ ﷺ علّمنا العكس: إذا قامت الساعة وفي يدك نخلةٌ صغيرة، فاغرسها إن استطعت (مسند أحمد ١٢٩٨١، وصحّحه الألباني).",
      ref: "Sunan Ibn Majah 4076; Sahih Muslim 1917 and 1919; Sahih al-Bukhari 2849; Surah Al-Anfal (8:60)",
      refAr: "سنن ابن ماجه ٤٠٧٦؛ وصحيح مسلم ١٩١٧ و١٩١٩؛ وصحيح البخاري ٢٨٤٩؛ وسورة الأنفال (٨:٦٠)",
      strength: "hadith",
      notEstablished: "• **That a weapon, a war or a disaster will destroy all technology before the Hour.** We know of no text that says so.\n\n• **That the Muslims will fight with swords because nothing else is left.** In the hadith that people quote for this, the bows belong to Gog and Magog, and they are burned as firewood.\n\n• **That it is against the Sunnah to prepare with modern tools.** The verse says “all that you can”.\n\n• **That this is a reason to stop building.** Remember the small palm tree.",
      notEstablishedAr: "• **أنّ سلاحًا أو حربًا أو كارثةً ستُدمّر كلّ التقنية قبل الساعة.** لا نعرف نصًّا يقول ذلك.\n\n• **أنّ المسلمين سيقاتلون بالسيوف لأنّه لم يبقَ غيرها.** ففي الحديث الذي يستدلّ به الناس، الأقواس ليأجوج ومأجوج، وهي تُحرق حطبًا.\n\n• **أنّ الاستعداد بالأدوات الحديثة ضدّ السنّة.** فالآية تقول: كلّ ما تستطيعون.\n\n• **أنّ هذا سببٌ لنترك البناء.** تذكّر النخلة الصغيرة."
    },
    {
      h: "Poor shepherds compete in tall buildings",
      hAr: "رعاة الغنم يتنافسون في المباني العالية",
      en: "One day the angel Jibril came in the form of a man. He asked the Prophet ﷺ about Islam, about faith, and about ihsan, which is to worship Allah as if you see Him. Then he asked: “When is the Hour?”\n\nThe Prophet ﷺ said: “The one who is asked does not know more than the one who asks.” So he gave him two signs, and no date.\n\n**The first sign:** a slave woman gives birth to the one who owns her. The scholars understood it in different ways. Some said: there will be many slaves. Others said: children will treat their mothers like servants.\n\n**The second sign:** poor shepherds, with no shoes and hardly any clothes, compete with each other in tall buildings.",
      ar: "ذات يومٍ جاء جبريل في صورة رجل. فسأل النبيّ ﷺ عن الإسلام، وعن الإيمان، وعن الإحسان، وهو أن تعبد الله كأنّك تراه. ثمّ سأله: «متى الساعة؟».\n\nفقال النبيّ ﷺ: «مَا الْمَسْئُولُ عَنْهَا بِأَعْلَمَ مِنَ السَّائِلِ»، أي لستُ أعلم بها منك. فأعطاه علامتين، ولم يعطه تاريخًا.\n\n**العلامة الأولى:** «أَنْ تَلِدَ الْأَمَةُ رَبَّتَهَا»، والأَمَة هي المرأة المملوكة، وربّتها أي سيّدتها. وفهمها العلماء بطرقٍ مختلفة. قال بعضهم: يكثر العبيد. وقال آخرون: يعامل الأولاد أمّهاتهم كالخادمات.\n\n**والعلامة الثانية:** رعاة غنمٍ فقراء، بلا أحذيةٍ ويكادون لا يجدون ثيابًا، يتنافسون في المباني العالية.",
      quote: "وَأَنْ تَرَى الْحُفَاةَ الْعُرَاةَ الْعَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي الْبُنْيَانِ",
      status: "disputed",
      when: "There is no date. Many scholars of our time say that the second sign has happened, and it is easy to see why. But people in earlier centuries said the same about their own time, and they were sure too.\n\nAnd the scholars do not agree about the meaning of the first sign. So we do not say that the whole sign is over.",
      whenAr: "ليس هناك تاريخ. وكثيرٌ من علماء زماننا يقولون إنّ العلامة الثانية قد حدثت، ومن السهل أن نفهم لماذا. لكنّ ناسًا في قرونٍ سابقةٍ قالوا الشيء نفسه عن زمانهم، وكانوا متأكّدين أيضًا.\n\nولم يتّفق العلماء على معنى العلامة الأولى. فلا نقول إنّ العلامة كلّها قد انتهت.",
      ref: "Sahih Muslim 8 — Umar ibn al-Khattab; Sahih al-Bukhari 50 — Abu Hurairah",
      refAr: "صحيح مسلم ٨ — عن عمر بن الخطّاب؛ وصحيح البخاري ٥٠ — عن أبي هريرة",
      strength: "hadith",
      plain: "**What it means for you:** when money comes, the danger is to live for show: whose house is higher, whose car is newer. Before you buy something, ask yourself: do I need it, or do I want people to see it?",
      plainAr: "**ماذا يعني هذا لك؟** حين يأتي المال، فالخطر أن تعيش للمظاهر: من بيته أعلى؟ ومن سيّارته أحدث؟ فقبل أن تشتري شيئًا اسأل نفسك: هل أحتاج إليه، أم أريد أن يراه الناس؟"
    },
    {
      h: "Six signs that he ﷺ gave in order",
      hAr: "ستّ علاماتٍ ذكرها النبيّ ﷺ بالترتيب",
      en: "The hadith of the ten signs gives no order. This hadith is different. Between one thing and the next he said “then”, and in Arabic this word, “thumma”, means one after the other.\n\nIt was at the time of Tabuk. He said to Awf ibn Malik: “Count six things before the Hour.”\n\n1. My death.\n\n2. Then Jerusalem is opened.\n\n3. Then a disease that kills many of you, the way a disease kills sheep.\n\n4. Then so much money that a man is given a hundred dinars and is still angry.\n\n5. Then a trial that enters every Arab house.\n\n6. Then a peace between you and the Romans. They break it, and they come to you under eighty flags, with twelve thousand men under each flag.",
      ar: "حديث العلامات العشر لا يعطي ترتيبًا. وهذا الحديث مختلف. فبين كلّ شيءٍ والذي بعده قال «ثُمَّ»، وهذه الكلمة معناها واحدٌ بعد الآخر.\n\nكان ذلك في غزوة تبوك. قال ﷺ لعوف بن مالك أن يعدّ ستّة أشياء قبل الساعة:\n\n١. موتي.\n\n٢. ثمّ يُفتح بيت المقدس.\n\n٣. ثمّ مرضٌ يقتل كثيرًا منكم، كما يقتل المرض الغنم.\n\n٤. ثمّ مالٌ كثيرٌ جدًّا، حتّى يُعطى الرجل مئة دينارٍ فيبقى غاضبًا.\n\n٥. ثمّ فتنةٌ تدخل كلّ بيتٍ من بيوت العرب.\n\n٦. ثمّ صلحٌ بينكم وبين الروم. فينقضونه، ويأتون إليكم تحت ثمانين راية، تحت كلّ رايةٍ اثنا عشر ألف رجل.",
      quote: "اعْدُدْ سِتًّا بَيْنَ يَدَىِ السَّاعَةِ: مَوْتِي، ثُمَّ فَتْحُ بَيْتِ الْمَقْدِسِ",
      status: "mixed",
      when: "Let us take them one by one.\n\n1. **His death:** it happened, in 11 AH (632 CE).\n\n2. **Jerusalem:** it happened, around 16 AH (637 CE). Umar ibn al-Khattab came himself to receive the city.\n\n3. **The disease:** many scholars said that this was the plague of Amwas in ash-Sham, in 18 AH (639 CE). Great Companions died in it, like Abu Ubaydah and Mu'adh ibn Jabal.\n\n4. **The money:** scholars differ. Some said that it happened in the time of Uthman, or of Umar ibn Abd al-Aziz. Others said that it is still to come.\n\n5. **The trial in every house:** many scholars said that it began when Uthman was killed, in 35 AH (656 CE).\n\n6. **The peace and the eighty flags:** most scholars say that it has not happened yet.\n\nThe hadith is in al-Bukhari. The years come from history books, not from the hadith.",
      whenAr: "لنأخذها واحدةً واحدة.\n\n١. **موته ﷺ:** حدث، سنة ١١هـ (٦٣٢م).\n\n٢. **بيت المقدس:** حدث، نحو سنة ١٦هـ (٦٣٧م). وجاء عمر بن الخطّاب بنفسه ليتسلّم المدينة.\n\n٣. **المرض:** قال كثيرٌ من العلماء إنّه طاعون عَمَواس في الشام، سنة ١٨هـ (٦٣٩م). ومات فيه صحابةٌ كبار، مثل أبي عبيدة ومعاذ بن جبل.\n\n٤. **المال:** اختلف العلماء. قال بعضهم إنّه حدث في زمن عثمان، أو في زمن عمر بن عبد العزيز. وقال آخرون إنّه لم يأتِ بعد.\n\n٥. **الفتنة في كلّ بيت:** قال كثيرٌ من العلماء إنّها بدأت حين قُتل عثمان، سنة ٣٥هـ (٦٥٦م).\n\n٦. **الصلح والثمانون راية:** يقول أكثر العلماء إنّ هذا لم يحدث بعد.\n\nوالحديث في صحيح البخاري. أمّا السنوات فمن كتب التاريخ، لا من الحديث.",
      ref: "Sahih al-Bukhari 3176 — Awf ibn Malik",
      refAr: "صحيح البخاري ٣١٧٦ — عن عوف بن مالك",
      strength: "hadith",
      plain: "**What it means for you:** look at number four. A man gets a hundred dinars and is angry, because he wants more. You do not have to wait for the end of time to see this. Tonight, count three things that Allah gave you today, and thank Him for them.",
      plainAr: "**ماذا يعني هذا لك؟** انظر إلى الرابعة. رجلٌ يأخذ مئة دينارٍ فيغضب، لأنّه يريد أكثر. ولا تحتاج أن تنتظر آخر الزمان لترى هذا. فالليلة عُدّ ثلاثة أشياء أعطاك الله إيّاها اليوم، واشكره عليها."
    },
    {
      h: "“Al-harj”: people kill and do not know why",
      hAr: "«الهَرْج»: قتلٌ لا يعرف أحدٌ سببه",
      en: "The Prophet ﷺ swore by Allah: a time will come when the one who kills does not know why he killed, and the one who was killed does not know why he was killed.\n\nThere have always been wars and murders. But this is different: nobody can even tell you the reason.\n\nIn another hadith he ﷺ named some things that come before the Hour: good deeds become few, hearts become greedy, trials appear, and “al-harj” becomes common. The Companions asked: “What is al-harj?” He said: “Killing, killing.”",
      ar: "أقسم النبيّ ﷺ بالله أنّه سيأتي زمانٌ لا يعرف فيه القاتل لماذا قتل، ولا يعرف المقتول لماذا قُتل.\n\nكانت الحروب والقتل موجودةً دائمًا. لكنّ هذا مختلف: لا يستطيع أحدٌ حتّى أن يخبرك بالسبب.\n\nوفي حديثٍ آخر ذكر ﷺ أشياء تأتي قبل الساعة: تقلّ الأعمال الصالحة، وتبخل القلوب، وتظهر الفتن، ويكثر «الهرج». فسأله الصحابة: ما هو؟ فقال: «الْقَتْلُ الْقَتْلُ».",
      quote: "لَا يَدْرِي الْقَاتِلُ فِي أَيِّ شَيْءٍ قَتَلَ، وَلَا يَدْرِي الْمَقْتُولُ عَلَى أَيِّ شَيْءٍ قُتِلَ",
      status: "disputed",
      when: "There is no date. This is not one event on one day, like the splitting of the moon. It grows slowly, and the people who live in it may not notice it.",
      whenAr: "ليس هناك تاريخ. فهذا ليس حدثًا في يومٍ واحد، مثل انشقاق القمر. إنّه يكبر ببطء، وقد لا ينتبه إليه الناس الذين يعيشون فيه.",
      ref: "Sahih Muslim 2908; Sahih al-Bukhari 7061 — both from Abu Hurairah",
      refAr: "صحيح مسلم ٢٩٠٨؛ وصحيح البخاري ٧٠٦١ — كلاهما عن أبي هريرة",
      strength: "hadith",
      plain: "**What it means for you:** before you join a fight, in the street or on the internet, ask: “Do I really know what this is about?” If you do not know, walk away.",
      plainAr: "**ماذا يعني هذا لك؟** قبل أن تدخل في شجار، في الشارع أو على الإنترنت، اسأل: «هل أعرف حقًّا ما القصّة؟». فإن كنت لا تعرف، فابتعد."
    },
    {
      h: "People who say that forbidden things are allowed",
      hAr: "ناسٌ يقولون عن الحرام إنّه حلال",
      en: "The Prophet ﷺ said that some people of his ummah will treat these things as allowed: relations outside marriage, silk, wine and musical instruments. (Silk is forbidden for men.)\n\nLook at the word that he chose. He did not only say that they **do** these things. He said that they call them **allowed**.\n\nWhy is this worse? A person who does something wrong and says “this is wrong, and I am weak” still knows the way back. A person who says “there is nothing wrong with it” does not ask Allah to forgive him, because he thinks that there is nothing to forgive.\n\nThen the hadith speaks about people who camp beside a mountain with their animals. A poor man comes and asks for help. They tell him: “Come back tomorrow.” That same night, Allah punishes them.",
      ar: "أخبر النبيّ ﷺ أنّ ناسًا من أمّته سيعاملون هذه الأشياء كأنّها حلال: العلاقات خارج الزواج، والحرير، والخمر، والمعازف، وهي آلات الموسيقى. (والحرير حرامٌ على الرجال.)\n\nانظر إلى الكلمة التي اختارها. لم يقل فقط إنّهم **يفعلون** هذه الأشياء. بل قال إنّهم يستحلّونها، أي يقولون إنّها **حلال**.\n\nلماذا هذا أسوأ؟ من يفعل خطأً ويقول «هذا خطأ وأنا ضعيف» ما زال يعرف طريق العودة. ومن يقول «ليس في هذا شيء» لا يطلب من الله أن يغفر له، لأنّه يظنّ أنّه ليس هناك ما يُغفر.\n\nثمّ يتكلّم الحديث عن ناسٍ ينزلون بجانب جبلٍ ومعهم ماشيتهم. فيأتيهم فقيرٌ يطلب المساعدة. فيقولون له: «ارجع إلينا غدًا». وفي الليلة نفسها يعاقبهم الله.",
      quote: "لَيَكُونَنَّ مِنْ أُمَّتِي أَقْوَامٌ يَسْتَحِلُّونَ الْحِرَ وَالْحَرِيرَ وَالْخَمْرَ وَالْمَعَازِفَ",
      status: "disputed",
      when: "There is no date.\n\n**Do not use this hadith to attack a person.** Someone who does a wrong thing has not said that it is allowed.\n\n**And do not throw the hadith away.** Some people said that it is weak because of the way al-Bukhari wrote the beginning of its chain. Ibn as-Salah, Ibn Taymiyyah and Ibn Hajar answered them, and said that it is sound.\n\n**And music?** Scholars differ about it. You can read both sides on the Guidance page.",
      whenAr: "ليس هناك تاريخ.\n\n**لا تستعمل هذا الحديث لتهاجم به أحدًا.** فمن يفعل خطأً لم يقل إنّه حلال.\n\n**ولا ترمِ الحديث.** قال بعض الناس إنّه ضعيفٌ بسبب طريقة البخاري في كتابة أوّل إسناده. فأجابهم ابن الصلاح وابن تيمية وابن حجر، وقالوا إنّه صحيح.\n\n**والموسيقى؟** اختلف فيها العلماء. وتستطيع أن تقرأ القولين في صفحة التوجيه.",
      ref: "Sahih al-Bukhari 5590 — Abu Amir or Abu Malik al-Ash'ari",
      refAr: "صحيح البخاري ٥٥٩٠ — عن أبي عامرٍ أو أبي مالكٍ الأشعري",
      strength: "hadith",
      plain: "**What it means for you:** if you do something that Allah forbade, do not look for someone who will tell you that it is fine. Say: “My Lord, this is wrong. Help me to stop.” And when a poor person asks you today, do not say “tomorrow”.",
      plainAr: "**ماذا يعني هذا لك؟** إذا كنت تفعل شيئًا حرّمه الله، فلا تبحث عمّن يقول لك إنّه لا بأس به. قل: «يا ربّ، هذا خطأ، فساعدني أن أتركه». وإذا سألك فقيرٌ اليوم، فلا تقل «غدًا»."
    },
    {
      h: "The Euphrates and a mountain of gold",
      hAr: "نهر الفرات وجبلٌ من ذهب",
      en: "The Euphrates is a great river that runs through Turkey, Syria and Iraq. The Prophet ﷺ said that the Hour will not come until it uncovers a mountain of gold. People will fight over it, and ninety-nine of every hundred will be killed. And every man among them says: “Maybe I will be the one who survives.”\n\nAnd what if you are there? He ﷺ told us: do not take anything from it.",
      ar: "الفرات نهرٌ كبيرٌ يمرّ في تركيا وسوريا والعراق. وأخبر النبيّ ﷺ أنّ الساعة لا تقوم حتّى يكشف هذا النهر عن جبلٍ من ذهب. فيتقاتل الناس عليه، ويُقتل من كلّ مئةٍ تسعةٌ وتسعون. وكلّ رجلٍ منهم يقول: لعلّي أنا الذي أنجو.\n\nوإن كنتَ هناك؟ قال لنا ﷺ: «فَمَنْ حَضَرَهُ فَلَا يَأْخُذْ مِنْهُ شَيْئًا».",
      quote: "وَيَقُولُ كُلُّ رَجُلٍ مِنْهُمْ: لَعَلِّي أَكُونُ أَنَا الَّذِي أَنْجُو",
      status: "notyet",
      when: "It has not happened yet. In some dry summers the river has little water, and then people write on the internet: “It has started!” But the hadith speaks about a mountain of gold and a great fight over it. A low river is not that.",
      whenAr: "لم يحدث بعد. في بعض الأصياف الجافّة يقلّ ماء النهر، فيكتب الناس على الإنترنت: «لقد بدأ!». لكنّ الحديث يتكلّم عن جبلٍ من ذهب وقتالٍ كبيرٍ عليه. ونهرٌ ماؤه قليلٌ ليس هو ذلك.",
      ref: "Sahih Muslim 2894; Sahih al-Bukhari 7119 — Abu Hurairah",
      refAr: "صحيح مسلم ٢٨٩٤؛ وصحيح البخاري ٧١١٩ — عن أبي هريرة",
      strength: "hadith",
      plain: "**What it means for you:** every one of them thinks: “I will be the lucky one.” People think the same today when they gamble, or when someone promises them quick money. If everybody is running after something, stop and ask first.",
      plainAr: "**ماذا يعني هذا لك؟** كلّ واحدٍ منهم يظنّ: «أنا المحظوظ». والناس اليوم يظنّون الشيء نفسه حين يقامرون، أو حين يعدهم أحدٌ بربحٍ سريع. فإذا كان الجميع يركضون خلف شيء، فتوقّف واسأل أوّلًا.",
      more: {
        href: "#treasure",
        en: "Read more: the other hadith about it, where it may be, and why people would fight over it",
        ar: "اقرأ المزيد: الأحاديث الأخرى عنه، وأين قد يكون، ولماذا يتقاتل الناس عليه"
      }
    },
    {
      h: "The fire of Hijaz: a sign whose year we know",
      hAr: "نار الحجاز: علامةٌ نعرف سنتها",
      en: "Hijaz is the land where Makkah and Madinah are. The Prophet ﷺ said that the Hour will not come until a fire comes out of the land of Hijaz and lights up the necks of the camels in Busra. Busra is a town in the south of Syria, very far from Madinah.\n\nIn the year 654 AH (1256 CE) a volcano opened in the east of Madinah, and it burned for weeks. The black stone that it left is still there today.\n\nWhat is special here? People did not look for an answer hundreds of years later. Scholars who were alive at that time wrote it down and said: this is the fire of the hadith.",
      ar: "الحجاز هو الأرض التي فيها مكّة والمدينة. وأخبر النبيّ ﷺ أنّ الساعة لا تقوم حتّى تخرج نارٌ من أرض الحجاز تُضيء أعناق الإبل في بُصرى. وبُصرى بلدةٌ في جنوب سوريا، بعيدةٌ جدًّا عن المدينة.\n\nوفي سنة ٦٥٤هـ (١٢٥٦م) انفتح بركانٌ في شرق المدينة، واستمرّ أسابيع. والحجارة السوداء التي تركها ما زالت هناك إلى اليوم.\n\nفما المميّز هنا؟ لم يبحث الناس عن جوابٍ بعد مئات السنين. بل كتب ذلك علماء كانوا أحياءً في ذلك الوقت، وقالوا: هذه هي نار الحديث.",
      quote: "لَا تَقُومُ السَّاعَةُ حَتَّى تَخْرُجَ نَارٌ مِنْ أَرْضِ الْحِجَازِ، تُضِيءُ أَعْنَاقَ الْإِبِلِ بِبُصْرَى",
      status: "happened",
      when: "In 654 AH / 1256 CE.\n\n**Who wrote about it?** An-Nawawi was alive then, and he wrote that it happened in his time. Al-Qurtubi and Ibn Kathir wrote about it too. And people in Madinah sent letters about the light that they saw.\n\n**How sure is it?** The hadith is in al-Bukhari and Muslim. That this volcano is the fire of the hadith is what these scholars said. It is strong history, but it is not a hadith.",
      whenAr: "في سنة ٦٥٤هـ / ١٢٥٦م.\n\n**من كتب عنها؟** كان النوويّ حيًّا في ذلك الوقت، وكتب أنّها حدثت في زمانه. وكتب عنها القرطبيّ وابن كثير أيضًا. وأرسل أهل المدينة رسائل عن الضوء الذي رأوه.\n\n**ما مدى التأكّد؟** الحديث في البخاري ومسلم. أمّا أنّ هذا البركان هو نار الحديث فهو كلام هؤلاء العلماء. وهو تاريخٌ قويّ، لكنّه ليس حديثًا.",
      ref: "Sahih al-Bukhari 7118; Sahih Muslim 2902 — Abu Hurairah · The year: an-Nawawi, al-Qurtubi and Ibn Kathir (history, not hadith)",
      refAr: "صحيح البخاري ٧١١٨؛ وصحيح مسلم ٢٩٠٢ — عن أبي هريرة · السنة: النوويّ والقرطبيّ وابن كثير (تاريخٌ، لا حديث)",
      strength: "hadith",
      plain: "**What it means for you:** he told people about this fire more than six hundred years before it came, and it came. The same man told you about the Day when you will stand before Allah.",
      plainAr: "**ماذا يعني هذا لك؟** أخبر ﷺ الناس بهذه النار قبل أن تأتي بأكثر من ستّمئة سنة، فجاءت. وهو نفسه الذي أخبرك عن اليوم الذي ستقف فيه أمام الله."
    }
  ],
  notEstablished: "Some lists on the internet have a hundred small signs or more. They mix strong hadith with weak ones and with invented ones. Here you find only a few, and only where the source is strong. A short list that you can trust is better than a long one that you cannot.",
  notEstablishedAr: "بعض القوائم على الإنترنت فيها مئة علامةٍ صغرى أو أكثر. وهي تخلط الأحاديث القويّة بالضعيفة وبالمكذوبة. وهنا تجد القليل فقط، وفي المواضع التي مصدرها قويّ. فقائمةٌ قصيرةٌ تثق بها خيرٌ من طويلةٍ لا تثق بها."
};


/* ------------------------------------------------------------
   JUDGEMENT_DETAIL — the questions the page did not answer
   ------------------------------------------------------------
   WHERE IT SHOWS (December 2026): each question now opens inside the
   stage it belongs to on judgement.html (how long → the standing; the two
   firsts → what you are asked; brought out of the Fire and the last man →
   the Bridge). The questions that only retold a stage — the sun and the
   sweat, the Bridge and its speeds, who crosses first, the first meal —
   were removed: the journey steps under those stages give the same
   hadiths in their own wording. "Which sign comes first" moved into the
   signs section's "which comes first, and which comes last".

   How long the Day is · what you are asked FIRST (and the two
   different "firsts", which is the thing most people have never
   been told apart) · the sun and the sweat · the Bridge, what is
   under it, what tries to pull you off it, and how fast people
   cross · who goes first · how people are brought back out of
   the Fire · and what happens the moment Paradise is entered.

   Everything here was read out of the source text before it was
   written. The long Bridge material is one hadith — al-Bukhari
   806 and 6573, both from Abu Hurairah — and the speeds come
   from Sahih Muslim's Book of Faith. Nothing is filled in from
   memory between them.
   ------------------------------------------------------------ */

const JUDGEMENT_DETAIL = {
  title: "Questions people ask about that Day",
  titleAr: "أسئلةٌ يسألها الناس عن ذلك اليوم",
  lead: "How long is it? What are you asked about first? Who comes out of the Fire? The answers are from the Quran and the hadith.",
  leadAr: "كم يطول؟ وما أوّل شيءٍ تُسأل عنه؟ ومن يخرج من النار؟ والأجوبة من القرآن والحديث.",

  sections: [
    {
      id: "jd-length",
      plain: "The number is not there for you to calculate. It tells you that this is not a short meeting that ends quickly.\n\n**What it means for you:** what you carry with you makes that Day long or short. Pay your zakah, and give people their rights before that Day.",
      plainAr: "هذا الرقم ليس لكي تحسبه. إنّه يقول لك إنّ الأمر ليس لقاءً قصيرًا ينتهي بسرعة.\n\n**ماذا يعني هذا لك؟** ما تحمله معك هو الذي يجعل ذلك اليوم طويلًا أو قصيرًا. فأخرِج زكاتك، وأعطِ الناس حقوقهم قبل ذلك اليوم.",
      h: "How long is that Day?",
      hAr: "كم يطول ذلك اليوم؟",
      en: "The Quran speaks about “a Day whose length is fifty thousand years”. The Prophet ﷺ used the same number for the man who does not pay his zakah: he is punished during that long Day, and then he sees his way.\n\nAnother verse says that a day with your Lord is like a thousand years of our counting. Do the two numbers disagree? No. Scholars said that they speak about two different things. When Ibn Abbas was asked about them, he said that Allah knows best, and that he did not want to say about the Book of Allah something that he did not know.\n\nAnd the believer? A hadith says that for him the Day will feel as short as the time between the noon prayer and the afternoon prayer. It is outside the two Sahihs; al-Hakim narrated it, and al-Albani graded it Sahih.",
      ar: "يقول القرآن: ﴿فِي يَوۡمٖ كَانَ مِقۡدَارُهُۥ خَمۡسِينَ أَلۡفَ سَنَةٖ﴾، أي طوله خمسون ألف سنة. وذكر النبيّ ﷺ الرقم نفسه للرجل الذي لا يُخرج زكاة ماله: يُعذَّب في ذلك اليوم الطويل، ثمّ يرى طريقه.\n\nوفي آيةٍ أخرى أنّ يومًا عند ربّك كألف سنةٍ من حسابنا. فهل يختلف الرقمان؟ لا. قال العلماء إنّهما عن شيئين مختلفين. ولمّا سُئل ابن عبّاس عنهما قال إنّ الله أعلم بهما، وإنّه يكره أن يقول في كتاب الله ما لا يعلم.\n\nوالمؤمن؟ في حديثٍ أنّ ذلك اليوم يكون عليه قصيرًا، كالوقت بين صلاة الظهر وصلاة العصر. وهو خارج الصحيحين، رواه الحاكم، وصحّحه الألباني.",
      refs: ["Surah Al-Ma'arij (70:4)", "Surah As-Sajdah (32:5)", "Sahih Muslim 987 — Abu Hurairah", "Al-Mustadrak of al-Hakim 283 — outside the two Sahihs, graded Sahih by al-Albani (Sahih al-Jami' 8193)"],
      refsAr: ["سورة المعارج (٧٠:٤)", "سورة السجدة (٣٢:٥)", "صحيح مسلم ٩٨٧ — عن أبي هريرة", "المستدرك للحاكم ٢٨٣ — خارج الصحيحين، وصحّحه الألباني (صحيح الجامع ٨١٩٣)"],
      strength: "quran"
    },
    {
      id: "jd-first",
      plain: "So begin with these two.\n\n**Your prayer:** pray on time, and add two rak'ahs of your own to cover what you miss.\n\n**People's lives:** drive carefully, do not join a fight, and do not spread words that can get someone hurt.",
      plainAr: "فابدأ بهذين.\n\n**صلاتك:** صلِّ في الوقت، وزد ركعتين من عندك تُكملان ما ينقص.\n\n**وأرواح الناس:** قُد سيّارتك بحذر، ولا تدخل في شجار، ولا تنشر كلامًا قد يؤذي أحدًا.",
      h: "What are you asked about first?",
      hAr: "ما أوّل شيءٍ تُسأل عنه؟",
      en: "Two hadith say “the first”, and they speak about two different things.\n\n**Between you and Allah, the first thing is your prayer.** If it is good, you have won. If something is missing in it, Allah says: “See if My servant has any voluntary prayers.” Then what is missing is completed from them.\n\n**Between you and other people, the first thing is blood:** who was killed, and who killed him.",
      ar: "في حديثين كلمة «أوّل»، وهما عن شيئين مختلفين.\n\n**بينك وبين الله، أوّل شيءٍ هو صلاتك.** فإن كانت صالحةً فقد نجحت. وإن كان فيها نقصٌ قال الله: انظروا هل لعبدي صلاة تطوّع؟ فيُكمَل النقص منها.\n\n**وبينك وبين الناس، أوّل شيءٍ هو الدماء:** من قُتل؟ ومن قتله؟",
      refs: ["Jami at-Tirmidhi 413 — outside the two Sahihs, graded Sahih by al-Albani", "Sahih al-Bukhari 6533; Sahih Muslim 1678 — Ibn Mas'ud"],
      refsAr: ["جامع الترمذي ٤١٣ — خارج الصحيحين، وصحّحه الألباني", "صحيح البخاري ٦٥٣٣؛ وصحيح مسلم ١٦٧٨ — عن ابن مسعود"],
      strength: "hadith"
    },
    {
      id: "jd-out",
      plain: "Your sujud today leaves a mark that the Fire cannot touch.\n\n**What it means for you:** do not leave the prayer, even when you feel far away from Allah. That is when you need it most.",
      plainAr: "سجودك اليوم يترك أثرًا لا تستطيع النار أن تمسّه.\n\n**ماذا يعني هذا لك؟** لا تترك الصلاة، حتّى حين تشعر أنّك بعيدٌ عن الله. ففي ذلك الوقت تحتاج إليها أكثر.",
      h: "Some people are brought out of the Fire",
      hAr: "ناسٌ يُخرجهم الله من النار",
      en: "Not everyone who enters the Fire stays in it. Some people worshipped Allah alone, but they had many sins. When Allah wants to have mercy on them, He tells the angels to bring them out.\n\nHow do the angels know them? By the marks of sujud. Allah does not let the Fire eat the places that touched the ground in sujud.\n\nThen the Water of Life is poured over them, and they grow again, like a seed on the bank of a stream.",
      ar: "ليس كلّ من يدخل النار يبقى فيها. فبعض الناس كانوا يعبدون الله وحده، لكن كانت عليهم ذنوبٌ كثيرة. فإذا أراد الله أن يرحمهم أمر الملائكة أن يُخرجوهم.\n\nوكيف تعرفهم الملائكة؟ بآثار السجود. فالله لا يترك النار تأكل المواضع التي لامست الأرض في السجود.\n\nثمّ يُصبّ عليهم ماء الحياة، فينبتون من جديد كما تنبت الحبّة على جانب مجرى الماء.",
      refs: ["Sahih al-Bukhari 806 and 6573 — Abu Hurairah"],
      refsAr: ["صحيح البخاري ٨٠٦ و٦٥٧٣ — عن أبي هريرة"],
      strength: "hadith"
    },
    {
      id: "jd-last-man",
      plain: "This is what the last one gets. So do not say: “It is too late for me.”\n\n**What it means for you:** keep asking Allah, again and again, like this man. He never sent him away for asking too much.",
      plainAr: "هذا ما يأخذه آخر واحد. فلا تقل: «فات الأوان بالنسبة لي».\n\n**ماذا يعني هذا لك؟** استمرّ في سؤال الله، مرّةً بعد مرّة، مثل هذا الرجل. فلم يطرده الله لأنّه سأل كثيرًا.",
      h: "The last man to enter Paradise",
      hAr: "آخر رجلٍ يدخل الجنّة",
      en: "One man is left between Paradise and the Fire. He asks for one thing only: “My Lord, turn my face away from the Fire.” Allah asks him: “If I do that, will you ask for something else?” He promises that he will not.\n\nThen he sees Paradise, and he asks to come near its gate. Allah reminds him of his promise. He promises again, and he is brought near.\n\nThen he sees the beauty inside. He stays silent for a while, and then he asks to go in. He keeps asking until Allah laughs, in the way that suits His greatness, and lets him in. He is told: “Wish.” He wishes until he has nothing left to wish for. Then he is told: “You have all of that, and as much again.”",
      ar: "يبقى رجلٌ واحدٌ بين الجنّة والنار. فيطلب شيئًا واحدًا فقط: «يا ربّ، اصرف وجهي عن النار». فيسأله الله: إن فعلتُ ذلك، فهل ستطلب شيئًا آخر؟ فيَعِد ألّا يفعل.\n\nثمّ يرى الجنّة، فيطلب أن يقترب من بابها. فيذكّره الله بوعده. فيَعِد مرّةً أخرى، ويُقرَّب.\n\nثمّ يرى الجمال الذي في داخلها. فيسكت قليلًا، ثمّ يطلب أن يدخل. ولا يزال يطلب حتّى يضحك الله منه، ضحكًا يليق بعظمته، ويُدخله. ثمّ يُقال له: «تمنَّ». فيتمنّى حتّى لا يبقى عنده ما يتمنّاه. فيُقال له: «لك كلّ ذلك، ومثله معه».",
      refs: ["Sahih al-Bukhari 806 and 6573 — Abu Hurairah"],
      refsAr: ["صحيح البخاري ٨٠٦ و٦٥٧٣ — عن أبي هريرة"],
      strength: "hadith"
    }

  ]
};
