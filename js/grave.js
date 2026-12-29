/* ============================================================
   THE GRAVE — البرزخ: أوّلُ منزلٍ بعد الدنيا
   Rendered on ONE page from this file:
     judgement.html#grave     renderGrouped("jGraveBox")
   guidance.html loads it only for its search, whose hits link to
   judgement.html (searchPage below), and keeps a one-line pointer
   at #grave.

   ONE FILE, ONE PLACE. The same words are never written twice on
   this site. So the section is printed on the Judgement page, and
   the Guidance page points to it.

   THE SHAPE. First what the place is, for everyone. Then the
   believer's grave: it widens, and a door opens on his place in
   Paradise. Then the warning for the one who did not believe and
   did not pray: the three questions he cannot answer, the grave
   that becomes narrow, the door to the Fire. And at the end what
   can be done today.

   NOTHING IN IT IS INVENTED. Every image on these cards - the
   door opened to the Fire, the heat and the scorching wind, the
   grave closing until the ribs interlace, the iron hammer, the
   scream heard by everything but men and jinn - is quoted from
   Abu Dawud 4753 and al-Bukhari 1338 and 1374. A page that warns
   must be more careful with its sources than one that comforts.

   That a man's deeds come to him in the grave in human form is in
   the LONGER narration of al-Bara' (Musnad Ahmad 18534), and the
   cards that mention it say so.

   THE `simple` FIELD: every card opens with two or three very
   short sentences in the plainest words, before anything else.
   Rendered by plCard as .pl-simple.

   Proofs: al-Bukhari 1338, 1361, 1374, 1377, 1378, 1379; Abu
   Dawud 4753; at-Tirmidhi 1071, 1376 with their statuses stated. Verses from this site's own js/quran-text.js.
   ============================================================ */

const GRAVE = {
  title: "The grave — the first stop after death",
  titleAr: "القبر — أوّل مكانٍ بعد الموت",
  searchPage: "judgement.html",
  intro: "Between death and the Day of Judgement there is a time and a place. The Quran calls it al-barzakh, which means the barrier.\n\nTwo things happen there. First, questions. Then comfort, or punishment. It begins when the people who buried you walk away.\n\nYou will read the good news first, then the warning, and at the end: what you can do today.",
  introAr: "بين الموت ويوم القيامة وقتٌ ومكان، سمّاه القرآن البرزخ، ومعناه الحاجز.\n\nويحدث فيه شيئان: أسئلة، ثمّ راحةٌ أو عذاب. ويبدأ ذلك حين يمشي الذين دفنوك.\n\nستقرأ الخبر السعيد أوّلًا، ثمّ التحذير، وفي الآخر: ماذا تستطيع أن تفعل اليوم.",

  groups: [
    {
      id: "gg-what", icon: "🚪",
      title: "First: what is this place?",
      titleAr: "أوّلًا: ما هذا المكان؟",
      lead: "These two cards are for everyone. After them, the road splits in two.",
      leadAr: "هاتان البطاقتان لكلّ الناس. وبعدهما ينقسم الطريق إلى طريقين.",
      items: [
        {
          id: "gr-what", icon: "⏸️",
          title: "Al-barzakh — the time between death and the Day",
          titleAr: "البرزخ — الوقت بين الموت ويوم القيامة",
          simple: "When you die, you do not come back here. You wait in a place between this life and the next. The Quran calls it al-barzakh.",
          simpleAr: "إذا متَّ فلن ترجع إلى هنا. تنتظر في مكانٍ بين هذه الدنيا والآخرة. سمّاه القرآن البرزخ.",
          plain: "The Quran shows us a person at the moment of death. He sees what is coming, and he asks for one thing: to go back, so that he can do the good he did not do.\n\nThe answer is one word: no. The time for work is over, and these are only words he is saying.\n\nAnd there is a barrier, until the Day when everyone is raised.",
          plainAr: "يُرينا القرآن إنسانًا في لحظة موته. يرى ما أمامه، فيطلب شيئًا واحدًا: أن يرجع ليعمل الخير الذي لم يعمله.\n\nوالجواب كلمةٌ واحدة: ﴿كـَلَّآ﴾. انتهى وقت العمل، وهذا مجرّد كلامٍ يقوله: ﴿إِنَّهَا كَلِمَةٌ هُوَ قَآئِلُهَاۖ﴾.\n\nوهناك حاجزٌ إلى يوم يقوم الناس: ﴿وَمِن وَرَآئِهِم بَرۡزَخٌ إِلَىٰ يَوۡمِ يُبۡعَثُونَ﴾.",
          example: "Think of a student when the exam time ends. He remembers the answer and asks for one more minute. But the papers have already been collected.\n\nAllah told us about that minute while we still have time. Ibn Kathir says these verses are about the one who refused to believe, and also about the one who neglected what Allah told him to do.",
          exampleAr: "مثل طالبٍ انتهى وقت امتحانه، فتذكّر الجواب وطلب دقيقةً أخرى. لكنّ الأوراق جُمعت.\n\nأخبرنا الله بتلك الدقيقة ونحن ما زلنا في الوقت. وقال ابن كثير: هذه الآيات في الكافر، وفي من قصّر في أمر الله أيضًا.",
          proof: "Until, when death comes to one of them, he says: My Lord, send me back, that I might do righteousness in that which I left behind. No! It is only a word he is saying; and behind them is a barrier until the Day they are resurrected.",
          proofAr: "حَتَّىٰٓ إِذَا جَآءَ أَحَدَهُمُ ٱلۡمَوۡتُ قَالَ رَبِّ ٱرۡجِعُونِ ۝ لَعَلِّيٓ أَعۡمَلُ صَٰلِحٗا فِيمَا تَرَكۡتُۚ كـَلَّآۚ إِنَّهَا كَلِمَةٌ هُوَ قَآئِلُهَاۖ وَمِن وَرَآئِهِم بَرۡزَخٌ إِلَىٰ يَوۡمِ يُبۡعَثُونَ",
          ref: "Surah Al-Mu'minun (23:99-100)",
          refAr: "سورة المؤمنون (٢٣:٩٩-١٠٠)",
          strength: "The Quran",
          strengthAr: "القرآن الكريم",
          extraProof: "The grave is the first stop of the Hereafter. If a person is safe from it, what comes after it is easier. And if he is not safe from it, what comes after it is harder.",
          extraProofAr: "إِنَّ الْقَبْرَ أَوَّلُ مَنَازِلِ الْآخِرَةِ، فَإِنْ نَجَا مِنْهُ فَمَا بَعْدَهُ أَيْسَرُ مِنْهُ، وَإِنْ لَمْ يَنْجُ مِنْهُ فَمَا بَعْدَهُ أَشَدُّ مِنْهُ",
          extraRef: "Jami' at-Tirmidhi 2308 and Sunan Ibn Majah 4267, from 'Uthman ibn 'Affan", extraStrength: "Outside the two Sahihs — graded Hasan (good) by al-Albani",
          extraRefAr: "جامع الترمذي ٢٣٠٨، وسنن ابن ماجه ٤٢٦٧، عن عثمان بن عفّان", extraStrengthAr: "خارج الصحيحين — حسّنه الألباني",
          note: "You may hear this sentence as a hadith: “The grave is a garden from the gardens of Paradise, or a pit from the pits of the Fire.” It is in at-Tirmidhi (2460), but its chain is very weak. The meaning is still true, because al-Bukhari (1379) says that every dead person is shown his place, in Paradise or in the Fire, every morning and evening.",
          noteAr: "قد تسمع هذه الجملة على أنها حديث: «القبر روضةٌ من رياض الجنّة، أو حفرةٌ من حفر النار». وهي في جامع الترمذي (٢٤٦٠)، لكنّ سندها ضعيفٌ جدًّا. ومعناها صحيح، ففي البخاري (١٣٧٩) أنّ كلّ ميّتٍ يُعرض عليه مكانه، في الجنّة أو في النار، صباحًا ومساءً.",
          keys: ["barzakh", "what happens after death", "between death and judgement", "life in the grave", "send me back", "rabbi irjioon", "is death the end", "what happens when you die",
                 "البرزخ", "ماذا بعد الموت", "بين الموت والقيامة", "الحياة في القبر", "رب ارجعون", "هل الموت نهاية", "ماذا يحدث بعد الموت"]
        },
        {
          id: "gr-questions", icon: "❓",
          title: "The three questions — the answers come from your life",
          titleAr: "الأسئلة الثلاثة — والجواب يأتي من حياتك",
          simple: "Two angels come and ask you three things: Who is your Lord? What is your religion? Who is this man who was sent to you?",
          simpleAr: "يأتيك مَلَكان، ويسألانك ثلاثة أسئلة: من ربّك؟ وما دينك؟ ومن هذا الرجل الذي أُرسل إليكم؟",
          plain: "The people who buried you walk away, and you hear their footsteps. That is when it starts. Two angels come, make you sit up, and ask you.\n\nThe words are easy. A child can learn them. But learning the words is not enough. Allah helps a person to say them there, if he believed them and lived by them here.",
          plainAr: "يمشي الذين دفنوك، وأنت تسمع صوت أقدامهم. عندها يبدأ الأمر. يأتيك مَلَكان، فيُجلسانك ويسألانك.\n\nوالكلمات سهلة، يحفظها الطفل. لكنّ حفظ الكلمات لا يكفي. يُعين الله الإنسان على قولها هناك، إذا آمن بها وعاش بها هنا.",
          example: "If someone asks you your mother's name, you answer without thinking. You never sat down to learn it. You lived with her. The answers in the grave are like that: what you lived with comes to your tongue easily.\n\nAnd Allah promised this help. The verse says that He keeps the believers firm with the firm word, and the Prophet ﷺ said that it is about the questions in the grave.",
          exampleAr: "لو سألك أحدٌ عن اسم أمّك لأجبتَ بلا تفكير. لم تجلس يومًا لتحفظه، بل عشتَ معها. وكذلك الجواب في القبر: ما عشتَ معه يأتي على لسانك بسهولة.\n\nوقد وعدنا الله بهذا العون: ﴿يُثَبِّتُ ٱللَّهُ ٱلَّذِينَ ءَامَنُواْ بِٱلۡقَوۡلِ ٱلثَّابِتِ﴾. وقال النبيّ ﷺ إنّ هذه الآية في سؤال القبر.",
          proof: "When the servant is placed in his grave and his companions turn away — and he hears the striking of their sandals — two angels come to him and sit him up and say to him: what did you use to say about this man, Muhammad ﷺ?",
          proofAr: "إِنَّ الْعَبْدَ إِذَا وُضِعَ فِي قَبْرِهِ وَتَوَلَّى عَنْهُ أَصْحَابُهُ — وَإِنَّهُ لَيَسْمَعُ قَرْعَ نِعَالِهِمْ — أَتَاهُ مَلَكَانِ فَيُقْعِدَانِهِ فَيَقُولَانِ: مَا كُنْتَ تَقُولُ فِي هَذَا الرَّجُلِ مُحَمَّدٍ ﷺ؟",
          ref: "Sahih al-Bukhari 1338 and 1374; Sahih Muslim 2870, from Anas ibn Malik",
          refAr: "صحيح البخاري ١٣٣٨ و١٣٧٤، وصحيح مسلم ٢٨٧٠، عن أنس بن مالك",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متفق عليه (البخاري ومسلم)",
          extraProof: "Two angels come to him and sit him up and say: who is your Lord? He says: my Lord is Allah. They say: what is your religion? He says: my religion is Islam. They say: who is this man who was sent among you? He says: he is the Messenger of Allah ﷺ. They say: and how did you know? He says: I read the Book of Allah, and I believed in it and affirmed it.",
          extraProofAr: "وَيَأْتِيهِ مَلَكَانِ فَيُجْلِسَانِهِ فَيَقُولَانِ لَهُ: مَنْ رَبُّكَ؟ فَيَقُولُ: رَبِّيَ اللَّهُ. فَيَقُولَانِ لَهُ: مَا دِينُكَ؟ فَيَقُولُ: دِينِيَ الْإِسْلَامُ. فَيَقُولَانِ لَهُ: مَا هَذَا الرَّجُلُ الَّذِي بُعِثَ فِيكُمْ؟ فَيَقُولُ: هُوَ رَسُولُ اللَّهِ ﷺ. فَيَقُولَانِ: وَمَا يُدْرِيكَ؟ فَيَقُولُ: قَرَأْتُ كِتَابَ اللَّهِ فَآمَنْتُ بِهِ وَصَدَّقْتُ",
          extraRef: "Sunan Abu Dawud, Hadith 4753", extraStrength: "Outside the two Sahihs — graded Sahih by al-Albani",
          extraRefAr: "سنن أبي داود، حديث ٤٧٥٣", extraStrengthAr: "خارج الصحيحين — صحّحه الألباني",
          note: "Many people call the two angels Munkar and Nakir. These names are in at-Tirmidhi (1071, graded Hasan by al-Albani), not in al-Bukhari or Muslim. The questions themselves are in both.",
          noteAr: "كثيرٌ من الناس يسمّون المَلَكين «منكرًا ونكيرًا». والاسمان في جامع الترمذي (١٠٧١، وحسّنه الألباني)، وليسا في البخاري ولا مسلم. أمّا السؤال نفسه ففي الاثنين.",
          keys: ["three questions in the grave", "munkar and nakir", "questions of the grave", "who is your lord", "what is your religion", "two angels", "will i be able to answer",
                 "اسئلة القبر", "الاسئلة الثلاثة", "منكر ونكير", "من ربك", "ما دينك", "الملكان", "هل اقدر اجاوب", "سؤال القبر"]
        }
      ]
    },

    {
      id: "gg-believer", icon: "🌿",
      title: "For the one who believed: the good news",
      titleAr: "لمن آمن: الخبر السعيد",
      lead: "Three cards about how good the grave can be.",
      leadAr: "ثلاث بطاقاتٍ عن القبر حين يكون راحة.",
      items: [
        {
          id: "gr-answer", icon: "💬",
          title: "He answers, and he is told: sleep",
          titleAr: "يجيب، فيُقال له: نَمْ",
          simple: "The believer answers. A voice from the sky says: My servant told the truth. Then he is told to sleep, safe and happy.",
          simpleAr: "يجيب المؤمن، فينادي صوتٌ من السماء: صدق عبدي. ثمّ يُقال له: نَمْ، آمنًا سعيدًا.",
          plain: "The two angels ask, but the last word does not come from them. It comes from the sky: My servant told the truth. Give him a bed from Paradise and clothes from Paradise, and open a door for him to Paradise.\n\nSo he does not have to wait and worry. He is told the result right there.",
          plainAr: "المَلَكان يسألان، لكنّ الكلمة الأخيرة ليست منهما. تأتي من السماء: صدق عبدي، فأعطوه فراشًا من الجنّة ولباسًا من الجنّة، وافتحوا له بابًا إلى الجنّة.\n\nفلا ينتظر ولا يقلق. يعرف النتيجة في مكانه.",
          example: "Many people are afraid of the grave, and that is natural. But look at the believer in this hadith. He is so happy that he wants to go back and tell his family. He is told: sleep, like a newly married person whom nobody wakes except the one who loves them most.\n\nSo for him the grave is not a prison. It is rest.",
          exampleAr: "كثيرٌ من الناس يخافون من القبر، وهذا طبيعيّ. لكن انظر إلى المؤمن في هذا الحديث. من فرحه يريد أن يرجع ليخبر أهله، فيُقال له: نَمْ كما ينام العروس، لا يوقظه إلا أحبّ أهله إليه.\n\nفالقبر عنده ليس سجنًا. هو راحة.",
          proof: "A caller calls from the sky: my servant has spoken the truth — so spread out for him from Paradise, and clothe him from Paradise, and open for him a door to Paradise.",
          proofAr: "فَيُنَادِي مُنَادٍ مِنَ السَّمَاءِ: أَنْ قَدْ صَدَقَ عَبْدِي، فَأَفْرِشُوهُ مِنَ الْجَنَّةِ، وَأَلْبِسُوهُ مِنَ الْجَنَّةِ، وَافْتَحُوا لَهُ بَابًا إِلَى الْجَنَّةِ",
          ref: "Sunan Abu Dawud, Hadith 4753",
          refAr: "سنن أبي داود، حديث ٤٧٥٣",
          strength: "Outside the two Sahihs — narrated by Abu Dawud and Ahmad through several routes; graded Sahih by al-Albani",
          strengthAr: "خارج الصحيحين — رواه أبو داود وأحمد من طرق، وصحّحه الألباني",
          extraProof: "Sleep as a bridegroom sleeps, whom none awakens but the dearest of his family to him.",
          extraProofAr: "نَمْ كَنَوْمَةِ الْعَرُوسِ الَّذِي لَا يُوقِظُهُ إِلَّا أَحَبُّ أَهْلِهِ إِلَيْهِ",
          extraRef: "Jami' at-Tirmidhi, Book of Funerals, Hadith 1071", extraStrength: "Outside the two Sahihs — graded Hasan (good) by al-Albani",
          extraRefAr: "جامع الترمذي، كتاب الجنائز، حديث ١٠٧١", extraStrengthAr: "خارج الصحيحين — حسّنه الألباني",
          keys: ["believer in the grave", "what happens to a believer", "sleep of the bridegroom", "my servant told the truth", "good grave", "grave of a believer",
                 "المؤمن في قبره", "نومة العروس", "صدق عبدي", "قبر المؤمن", "ماذا يحدث للمؤمن"]
        },
        {
          id: "gr-widen", icon: "🌅",
          title: "His grave becomes wide, and a door opens to Paradise",
          titleAr: "يتّسع قبره، ويُفتح له بابٌ إلى الجنّة",
          simple: "A wide place, a good smell, and he can see where he is going.",
          simpleAr: "مكانٌ واسع، ورائحةٌ طيّبة، ويرى المكان الذي سيذهب إليه.",
          plain: "Three things come to him:\n\n**A door.** It opens to Paradise, and its air and its good smell reach him.\n\n**Space.** His grave is made wide for him.\n\n**A view.** Every morning and every evening he is shown his own place in Paradise, and he is told: this is your place, until Allah raises you on the Day of Resurrection.",
          plainAr: "ثلاثة أشياء تأتيه:\n\n**باب.** يُفتح له إلى الجنّة، فيصل إليه هواؤها ورائحتها الطيّبة.\n\n**ومكانٌ واسع.** يُوسَّع له قبره.\n\n**ومنظر.** يرى مكانه في الجنّة كلّ صباحٍ وكلّ مساء، ويُقال له: هذا مكانك حتى يبعثك الله يوم القيامة.",
          example: "It is like a person who has been given a new house. He has not moved in yet, but he looks at it every day, and he knows that nobody can take it from him.",
          exampleAr: "مثل من أُعطي بيتًا جديدًا. لم يسكنه بعد، لكنّه ينظر إليه كلّ يوم، ويعلم أنّ أحدًا لن يأخذه منه.",
          proof: "So there comes to him of its fragrance and its sweet air, and it is opened for him as far as his sight can reach.",
          proofAr: "فَيَأْتِيهِ مِنْ رَوْحِهَا وَطِيبِهَا، وَيُفْتَحُ لَهُ فِيهَا مَدَّ بَصَرِهِ",
          ref: "Sunan Abu Dawud, Hadith 4753",
          refAr: "سنن أبي داود، حديث ٤٧٥٣",
          strength: "Outside the two Sahihs — narrated by Abu Dawud and Ahmad; graded Sahih by al-Albani",
          strengthAr: "خارج الصحيحين — رواه أبو داود وأحمد، وصحّحه الألباني",
          extraProof: "When one of you dies, his seat is shown to him morning and evening. If he is of the people of Paradise then of the people of Paradise, and if he is of the people of the Fire then of the people of the Fire. It is said: this is your seat until Allah raises you on the Day of Resurrection.",
          extraProofAr: "إِنَّ أَحَدَكُمْ إِذَا مَاتَ عُرِضَ عَلَيْهِ مَقْعَدُهُ بِالْغَدَاةِ وَالْعَشِيِّ، إِنْ كَانَ مِنْ أَهْلِ الْجَنَّةِ فَمِنْ أَهْلِ الْجَنَّةِ، وَإِنْ كَانَ مِنْ أَهْلِ النَّارِ فَمِنْ أَهْلِ النَّارِ، فَيُقَالُ: هَذَا مَقْعَدُكَ حَتَّى يَبْعَثَكَ اللَّهُ يَوْمَ الْقِيَامَةِ",
          extraRef: "Sahih al-Bukhari, Book of Funerals, Hadith 1379",
          extraRefAr: "صحيح البخاري، كتاب الجنائز، حديث ١٣٧٩",
          note: "A longer narration of the same hadith (Musnad Ahmad 18534) adds something beautiful. A man comes to him with a beautiful face, beautiful clothes and a good smell, and says: Be happy with what pleases you. He asks: Who are you? The man says: I am your good deeds.",
          noteAr: "وفي روايةٍ أطول للحديث نفسه (مسند أحمد ١٨٥٣٤) شيءٌ جميل. يأتيه رجلٌ حسن الوجه، حسن الثياب، طيّب الريح، فيقول: «أبشر بالذي يسرّك». فيسأله: من أنت؟ فيقول: «أنا عملك الصالح».",
          keys: ["grave widens", "door to paradise", "grave of the believer", "smell of paradise", "seat shown morning and evening", "he sees his place", "good news in the grave",
                 "يوسع قبره", "باب الى الجنة", "قبر المؤمن", "ريح الجنة", "يعرض عليه مقعده", "يرى مكانه", "بشرى في القبر"]
        },
        {
          id: "gr-taken", icon: "🕊️",
          title: "The angels take his soul, and they greet him",
          titleAr: "تأخذ الملائكة روحه وتسلّم عليه",
          simple: "The angels who come for a believer say to him: Peace be upon you.",
          simpleAr: "الملائكة الذين يأتون المؤمن يقولون له: ﴿سَلَٰمٌ عَلَيۡكُمُ ٱدۡخُلُواْ ٱلۡجَنَّةَ بِمَا كُنتُمۡ تَعۡمَلُونَ﴾.",
          plain: "All of this starts before the burial, at the moment of death. The Quran says that the angels take the souls of good people gently, with a greeting, and tell them to enter Paradise because of what they did.\n\nIn another place the Quran speaks about people who said “Our Lord is Allah” and then stayed firm. The angels come down to them and tell them not to be afraid, not to be sad, and to be happy with the Paradise they were promised.",
          plainAr: "يبدأ هذا كلّه قبل الدفن، في لحظة الموت. يخبرنا القرآن أنّ الملائكة تأخذ أرواح الطيّبين بلطف، وتبدأهم بالسلام: ﴿سَلَٰمٌ عَلَيۡكُمُ﴾، وتبشّرهم بالجنّة لأنهم عملوا الخير.\n\nوفي موضعٍ آخر يتكلّم القرآن عن ناسٍ آمنوا بالله ثمّ ثبتوا. تنزل عليهم الملائكة، فتُذهب عنهم الخوف والحزن، وتبشّرهم بالجنّة: ﴿ٱلَّذِينَ قَالُواْ رَبُّنَا ٱللَّهُ ثُمَّ ٱسۡتَقَٰمُواْ تَتَنَزَّلُ عَلَيۡهِمُ ٱلۡمَلَٰٓئِكَةُ أَلَّا تَخَافُواْ وَلَا تَحۡزَنُواْ وَأَبۡشِرُواْ بِٱلۡجَنَّةِ ٱلَّتِي كُنتُمۡ تُوعَدُونَ﴾.",
          example: "When you arrive in a new country, you feel better if someone kind is waiting for you at the door. For a believer, the first words he hears in the next life are words of peace.\n\nThe verse below is also about this moment. Allah calls the soul that found rest in Him, and tells it to come back to Him, happy, and with Him happy with it.",
          exampleAr: "حين تصل إلى بلدٍ جديد، ترتاح إذا وجدتَ عند الباب من يستقبلك بلطف. والمؤمن أوّل ما يسمعه في الآخرة كلمة سلام.\n\nوهذه الآية أيضًا عن تلك اللحظة. ينادي الله النفس التي اطمأنّت به، ويطلب منها أن ترجع إليه، وهي راضيةٌ والله راضٍ عنها: ﴿يَٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ ۝ ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةٗ مَّرۡضِيَّةٗ ۝ فَٱدۡخُلِي فِي عِبَٰدِي ۝ وَٱدۡخُلِي جَنَّتِي﴾.",
          proof: "The ones whom the angels take in death, being good and pure — they say: peace be upon you. Enter Paradise for what you used to do.",
          proofAr: "ٱلَّذِينَ تَتَوَفَّىٰهُمُ ٱلۡمَلَٰٓئِكَةُ طَيِّبِينَ يَقُولُونَ سَلَٰمٌ عَلَيۡكُمُ ٱدۡخُلُواْ ٱلۡجَنَّةَ بِمَا كُنتُمۡ تَعۡمَلُونَ",
          ref: "Surah An-Nahl (16:32)",
          refAr: "سورة النحل (١٦:٣٢)",
          strength: "The Quran",
          strengthAr: "القرآن الكريم",
          extraProof: "O soul at rest, return to your Lord, well-pleased and pleasing to Him. So enter among My servants, and enter My Paradise.",
          extraProofAr: "يَٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ ۝ ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةٗ مَّرۡضِيَّةٗ ۝ فَٱدۡخُلِي فِي عِبَٰدِي ۝ وَٱدۡخُلِي جَنَّتِي",
          extraRef: "Surah Al-Fajr (89:27-30)",
          extraRefAr: "سورة الفجر (٨٩:٢٧-٣٠)",
          keys: ["angel of death believer", "how the soul is taken", "soul at rest", "nafs mutmainnah", "angels greet him", "dying as a believer", "peace be upon you",
                 "قبض روح المؤمن", "النفس المطمئنة", "ملك الموت", "الملائكة تسلم عليه", "موت المؤمن", "سلام عليكم"]
        }
      ]
    },

    {
      id: "gg-other", icon: "🔥",
      title: "For the one who refused: the warning",
      titleAr: "لمن رفض الإيمان: التحذير",
      lead: "Five cards, and they are hard to read. Everything in them comes from the Quran and the hadith. Nothing was added to frighten you.",
      leadAr: "خمس بطاقات، وهي صعبة القراءة. كلّ ما فيها من القرآن والحديث، ولم نزد شيئًا لنخيفك.",
      items: [
        {
          id: "gr-idontknow", icon: "😶",
          title: "“I don't know. I used to say what people said.”",
          titleAr: "«لا أدري، كنتُ أقول ما يقول الناس»",
          simple: "He is asked the same three questions, and he has no answer.",
          simpleAr: "يُسأل الأسئلة الثلاثة نفسها، وليس عنده جواب.",
          plain: "He tries to speak, but no answer comes out. He only says: haah, haah, I don't know.\n\nThen he says something that should make all of us stop and think: I used to say what people said.\n\nSo he repeated the words, but he never believed them in his heart.",
          plainAr: "يحاول أن يتكلّم فلا يخرج منه جواب. يقول فقط: هاه، هاه، لا أدري.\n\nثمّ يقول كلامًا يجب أن نقف عنده كلّنا: كنتُ أقول ما يقول الناس.\n\nفكان يردّد الكلمات، ولم يؤمن بها في قلبه.",
          example: "Think of a man who prays when his friends pray, and stops when they stop. He fasts because everyone in the house is fasting. He repeats what he hears, and never asks himself if it is true.\n\nThe hadith is about the hypocrite and the disbeliever. But it leaves each of us with a good question: if nobody around me prayed, would I still pray?",
          exampleAr: "تخيّل رجلًا يصلّي إذا صلّى أصحابه، ويترك إذا تركوا. ويصوم لأنّ كلّ من في البيت صائم. يردّد ما يسمعه، ولا يسأل نفسه أبدًا: هل هذا حقّ؟\n\nوالحديث عن المنافق والكافر. لكنّه يترك لكلٍّ منّا سؤالًا نافعًا: لو لم يكن حولي أحدٌ يصلّي، فهل كنتُ سأصلّي؟",
          proof: "As for the hypocrite and the disbeliever, it is said to him: what did you use to say about this man? He says: I do not know, I used to say what the people said. So it is said to him: you did not know, and you did not follow those who knew.",
          proofAr: "وَأَمَّا الْمُنَافِقُ وَالْكَافِرُ فَيُقَالُ لَهُ: مَا كُنْتَ تَقُولُ فِي هَذَا الرَّجُلِ؟ فَيَقُولُ: لَا أَدْرِي، كُنْتُ أَقُولُ مَا يَقُولُ النَّاسُ. فَيُقَالُ: لَا دَرَيْتَ وَلَا تَلَيْتَ",
          ref: "Sahih al-Bukhari, Book of Funerals, Hadith 1374",
          refAr: "صحيح البخاري، كتاب الجنائز، حديث ١٣٧٤",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متفق عليه (البخاري ومسلم)",
          extraProof: "They say to him: who is your Lord? He says: haah, haah, haah — I do not know. They say to him: what is your religion? He says: haah, haah — I do not know. They say: who is this man who was sent among you? He says: haah, haah — I do not know. Then a caller calls from the sky: he has lied.",
          extraProofAr: "فَيَقُولَانِ: مَنْ رَبُّكَ؟ فَيَقُولُ: هَاهْ هَاهْ هَاهْ لَا أَدْرِي. فَيَقُولَانِ لَهُ: مَا دِينُكَ؟ فَيَقُولُ: هَاهْ هَاهْ لَا أَدْرِي. فَيَقُولَانِ: مَا هَذَا الرَّجُلُ الَّذِي بُعِثَ فِيكُمْ؟ فَيَقُولُ: هَاهْ هَاهْ لَا أَدْرِي. فَيُنَادِي مُنَادٍ مِنَ السَّمَاءِ: أَنْ كَذَبَ",
          extraRef: "Sunan Abu Dawud, Hadith 4753", extraStrength: "Outside the two Sahihs — graded Sahih by al-Albani",
          extraRefAr: "سنن أبي داود، حديث ٤٧٥٣", extraStrengthAr: "خارج الصحيحين — صحّحه الألباني",
          keys: ["i dont know in the grave", "cant answer the questions", "hypocrite in the grave", "i said what people said", "failed the questions", "what if i cant answer",
                 "لا ادري في القبر", "لا استطيع الجواب", "المنافق في القبر", "كنت اقول ما يقول الناس", "لا دريت ولا تليت", "ماذا لو لم اجب"]
        },
        {
          id: "gr-door", icon: "🚨",
          title: "A door opens to the Fire",
          titleAr: "يُفتح له بابٌ إلى النار",
          simple: "The believer's door opens to Paradise. His door opens to the Fire, and its heat reaches him.",
          simpleAr: "باب المؤمن يُفتح إلى الجنّة. وبابه هو يُفتح إلى النار، فيصل إليه حرّها.",
          plain: "He is given the same three things, but from the other place: a bed from the Fire, clothes from the Fire, and a door to the Fire. Its heat and its hot wind come in to him.\n\nThe Quran also tells us that there is punishment before the Day of Judgement. It says that Pharaoh's people are shown the Fire every morning and every evening. Then it speaks about the Day the Hour comes, and a punishment that is worse. So the first one is now, and the second one is later.",
          plainAr: "يُعطى الأشياء الثلاثة نفسها، لكن من المكان الآخر: فراشًا من النار، ولباسًا من النار، وبابًا إلى النار، يدخل منه حرّها وريحها الساخنة.\n\nويخبرنا القرآن أيضًا أنّ هناك عذابًا قبل يوم القيامة. قال إنّ قوم فرعون يرون النار كلّ صباحٍ وكلّ مساء. ثمّ تكلّم عن يوم تقوم الساعة، وعن عذابٍ أشدّ. فالأوّل الآن، والثاني بعد ذلك.",
          example: "It is like a man who is locked up before his trial. He has not been moved to the big prison yet, but he sees it from his window every day.",
          exampleAr: "مثل من يُحبس قبل محاكمته. لم يُنقل إلى السجن الكبير بعد، لكنّه يراه من نافذته كلّ يوم.",
          proof: "He has lied. So spread out for him from the Fire, and clothe him from the Fire, and open for him a door to the Fire. So there comes to him of its heat and its scorching wind.",
          proofAr: "أَنْ كَذَبَ، فَأَفْرِشُوهُ مِنَ النَّارِ، وَأَلْبِسُوهُ مِنَ النَّارِ، وَافْتَحُوا لَهُ بَابًا إِلَى النَّارِ. فَيَأْتِيهِ مِنْ حَرِّهَا وَسَمُومِهَا",
          ref: "Sunan Abu Dawud, Hadith 4753",
          refAr: "سنن أبي داود، حديث ٤٧٥٣",
          strength: "Outside the two Sahihs — narrated by Abu Dawud and Ahmad; graded Sahih by al-Albani",
          strengthAr: "خارج الصحيحين — رواه أبو داود وأحمد، وصحّحه الألباني",
          extraProof: "The Fire — they are exposed to it morning and evening. And the Day the Hour appears: make the people of Pharaoh enter the severest punishment.",
          extraProofAr: "ٱلنَّارُ يُعۡرَضُونَ عَلَيۡهَا غُدُوّٗا وَعَشِيّٗاۚ وَيَوۡمَ تَقُومُ ٱلسَّاعَةُ أَدۡخِلُوٓاْ ءَالَ فِرۡعَوۡنَ أَشَدَّ ٱلۡعَذَابِ",
          extraRef: "Surah Ghafir (40:46)",
          extraRefAr: "سورة غافر (٤٠:٤٦)",
          note: "In the longer narration (Musnad Ahmad 18534), a man also comes to him with an ugly face, ugly clothes and a bad smell, and says: I am your bad deeds.",
          noteAr: "وفي الرواية الأطول (مسند أحمد ١٨٥٣٤) يأتيه أيضًا رجلٌ قبيح الوجه، قبيح الثياب، كريه الريح، فيقول: «أنا عملك الخبيث».",
          keys: ["door to hell in the grave", "punishment of the grave", "adhab al qabr", "fire in the grave", "heat of hell", "exposed morning and evening", "is grave punishment real",
                 "باب الى النار", "عذاب القبر", "النار في القبر", "حر جهنم", "يعرضون عليها غدوا وعشيا", "هل عذاب القبر حق"]
        },
        {
          id: "gr-squeeze", icon: "🧱",
          title: "His grave becomes narrow",
          titleAr: "يضيق عليه قبره",
          simple: "The believer's grave becomes wide. His grave closes in on him until his ribs go into each other.",
          simpleAr: "قبر المؤمن يتّسع. وقبره هو يضيق عليه، حتى تدخل ضلوعه بعضها في بعض.",
          plain: "Put the fingers of one hand between the fingers of the other hand. That is the picture the hadith gives of his ribs.\n\nIt is a hard picture, and it is serious. The Prophet ﷺ himself used to ask Allah, in his prayer, to protect him from the punishment of the grave.\n\nBut there is a way to be safe from it, and you will find it at the end of this section.",
          plainAr: "أدخِل أصابع يدك بين أصابع يدك الأخرى. هذه هي الصورة التي يعطيها الحديث لضلوعه.\n\nصورةٌ صعبة، والأمر جادّ. والنبيّ ﷺ نفسه كان يطلب من الله في صلاته أن يحميه من عذاب القبر.\n\nلكنّ النجاة منه ممكنة، وستجد طريقها في آخر هذا القسم.",
          example: "The verse below speaks about a narrow, hard life for the one who turns away from Allah. Ibn Kathir explains that it starts here, in this world. A person may wear what he wants, eat what he wants and live where he wants, but his chest is tight and his heart finds no rest.",
          exampleAr: "الآية التي تحت هذا الكلام تتكلّم عن حياةٍ ضيّقةٍ صعبةٍ لمن أعرض عن الله. ويشرح ابن كثير أنها تبدأ هنا، في الدنيا. قد يلبس الإنسان ما شاء، ويأكل ما شاء، ويسكن حيث شاء، لكنّ صدره ضيّق وقلبه لا يجد راحة.",
          proof: "And his grave is constricted upon him until his ribs interlace within it.",
          proofAr: "وَيُضَيَّقُ عَلَيْهِ قَبْرُهُ حَتَّى تَخْتَلِفَ فِيهِ أَضْلَاعُهُ",
          ref: "Sunan Abu Dawud, Hadith 4753",
          refAr: "سنن أبي داود، حديث ٤٧٥٣",
          strength: "Outside the two Sahihs — narrated by Abu Dawud and Ahmad; graded Sahih by al-Albani",
          strengthAr: "خارج الصحيحين — رواه أبو داود وأحمد، وصحّحه الألباني",
          extraProof: "And whoever turns away from My remembrance — indeed, he will have a constricted life, and We will raise him blind on the Day of Resurrection.",
          extraProofAr: "وَمَنۡ أَعۡرَضَ عَن ذِكۡرِي فَإِنَّ لَهُۥ مَعِيشَةٗ ضَنكٗا وَنَحۡشُرُهُۥ يَوۡمَ ٱلۡقِيَٰمَةِ أَعۡمَىٰ",
          extraRef: "Surah Ta-Ha (20:124)",
          extraRefAr: "سورة طه (٢٠:١٢٤)",
          note: "Other early Muslims, such as Ibn Mas'ud and Abu Sa'id al-Khudri, said that the narrow life in this verse is the punishment of the grave. At-Tabari chose this meaning. Both explanations are in the books of tafsir.",
          noteAr: "وقال آخرون من المسلمين الأوائل، منهم ابن مسعود وأبو سعيد الخدري، إنّ الحياة الضيّقة في هذه الآية هي عذاب القبر. واختار الطبري هذا المعنى. والشرحان موجودان في كتب التفسير.",
          keys: ["grave squeezing", "grave gets tight", "ribs crushed", "pressure of the grave", "narrow grave", "constricted life", "does the grave squeeze you",
                 "ضمة القبر", "ضيق القبر", "تختلف اضلاعه", "يضيق عليه قبره", "معيشة ضنكا", "هل يضيق القبر"]
        },
        {
          id: "gr-hammer", icon: "🔨",
          title: "The blow of the iron hammer",
          titleAr: "الضربة بالمطرقة الحديد",
          simple: "He is struck with an iron hammer, and he screams. Everything near him hears it, except people and jinn.",
          simpleAr: "يُضرب بمطرقةٍ من حديد، فيصرخ. ويسمع صرخته كلّ ما حوله، إلا الإنس والجنّ.",
          plain: "Al-Bukhari's hadith says that he is struck one blow between his ears, and he screams.\n\nAbu Dawud's narration tells us more about the hammer. If a mountain were hit with it, the mountain would become dust. The one who holds it cannot see and cannot speak. The man becomes dust, and then his soul is returned to him.\n\nWhy do we not hear it? The Prophet ﷺ said that if he were not afraid that we would stop burying our dead, he would ask Allah to let us hear it (Sahih Muslim 2868).",
          plainAr: "في حديث البخاري أنه يُضرب ضربةً واحدةً بين أذنيه، فيصرخ.\n\nوفي رواية أبي داود وصفٌ أكثر للمطرقة. لو ضُرب بها جبلٌ لصار ترابًا. والذي يمسكها لا يرى ولا يتكلّم. فيصير الرجل ترابًا، ثمّ تُعاد إليه روحه.\n\nولماذا لا نسمع نحن؟ قال النبيّ ﷺ إنه لولا خوفه أن نترك دفن موتانا، لدعا الله أن يُسمعنا (صحيح مسلم ٢٨٦٨).",
          example: "The Prophet ﷺ said that all the animals hear this punishment (Sahih al-Bukhari 6366). We walk past the graves talking about our lunch, and we hear nothing. So he told us about it in words, so that we would know.\n\nAl-Bara' was there. He said they were sitting beside a grave that was not finished yet, so quiet that it was as if birds were on their heads.",
          exampleAr: "قال النبيّ ﷺ إنّ البهائم كلّها تسمع هذا العذاب (صحيح البخاري ٦٣٦٦). أمّا نحن فنمرّ بالقبور ونتكلّم عن الغداء، ولا نسمع شيئًا. فأخبرنا هو بالكلام، حتى نعرف.\n\nوكان البراء حاضرًا. قال إنهم كانوا جالسين عند قبرٍ لم ينتهِ حفره بعد، ساكنين كأنّ الطير على رؤوسهم.",
          proof: "Then there is appointed for him one blind and mute, with him an iron mallet — if a mountain were struck with it, it would become dust. He strikes him with it a blow that everything between the east and the west hears, except men and jinn, and he becomes dust. Then the soul is returned to him.",
          proofAr: "ثُمَّ يُقَيَّضُ لَهُ أَعْمَى أَبْكَمُ مَعَهُ مِرْزَبَّةٌ مِنْ حَدِيدٍ، لَوْ ضُرِبَ بِهَا جَبَلٌ لَصَارَ تُرَابًا. فَيَضْرِبُهُ بِهَا ضَرْبَةً يَسْمَعُهَا مَا بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ إِلَّا الثَّقَلَيْنِ فَيَصِيرُ تُرَابًا. ثُمَّ تُعَادُ فِيهِ الرُّوحُ",
          ref: "Sunan Abu Dawud, Hadith 4753",
          refAr: "سنن أبي داود، حديث ٤٧٥٣",
          strength: "Outside the two Sahihs — narrated by Abu Dawud and Ahmad; graded Sahih by al-Albani",
          strengthAr: "خارج الصحيحين — رواه أبو داود وأحمد، وصحّحه الألباني",
          extraProof: "Then he is struck a blow with an iron hammer between his ears, and he screams a scream heard by everything near him except men and jinn.",
          extraProofAr: "ثُمَّ يُضْرَبُ بِمِطْرَقَةٍ مِنْ حَدِيدٍ ضَرْبَةً بَيْنَ أُذُنَيْهِ، فَيَصِيحُ صَيْحَةً يَسْمَعُهَا مَنْ يَلِيهِ إِلَّا الثَّقَلَيْنِ",
          extraRef: "Sahih al-Bukhari, Book of Funerals, Hadith 1338",
          extraRefAr: "صحيح البخاري، كتاب الجنائز، حديث ١٣٣٨",
          keys: ["torture in the grave", "iron hammer", "beaten in the grave", "scream in the grave", "how are you tortured in the grave", "punishment forever", "does it repeat",
                 "تعذيب في القبر", "مرزبة من حديد", "مطرقة", "يضرب في قبره", "صيحة", "كيف يعذب في القبر", "هل يتكرر العذاب"]
        },
        {
          id: "gr-said", icon: "🗣️",
          title: "Three wishes that come too late",
          titleAr: "ثلاث أمنياتٍ تأتي متأخّرة",
          simple: "He asks to go back. He asks for a little more time. He wishes he were dust. The Quran told us these words early, so that we do not have to say them.",
          simpleAr: "يطلب أن يرجع. ويطلب وقتًا قليلًا. ويتمنّى لو كان ترابًا. أخبرنا القرآن بهذا الكلام من الآن، حتى لا نقوله نحن.",
          plain: "1. **To go back.** At the moment of death he asks to return and do the good he left. The answer is no. (23:99-100)\n\n2. **A little more time.** He asks for a short time to give charity and be one of the good people. But Allah does not delay anyone when his time comes. This verse speaks to the believers: give before that moment. (63:10-11)\n\n3. **To be dust.** On the Day of Judgement, when the disbeliever sees what he did, he wishes he had never been a person at all. (78:40)",
          plainAr: "١. **أن يرجع.** يطلب عند الموت أن يعود ليعمل الخير الذي تركه: ﴿رَبِّ ٱرۡجِعُونِ ۝ لَعَلِّيٓ أَعۡمَلُ صَٰلِحٗا فِيمَا تَرَكۡتُۚ﴾. والجواب: ﴿كـَلَّآ﴾. [المؤمنون ٩٩-١٠٠]\n\n٢. **وقتٌ قليل.** يطلب وقتًا قصيرًا ليتصدّق ويكون من أهل الخير: ﴿رَبِّ لَوۡلَآ أَخَّرۡتَنِيٓ إِلَىٰٓ أَجَلٖ قَرِيبٖ فَأَصَّدَّقَ وَأَكُن مِّنَ ٱلصَّٰلِحِينَ﴾. لكنّ الله لا يؤخّر أحدًا جاء وقته: ﴿وَلَن يُؤَخِّرَ ٱللَّهُ نَفۡسًا إِذَا جَآءَ أَجَلُهَاۚ﴾. وهذه الآية تخاطب المؤمنين: أنفقوا قبل تلك اللحظة. [المنافقون ١٠-١١]\n\n٣. **أن يكون ترابًا.** يوم القيامة، حين يرى الكافر ما عمل، يتمنّى لو لم يكن إنسانًا أصلًا: ﴿وَيَقُولُ ٱلۡكَافِرُ يَٰلَيۡتَنِي كُنتُ تُرَٰبَۢا﴾. [النبأ ٤٠]",
          example: "Look at the second one. He does not ask for a long life. He asks for a little time, to give some charity and to do some good. You have that little time now. What he will beg for then, you can do today, even with something small.",
          exampleAr: "انظر إلى الثانية. لا يطلب عمرًا طويلًا. يطلب وقتًا قليلًا ليتصدّق بشيءٍ ويعمل خيرًا. وهذا الوقت القليل عندك الآن. فما سيتمنّاه هو يومها، تستطيع أن تفعله أنت اليوم، ولو بشيءٍ صغير.",
          proof: "And the disbeliever will say: oh, I wish that I were dust.",
          proofAr: "وَيَقُولُ ٱلۡكَافِرُ يَٰلَيۡتَنِي كُنتُ تُرَٰبَۢا",
          ref: "Surah An-Naba (78:40)",
          refAr: "سورة النبأ (٧٨:٤٠)",
          strength: "The Quran",
          strengthAr: "القرآن الكريم",
          extraProof: "My Lord, if only You would delay me for a brief term so I would give charity and be among the righteous. But Allah will never delay a soul when its time has come.",
          extraProofAr: "رَبِّ لَوۡلَآ أَخَّرۡتَنِيٓ إِلَىٰٓ أَجَلٖ قَرِيبٖ فَأَصَّدَّقَ وَأَكُن مِّنَ ٱلصَّٰلِحِينَ ۝ وَلَن يُؤَخِّرَ ٱللَّهُ نَفۡسًا إِذَا جَآءَ أَجَلُهَاۚ",
          extraRef: "Surah Al-Munafiqun (63:10-11)",
          extraRefAr: "سورة المنافقون (٦٣:١٠-١١)",
          keys: ["what will the disbeliever say", "send me back", "i wish i was dust", "give me more time", "regret after death", "too late to repent", "what do they say when they die",
                 "ماذا يقول الكافر", "رب ارجعون", "يا ليتني كنت ترابا", "رب لولا اخرتني", "الندم بعد الموت", "فات الاوان"]
        }
      ]
    },

    {
      id: "gg-scale", icon: "📏",
      title: "Two things you should know",
      titleAr: "شيئان يجب أن تعرفهما",
      lead: "One is about what comes after the grave. The other is about sins that we think are small.",
      leadAr: "واحدٌ عمّا يأتي بعد القبر، والآخر عن ذنوبٍ نظنّها صغيرة.",
      items: [
        {
          id: "gr-levels", icon: "🪜",
          title: "The grave is only the beginning",
          titleAr: "القبر هو البداية فقط",
          simple: "All of this happens before the Day of Judgement. What comes after it is bigger, for the good and for the bad.",
          simpleAr: "كلّ هذا يحدث قبل يوم القيامة. وما بعده أكبر، في الخير وفي الشرّ.",
          plain: "Look at the verse about Pharaoh's people again. Every morning and every evening they are shown the Fire: that is now, before the Hour. Then, on the Day the Hour comes, they enter the worst punishment. So the punishment of the grave is the smaller one.\n\nIt is the same for the believer, the other way. The door, the wide grave and the good smell are only a small part. Paradise itself comes after them.",
          plainAr: "انظر مرّةً أخرى إلى الآية التي عن قوم فرعون: ﴿ٱلنَّارُ يُعۡرَضُونَ عَلَيۡهَا غُدُوّٗا وَعَشِيّٗاۚ﴾. هذا الآن، قبل الساعة. ثمّ تقول الآية: ﴿وَيَوۡمَ تَقُومُ ٱلسَّاعَةُ أَدۡخِلُوٓاْ ءَالَ فِرۡعَوۡنَ أَشَدَّ ٱلۡعَذَابِ﴾. فعذاب القبر هو الأصغر.\n\nوالمؤمن كذلك في الجهة الأخرى. الباب، والقبر الواسع، والرائحة الطيّبة، كلّها جزءٌ صغير. والجنّة نفسها تأتي بعدها.",
          example: "'Uthman, may Allah be pleased with him, used to cry beside a grave until his beard was wet. Someone asked him: you hear about Paradise and Hell and you do not cry, and you cry at this? He said that the Prophet ﷺ taught him: the grave is the first stop, and whoever is safe from it will find what comes after it easier (at-Tirmidhi 2308).",
          exampleAr: "كان عثمان رضي الله عنه يبكي عند القبر حتى تبتلّ لحيته. فقيل له: تُذكر الجنّة والنار فلا تبكي، وتبكي من هذا؟ فقال إنّ النبيّ ﷺ علّمه أنّ القبر أوّل منزل، ومن نجا منه فما بعده أسهل (جامع الترمذي ٢٣٠٨).",
          proof: "The Fire — they are exposed to it morning and evening. And the Day the Hour appears: make the people of Pharaoh enter the severest punishment.",
          proofAr: "ٱلنَّارُ يُعۡرَضُونَ عَلَيۡهَا غُدُوّٗا وَعَشِيّٗاۚ وَيَوۡمَ تَقُومُ ٱلسَّاعَةُ أَدۡخِلُوٓاْ ءَالَ فِرۡعَوۡنَ أَشَدَّ ٱلۡعَذَابِ",
          ref: "Surah Ghafir (40:46)",
          refAr: "سورة غافر (٤٠:٤٦)",
          strength: "The Quran",
          strengthAr: "القرآن الكريم",
          link: "judgement.html#the-day",
          linkEn: "What comes next: the Day itself, step by step →",
          linkAr: "ماذا بعد القبر؟ يوم القيامة، خطوةً خطوة ←",
          keys: ["is the grave worse than hell", "levels of punishment", "before the day of judgement", "lesser punishment", "what comes after the grave", "adhab al adna",
                 "هل عذاب القبر اشد", "مراتب العذاب", "قبل يوم القيامة", "العذاب الادنى", "ماذا بعد القبر", "اشد العذاب"]
        },
        {
          id: "gr-small", icon: "💧",
          title: "Not only for the big sins",
          titleAr: "وليس للذنوب الكبيرة المشهورة وحدها",
          simple: "The Prophet ﷺ passed by two graves and said that both people in them were being punished. One used to carry bad talk between people. The other did not keep himself clean from his urine.",
          simpleAr: "مرّ النبيّ ﷺ بقبرين، فقال إنّ من فيهما يُعذَّبان. أحدهما كان ينقل كلام السوء بين الناس. والآخر كان لا يحترز من بوله.",
          plain: "These two men are not said to have killed or stolen. One of them told people what others had said about them, and so people began to hate each other. The other was careless when he used the toilet, so he was not clean for prayer.\n\nThe Prophet ﷺ said that they were not being punished for something big. Then he said: yes, it is. Scholars explain that the two men thought it was small, or that it was easy to avoid, but it was big with Allah.",
          plainAr: "لم يُذكر أنّ هذين الرجلين قتلا أو سرقا. أحدهما كان يخبر الناس بما قاله غيرهم عنهم، فيكره بعضهم بعضًا. والآخر كان يتهاون عند قضاء الحاجة، فلا يكون طاهرًا للصلاة.\n\nوقال النبيّ ﷺ إنهما لا يُعذَّبان في شيءٍ كبير. ثمّ قال: بلى. ويشرح العلماء ذلك بأنّ الرجلين كانا يظنّانه صغيرًا، أو كان تركه سهلًا عليهما، وهو عند الله كبير.",
          example: "Today it may be a screenshot. Someone writes something about your friend in a group, and you send it to him: look what he said about you. It takes two seconds, and two friends become enemies. That is what one of these men used to do.",
          exampleAr: "واليوم قد تكون صورةً من شاشة الهاتف. يكتب أحدهم شيئًا عن صديقك في مجموعة، فترسلها إليه: انظر ماذا قال عنك. ثانيتان فقط، ويصير الصديقان عدوّين. وهذا ما كان يفعله أحد الرجلين.",
          proof: "He passed by two graves and said: they are both being punished, and they are not being punished for something great. Then he said: rather — one of them used to go about with tale-carrying, and the other did not shield himself from his urine.",
          proofAr: "مَرَّ ﷺ عَلَى قَبْرَيْنِ فَقَالَ: إِنَّهُمَا لَيُعَذَّبَانِ، وَمَا يُعَذَّبَانِ مِنْ كَبِيرٍ. ثُمَّ قَالَ: بَلَى، أَمَّا أَحَدُهُمَا فَكَانَ يَسْعَى بِالنَّمِيمَةِ، وَأَمَّا أَحَدُهُمَا فَكَانَ لَا يَسْتَتِرُ مِنْ بَوْلِهِ",
          ref: "Sahih al-Bukhari 1378 and 6055; Sahih Muslim 292, from Ibn 'Abbas",
          refAr: "صحيح البخاري ١٣٧٨ و٦٠٥٥، وصحيح مسلم ٢٩٢، عن ابن عبّاس",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متفق عليه (البخاري ومسلم)",
          keys: ["punished for small things", "two graves", "urine and gossip", "small sins punished", "is it only for kafir", "am i safe", "minor sins grave",
                 "قبران يعذبان", "النميمة والبول", "الذنوب الصغيرة", "هل العذاب للكافر فقط", "وما يعذبان في كبير"]
        }
      ]
    },

    {
      id: "gg-today", icon: "🕯️",
      title: "What can you do today?",
      titleAr: "ماذا تفعل اليوم؟",
      lead: "Two cards. You can start with both of them tonight.",
      leadAr: "بطاقتان، وتستطيع أن تبدأ بهما الليلة.",
      items: [
        {
          id: "gr-protect", icon: "🛡️",
          title: "What the Prophet ﷺ taught us to do",
          titleAr: "ماذا علّمنا النبيّ ﷺ أن نفعل؟",
          simple: "Say one short dua in every prayer. Leave something good that goes on after you. And stay away from the two habits above.",
          simpleAr: "قُل دعاءً قصيرًا في كلّ صلاة. واترك شيئًا طيّبًا يستمرّ بعدك. وابتعد عن العادتين اللتين قرأتَ عنهما.",
          plain: "**First, the dua.** At the end of the prayer, after the tashahhud and before the salam, he ﷺ told us to ask Allah to protect us from four things: the punishment of Hell, the punishment of the grave, the trials of life and death, and the trial of the Dajjal (Sahih Muslim 588).\n\n**Second, something that goes on after you.** When a person dies, his work stops, except three things: charity that keeps helping, knowledge that people use, and a good child who prays for him.\n\n**Third, the two habits.** Clean yourself well after the toilet, and do not carry bad talk from one person to another.",
          plainAr: "**أوّلًا، الدعاء.** في آخر الصلاة، بعد التشهّد وقبل السلام، أمرنا ﷺ أن نطلب من الله أن يحمينا من أربعة أشياء: عذاب جهنّم، وعذاب القبر، وفتن الحياة والموت، وفتنة الدجّال (صحيح مسلم ٥٨٨).\n\n**ثانيًا، شيءٌ يستمرّ بعدك.** إذا مات الإنسان توقّف عمله إلا من ثلاثة: صدقةٌ يستمرّ نفعها، وعلمٌ ينتفع به الناس، وولدٌ صالحٌ يدعو له.\n\n**ثالثًا، العادتان.** نظّف نفسك جيّدًا بعد قضاء الحاجة، ولا تنقل كلام السوء من شخصٍ إلى آخر.",
          example: "Charity that goes on can be small: a water cooler in your street, a share in a well, a Quran in a mosque, a wheelchair for a hospital. Knowledge that goes on can be one thing you taught your child, or something useful you sent to a friend and he acted on it.",
          exampleAr: "الصدقة المستمرّة قد تكون صغيرة: مبرّد ماءٍ في شارعك، أو سهمٌ في بئر، أو مصحفٌ في مسجد، أو كرسيٌّ متحرّكٌ لمستشفى. والعلم المستمرّ قد يكون شيئًا واحدًا علّمته لابنك، أو كلامًا نافعًا أرسلته إلى صديقٍ فعمل به.",
          proof: "O Allah, I seek refuge in You from the punishment of the grave.",
          proofAr: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ",
          ref: "Sahih al-Bukhari, Book of Funerals, Hadith 1377",
          refAr: "صحيح البخاري، كتاب الجنائز، حديث ١٣٧٧",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متفق عليه (البخاري ومسلم)",
          extraProof: "When a person dies, his deeds stop, except three: a charity that goes on, knowledge that people benefit from, or a righteous child who prays for him.",
          extraProofAr: "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
          extraRef: "Sahih Muslim 1631, from Abu Hurayrah",
          extraRefAr: "صحيح مسلم ١٦٣١، عن أبي هريرة",
          keys: ["protection from grave punishment", "dua for the grave", "how to avoid punishment of the grave", "sadaqah jariyah", "ongoing charity", "what saves you in the grave", "dua before salam",
                 "الحماية من عذاب القبر", "دعاء عذاب القبر", "كيف انجو من عذاب القبر", "صدقة جارية", "علم ينتفع به", "ولد صالح", "ما ينجيك في القبر"]
        },
        {
          id: "gr-choice", icon: "🪞",
          title: "Two graves that look the same from outside",
          titleAr: "قبران متشابهان من الخارج",
          simple: "The difference between them is what each person did before he got there.",
          simpleAr: "الفرق بينهما هو ما عمله كلّ واحدٍ قبل أن يصل إلى هناك.",
          plain: "The same earth, the same white cloth, the same prayer over both. One grave becomes wide and the other becomes narrow, and nobody standing above them can know.\n\nThis was not told to us so that we would guess about other people. It was told to us for ourselves.",
          plainAr: "ترابٌ واحد، وكفنٌ واحد، وصلاةٌ واحدة. ثمّ يتّسع قبرٌ ويضيق الآخر، ولا يعرف ذلك أحدٌ من الواقفين فوقهما.\n\nولم نُخبَر بهذا لنظنّ الظنون في غيرنا. أُخبرنا به من أجل أنفسنا.",
          example: "Ask yourself one question tonight: if it were today, what would I want to have fixed? A prayer I keep missing, a person I hurt, money that is not mine. Choose one, and begin with it tomorrow morning. A person in the grave can no longer do that. You still can.",
          exampleAr: "اسأل نفسك الليلة سؤالًا واحدًا: لو كان اليوم، فما الذي كنتُ أتمنّى أن أكون قد أصلحته؟ صلاةٌ أتركها، أو إنسانٌ آذيته، أو مالٌ ليس لي. اختر واحدًا، وابدأ به غدًا في الصباح. من في القبر لم يعد يستطيع ذلك. وأنت ما زلت تستطيع.",
          proof: "Allah keeps firm those who believe with the firm word, in the life of this world and in the Hereafter.",
          proofAr: "يُثَبِّتُ ٱللَّهُ ٱلَّذِينَ ءَامَنُواْ بِٱلۡقَوۡلِ ٱلثَّابِتِ فِي ٱلۡحَيَوٰةِ ٱلدُّنۡيَا وَفِي ٱلۡأٓخِرَةِۖ",
          ref: "Surah Ibrahim (14:27). The Prophet ﷺ said it is about the questions in the grave (Sahih al-Bukhari 1369)",
          refAr: "سورة إبراهيم (١٤:٢٧). وقال النبيّ ﷺ إنها في سؤال القبر (صحيح البخاري ١٣٦٩)",
          strength: "The Quran, and a Sahih hadith that explains it",
          strengthAr: "القرآن الكريم، ومعه حديثٌ صحيحٌ يشرحها",
          note: "Read the verse once more. Allah makes the believers firm in this life first, and then in the next. So the small steps you take today are also a help for you there.",
          noteAr: "اقرأ الآية مرّةً أخرى. يثبّت الله المؤمنين في الدنيا أوّلًا، ثمّ في الآخرة. فالخطوات الصغيرة التي تمشيها اليوم عونٌ لك هناك أيضًا.",
          keys: ["which one will i be", "am i ready to die", "what if i died today", "how do i prepare for death", "i am scared of the grave", "i want to change", "where do i start",
                 "اي الرجلين اكون", "هل انا مستعد للموت", "لو مت اليوم", "كيف استعد للموت", "اخاف من القبر", "اريد ان اتغير", "من اين ابدا"]
        }
      ]
    }
  ],

  closing: "If this section made you afraid, that is not a bad thing, as long as it makes you do something. The Prophet ﷺ told his companions about the grave while they were alive, so that they would get ready.\n\nAnd do not lose hope. Allah is kinder to His servants than a mother is to her child (Sahih al-Bukhari 5999), and He accepts repentance until the soul reaches the throat (at-Tirmidhi 3537, graded Hasan by al-Albani). So begin with the one thing you chose.",
  closingAr: "إن أخافك هذا القسم فليس ذلك سيّئًا، ما دام يدفعك إلى العمل. حدّث النبيّ ﷺ أصحابه عن القبر وهم أحياء، حتى يستعدّوا.\n\nولا تفقد الأمل. فالله أرحم بعباده من الأمّ بولدها (صحيح البخاري ٥٩٩٩)، ويقبل التوبة ما لم تصل الروح إلى الحلق (جامع الترمذي ٣٥٣٧، وحسّنه الألباني). فابدأ بالشيء الواحد الذي اخترته."
};
