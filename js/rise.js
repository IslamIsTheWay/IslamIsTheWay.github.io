/* ============================================================
   THE_RISE — أنعود؟
   ------------------------------------------------------------
   Will this ummah rise again after the state it is in?

   This exists because the owner asked for it in almost these
   words: people have lost hope after everything that has
   happened, and they half-remember a hadith about the ummah
   coming back — and about rising, then falling again, and then
   the end. He is remembering real narrations, and the answer is
   yes, but the evidence has to be sorted carefully.

   WHY THIS SUBJECT NEEDS MORE DISCIPLINE THAN ANY OTHER ON THE
   SITE. Nothing attracts fabricated material like prophecy about
   the future of the ummah, because it is where hope and politics
   meet. So the arc below is built, deliberately, on what is
   AGREED UPON wherever such a text exists:

     the diagnosis        Abu Dawud — outside the two Sahihs
     the standing promise al-Bukhari 3116 — agreed upon
     the group that holds Sahih Muslim — Jabir
     the shape of history al-Bukhari 3606 — agreed upon
     what to do in it     the same hadith, same breath
     the promised return  Musnad Ahmad — outside the two Sahihs
     the peak, then down  al-Bukhari 2222 + Sahih Muslim

   Only ONE link in the chain rests on a narration outside the
   two Sahihs and that link is the one people most want to hear,
   so it is marked hardest of all. The hope on this page does not
   depend on it: blocks 2, 3 and 4 are agreed upon on their own.

   ON THE MAHDI. Deliberately not built into the argument. The
   narrations are outside the two Sahihs, the field is full of
   forgery and of people who have claimed the title, and the
   owner's readers do not need another thing to wait for. It is
   mentioned once, honestly, in the notEstablished block.

   RENDERED ON TWO PAGES — golden.html (after the mirror, because
   that page is about a rise that already happened) and
   judgement.html (before the signs, because that page is about
   how it ends). Same data, one file, so they cannot drift.
   ============================================================ */

const THE_RISE = {
  title: "Will we rise again? What was really promised",
  titleAr: "هل نعود؟ ماذا وُعدنا حقًّا",

  lead: "Many people have lost hope, and they half remember a hadith that says this ummah will come back. Such hadiths exist. Here is all of it in order, and beside each hadith it says how strong it is: where we are now, what was promised, what comes after the return, and what you can do tonight.",
  leadAr: "كثيرٌ من الناس فقدوا الأمل، ويتذكّرون نصف حديثٍ يقول إنّ هذه الأمّة ستعود. وهذه الأحاديث موجودة. وهنا الأمر كلُّه بالترتيب، وبجانب كلّ حديثٍ مكتوبٌ كم هو قويّ: أين نحن الآن، وماذا وُعدنا، وماذا يأتي بعد العودة، وماذا تستطيع أن تفعل الليلة.",

  /* Hard words, explained plainly. Asked for directly: a reader in
     Arabic may not know أعور or غثاء any more than an English reader
     knows what "froth of a torrent" is doing in a hadith. */
  words: [
    { w: "غُثَاء", t: "ghutha'", en: "What a flood carries on top of the water: leaves, little sticks, foam. It moves fast, it covers a lot of ground, and it weighs nothing. That is the whole picture. Not few, and not small. WITHOUT WEIGHT.", ar: "ما يحمله السيل فوق الماء: ورقٌ وأعوادٌ صغيرةٌ ورغوة. يتحرّك بسرعة، ويغطّي أرضًا واسعة، ولا يزن شيئًا. وهذه هي الصورة كلُّها. لا قليلون، ولا صغار. **بلا وزن**." },
    { w: "الوَهَن", t: "al-wahn", en: "Weakness. But the Prophet ﷺ did not leave us to guess. They asked him, and he said what it is: love of this world, and hatred of death.", ar: "الضعف. لكنّ النبيّ ﷺ لم يتركنا نخمّن. سألوه، فقال ما هو: **حبُّ الدنيا وكراهيةُ الموت**." },
    { w: "دَخَن", t: "dakhan", en: "Smoke, like the smoke of a fire that does not burn clean. It is said of something good that has something else mixed into it. It works, but it is not pure.", ar: "الدخان، كدخان نارٍ لا تحترق نظيفة. ويُقال عن خيرٍ اختلط به شيءٌ آخر. إنه يعمل، لكنه ليس صافيًا." },
    { w: "الطَّائِفَة", t: "at-ta'ifah", en: "A group, a part of something. Not the whole ummah. The promise is about a PART of it that never lets go. It does not say that everyone will be right at the same time.", ar: "جماعة، أي جزءٌ من الشيء. لا الأمّة كلُّها. فالوعد عن **جزءٍ** منها لا يترك الحقّ أبدًا. ولا يقول إنّ الجميع سيكونون على الحقّ في وقتٍ واحد." },
    { w: "مُلْكًا عَاضًّا", t: "mulkan 'addan", en: "In English: “biting kingship”. A rule that takes hold and does not let go, the way teeth bite. It goes from father to son, and nobody is asked.", ar: "من العضّ. حكمٌ يُمسك ولا يترك، كما تعضّ الأسنان. ينتقل من الأب إلى الابن، ولا يُسأل أحد." },
    { w: "مُلْكًا جَبْرِيَّة", t: "mulkan jabriyyah", en: "Rule by force. It comes from jabr, which means forcing. A government that does not even say any more that the people agreed to it.", ar: "حكمٌ بالقوّة. من الجَبْر، أي الإجبار. حكمٌ لم يعد يقول حتى إنّ الناس وافقوا عليه." },
    { w: "أَعْوَر", t: "a'war", en: "Blind in ONE eye, not in both. The word is for someone who has lost the sight of one eye while the other still sees. That is why this fault of the Dajjal already answers him: he claims to be your Lord, and he cannot heal his own eye.", ar: "الأعمى في عينٍ **واحدة**، لا في الاثنتين. تُقال لمن فقد بصر عينٍ والأخرى ما زالت ترى. ولهذا فإنّ هذا العيب في الدجّال يردّ عليه وحده: يقول إنه ربُّك، ولا يستطيع أن يشفي عينه." }
  ],

  blocks: [
    {
      id: "rise-where",
      h: "1 · First: where are we now? He ﷺ described it exactly",
      hAr: "١ · أوّلًا: أين نحن الآن؟ لقد وصفه ﷺ بالضبط",
      en: "Begin with what is wrong, because hope that is built on pretending is not hope.\n\nThawban رضي الله عنه said that the Prophet ﷺ told them: soon the nations will call one another against you, the way people at a meal call each other to the dish. Someone asked: will that be because we are few on that day? He said: no, you will be MANY on that day. But you will be like the foam on a flood.\n\nStop here. He took the excuse away before anyone could use it. The number was never going to be the problem. There are almost two billion Muslims, and the hadith says that this is not what is missing.\n\nThen he said that Allah will take the fear of you out of your enemy's heart, and put WAHN into your hearts. They asked him what wahn is, and he answered clearly: love of this world, and hatred of death.\n\nSo that is what is wrong, and it is INSIDE us. Not a plot, not the weapons, not the borders. Two things in a heart.",
      ar: "ابدأ بما هو خطأ، لأنّ الأمل الذي يُبنى على التظاهر ليس أملًا.\n\nروى ثوبان رضي الله عنه أنّ النبيّ ﷺ قال: **يُوشِكُ الْأُمَمُ أَنْ تَدَاعَى عَلَيْكُمْ كَمَا تَدَاعَى الْأَكَلَةُ إِلَى قَصْعَتِهَا**. أي ستنادي الأمم بعضها بعضًا عليكم، كما ينادي الناس بعضهم بعضًا إلى طبق الطعام. فسأل رجل: هل يكون ذلك لأننا قليلون يومها؟ قال: **بَلْ أَنْتُمْ يَوْمَئِذٍ كَثِيرٌ، وَلَكِنَّكُمْ غُثَاءٌ كَغُثَاءِ السَّيْلِ**.\n\nقف هنا. لقد أخذ العذر قبل أن يستعمله أحد. فلم يكن العدد هو المشكلة أبدًا. المسلمون نحو ملياري إنسان، والحديث يقول إنّ هذا ليس هو الناقص.\n\nثم قال: **وَلَيَنْزِعَنَّ اللَّهُ مِنْ صُدُورِ عَدُوِّكُمُ الْمَهَابَةَ مِنْكُمْ، وَلَيَقْذِفَنَّ اللَّهُ فِي قُلُوبِكُمُ الْوَهَنَ**. أي يأخذ الله الخوف منكم من قلب عدوّكم، ويضع الوهن في قلوبكم. فسألوه ما هو الوهن، فأجاب بوضوح: **حُبُّ الدُّنْيَا وَكَرَاهِيَةُ الْمَوْتِ**.\n\nفهذا هو الخطأ، وهو **في داخلنا**. ليس مؤامرة، ولا السلاح، ولا الحدود. شيئان في قلب.",
      quote: "بَلْ أَنْتُمْ يَوْمَئِذٍ كَثِيرٌ، وَلَكِنَّكُمْ غُثَاءٌ كَغُثَاءِ السَّيْلِ",
      ref: "Sunan Abi Dawud 4297 — from Thawban. Outside the two Sahihs; graded sahih by al-Albani",
      refAr: "سنن أبي داود ٤٢٩٧ — عن ثوبان. خارج الصحيحين، صحّحه الألبانيّ",
      strength: "hadith",
      plain: "In plain words: he said that a day would come when all the others turn on this ummah together. Someone asked if that would be because we are few.\n\nHe said: no, you will be MANY. But you will be like the foam on a flood. It covers a lot, and it weighs nothing.\n\nThen he said that your enemy will no longer fear you, and that something called wahn will be put into your hearts. They asked what it is. He said: to love this world and to hate death.\n\nSo the problem is not that there are too few of us. He said so himself.",
      plainAr: "بكلامٍ بسيط: قال إنّ يومًا سيأتي تجتمع فيه الأمم الأخرى على هذه الأمّة. فسأله رجل: هل لأننا قليلون؟\n\nفقال: لا، ستكونون **كثيرين**. لكنكم ستكونون كالرغوة على السيل. تغطّي كثيرًا، ولا تزن شيئًا.\n\nثم قال إنّ عدوّكم لن يخاف منكم، وإنّ شيئًا اسمه الوهن سيوضع في قلوبكم. فسألوه ما هو. فقال: حبُّ الدنيا وكراهية الموت.\n\nفليست المشكلة أنّ عددنا قليل. لقد قال ذلك بنفسه."
    },
    {
      id: "rise-promise",
      h: "2 · The promise that has never been broken, from both al-Bukhari and Muslim",
      hAr: "٢ · الوعد الذي لم ينقطع أبدًا، وهو في البخاريّ ومسلم معًا",
      en: "Now the other side. And notice how strong it is: it is in Sahih al-Bukhari and in Sahih Muslim, both.\n\nHe ﷺ said: this ummah will remain victorious over those who oppose it, until the command of Allah comes, AND THEY WILL STILL BE VICTORIOUS.\n\nRead the last words again. The promise is not that we win one day. It is that this ummah is still standing when the command of Allah comes. The Quran tells of one people after another who refused their prophet and were destroyed. This ummah was told the opposite, in the two books that were checked more strictly than any other.\n\nSo this is not about being cheerful. If someone says that this ummah is finished, he has no text for it. And there is a text against him, in both of the two Sahihs.",
      ar: "والآن الجهة الأخرى. وانتبه كم هو قويّ: هو في صحيح البخاريّ وصحيح مسلم، الاثنين.\n\nقال ﷺ: **وَلَا تَزَالُ هَذِهِ الْأُمَّةُ ظَاهِرِينَ عَلَى مَنْ خَالَفَهُمْ حَتَّى يَأْتِيَ أَمْرُ اللَّهِ وَهُمْ ظَاهِرُونَ**. أي ستبقى هذه الأمّة منتصرةً على من يخالفها، حتى يأتي أمر الله **وهي ما زالت منتصرة**.\n\nاقرأ الكلمات الأخيرة مرّةً أخرى. ليس الوعد أننا سننتصر يومًا. الوعد أنّ هذه الأمّة ما زالت قائمةً حين يأتي أمر الله. والقرآن يحكي عن قومٍ بعد قومٍ كذّبوا نبيّهم فأُهلكوا. وهذه الأمّة قيل لها العكس، في الكتابين اللذين فُحصا أشدّ من أيّ كتابٍ آخر.\n\nفليس هذا مجرّد تفاؤل. من يقول إنّ هذه الأمّة انتهت ليس عنده نصٌّ على ذلك. وهناك نصٌّ ضدّه، في الصحيحين معًا.",
      quote: "وَلَا تَزَالُ هَذِهِ الْأُمَّةُ ظَاهِرِينَ عَلَى مَنْ خَالَفَهُمْ حَتَّى يَأْتِيَ أَمْرُ اللَّهِ وَهُمْ ظَاهِرُونَ",
      ref: "Sahih al-Bukhari 3116 and Sahih Muslim 1037 — from Mu'awiyah ibn Abi Sufyan. Sahih, agreed upon",
      refAr: "صحيح البخاريّ ٣١١٦ وصحيح مسلم ١٠٣٧ — عن معاوية بن أبي سفيان. صحيح، متّفقٌ عليه",
      strength: "hadith",
      plain: "In plain words: this is in al-Bukhari AND in Muslim, and nothing is stronger than that.\n\nHe said that this ummah will go on winning against those who oppose it until the command of Allah comes, and that it will STILL be winning when it comes.\n\nThe end of the sentence is what matters. It does not say that we win one day. It says that we are still here at the end.\n\nThe Quran tells of peoples who refused their prophet and were destroyed. This ummah was told that it will not be. So to say that it is finished is a claim with nothing behind it, and a hadith of the strongest kind against it.",
      plainAr: "بكلامٍ بسيط: هذا في البخاريّ **وفي مسلم**، وليس هناك أقوى من ذلك.\n\nقال إنّ هذه الأمّة ستظلّ تنتصر على من يخالفها حتى يأتي أمر الله، وإنها ستكون **ما زالت منتصرةً** حين يأتي.\n\nوآخر الجملة هو المهمّ. لا يقول إننا سننتصر يومًا. يقول إننا ما زلنا هنا في النهاية.\n\nوالقرآن يحكي عن أقوامٍ كذّبوا نبيّهم فأُهلكوا. وهذه الأمّة قيل لها إنها لن تُهلك. فمن يقول إنها انتهت يقول شيئًا ليس وراءه دليل، وضدّه حديثٌ من أقوى الأحاديث."
    },
    {
      id: "rise-group",
      h: "3 · A group holds on until the end. And look what happens when Isa comes",
      hAr: "٣ · جماعةٌ تثبت حتى النهاية. وانظر ماذا يحدث حين يأتي عيسى",
      en: "Jabir ibn Abdullah رضي الله عنهما heard him ﷺ say: a group of my ummah will go on fighting for the truth, victorious, until the Day of Resurrection.\n\nNotice the word: a GROUP. A part of the ummah, not all of it at once. It was never promised that everyone would hold on. The promise is that the line never breaks completely. Even in the worst century, some of them were holding on.\n\nAnd then the same hadith goes on, and this part is worth stopping for. Isa, the son of Maryam, comes down. The leader of the Muslims, a man of this ummah, says to him: come, lead us in prayer.\n\nAnd Isa عليه السلام says NO. He says: some of you are leaders over others. And the hadith gives the reason: it is an honour that Allah gives to this ummah.\n\nIf you have lost hope, read that again. At the greatest moment in the history of this world, a prophet of Allah steps back and lets a man of this ummah lead the prayer. And the hadith says it openly: Allah did it to honour this ummah. That is what waits at the end of the line you are standing in now.",
      ar: "سمع جابر بن عبد الله رضي الله عنهما النبيَّ ﷺ يقول: **لَا تَزَالُ طَائِفَةٌ مِنْ أُمَّتِي يُقَاتِلُونَ عَلَى الْحَقِّ ظَاهِرِينَ إِلَى يَوْمِ الْقِيَامَةِ**. أي ستظلّ جماعةٌ من أمّتي تقاتل على الحقّ، منتصرةً، إلى يوم القيامة.\n\nانتبه إلى الكلمة: **طائفة**. أي جزءٌ من الأمّة، لا كلُّها في وقتٍ واحد. فلم يكن الوعد أنّ الجميع سيثبتون. الوعد أنّ الخيط لا ينقطع كلُّه أبدًا. فحتى في أسوأ القرون كان منهم من يثبت.\n\nثم يكمل الحديث نفسه، وهذا الجزء يستحقّ أن تقف عنده. ينزل عيسى ابن مريم. فيقول له قائد المسلمين، وهو رجلٌ من هذه الأمّة: **تَعَالَ صَلِّ لَنَا**.\n\nفيقول عيسى عليه السلام: **لَا**. ويقول: **إِنَّ بَعْضَكُمْ عَلَى بَعْضٍ أُمَرَاءُ**. أي بعضكم قادةٌ على بعض. ويذكر الحديث السبب: **تَكْرِمَةَ اللَّهِ هَذِهِ الْأُمَّةَ**. أي إكرامًا من الله لهذه الأمّة.\n\nإذا كنتَ قد فقدتَ الأمل فاقرأ هذا مرّةً أخرى. ففي أعظم لحظةٍ في تاريخ هذه الدنيا يتراجع نبيٌّ من أنبياء الله، ويترك رجلًا من هذه الأمّة يؤمّ الصلاة. والحديث يقولها بوضوح: فعل الله ذلك ليُكرم هذه الأمّة. هذا هو الذي ينتظر في آخر الصفّ الذي تقف فيه الآن.",
      quote: "لَا. إِنَّ بَعْضَكُمْ عَلَى بَعْضٍ أُمَرَاءُ — تَكْرِمَةَ اللَّهِ هَذِهِ الْأُمَّةَ",
      ref: "Sahih Muslim 156 — from Jabir ibn Abdullah",
      refAr: "صحيح مسلم ١٥٦ — عن جابر بن عبد الله",
      strength: "hadith",
      plain: "In plain words: he said that a GROUP of this ummah will hold on to the truth and stay victorious until the Day of Resurrection. A group, not everybody. So the line never breaks completely, even when most people let go.\n\nThen the same hadith says something that you should not skip. Isa عليه السلام comes down. The leader of the Muslims, a man of this ummah, says to him: you lead the prayer.\n\nAnd Isa refuses. He says: no, some of you are leaders over others. And the hadith says why: because Allah is honouring this ummah.\n\nIf you feel that this ummah is finished, stop and think about that. A prophet of Allah steps back so that one of us can lead. And the reason is that Allah wanted to honour us.",
      plainAr: "بكلامٍ بسيط: قال إنّ **جماعةً** من هذه الأمّة ستتمسّك بالحقّ وتبقى منتصرةً إلى يوم القيامة. جماعة، لا الجميع. فالخيط لا ينقطع كلُّه أبدًا، حتى لو تركه أكثر الناس.\n\nثم يقول الحديث نفسه شيئًا يجب ألّا تتخطّاه. ينزل عيسى عليه السلام. فيقول له قائد المسلمين، وهو رجلٌ من هذه الأمّة: صلِّ أنت بنا.\n\nفيرفض عيسى. يقول: لا، بعضكم قادةٌ على بعض. والحديث يقول لماذا: لأنّ الله يُكرم هذه الأمّة.\n\nفإذا شعرتَ أنّ هذه الأمّة انتهت فقف وفكّر في هذا. نبيٌّ من أنبياء الله يتراجع ليؤمّ الصلاةَ واحدٌ منّا. والسبب أنّ الله أراد أن يُكرمنا."
    },
    {
      id: "rise-shape",
      h: "4 · How he described history: good, then evil, then good with smoke in it",
      hAr: "٤ · كيف وصف التاريخ: خير، ثم شرّ، ثم خيرٌ فيه دخان",
      en: "Many people have heard that things will get better, and then worse again, and they do not know where it comes from. It comes from here, and it is in both al-Bukhari and Muslim.\n\nHudhayfah ibn al-Yaman رضي الله عنه said: people used to ask the Messenger of Allah ﷺ about what is good, and I used to ask him about what is evil, because I was afraid that it would reach me. Then he asked, and one answer came after the other:\n\n· We lived in ignorance and evil, and then Allah brought us this good. Will there be evil after this good? YES.\n· Will there be good after that evil? YES, AND THERE IS DAKHAN IN IT. Smoke. What is its smoke? “People who guide others by something other than my guidance. Some of what they do you will know to be right, and some of it you will know to be wrong.”\n· Will there be evil after that good? YES. People who stand at the gates of Hell and call. Whoever answers them, they throw him in.\n· Describe them to us. “They are from our own people, and they speak our language.”\n\nSo history is not a straight line down, and it is not a straight line up. There is good, then a fall, then a return that is not quite clean, and then a danger that is worse. And that worst danger comes from INSIDE. It speaks our language and it looks like us.\n\nSo it comes in waves. And the question for you is what you hold on to in the wave you live in.",
      ar: "كثيرٌ من الناس سمعوا أنّ الأمور ستتحسّن ثم تسوء من جديد، ولا يعرفون من أين جاء هذا. جاء من هنا، وهو في البخاريّ ومسلم معًا.\n\nقال حذيفة بن اليمان رضي الله عنه: كان الناس يسألون رسول الله ﷺ عن الخير، وكنتُ أسأله عن الشرّ خوفًا أن يصل إليّ. ثم سأل، وجاء الجواب بعد الجواب:\n\n· كنّا في جاهليّةٍ وشرّ، ثم جاءنا الله بهذا الخير. فهل بعد هذا الخير شرّ؟ **نَعَمْ**.\n· وهل بعد ذلك الشرّ خير؟ **نَعَمْ، وَفِيهِ دَخَنٌ**. أي فيه دخان. وما دخانه؟ **قَوْمٌ يَهْدُونَ بِغَيْرِ هَدْيِي، تَعْرِفُ مِنْهُمْ وَتُنْكِرُ**. أي ناسٌ يهدون غيرهم بغير هديي، تعرف أنّ بعض ما يفعلونه صواب، وتعرف أنّ بعضه خطأ.\n· وهل بعد ذلك الخير شرّ؟ **نَعَمْ، دُعَاةٌ إِلَى أَبْوَابِ جَهَنَّمَ، مَنْ أَجَابَهُمْ إِلَيْهَا قَذَفُوهُ فِيهَا**. أي ناسٌ يقفون على أبواب جهنّم وينادون، ومن أجابهم رمَوه فيها.\n· صِفهم لنا. **هُمْ مِنْ جِلْدَتِنَا، وَيَتَكَلَّمُونَ بِأَلْسِنَتِنَا**. أي هم من قومنا، ويتكلّمون بلغتنا.\n\nفالتاريخ ليس خطًّا مستقيمًا إلى أسفل، ولا خطًّا مستقيمًا إلى أعلى. هناك خير، ثم سقوط، ثم عودةٌ ليست صافيةً تمامًا، ثم خطرٌ أسوأ. وهذا الخطر الأسوأ يأتي من **الداخل**. يتكلّم لغتنا، ويشبهنا.\n\nفهو يأتي موجاتٍ. والسؤال لك أنت: بماذا تتمسّك في الموجة التي تعيش فيها؟",
      quote: "نَعَمْ، وَفِيهِ دَخَنٌ ... هُمْ مِنْ جِلْدَتِنَا وَيَتَكَلَّمُونَ بِأَلْسِنَتِنَا",
      ref: "Sahih al-Bukhari 3606 and Sahih Muslim 1847 — from Hudhayfah ibn al-Yaman. Sahih, agreed upon",
      refAr: "صحيح البخاريّ ٣٦٠٦ وصحيح مسلم ١٨٤٧ — عن حذيفة بن اليمان. صحيح، متّفقٌ عليه",
      strength: "hadith",
      plain: "In plain words: Hudhayfah said that everyone else asked about the good things. He asked about the bad ones, because he was afraid that he would live to see them.\n\nThe answers were these. After this good there IS evil. After that evil there IS good again, but with smoke in it: people who lead others partly in the right way and partly not. And after that good comes a worse evil: people who call others to the gates of Hell.\n\nThen he asked what such people look like. The answer: they are from us, and they speak our language.\n\nSo it goes up and down, in waves. That is where the rising and the falling again comes from, and it is in al-Bukhari and Muslim.",
      plainAr: "بكلامٍ بسيط: قال حذيفة إنّ الجميع كانوا يسألون عن الأشياء الجيّدة. وكان هو يسأل عن السيّئة، لأنه خاف أن يعيش حتى يراها.\n\nوكانت الأجوبة هكذا. بعد هذا الخير يأتي **شرّ**. وبعد ذلك الشرّ يأتي **خيرٌ** من جديد، لكن فيه دخان: ناسٌ يقودون غيرهم، بعض طريقهم صوابٌ وبعضه لا. وبعد ذلك الخير يأتي شرٌّ أسوأ: ناسٌ يدعون غيرهم إلى أبواب جهنّم.\n\nثم سأل: كيف شكل هؤلاء؟ فكان الجواب: هم منّا، ويتكلّمون لغتنا.\n\nفالأمر يصعد وينزل، موجاتٍ. ومن هنا جاء الكلام عن الصعود ثم السقوط من جديد، وهو في البخاريّ ومسلم."
    },
    {
      id: "rise-what-to-do",
      h: "5 · And in the same hadith he was told what to DO",
      hAr: "٥ · وفي الحديث نفسه قيل له ماذا يفعل",
      en: "People usually leave this half out. And it is the half that speaks to you.\n\nHudhayfah did not only want to know what would happen. He asked: what do you tell me to do, if I live to see that?\n\nThe answer: “Stay with the Muslims as a body, and with their leader.”\n\nThen he asked again. And that is why this hadith helps us so much, because he asked exactly what someone in our situation asks: and if they have no united body and no leader?\n\nThe answer: “Then keep away from all of those groups, even if you have to bite on the root of a tree until death comes to you in that state.”\n\nLook at what he did not say. He did not say: find the right group and join it. He did not say: wait until a leader appears. He said: hold on to what you know is true, alone if you must, even when it is hard, until you die. And whoever does that has succeeded.\n\nSo “what do I do while the ummah is like this?” was answered fourteen centuries ago, to a man who asked about exactly this. Hold on. Alone, if you must. That is what we were told.",
      ar: "الناس يتركون هذا النصف عادةً. وهو النصف الذي يكلّمك أنت.\n\nلم يكن حذيفة يريد فقط أن يعرف ماذا سيحدث. لقد سأل: **فَمَا تَأْمُرُنِي إِنْ أَدْرَكَنِي ذَلِكَ؟** أي ماذا تأمرني أن أفعل إذا عشتُ حتى أرى ذلك؟\n\nفكان الجواب: **تَلْزَمُ جَمَاعَةَ الْمُسْلِمِينَ وَإِمَامَهُمْ**. أي ابقَ مع جماعة المسلمين وإمامهم.\n\nثم سأل مرّةً أخرى. ولهذا ينفعنا هذا الحديث كثيرًا، لأنه سأل بالضبط ما يسأله من هو في حالنا: **فَإِنْ لَمْ يَكُنْ لَهُمْ جَمَاعَةٌ وَلَا إِمَامٌ؟** أي وإذا لم تكن لهم جماعةٌ ولا إمام؟\n\nفكان الجواب: **فَاعْتَزِلْ تِلْكَ الْفِرَقَ كُلَّهَا، وَلَوْ أَنْ تَعَضَّ بِأَصْلِ شَجَرَةٍ حَتَّى يُدْرِكَكَ الْمَوْتُ وَأَنْتَ عَلَى ذَلِكَ**. أي ابتعد عن تلك الفرق كلِّها، حتى لو اضطررتَ أن تعضّ على جذر شجرةٍ إلى أن يأتيك الموت وأنت هكذا.\n\nفانظر ماذا لم يقل. لم يقل: ابحث عن الفرقة الصحيحة وادخل فيها. ولم يقل: انتظر حتى يظهر قائد. قال: تمسّك بما تعرف أنه الحقّ، وحدك إذا لزم، وحتى حين يكون ذلك صعبًا، إلى أن تموت. ومن فعل ذلك فقد نجح.\n\nفسؤال «ماذا أفعل والأمّة هكذا؟» أُجيب عنه قبل أربعة عشر قرنًا، لرجلٍ سأل عن هذا بالضبط. تمسّك. وحدك إذا لزم. هذا ما قيل لنا.",
      quote: "فَاعْتَزِلْ تِلْكَ الْفِرَقَ كُلَّهَا، وَلَوْ أَنْ تَعَضَّ بِأَصْلِ شَجَرَةٍ حَتَّى يُدْرِكَكَ الْمَوْتُ وَأَنْتَ عَلَى ذَلِكَ",
      ref: "The same hadith, continued: Sahih al-Bukhari 3606 and Sahih Muslim 1847. Sahih, agreed upon",
      refAr: "بقيّة الحديث نفسه: صحيح البخاريّ ٣٦٠٦ وصحيح مسلم ١٨٤٧. صحيح، متّفقٌ عليه",
      strength: "hadith",
      plain: "In plain words: Hudhayfah did not only ask what would happen. He asked what he should DO about it.\n\nHe was told: stay with the main body of the Muslims and with their leader.\n\nThen he asked what we would ask: and if there is no such body and no such leader?\n\nThe answer: then keep away from all of those groups, even if you have to bite on the root of a tree until you die like that.\n\nThat means: hold on to what you know is right, by yourself if you must, even if it is hard, until the end. It does not say: look for the right group. It does not say: wait for a leader. It says: hold on.",
      plainAr: "بكلامٍ بسيط: لم يسأل حذيفة فقط ماذا سيحدث. سأل ماذا **يفعل**.\n\nفقيل له: ابقَ مع جماعة المسلمين ومع إمامهم.\n\nثم سأل ما كنّا سنسأله نحن: وإذا لم تكن هناك جماعةٌ ولا إمام؟\n\nفكان الجواب: ابتعد إذًا عن تلك الفرق كلِّها، حتى لو اضطررتَ أن تعضّ على جذر شجرةٍ إلى أن تموت هكذا.\n\nومعناه: تمسّك بما تعرف أنه صواب، وحدك إذا لزم، وحتى لو كان صعبًا، إلى النهاية. لا يقول: ابحث عن الفرقة الصحيحة. ولا يقول: انتظر قائدًا. يقول: **تمسّك**."
    },
    {
      id: "rise-return",
      h: "6 · The promised return, the only hadith here that is NOT in the two Sahihs",
      hAr: "٦ · العودة الموعودة، وهي الحديث الوحيد هنا الذي ليس في الصحيحين",
      en: "This is the hadith that people usually mean when they ask “will Islam rise again?” We have to be careful to say how strong it is, because it is the one that everybody wants to be true.\n\nIn Musnad Ahmad, Hudhayfah رضي الله عنه reports that the Prophet ﷺ spoke of five times, one after the other. Prophethood among you, as long as Allah wills, and then He takes it away. Then a caliphate that follows the way of prophethood, as long as Allah wills, and then He takes it away. Then a biting kingship. Then a rule by force. And then AGAIN A CALIPHATE THAT FOLLOWS THE WAY OF PROPHETHOOD. Then he was silent.\n\nHOW STRONG IS IT? It is not in al-Bukhari and not in Muslim. It is in Musnad Ahmad. Al-Albani graded it sahih, and Shu'ayb al-Arna'ut called its chain good. This site always tells you when a hadith is not in the two Sahihs, and this one is not.\n\nAND HERE IS THE HONEST PART, and it matters more. The hope on this page does not stand on this hadith. Parts 2, 3 and 4 above stand by themselves, in al-Bukhari and Muslim: this ummah is still standing at the end, a group holds on until Isa comes down, and good comes back after evil. If someone does not accept this sixth part at all, all of that is still there.\n\nSo take it for what it is: a strong hadith outside the two Sahihs, which fits what the two Sahihs already say.",
      ar: "هذا هو الحديث الذي يقصده الناس عادةً حين يسألون: هل يعود الإسلام؟ ويجب أن نقول بدقّةٍ كم هو قويّ، لأنه الحديث الذي يريد الجميع أن يكون صحيحًا.\n\nفي مسند أحمد يروي حذيفة رضي الله عنه أنّ النبيّ ﷺ ذكر خمسة أزمنة، واحدًا بعد الآخر. النبوّة فيكم ما شاء الله، ثم يرفعها. ثم **خلافةٌ على منهاج النبوّة** ما شاء الله، ثم يرفعها. ثم يكون **مُلكًا عاضًّا**، أي حكمًا يعضّ ولا يترك. ثم يكون **مُلكًا جبريّة**، أي حكمًا بالقوّة. ثم **خلافةٌ على منهاج النبوّة** **من جديد**. ثم سكت.\n\n**كم هو قويّ؟** ليس في البخاريّ ولا في مسلم. هو في مسند أحمد. وصحّحه الألبانيّ، وقال شعيب الأرناؤوط إنّ إسناده حسن. وهذا الموقع يقول لك دائمًا حين لا يكون الحديث في الصحيحين، وهذا ليس فيهما.\n\n**وهنا الجزء الصادق**، وهو أهمّ. الأمل في هذه الصفحة لا يقف على هذا الحديث. فالأجزاء ٢ و٣ و٤ فوق تقف وحدها، في البخاريّ ومسلم: هذه الأمّة ما زالت قائمةً في النهاية، وجماعةٌ تثبت حتى ينزل عيسى، والخير يعود بعد الشرّ. فلو لم يقبل أحدٌ هذا الجزء السادس أبدًا لبقي ذلك كلُّه.\n\nفخُذه كما هو: حديثٌ قويٌّ خارج الصحيحين، يوافق ما يقوله الصحيحان من قبل.",
      ref: "Musnad Ahmad 18406 — from Hudhayfah ibn al-Yaman. Outside the two Sahihs; graded sahih by al-Albani (as-Silsilah as-Sahihah 5), and its chain is good according to Shu'ayb al-Arna'ut",
      refAr: "مسند أحمد ١٨٤٠٦ — عن حذيفة بن اليمان. خارج الصحيحين، صحّحه الألبانيّ (السلسلة الصحيحة ٥)، وقال شعيب الأرناؤوط: إسناده حسن",
      strength: "hadith",
      plain: "In plain words: this is the famous one. In Musnad Ahmad he named five times: prophethood, then a caliphate on the way of prophethood, then a kingship that bites, then a rule by force, then AGAIN A CALIPHATE ON THE WAY OF PROPHETHOOD. Then he was silent.\n\nSo yes, it promises a return.\n\nBut be honest about how strong it is. It is NOT in al-Bukhari and not in Muslim. It is in Musnad Ahmad, and al-Albani graded it sahih.\n\nAnd this is worth knowing: the hope on this page does not depend on it. The three parts before it are in al-Bukhari and Muslim, by themselves. Even if someone put this one aside, you would still have this: the ummah is standing at the end, a group holds on until Isa comes down, and good comes back after evil.",
      plainAr: "بكلامٍ بسيط: هذا هو الحديث المشهور. في مسند أحمد سمّى خمسة أزمنة: نبوّة، ثم خلافةٌ على طريق النبوّة، ثم حكمٌ يعضّ، ثم حكمٌ بالقوّة، ثم **خلافةٌ على طريق النبوّة من جديد**. ثم سكت.\n\nفنعم، فيه وعدٌ بالعودة.\n\nلكن كن صادقًا في كم هو قويّ. فهو **ليس** في البخاريّ ولا في مسلم. هو في مسند أحمد، وصحّحه الألبانيّ.\n\nوهذا يستحقّ أن تعرفه: الأمل في هذه الصفحة لا يتوقّف عليه. فالأجزاء الثلاثة التي قبله في البخاريّ ومسلم وحدها. وحتى لو ترك أحدٌ هذا الحديث فسيبقى عندك هذا: الأمّة قائمةٌ في النهاية، وجماعةٌ تثبت حتى ينزل عيسى، والخير يعود بعد الشرّ."
    },
    {
      id: "rise-peak",
      h: "7 · The highest point, and then, yes, the last fall before the Hour",
      hAr: "٧ · أعلى نقطة، ثم نعم، السقوط الأخير قبل الساعة",
      en: "Do we rise, and then fall again, and then the end comes? Yes. It is in al-Bukhari and Muslim.\n\nTHE HIGHEST POINT. Isa عليه السلام comes down as a just ruler. He breaks the cross, kills the pigs and ends the jizyah. The scholars explain the last one: there will be only one religion on the earth, so there is nobody left to take it from. There will be so much money that nobody will accept it. That is the highest point that this world reaches.\n\nTHEN IT GOES DOWN AGAIN. Isa dies, as every human being dies, and time passes. And the hadiths speak of a wind that takes the souls of the believers. After it, only the worst people are left.\n\nAND THE HOUR COMES ON THEM. He ﷺ said: the Hour will only come upon the worst of the people. It is in Sahih Muslim.\n\nSo the world does not end while there is a great and believing civilisation on it. It ends after that has gone, on people who carry nothing. That is hard to read. But it is what the hadiths say.\n\nBUT NOTICE WHAT IT DOES NOT MEAN. It does not mean that rising is useless because a fall comes after it. Everyone who lived in the good time lived in it, and died in it. Nobody is judged by the time he was born into. He is judged by what he did in the time that was given to him. And of all that is written here, that is the only part that is in your hand.",
      ar: "هل نصعد، ثم نسقط من جديد، ثم تأتي النهاية؟ نعم. وهذا في البخاريّ ومسلم.\n\n**أعلى نقطة.** ينزل عيسى عليه السلام حاكمًا عادلًا. فيكسر الصليب، ويقتل الخنزير، ويُنهي الجزية. ويشرح العلماء الأخيرة: لن يكون على الأرض إلا دينٌ واحد، فلا يبقى أحدٌ تُؤخذ منه. ويكثر المال حتى لا يقبله أحد. وهذه أعلى نقطةٍ تصل إليها هذه الدنيا.\n\n**ثم ينزل الأمر من جديد.** يموت عيسى كما يموت كلُّ إنسان، ويمرّ الزمن. وتذكر الأحاديث ريحًا تأخذ أرواح المؤمنين. وبعدها لا يبقى إلا أسوأ الناس.\n\n**وعليهم تأتي الساعة.** قال ﷺ: **لَا تَقُومُ السَّاعَةُ إِلَّا عَلَى شِرَارِ النَّاسِ**. أي لا تأتي الساعة إلا على أسوأ الناس. وهو في صحيح مسلم.\n\nفالدنيا لا تنتهي وعليها حضارةٌ عظيمةٌ مؤمنة. تنتهي بعد أن تذهب، على ناسٍ لا يحملون شيئًا. وهذا صعبٌ حين تقرؤه. لكنه ما تقوله الأحاديث.\n\n**لكن انتبه إلى ما لا يعنيه هذا.** لا يعني أنّ الصعود بلا فائدةٍ لأنّ بعده سقوطًا. فكلُّ من عاش في زمن الخير عاش فيه، ومات فيه. ولا يُحاسَب أحدٌ بالزمن الذي وُلد فيه. يُحاسَب بما فعل في الزمن الذي أُعطي له. وهذا، من كلّ ما كُتب هنا، هو الجزء الوحيد الذي في يدك.",
      quote: "لَا تَقُومُ السَّاعَةُ إِلَّا عَلَى شِرَارِ النَّاسِ",
      ref: "Isa's rule: Sahih al-Bukhari 2222 and Sahih Muslim 155, from Abu Hurayrah · The wind: Sahih Muslim 2937 · The Hour upon the worst: Sahih Muslim 2949, from Abdullah ibn Mas'ud",
      refAr: "حكم عيسى: صحيح البخاريّ ٢٢٢٢ وصحيح مسلم ١٥٥، عن أبي هريرة · والريح: صحيح مسلم ٢٩٣٧ · والساعة على أسوأ الناس: صحيح مسلم ٢٩٤٩، عن عبد الله بن مسعود",
      strength: "hadith",
      plain: "In plain words: yes. It rises, then it falls again, and then the end comes.\n\nThe highest point: Isa عليه السلام comes down and rules with justice. There is one religion on the earth, and so much money that nobody will take it.\n\nThen it goes down. Isa dies, like any human being. Later a wind takes the souls of the believers, and the people who are left are the worst ones. He ﷺ said that the Hour only comes upon the worst of the people.\n\nSo the world does not end on a great Muslim civilisation. It ends after that has gone.\n\nBut do not conclude that rising is useless. Everyone who lived in the good time lived in it and died in it. Nobody is judged for the century he was born in, only for what he did in it.",
      plainAr: "بكلامٍ بسيط: نعم. يصعد الأمر، ثم ينزل من جديد، ثم تأتي النهاية.\n\nأعلى نقطة: ينزل عيسى عليه السلام ويحكم بالعدل. ويكون على الأرض دينٌ واحد، ومالٌ كثيرٌ حتى لا يأخذه أحد.\n\nثم ينزل الأمر. يموت عيسى كأيّ إنسان. وبعد ذلك تأخذ ريحٌ أرواح المؤمنين، ومن يبقى هم أسوأ الناس. وقد قال ﷺ إنّ الساعة لا تأتي إلا على أسوأ الناس.\n\nفالدنيا لا تنتهي على حضارةٍ إسلاميّةٍ عظيمة. تنتهي بعد أن تذهب.\n\nلكن لا تستنتج أنّ الصعود بلا فائدة. فكلُّ من عاش في زمن الخير عاش فيه ومات فيه. ولا يُحاسَب أحدٌ على القرن الذي وُلد فيه، بل على ما فعل فيه."
    },
    {
      id: "rise-you",
      h: "8 · So what does this mean for you, tonight?",
      hAr: "٨ · فماذا يعني هذا لك أنت، الليلة؟",
      en: "Put all of it together, and see what it asks of you.\n\nThe ummah is not finished: that is in al-Bukhari and Muslim. A group is always holding on: that is in Sahih Muslim. Good comes back after evil: that is in al-Bukhari and Muslim. A full return is promised in a strong hadith outside the two Sahihs. And after the highest point it goes down, and then the Hour comes.\n\nNow notice what is NOT in any of this. Not one hadith tells you to wait. Not one gives a date. Not one says that the return comes by itself, or that your generation will see it, or that your work is to watch for it.\n\nWhat they really put into your hand is smaller than that, and harder. Hold on. Keep the two things that he named out of your heart, the love of this world and the hatred of death. And be one of the group that does not let go, in whatever century you were put.\n\nAnd one last thing. It is the reason why this stands on a page about a civilisation that has already risen once. The Golden Age was not built by people who waited for a promised time. It was built by people who did the work in front of them, in a century that they did not choose. And most of them did not live to see what became of it.\n\nThat is the only part that anyone is offered here. Not to see the return. To be one of those who make it possible.",
      ar: "اجمع هذا كلَّه، وانظر ماذا يطلب منك.\n\nالأمّة لم تنتهِ: هذا في البخاريّ ومسلم. وجماعةٌ تثبت دائمًا: هذا في صحيح مسلم. والخير يعود بعد الشرّ: هذا في البخاريّ ومسلم. والعودة الكاملة موعودةٌ في حديثٍ قويٍّ خارج الصحيحين. وبعد أعلى نقطةٍ ينزل الأمر، ثم تأتي الساعة.\n\nوالآن انتبه إلى ما **ليس** في هذا كلِّه. ليس فيه حديثٌ واحدٌ يقول لك انتظر. وليس فيه حديثٌ واحدٌ يعطي تاريخًا. وليس فيه حديثٌ واحدٌ يقول إنّ العودة تأتي وحدها، أو إنّ جيلك سيراها، أو إنّ عملك أن تراقبها.\n\nوالذي تضعه الأحاديث في يدك حقًّا أصغر من ذلك، وأصعب. **تمسّك**. وأبعد عن قلبك الشيئين اللذين سمّاهما، حبّ الدنيا وكراهية الموت. وكن من الجماعة التي لا تترك، في أيّ قرنٍ وُضعتَ فيه.\n\nوشيءٌ أخير. وهو سبب وجود هذا في صفحةٍ عن حضارةٍ صعدت مرّةً بالفعل. العصر الذهبيّ لم يبنه ناسٌ كانوا ينتظرون زمنًا موعودًا. بناه ناسٌ فعلوا العمل الذي أمامهم، في قرنٍ لم يختاروه. وأكثرهم لم يعش حتى يرى ماذا صار.\n\nوهذا هو الدور الوحيد المعروض على أيّ أحدٍ هنا. لا أن ترى العودة. بل أن تكون ممّن يجعلونها ممكنة."
    }
  ],

  notEstablished: "TWO WARNINGS, because people invent more about this subject than about almost any other.\n\nTHE MAHDI. The hadiths about him are not in al-Bukhari or Muslim. They are in Abu Dawud, at-Tirmidhi and others, and the scholars accepted a number of them. But nothing in this section is built on him, for a simple reason: no other subject has been misused so much. In one century after another, men have claimed to be the Mahdi. Movements were built on it, and people died following them. Nothing above depends on it.\n\nAND NO DATES, AND NO GUESSING. Nobody can tell you which of the five times we are living in, which war is which sign, or how much time is left. Whoever says it goes further than the hadiths do. The Prophet ﷺ himself never gave a date for the Hour.",
  notEstablishedAr: "تحذيران، لأنّ الناس يخترعون في هذا الموضوع أكثر ممّا يخترعون في أيّ موضوعٍ آخر تقريبًا.\n\n**المهديّ.** الأحاديث عنه ليست في البخاريّ ولا في مسلم. هي في أبي داود والترمذيّ وغيرهما، وقد قبل العلماء عددًا منها. لكن لا شيء في هذا القسم مبنيٌّ عليه، لسببٍ بسيط: لا يوجد موضوعٌ أُسيء استعماله مثل هذا. ففي قرنٍ بعد قرنٍ ادّعى رجالٌ أنهم المهديّ. وقامت على ذلك حركات، ومات ناسٌ وهم يتبعونها. ولا يتوقّف عليه شيءٌ ممّا سبق.\n\n**ولا تواريخ، ولا تخمين.** لا يستطيع أحدٌ أن يقول لك في أيّ الأزمنة الخمسة نعيش، ولا أيُّ حربٍ هي أيُّ علامة، ولا كم بقي من الوقت. ومن يقول ذلك يذهب أبعد ممّا تقوله الأحاديث. والنبيّ ﷺ نفسه لم يعطِ تاريخًا للساعة أبدًا."
};

/* ------------------------------------------------------------
   The renderer lives HERE rather than in each page's inline
   script, because this section appears on two pages. Duplicating
   the markup would guarantee the two copies drift the first time
   one of them is edited — which is the same reason js/angels.js
   is the single source for the angels on two pages.

   Self-contained on purpose: its own paragraph splitter, its own
   bold handling and its own badge, so it does not depend on
   whichever helpers happen to exist on the host page.
   ------------------------------------------------------------ */
/* NOTE: headings (h / hAr) are inserted raw and are NOT run through
   iitwRiseParas, so a **bold** marker in a heading would render as two
   literal asterisks. One did. Headings are already bold by styling, so
   they must not carry markers — checked for on every edit to this file. */
function iitwRiseParas(t) {
  return String(t || "").split(/\n\s*\n/)
    .map(function (p) {
      /* A line that opens a list item starts on its own line. */
      return '<p class="gp">' + p.replace(/\n(?=(?:·|—|\d+\.|[٠-٩]+\.)\s)/g, "<br>").replace(/\n/g, " ")
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") + "</p>";
    }).join("");
}

function iitwRenderRise(hostId) {
  const box = document.getElementById(hostId);
  if (!box || typeof THE_RISE === "undefined") return;
  const d = THE_RISE;

  let h = '<h2 class="section-title">🌅 <span class="en-only">' + d.title + '</span>' +
          '<span class="ar-only" dir="rtl">' + d.titleAr + '</span></h2>' +
          '<p class="section-sub"><span class="en-only">' + d.lead + '</span>' +
          '<span class="ar-only" dir="rtl">' + d.leadAr + '</span></p>';

  /* Words explained, FIRST — asked for directly, because a reader in
     Arabic may not know ghutha' or a'war any more than an English
     reader does, and the blocks below lean on those words. */
  h += '<div class="tad-surah rise-words"><div class="tad-surah-head">📖 ' +
       '<span class="en-only">The hard words in this section</span>' +
       '<span class="ar-only" dir="rtl">الكلمات الصعبة في هذا القسم</span></div>' +
       d.words.map(function (w) {
         return '<div class="rise-word"><div class="rise-word-w" dir="rtl">' + w.w +
                '<span class="rise-word-t en-only"> — ' + w.t + '</span></div>' +
                '<div class="en-only">' + iitwRiseParas(w.en) + '</div>' +
                '<div class="ar-only" dir="rtl">' + iitwRiseParas(w.ar) + '</div></div>';
       }).join("") + '</div>';

  d.blocks.forEach(function (b) {
    h += '<div class="tad-ayah" style="display:block;" id="' + b.id + '">' +
      '<div class="tad-ayah-head"><span class="en-only">' + b.h + '</span>' +
        '<span class="ar-only" dir="rtl">' + b.hAr + '</span></div>' +
      '<div class="en-only">' + iitwRiseParas(b.en) + '</div>' +
      '<div class="ar-only" dir="rtl">' + iitwRiseParas(b.ar) + '</div>' +
      (b.quote ? '<div class="tad-verse-ar" dir="rtl" data-speak>' + b.quote +
        ' <button class="speak-btn" data-lang="ar" title="Listen">&#128266;</button></div>' : "") +
      (b.ref ? '<div class="tad-ref"><span class="en-only">' + b.ref + '</span>' +
        '<span class="ar-only" dir="rtl">' + (b.refAr || b.ref) + '</span></div>' : "") +
      (b.plain ? '<div class="tad-plain"><div class="tad-plain-label">💬 ' +
        '<span class="en-only">In plain words</span>' +
        '<span class="ar-only" dir="rtl">بكلامٍ بسيط</span></div>' +
        '<div class="en-only">' + iitwRiseParas(b.plain) + '</div>' +
        '<div class="ar-only" dir="rtl">' + iitwRiseParas(b.plainAr) + '</div></div>' : "") +
      '</div>';
  });

  h += '<div class="tad-differ"><div class="tad-differ-head">⚠️ ' +
       '<span class="en-only">Read this before you tell others about any of it</span>' +
       '<span class="ar-only" dir="rtl">اقرأ هذا قبل أن تقول لغيرك شيئًا منه</span></div>' +
       '<div class="en-only">' + iitwRiseParas(d.notEstablished) + '</div>' +
       '<div class="ar-only" dir="rtl">' + iitwRiseParas(d.notEstablishedAr) + '</div></div>';

  box.innerHTML = h;
  if (window.applyI18n) window.applyI18n();
}
