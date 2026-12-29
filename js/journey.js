/* ============================================================
   الرحلة — FROM DEATH TO PARADISE, STEP BY STEP
   ============================================================
   Written for someone who opens a page like this for the first time:
   short everyday sentences, "you", no word left unexplained, an example
   from daily life. Every step has two parts:
     1. what happens, told simply, with the verse or the hadith, its
        number and how strong it is, and
     2. the green box "What does this mean for you?": what to do about it.
        It never tells the step a second time.

   FOUR RULES. Keep them.

   1. NOTHING IS HERE WITHOUT A SOURCE. Every block names the verse or the
      hadith. Where a hadith is outside the two Sahihs, the scholar who
      graded it is named. What a scholar understood is called that.

   2. NO WEAK HADITH as a proof.

   3. NO GUESSING. Where the texts describe something without explaining
      how it happens, the page describes it and stops there. No physics,
      no chemistry.

   4. THE SAME IN BOTH LANGUAGES: the same paragraphs, the same facts.
      Verses are cut from js/quran-text, never typed.

   WHERE IT SHOWS: no section of its own. Each step opens under the stage
   it belongs to on judgement.html ("Read it in full"), so the page tells
   the sequence once. Before adding a step, check that the page does not
   already say it: the grave (js/grave.js), the Trumpet scenes (THE_END in
   js/signs.js), the angels and the stages themselves (js/judgement.js).
   ============================================================ */

const JOURNEY = [

/* ============================================================
   DEATH
   ============================================================ */
{
  id: "j-soul-taken",
  phase: "death",
  icon: "🕯️",
  title: "The angels come for the soul — and who comes depends on how you lived",
  titleAr: "تأتي الملائكة لتأخذ الروح — ومن يأتي يتوقّف على حياتك",
  lead: "The Prophet ﷺ told us what a dying person sees, and the people around the bed do not see it. Two people can die in the same hospital room, and two very different things happen.",
  leadAr: "أخبرنا النبيّ ﷺ بما يراه من يموت، ولا يراه الجالسون حول سريره. قد يموت اثنان في غرفةٍ واحدةٍ في المستشفى، ويحدث لهما شيئان مختلفان تمامًا.",
  body: [
    { h: "The believer: faces like the sun",
      hAr: "المؤمن: وجوهٌ كالشمس",
      en: "Al-Bara ibn Azib رضي الله عنه was with the Prophet ﷺ at a funeral. They sat down, and he ﷺ told them what happens.\n\nWhen a believer is leaving this world, angels come down to him from the sky. **Their faces are white and bright, as if they were the sun.** They bring a cloth from Paradise for his soul, and perfume from Paradise.\n\nThen the Angel of Death sits by his head and says: “O good soul, come out to forgiveness from Allah and to His pleasure.” And the soul comes out **as easily as a drop of water runs out of a waterskin.** (A waterskin is a leather bag in which people used to keep their water.)",
      ar: "كان البراء بن عازبٍ رضي الله عنه مع النبيّ ﷺ في جنازة. فجلسوا، وأخبرهم ﷺ بما يحدث.\n\nحين يترك المؤمن هذه الدنيا تنزل إليه ملائكةٌ من السماء. **وجوههم بيضاء مضيئة، كأنّها الشمس.** ومعهم قماشٌ من الجنّة لروحه، وعطرٌ من الجنّة.\n\nثمّ يجلس ملك الموت عند رأسه ويقول: «أيّتها النفس الطيّبة، اخرجي إلى مغفرةٍ من الله ورضوان». فتخرج الروح **بسهولة، كما تسيل قطرة الماء من فم السقاء.** (والسقاء كيسٌ من الجلد كان الناس يحفظون فيه الماء.)",
      ref: "Musnad Ahmad 18534, the whole hadith; part of it is in Sunan Abi Dawud 4753 — al-Bara ibn Azib",
      refAr: "مسند أحمد ١٨٥٣٤، وفيه الحديث كاملًا؛ وجزءٌ منه في سنن أبي داود ٤٧٥٣ — عن البراء بن عازب",
      strength: "Outside the two Sahihs — graded Sahih by al-Albani",
      strengthAr: "خارج الصحيحين — صحّحه الألباني" },
    { h: "The angels in the sky ask: what is this good soul?",
      hAr: "تسأل ملائكة السماء: ما هذه الروح الطيّبة؟",
      en: "The angels do not leave the soul in the hand of the Angel of Death, not even for the blink of an eye. They wrap it in that cloth and that perfume, **and it smells like the best musk on the earth.** Musk is a very fine perfume.\n\nThen they carry it up. Every group of angels that they pass asks: “What is this good soul?” And they answer with his name: **the most beautiful name that people called him by.**",
      ar: "لا تترك الملائكة الروح في يد ملك الموت، ولا طرفة عين. يلفّونها في ذلك القماش وذلك العطر، **فتخرج منها رائحةٌ كأطيب مسكٍ على الأرض.** والمسك عطرٌ جميلٌ جدًّا.\n\nثمّ يصعدون بها. وكلّ جماعةٍ من الملائكة يمرّون عليها تسأل: «ما هذه الروح الطيّبة؟» فيجيبون باسمه: **أجمل اسمٍ كان الناس ينادونه به.**",
      ref: "Musnad Ahmad 18534 — al-Bara ibn Azib",
      refAr: "مسند أحمد ١٨٥٣٤ — عن البراء بن عازب",
      strength: "Outside the two Sahihs — graded Sahih by al-Albani",
      strengthAr: "خارج الصحيحين — صحّحه الألباني" },
    { h: "The one who rejected Allah: dark faces and rough cloth",
      hAr: "والذي كفر بالله: وجوهٌ سوداء وقماشٌ خشن",
      en: "For him everything is the opposite. The angels who come to him have dark faces, and they bring rough cloth made of hair. The Angel of Death says: “O bad soul, come out to the anger of Allah.”\n\nHis soul does not want to come out. It is pulled out **like an iron skewer with many hooks out of wet wool.** Think of how the wool catches on it and tears. It smells like the worst dead body on the earth. And when the angels in the sky ask who it is, the answer is **the ugliest name that he was called by.**",
      ar: "عنده كلّ شيءٍ بالعكس. الملائكة الذين يأتون إليه وجوههم سوداء، ومعهم قماشٌ خشنٌ من الشعر. ويقول ملك الموت: «أيّتها النفس الخبيثة، اخرجي إلى سخطٍ من الله وغضب».\n\nولا تريد روحه أن تخرج. فتُنزع **كما يُنزع سيخٌ من حديدٍ كثير الخطاطيف من صوفٍ مبلول.** تخيّل كيف يتعلّق به الصوف ويتمزّق. وتكون رائحتها كأسوأ جثّةٍ على الأرض. وحين تسأل ملائكة السماء عنه، يكون الجواب **أقبح اسمٍ كان يُنادى به.**",
      ref: "Musnad Ahmad 18534 — al-Bara ibn Azib",
      refAr: "مسند أحمد ١٨٥٣٤ — عن البراء بن عازب",
      strength: "Outside the two Sahihs — graded Sahih by al-Albani",
      strengthAr: "خارج الصحيحين — صحّحه الألباني" }
  ],
  plain: {
    lead: "How you live now decides who comes to you at the end. The angels bring only what fits your life.",
    leadAr: "طريقة حياتك الآن هي التي تحدّد من يأتي إليك في النهاية. فالملائكة لا تأتي إلّا بما يناسب حياتك.",
    groups: [
      { points: [
          { en: "It is normal to be afraid of dying. But look at the first words that a believer hears: <strong>forgiveness</strong>, and <strong>pleasure</strong>.",
            ar: "من الطبيعيّ أن تخاف من الموت. لكن انظر إلى أوّل كلامٍ يسمعه المؤمن: <strong>مغفرة</strong>، و<strong>رضوان</strong>." },
          { en: "Your name is known up there. Ask yourself tonight: <strong>what would the angels call me?</strong>",
            ar: "اسمك معروفٌ هناك في السماء. فاسأل نفسك الليلة: <strong>بماذا ستناديني الملائكة؟</strong>" },
          { en: "Nobody chooses his day. So put right today what you would not like to die with: an old sin, a debt, a quarrel.",
            ar: "لا أحد يختار يومه. فأصلِح اليوم ما لا تحبّ أن تموت عليه: ذنبًا قديمًا، أو دَينًا، أو خصامًا." }
        ] }
    ]
  }
},
{
  id: "j-ascent",
  phase: "death",
  icon: "🪜",
  title: "The soul goes up to the sky — does the gate open?",
  titleAr: "الروح تصعد إلى السماء — فهل يُفتح لها الباب؟",
  lead: "After death the soul goes up. Then it comes back to the body in the grave. Many people have never heard this part.",
  leadAr: "بعد الموت تصعد الروح. ثمّ ترجع إلى الجسد في القبر. وكثيرٌ من الناس لم يسمعوا بهذا الجزء.",
  body: [
    { h: "The good soul: every gate opens",
      hAr: "الروح الطيّبة: كلّ بابٍ يُفتح",
      en: "The angels carry it to the first sky and ask for the gate to be opened. It opens. The angels of that sky go with it to the next one, and so on, up to the seventh sky.\n\nThen Allah says: “Write the book of My servant in **Illiyyun**, and take him back to the earth. From it I created them, to it I return them, and from it I bring them out once more.”\n\n**What is Illiyyun?** The word comes from “high”. The Quran says that the record of the good people is kept there (83:18–20).",
      ar: "تصعد بها الملائكة إلى السماء الأولى، ويطلبون أن يُفتح الباب. فيُفتح. وتمشي معها ملائكة تلك السماء إلى السماء التي بعدها، وهكذا حتى السماء السابعة.\n\nثمّ يقول الله: «اكتبوا كتاب عبدي في **علّيّين**، وأعيدوه إلى الأرض، فإنّي منها خلقتهم، وفيها أعيدهم، ومنها أُخرجهم تارةً أخرى».\n\n**ما علّيّون؟** الكلمة من العلوّ، أي الارتفاع. وقال القرآن إنّ كتاب الصالحين محفوظٌ هناك (٨٣:١٨–٢٠).",
      ref: "Musnad Ahmad 18534 — al-Bara ibn Azib; Surah Al-Mutaffifin (83:18–20)",
      refAr: "مسند أحمد ١٨٥٣٤ — عن البراء بن عازب؛ سورة المطفّفين (٨٣:١٨–٢٠)",
      strength: "Outside the two Sahihs — graded Sahih by al-Albani",
      strengthAr: "خارج الصحيحين — صحّحه الألباني" },
    { h: "The other soul: the gate stays closed",
      hAr: "الروح الأخرى: يبقى الباب مغلقًا",
      en: "The angels take the other soul up too, and ask for the gate to be opened. **It is not opened.** Here the Prophet ﷺ read this verse: “The gates of the sky will not be opened for them, and they will not enter Paradise until a camel goes through the eye of a needle.” (7:40) That means: never.\n\nThen Allah says: “Write his book in **Sijjin**, in the lowest earth”, and his soul is thrown down. Sijjin is close to the Arabic word for a prison.\n\nAnd the Prophet ﷺ read another verse: “Whoever gives Allah partners is like someone who fell from the sky, and the birds snatched him, or the wind threw him down in a place far away.” (22:31)",
      ar: "وتصعد الملائكة بالروح الأخرى أيضًا، ويطلبون أن يُفتح الباب. **فلا يُفتح لها.** وهنا قرأ النبيّ ﷺ هذه الآية: ﴿لَا تُفَتَّحُ لَهُمۡ أَبۡوَٰبُ ٱلسَّمَآءِ وَلَا يَدۡخُلُونَ ٱلۡجَنَّةَ حَتَّىٰ يَلِجَ ٱلۡجَمَلُ فِي سَمِّ ٱلۡخِيَاطِۚ﴾ (الأعراف: ٤٠). وسَمّ الخياط ثقب الإبرة. فالمعنى: لن يدخلوها أبدًا.\n\nثمّ يقول الله: «اكتبوا كتابه في **سجّين**، في الأرض السفلى»، فتُرمى روحه إلى الأسفل. وسجّين كلمةٌ قريبةٌ من السجن.\n\nوقرأ النبيّ ﷺ آيةً أخرى: ﴿وَمَن يُشۡرِكۡ بِٱللَّهِ فَكَأَنَّمَا خَرَّ مِنَ ٱلسَّمَآءِ فَتَخۡطَفُهُ ٱلطَّيۡرُ أَوۡ تَهۡوِي بِهِ ٱلرِّيحُ فِي مَكَانٖ سَحِيقٖ﴾ (الحجّ: ٣١)، أي من جعل لله شركاء فهو كمن سقط من السماء، فخطفته الطير، أو رمته الريح في مكانٍ بعيد.",
      ref: "Musnad Ahmad 18534 — al-Bara ibn Azib; Surah Al-A'raf (7:40); Surah Al-Hajj (22:31)",
      refAr: "مسند أحمد ١٨٥٣٤ — عن البراء بن عازب؛ سورة الأعراف (٧:٤٠)؛ سورة الحجّ (٢٢:٣١)",
      strength: "The hadith: outside the two Sahihs, graded Sahih by al-Albani. The two verses: Quran",
      strengthAr: "الحديث: خارج الصحيحين، صحّحه الألباني. والآيتان: قرآن" },
    { h: "Then both souls come back",
      hAr: "ثمّ ترجع الروحان",
      en: "After this, each soul is put back into its body in the grave, the good one and the other one. Then two angels come and ask three questions. That is the next stage on this page.",
      ar: "بعد هذا تُعاد كلّ روحٍ إلى جسدها في القبر، الطيّبة والأخرى. ثمّ يأتي ملكان ويسألان ثلاثة أسئلة. وهذه هي المرحلة التالية في هذه الصفحة.",
      ref: "Musnad Ahmad 18534 — al-Bara ibn Azib",
      refAr: "مسند أحمد ١٨٥٣٤ — عن البراء بن عازب",
      strength: "Outside the two Sahihs — graded Sahih by al-Albani",
      strengthAr: "خارج الصحيحين — صحّحه الألباني" }
  ],
  plain: {
    lead: "Money does not open that gate. A famous family does not open it, and a big job does not open it.",
    leadAr: "المال لا يفتح ذلك الباب. ولا تفتحه عائلةٌ مشهورة، ولا وظيفةٌ كبيرة.",
    groups: [
      { points: [
          { en: "What goes up with you is <strong>what you believed and what you did.</strong>",
            ar: "الذي يصعد معك هو <strong>ما آمنت به وما عملته.</strong>" },
          { en: "Your book is being written every day that you live. The good thing that nobody saw is in it too.",
            ar: "كتابك يُكتب في كلّ يومٍ تعيشه. والخير الذي لم يره أحدٌ مكتوبٌ فيه أيضًا." }
        ] }
    ]
  }
},
{
  id: "j-washing",
  phase: "death",
  icon: "🤲",
  title: "Meanwhile, here: how your body is washed, wrapped and carried",
  titleAr: "وفي الوقت نفسه هنا: كيف يُغسل جسدك ويُكفَّن ويُحمل",
  lead: "This is the part that other people do for you. One day you may have to do it for someone you love, so it is good to know it.",
  leadAr: "هذا هو الجزء الذي يفعله غيرك لك. وقد يأتي يومٌ تفعله أنت لشخصٍ تحبّه، فمن الخير أن تعرفه.",
  body: [
    { h: "The washing",
      hAr: "الغُسل",
      en: "When one of his daughters died, the Prophet ﷺ told the women who washed her: “Wash her three times, or five, or more than that if you think it is needed, with water and lotus leaves. And put camphor in the last wash.” He also said: “Begin with her right side, and with the parts that are washed in wudu.”\n\n**Lotus leaves** were used like soap. **Camphor** is a white stuff with a clean, strong smell. And the number should be odd: three, five or seven.",
      ar: "لمّا ماتت إحدى بناته قال النبيّ ﷺ للنساء اللاتي يغسلنها: «اغسلنها ثلاثًا، أو خمسًا، أو أكثر من ذلك إن رأيتنّ ذلك، بماءٍ وسدر، واجعلن في الآخرة كافورًا». وقال أيضًا: «ابدأن بميامنها ومواضع الوضوء منها»، أي بجانبها الأيمن وبالأعضاء التي تُغسل في الوضوء.\n\n**السدر** ورق شجرٍ كانوا يستعملونه مثل الصابون. و**الكافور** مادّةٌ بيضاء رائحتها نظيفةٌ قويّة. ويكون العدد فرديًّا: ثلاثًا أو خمسًا أو سبعًا.",
      ref: "Sahih al-Bukhari 1253, 1254 and 1255; Sahih Muslim 939 — Umm Atiyyah",
      refAr: "صحيح البخاري ١٢٥٣ و١٢٥٤ و١٢٥٥؛ وصحيح مسلم ٩٣٩ — عن أمّ عطيّة",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },
    { h: "The cloth",
      hAr: "الكفن",
      en: "The Prophet ﷺ himself was wrapped in **three white cotton cloths**, without a shirt and without a turban. That is all. A rich man and a poor man are wrapped in the same simple cloth.\n\nThere is one special case: someone who dies in ihram, in the clothes of the pilgrim. A man fell from his camel at Arafat and died. The Prophet ﷺ said: “Wash him with water and lotus leaves, and wrap him in two cloths. Do not perfume him and do not cover his head, because he will be raised on the Day of Resurrection saying **labbayk**.” Labbayk means “Here I am, O Allah!”, and it is what the pilgrims say.",
      ar: "كُفِّن النبيّ ﷺ نفسه في **ثلاثة أثوابٍ بيضاء من القطن**، بلا قميصٍ ولا عمامة. هذا كلّ شيء. فالغنيّ والفقير يُلفّان في القماش البسيط نفسه.\n\nوهناك حالةٌ خاصّة: من يموت وهو مُحرِم، أي في ملابس الحجّ. سقط رجلٌ عن جمله في عرفة فمات. فقال النبيّ ﷺ: «اغسلوه بماءٍ وسدر، وكفّنوه في ثوبين، ولا تحنّطوه ولا تخمّروا رأسه، فإنّه يُبعث يوم القيامة ملبّيًا». أي لا تعطّروه ولا تغطّوا رأسه، لأنّه سيقوم وهو يقول **لبّيك**. ومعنى لبّيك «ها أنا ذا يا الله!»، وهي ما يقوله الحجّاج.",
      ref: "Sahih al-Bukhari 1264 and 1265; Sahih Muslim 941 and 1206 — Aishah and Ibn Abbas",
      refAr: "صحيح البخاري ١٢٦٤ و١٢٦٥؛ وصحيح مسلم ٩٤١ و١٢٠٦ — عن عائشة وابن عبّاس",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },
    { h: "Do not delay it, and walk with it",
      hAr: "لا تؤخّرها، وامشِ معها",
      en: "He ﷺ said: “Hurry with the funeral. If the dead person was good, you are bringing him to something good. And if not, it is something bad that you are taking off your shoulders.”\n\nAnd he ﷺ said that whoever stays with the funeral until the prayer has one **qirat** of reward, and whoever stays until the burial has two. A qirat is a tiny weight that people used for gold. So they asked: “What are the two qirats?” He said: “Like two huge mountains.”",
      ar: "قال ﷺ: «أسرعوا بالجنازة، فإن تك صالحةً فخيرٌ تقدّمونها إليه، وإن يك سوى ذلك فشرٌّ تضعونه عن رقابكم». أي إن كان الميّت صالحًا فأنتم توصلونه إلى خير، وإن لم يكن كذلك فهو شرٌّ تنزلونه عن أكتافكم.\n\nوقال ﷺ إنّ من بقي مع الجنازة حتى الصلاة فله **قيراطٌ** من الأجر، ومن بقي حتى الدفن فله قيراطان. والقيراط وزنٌ صغيرٌ جدًّا كان الناس يزنون به الذهب. فسألوه: «وما القيراطان؟» قال: «مثل الجبلين العظيمين».",
      ref: "Sahih al-Bukhari 1315 and 1325; Sahih Muslim 944 and 945 — Abu Hurairah",
      refAr: "صحيح البخاري ١٣١٥ و١٣٢٥؛ وصحيح مسلم ٩٤٤ و٩٤٥ — عن أبي هريرة",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" }
  ],
  plain: {
    lead: "One day people will do this for you, and then they will go home. Until that day, you can do it for others.",
    leadAr: "سيأتي يومٌ يفعل الناس فيه هذا لك، ثمّ يرجعون إلى بيوتهم. وإلى ذلك اليوم تستطيع أن تفعله لغيرك.",
    groups: [
      { points: [
          { en: "When a neighbour or a colleague dies, <strong>go to the prayer, and stay for the burial if you can.</strong> You give an hour or two, and you get a reward like two mountains.",
            ar: "إذا مات جارٌ أو زميل، <strong>فاذهب إلى صلاة الجنازة، وابقَ حتى الدفن إن استطعت.</strong> تعطي ساعةً أو ساعتين، وتأخذ أجرًا مثل جبلين." },
          { en: "Learn how a dead person is washed. In many mosques there is someone who can show you.",
            ar: "تعلّم كيف يُغسل الميّت. ففي كثيرٍ من المساجد من يستطيع أن يريك." },
          { en: "Nothing that you own goes into that cloth with you. So send some of it ahead now, as charity.",
            ar: "لا يدخل معك في ذلك القماش شيءٌ ممّا تملك. فأرسل بعضه أمامك من الآن، صدقةً." }
        ] }
    ]
  }
},

/* ============================================================
   THE DAY
   ============================================================ */
{
  id: "j-sun-sweat",
  phase: "rising",
  icon: "☀️",
  title: "The heat, and the sweat that goes up",
  titleAr: "الحرّ، والعرق الذي يرتفع",
  lead: "How near does the sun come? And why does one person sweat more than the one next to him?",
  leadAr: "كم تقترب الشمس؟ ولماذا يعرق إنسانٌ أكثر من الذي بجانبه؟",
  body: [
    { h: "The sun comes close",
      hAr: "تقترب الشمس",
      en: "People stand on the empty white land that you read about in the stage before. There is no wall and no tree there, so there is no shade. And everyone is there at the same time, the first people and the last (56:49–50).\n\nThe Prophet ﷺ said: “The sun will be brought near to people on the Day of Resurrection, until it is as far from them as a **mil**.” In Arabic, “mil” can be a mile. It can also be the small stick with which people put kohl on their eyes. The man who passed this hadith on to us said: “By Allah, I do not know which of the two he meant.” **He did not know, so he did not guess.** In both cases the sun is terribly near.",
      ar: "يقف الناس على الأرض البيضاء الخالية التي قرأت عنها في المرحلة السابقة. ليس فيها حائطٌ ولا شجرة، فلا يوجد ظلّ. والجميع هناك في وقتٍ واحد، أوّل الناس وآخرهم (٥٦:٤٩–٥٠).\n\nقال النبيّ ﷺ: «تُدنى الشمس يوم القيامة من الخلق، حتى تكون منهم كمقدار **ميل**». والميل في العربيّة مسافةٌ على الطريق. وهو أيضًا العود الصغير الذي يضع به الناس الكحل في العين. وقال الرجل الذي نقل إلينا هذا الحديث: «فوالله ما أدري ما يعني بالميل»، أي لا أدري أيّهما أراد. **لم يعرف، فلم يخمّن.** وفي الحالتين هي قريبةٌ جدًّا.",
      ref: "Sahih Muslim 2864 — al-Miqdad ibn al-Aswad; Surah Al-Waqi'ah (56:49–50)",
      refAr: "صحيح مسلم ٢٨٦٤ — عن المقداد بن الأسود؛ سورة الواقعة (٥٦:٤٩–٥٠)",
      strength: "Sahih — narrated by Muslim",
      strengthAr: "صحيح — رواه مسلم" },
    { h: "The sweat goes up, not down",
      hAr: "العرق يصعد ولا ينزل",
      en: "He ﷺ said that people will be in sweat **according to their deeds.** For some it comes up to the ankles, for others to the knees, for others to the waist. And for some it comes up to the mouth. He ﷺ pointed to his own mouth when he said it.\n\nRead that again, because it is strange. When you sweat today, it runs down and is gone. On that Day it comes up around you, like water in a pool. And two people stand next to each other in the same heat: one has it at his ankles, and the other has it at his mouth. **The difference between them is not the weather. It is what they did.**",
      ar: "وقال ﷺ إنّ الناس يكونون في العرق **على قدر أعمالهم.** فمنهم من يصل العرق إلى كعبيه، ومنهم من يصل إلى ركبتيه، ومنهم من يصل إلى وسطه. ومنهم من يصل إلى فمه. وأشار ﷺ إلى فمه وهو يقولها.\n\nاقرأ هذا مرّةً أخرى، فهو عجيب. حين تعرق اليوم ينزل العرق ويذهب. أمّا في ذلك اليوم فيرتفع من حولك، كالماء في حوض السباحة. ويقف اثنان جنبًا إلى جنبٍ في الحرّ نفسه: أحدهما عرقه عند كعبيه، والآخر عرقه عند فمه. **والفرق بينهما ليس الجوّ. بل ما عملاه.**",
      ref: "Sahih Muslim 2864 — al-Miqdad ibn al-Aswad",
      refAr: "صحيح مسلم ٢٨٦٤ — عن المقداد بن الأسود",
      strength: "Sahih — narrated by Muslim",
      strengthAr: "صحيح — رواه مسلم" }
  ],
  plain: {
    lead: "On that Day you cannot buy shade. But you can earn it now.",
    leadAr: "في ذلك اليوم لا تستطيع أن تشتري الظلّ. لكنّك تستطيع أن تكسبه الآن.",
    groups: [
      { points: [
          { en: "Seven kinds of people will be in the shade of Allah. You can read about them in the stage <strong>“Seven in the shade of Allah”</strong>. Choose one of the seven and begin today.",
            ar: "سبعة أنواعٍ من الناس يكونون في ظلّ الله. وتستطيع أن تقرأ عنهم في مرحلة <strong>«سبعةٌ في ظلّ الله»</strong>. فاختر واحدًا من السبعة وابدأ اليوم." },
          { en: "Are you hot and tired on the way to something good, to the mosque, to your work, to a sick friend? Remember that other heat. It makes this one easier.",
            ar: "هل أتعبك الحرّ في طريقك إلى خير: إلى المسجد، أو إلى عملك، أو إلى صديقٍ مريض؟ تذكّر ذلك الحرّ الآخر، يهُن عليك هذا." }
        ] }
    ]
  }
},
{
  id: "j-hawd",
  phase: "account",
  icon: "🫗",
  title: "The Basin — one drink, and you are never thirsty again",
  titleAr: "الحوض — شربةٌ واحدة، ولا تعطش بعدها أبدًا",
  lead: "People have been thirsty for a very long time. And then there is water, and the Prophet ﷺ is standing next to it.",
  leadAr: "عطش الناس وقتًا طويلًا جدًّا. ثمّ يأتي الماء، والنبيّ ﷺ واقفٌ عنده.",
  body: [
    { h: "What is it like?",
      hAr: "كيف هو؟",
      en: "The Prophet ﷺ said: “My Basin is a journey of a month. Its water is whiter than milk, it smells better than musk, and its cups are like the stars of the sky. **Whoever drinks from it will never be thirsty again.**”\n\nSo it is not a small pool. You would need a month to go across it. And there are as many cups as there are stars.",
      ar: "قال النبيّ ﷺ: «حوضي مسيرة شهر، ماؤه أبيض من اللبن، وريحه أطيب من المسك، وكيزانه كنجوم السماء، **من شرب منها فلا يظمأ أبدًا**». والكيزان هي الأكواب، ويظمأ أي يعطش.\n\nفهو ليس بركةً صغيرة. بل تحتاج إلى شهرٍ لتقطعه. وأكوابه كثيرةٌ كالنجوم.",
      ref: "Sahih al-Bukhari 6579; Sahih Muslim 2292 — Abdullah ibn Amr",
      refAr: "صحيح البخاري ٦٥٧٩؛ وصحيح مسلم ٢٢٩٢ — عن عبد الله بن عمرو",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },
    { h: "Who is sent away from it?",
      hAr: "من الذين يُبعدون عنه؟",
      en: "In the stage above you read that some people will be kept away from him ﷺ. When he is told what they did after him, he says: **“Away, away with those who changed after me!”**\n\nWho are they? The scholar an-Nawawi wrote down three answers. Some said: hypocrites, who only looked like believers. Some said: people who left Islam after he ﷺ died. And some said: Muslims who did big sins, or who added new things to the religion. They are sent away as a punishment, and then Allah may have mercy on them.",
      ar: "قرأت في المرحلة بالأعلى أنّ بعض الناس يُمنعون من الوصول إليه ﷺ. وحين يُقال له ماذا فعلوا بعده يقول: **«سحقًا سحقًا لمن بدّل بعدي»**، أي بُعدًا لهم.\n\nفمن هم؟ كتب العالِم النوويّ ثلاثة أجوبة. قال بعضهم: هم منافقون، كانوا مؤمنين في الظاهر فقط. وقال بعضهم: هم ناسٌ تركوا الإسلام بعد موته ﷺ. وقال بعضهم: هم مسلمون فعلوا ذنوبًا كبيرة، أو أضافوا إلى الدين أشياء جديدة. فيُبعدون عقوبةً لهم، ثمّ قد يرحمهم الله.",
      ref: "Sahih al-Bukhari 7050 and 7051; Sahih Muslim 2291 — Sahl ibn Sa'd and Abu Sa'id al-Khudri; an-Nawawi, Sharh Sahih Muslim",
      refAr: "صحيح البخاري ٧٠٥٠ و٧٠٥١؛ وصحيح مسلم ٢٢٩١ — عن سهل بن سعد وأبي سعيد الخدري؛ والنووي، شرح صحيح مسلم",
      strength: "The hadith: Sahih, agreed upon. Who they are: what the scholars understood",
      strengthAr: "الحديث: صحيح، متّفقٌ عليه. ومن هم: ما فهمه العلماء" }
  ],
  plain: {
    lead: "You want to meet him ﷺ there. So hold on to what he really taught.",
    leadAr: "أنت تريد أن تلقاه ﷺ هناك. فتمسّك بما علّمه حقًّا.",
    groups: [
      { points: [
          { en: "Did someone tell you “this is part of the religion”? Ask him kindly: <strong>did the Prophet ﷺ do it, and where is it written?</strong>",
            ar: "هل قال لك أحد: «هذا من الدين»؟ فاسأله بلطف: <strong>هل فعله النبيّ ﷺ، وأين هو مكتوب؟</strong>" },
          { en: "It is not enough to say “I am one of his people”. What counts is to stay on his way until the end.",
            ar: "لا يكفي أن تقول «أنا من أمّته». المهمّ أن تبقى على طريقه إلى النهاية." },
          { en: "When you drink cold water on a hot day, say alhamdulillah, and ask Allah for a drink from the Basin.",
            ar: "حين تشرب ماءً باردًا في يومٍ حارّ، فقل الحمد لله، واسأل الله شربةً من الحوض." }
        ] }
    ]
  }
},
{
  id: "j-books-scales",
  phase: "account",
  icon: "📜",
  title: "An easy account or a hard one — and what makes the Scales heavy",
  titleAr: "حسابٌ سهلٌ أم حسابٌ صعب؟ — وما الذي يُثقل الميزان؟",
  lead: "Two things happen here, and people often mix them up. First you are given your book. Then your deeds are weighed.",
  leadAr: "يحدث هنا شيئان، وكثيرًا ما يخلط الناس بينهما. أوّلًا تأخذ كتابك. ثمّ تُوزن أعمالك.",
  body: [
    { h: "What is an “easy account”?",
      hAr: "ما هو «الحساب اليسير»؟",
      en: "The Quran says that the one who gets his book in his right hand will have an easy account, and will go back to his people happy (84:7–9).\n\nAishah رضي الله عنها once heard the Prophet ﷺ say: “Nobody is called to account without being ruined.” She did not understand, so she asked: does Allah not speak of an easy account?\n\nHe ﷺ said: **“That is only the showing.”** Their deeds are shown to them, and they go on. “But whoever is questioned about every detail is ruined.”",
      ar: "قال القرآن إنّ من يأخذ كتابه بيمينه يكون حسابه سهلًا، ويرجع إلى أهله مسرورًا (٨٤:٧–٩).\n\nوسمعت عائشة رضي الله عنها النبيّ ﷺ مرّةً يقول: «ليس أحدٌ يُحاسَب إلّا هلك». فلم تفهم، فسألته: ألم يذكر الله حسابًا سهلًا؟\n\nفقال ﷺ: **«ذاك العرض»**، أي تُعرض عليهم أعمالهم فقط، ثمّ يمضون. «ومن نوقش الحساب هلك»، أي من سُئل عن كلّ صغيرةٍ وكبيرةٍ هلك.",
      ref: "Surah Al-Inshiqaq (84:7–9); Sahih al-Bukhari 4939; Sahih Muslim 2876 — Aishah",
      refAr: "سورة الانشقاق (٨٤:٧–٩)؛ وصحيح البخاري ٤٩٣٩؛ وصحيح مسلم ٢٨٧٦ — عن عائشة",
      strength: "Quran; and Sahih, agreed upon (al-Bukhari and Muslim)",
      strengthAr: "قرآن؛ وصحيحٌ متّفقٌ عليه (البخاري ومسلم)" },
    { h: "The book that comes from behind",
      hAr: "الكتاب الذي يأتي من الخلف",
      en: "“And whoever is given his book from behind his back will call out for his own end.” (84:10–11) He wishes that he could die and be finished, so that he does not have to see what is coming.\n\nIn another surah such a person gets his book in his left hand (69:25). Ibn Kathir explained how the two fit together: he takes it with his left hand, and that hand is bent behind his back.",
      ar: "﴿وَأَمَّا مَنۡ أُوتِيَ كِتَٰبَهُۥ وَرَآءَ ظَهۡرِهِۦ • فَسَوۡفَ يَدۡعُواْ ثُبُورٗا﴾ (الانشقاق: ١٠–١١). والثبور هو الهلاك. فهو يتمنّى أن يموت وينتهي، حتى لا يرى ما ينتظره.\n\nوفي سورةٍ أخرى يأخذ مثل هذا الإنسان كتابه بشماله (٦٩:٢٥). وشرح ابن كثير كيف يجتمع الأمران: يأخذه بشماله، وتلك اليد مثنيّةٌ خلف ظهره.",
      ref: "Surah Al-Inshiqaq (84:10–11); Surah Al-Haqqah (69:25); Tafsir Ibn Kathir on 84:10",
      refAr: "سورة الانشقاق (٨٤:١٠–١١)؛ سورة الحاقّة (٦٩:٢٥)؛ وتفسير ابن كثير للآية ٨٤:١٠",
      strength: "Quran; and how Ibn Kathir explained it",
      strengthAr: "قرآن؛ وشرح ابن كثيرٍ له" },
    { h: "What is heavy on the Scales?",
      hAr: "ما الذي يثقل في الميزان؟",
      en: "**Good character.** The Prophet ﷺ said: “Nothing is heavier on the Scales than good character.”\n\n**And an honest “la ilaha illa Allah”.** He ﷺ told us about a man for whom ninety-nine scrolls are opened. They are full of his sins, and each one is as long as the eye can see. He has no excuse, and he thinks that he is lost. Then a small card is brought out. On it is written: “I bear witness that there is no god but Allah, and that Muhammad is His servant and messenger.” The scrolls are put on one side and the card on the other. **And the card is heavier.**\n\nDoes this mean that the words alone are enough, and that sins do not matter? No. Many people say these words, and some of them are punished. This man said them with a heart that really meant them.",
      ar: "**حُسن الخُلُق.** قال النبيّ ﷺ: «ما من شيءٍ أثقل في الميزان من حُسن الخُلُق».\n\n**و«لا إله إلّا الله» الصادقة.** أخبرنا ﷺ عن رجلٍ تُفتح له تسعةٌ وتسعون سجلًّا. وهي مليئةٌ بذنوبه، وكلّ واحدٍ منها طويلٌ على مدّ البصر. وليس عنده عذر، فيظنّ أنّه هلك. ثمّ تخرج له بطاقةٌ صغيرةٌ مكتوبٌ فيها: «أشهد أن لا إله إلّا الله، وأشهد أنّ محمّدًا عبده ورسوله». فتوضع السجلّات في جهةٍ والبطاقة في جهة. **فتكون البطاقة أثقل.**\n\nفهل معنى هذا أنّ الكلمة وحدها تكفي، وأنّ الذنوب لا تضرّ؟ لا. فكثيرٌ من الناس يقولون هذه الكلمة، وبعضهم يُعذَّب. أمّا هذا الرجل فقالها بقلبٍ صادق.",
      ref: "Sunan Abi Dawud 4799 — Abu ad-Darda; Jami' at-Tirmidhi 2639 and Sunan Ibn Majah 4300 — Abdullah ibn Amr",
      refAr: "سنن أبي داود ٤٧٩٩ — عن أبي الدرداء؛ وجامع الترمذي ٢٦٣٩ وسنن ابن ماجه ٤٣٠٠ — عن عبد الله بن عمرو",
      strength: "Outside the two Sahihs — both graded Sahih by al-Albani. The last lines: how scholars explain it",
      strengthAr: "خارج الصحيحين — صحّحهما الألباني. والسطور الأخيرة: شرح العلماء" }
  ],
  plain: {
    lead: "Your book is being written now, and the pen is in your hand.",
    leadAr: "كتابك يُكتب الآن، والقلم في يدك.",
    groups: [
      { points: [
          { en: "<strong>Good character begins at home.</strong> Be kind to your parents, your wife or husband, and your children first. There nobody is watching, except Allah.",
            ar: "<strong>حُسن الخُلُق يبدأ من البيت.</strong> كن طيّبًا مع والديك وزوجك وأولادك أوّلًا. فهناك لا يراك أحدٌ إلّا الله." },
          { en: "Do not say about a sin “it is only small”, and do not say about a good deed “it is too small”. Both are weighed.",
            ar: "لا تقل عن ذنب: «هو صغير»، ولا تقل عن خير: «هو قليل». فكلاهما يُوزن." },
          { en: "Before you sleep, look back at your day for one minute. What would you not like to find in your book? Ask Allah to forgive it, tonight.",
            ar: "قبل أن تنام، انظر إلى يومك دقيقةً واحدة. ما الذي لا تحبّ أن تجده في كتابك؟ اطلب من الله أن يغفره، الليلة." }
        ] }
    ]
  }
},
{
  id: "j-najwa",
  phase: "account",
  icon: "🤫",
  title: "Alone with Allah — He hides your sins, and then He forgives them",
  titleAr: "وحدك مع الله — يستر ذنوبك، ثمّ يغفرها",
  lead: "The account of a believer stays between him and Allah. This is one of the kindest moments of that Day.",
  leadAr: "حساب المؤمن يبقى بينه وبين الله. وهذا من أرحم ما في ذلك اليوم.",
  body: [
    { h: "The talk that nobody else hears",
      hAr: "الكلام الذي لا يسمعه غيرهما",
      en: "Ibn Umar رضي الله عنهما heard the Prophet ﷺ tell it. Allah brings the believer near and covers him. Then He asks: “Do you know this sin? Do you know that sin?” He says: “Yes, my Lord.” It goes on, one sin after another, until he is sure that he is lost.\n\nThen Allah says: **“I covered them for you in the world, and today I forgive them for you.”** And he is given the book of his good deeds.",
      ar: "سمعه ابن عمر رضي الله عنهما من النبيّ ﷺ. يُدني الله المؤمن، أي يقرّبه، ويستره. ثمّ يسأله: «أتعرف ذنب كذا؟ أتعرف ذنب كذا؟» فيقول: «نعم أيْ ربّ». ويستمرّ ذلك ذنبًا بعد ذنب، حتى يتأكّد أنّه هلك.\n\nفيقول الله: **«سترتها عليك في الدنيا، وأنا أغفرها لك اليوم»**. ثمّ يُعطى كتاب حسناته.",
      ref: "Sahih al-Bukhari 2441; Sahih Muslim 2768 — Ibn Umar",
      refAr: "صحيح البخاري ٢٤٤١؛ وصحيح مسلم ٢٧٦٨ — عن ابن عمر",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },
    { h: "And the others",
      hAr: "وأمّا الآخرون",
      en: "The disbelievers and the hypocrites are not covered. The same hadith says that the witnesses will say, for everyone to hear: “These are the ones who lied about their Lord. The curse of Allah is on those who do wrong.” (11:18)",
      ar: "أمّا الكافرون والمنافقون فلا يُسترون. وفي الحديث نفسه أنّ الشهود يقولون، والجميع يسمع: ﴿هَٰٓؤُلَآءِ ٱلَّذِينَ كَذَبُواْ عَلَىٰ رَبِّهِمۡۚ أَلَا لَعۡنَةُ ٱللَّهِ عَلَى ٱلظَّٰلِمِينَ﴾ (هود: ١٨).",
      ref: "Sahih al-Bukhari 2441; Surah Hud (11:18)",
      refAr: "صحيح البخاري ٢٤٤١؛ سورة هود (١١:١٨)",
      strength: "Sahih; and Quran",
      strengthAr: "صحيح؛ وقرآن" },
    { h: "Allah will speak to every one of you",
      hAr: "سيكلّم الله كلّ واحدٍ منكم",
      en: "The Prophet ﷺ said: “There is none of you whose Lord will not speak to him, with no translator between them. He will look to his right and see only what he did. He will look to his left and see only what he did. He will look in front of him and see only the Fire. So protect yourselves from the Fire, **even with half a date.**”\n\nAnd one of those who passed the hadith on added: **“… even with a kind word.”**",
      ar: "قال النبيّ ﷺ: «ما منكم أحدٌ إلّا سيكلّمه ربّه، ليس بينه وبينه ترجمان، فينظر أيمن منه فلا يرى إلّا ما قدّم من عمله، وينظر أشأم منه فلا يرى إلّا ما قدّم، وينظر بين يديه فلا يرى إلّا النار تلقاء وجهه، فاتّقوا النار **ولو بشقّ تمرة**». أشأم منه أي عن شماله، وشقّ التمرة نصفها.\n\nوزاد أحد الذين نقلوا الحديث: **«ولو بكلمةٍ طيّبة»**.",
      ref: "Sahih al-Bukhari 7512 and 1413; Sahih Muslim 1016 — Adiy ibn Hatim",
      refAr: "صحيح البخاري ٧٥١٢ و١٤١٣؛ وصحيح مسلم ١٠١٦ — عن عديّ بن حاتم",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" }
  ],
  plain: {
    lead: "If Allah has hidden your sin from people, do not uncover it yourself. Tell Him, not them.",
    leadAr: "إذا ستر الله ذنبك عن الناس، فلا تكشفه أنت. قل له هو، ولا تقل لهم.",
    groups: [
      { points: [
          { en: "Do not tell your friends about your sins, and do not post them. The Prophet ﷺ warned us about people who sin at night, and in the morning they tell everyone, although Allah had hidden it (al-Bukhari 6069).",
            ar: "لا تحكِ ذنوبك لأصدقائك، ولا تنشرها. فقد حذّرنا النبيّ ﷺ ممّن يذنب بالليل ثمّ يخبر الناس في الصباح، وقد ستره الله (البخاري ٦٠٦٩)." },
          { en: "And do not uncover the sins of others. “Whoever covers a Muslim, Allah will cover him on the Day of Resurrection” (al-Bukhari 2442).",
            ar: "ولا تكشف ذنوب غيرك. «ومن ستر مسلمًا ستره الله يوم القيامة» (البخاري ٢٤٤٢)." },
          { en: "Give something small today. And if you have nothing to give, say something kind to somebody.",
            ar: "أعطِ شيئًا صغيرًا اليوم. وإن لم يكن عندك ما تعطيه، فقل لأحدٍ كلمةً طيّبة." }
        ] }
    ]
  }
},
{
  id: "j-sirat",
  phase: "end2",
  icon: "🌉",
  title: "The Bridge over Hell — and what carries you across",
  titleAr: "الصراط فوق جهنّم — وما الذي يحملك إلى الجهة الأخرى",
  lead: "There is no way around it. The only question is how you get across.",
  leadAr: "لا يوجد طريقٌ حوله. والسؤال الوحيد هو: كيف ستعبره؟",
  body: [
    { h: "The bridge and its hooks",
      hAr: "الجسر وخطاطيفه",
      en: "The Prophet ﷺ said that the bridge is put over Hell, and that he and his people are the first to cross. Nobody speaks at that time except the messengers, and their words are: **“O Allah, keep them safe, keep them safe!”**\n\nOn it there are hooks, like the thorns of a desert plant called sa'dan. But only Allah knows how big they are. They catch people **according to their deeds.**",
      ar: "قال النبيّ ﷺ إنّ الجسر يُوضع فوق جهنّم، وإنّه هو وأمّته أوّل من يعبر. ولا يتكلّم أحدٌ وقتها إلّا الرسل، وكلامهم: **«اللهمّ سلّم سلّم»**، أي نجِّهم يا الله.\n\nوعليه خطاطيف، مثل شوك نباتٍ في الصحراء اسمه السعدان. لكن لا يعلم كم حجمها إلّا الله. وهي تخطف الناس **على قدر أعمالهم.**",
      ref: "Sahih al-Bukhari 806; Sahih Muslim 182 — Abu Hurairah",
      refAr: "صحيح البخاري ٨٠٦؛ وصحيح مسلم ١٨٢ — عن أبي هريرة",
      strength: "Sahih — agreed upon (al-Bukhari and Muslim)",
      strengthAr: "صحيح — متّفقٌ عليه (البخاري ومسلم)" },
    { h: "What carries you is what you did",
      hAr: "الذي يحملك هو عملك",
      en: "The first ones go across like lightning. Others follow like the wind, like birds, like fast horses, like men who run. He ﷺ said: **“Their deeds carry them.”** And at the end come people whose deeds are too weak to carry them. One of them can only crawl.\n\nSo there are three kinds: some come across safe, some are scratched and still saved, and some fall into the Fire.\n\nAnd where is the Prophet ﷺ? He is standing at the Bridge, and he is saying: “My Lord, keep them safe, keep them safe!”",
      ar: "يعبر الأوّلون كالبرق. ويأتي بعدهم غيرهم كالريح، وكالطير، وكالخيل السريعة، وكالرجال الذين يركضون. قال ﷺ: **«تجري بهم أعمالهم»**، أي أعمالهم هي التي تحملهم. وفي الآخر يأتي ناسٌ أعمالهم أضعف من أن تحملهم. ومنهم من لا يستطيع إلّا أن يزحف.\n\nفهم ثلاثة أنواع: من يعبر سالمًا، ومن يُخدش وينجو، ومن يسقط في النار.\n\nوأين النبيّ ﷺ؟ إنّه واقفٌ على الصراط يقول: «ربِّ سلّم سلّم».",
      ref: "Sahih Muslim 195 — Hudhayfah and Abu Hurairah; Sahih Muslim 183 and Sahih al-Bukhari 7439 — Abu Sa'id al-Khudri",
      refAr: "صحيح مسلم ١٩٥ — عن حذيفة وأبي هريرة؛ وصحيح مسلم ١٨٣ وصحيح البخاري ٧٤٣٩ — عن أبي سعيد الخدري",
      strength: "Sahih",
      strengthAr: "صحيح" },
    { h: "Two that stand at the sides of the Bridge",
      hAr: "اثنتان تقفان على جانبي الصراط",
      en: "In the same hadith in Sahih Muslim there is something that many people have never heard. **Trust and family ties are sent, and they stand on the two sides of the Bridge**, one on the right and one on the left.\n\n**Trust** (amanah) is everything that people left in your hands: their money, their secrets, the work that you are paid for. **Family ties** (rahim) are your relatives, and whether you kept in touch with them.\n\nWhy do they stand there? An-Nawawi wrote: because these two matter so much. And he passed on the words of another scholar: they ask everyone who wants to cross for their right.",
      ar: "في الحديث نفسه في صحيح مسلم شيءٌ لم يسمع به كثيرٌ من الناس. **تُرسَل الأمانة والرحم، فتقفان على جانبي الصراط**، واحدةٌ عن اليمين وواحدةٌ عن الشمال.\n\n**الأمانة** كلّ ما تركه الناس في يدك: أموالهم، وأسرارهم، والعمل الذي تأخذ عليه أجرًا. و**الرحم** أقاربك، وهل بقيت على صلةٍ بهم.\n\nولماذا تقفان هناك؟ كتب النوويّ: لأنّ أمرهما عظيم. ونقل كلام عالمٍ آخر: إنّهما تطلبان حقّهما من كلّ من يريد أن يعبر.",
      ref: "Sahih Muslim 195 — Hudhayfah and Abu Hurairah; an-Nawawi, Sharh Sahih Muslim",
      refAr: "صحيح مسلم ١٩٥ — عن حذيفة وأبي هريرة؛ والنووي، شرح صحيح مسلم",
      strength: "The hadith: Sahih, narrated by Muslim. Why they stand there: what scholars said",
      strengthAr: "الحديث: صحيح، رواه مسلم. ولماذا تقفان هناك: كلام العلماء" }
  ],
  plain: {
    lead: "The Bridge is still to come, but you are choosing your speed now.",
    leadAr: "الصراط لم يأتِ بعد، لكنّك تختار سرعتك الآن.",
    groups: [
      { points: [
          { en: "<strong>Trust:</strong> give back what is not yours. The money you borrowed, the tool from your neighbour, the hours that your boss pays you for.",
            ar: "<strong>الأمانة:</strong> أعِد ما ليس لك. المال الذي استلفته، والأداة التي أخذتها من جارك، والساعات التي يدفع لك صاحب العمل أجرها." },
          { en: "<strong>Family ties:</strong> think of a relative whom you have not called for months. Call today, even if it was his turn.",
            ar: "<strong>صلة الرحم:</strong> فكّر في قريبٍ لم تتّصل به منذ شهور. اتّصل به اليوم، حتى لو كان الدور عليه." }
        ] }
    ]
  }
},
{
  id: "j-qantarah",
  phase: "end2",
  icon: "⚖️",
  title: "The last stop, al-Qantarah — people settle what is between them",
  titleAr: "المحطّة الأخيرة، القنطرة — يصفّي الناس ما بينهم",
  lead: "You are across the Bridge. Paradise is near. And there is still one stop.",
  leadAr: "عبرتَ الصراط. والجنّة قريبة. وبقيت محطّةٌ واحدة.",
  body: [
    { h: "A small bridge before Paradise",
      hAr: "جسرٌ صغيرٌ قبل الجنّة",
      en: "The Prophet ﷺ said that when the believers are safe from the Fire, they are stopped on a small bridge between Paradise and the Fire. There they settle the wrongs that they did to each other in the world. **Only when they are clean are they allowed into Paradise.**\n\nAnd he ﷺ swore by Allah: each of them will find his home in Paradise more easily than he found his home in this world.\n\nBut did people not already pay each other back, in the stage about rights? The scholar al-Qurtubi explained it: these are believers whom Allah knows to have enough good deeds. Even after they have paid, something is left. So they go in.",
      ar: "قال النبيّ ﷺ إنّ المؤمنين إذا نجوا من النار يُوقَفون على جسرٍ صغيرٍ بين الجنّة والنار. وهناك يصفّون ما كان بينهم من ظلمٍ في الدنيا. **ولا يُؤذن لهم في دخول الجنّة إلّا حين يصيرون أنقياء.**\n\nوأقسم ﷺ بالله: كلّ واحدٍ منهم يعرف بيته في الجنّة أحسن ممّا كان يعرف بيته في الدنيا.\n\nلكن ألم يردّ الناس الحقوق من قبل، في مرحلة الحقوق؟ شرح العالِم القرطبيّ ذلك: هؤلاء مؤمنون علم الله أنّ حسناتهم تكفي. فحتّى بعد أن يدفعوا ما عليهم يبقى لهم شيء. فيدخلون.",
      ref: "Sahih al-Bukhari 2440 and 6535 — Abu Sa'id al-Khudri; al-Qurtubi's words are in Fath al-Bari",
      refAr: "صحيح البخاري ٢٤٤٠ و٦٥٣٥ — عن أبي سعيد الخدري؛ وكلام القرطبي في فتح الباري",
      strength: "Sahih — narrated by al-Bukhari",
      strengthAr: "صحيح — رواه البخاري" }
  ],
  plain: {
    lead: "These are good people, people of Paradise. And still something small between two of them makes them wait.",
    leadAr: "هؤلاء ناسٌ صالحون، من أهل الجنّة. ومع ذلك يؤخّرهم شيءٌ صغيرٌ بين اثنين منهم.",
    groups: [
      { points: [
          { en: "Whom would you not like to meet on that small bridge? Write to him today: <strong>“If I wronged you, please forgive me.”</strong>",
            ar: "من الذي لا تحبّ أن تلقاه على ذلك الجسر الصغير؟ اكتب إليه اليوم: <strong>«إن كنت ظلمتك فسامحني»</strong>." },
          { en: "And forgive the one who wronged you. Then there is nothing left for the two of you to stop for.",
            ar: "وسامح من ظلمك. فلا يبقى بينكما شيءٌ تقفان من أجله." }
        ] }
    ]
  }
},

/* ============================================================
   PARADISE
   ============================================================ */
{
  id: "j-paradise-entry",
  phase: "end2",
  icon: "🚪",
  title: "Going in — how to have all eight gates open, and the first meal",
  titleAr: "الدخول — كيف تُفتح لك الأبواب الثمانية كلّها، وأوّل طعام",
  lead: "Can one person choose any gate he likes? And what do people eat first?",
  leadAr: "هل يستطيع إنسانٌ أن يختار أيّ بابٍ يحبّ؟ وماذا يأكل الناس أوّلًا؟",
  body: [
    { h: "All eight gates",
      hAr: "الأبواب الثمانية كلّها",
      en: "The Prophet ﷺ said that whoever makes wudu well and then says: “I bear witness that there is no god but Allah, alone, without a partner, and I bear witness that Muhammad is His servant and messenger” — **the eight gates of Paradise are opened for him, and he goes in through whichever he likes.**\n\nIt takes a few seconds. And you make wudu again and again, every day.",
      ar: "قال النبيّ ﷺ إنّ من توضّأ فأحسن الوضوء ثمّ قال: «أشهد أن لا إله إلّا الله وحده لا شريك له، وأشهد أنّ محمّدًا عبده ورسوله»، **فُتحت له أبواب الجنّة الثمانية، يدخل من أيّها شاء.**\n\nلا يأخذ هذا إلّا ثواني. وأنت تتوضّأ مرّةً بعد مرّة، كلّ يوم.",
      ref: "Sahih Muslim 234 — Umar and Uqbah ibn Amir",
      refAr: "صحيح مسلم ٢٣٤ — عن عمر وعقبة بن عامر",
      strength: "Sahih — narrated by Muslim",
      strengthAr: "صحيح — رواه مسلم" },
    { h: "The first meal",
      hAr: "أوّل طعام",
      en: "A learned Jewish man asked the Prophet ﷺ: what is brought to them when they enter Paradise? He ﷺ said: **“The extra piece of the liver of the fish.”** (It is a small piece that hangs on the liver.) “And what do they eat after it?” He said: “The ox of Paradise, which used to graze at its edges, is slaughtered for them.” “And what do they drink with it?” He said: “From a spring there called **Salsabil**.”\n\nAnd there is bread. He ﷺ said that on that Day the earth will be one loaf of bread, which the Almighty turns over in His hand, as one of you turns over his bread on a journey. **It is the welcome meal for the people of Paradise.**",
      ar: "سأل عالِمٌ يهوديٌّ النبيّ ﷺ: ماذا يُقدَّم لهم حين يدخلون الجنّة؟ فقال ﷺ: **«زيادة كبد النون»**. (والنون هو الحوت، وزيادة كبده قطعةٌ صغيرةٌ معلّقةٌ بها.) «فما غذاؤهم على إثرها؟» قال: «يُنحر لهم ثور الجنّة الذي كان يأكل من أطرافها». «فما شرابهم عليه؟» قال: «من عينٍ فيها تُسمّى **سلسبيلًا**».\n\nوهناك خبز. قال ﷺ إنّ الأرض تكون في ذلك اليوم رغيفًا واحدًا، يقلّبه الجبّار بيده، كما يقلّب أحدكم خبزه في السفر. **وهو طعام الضيافة لأهل الجنّة.**",
      ref: "Sahih Muslim 315 — Thawban; Sahih al-Bukhari 3329 — Anas; Sahih al-Bukhari 6520 and Sahih Muslim 2792 — Abu Sa'id al-Khudri",
      refAr: "صحيح مسلم ٣١٥ — عن ثوبان؛ وصحيح البخاري ٣٣٢٩ — عن أنس؛ وصحيح البخاري ٦٥٢٠ وصحيح مسلم ٢٧٩٢ — عن أبي سعيد الخدري",
      strength: "Sahih",
      strengthAr: "صحيح" }
  ],
  plain: {
    lead: "The gates are nearer than you think.",
    leadAr: "الأبواب أقرب ممّا تظنّ.",
    groups: [
      { points: [
          { en: "Learn that one sentence by heart, and say it after your next wudu.",
            ar: "احفظ تلك الجملة الواحدة، وقلها بعد وضوئك القادم." },
          { en: "When a guest comes to you, you bring him the best that you have. <strong>And there, you are the guest.</strong>",
            ar: "حين يأتيك ضيفٌ تقدّم له أحسن ما عندك. <strong>وهناك، أنت الضيف.</strong>" }
        ] }
    ]
  }
},
{
  id: "j-jannah-life",
  phase: "end2",
  icon: "🏡",
  title: "Life in Paradise — your body, your food, your family, your day",
  titleAr: "الحياة في الجنّة — جسدك، وطعامك، وأهلك، ويومك",
  lead: "What is a normal day like there? This is what the Quran and the Prophet ﷺ told us, and not what people make up.",
  leadAr: "كيف يكون اليوم العاديّ هناك؟ هذا ما أخبرنا به القرآن والنبيّ ﷺ، لا ما يؤلّفه الناس.",
  body: [
    { h: "Your body",
      hAr: "جسدك",
      en: "The Prophet ﷺ said that a voice will call to the people of Paradise: **“You will be healthy and never be ill. You will live and never die. You will be young and never grow old. You will be happy and never be sad.”**\n\nThe first group who go in look like the full moon. And another hadith says that everyone there is thirty or thirty-three years old.",
      ar: "قال النبيّ ﷺ إنّ مناديًا ينادي أهل الجنّة: **«إنّ لكم أن تصحّوا فلا تسقموا أبدًا، وإنّ لكم أن تحيوا فلا تموتوا أبدًا، وإنّ لكم أن تشبّوا فلا تهرموا أبدًا، وإنّ لكم أن تنعموا فلا تبتئسوا أبدًا».** أي لا مرض، ولا موت، ولا شيخوخة، ولا حزن.\n\nوأوّل جماعةٍ تدخل تكون كالقمر ليلة البدر. وفي حديثٍ آخر أنّ كلّ واحدٍ هناك عمره ثلاثون أو ثلاثٌ وثلاثون سنة.",
      ref: "Sahih Muslim 2837 — Abu Sa'id al-Khudri and Abu Hurairah; Sahih al-Bukhari 3245 and Sahih Muslim 2834 — Abu Hurairah; Jami' at-Tirmidhi 2545 — Mu'adh ibn Jabal",
      refAr: "صحيح مسلم ٢٨٣٧ — عن أبي سعيد الخدري وأبي هريرة؛ وصحيح البخاري ٣٢٤٥ وصحيح مسلم ٢٨٣٤ — عن أبي هريرة؛ وجامع الترمذي ٢٥٤٥ — عن معاذ بن جبل",
      strength: "Sahih. The hadith about the age is outside the two Sahihs — graded Hasan by al-Albani",
      strengthAr: "صحيح. أمّا حديث العمر فخارج الصحيحين — حسّنه الألباني" },
    { h: "Your food",
      hAr: "طعامك",
      en: "“We will give them more and more fruit and meat, whatever they like.” (52:22) The fruit there never runs out, and nobody keeps it from you (56:33). And the Quran speaks of four kinds of rivers: water that never goes bad, milk whose taste never changes, wine that is a joy to those who drink it, and pure honey (47:15). The wine of Paradise makes nobody drunk and gives nobody a headache (56:19).\n\n**This may surprise you:** nobody needs a toilet there. The Prophet ﷺ said that they eat and drink, but they do not go to the toilet and they do not blow their noses. The food leaves the body as a burp and as sweat that smells like musk.",
      ar: "﴿وَأَمۡدَدۡنَٰهُم بِفَٰكِهَةٖ وَلَحۡمٖ مِّمَّا يَشۡتَهُونَ﴾ (الطور: ٢٢). والفاكهة هناك ﴿لَّا مَقۡطُوعَةٖ وَلَا مَمۡنُوعَةٖ﴾ (الواقعة: ٣٣)، أي لا تنتهي، ولا يمنعها أحدٌ عنك. وذكر القرآن أربعة أنواعٍ من الأنهار: ﴿أَنۡهَٰرٞ مِّن مَّآءٍ غَيۡرِ ءَاسِنٖ وَأَنۡهَٰرٞ مِّن لَّبَنٖ لَّمۡ يَتَغَيَّرۡ طَعۡمُهُۥ وَأَنۡهَٰرٞ مِّنۡ خَمۡرٖ لَّذَّةٖ لِّلشَّٰرِبِينَ وَأَنۡهَٰرٞ مِّنۡ عَسَلٖ مُّصَفّٗىۖ﴾ (محمّد: ١٥). فهي ماءٌ لا يفسد، ولبنٌ لا يتغيّر طعمه، وخمرٌ لذيذةٌ لمن يشربها، وعسلٌ صافٍ. وخمر الجنّة لا تُسكر أحدًا، ولا تسبّب صداعًا (٥٦:١٩).\n\n**وهذا قد يفاجئك:** لا يحتاج أحدٌ هناك إلى الحمّام. قال النبيّ ﷺ إنّهم يأكلون ويشربون، ولا يدخلون الخلاء ولا يمتخطون. ويخرج الطعام من الجسد تجشّؤًا، وعرقًا رائحته كالمسك.",
      ref: "Surah At-Tur (52:22); Surah Al-Waqi'ah (56:19, 56:33); Surah Muhammad (47:15); Sahih Muslim 2835 — Jabir",
      refAr: "سورة الطور (٥٢:٢٢)؛ سورة الواقعة (٥٦:١٩، ٥٦:٣٣)؛ سورة محمّد (٤٧:١٥)؛ وصحيح مسلم ٢٨٣٥ — عن جابر",
      strength: "Quran; and Sahih, narrated by Muslim",
      strengthAr: "قرآن؛ وصحيحٌ رواه مسلم" },
    { h: "Your family",
      hAr: "أهلك",
      en: "Will you see them again? “Gardens where they will live forever. They will go in, together with those of their parents, their wives and husbands, and their children who were good.” (13:23)\n\nAnd what if your child believed, but did less than you? Then Allah brings him up to you, and takes nothing away from you. This is how Ibn Abbas رضي الله عنهما explained 52:21.\n\nAnd nobody there is angry with anybody. Allah takes every old grudge out of their hearts, and they sit facing each other like brothers (15:47).",
      ar: "هل ستراهم من جديد؟ ﴿جَنَّٰتُ عَدۡنٖ يَدۡخُلُونَهَا وَمَن صَلَحَ مِنۡ ءَابَآئِهِمۡ وَأَزۡوَٰجِهِمۡ وَذُرِّيَّٰتِهِمۡۖ﴾ (الرعد: ٢٣). أي يدخلونها ومعهم الصالحون من آبائهم وأزواجهم وأولادهم.\n\nوماذا لو آمن ولدك، وكان عمله أقلّ من عملك؟ يرفعه الله إليك، ولا ينقصك شيئًا. هكذا شرح ابن عبّاس رضي الله عنهما الآية ٥٢:٢١.\n\nولا يغضب أحدٌ هناك من أحد. ينزع الله من قلوبهم كلّ حقدٍ قديم، ويجلسون كالإخوة، وجوه بعضهم إلى بعض: ﴿وَنَزَعۡنَا مَا فِي صُدُورِهِم مِّنۡ غِلٍّ إِخۡوَٰنًا عَلَىٰ سُرُرٖ مُّتَقَٰبِلِينَ﴾ (الحجر: ٤٧).",
      ref: "Surah Ar-Ra'd (13:23); Surah At-Tur (52:21) and Tafsir Ibn Kathir on it; Surah Al-Hijr (15:47)",
      refAr: "سورة الرعد (١٣:٢٣)؛ سورة الطور (٥٢:٢١) وتفسير ابن كثيرٍ لها؛ سورة الحجر (١٥:٤٧)",
      strength: "Quran; and how Ibn Abbas explained it",
      strengthAr: "قرآن؛ وشرح ابن عبّاسٍ له" },
    { h: "What you hear, and what you say",
      hAr: "ماذا تسمع، وماذا تقول",
      en: "“They will hear no empty talk there and nothing sinful, only the words: peace, peace.” (56:25–26) They say “Glory be to You, O Allah”, they greet each other with “peace”, and the end of what they say is “All praise belongs to Allah, the Lord of the worlds” (10:10). It does not make them tired. The Prophet ﷺ said that praising Allah comes to them **the way breathing comes to you.**\n\nAnd all this is only the part that we can understand. Allah said: “I have prepared for My good servants what no eye has seen, what no ear has heard, and what no heart has ever thought of.”",
      ar: "﴿لَا يَسۡمَعُونَ فِيهَا لَغۡوٗا وَلَا تَأۡثِيمًا • إِلَّا قِيلٗا سَلَٰمٗا سَلَٰمٗا﴾ (الواقعة: ٢٥–٢٦). أي لا كلامًا فارغًا ولا إثمًا، بل السلام فقط. ﴿دَعۡوَىٰهُمۡ فِيهَا سُبۡحَٰنَكَ ٱللَّهُمَّ وَتَحِيَّتُهُمۡ فِيهَا سَلَٰمٞۚ وَءَاخِرُ دَعۡوَىٰهُمۡ أَنِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ﴾ (يونس: ١٠). ولا يتعبهم ذلك. قال النبيّ ﷺ إنّ التسبيح يأتيهم **كما يأتيك النَّفَس.**\n\nوهذا كلّه هو الجزء الذي نستطيع أن نفهمه فقط. قال الله: «أعددتُ لعبادي الصالحين ما لا عينٌ رأت، ولا أذنٌ سمعت، ولا خطر على قلب بشر».",
      ref: "Surah Al-Waqi'ah (56:25–26); Surah Yunus (10:10); Sahih Muslim 2835 — Jabir; Sahih al-Bukhari 3244 and Sahih Muslim 2824 — Abu Hurairah",
      refAr: "سورة الواقعة (٥٦:٢٥–٢٦)؛ سورة يونس (١٠:١٠)؛ وصحيح مسلم ٢٨٣٥ — عن جابر؛ وصحيح البخاري ٣٢٤٤ وصحيح مسلم ٢٨٢٤ — عن أبي هريرة",
      strength: "Quran; and Sahih",
      strengthAr: "قرآن؛ وصحيح" }
  ],
  plain: {
    lead: "Everything that makes you tired here is not there: illness, old age, bills, quarrels, goodbyes.",
    leadAr: "كلّ ما يتعبك هنا غير موجودٍ هناك: المرض، والكبر، والفواتير، والخصام، والوداع.",
    groups: [
      { points: [
          { en: "Have you lost someone who believed? <strong>You can meet again.</strong> Pray for them, give charity for them, and live so that you go to the same place.",
            ar: "هل فقدت شخصًا كان مؤمنًا؟ <strong>تستطيعان أن تلتقيا من جديد.</strong> ادعُ له، وتصدّق عنه، وعِش بحيث تذهب إلى المكان نفسه." },
          { en: "Did you give up something haram? You lost nothing. What is there is better, and it does not end.",
            ar: "هل تركت شيئًا حرامًا؟ لم تخسر شيئًا. فما هناك أحسن، ولا ينتهي." },
          { en: "Teach your children to pray and to believe. It is the best way to be together forever.",
            ar: "علّم أولادك الصلاة والإيمان. فهذه أحسن طريقةٍ لتكونوا معًا إلى الأبد." }
        ] }
    ]
  }
},
{
  id: "j-jannah-greatest",
  phase: "end2",
  icon: "✨",
  title: "The best thing of all in Paradise",
  titleAr: "أحسن شيءٍ في الجنّة كلّها",
  lead: "They already have everything. And then they are asked one more question.",
  leadAr: "عندهم كلّ شيء. ثمّ يُسألون سؤالًا آخر.",
  body: [
    { h: "“Do you want anything more?”",
      hAr: "«تريدون شيئًا أزيدكم؟»",
      en: "The Prophet ﷺ said: when the people of Paradise have gone into Paradise, Allah will say: “Do you want anything more from Me?” They will say: “Did You not make our faces bright? Did You not let us into Paradise, and save us from the Fire?” They cannot think of anything else to ask for.\n\nThen the veil is taken away, and they look at their Lord. **Nothing that they were given is dearer to them than this.**\n\nThe Quran tells us about it too: “Faces, on that Day, will be bright, looking at their Lord.” (75:22–23) And: “For those who did good there is the best, and more.” (10:26) “The best” is Paradise. And the Prophet ﷺ read this verse right after the hadith: so “more” is to look at Allah.",
      ar: "قال النبيّ ﷺ: إذا دخل أهل الجنّة الجنّة يقول الله تبارك وتعالى: «تريدون شيئًا أزيدكم؟» فيقولون: «ألم تبيّض وجوهنا؟ ألم تدخلنا الجنّة وتنجّنا من النار؟» فلا يجدون شيئًا آخر يطلبونه.\n\nثمّ يُكشف الحجاب، فينظرون إلى ربّهم. **وما أُعطوا شيئًا أحبّ إليهم من هذا.**\n\nوأخبرنا القرآن بذلك أيضًا: ﴿وُجُوهٞ يَوۡمَئِذٖ نَّاضِرَةٌ • إِلَىٰ رَبِّهَا نَاظِرَةٞ﴾ (القيامة: ٢٢–٢٣). وقال: ﴿۞ لِّلَّذِينَ أَحۡسَنُواْ ٱلۡحُسۡنَىٰ وَزِيَادَةٞۖ﴾ (يونس: ٢٦). فالحسنى هي الجنّة. وقرأ النبيّ ﷺ هذه الآية بعد الحديث مباشرة: فالزيادة هي النظر إلى الله.",
      ref: "Sahih Muslim 181 — Suhayb; Surah Al-Qiyamah (75:22–23); Surah Yunus (10:26)",
      refAr: "صحيح مسلم ١٨١ — عن صهيب؛ سورة القيامة (٧٥:٢٢–٢٣)؛ سورة يونس (١٠:٢٦)",
      strength: "Sahih, narrated by Muslim; and Quran",
      strengthAr: "صحيح، رواه مسلم؛ وقرآن" }
  ],
  plain: {
    lead: "Paradise is wonderful. And the best thing in it is to see the One who made it.",
    leadAr: "الجنّة رائعة. وأحسن ما فيها أن ترى الذي خلقها.",
    groups: [
      { points: [
          { en: "One night the moon was full, and the Prophet ﷺ said: “You will see your Lord as you see this moon.” And then he told them what to do: <strong>“So if you can, do not miss the prayer before sunrise and the prayer before sunset.”</strong> These are Fajr and Asr (al-Bukhari 554).",
            ar: "في ليلةٍ كان القمر فيها بدرًا قال النبيّ ﷺ: «إنّكم سترون ربّكم كما ترون هذا القمر». ثمّ أخبرهم ماذا يفعلون: <strong>«فإن استطعتم أن لا تُغلبوا على صلاةٍ قبل طلوع الشمس وقبل غروبها فافعلوا»</strong>. وهما الفجر والعصر (البخاري ٥٥٤)." },
          { en: "So begin with Fajr tomorrow. Put your phone away early tonight, and set the alarm.",
            ar: "فابدأ بفجر الغد. ضع هاتفك بعيدًا مبكّرًا الليلة، واضبط المنبّه." }
        ] }
    ]
  }
}

];
