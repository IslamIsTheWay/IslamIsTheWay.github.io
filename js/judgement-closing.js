/* ============================================================
   STANDING ALONE — وقفتَ وحدك
   ============================================================
   The closing discussion at the end of the Day of Judgement
   page: that you will stand completely alone, what you actually
   arrive carrying, and then the two questions a reader is really
   asking when they reach the bottom of that page —

     "what do I do if I know I am on the wrong path?"
     "what do I do if I am on the right path and afraid of
      falling again?"

   TONE. A page about the Day of Judgement can very easily leave
   someone frightened and paralysed, and a frightened person
   does not reform — he avoids the subject. So the fear here is
   never the last word in any section. Every one of them ends
   with something specific that can be done tonight.

   THE DUAS ARE THE POINT OF THE SECOND HALF. The words the
   Prophet ﷺ said for protection and for staying firm stand on
   the page by themselves, not inside a paragraph. Each `dua`
   renders as its own highlighted card with when to say it and why.

   Every grading is stated, as everywhere else on this site. The
   two duas that are outside the two Sahihs say so on the card.
   ============================================================ */

const JUDGEMENT_CLOSING = {
  title: "In the end, you stand there alone",
  titleAr: "في النهاية تقف وحدك",

  lead: "Everything above happens to everyone. This part is about you.\n\nIt is easy to read about the waiting, the Scales and the Bridge, and to think of a big crowd with you somewhere in the middle of it. But the Quran also speaks about each person by himself. You come alone. And whatever you relied on in this life stays behind.",
  leadAr: "كلّ ما سبق يحدث للناس جميعًا. أمّا هذا الجزء فعنك أنت.\n\nمن السهل أن تقرأ عن الوقوف والميزان والصراط، وتتخيّل زحامًا كبيرًا وأنت في وسطه. لكنّ القرآن يتكلّم أيضًا عن كلّ واحدٍ وحده. ستأتي وحدك. وكلّ ما كنت تعتمد عليه في هذه الدنيا يبقى خلفك.",

  sections: [
    {
      id: "jc-alone",
      icon: "👤",
      title: "Three go with you to the grave, and two go home",
      titleAr: "يذهب معك إلى القبر ثلاثة، ويرجع اثنان",
      body: "The Prophet ﷺ said this in one sentence, and you have seen it yourself at every funeral.\n\nThree things follow a dead person: his family, his money and his deeds. Two go back home. One stays.\n\nThink of the people who will carry you one day. They will cry, and their tears will be real. Some of them will not sleep that night. Then they go home, because nobody can stay there with you. They can still pray for you and give charity for you. But what stays next to you in the grave is **what you did.**",
      bodyAr: "قالها النبيّ ﷺ في جملةٍ واحدة، وقد رأيتها أنت بعينك في كلّ جنازة.\n\nيتبع الميّتَ ثلاثة: أهله وماله وعمله. فيرجع اثنان إلى البيت، ويبقى واحد.\n\nفكّر في الناس الذين سيحملونك يومًا. سيبكون، ودموعهم صادقة. وبعضهم لن ينام تلك الليلة. ثمّ يرجعون إلى بيوتهم، لأنّ أحدًا لا يستطيع أن يبقى معك هناك. يستطيعون أن يدعوا لك، وأن يتصدّقوا عنك. لكنّ الذي يبقى بجانبك في القبر هو **ما عملته أنت.**",
      plain: "Most of us spend our whole life on the two that go home.\n\nAnd the money? The Prophet ﷺ once asked: “Which of you loves the money of his heirs more than his own money?” Nobody did, of course. Then he said: “His own money is what he sent ahead, and the money of his heirs is what he kept back” (al-Bukhari 6442).\n\n**What it means for you:** what you give today goes with you. What you keep will belong to somebody else.",
      plainAr: "أكثرنا يقضي عمره كلّه من أجل الاثنين اللذين يرجعان.\n\nوالمال؟ سأل النبيّ ﷺ مرّة: «أيّكم مال وارثه أحبّ إليه من ماله؟» والوارث من يأخذ مالك بعد موتك. فلم يكن فيهم أحدٌ كذلك طبعًا. فقال: «فإنّ ماله ما قدّم، ومال وارثه ما أخّر» (البخاري ٦٤٤٢).\n\n**ماذا يعني هذا لك؟** ما تعطيه اليوم يذهب معك. وما تحتفظ به سيصير لغيرك.",
      quote: {
        ar: "يَتْبَعُ الْمَيِّتَ ثَلَاثَةٌ، فَيَرْجِعُ اثْنَانِ وَيَبْقَى مَعَهُ وَاحِدٌ: يَتْبَعُهُ أَهْلُهُ وَمَالُهُ وَعَمَلُهُ، فَيَرْجِعُ أَهْلُهُ وَمَالُهُ، وَيَبْقَى عَمَلُهُ",
        en: "“Three follow the dead person, and two go back, and one stays with him. His family, his money and his deeds follow him. His family and his money go back, and his deeds stay.”",
        ref: "Sahih al-Bukhari 6514; Sahih Muslim 2960 — Anas ibn Malik", refAr: "صحيح البخاري ٦٥١٤؛ وصحيح مسلم ٢٩٦٠ — عن أنس بن مالك",
        strength: "Sahih — agreed upon (al-Bukhari and Muslim)", strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)"
      }
    },
    {
      id: "jc-fardan",
      icon: "🚶",
      title: "“You have come to Us alone, as We created you the first time”",
      titleAr: "﴿وَلَقَدۡ جِئۡتُمُونَا فُرَٰدَىٰ كَمَا خَلَقۡنَٰكُمۡ أَوَّلَ مَرَّةٖ﴾",
      body: "Read the verse slowly. It takes one thing after another away from you.\n\n**“Alone”**: nobody from your family stands next to you and speaks for you.\n\n**“As We created you the first time”**: you came into this world with nothing in your hands, and you come back to Him with nothing in your hands.\n\n**“You have left behind you what We gave you”**: the money, the house, the job, the famous name, the friends who were always on your side. All of it stays here.\n\nThis is one reason why that Day is frightening. A person looks around for the things that he always relied on, and they are not there.\n\nBut there is comfort in it too. Nobody can buy his way out with money or with a big name. And no good that you did is lost: “Whoever does good, even the weight of a tiny speck, will see it” (99:7). The account is completely fair.",
      bodyAr: "اقرأ الآية ببطء. فهي تأخذ منك الأشياء واحدًا بعد واحد.\n\n﴿فُرَٰدَىٰ﴾: لا يقف أحدٌ من أهلك بجانبك ليتكلّم عنك.\n\n﴿كَمَا خَلَقۡنَٰكُمۡ أَوَّلَ مَرَّةٖ﴾: جئتَ إلى هذه الدنيا وليس في يديك شيء، وترجع إليه وليس في يديك شيء.\n\n﴿وَتَرَكۡتُم مَّا خَوَّلۡنَٰكُمۡ وَرَآءَ ظُهُورِكُمۡۖ﴾: المال، والبيت، والوظيفة، والاسم المشهور، والأصدقاء الذين كانوا دائمًا في صفّك. كلّ هذا يبقى هنا.\n\nوهذا من أسباب الخوف في ذلك اليوم. ينظر الإنسان حوله باحثًا عمّا كان يعتمد عليه دائمًا، فلا يجده.\n\nلكن فيه راحةٌ أيضًا. لا يستطيع أحدٌ أن يشتري نجاته بمالٍ أو باسمٍ كبير. ولا يضيع خيرٌ عملته: ﴿فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرٗا يَرَهُۥ﴾ (الزلزلة: ٧). فالحساب عدلٌ تمامًا.",
      plain: "You come with nothing in your hands, and with nobody next to you.\n\n**What it means for you:** ask yourself what you rely on most. Your money? Your family? Your name? Enjoy them, and thank Allah for them. But get something ready that can stand next to you on that Day: your prayer, your honesty, the good that you did for people.",
      plainAr: "تأتي وليس في يديك شيء، وليس بجانبك أحد.\n\n**ماذا يعني هذا لك؟** اسأل نفسك: على ماذا أعتمد أكثر؟ على مالي؟ على أهلي؟ على اسمي؟ افرح بهم، واشكر الله عليهم. لكن جهّز شيئًا يستطيع أن يقف بجانبك في ذلك اليوم: صلاتك، وصدقك، والخير الذي فعلته للناس.",
      quote: {
        ar: "وَلَقَدۡ جِئۡتُمُونَا فُرَٰدَىٰ كَمَا خَلَقۡنَٰكُمۡ أَوَّلَ مَرَّةٖ وَتَرَكۡتُم مَّا خَوَّلۡنَٰكُمۡ وَرَآءَ ظُهُورِكُمۡۖ",
        en: "“You have come to Us alone, as We created you the first time, and you have left behind you what We gave you.”",
        ref: "Surah Al-An'am (6:94); see also Surah Maryam (19:95)", refAr: "سورة الأنعام (٦:٩٤)؛ وانظر أيضًا سورة مريم (١٩:٩٥)",
        strength: "Quran", strengthAr: "قرآن"
      }
    },
    {
      id: "jc-what-asked",
      icon: "❓",
      title: "What will you be asked about?",
      titleAr: "عن ماذا ستُسأل؟",
      body: "It helps to know the questions before the exam. And these questions are not about big achievements. They are about the ordinary things that you have, and what you did with them.\n\nThe Prophet ﷺ said that nobody's feet will move on that Day until he is asked about four things. **His life**, and how he spent it. **What he knew**, and what he did with it. **His money**, where he got it and what he spent it on. And **his body**, and what he wore it out for.\n\nLook at what is not on the list. Nobody asks how famous you were, how many followers you had, or how big your house was. The questions are about your time, what you know, your money and your health. Almost everyone who reads this has some of all four today.\n\nAnd look at the money: there are two questions about it, where it came from and where it went. So it is not enough to give a lot to the poor. The money must also be halal. “Allah is good, and He accepts only what is good” (Muslim 1015).",
      bodyAr: "من المفيد أن تعرف الأسئلة قبل الامتحان. وهذه الأسئلة ليست عن إنجازاتٍ كبيرة. إنّها عن الأشياء العاديّة التي عندك، وماذا فعلت بها.\n\nقال النبيّ ﷺ إنّ قدمَي العبد لا تتحرّكان من مكانهما في ذلك اليوم حتى يُسأل عن أربعة أشياء. **عمره**، كيف قضاه. **وعلمه**، ماذا فعل به. **وماله**، من أين جاء به وفيمَ أنفقه. **وجسمه**، فيمَ أتعبه.\n\nانظر إلى ما ليس في القائمة. لا أحد يسألك كم كنت مشهورًا، ولا كم كان عدد متابعيك، ولا كم كان بيتك كبيرًا. الأسئلة عن وقتك، وما تعرفه، ومالك، وصحّتك. وكلّ من يقرأ هذا تقريبًا عنده اليوم شيءٌ من هذه الأربعة.\n\nوانظر إلى المال: فيه سؤالان، من أين جاء، وأين ذهب. فلا يكفي أن تعطي الفقراء كثيرًا. بل يجب أن يكون المال نفسه حلالًا: «إنّ الله طيّبٌ لا يقبل إلّا طيّبًا» (مسلم ١٠١٥).",
      plain: "Four questions: your time, what you know, your money, your body.\n\n**What it means for you:** take one of them tonight. Open your phone, for example, and look at how many hours you spent on it this week. Those hours are part of the first question.",
      plainAr: "أربعة أسئلة: وقتك، وما تعرفه، ومالك، وجسمك.\n\n**ماذا يعني هذا لك؟** خذ واحدًا منها الليلة. افتح هاتفك مثلًا، وانظر كم ساعةً قضيتها عليه هذا الأسبوع. فهذه الساعات جزءٌ من السؤال الأوّل.",
      quote: {
        ar: "لَا تَزُولُ قَدَمَا عَبْدٍ يَوْمَ الْقِيَامَةِ حَتَّى يُسْأَلَ عَنْ عُمْرِهِ فِيمَا أَفْنَاهُ، وَعَنْ عِلْمِهِ فِيمَا فَعَلَ، وَعَنْ مَالِهِ مِنْ أَيْنَ اكْتَسَبَهُ وَفِيمَا أَنْفَقَهُ، وَعَنْ جِسْمِهِ فِيمَا أَبْلَاهُ",
        en: "“The feet of a servant will not move on the Day of Resurrection until he is asked about his life and how he spent it, about his knowledge and what he did with it, about his money, where he earned it and what he spent it on, and about his body and what he wore it out for.”",
        ref: "Jami' at-Tirmidhi 2417 — Abu Barzah al-Aslami", refAr: "جامع الترمذي ٢٤١٧ — عن أبي برزة الأسلمي",
        strength: "Outside the two Sahihs — graded Sahih by al-Albani", strengthAr: "خارج الصحيحين — صحّحه الألباني"
      }
    },
    {
      id: "jc-wrong-path",
      icon: "🔦",
      title: "If you know that you are on the wrong road",
      titleAr: "إن كنت تعرف أنّك على طريقٍ خطأ",
      body: "Then this part is for you. And first something that you may not expect: **it is a good sign that this worries you.** A dead heart feels nothing when it reads a page like this. Yours does.\n\nSo what now? It is less than you think. You do not have to become a new person tonight. You have to turn around. The scholar an-Nawawi wrote that turning back to Allah needs three things: **stop the sin, be sorry for it, and decide not to go back to it.** And if you took something from a person, there is a fourth: give it back, or ask him to forgive you.\n\nYou do not have to tell anybody. Nobody stands between you and Allah, so you speak to Him yourself. And if Allah has hidden your sin from people, keep it hidden too (al-Bukhari 6069).\n\nIs your sin too big? The verse below says that Allah forgives **all** sins. And the Prophet ﷺ told us about a man who had killed ninety-nine people, and then one more. He wanted to turn back. He set out for a town where good people lived, and he died on the way. He never got there. **And still he was forgiven**, because he had turned in the right direction.\n\nHow long does the door stay open? Until the soul reaches the throat, at the moment of death (at-Tirmidhi 3537), or until the sun rises from the west (Muslim 2703). You are reading this, so it is still open for you. But nobody knows his last day, so do not wait.",
      bodyAr: "فهذا الجزء لك أنت. وأوّلًا شيءٌ قد لا تتوقّعه: **قلقك من هذا علامةٌ حسنة.** القلب الميّت لا يشعر بشيءٍ حين يقرأ صفحةً كهذه. وقلبك يشعر.\n\nفماذا الآن؟ الأمر أقلّ ممّا تظنّ. ليس عليك أن تصير إنسانًا جديدًا الليلة. عليك أن ترجع. كتب العالِم النوويّ أنّ التوبة تحتاج إلى ثلاثة أشياء: **أن تترك الذنب، وأن تندم عليه، وأن تقرّر ألّا ترجع إليه.** وإن كنت أخذت شيئًا من إنسان فهناك شيءٌ رابع: أن تردّه إليه، أو تطلب منه أن يسامحك.\n\nوليس عليك أن تخبر أحدًا. لا أحد يقف بينك وبين الله، فأنت تكلّمه بنفسك. وإذا ستر الله ذنبك عن الناس، فاستره أنت أيضًا (البخاري ٦٠٦٩).\n\nهل ذنبك كبيرٌ جدًّا؟ الآية التي ستقرؤها بعد قليلٍ تقول إنّ الله يغفر الذنوب **جميعًا**. وأخبرنا النبيّ ﷺ عن رجلٍ قتل تسعةً وتسعين إنسانًا، ثمّ قتل واحدًا آخر. وأراد أن يتوب. فخرج إلى بلدٍ يعيش فيه ناسٌ صالحون، ومات في الطريق. لم يصل. **ومع ذلك غُفر له**، لأنّه كان قد اتّجه إلى الطريق الصحيح.\n\nإلى متى يبقى الباب مفتوحًا؟ إلى أن تصل الروح إلى الحلق عند الموت (الترمذي ٣٥٣٧)، أو إلى أن تطلع الشمس من مغربها (مسلم ٢٧٠٣). وأنت تقرأ هذا الآن، فالباب ما زال مفتوحًا لك. لكن لا أحد يعرف آخر يومٍ له، فلا تنتظر.",
      plain: "Do not wait until you feel like a better person. Turn back first, and then you become better.\n\n**What it means for you:** say the words below now. They take one minute. Then take one step away from that sin tonight: delete the number, block the page, leave the group, throw it away.",
      plainAr: "لا تنتظر حتى تشعر بأنّك صرت أحسن. ارجع أوّلًا، ثمّ تصير أحسن.\n\n**ماذا يعني هذا لك؟** قل الآن الكلمات التي في الأسفل. تأخذ دقيقةً واحدة. ثمّ ابتعد الليلة عن ذلك الذنب خطوةً واحدة: امسح الرقم، أو احظر الصفحة، أو اخرج من المجموعة، أو ارمه.",
      quote: {
        ar: "قُلۡ يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ",
        en: "“Say: O My servants who have gone too far against themselves, do not lose hope in the mercy of Allah. Allah forgives all sins.”",
        ref: "Surah Az-Zumar (39:53). The man who had killed a hundred: Sahih al-Bukhari 3470; Sahih Muslim 2766 — Abu Sa'id al-Khudri. The conditions: an-Nawawi, Riyad as-Salihin, Chapter on Repentance", refAr: "سورة الزمر (٣٩:٥٣). وقصّة الرجل الذي قتل مئة: صحيح البخاري ٣٤٧٠؛ وصحيح مسلم ٢٧٦٦ — عن أبي سعيد الخدري. وشروط التوبة: النووي، رياض الصالحين، باب التوبة",
        strength: "Quran; and the story is Sahih, agreed upon", strengthAr: "قرآن؛ والقصّة صحيحة، متّفقٌ عليها"
      },
      dua: {
        ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        en: "“O Allah, You are my Lord. There is no god but You. You created me, and I am Your servant. I keep my promise to You, and I trust Your promise, as well as I can. Protect me from the bad things that I did. I admit that every blessing I have is from You, and I admit my sin. So forgive me, because nobody forgives sins but You.”",
        when: "The Prophet ﷺ called these words the master of asking for forgiveness (in Arabic: Sayyid al-Istighfar). Whoever says them in the day, sure of them, and dies before the evening, is one of the people of Paradise. And whoever says them at night, sure of them, and dies before the morning, is one of the people of Paradise. Notice that there is not one excuse in them. You say: I did it. And then you ask. Say them every morning and every evening.",
        whenAr: "سمّى النبيّ ﷺ هذه الكلمات «سيّد الاستغفار»، أي أفضل ما تطلب به المغفرة. من قالها في النهار وهو موقنٌ بها، أي متأكّدٌ منها، ومات قبل المساء، فهو من أهل الجنّة. ومن قالها في الليل وهو موقنٌ بها، ومات قبل الصباح، فهو من أهل الجنّة. ولاحظ أنّه ليس فيها عذرٌ واحد. تقول: أنا فعلتُ. ثمّ تطلب. فقلها كلّ صباحٍ وكلّ مساء.",
        ref: "Sahih al-Bukhari 6306 — Shaddad ibn Aws", refAr: "صحيح البخاري ٦٣٠٦ — عن شدّاد بن أوس",
        strength: "Sahih — narrated by al-Bukhari", strengthAr: "صحيح — رواه البخاري"
      }
    },
    {
      id: "jc-afraid",
      icon: "🕯️",
      title: "If you are on the right road, but afraid that you will fall again",
      titleAr: "إن كنت على الطريق الصحيح، لكنّك تخاف أن تقع مرّةً أخرى",
      body: "Many people leave a sin, and then they live with a worry: what if I go back to it? **This fear is not a weakness. The best people had it.**\n\nUmm Salamah رضي الله عنها, the wife of the Prophet ﷺ, said that there were words he said more than any others when he was with her: “O Turner of the hearts, keep my heart firm on Your religion.” She asked him why he said them so often. He ﷺ said: “Umm Salamah, there is no human being whose heart is not between two of the fingers of Allah. Whoever He wills, He keeps straight, and whoever He wills, He lets go astray.”\n\nAnd think of Umar رضي الله عنه. The Prophet ﷺ told him that when Shaytan meets him on a road, Shaytan takes another road (al-Bukhari 3294). And still Umar once asked Hudhayfah, who knew the names of the hypocrites: “I ask you by Allah, am I one of them?” Hudhayfah said: “No. And after you I will not say this about anybody.” (al-Bazzar 2885; Ibn Hajar called it Sahih)\n\nOften it is not the one who is afraid who falls. It is the one who was sure of himself and stopped being careful.\n\nSo keep that fear, and put four things next to it. **One:** pray with other people when you can. The wolf only eats the sheep that is far from the others (Abu Dawud 547). **Two:** choose friends who pull you up. “A man follows the religion of his close friend” (Abu Dawud 4833). **Three:** do one small good thing every day, and do not stop. **Four:** say the words below.",
      bodyAr: "كثيرٌ من الناس يتركون ذنبًا، ثمّ يعيشون في قلق: ماذا لو رجعتُ إليه؟ **هذا الخوف ليس ضعفًا. كان عند أفضل الناس.**\n\nقالت أمّ سلمة رضي الله عنها، زوجة النبيّ ﷺ، إنّ أكثر ما كان يدعو به حين يكون عندها: «يا مقلّب القلوب، ثبّت قلبي على دينك». فسألته لماذا يكثر منه. فقال ﷺ: «يا أمّ سلمة، إنّه ليس آدميٌّ إلّا وقلبه بين أصبعين من أصابع الله، فمن شاء أقام، ومن شاء أزاغ». أقام أي أبقاه على الطريق، وأزاغ أي أماله عنه.\n\nوفكّر في عمر رضي الله عنه. أخبره النبيّ ﷺ أنّ الشيطان إذا لقيه في طريقٍ أخذ طريقًا آخر (البخاري ٣٢٩٤). ومع ذلك سأل عمر مرّةً حذيفة، وكان حذيفة يعرف أسماء المنافقين: «نشدتك بالله، أنا منهم؟» فقال حذيفة: «لا، ولا أبرّئ أحدًا بعدك»، أي لن أقول هذا عن أحدٍ بعدك (البزّار ٢٨٨٥، وصحّحه ابن حجر).\n\nوكثيرًا ما يكون الذي يقع ليس هو الخائف. بل هو الذي كان واثقًا من نفسه فترك الحذر.\n\nفاحتفظ بهذا الخوف، وضع بجانبه أربعة أشياء. **الأوّل:** صلِّ مع الناس حين تستطيع. فالذئب لا يأكل إلّا الشاة البعيدة عن غيرها (أبو داود ٥٤٧). **الثاني:** اختر أصدقاء يرفعونك. «الرجل على دين خليله» (أبو داود ٤٨٣٣)، والخليل هو الصديق القريب. **الثالث:** اعمل كلّ يومٍ خيرًا صغيرًا، ولا تقطعه. **الرابع:** قل الكلمات التي في الأسفل.",
      plain: "The Quran praises people who do good and whose hearts are still afraid (23:60). Aishah رضي الله عنها asked the Prophet ﷺ: are they people who drink wine and steal? He said no. They fast and pray and give charity, and they are afraid that it will not be accepted from them (at-Tirmidhi 3175).\n\n**What it means for you:** do not say “I am afraid, so something must be wrong with my faith.” Say the words below, and go on.",
      plainAr: "مدح القرآن ناسًا يعملون الخير وقلوبهم ما زالت خائفة: ﴿يُؤۡتُونَ مَآ ءَاتَواْ وَّقُلُوبُهُمۡ وَجِلَةٌ﴾ (المؤمنون: ٦٠). وسألت عائشة رضي الله عنها النبيّ ﷺ: هل هم الذين يشربون الخمر ويسرقون؟ فقال: لا. إنّهم يصومون ويصلّون ويتصدّقون، ويخافون ألّا يُقبل منهم (الترمذي ٣١٧٥).\n\n**ماذا يعني هذا لك؟** لا تقل: «أنا خائف، إذن في إيماني خلل». قل الكلمات التي في الأسفل، وأكمل طريقك.",
      dua: {
        ar: "يَا مُقَلِّبَ الْقُلُوبِ، ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
        en: "“O Turner of the hearts, keep my heart firm on Your religion.”",
        when: "Say it when the fear comes. And say it on the good days too, so that your tongue already knows it.",
        whenAr: "قلها حين يأتي الخوف. وقلها في الأيّام الجميلة أيضًا، حتى يعرفها لسانك من قبل.",
        ref: "Jami' at-Tirmidhi 3522 — Umm Salamah; and 2140 — Anas", refAr: "جامع الترمذي ٣٥٢٢ — عن أمّ سلمة؛ و٢١٤٠ — عن أنس",
        strength: "Outside the two Sahihs — both graded Sahih by al-Albani", strengthAr: "خارج الصحيحين — صحّحهما الألباني"
      },
      quote: {
        ar: "رَبَّنَا لَا تُزِغۡ قُلُوبَنَا بَعۡدَ إِذۡ هَدَيۡتَنَا وَهَبۡ لَنَا مِن لَّدُنكَ رَحۡمَةًۚ إِنَّكَ أَنتَ ٱلۡوَهَّابُ",
        en: "“Our Lord, do not let our hearts turn away after You have guided us, and give us mercy from You. You are the One who gives and gives.”",
        ref: "Surah Aal-Imran (3:8) — the people who say it are “firm in knowledge” (3:7), and still they ask for this", refAr: "سورة آل عمران (٣:٨) — والذين يقولونها هم الراسخون في العلم (٣:٧)، ومع ذلك يطلبون هذا",
        strength: "Quran", strengthAr: "قرآن"
      }
    },
    {
      id: "jc-tonight",
      icon: "🌙",
      title: "What to do tonight",
      titleAr: "ماذا تفعل الليلة؟",
      body: "A page like this is no use if it only leaves you with a feeling. So here is what you can really do before you sleep.\n\n**1. Pray the next prayer.** Do not say: from tomorrow I will pray all of them. Pray the next one, even if you have not prayed for years.\n\n**2. Say Sayyid al-Istighfar once.** These are the words a little further up. Mean it when you say: I admit my sin.\n\n**3. Think of the one thing that you would not like to be asked about, and stop it.** You know what it is.\n\n**4. Give one person what you owe him:** his money, or a “sorry”.\n\n**5. Choose one small good deed, and do it every day.**\n\n**6. When the fear comes, say:** “O Turner of the hearts, keep my heart firm on Your religion.”\n\nAnd then sleep in peace. You do not have to arrive tonight. You only have to be on the way. The man who had killed a hundred people did not arrive either, and he was forgiven, because he had turned around.",
      bodyAr: "لا فائدة من صفحةٍ كهذه إن تركت فيك شعورًا فقط. فهذا ما تستطيع أن تفعله حقًّا قبل أن تنام.\n\n**١. صلِّ الصلاة القادمة.** لا تقل: من الغد سأصلّي كلّ الصلوات. صلِّ القادمة، حتى لو لم تصلِّ منذ سنوات.\n\n**٢. قل سيّد الاستغفار مرّةً واحدة.** وهو الكلمات التي في الأعلى قليلًا. واقصد ما تقوله حين تقول: أعترف بذنبي.\n\n**٣. فكّر في الشيء الواحد الذي لا تحبّ أن تُسأل عنه، واتركه.** أنت تعرفه.\n\n**٤. أعطِ إنسانًا واحدًا حقّه عندك:** ماله، أو كلمة «آسف».\n\n**٥. اختر خيرًا صغيرًا، وافعله كلّ يوم.**\n\n**٦. وحين يأتي الخوف قل:** «يا مقلّب القلوب، ثبّت قلبي على دينك».\n\nثمّ نَم مطمئنًّا. ليس عليك أن تصل الليلة. عليك فقط أن تكون في الطريق. والرجل الذي قتل مئة إنسانٍ لم يصل هو أيضًا، وغُفر له لأنّه كان قد رجع.",
      plain: "**What it means for you:** is six too many? Choose the easiest one. But do it tonight, not tomorrow.",
      plainAr: "**ماذا يعني هذا لك؟** هل الستّة كثيرة؟ اختر أسهلها. لكن افعله الليلة، لا غدًا.",
      quote: {
        ar: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",
        en: "“The deeds that Allah loves most are the ones that go on, even if they are small.”",
        ref: "Sahih al-Bukhari 6464; Sahih Muslim 783 — Aishah", refAr: "صحيح البخاري ٦٤٦٤؛ وصحيح مسلم ٧٨٣ — عن عائشة",
        strength: "Sahih — agreed upon (al-Bukhari and Muslim)", strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)"
      },
      dua: {
        ar: "اللَّهُمَّ حَاسِبْنِي حِسَابًا يَسِيرًا",
        en: "“O Allah, give me an easy account.”",
        when: "Aishah رضي الله عنها said that she heard the Prophet ﷺ say this in one of his prayers. She asked him what an easy account is. He said: “That Allah looks into his book and lets it pass. Whoever is questioned about every detail that Day, Aishah, is ruined.” The words are so short that you can learn them in a minute.",
        whenAr: "قالت عائشة رضي الله عنها إنّها سمعت النبيّ ﷺ يقول هذا في بعض صلاته. فسألته: ما الحساب اليسير؟ قال: «أن ينظر في كتابه فيتجاوز عنه، إنّه من نوقش الحساب يومئذٍ يا عائشة هلك»، أي ينظر الله في كتابه ثمّ يعفو عنه. والكلمات قصيرةٌ جدًّا، فتستطيع أن تحفظها في دقيقة.",
        /* Kept SHORT and in the canonical wording on purpose. These two lines
           render as plain spans that AR_PARTS translates by regex, so a long
           free-form sentence comes out half-Arabic — which is exactly what
           happened here before ("The supplication is خارج الصحيحين — رواه A…").
           Anything that needs more explanation belongs in `when`, which has a
           proper Arabic twin. */
        ref: "Musnad Ahmad 24215 — Aishah", refAr: "مسند أحمد ٢٤٢١٥ — عن عائشة",
        strength: "Outside the two Sahihs. Al-Albani said that its chain is good. Al-Arna'ut accepted the answer to Aishah as Sahih, but not the words of the dua itself", strengthAr: "خارج الصحيحين. قال الألباني: إسناده جيّد. أمّا الأرناؤوط فصحّح الجواب لعائشة، ولم يقبل كلمات الدعاء نفسها"
      }
    }
  ],

  close: "You will stand there alone. But you are not alone today. And today you can still change something.",
  closeAr: "ستقف هناك وحدك. لكنّك اليوم لست وحدك. واليوم ما زلت تستطيع أن تغيّر شيئًا.",

  note: "This part is a reminder from the Quran and the hadith, and each hadith says how strong it is. It is not a fatwa, and it does not judge anybody. If something here is too heavy for you, talk to an imam or a scholar whom you trust. And if you are thinking about hurting yourself, tell someone today.",
  noteAr: "هذا الجزء تذكيرٌ من القرآن والحديث، ومع كلّ حديثٍ درجته. وهو ليس فتوى، ولا يحكم على أحد. فإن كان فيه شيءٌ ثقيلٌ عليك، فتكلّم مع إمامٍ أو عالِمٍ تثق به. وإن كنت تفكّر في أن تؤذي نفسك، فأخبر أحدًا اليوم."
};
