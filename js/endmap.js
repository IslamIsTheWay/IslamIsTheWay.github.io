/* ============================================================
   THE MAP OF THE END OF TIME — خريطة آخر الزمان
   ============================================================
   One road instead of a pile of signs: what comes first, where we
   are on it, and what each step means for a person alive in it.

   FOUR RULES. Keep them.

   1. ORDER IS CLAIMED ONLY WHERE A TEXT ORDERS IT. al-Bukhari 7121
      lists the signs of stop 1 joined by "and" (waw), not "then":
      it is the order of his words, not of the events, so stop 1 is
      `unknown`. Ordered by a text: Dajjal > Isa > Gog and Magog >
      the soft wind > the worst people > the Hour (Muslim 2937,
      2940); the fire is the last of the ten (2901); the great
      battle is before the Dajjal (2897); the sun from the west and
      the Beast are close together (2941). Single nodes carry their
      own `order` where it differs from the stop.

   2. NO DATE, EVER. 7:187 and 31:34.

   3. NOT PREDICTION, PREPARATION. Every node ends with what it
      means for the reader, in one thing he can do.

   4. PLAIN WORDS. Short everyday sentences. An old word from a
      hadith is explained the moment it appears (al-harj, fitnah,
      fasilah); jumu'ah in at-Tirmidhi 2332 means a WEEK.

   Checked against the collections (Muslim by its printed number):
   al-Bukhari 59, 100, 1411, 1412, 1591, 1595, 2222, 2849, 3535,
   3601, 3609, 3621, 4635, 4774, 5671, 7061, 7115, 7119, 7121;
   Muslim 117, 157, 588, 809, 1917, 1919, 2664, 2680, 2882, 2886,
   2894, 2895, 2897, 2901, 2908, 2937, 2941; at-Tirmidhi 2332; Abu
   Dawud 4282-4284 (4286 is WEAK: do not use it); Ibn Majah 4076.
   ============================================================ */

const END_MAP = {
  title: "The map of the end of time: where are we now?",
  titleAr: "خريطة آخر الزمان: أين نحن الآن؟",

  lead: "Most people learn the signs of the Hour, the end of this world, as a list. But a list does not tell you what comes first, where we are now, or what to do.\n\nSo here are the same signs as a road with four stops. At every stop you will read two things: how sure we are of the order, and what it means for your life.",
  leadAr: "أكثر الناس يحفظون علامات الساعة، أي نهاية هذه الدنيا، في قائمة. لكنّ القائمة لا تقول لك ما الذي يأتي أوّلًا، ولا أين نحن الآن، ولا ماذا تفعل.\n\nفهذه هي العلامات نفسها في صورة طريقٍ فيه أربع محطّات. وفي كلّ محطّة ستقرأ شيئين: هل الترتيب مؤكّد؟ وماذا يعني هذا لحياتك؟",

  legendTitle: "How sure are we of the order?",
  legendTitleAr: "هل الترتيب مؤكّد؟",
  legend: [
    { k: "fixed", en: "The order is clear: a verse or hadith gives it",
      ar: "الترتيب واضح: جاء في آيةٍ أو حديث" },
    { k: "indicated", en: "The order is likely, not certain",
      ar: "الترتيب هو الأرجح، وليس مؤكّدًا" },
    { k: "unknown", en: "Nobody knows the order of these",
      ar: "لا أحد يعرف ترتيب هذه" }
  ],

  phases: [
    /** ---------------------------------------------------- 1 **/
    {
      id: "em-p1",
      num: 1,
      badge: "now",
      title: "The signs that are around us now",
      titleAr: "العلامات التي حولنا الآن",
      order: "unknown",
      plain: "Before the Hour comes, life changes little by little. The Prophet ﷺ told us how: less knowledge, jobs in the wrong hands, time that runs fast, killing without a reason, a lot of money, and people so tired that they envy the dead.\n\n**These are not events with a date.** You cannot say “this one ended on Monday”. They grow slowly, a little more in every age.\n\n**What it means for you:** we live at this stop. Do not panic, and do not sit and wait. Every card below ends with something you can do.",
      plainAr: "قبل أن تقوم الساعة تتغيّر الحياة شيئًا فشيئًا. وقد أخبرنا النبيّ ﷺ كيف: يقلّ العلم، ويأخذ العملَ من لا يصلح له، ويمرّ الوقت سريعًا، ويُقتل الناس بلا سبب، ويكثر المال، ويتعب الناس حتّى يحسدوا الموتى.\n\n**وهذه ليست حوادث لها تاريخ.** فلا تستطيع أن تقول: «هذه انتهت يوم الاثنين». إنّها تكبر ببطء، وتزيد قليلًا في كلّ زمان.\n\n**ماذا يعني هذا لك؟** نحن نعيش في هذه المحطّة. فلا تفزع، ولا تجلس منتظرًا. وفي آخر كلّ بطاقةٍ هنا شيءٌ تستطيع أن تفعله.",
      orderNote: "Most of these come from one long hadith: Sahih al-Bukhari 7121. The Prophet ﷺ joined them with the word “and”, not with the word “then”. So we write them the way he said them, but he did not say that they happen in this order.",
      orderNoteAr: "أكثر هذه العلامات في حديثٍ واحدٍ طويل: صحيح البخاري ٧١٢١. وقد جمعها النبيّ ﷺ بحرف الواو، ولم يقل: «ثمّ». فنكتبها كما جاءت في كلامه، لكنّه لم يقل إنّها تحدث بهذا الترتيب.",
      lead: "Many people know one or two of these signs. Few people know that most of them are in one hadith, and that this hadith ends with the sun rising from the west.",
      leadAr: "كثيرٌ من الناس يعرف علامةً أو علامتين من هذه. وقليلٌ من يعرف أنّ أكثرها في حديثٍ واحد، وأنّ هذا الحديث ينتهي بطلوع الشمس من مغربها.",
      nodes: [
        { t: "Two very large groups fight, and both call to the same thing",
          tAr: "تتقاتل جماعتان كبيرتان جدًّا، وكلتاهما تدعو إلى الشيء نفسه",
          detail: "**لَا تَقُومُ السَّاعَةُ حَتَّى تَقْتَتِلَ فِئَتَانِ عَظِيمَتَانِ، يَكُونُ بَيْنَهُمَا مَقْتَلَةٌ عَظِيمَةٌ، دَعْوَتُهُمَا وَاحِدَةٌ.**\n\n“The Hour will not come until two great groups fight each other. Very many will be killed, and their call is one.”\n\n“Their call is one” means that both sides say the same words: we are Muslims, and we are right. Ibn Kathir and other scholars said that this has already happened: the battles between the Companions, the Camel and Siffin, in the years 36 and 37 after the Hijrah.",
          detailAr: "**لَا تَقُومُ السَّاعَةُ حَتَّى تَقْتَتِلَ فِئَتَانِ عَظِيمَتَانِ، يَكُونُ بَيْنَهُمَا مَقْتَلَةٌ عَظِيمَةٌ، دَعْوَتُهُمَا وَاحِدَةٌ.**\n\nأي: لن تقوم الساعة حتّى تتقاتل جماعتان كبيرتان، ويُقتل خلقٌ كثير، ودعوتهما واحدة.\n\nومعنى «دعوتهما واحدة» أنّ الطرفين يقولان الكلام نفسه: نحن مسلمون، ونحن على حقّ. وقال ابن كثير وغيره من العلماء إنّ هذا قد حدث: في القتال الذي كان بين الصحابة، يوم الجمل ويوم صفّين، سنة ٣٦ وسنة ٣٧ بعد الهجرة.",
          means: "**For you:** two sides can both be sure, and one of them can still be wrong. So before you join a quarrel, in the street, in the family or on the phone, do not ask “is my side sure?” Ask “what is the proof?”",
          meansAr: "**لك أنت:** قد يكون الطرفان واثقين، ويكون أحدهما مخطئًا. فقبل أن تدخل في خلاف، في الشارع أو في العائلة أو على الهاتف، لا تسأل: «هل جماعتي واثقة؟»، بل اسأل: «ما الدليل؟».",
          ref: "Sahih al-Bukhari 7121 — Abu Hurairah",
          refAr: "صحيح البخاري ٧١٢١ — عن أبي هريرة",
          strength: "Sahih — Narrated by al-Bukhari",
          strengthAr: "صحيح — أخرجه البخاري" },

        { t: "About thirty liars, each one saying: I am a messenger of Allah",
          tAr: "نحو ثلاثين كذّابًا، كلّ واحدٍ يقول: أنا رسول الله",
          detail: "**وَحَتَّى يُبْعَثَ دَجَّالُونَ كَذَّابُونَ، قَرِيبٌ مِنْ ثَلَاثِينَ، كُلُّهُمْ يَزْعُمُ أَنَّهُ رَسُولُ اللَّهِ.**\n\n“And until liars are sent, close to thirty of them. Each one claims that he is the Messenger of Allah.”\n\nThe Arabic word for them here is “dajjal”, which means a great liar. But they are not the one big Dajjal who comes near the end. They come one after another over the centuries. The first two came in the time of the Prophet ﷺ himself: Musaylimah and al-Aswad al-Ansi.",
          detailAr: "**وَحَتَّى يُبْعَثَ دَجَّالُونَ كَذَّابُونَ، قَرِيبٌ مِنْ ثَلَاثِينَ، كُلُّهُمْ يَزْعُمُ أَنَّهُ رَسُولُ اللَّهِ.**\n\nأي: حتّى يظهر كذّابون، عددهم قريبٌ من ثلاثين، وكلّ واحدٍ منهم يزعم أنّه رسول الله.\n\nسمّاهم الحديث «دجّالين»، والدجّال في اللغة: الكذّاب الكبير. لكنّهم ليسوا الدجّال الأكبر الذي يخرج قرب النهاية. إنّهم يظهرون واحدًا بعد واحدٍ على مرّ القرون. وأوّل اثنين ظهرا في زمن النبيّ ﷺ نفسه: مسيلمة، والأسود العنسيّ.",
          means: "**For you:** the Prophet ﷺ said: “I am the last of the prophets.” So if anyone today tells you “I am a prophet”, you have your answer before he finishes his sentence.",
          meansAr: "**لك أنت:** قال النبيّ ﷺ: «وَأَنَا خَاتَمُ النَّبِيِّينَ». فإذا قال لك أحدٌ اليوم: «أنا نبيّ»، فقد عرفتَ الجواب قبل أن يُكمل جملته.",
          ref: "Sahih al-Bukhari 7121 and 3609; the first two liars: 3621; “the last of the prophets”: 3535",
          refAr: "صحيح البخاري ٧١٢١ و٣٦٠٩؛ والكذّابان الأوّلان: ٣٦٢١؛ و«خاتم النبيّين»: ٣٥٣٥",
          strength: "Sahih — Narrated by al-Bukhari",
          strengthAr: "صحيح — أخرجه البخاري" },

        { t: "Knowledge goes away, because the scholars die",
          tAr: "يذهب العلم، لأنّ العلماء يموتون",
          detail: "The books will still be on the shelf. The Prophet ﷺ explained how it happens: Allah does not pull knowledge out of people. The scholars die, one after another, until no scholar is left. Then people take ignorant leaders. They are asked, they answer without knowledge, they are lost, and they make others lost.\n\nYou can see a small picture of this today: someone asks a question about the religion online, and the first to answer is the loudest person, not the one who studied.",
          detailAr: "الكتب ستبقى على الرفوف. وقد شرح النبيّ ﷺ كيف يحدث هذا: لا ينزع الله العلم من الناس نزعًا، بل يموت العلماء واحدًا بعد واحد، حتّى لا يبقى عالِم. فيتّخذ الناس رؤساء جهّالًا، فيسألونهم، فيجيبون بغير علم، فيضلّون ويُضلّون غيرهم.\n\nوتستطيع أن ترى صورةً صغيرةً من هذا اليوم: يسأل أحدٌ سؤالًا في الدين على الإنترنت، فيجيبه أوّلًا الأعلى صوتًا، لا الذي درس.",
          means: "**For you:** before you follow an answer, ask two questions: who is this person, and what is the proof? And keep a little knowledge alive yourself: learn one thing this week, and teach it to one person.",
          meansAr: "**لك أنت:** قبل أن تتبع جوابًا اسأل سؤالين: من هذا الشخص؟ وما دليله؟ وأبقِ أنت شيئًا من العلم حيًّا: تعلّم شيئًا واحدًا هذا الأسبوع، وعلّمه لشخصٍ واحد.",
          ref: "Sahih al-Bukhari 100, 1036 and 7121 — Abu Hurairah and Abdullah ibn Amr",
          refAr: "صحيح البخاري ١٠٠ و١٠٣٦ و٧١٢١ — عن أبي هريرة وعبد الله بن عمرو",
          strength: "Sahih — Narrated by al-Bukhari",
          strengthAr: "صحيح — أخرجه البخاري" },

        { t: "Trust is lost: the job goes to the wrong person",
          tAr: "تضيع الأمانة: يأخذ العملَ من لا يصلح له",
          detail: "**إِذَا ضُيِّعَتِ الْأَمَانَةُ فَانْتَظِرِ السَّاعَةَ.** **إِذَا وُسِّدَ الْأَمْرُ إِلَى غَيْرِ أَهْلِهِ فَانْتَظِرِ السَّاعَةَ.**\n\nA man from the desert asked: “When is the Hour?” The Prophet ﷺ said: “When trust is lost, wait for the Hour.” The man asked: “How is it lost?” He ﷺ said: “When a matter is given to people who are not fit for it, wait for the Hour.”\n\nHe did not give the man a date. He gave him something that he can look at and check.",
          detailAr: "**إِذَا ضُيِّعَتِ الْأَمَانَةُ فَانْتَظِرِ السَّاعَةَ.** **إِذَا وُسِّدَ الْأَمْرُ إِلَى غَيْرِ أَهْلِهِ فَانْتَظِرِ السَّاعَةَ**\n\nسأل رجلٌ من البادية: «متى الساعة؟». فأخبره النبيّ ﷺ أن ينتظرها إذا ضاعت الأمانة. فسأل الرجل: «كيف تضيع؟». فقال ﷺ إنّها تضيع حين يُعطى الأمر لمن لا يصلح له.\n\nلم يُعطه تاريخًا، بل أعطاه شيئًا يستطيع أن ينظر إليه ويتأكّد منه بنفسه.",
          means: "**For you:** do your own job honestly, even when nobody checks. And do not use a relative to get a job that you are not fit for. That is how trust is lost: one job at a time.",
          meansAr: "**لك أنت:** أتقن عملك بأمانة، ولو لم يراجعك أحد. ولا تستعن بقريبٍ لتأخذ وظيفةً لا تصلح لها. فهكذا تضيع الأمانة: وظيفةً بعد وظيفة.",
          ref: "Sahih al-Bukhari 59 and 6496 — Abu Hurairah",
          refAr: "صحيح البخاري ٥٩ و٦٤٩٦ — عن أبي هريرة",
          strength: "Sahih — Narrated by al-Bukhari",
          strengthAr: "صحيح — أخرجه البخاري" },

        { t: "Time runs fast: a year like a month",
          tAr: "يمرّ الوقت سريعًا: السنة كالشهر",
          detail: "The Prophet ﷺ said that time will “come close together”. Another hadith explains it: a year will be like a month, a month like a week, a week like a day, a day like an hour, and an hour like a flame that burns for a moment.\n\nWhat does it mean? Scholars gave more than one answer. Some said: the blessing goes out of time, so the day ends and you have done little. Some said: far places come near, because people travel and talk to each other fast. Nobody can say for sure.",
          detailAr: "أخبر النبيّ ﷺ أنّ الزمان «يتقارب». وجاء شرح ذلك في حديثٍ آخر: تكون السنة كالشهر، والشهر كالأسبوع، والأسبوع كاليوم، واليوم كالساعة، والساعة كشعلة نارٍ تشتعل لحظةً ثمّ تنطفئ.\n\nفما معناه؟ للعلماء أكثر من جواب. قال بعضهم: تذهب البركة من الوقت، فينتهي اليوم ولم تُنجز إلّا القليل. وقال بعضهم: تقترب الأماكن البعيدة، لأنّ الناس يسافرون ويتكلّمون بسرعة. ولا يستطيع أحدٌ أن يجزم.",
          means: "**For you:** do not say “I have time”. Put the important thing first in your day: the prayer, a page of Quran, a call to your parents, the task you keep leaving. Then the day is not lost, even if it runs.",
          meansAr: "**لك أنت:** لا تقل: «ما زال عندي وقت». اجعل الشيء المهمّ في أوّل يومك: الصلاة، وصفحةً من القرآن، ومكالمةً لوالديك، والعمل الذي تؤجّله دائمًا. فلا يضيع اليوم، ولو مرّ سريعًا.",
          ref: "Sahih al-Bukhari 7061 and 7121 for “time will come close together”; Jami at-Tirmidhi 2332 for the year like a month",
          refAr: "صحيح البخاري ٧٠٦١ و٧١٢١ في تقارب الزمان؛ وجامع الترمذي ٢٣٣٢ في «السنة كالشهر»",
          strength: "Sahih — al-Bukhari; at-Tirmidhi 2332 is outside the two Sahihs, graded Sahih by al-Albani",
          strengthAr: "صحيح — البخاري؛ وحديث الترمذي ٢٣٣٢ خارج الصحيحين، وصحّحه الألباني" },

        { t: "Troubles appear, and the one who stays away is better off",
          tAr: "تظهر الفتن، والبعيد عنها أحسن حالًا",
          detail: "**سَتَكُونُ فِتَنٌ، الْقَاعِدُ فِيهَا خَيْرٌ مِنَ الْقَائِمِ، وَالْقَائِمُ فِيهَا خَيْرٌ مِنَ الْمَاشِي، وَالْمَاشِي فِيهَا خَيْرٌ مِنَ السَّاعِي. وَمَنْ يُشْرِفْ لَهَا تَسْتَشْرِفْهُ، وَمَنْ وَجَدَ مَلْجَأً أَوْ مَعَاذًا فَلْيَعُذْ بِهِ.**\n\n“There will be troubles. The one who sits is better than the one who stands, the one who stands is better than the one who walks, and the one who walks is better than the one who runs. Whoever looks up at them, they will pull him in. And whoever finds a safe place, let him stay in it.”\n\nThe Arabic word is “fitnah”: a time when right and wrong are mixed, and people cannot tell who is right. The lesson is simple: the closer you come to it, the more it hurts you.",
          detailAr: "**سَتَكُونُ فِتَنٌ، الْقَاعِدُ فِيهَا خَيْرٌ مِنَ الْقَائِمِ، وَالْقَائِمُ فِيهَا خَيْرٌ مِنَ الْمَاشِي، وَالْمَاشِي فِيهَا خَيْرٌ مِنَ السَّاعِي. وَمَنْ يُشْرِفْ لَهَا تَسْتَشْرِفْهُ، وَمَنْ وَجَدَ مَلْجَأً أَوْ مَعَاذًا فَلْيَعُذْ بِهِ.**\n\nأي: ستكون فتن، فالجالس أحسن من الواقف، والواقف أحسن من الماشي، والماشي أحسن من الذي يجري. ومن تطلّع إليها جذبته، ومن وجد مكانًا آمنًا فليبقَ فيه.\n\nوالفتنة هنا: وقتٌ يختلط فيه الحقّ بالباطل، فلا يعرف الناس من المحقّ. والدرس بسيط: كلّما اقتربتَ منها زاد ضررها عليك.",
          means: "**For you:** when people fight and you do not know who is right, stay out of it, with your hand and with your phone. Do not share, do not comment, do not go to watch. This is not being a coward; it is what the hadith tells you. But it does not mean leaving your work, your prayer or a person who needs help.",
          meansAr: "**لك أنت:** إذا تقاتل الناس ولم تعرف من المحقّ، فابتعد بيدك وبهاتفك أيضًا. لا تشارك، ولا تعلّق، ولا تذهب لتتفرّج. وليس هذا جُبنًا، بل هو ما يقوله لك الحديث. لكنّه لا يعني أن تترك عملك، أو صلاتك، أو شخصًا يحتاج إلى المساعدة.",
          ref: "Sahih al-Bukhari 3601; Sahih Muslim 2886 — Abu Hurairah",
          refAr: "صحيح البخاري ٣٦٠١؛ وصحيح مسلم ٢٨٨٦ — عن أبي هريرة",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },

        { t: "Al-harj: killing without a reason",
          tAr: "الهَرْج: القتل بلا سبب",
          detail: "**لَيَأْتِيَنَّ عَلَى النَّاسِ زَمَانٌ لَا يَدْرِي الْقَاتِلُ فِي أَيِّ شَيْءٍ قَتَلَ، وَلَا يَدْرِي الْمَقْتُولُ عَلَى أَيِّ شَيْءٍ قُتِلَ**\n\n“A time will come to people when the killer does not know why he killed, and the one who was killed does not know why he was killed.”\n\nThe Prophet ﷺ called it “al-harj”. The Companions asked him what this word means, and he said: “Killing, killing.”",
          detailAr: "**لَيَأْتِيَنَّ عَلَى النَّاسِ زَمَانٌ لَا يَدْرِي الْقَاتِلُ فِي أَيِّ شَيْءٍ قَتَلَ، وَلَا يَدْرِي الْمَقْتُولُ عَلَى أَيِّ شَيْءٍ قُتِلَ**\n\nأي: سيأتي وقتٌ لا يعرف فيه القاتل لماذا قتل، ولا يعرف المقتول لماذا قُتل.\n\nوسمّى النبيّ ﷺ هذا «الهَرْج». فسأله الصحابة عن معنى الكلمة، فقال: «الْقَتْلُ الْقَتْلُ».",
          means: "**For you:** in the news you read of people killed over a phone or a parking place. We cannot say “this is the sign”, because people said so in every century. But you can do one thing: when you are very angry, sit down or leave the place. Many terrible things began with a small quarrel that nobody stopped.",
          meansAr: "**لك أنت:** تقرأ في الأخبار عن ناسٍ قُتلوا من أجل هاتفٍ أو مكانٍ لسيّارة. ولا نستطيع أن نقول: «هذه هي العلامة»، فقد قال الناس ذلك في كلّ قرن. لكنّك تستطيع شيئًا واحدًا: إذا غضبتَ جدًّا فاجلس، أو اترك المكان. فكم من مصيبةٍ بدأت بشجارٍ صغيرٍ لم يوقفه أحد.",
          ref: "Sahih Muslim 2908 — Abu Hurairah; the meaning of the word: Sahih al-Bukhari 7061",
          refAr: "صحيح مسلم ٢٩٠٨ — عن أبي هريرة؛ ومعنى الكلمة: صحيح البخاري ٧٠٦١",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },

        { t: "So much money that nobody takes charity",
          tAr: "يكثر المال حتّى لا يقبل أحدٌ الصدقة",
          detail: "**حَتَّى يَكْثُرَ فِيكُمُ الْمَالُ فَيَفِيضَ، حَتَّى يُهِمَّ رَبَّ الْمَالِ مَنْ يَقْبَلُ صَدَقَتَهُ، وَحَتَّى يَعْرِضَهُ فَيَقُولَ الَّذِي يَعْرِضُهُ عَلَيْهِ: لَا أَرَبَ لِي بِهِ.**\n\n“…until there is so much money among you that it overflows. The owner of money will worry: who will accept my charity? He will offer it, and the other will say: I do not need it.”\n\nMost people imagine the end of time as hunger only. This hadith says that before it there is also a time of very much money. Some scholars said that it already happened once, in the days of the caliph Umar ibn Abd al-Aziz. And it will happen again when Isa عليه السلام comes down.",
          detailAr: "**حَتَّى يَكْثُرَ فِيكُمُ الْمَالُ فَيَفِيضَ، حَتَّى يُهِمَّ رَبَّ الْمَالِ مَنْ يَقْبَلُ صَدَقَتَهُ، وَحَتَّى يَعْرِضَهُ فَيَقُولَ الَّذِي يَعْرِضُهُ عَلَيْهِ: لَا أَرَبَ لِي بِهِ**\n\nأي: حتّى يكثر المال جدًّا، ويحتار صاحبه: من يقبل صدقتي؟ فيعرضها على غيره، فيقول له: لا أحتاج إليها.\n\nأكثر الناس يتخيّلون آخر الزمان جوعًا فقط. وهذا الحديث يخبرنا أنّ قبله أيضًا وقتًا يكثر فيه المال جدًّا. وقال بعض العلماء إنّه حدث مرّةً في أيّام الخليفة عمر بن عبد العزيز. وسيحدث أيضًا حين ينزل عيسى عليه السلام.",
          means: "**For you:** the Prophet ﷺ said: “Give charity, for a time will come when a man walks around with his charity and finds nobody to take it.” Today you still find someone who needs it. Give something this week.",
          meansAr: "**لك أنت:** قال النبيّ ﷺ: «تَصَدَّقُوا فَإِنَّهُ يَأْتِي عَلَيْكُمْ زَمَانٌ يَمْشِي الرَّجُلُ بِصَدَقَتِهِ فَلَا يَجِدُ مَنْ يَقْبَلُهَا». واليوم ما زلتَ تجد من يحتاج إليها. فتصدّق بشيءٍ هذا الأسبوع.",
          ref: "Sahih al-Bukhari 1411, 1412 and 7121; in the time of Isa: 2222",
          refAr: "صحيح البخاري ١٤١١ و١٤١٢ و٧١٢١؛ وفي زمن عيسى: ٢٢٢٢",
          strength: "Sahih — Narrated by al-Bukhari",
          strengthAr: "صحيح — أخرجه البخاري" },

        { t: "A man passes a grave and says: I wish I were in his place",
          tAr: "يمرّ الرجل بقبرٍ فيقول: يا ليتني مكانه",
          detail: "**وَحَتَّى يَمُرَّ الرَّجُلُ بِقَبْرِ الرَّجُلِ فَيَقُولُ: يَا لَيْتَنِي مَكَانَهُ.**\n\n“And until a man passes by another man's grave and says: I wish I were in his place.”\n\nHe does not say it because he misses Allah. He says it because life is too heavy for him. Another narration in Sahih Muslim says so: it is not religion that makes him say it, only hardship.",
          detailAr: "**وَحَتَّى يَمُرَّ الرَّجُلُ بِقَبْرِ الرَّجُلِ فَيَقُولُ: يَا لَيْتَنِي مَكَانَهُ.**\n\nأي: حتّى يمرّ الرجل بقبر رجلٍ آخر، فيتمنّى لو كان مكانه.\n\nوهو لا يقول ذلك شوقًا إلى الله، بل لأنّ الحياة ثقيلةٌ عليه. وجاء ذلك في روايةٍ أخرى في صحيح مسلم: «وَلَيْسَ بِهِ الدِّينُ إِلَّا الْبَلَاءُ».",
          means: "**For you:** if you ever feel like this, you are not alone, and you did not fail. The Prophet ﷺ told us not to wish for death because of pain, and to say instead: “O Allah, keep me alive as long as life is better for me, and take me when death is better for me.” And tell someone today: a person you trust, or a doctor.",
          meansAr: "**لك أنت:** إذا شعرتَ بهذا يومًا فأنت لستَ وحدك، ولم تفشل. وقد نهانا النبيّ ﷺ أن نتمنّى الموت بسبب ألمٍ نزل بنا، وعلّمنا أن نقول بدل ذلك: «اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي». وأخبر أحدًا اليوم: شخصًا تثق به، أو طبيبًا.",
          ref: "Sahih al-Bukhari 7115 and 7121; Sahih Muslim 157, Book of Tribulations; the du'a: Sahih al-Bukhari 5671, Sahih Muslim 2680",
          refAr: "صحيح البخاري ٧١١٥ و٧١٢١؛ وصحيح مسلم ١٥٧، كتاب الفتن؛ والدعاء: صحيح البخاري ٥٦٧١، وصحيح مسلم ٢٦٨٠",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" }
      ],
      here: {
        t: "Where are we now?",
        tAr: "أين نحن الآن؟",
        body: "We are at this stop. You can find a piece of every card above in the news today.\n\nBut be careful. People in every century saw the same pieces and said: “This is it, we are the last people.” They were wrong.\n\n**So we can say: we are inside this time. We cannot say how much is left.** Nobody knows, and whoever gives you a date is only guessing.",
        bodyAr: "نحن في هذه المحطّة. وتستطيع أن تجد في أخبار اليوم شيئًا من كلّ بطاقةٍ سبقت.\n\nلكن انتبه. فالناس في كلّ قرنٍ رأوا مثل هذا وقالوا: «انتهى الأمر، نحن آخر الناس». وكانوا مخطئين.\n\n**فنستطيع أن نقول: نحن داخل هذا الزمان. ولا نستطيع أن نقول كم بقي.** لا أحد يعلم، ومن أعطاك تاريخًا فهو يخمّن فقط."
      }
    },

    /** ---------------------------------------------------- 2 **/
    {
      id: "em-p2",
      num: 2,
      badge: "named",
      title: "Three big events that have not happened yet",
      titleAr: "ثلاثة أحداثٍ كبيرة لم تحدث بعد",
      order: "unknown",
      plain: "The first stop was about slow changes. This stop is about three events that nobody will miss: a mountain of gold in the Euphrates, a just ruler called the Mahdi, and a great battle.\n\n**Nobody knows which one comes first.** Whoever gives you an order is guessing.\n\n**What it means for you:** two of them carry a lesson that you can keep today. Take nothing from that gold. And do not follow a man only because he says “I am the Mahdi”.",
      plainAr: "المحطّة الأولى كانت تغيّراتٍ بطيئة. وهذه المحطّة ثلاثة أحداثٍ لن تخفى على أحد: جبلٌ من ذهبٍ في نهر الفرات، وحاكمٌ عادلٌ يُسمّى المهديّ، ومعركةٌ كبيرة.\n\n**ولا أحد يعرف أيّها يأتي أوّلًا.** ومن رتّبها لك فهو يخمّن.\n\n**ماذا يعني هذا لك؟** في اثنين منها درسٌ تستطيع أن تحفظه اليوم. لا تأخذ من ذلك الذهب شيئًا. ولا تتبع رجلًا لأنّه قال فقط: «أنا المهديّ».",
      orderNote: "No hadith puts these three in an order. One thing is clear: the great battle comes before the Dajjal, because Sahih Muslim 2897 tells them one after the other.",
      orderNoteAr: "ليس هناك حديثٌ يرتّب هذه الثلاثة. لكنّ شيئًا واحدًا واضح: المعركة الكبيرة قبل الدجّال، لأنّ صحيح مسلم ٢٨٩٧ يذكرهما واحدًا بعد الآخر.",
      lead: "When one of these happens, nobody will need to explain it to you. Until then, every headline that says “it has started” is only a guess.",
      leadAr: "إذا حدث واحدٌ من هذه فلن تحتاج إلى من يشرحه لك. وقبل ذلك، كلّ عنوانٍ في الأخبار يقول: «لقد بدأ» هو تخمينٌ فقط.",
      nodes: [
        { t: "The Euphrates uncovers a mountain of gold",
          tAr: "نهر الفرات يكشف عن جبلٍ من ذهب",
          detail: "**لَا تَقُومُ السَّاعَةُ حَتَّى يَحْسِرَ الْفُرَاتُ عَنْ جَبَلٍ مِنْ ذَهَبٍ، يَقْتَتِلُ النَّاسُ عَلَيْهِ، فَيُقْتَلُ مِنْ كُلِّ مِائَةٍ تِسْعَةٌ وَتِسْعُونَ، وَيَقُولُ كُلُّ رَجُلٍ مِنْهُمْ: لَعَلِّي أَكُونُ أَنَا الَّذِي أَنْجُو.**\n\n“The Hour will not come until the Euphrates uncovers a mountain of gold. People will fight over it, and out of every hundred, ninety-nine will be killed. Every man among them will say: maybe I am the one who will be saved.”\n\nEvery one of them can see that almost everybody dies. And every one of them thinks: not me. This is what greed does to the mind.\n\nThe Prophet ﷺ also told us what to do: “Whoever is there, let him take nothing from it.”",
          detailAr: "**لَا تَقُومُ السَّاعَةُ حَتَّى يَحْسِرَ الْفُرَاتُ عَنْ جَبَلٍ مِنْ ذَهَبٍ، يَقْتَتِلُ النَّاسُ عَلَيْهِ، فَيُقْتَلُ مِنْ كُلِّ مِائَةٍ تِسْعَةٌ وَتِسْعُونَ، وَيَقُولُ كُلُّ رَجُلٍ مِنْهُمْ: لَعَلِّي أَكُونُ أَنَا الَّذِي أَنْجُو.**\n\nأي: ينحسر ماء الفرات فيظهر جبلٌ من ذهب، فيتقاتل الناس عليه، ويموت تسعةٌ وتسعون من كلّ مئة. وكلّ واحدٍ منهم يقول: ربّما أنا الذي سينجو.\n\nكلّ واحدٍ منهم يرى أنّ الجميع تقريبًا يموتون. وكلّ واحدٍ يقول في نفسه: إلّا أنا. وهذا ما يصنعه الطمع بالعقل.\n\nوأخبرنا النبيّ ﷺ أيضًا ماذا نفعل: «فَمَنْ حَضَرَهُ فَلَا يَأْخُذْ مِنْهُ شَيْئًا».",
          means: "**For you:** remember one rule: take nothing from it. You can practise it today with smaller things: the quick profit that everybody runs after, the offer that is too good to be true, the betting app. When everyone says “I will be the lucky one”, walk away.",
          meansAr: "**لك أنت:** احفظ قاعدةً واحدة: لا تأخذ منه شيئًا. وتستطيع أن تتدرّب عليها اليوم في أشياء أصغر: الربح السريع الذي يجري وراءه الجميع، والعرض الذي لا يُصدَّق، وتطبيق المراهنات. فحين يقول كلّ واحد: «سأكون أنا المحظوظ»، فابتعد أنت.",
          ref: "Sahih Muslim 2894; “take nothing from it”: Sahih al-Bukhari 7119, Sahih Muslim 2895",
          refAr: "صحيح مسلم ٢٨٩٤؛ و«فلا يأخذ منه شيئًا»: صحيح البخاري ٧١١٩، وصحيح مسلم ٢٨٩٥",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim)",
          strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)",
          more: { href: "#treasure",
            en: "Read more about it: where it may be, why people will fight over it, and what to do. It has its own part further down this page",
            ar: "اقرأ عنه أكثر: أين قد يكون؟ ولماذا سيتقاتل الناس عليه؟ وماذا نفعل؟ له قسمٌ خاصّ أسفل هذه الصفحة" } },

        { t: "The Mahdi: what we know, and what we do not",
          tAr: "المهديّ: ما الذي نعرفه عنه، وما الذي لا نعرفه؟",
          detail: "The Mahdi is a good ruler from the family of the Prophet ﷺ. He comes near the end of time and fills the earth with justice, after it was full of injustice. The hadith that speak about him are not in al-Bukhari or Muslim. They are in Sunan Abu Dawud and other books, and many scholars accept them. The historian Ibn Khaldun found most of their chains weak.\n\nThere is also a story in Sahih Muslim: an army goes to attack a man who took refuge at the Kaaba, and the earth swallows the army. Many people say that this man is the Mahdi. But the hadith does not say his name.\n\nHe is not one of the ten big signs.",
          detailAr: "المهديّ حاكمٌ صالحٌ من أهل بيت النبيّ ﷺ. يأتي قرب آخر الزمان، فيملأ الأرض عدلًا بعد أن امتلأت ظلمًا. والأحاديث التي تتكلّم عنه ليست في البخاري ولا في مسلم. إنّها في سنن أبي داود وكتبٍ أخرى، وقبلها كثيرٌ من العلماء. أمّا المؤرّخ ابن خلدون فقال إنّ أكثر أسانيدها ضعيفة.\n\nوفي صحيح مسلم قصّةٌ أخرى: جيشٌ يذهب ليهاجم رجلًا احتمى بالكعبة، فتبتلع الأرض هذا الجيش. وكثيرٌ من الناس يقولون إنّ هذا الرجل هو المهديّ. لكنّ الحديث لم يذكر اسمه.\n\nوليس المهديّ من العلامات العشر الكبرى.",
          means: "**For you:** nobody told us to sit and wait for him. We were told to pray, to work and to be just now. And if a man says today “I am the Mahdi”, do not follow him. Many men said it before, and people died because of it.",
          meansAr: "**لك أنت:** لم يأمرنا أحدٌ أن نجلس وننتظره. لقد أُمرنا أن نصلّي ونعمل ونعدل الآن. وإذا قال رجلٌ اليوم: «أنا المهديّ»، فلا تتبعه. فقد قالها كثيرون من قبل، ومات ناسٌ بسبب ذلك.",
          ref: "The Mahdi: Sunan Abu Dawud 4282, 4283 and 4284; the army: Sahih Muslim 2882; Ibn Khaldun, Al-Muqaddimah",
          refAr: "المهديّ: سنن أبي داود ٤٢٨٢ و٤٢٨٣ و٤٢٨٤؛ والجيش: صحيح مسلم ٢٨٨٢؛ وابن خلدون، «المقدّمة»",
          strength: "The army: Sahih, narrated by Muslim. The Mahdi: outside the two Sahihs, graded Sahih by al-Albani, and scholars differ",
          strengthAr: "الجيش: صحيح، رواه مسلم. والمهديّ: خارج الصحيحين، صحّحه الألباني، واختلف فيه العلماء" },

        { t: "The great battle with the Romans",
          tAr: "المعركة الكبيرة مع الروم",
          detail: "The Romans camp at al-A'maq or Dabiq, two places in the north of Syria. An army goes out to meet them from Madinah. Its men are among the best people on earth at that time.\n\nOne third of the army runs away, and Allah will never forgive them. One third is killed, and they are the best martyrs with Allah. One third wins, and then they open the city of Constantinople. After that, the Dajjal comes out.",
          detailAr: "ينزل الروم في الأعماق أو في دابق، وهما مكانان في شمال سوريا. فيخرج إليهم جيشٌ من المدينة، رجاله من خير أهل الأرض في ذلك الوقت.\n\nيهرب ثلث الجيش، ولا يتوب الله عليهم أبدًا. ويُقتل ثلثه، وهم أفضل الشهداء عند الله. وينتصر الثلث الأخير، ثمّ يفتحون مدينة القسطنطينيّة. وبعد ذلك يخرج الدجّال.",
          means: "**For you:** this is about an army, in a named place, at a time that nobody knows. It is not a call for you to go and fight. In our own time a violent group used the name Dabiq to pull young people into killing. Do not let anyone do that with this hadith.",
          meansAr: "**لك أنت:** هذا كلامٌ عن جيش، في مكانٍ له اسم، في وقتٍ لا يعلمه أحد. وليس دعوةً لك أن تخرج وتقاتل. وفي زماننا استعملت جماعةٌ عنيفة اسم «دابق» لتجرّ الشباب إلى القتل. فلا تترك أحدًا يفعل ذلك بهذا الحديث.",
          ref: "Sahih Muslim 2897 — Abu Hurairah",
          refAr: "صحيح مسلم ٢٨٩٧ — عن أبي هريرة",
          strength: "Sahih — Narrated by Muslim",
          strengthAr: "صحيح — أخرجه مسلم" }
      ]
    },

    /** ---------------------------------------------------- 3 **/
    {
      id: "em-p3",
      num: 3,
      badge: "major",
      title: "The ten big signs",
      titleAr: "العلامات العشر الكبرى",
      order: "indicated",
      plain: "The Prophet ﷺ counted ten big signs in one hadith. Before them, a person can still say: these are only bad times. When they begin, nobody can say that.\n\n**What do we know about their order?**\n\n• The fire is the last one. The hadith says so.\n\n• The Dajjal comes, then Isa عليه السلام, then Gog and Magog. One hadith tells their story from beginning to end.\n\n• The sun rising from the west and the Beast come close to each other.\n\n• The smoke and the three landslides: nobody knows where they fit.\n\n**What it means for you:** the one you were told to prepare for by name is the Dajjal. Learn the first ten verses of Surah Al-Kahf, and ask Allah to protect you from him in every prayer.",
      plainAr: "عدّ النبيّ ﷺ عشر علاماتٍ كبرى في حديثٍ واحد. وقبلها يستطيع الإنسان أن يقول: هذه أيّامٌ صعبةٌ فقط. فإذا بدأت فلن يستطيع أحدٌ أن يقول ذلك.\n\n**فماذا نعرف عن ترتيبها؟**\n\n• النار آخرها. هكذا قال الحديث.\n\n• يخرج الدجّال، ثمّ ينزل عيسى عليه السلام، ثمّ يخرج يأجوج ومأجوج. وقد حكى حديثٌ واحدٌ قصّتهم من أوّلها إلى آخرها.\n\n• طلوع الشمس من مغربها وخروج الدابّة متقاربان.\n\n• الدخان والخسوف الثلاثة: لا أحد يعرف مكانها في الترتيب.\n\n**ماذا يعني هذا لك؟** الذي أُمرتَ أن تستعدّ له باسمه هو الدجّال. فاحفظ أوّل عشر آياتٍ من سورة الكهف، واطلب من الله أن يحميك منه في كلّ صلاة.",
      orderNote: "We know a part of the order, not all of it. No hadith numbers the ten signs from one to ten. Below you will see what is clear, and what nobody knows.",
      orderNoteAr: "نحن نعرف جزءًا من الترتيب، لا كلّه. وليس هناك حديثٌ يرقّم العلامات العشر من واحدٍ إلى عشرة. وسترى هنا ما هو واضح، وما لا يعرفه أحد.",
      lead: "Each of the ten signs is explained in the next part of this page. Here you will read only about their order.",
      leadAr: "كلّ علامةٍ من العشر مشروحةٌ في القسم التالي من هذه الصفحة. وهنا ستقرأ عن ترتيبها فقط.",
      nodes: [
        { t: "The fire is the last",
          tAr: "النار آخرها", order: "fixed",
          detail: "**وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ الْيَمَنِ تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ**\n\nThe hadith of the ten ends with these words: “and the last of that is a fire that comes out of Yemen and drives the people to the place where they are gathered.” They are the only words in this hadith that speak about order.",
          detailAr: "**وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ الْيَمَنِ تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ**\n\nبهذه الكلمات ينتهي حديث العلامات العشر: نارٌ تخرج من اليمن، وتسوق الناس إلى المكان الذي يُجمعون فيه. وهي الكلمات الوحيدة في الحديث التي تتكلّم عن الترتيب.",
          means: "**For you:** if someone gives you a list of all ten signs in order, ask him: “Where is the hadith that puts them in this order?”",
          meansAr: "**لك أنت:** إذا أعطاك أحدٌ قائمةً فيها العلامات العشر بالترتيب، فاسأله: «أين الحديث الذي رتّبها هكذا؟».",
          ref: "Sahih Muslim 2901 — Hudhayfah ibn Usayd",
          refAr: "صحيح مسلم ٢٩٠١ — عن حذيفة بن أسيد",
          strength: "Sahih — Narrated by Muslim",
          strengthAr: "صحيح — أخرجه مسلم" },

        { t: "The Dajjal, then Isa, then Gog and Magog",
          tAr: "الدجّال، ثمّ عيسى، ثمّ يأجوج ومأجوج", order: "fixed",
          detail: "One long hadith tells it as one story. The Dajjal is on the earth. Then Isa عليه السلام comes down and kills him. Then Gog and Magog come out, and Isa takes the believers up to the mountain, at-Tur. He prays to Allah, and Allah destroys Gog and Magog.\n\nSo the order of these three is clear from the story itself.",
          detailAr: "حكاها حديثٌ طويلٌ واحدٌ قصّةً واحدة. يكون الدجّال في الأرض. ثمّ ينزل عيسى عليه السلام فيقتله. ثمّ يخرج يأجوج ومأجوج، فيصعد عيسى بالمؤمنين إلى جبل الطور. ويدعو الله، فيُهلك الله يأجوج ومأجوج.\n\nفترتيب هذه الثلاثة واضحٌ من القصّة نفسها.",
          means: "**For you:** learn one verse a day from the beginning of Al-Kahf, and in ten days you have all ten. And at the end of every prayer, before the salam, ask Allah to protect you from the trial of the Dajjal.",
          meansAr: "**لك أنت:** احفظ آيةً كلّ يومٍ من أوّل سورة الكهف، وبعد عشرة أيّامٍ تكون قد حفظتَ العشر. وفي آخر كلّ صلاة، قبل السلام، اطلب من الله أن يحميك من فتنة الدجّال.",
          ref: "Sahih Muslim 2937 — an-Nawwas ibn Sam'an; the ten verses: 809; the du'a in the prayer: 588",
          refAr: "صحيح مسلم ٢٩٣٧ — عن النوّاس بن سمعان؛ والآيات العشر: ٨٠٩؛ والدعاء في الصلاة: ٥٨٨",
          strength: "Sahih — Narrated by Muslim",
          strengthAr: "صحيح — أخرجه مسلم" },

        { t: "The smoke and the three landslides",
          tAr: "الدخان والخسوف الثلاثة", order: "unknown",
          detail: "The hadith names them, but it does not say when they come. About the smoke, even the Companions differed. Ibn Mas'ud said: it already happened, when Quraysh were so hungry that they saw something like smoke in the sky. Others said: it is still to come.\n\nThe Beast is different. A hadith says that it comes close to the sun rising from the west: whichever comes first, the other follows soon after.",
          detailAr: "ذكرها الحديث، لكنّه لم يقل متى تأتي. وأمّا الدخان فقد اختلف فيه الصحابة أنفسهم. قال ابن مسعود: لقد حدث، حين جاعت قريش جوعًا شديدًا حتّى رأوا شيئًا كالدخان في السماء. وقال غيره: لم يأتِ بعد.\n\nأمّا الدابّة فأمرها مختلف. فقد جاء في حديثٍ أنّها قريبةٌ من طلوع الشمس من مغربها: أيّهما جاءت أوّلًا، جاءت الأخرى بعدها بقليل.",
          means: "**For you:** there is nothing to do here, only something to learn: when the hadith does not say, an honest person says “I do not know”. Trust the teacher who can say it.",
          meansAr: "**لك أنت:** ليس هنا شيءٌ تفعله، بل شيءٌ تتعلّمه: حين يسكت الحديث يقول الإنسان الصادق: «لا أعلم». فثق بالمعلّم الذي يستطيع أن يقولها.",
          ref: "Sahih Muslim 2901; the smoke: Surah Ad-Dukhan (44:10-16), Sahih al-Bukhari 4774; the Beast: Surah An-Naml (27:82), Sahih Muslim 2941",
          refAr: "صحيح مسلم ٢٩٠١؛ والدخان: سورة الدخان (٤٤:١٠-١٦)، وصحيح البخاري ٤٧٧٤؛ والدابّة: سورة النمل (٢٧:٨٢)، وصحيح مسلم ٢٩٤١",
          strength: "Sahih — al-Bukhari and Muslim. Their place in the order is not known",
          strengthAr: "صحيح — البخاري ومسلم. ومكانها في الترتيب غير معروف" }
      ]
    },

    /** ---------------------------------------------------- 4 **/
    {
      id: "em-p4",
      num: 4,
      badge: "closing",
      title: "The end: the door closes",
      titleAr: "النهاية: يُغلق الباب",
      order: "indicated",
      plain: "Until now, a person could always change. At this stop, that ends.\n\nOne day the sun rises from the west. Everybody will believe then, but it will not help those who did not believe before. And Allah sends a soft wind that takes the soul of every believer, so the believers do not see the worst part. Only the worst people are left, and the Hour comes to them.\n\n**What it means for you:** the thing that you want to fix “later”, fix it now. The Hour comes on a normal day, while people buy, eat and work. There is no alarm before it.",
      plainAr: "حتّى الآن كان الإنسان يستطيع دائمًا أن يتغيّر. وفي هذه المحطّة ينتهي ذلك.\n\nفي يومٍ من الأيّام تطلع الشمس من الغرب. فيؤمن الناس جميعًا، لكنّ هذا لن ينفع من لم يؤمن قبل ذلك. ويُرسل الله ريحًا ليّنة تقبض روح كلّ مؤمن، فلا يرى المؤمنون أسوأ ما في الأمر. ولا يبقى إلّا أشرار الناس، وعليهم تقوم الساعة.\n\n**ماذا يعني هذا لك؟** الشيء الذي تريد أن تصلحه «فيما بعد»، أصلحه الآن. فالساعة تأتي في يومٍ عاديّ، والناس يشترون ويأكلون ويعملون. وليس قبلها جرس إنذار.",
      orderNote: "This much is clear in the hadith: the wind takes the believers, then only the worst people are left, then the Trumpet. But no hadith says in words whether the sun rises from the west before that wind or after it.",
      orderNoteAr: "هذا القدر واضحٌ في الحديث: الريح تقبض أرواح المؤمنين، ثمّ لا يبقى إلّا أشرار الناس، ثمّ يُنفخ في الصور. لكن ليس هناك حديثٌ يقول بلفظه: هل تطلع الشمس من مغربها قبل هذه الريح أم بعدها؟",
      lead: "This stop is why the whole map is here. Not so that you guess the date, but so that you see the door while it is still open.",
      leadAr: "هذه المحطّة هي سبب وجود الخريطة كلّها. ليس لكي تخمّن الموعد، بل لكي ترى الباب وهو ما زال مفتوحًا.",
      nodes: [
        { t: "The sun rises from the west, and the door of repentance closes",
          tAr: "تطلع الشمس من الغرب، ويُغلق باب التوبة", order: "indicated",
          detail: "When people see it, all of them will believe. But Allah tells us that on that day, faith will not help a person who did not believe before.\n\nIt comes after the time of Isa عليه السلام. How do we know? In his time people still believe, and their faith is accepted, so the door is still open. This is how scholars understood it. No hadith says it in one sentence.",
          detailAr: "إذا رآها الناس آمنوا كلّهم. لكنّ الله أخبرنا عن ذلك اليوم أنّه ﴿لَا يَنفَعُ نَفۡسًا إِيمَٰنُهَا لَمۡ تَكُنۡ ءَامَنَتۡ مِن قَبۡلُ﴾.\n\nوهي تأتي بعد زمن عيسى عليه السلام. فكيف نعرف ذلك؟ في زمنه يؤمن الناس ويُقبل إيمانهم، فالباب ما زال مفتوحًا. هكذا فهم العلماء، وليس هناك حديثٌ يقولها في جملةٍ واحدة.",
          means: "**For you:** the door is open today. If you left the prayer, if you owe someone money, if you hurt someone, start today and do not say “one day”.",
          meansAr: "**لك أنت:** الباب مفتوحٌ اليوم. إن كنتَ تركتَ الصلاة، أو كان عليك مالٌ لأحد، أو آذيتَ أحدًا، فابدأ اليوم ولا تقل: «يومًا ما».",
          ref: "Surah Al-An'am (6:158); Sahih al-Bukhari 4635 and 7121; Sahih Muslim 157",
          refAr: "سورة الأنعام (٦:١٥٨)؛ وصحيح البخاري ٤٦٣٥ و٧١٢١؛ وصحيح مسلم ١٥٧",
          strength: "Sahih — Agreed upon (al-Bukhari and Muslim), and the Quran",
          strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)، والقرآن" },

        { t: "A soft wind takes the soul of every believer",
          tAr: "ريحٌ ليّنة تقبض روح كلّ مؤمن", order: "fixed",
          detail: "Allah sends a wind that is softer than silk. It takes everyone who has even a very small faith in the heart. After it, only the worst people are left, and the Hour comes to them.\n\nNear the end, a man from Abyssinia with thin legs will also pull down the Kaaba, stone by stone. The hadith does not say exactly when.",
          detailAr: "يُرسل الله ريحًا ألين من الحرير. فتقبض كلّ من في قلبه إيمان، ولو كان قليلًا جدًّا. وبعدها لا يبقى إلّا أشرار الناس، وعليهم تقوم الساعة.\n\nوقرب النهاية أيضًا يهدم رجلٌ من الحبشة، نحيف الساقين، الكعبةَ حجرًا حجرًا. ولم يقل الحديث متى يكون ذلك بالضبط.",
          means: "**For you:** this wind is a mercy. The believer does not see the worst part. So do not let this subject steal your sleep. What matters is that you are a believer when your own time comes.",
          meansAr: "**لك أنت:** هذه الريح رحمة. فالمؤمن لا يرى أسوأ ما في الأمر. فلا تترك هذا الموضوع يسرق نومك. المهمّ أن تكون مؤمنًا حين يأتي وقتك أنت.",
          ref: "Sahih Muslim 117 and 2937; the Kaaba: Sahih al-Bukhari 1591 and 1595",
          refAr: "صحيح مسلم ١١٧ و٢٩٣٧؛ والكعبة: صحيح البخاري ١٥٩١ و١٥٩٥",
          strength: "Sahih — al-Bukhari and Muslim",
          strengthAr: "صحيح — البخاري ومسلم" },

        { t: "It comes in the middle of a normal day",
          tAr: "تأتي في وسط يومٍ عاديّ",
          detail: "**وَلَتَقُومَنَّ السَّاعَةُ وَقَدْ نَشَرَ الرَّجُلَانِ ثَوْبَهُمَا بَيْنَهُمَا، فَلَا يَتَبَايَعَانِهِ وَلَا يَطْوِيَانِهِ، وَلَتَقُومَنَّ السَّاعَةُ وَقَدِ انْصَرَفَ الرَّجُلُ بِلَبَنِ لِقْحَتِهِ فَلَا يَطْعَمُهُ، وَلَتَقُومَنَّ السَّاعَةُ وَهْوَ يُلِيطُ حَوْضَهُ فَلَا يَسْقِي فِيهِ، وَلَتَقُومَنَّ السَّاعَةُ وَقَدْ رَفَعَ أُكْلَتَهُ إِلَى فِيهِ فَلَا يَطْعَمُهَا.**\n\nThe Hour will come when two men have opened a piece of cloth between them to sell it: they will not finish the sale, and they will not fold it. It will come when a man is on his way home with the milk of his camel: he will not drink it. It will come when a man is repairing his water basin: he will not use it. And it will come when a man has lifted a bite of food to his mouth: he will not eat it.\n\nNone of them was waiting for it, and none of them finished what he was doing.",
          detailAr: "**وَلَتَقُومَنَّ السَّاعَةُ وَقَدْ نَشَرَ الرَّجُلَانِ ثَوْبَهُمَا بَيْنَهُمَا، فَلَا يَتَبَايَعَانِهِ وَلَا يَطْوِيَانِهِ، وَلَتَقُومَنَّ السَّاعَةُ وَقَدِ انْصَرَفَ الرَّجُلُ بِلَبَنِ لِقْحَتِهِ فَلَا يَطْعَمُهُ، وَلَتَقُومَنَّ السَّاعَةُ وَهْوَ يُلِيطُ حَوْضَهُ فَلَا يَسْقِي فِيهِ، وَلَتَقُومَنَّ السَّاعَةُ وَقَدْ رَفَعَ أُكْلَتَهُ إِلَى فِيهِ فَلَا يَطْعَمُهَا.**\n\nأي: رجلان فتحا قماشًا بينهما للبيع، فلا يُتمّان البيع ولا يطويانه. ورجلٌ راجعٌ إلى بيته بلبن ناقته، فلا يشربه. ورجلٌ يُصلح حوض الماء، فلا يستعمله. ورجلٌ رفع الطعام إلى فمه، فلا يأكله.\n\nلم يكن أحدٌ منهم ينتظرها، ولم يُكمل أحدٌ منهم ما كان يفعله.",
          means: "**For you:** do not spend your life watching for signs. Live your normal day in such a way that, if it ended now, you would be happy with what you were doing.",
          meansAr: "**لك أنت:** لا تُضِع عمرك في مراقبة العلامات. عِش يومك العاديّ بحيث لو انتهى الآن لكنتَ راضيًا عمّا تفعله.",
          ref: "Sahih al-Bukhari 7121 — Abu Hurairah",
          refAr: "صحيح البخاري ٧١٢١ — عن أبي هريرة",
          strength: "Sahih — Narrated by al-Bukhari",
          strengthAr: "صحيح — أخرجه البخاري" },

        { t: "The Trumpet: this is the Hour itself",
          tAr: "النفخ في الصور: هذه هي الساعة نفسها",
          detail: "The signs come before the Hour. The Trumpet is the beginning of the Hour, so it is not one of the ten.\n\nIt is blown once, and everyone in the heavens and on the earth falls dead, except those whom Allah wills. Then it is blown again, and they are standing and looking.",
          detailAr: "العلامات تأتي قبل الساعة. أمّا الصور، وهو البوق الذي يُنفخ فيه، فهو بداية الساعة، ولذلك ليس من العشر.\n\nيُنفخ فيه مرّة، فيموت ﴿مَن فِي ٱلسَّمَٰوَٰتِ وَمَن فِي ٱلۡأَرۡضِ إِلَّا مَن شَآءَ ٱللَّهُۖ﴾. ثمّ يُنفخ فيه ﴿أُخۡرَىٰ فَإِذَا هُمۡ قِيَامٞ يَنظُرُونَ﴾.",
          means: "**For you:** the map ends here, and the Day begins. After the Trumpet there is nothing left to prepare. You arrive with what you did before it. Part 3 of this page tells you about that Day.",
          meansAr: "**لك أنت:** هنا تنتهي الخريطة، ويبدأ اليوم. وبعد الصور لا يبقى وقتٌ للاستعداد، بل تأتي بما عملتَه قبله. والقسم الثالث من هذه الصفحة يحكي لك عن ذلك اليوم.",
          ref: "Surah Az-Zumar (39:68); Surah Ya-Sin (36:51)",
          refAr: "سورة الزمر (٣٩:٦٨)؛ وسورة يس (٣٦:٥١)",
          strength: "quran",
          strengthAr: "قرآن" }
      ]
    }
  ],

  /** --------------------------------------------------- life **/
  life: {
    title: "What will a normal day be like in that time?",
    titleAr: "كيف سيكون اليوم العاديّ في ذلك الزمان؟",
    plain: "This box is not about events. It is about a normal day: work, children, the street, the news.\n\nThe hadith tell us six things about those days: killing without a reason, jobs in the wrong hands, normal people who do terrible things for gain, fear of going out, a sadness so heavy that some envy the dead, and a lot of money.\n\n**What it means for you:** this is not here to scare you. If you know about it before, you will recognise it when you see it, and you will not think that you have gone mad.",
    plainAr: "هذا الجزء ليس عن الحوادث. إنّه عن يومٍ عاديّ: العمل، والأولاد، والشارع، والأخبار.\n\nتخبرنا الأحاديث بستّة أشياء عن تلك الأيّام: قتلٌ بلا سبب، وأعمالٌ في يد من لا يصلح لها، وناسٌ عاديّون يفعلون أشياء فظيعةً من أجل المكسب، وخوفٌ من الخروج، وحزنٌ ثقيلٌ حتّى يحسد بعض الناس الموتى، ومالٌ كثير.\n\n**ماذا يعني هذا لك؟** ليس هذا هنا ليخيفك. فإذا عرفتَه من قبل فستعرفه حين تراه، ولن تظنّ أنّك جُننت.",
    lead: "Nobody lives inside “a sign”. We live inside normal days. So this is how those days feel.",
    leadAr: "لا أحد يعيش داخل «علامة». نحن نعيش داخل أيّامٍ عاديّة. فهكذا يكون طعم تلك الأيّام.",
    points: [
      { en: "**Killing without a reason.** Not a war in which each side can tell you why. The killer himself does not know why he did it (Sahih Muslim 2908). This is what makes it so frightening.",
        ar: "**قتلٌ بلا سبب.** ليس حربًا يستطيع كلّ طرفٍ فيها أن يقول لك لماذا. فالقاتل نفسه لا يعرف لماذا قتل (صحيح مسلم ٢٩٠٨). وهذا ما يجعله مخيفًا إلى هذا الحدّ." },
      { en: "**Jobs in the wrong hands.** Things do not fall apart in one day. It begins when work is given to people who are not fit for it (Sahih al-Bukhari 59).",
        ar: "**العمل في يد من لا يصلح له.** الأمور لا تنهار في يومٍ واحد. إنّها تبدأ حين يُعطى العمل لمن ليس أهلًا له (صحيح البخاري ٥٩)." },
      { en: "**Normal people do terrible things for gain.** Think of the gold in the river. Each man sees that almost everybody dies, and he still goes in, because he thinks he is the lucky one (Sahih Muslim 2894).",
        ar: "**ناسٌ عاديّون يفعلون أشياء فظيعةً من أجل المكسب.** تذكّر ذهب النهر. كلّ واحدٍ يرى أنّ الجميع تقريبًا يموتون، ومع ذلك يدخل، لأنّه يظنّ أنّه هو المحظوظ (صحيح مسلم ٢٨٩٤)." },
      { en: "**Fear of going out.** In those troubles the one who sits is better than the one who walks, and whoever finds a safe place should stay in it (Sahih al-Bukhari 3601). So staying home at such a time is not weakness.",
        ar: "**خوفٌ من الخروج.** في تلك الفتن يكون الجالس أحسن من الماشي، ومن وجد مكانًا آمنًا فليبقَ فيه (صحيح البخاري ٣٦٠١). فالبقاء في البيت في مثل ذلك الوقت ليس ضعفًا." },
      { en: "**A very heavy heart.** A man passes a grave and wishes he were in it (Sahih al-Bukhari 7115). If you feel like this one day, it does not mean that you failed. Talk to someone you trust.",
        ar: "**قلبٌ ثقيلٌ جدًّا.** يمرّ الرجل بقبرٍ فيتمنّى لو كان فيه (صحيح البخاري ٧١١٥). فإذا شعرتَ بهذا يومًا فليس معناه أنّك فشلت. تكلّم مع شخصٍ تثق به." },
      { en: "**A lot of money.** Most people imagine only hunger. But a time comes when nobody needs charity (Sahih al-Bukhari 1412). Hard years come too, in the days of the Dajjal and of Gog and Magog (Sahih Muslim 2937).",
        ar: "**مالٌ كثير.** أكثر الناس يتخيّلون الجوع فقط. لكن يأتي وقتٌ لا يحتاج فيه أحدٌ إلى الصدقة (صحيح البخاري ١٤١٢). وتأتي أيضًا سنواتٌ صعبة، في أيّام الدجّال ويأجوج ومأجوج (صحيح مسلم ٢٩٣٧)." }
    ]
  },

  /** ------------------------------------------------- hold **/
  hold: {
    title: "How do you stay strong inside?",
    titleAr: "كيف تبقى قويًّا من الداخل؟",
    plain: "This is the “what to do” box. It is about your heart and your mind, not about your muscles. There are six things:\n\n1. Know about it before it comes.\n\n2. Stay away from trouble.\n\n3. Take nothing from the gold.\n\n4. Keep working until the last moment.\n\n5. Be able, not helpless.\n\n6. Prepare for the Dajjal.\n\n**What it means for you:** you can begin today, and these things help you in your normal life too.",
    plainAr: "هذا هو جزء «ماذا أفعل؟». وهو عن قلبك وعقلك، لا عن عضلاتك. وفيه ستّة أشياء:\n\n١. اعرف الأمر قبل أن يأتي.\n\n٢. ابتعد عن الفتن.\n\n٣. لا تأخذ من الذهب شيئًا.\n\n٤. استمرّ في العمل حتّى آخر لحظة.\n\n٥. كن قادرًا، لا عاجزًا.\n\n٦. استعدّ للدجّال.\n\n**ماذا يعني هذا لك؟** تستطيع أن تبدأ اليوم، وهذه الأشياء تنفعك في حياتك العاديّة أيضًا.",
    lead: "These are not our own ideas. They come from the hadith on this page.",
    leadAr: "هذه ليست أفكارًا من عندنا. إنّها من الأحاديث التي في هذه الصفحة.",
    points: [
      { en: "**Know about it before it comes.** The Prophet ﷺ told us about these days so that they do not break us. When hard days come, the one who knows says “we were told about this”, and he does not fall apart.",
        ar: "**اعرف الأمر قبل أن يأتي.** أخبرنا النبيّ ﷺ عن هذه الأيّام حتّى لا تكسرنا. فإذا جاءت الأيّام الصعبة قال من يعرف: «لقد أُخبرنا بهذا»، ولم ينهَر." },
      { en: "**Stay away from trouble.** “Whoever finds a safe place, let him stay in it.” The same hadith warns us: whoever looks up at the trouble, it pulls him in. Watching it on your phone all day is also a way of looking.",
        ar: "**ابتعد عن الفتن.** «وَمَنْ وَجَدَ مَلْجَأً أَوْ مَعَاذًا فَلْيَعُذْ بِهِ». والحديث نفسه يحذّرنا: من تطلّع إلى الفتنة جذبته. ومتابعتها على الهاتف طول اليوم نوعٌ من التطلّع إليها أيضًا." },
      { en: "**Take nothing from the gold.** “Whoever is there, let him take nothing from it.” Decide it now, while it is easy. On the day itself your mind will tell you: only this one time.",
        ar: "**لا تأخذ من الذهب شيئًا.** «فَمَنْ حَضَرَهُ فَلَا يَأْخُذْ مِنْهُ شَيْئًا». قرّر هذا الآن وهو سهل. ففي ذلك اليوم سيقول لك عقلك: هذه المرّة فقط." },
      { en: "**Keep working until the last moment.** “If the Hour comes while one of you has a small palm tree in his hand, and he can plant it before it comes, let him plant it.” A palm tree needs years before it gives fruit. He told us to plant it anyway. So never give up.",
        ar: "**استمرّ في العمل حتّى آخر لحظة.** «إِنْ قَامَتِ السَّاعَةُ وَفِي يَدِ أَحَدِكُمْ فَسِيلَةٌ فَإِنِ اسْتَطَاعَ أَنْ لَا تَقُومَ حَتَّى يَغْرِسَهَا فَلْيَغْرِسْهَا». والفسيلة نخلةٌ صغيرة، تحتاج إلى سنواتٍ قبل أن تُثمر. ومع ذلك أمرنا أن نغرسها. فلا تيأس أبدًا." },
      { en: "**Be able, not helpless.** “Work hard for what helps you, ask Allah for help, and do not give up.” A job that you do well, a skill, a home that can manage by itself: this is strength.",
        ar: "**كن قادرًا، لا عاجزًا.** «احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ، وَلَا تَعْجِزْ». وظيفةٌ تتقنها، ومهارةٌ تعرفها، وبيتٌ يستطيع أن يدبّر أموره: هذه هي القوّة." },
      { en: "**Prepare for the Dajjal.** He is the one you were told about by name. Learn the first ten verses of Al-Kahf, and ask Allah to protect you from him at the end of every prayer.",
        ar: "**استعدّ للدجّال.** فهو الذي حُذّرتَ منه باسمه. احفظ أوّل عشر آياتٍ من سورة الكهف، واطلب من الله أن يحميك منه في آخر كلّ صلاة." }
    ],
    ref: "Safe place: Sahih al-Bukhari 3601; the gold: 7119; the palm tree: Musnad Ahmad 12981, Al-Adab al-Mufrad 479; strength: Sahih Muslim 2664; the Dajjal: Sahih Muslim 809 and 588",
    refAr: "المكان الآمن: صحيح البخاري ٣٦٠١؛ والذهب: ٧١١٩؛ والنخلة: مسند أحمد ١٢٩٨١، والأدب المفرد ٤٧٩؛ والقوّة: صحيح مسلم ٢٦٦٤؛ والدجّال: صحيح مسلم ٨٠٩ و٥٨٨",
    strength: "Sahih — except the palm tree hadith, which is outside the two Sahihs and graded Sahih by al-Albani",
    strengthAr: "صحيح — إلّا حديث النخلة فهو خارج الصحيحين، وصحّحه الألباني"
  },

  /** ------------------------------------------------ closing **/
  closing: {
    title: "Should we train with swords and arrows?",
    titleAr: "هل نتدرّب على السيف والسهم؟",
    plain: "**Yes, learn to shoot and to ride. But not because the machines will disappear.**\n\nSome people say: the hadith speak about swords and horses, so all our machines will be gone one day. No verse and no hadith says that.\n\nThe real reason is simpler: the Prophet ﷺ told us to learn these things, and he did not tie it to the end of time.\n\n**What it means for you:** keep your body strong. Learn a sport such as shooting or riding. And be very good at what gives strength today: science, industry, medicine, computers. **None of this allows anyone to raise a weapon against others.**",
    plainAr: "**نعم، تعلّم الرماية وركوب الخيل. لكن ليس لأنّ الآلات ستختفي.**\n\nيقول بعض الناس: الأحاديث تتكلّم عن السيوف والخيل، إذن ستذهب آلاتنا كلّها يومًا ما. وليس في القرآن ولا في الحديث ما يقول ذلك.\n\nوالسبب الحقيقيّ أبسط: أمرنا النبيّ ﷺ أن نتعلّم هذه الأشياء، ولم يربطها بآخر الزمان.\n\n**ماذا يعني هذا لك؟** حافظ على قوّة جسمك. وتعلّم رياضةً مثل الرماية أو ركوب الخيل. وأتقن ما يعطي القوّة اليوم: العلم، والصناعة، والطبّ، والحاسوب. **ولا شيء من هذا يسمح لأحدٍ أن يرفع سلاحًا على غيره.**",
    body: "The Prophet ﷺ stood on the minbar and read the verse that tells us to prepare all the strength we can. Then he said three times: “Strength is shooting.”\n\nHe also said that whoever learned to shoot and then left it “is not one of us”. And he said that good stays with horses “until the Day of Resurrection”.\n\nBut look at the words of the verse: **whatever you are able**. In his time, shooting decided the battle. Today other things decide it: knowledge, industry, medicine, computers. Whoever learns only the bow has kept the word and lost the meaning.\n\nAnd the hadith that people use as a proof? It says that the Muslims will burn the bows and shields of Gog and Magog as firewood for seven years. It speaks about their weapons, not about ours. It does not say that our machines will be gone.\n\n**One warning.** This is about a country that protects its people. It does not allow a person to take a weapon against others. And the next verse says: if they turn to peace, turn to it too.",
    bodyAr: "وقف النبيّ ﷺ على المنبر وقرأ ﴿وَأَعِدُّواْ لَهُم مَّا ٱسۡتَطَعۡتُم مِّن قُوَّةٖ﴾. ثمّ قال ثلاث مرّات: **أَلَا إِنَّ الْقُوَّةَ الرَّمْيُ.**\n\nوقال أيضًا إنّ من تعلّم الرماية ثمّ تركها «فَلَيْسَ مِنَّا». وأخبر أنّ الخير يبقى في الخيل «إِلَى يَوْمِ الْقِيَامَةِ».\n\nلكن انظر إلى كلمات الآية: ﴿مَّا ٱسۡتَطَعۡتُم﴾. في زمنه كانت الرماية تحسم المعركة. واليوم تحسمها أشياء أخرى: العلم، والصناعة، والطبّ، والحاسوب. فمن تعلّم القوس وحده فقد حفظ الكلمة وأضاع المعنى.\n\nوالحديث الذي يستدلّ به بعض الناس؟ يقول إنّ المسلمين سيحرقون أقواس يأجوج ومأجوج وتروسهم حطبًا سبع سنين. فهو يتكلّم عن أسلحتهم هم، لا عن أسلحتنا. ولا يقول إنّ آلاتنا ستختفي.\n\n**تنبيهٌ واحد.** هذا الكلام عن دولةٍ تحمي أهلها. ولا يسمح لشخصٍ أن يحمل سلاحًا على غيره. والآية التالية تقول: ﴿وَإِن جَنَحُواْ لِلسَّلۡمِ فَٱجۡنَحۡ لَهَا﴾.",
    ref: "Surah Al-Anfal (8:60-61); Sahih Muslim 1917 and 1919; Sahih al-Bukhari 2849; Sunan Ibn Majah 4076",
    refAr: "سورة الأنفال (٨:٦٠-٦١)؛ وصحيح مسلم ١٩١٧ و١٩١٩؛ وصحيح البخاري ٢٨٤٩؛ وسنن ابن ماجه ٤٠٧٦",
    strength: "The Quran and Sahih hadith — Ibn Majah 4076 is outside the two Sahihs, graded Sahih by al-Albani",
    strengthAr: "قرآنٌ وأحاديث صحيحة — وحديث ابن ماجه ٤٠٧٦ خارج الصحيحين، وصحّحه الألباني"
  }
};
