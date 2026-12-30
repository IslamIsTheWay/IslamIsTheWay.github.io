# -*- coding: utf-8 -*-
"""The names of the pages that tools/build-topic-pages.py writes, and the
short answers on them. Everything else on those pages comes from js/*.js.

THE NAMES ARE THE WORDS PEOPLE TYPE. On 30 December 2026 the owner asked that
the site appear when somebody searches "about something of Islam or the Quran
or how to live or the problems that we face", in other people's words and not
ours. So the titles below follow what Google itself suggests while one types
(collected that day: "is music haram", "who was ...", «قصة سيدنا ...»،
«هل يجوز ...»، «شرح حديث ...»), and each page answers its own title in its
first lines.

RULES
  1. A title promises only what its page holds.
  2. A short answer is taken from the text of its own page (js/scholars.js,
     js/misunderstood.js): nothing new, no side taken that the page does not
     take, and where scholars differ it says so.
  3. Never a Quran phrase typed here; the builder looks for it and stops.
"""

# id in js/scholars.js or js/misunderstood.js -> the page.
#   slug, (h1 en, h1 ar), (title en, title ar) or None, (short en, short ar), life areas
ANSWERS = [
    ("fq-music", "is-music-haram",
     ("Is music haram in Islam?", "هل الموسيقى حرام؟"),
     ("Is music haram in Islam? What the scholars say", "هل الموسيقى حرام؟ أقوال العلماء والدليل"),
     ("Most scholars of the four schools said that musical instruments are forbidden, because of a hadith in al-Bukhari. The hand drum (the duff) at "
      "weddings and on Eid is allowed. A smaller number of scholars, Ibn Hazm the best known of them, allowed music. The first view has the stronger "
      "proof, and nobody should insult a person who follows the other.",
      "أكثر علماء المذاهب الأربعة قالوا إنّ آلات الموسيقى حرام، لحديثٍ في صحيح البخاري. والدفّ في العرس والعيد جائز. وقلّةٌ من العلماء، أشهرهم ابن حزم، "
      "أباحوا الموسيقى. والقول الأوّل أقوى دليلًا، ولا يُهان من أخذ بالقول الآخر."),
     ["time", "habits"]),
    ("fq-bank-interest", "is-bank-interest-haram",
     ("Is bank interest haram? What each side says", "هل فوائد البنوك حرام؟ ماذا يقول كلّ فريق"),
     ("Is bank interest haram? What each side says", "هل فوائد البنوك حرام؟ أقوال العلماء بكلام بسيط"),
     ("All scholars agree that riba is forbidden. But is the money you put in a bank a loan? Most scholars and the international fiqh academies say yes, so "
      "its fixed interest is riba. Egypt's Dar al-Ifta says it is a contract to invest money, and allows it. The first view is the safer one for your religion.",
      "كلّ العلماء متّفقون على أنّ الربا حرام. لكن هل المال الذي تضعه في البنك قرض؟ أكثر العلماء والمجامع الفقهية الدولية يقولون: نعم، ففائدته المحدّدة ربا. "
      "ودار الإفتاء المصرية تقول: هو عقدٌ لاستثمار المال، وتُجيزه. والقول الأوّل هو الأحوط لدينك."),
     ["money", "giving"]),
    ("fq-missed-prayers", "missed-prayers",
     ("I did not pray for years. Do I have to make up the missed prayers?", "تركت الصلاة سنين. هل يلزمني قضاؤها؟ وكيف؟"),
     ("Years of missed prayers in Islam: do I have to make them up?", "قضاء الصلوات الفائتة لسنوات: هل يلزمني؟ وكيف أقضيها؟"),
     ("Start praying today: on this all scholars agree. About the years that passed they differ. Most of them say: make them up, one old prayer with each "
      "prayer of today. This is also the fatwa of Egypt's Dar al-Ifta. Ibn Taymiyyah, Ibn Baz and Ibn Uthaymeen say: repent sincerely, keep to the prayer, "
      "and pray many extra prayers.",
      "ابدأ الصلاة من اليوم: على هذا اتّفق العلماء كلّهم. أمّا السنون التي مضت فاختلفوا فيها. أكثرهم يقولون: اقضها، مع كلّ صلاةٍ من صلوات اليوم صلاةٌ ممّا فات. "
      "وهذه فتوى دار الإفتاء المصرية أيضًا. وابن تيمية وابن باز وابن عثيمين يقولون: تُب بصدق، وحافظ على الصلاة، وأكثر من النوافل."),
     ["prayer", "repentance"]),
    ("fq-waswas", "waswas-in-wudu-and-prayer",
     ("Always doubting in wudu and prayer? What to do about waswas", "أشكّ دائمًا في الوضوء والصلاة: كيف أتخلّص من الوسواس؟"),
     ("Waswas in wudu and prayer: how to stop the doubts", "علاج الوسواس في الوضوء والصلاة: ماذا تفعل حين تشك؟"),
     ("Do not obey the doubt, and do not repeat. You were sure that you had wudu, and now you only doubt it? Then you still have it. You do not know if you "
      "prayed three or four? Count the smaller number, finish, and make two extra prostrations for forgetting. Repeating is the thing that feeds the doubt.",
      "لا تُطع الشكّ، ولا تُعِد. كنت متأكّدًا من وضوئك ثمّ شككت؟ فأنت على وضوء. لا تدري أصلّيت ثلاثًا أم أربعًا؟ احسبها على العدد الأقلّ، وأكمل، "
      "ثمّ اسجد سجدتين للسهو. فالإعادة هي التي تُغذّي الوسواس."),
     ["doubts", "prayer", "mind"]),
    ("fq-despair", "will-allah-forgive-me",
     ("Will Allah forgive me, whatever I did?", "هل يغفر الله لي مهما فعلت؟"),
     ("Will Allah forgive me, whatever I did?", "هل يغفر الله لي مهما فعلت؟ وماذا أفعل الآن؟"),
     ("Yes. On this the scholars do not differ: Allah forgives whoever repents sincerely, whatever the sin was. Stop it, be sorry for it, and decide not to go "
      "back. If you took somebody's right, give it back. You do not have to tell anyone what you did: keep it between you and Allah.",
      "نعم. وفي هذا لا يختلف العلماء: من تاب بصدقٍ غفر الله له، مهما كان الذنب. اتركه، واندم عليه، واعزم ألّا تعود. وإن كنت أخذت حقّ أحدٍ فأعده إليه. "
      "ولا يلزمك أن تخبر أحدًا بما فعلت: هو بينك وبين الله."),
     ["despair", "repentance"]),
    ("fq-repentance", "repentance-from-major-sins",
     ("How do I repent from a major sin? And what if I do it again?", "كيف أتوب من ذنبٍ كبير؟ وماذا لو رجعت إليه؟"),
     ("How to repent from a major sin, and what if you do it again?", "كيف أتوب من ذنب كبير؟ شروط التوبة، وماذا لو رجعت؟"),
     ("Stop the sin, be sorry for it, and decide not to go back to it. If you took somebody's right, give it back or ask him to forgive you. And if you fall "
      "again, repent again: the door does not close as long as you are sincere each time.",
      "اترك الذنب، واندم عليه، واعزم ألّا تعود إليه. وإن كنت أخذت حقّ أحدٍ فأعده إليه أو اطلب منه أن يسامحك. وإن وقعت مرّةً أخرى فتُب مرّةً أخرى: "
      "الباب لا يُغلق ما دمت صادقًا في كلّ مرّة."),
     ["repentance", "despair"]),
    ("fq-travel-prayer", "shortening-prayer-when-travelling",
     ("How do I pray when I travel? Shortening and joining", "كيف يصلّي المسافر؟ متى يقصر ومتى يجمع، وكم يومًا"),
     ("Praying when travelling (qasr and jam'): how, when, how many days", "صلاة المسافر: القصر والجمع، ومتى، وكم يوما"),
     ("On a journey, Dhuhr, Asr and Isha become two rak'ahs. Maghrib stays three and Fajr stays two. You begin when you have left your town, not at home. "
      "Joining two prayers is for when you need it. If you plan to stay in one place for more than four days, most scholars say: pray in full.",
      "في السفر يصير الظهر والعصر والعشاء ركعتين. ويبقى المغرب ثلاثًا والفجر ركعتين. وتبدأ حين تخرج من بلدك، لا وأنت في بيتك. والجمع بين صلاتين لمن احتاج إليه. "
      "وإن نويت أن تبقى في مكانٍ واحدٍ أكثر من أربعة أيام فأكثر العلماء يقولون: أتمّ الصلاة."),
     ["travel", "prayer"]),
    ("fq-wiping-socks", "wiping-over-socks",
     ("Can I wipe over my socks in wudu?", "هل يجوز المسح على الشراب (الجورب) في الوضوء؟"),
     ("Can I wipe over my socks in wudu? The conditions and the time", "هل يجوز المسح على الشراب (الجورب) في الوضوء؟ الشروط والمدة"),
     ("Ibn Baz, Ibn Uthaymeen and al-Albani say yes, if the socks are thick enough to cover the foot, and you put them on while you had wudu. Wipe the top of "
      "the foot, not the sole: for one day and night at home, and three when you travel. Some earlier scholars allowed it only for leather. If you wash your "
      "feet to be safe, that is good too.",
      "قال ابن باز وابن عثيمين والألباني: نعم، إذا كان الجورب سميكًا يستر القدم، ولبستَه وأنت على وضوء. وامسح ظاهر القدم لا أسفلها: يومًا وليلةً وأنت مقيم، "
      "وثلاثة أيامٍ وأنت مسافر. وبعض العلماء الأوائل أجازوه في الجلد فقط. وإن غسلت قدميك احتياطًا فهذا حسنٌ أيضًا."),
     ["prayer"]),
    ("fq-hijab-conditions", "what-counts-as-hijab",
     ("What counts as hijab? Its seven conditions", "ما شروط الحجاب الشرعي؟ سبعة شروط"),
     ("What counts as hijab? The seven conditions, in simple words", "شروط الحجاب الشرعي السبعة بكلام بسيط"),
     ("Clothes are hijab when they cover everything that must be covered, and they are not see-through, not tight, not a decoration in themselves, not "
      "perfumed when you go out, not men's clothes, and not worn to be noticed. Scholars differ about the face and the hands, not about being thick and loose.",
      "تكون الملابس حجابًا إذا سترت كلّ ما يجب ستره، ولم تكن شفّافة، ولا ضيّقة، ولا زينةً في نفسها، ولا معطّرةً عند الخروج، ولا من لباس الرجال، ولا لباس شهرة. "
      "والعلماء يختلفون في الوجه والكفّين، لا في أن تكون سميكةً وواسعة."),
     ["looks", "women"]),
    ("fq-niqab", "is-niqab-obligatory",
     ("Is the niqab obligatory in Islam?", "هل النقاب فرض؟"),
     ("Is the niqab obligatory in Islam? What the four schools say", "هل النقاب فرض؟ أقوال المذاهب الأربعة والعلماء"),
     ("Scholars differ. In the Hanafi, Maliki and Shafi'i schools the better-known view is that the face is not part of what a woman must cover, when nobody is "
      "harmed by it. Ibn Baz and Ibn Uthaymeen said that covering it is a duty. Al-Albani said it is better, but not a duty. All agree that the hair, the neck, "
      "the arms and the legs are covered.",
      "العلماء مختلفون. فالمشهور عند الحنفية والمالكية والشافعية أنّ الوجه ليس ممّا يجب على المرأة ستره إذا أُمنت الفتنة. وقال ابن باز وابن عثيمين إنّ ستره واجب. "
      "وقال الألباني إنّه أفضل وليس واجبًا. وكلّهم متّفقون على ستر الشعر والعنق والذراعين والساقين."),
     ["women", "looks"]),
    ("fq-men-awrah", "what-must-men-cover",
     ("What must a man cover? And trousers below the ankle", "ما عورة الرجل؟ وما حكم إطالة الثوب تحت الكعبين؟"),
     ("What must a man cover in Islam? And trousers below the ankle", "عورة الرجل، وحكم إسبال الثوب والبنطلون تحت الكعبين"),
     ("At least from the navel to the knee, and not with tight clothes. In prayer he covers his shoulders too, if he has something to cover them with. Letting "
      "clothes hang below the ankle out of pride is a serious sin. Without pride, some scholars say it is still forbidden, and others say it is only disliked.",
      "من السرّة إلى الركبة على الأقلّ، وبملابس غير ضيّقة. وفي الصلاة يستر كتفيه أيضًا إن وجد ما يسترهما به. وإطالة الثوب تحت الكعبين تكبّرًا ذنبٌ عظيم. "
      "أمّا بلا تكبّرٍ فبعض العلماء يقول: يحرم أيضًا، وبعضهم يقول: يُكره فقط."),
     ["looks", "youth"]),
    ("fq-haram-job", "working-in-a-haram-job",
     ("Is my job haram? When to leave it, and when you may stay", "هل عملي حرام؟ متى أتركه ومتى أبقى فيه"),
     ("Is my job haram? When to leave it, and when you may stay", "هل عملي حرام؟ حكم العمل في مكان يبيع الحرام"),
     ("Look at what you do yourself. If the forbidden thing is your own work (you write the interest contract, or you serve or sell alcohol), leave it. If your "
      "own work is clean and the forbidden thing is another part of the business, scholars generally allowed it, though a fully clean job is better. In that "
      "case find the new job first, and then leave.",
      "انظر إلى ما تفعله أنت بيدك. فإن كان الحرام هو عملك نفسه (تكتب عقد الربا، أو تقدّم الخمر أو تبيعها) فاتركه. وإن كان عملك أنت مباحًا والحرام في قسمٍ آخر "
      "لا يد لك فيه فقد أجازه العلماء في الغالب، والعمل النظيف كلّه أفضل. وفي هذه الحالة ابحث عن البديل أوّلًا، ثمّ انتقل."),
     ["work", "money"]),
    ("fq-parents", "parents-who-ask-you-to-sin",
     ("What if my parents ask me to do something haram?", "ماذا أفعل إذا أمرني أبي أو أمّي بمعصية؟"),
     ("What if my parents ask me to do something haram?", "طاعة الوالدين في المعصية: ماذا أفعل إذا أمراني بحرام؟"),
     ("Do not obey them in the sin itself, and stay kind to them in everything else. The Quran takes the hardest case, parents who push their child to leave "
      "the faith, and even there it asks him to go on treating them well (31:15). And a harsh father does not cancel your duty to be good to him.",
      "لا تُطعهما في المعصية نفسها، وابقَ لطيفًا معهما في كلّ ما سواها. والقرآن يذكر أصعب حالة: والدان يضغطان على ولدهما ليترك الإيمان، وحتى هنا يأمره بأن يُحسن "
      "صحبتهما (لقمان ١٥). وقسوة الأب لا تُسقط عنك واجب الإحسان إليه."),
     ["parents"]),
    ("fq-backbiting", "what-is-backbiting",
     ("What is backbiting (gheebah)? And when may you speak about someone?", "ما هي الغيبة؟ ومتى يجوز أن تتكلّم عن شخص؟"),
     ("What is backbiting (gheebah)? And when may you speak about someone?", "ما هي الغيبة؟ ومتى يجوز أن تتكلم عن شخص؟"),
     ("Backbiting is to say about someone what he would hate, even if it is true. If it is not true, it is worse: it is slander. But you may complain to someone "
      "who can stop a wrong, describe your problem to ask for a ruling, and warn a person who is about to be harmed, for example someone who asks you about a "
      "marriage proposal.",
      "الغيبة أن تذكر أخاك بما يكرهه، ولو كان صحيحًا. فإن كان كذبًا فهو أشدّ: بهتان. لكن يجوز أن تشكو الظلم لمن يقدر على رفعه، وأن تصف مشكلتك لتسأل عن حكمها، "
      "وأن تحذّر من سيقع عليه الضرر، كمن يسألك عن خاطبٍ تقدّم."),
     ["tongue", "rumours"]),
    ("fq-wali-marriage", "marriage-without-a-wali",
     ("Is a marriage valid without a wali (guardian)?", "هل يصحّ الزواج بدون وليّ؟"),
     ("Is a marriage valid without a wali (guardian)?", "هل يصح الزواج بدون ولي؟ أقوال المذاهب الأربعة"),
     ("The Maliki, Shafi'i and Hanbali schools say no: a guardian is a condition. The Hanafi school says that an adult woman of sound mind may make her own "
      "contract with a suitable man. All agree that she cannot be married by force, and that a guardian who refuses without a good reason loses his right. "
      "About a marriage that already exists, ask a scholar or a court.",
      "المالكية والشافعية والحنابلة يقولون: لا، فالوليّ شرط. والحنفية يقولون: للمرأة البالغة العاقلة أن تعقد زواجها بنفسها من رجلٍ كفء. وكلّهم متّفقون على أنّها لا تُزوّج "
      "بالإكراه، وأنّ الوليّ الذي يرفض بلا سببٍ صحيحٍ يسقط حقّه. وأمّا زواجٌ قائمٌ بالفعل فاسأل فيه عالمًا أو محكمة."),
     ["marriage", "women"]),
    ("mis-sword", "does-islam-say-kill-non-muslims",
     ("Does the Quran tell Muslims to kill non-Muslims?", "هل يأمر القرآن بقتل غير المسلمين؟"),
     ("Does the Quran tell Muslims to kill non-Muslims?", "هل يأمر القرآن بقتل غير المسلمين؟ الآيات وسياقها"),
     ("No. The words people quote are about named enemies in a war, who had broken their treaty and were fighting the Muslims. The very next verse (9:6) orders "
      "the Muslims to protect an idolater who asks for safety, and to bring him to a safe place. And the rule for people who do not fight you is in 60:8: "
      "kindness and justice.",
      "لا. فالكلمات التي يستشهدون بها عن أعداءٍ معيّنين في حرب، نقضوا عهدهم وكانوا يقاتلون المسلمين. والآية التي بعدها مباشرةً (التوبة ٦) تأمر بحماية المشرك إذا طلب "
      "الأمان، وبتوصيله إلى مكانٍ آمن. والقاعدة لمن لا يقاتلك في سورة الممتحنة (الآية ٨): البرّ والعدل."),
     ["nations", "differ"]),
    ("mis-jihad", "what-is-jihad",
     ("What does jihad really mean?", "ما معنى الجهاد في الإسلام؟"),
     ("What does jihad really mean in Islam?", "ما معنى الجهاد في الإسلام؟ وهل هو القتال فقط؟"),
     ("Jihad means to make an effort for the sake of Allah. The Prophet ﷺ used this word for looking after your parents, for the hajj, and for fighting your own "
      "bad wishes. Armed fighting is only one kind of it, with strict conditions: a state decides it, never a person or a group alone.",
      "الجهاد أن تبذل جهدك لله. وقد سمّى النبيّ ﷺ خدمة الوالدين جهادًا، والحجّ جهادًا، ومقاومة الإنسان لشهوات نفسه جهادًا. والقتال نوعٌ واحدٌ منه فقط، وله شروطٌ شديدة: "
      "تقرّره الدولة، لا فردٌ ولا جماعةٌ وحدها."),
     ["self", "parents"]),
    ("mis-compulsion", "was-islam-spread-by-the-sword",
     ("Was Islam spread by the sword?", "هل انتشر الإسلام بالسيف؟"),
     ("Was Islam spread by the sword? What the Quran and history say", "هل انتشر الإسلام بالسيف؟ ماذا يقول القرآن والتاريخ"),
     ("The Quran forbids forcing anyone into Islam (2:256), and that verse came down to stop Muslim fathers from forcing their own sons. History says the same: "
      "Egypt and Syria stayed mostly Christian for centuries under Muslim rule, and no Arab army ever conquered Indonesia, the country with the most Muslims.",
      "القرآن يمنع أن يُجبر أحدٌ على الإسلام (البقرة ٢٥٦)، وقد نزلت هذه الآية لتمنع آباءً مسلمين من إجبار أبنائهم. والتاريخ يقول الشيء نفسه: بقي أكثر أهل مصر والشام "
      "نصارى قرونًا تحت حكم المسلمين، ولم يفتح جيشٌ عربيٌّ إندونيسيا، وهي أكثر بلاد العالم مسلمين."),
     ["differ", "faith"]),
    ("mis-hijab", "why-do-muslim-women-wear-hijab",
     ("Why do Muslim women wear hijab? Are they forced to?", "لماذا تلبس المسلمة الحجاب؟ وهل تُجبر عليه؟"),
     ("Why do Muslim women wear hijab? Are they forced to?", "لماذا تلبس المسلمة الحجاب؟ وهل تُجبر عليه؟"),
     ("She wears it because Allah asked for it in the Quran: it is worship, like prayer and fasting. And nobody has the right to force her, because worship "
      "without intention counts for nothing. The same place in the Quran speaks to the men first, and tells them to lower their eyes (24:30).",
      "تلبسه لأنّ الله أمر به في القرآن: هو عبادة، كالصلاة والصيام. ولا يحقّ لأحدٍ أن يجبرها عليه، لأنّ العبادة بلا نيّةٍ لا قيمة لها. والموضع نفسه في القرآن يخاطب الرجال "
      "أوّلًا، ويأمرهم بغضّ البصر (النور ٣٠)."),
     ["women", "looks"]),
    ("mis-women", "does-islam-oppress-women",
     ("Does Islam oppress women?", "هل ظلم الإسلام المرأة؟"),
     ("Does Islam oppress women? Her rights, with dates and sources", "هل ظلم الإسلام المرأة؟ حقوقها بالتواريخ والمصادر"),
     ("Fourteen centuries ago Islam gave a woman her own money, a fixed share of inheritance, and the right to refuse a marriage. The Prophet ﷺ never hit a "
      "woman, and he said that the best men are the best to their families. When a Muslim hurts a woman or takes her money, he is breaking his religion, not "
      "following it.",
      "قبل أربعة عشر قرنًا أعطى الإسلام المرأة مالها الخاصّ، ونصيبًا محدّدًا من الميراث، والحقّ في رفض الزواج. ولم يضرب النبيّ ﷺ امرأةً قط، وقال إنّ خير الناس خيرهم "
      "لأهله. فإذا آذى مسلمٌ امرأةً أو أخذ مالها فهو يخالف دينه ولا يتّبعه."),
     ["women", "marriage", "inheritance"]),
    ("mis-terror", "is-islam-a-religion-of-terror",
     ("Is Islam a religion of terror?", "هل الإسلام دين إرهاب؟"),
     ("Is Islam a religion of terror? What the Quran and hadith say", "هل الإسلام دين إرهاب؟ ماذا يقول القرآن والحديث"),
     ("No. To kill a person who is not fighting you is one of the greatest sins in Islam: the Quran says it is like killing all people (5:32). Killing yourself "
      "is forbidden too, so a suicide attack breaks both rules at once. And the Prophet ﷺ himself warned about people who would recite the Quran and kill the "
      "Muslims.",
      "لا. فقتل إنسانٍ لا يقاتلك من أعظم الذنوب في الإسلام: القرآن يقول إنّه كقتل الناس كلّهم (المائدة ٣٢). وقتل النفس محرّمٌ أيضًا، فالهجوم الانتحاريّ يخالف الأمرين معًا. "
      "والنبيّ ﷺ نفسه حذّر من ناسٍ يقرؤون القرآن ويقتلون أهل الإسلام."),
     ["nations", "justice"]),
    ("mis-waiting", "waiting-for-the-mahdi",
     ("Should we wait for the Mahdi to fix things?", "هل ننتظر المهديّ ليُصلح حالنا؟"),
     ("Should Muslims wait for the Mahdi to fix things?", "هل ننتظر المهدي ليصلح حالنا؟ ماذا تقول الأحاديث"),
     ("No hadith about the Mahdi tells us to stop working and wait. In Sahih Muslim, when Isa عليه السلام comes down, he finds the Muslims with their imam, about "
      "to pray. And the Prophet ﷺ said that if the Hour comes while you have a small palm tree in your hand, plant it.",
      "ليس في أحاديث المهديّ أن نترك العمل وننتظر. وفي صحيح مسلم أنّ عيسى عليه السلام حين ينزل يجد المسلمين مع إمامهم وهم يستعدّون للصلاة. وقال النبيّ ﷺ إنّ الساعة إذا قامت "
      "وفي يد أحدكم نخلةٌ صغيرةٌ فليزرعها."),
     ["time", "community"]),
    ("mis-double", "judging-other-people",
     ("“Leave people to Allah”: should I say something, or stay silent?", "هل «اترك الخلق للخالق» صحيح؟ متى أنصح ومتى أسكت؟"),
     ("“Only Allah can judge me”: when to advise someone, and how", "هل «اترك الخلق للخالق» صحيح؟ متى تنصح وكيف"),
     ("The sentence is not a verse and not a hadith. When you see a wrong, the Prophet ﷺ gave three steps: change it with your hand, or speak, or at least hate it "
      "in your heart. But do it gently and in private, without spying on anyone. And never call a Muslim a hypocrite: only Allah sees what is in a heart.",
      "هذه الجملة ليست آيةً ولا حديثًا. فإذا رأيت منكرًا فالنبيّ ﷺ ذكر ثلاث درجات: تغيّره بيدك، أو بلسانك، أو تكرهه بقلبك على الأقلّ. لكن برفقٍ وفي السرّ، ومن غير تجسّس. "
      "ولا تقل عن مسلمٍ إنّه منافق: فما في القلوب لا يراه إلا الله."),
     ["justice", "tongue"]),
]

# ------------------------------------------------------------------ prophets
# Default: "The story of Prophet X" / «قصة سيدنا X عليه السلام». These differ.
PROPHETS = {
    "muhammad": (("The life of Prophet Muhammad ﷺ", "سيرة النبيّ محمّد ﷺ مختصرة"),
                 ("The life of Prophet Muhammad ﷺ in simple words", "سيرة النبي محمد ﷺ مختصرة بكلام بسيط")),
    "shith": (("Shith (Seth), the son of Adam: what do we know about him?", "شيث بن آدم عليه السلام: ماذا نعرف عنه؟"),
              ("Prophet Shith (Seth), son of Adam: what we really know", "شيث بن آدم عليه السلام: ماذا نعرف عنه؟ وهل ذكر في القرآن؟")),
    "yusha": (("The story of Yusha ibn Nun (Joshua)", "قصة يوشع بن نون عليه السلام"),
              ("The story of Yusha ibn Nun (Joshua) in Islam", "قصة يوشع بن نون عليه السلام، فتى موسى")),
    "samuel": (("The story of Shamwil (Samuel), Talut and Jalut", "قصة شمويل عليه السلام وطالوت وجالوت"),
               ("The prophet who appointed Talut (Saul): Shamwil in Islam", "قصة طالوت وجالوت والنبي الذي ملك طالوت")),
    "danyal": (("The story of Danyal (Daniel): what is reported, and what is not certain", "قصة دانيال عليه السلام: ما يُروى وما لا يثبت"),
               ("Prophet Danyal (Daniel) in Islam: what we know", "قصة دانيال عليه السلام: ماذا نعرف عنه؟")),
}

# ------------------------------------------------------------------ companions: what else a page links to
# HADITHS[i].narrator -> companions/<id>
NARRATORS = {
    "Omar ibn al-Khattab": "umar", "Anas ibn Malik": "anas", "Abdullah ibn Amr": "abdullah-amr", "Abu Hurairah": "abu-hurairah",
    "Abu Dharr al-Ghifari": "abu-dharr", "Aisha bint Abu Bakr": "aisha", "Aishah": "aisha", "Ibn Abbas": "ibn-abbas",
    "Abdullah ibn Abbas": "ibn-abbas", "Abdullah ibn Mas'ud": "abdullah-masud", "Osman ibn Affan": "uthman", "Abu Sa'id al-Khudri": "abu-said",
    "Hudhayfah": "hudhayfa",
}

# ------------------------------------------------------------------ stories
# id in PROPHET_STORIES: (en, ar), life areas, companions named in it
STORIES = {
    "dajjal-tamim-jassasah": (("Tamim ad-Dari and the Dajjal on the island (al-Jassasah)", "قصة تميم الداري والجسّاسة والدجّال"), [], []),
    "dajjal-description-nawwas": (("What does the Dajjal look like, and how long does he stay?", "صفات الدجّال، وكم يمكث في الأرض؟"), [], []),
    "dajjal-fire-and-water": (("The Dajjal's fire is cool water, and his water is fire", "نار الدجّال ماءٌ بارد، وماؤه نار"), [], []),
    "dajjal-protection": (("How do I protect myself from the Dajjal? Ten verses and a dua", "كيف تحمي نفسك من فتنة الدجّال؟ عشر آياتٍ ودعاء"), ["faith"], []),
    "dajjal-young-man": (("The young man whom the Dajjal kills in front of everyone", "قصة الشابّ الذي يقتله الدجّال أمام الناس"), ["youth"], []),
    "dajjal-forty-days": (("The Dajjal stays forty days, and one day is like a year", "كم يومًا يمكث الدجّال؟ أربعون يومًا، ويومٌ كسنة"), ["prayer"], []),
    "dajjal-followers-and-land": (("What does the Dajjal give people who believe him?", "فتنة الدجّال: ماذا يعطي من يصدّقه؟"), ["money"], []),
    "dajjal-end": (("Who will kill the Dajjal, and who follows him?", "من يقتل المسيح الدجّال؟ ومن يتبعه؟"), [], []),
    "bedouin-mosque": (("The man who urinated in the mosque, and what the Prophet ﷺ did", "قصة الأعرابيّ الذي بال في المسجد"), ["character", "tongue"], []),
    "jewish-boy-ill": (("The Prophet ﷺ visited the Jewish boy who was ill", "زيارة النبيّ ﷺ للغلام اليهوديّ المريض"), ["differ", "health"], ["anas"]),
    "standing-funeral": (("The Prophet ﷺ stood up for the funeral of a Jew", "قيام النبيّ ﷺ لجنازة يهوديّ"), ["differ", "grief"], []),
    "sword-forgiven": (("“Who will protect you from me?” The man with the sword", "«من يمنعك منّي؟» قصة الرجل الذي رفع السيف على النبيّ ﷺ"), ["hurt", "faith"], []),
    "never-said-uff": (("Anas served the Prophet ﷺ for ten years, and never heard a harsh word", "أنس خدم النبيّ ﷺ عشر سنين ولم يسمع كلمة أذى"), ["character", "work"], ["anas"]),
    "kissing-grandson": (("The Prophet ﷺ kissed his grandson: “Whoever shows no mercy…”", "قصة تقبيل النبيّ ﷺ للحسن: «من لا يَرحم لا يُرحم»"), ["children"], []),
    "cave-of-thawr": (("The Prophet ﷺ and Abu Bakr in the cave of Thawr", "قصة النبيّ ﷺ وأبي بكرٍ في غار ثور"), ["hardship", "faith"], ["abu-bakr"]),
    "splitting-moon": (("The splitting of the moon: what the hadith says", "قصة انشقاق القمر في الحديث الصحيح"), ["faith"], ["abdullah-masud"]),
    "water-from-fingers": (("Water flowed from between the fingers of the Prophet ﷺ", "معجزة نبع الماء من بين أصابع النبيّ ﷺ"), ["faith"], []),
    "death-of-ibrahim": (("The Prophet ﷺ wept when his son Ibrahim died", "بكاء النبيّ ﷺ عند موت ابنه إبراهيم"), ["grief", "children"], []),
    "mat-on-his-side": (("Omar wept at the marks of the mat on the Prophet's ﷺ side", "بكاء عمر حين رأى أثر الحصير في جنب النبيّ ﷺ"), ["money", "success"], ["umar"]),
    "guest-in-the-dark": (("They fed their guest in the dark and slept hungry", "قصة الأنصاريّ الذي أطعم ضيفه وبات جائعًا"), ["giving"], []),
    "woman-who-swept": (("The woman who cleaned the mosque, and the Prophet ﷺ who missed her", "قصة المرأة التي كانت تنظّف المسجد"), ["work", "weak"], []),
    "gentleness-with-aisha": (("“Allah loves gentleness in all things”: the day they insulted him", "«إنّ الله يحبّ الرفق في الأمر كلّه»: قصة الحديث"), ["tongue", "hurt"], ["aisha"]),
    "never-struck-anyone": (("The Prophet ﷺ never hit a woman or a servant", "ما ضرب النبيّ ﷺ امرأةً ولا خادمًا"), ["marriage", "character"], ["aisha"]),
    "trench-food": (("The food of Jabir: one small meal fed a thousand men", "طعام جابر يوم الخندق: طعامٌ قليلٌ أشبع ألفًا"), ["food", "giving"], []),
    "tailors-dish": (("The Prophet ﷺ ate at the house of a tailor", "أكل النبيّ ﷺ في بيت الخيّاط"), ["food"], ["anas"]),
    "first-revelation": (("The first revelation in the cave of Hira, and what Khadijah said", "قصة بدء الوحي في غار حراء، وما قالته خديجة"), ["marriage", "hardship"], ["khadijah"]),
    "feet-swollen": (("The Prophet ﷺ prayed at night until his feet swelled", "قيام النبيّ ﷺ الليل حتى تورّمت قدماه"), ["prayer"], []),
    "thumamah": (("Thumamah: the captive who was let go, and came back a Muslim", "قصة إسلام ثُمامة بن أُثال"), ["hurt", "differ"], []),
    "poisoned-sheep": (("The poisoned sheep at Khaybar", "قصة الشاة المسمومة في خيبر"), ["hurt"], ["anas"]),
    "bilal-footsteps": (("Why did the Prophet ﷺ hear Bilal's footsteps in Paradise?", "لماذا سمع النبيّ ﷺ صوت نعلي بلالٍ في الجنّة؟"), ["prayer", "habits"], ["bilal"]),
    "man-who-was-ruined": (("“I am ruined!” The man who broke his fast in Ramadan", "قصة الرجل الذي قال: «هلكت!» في رمضان"), ["repentance"], ["abu-hurairah"]),
    "three-in-the-cave": (("The three men trapped in a cave by a rock", "قصة الثلاثة الذين سدّت عليهم الصخرة باب الغار"), ["parents", "hardship"], []),
    "angel-tested-three": (("The leper, the bald man and the blind man", "قصة الأبرص والأقرع والأعمى"), ["money", "giving"], []),
    "dog-at-the-well": (("The woman who gave water to a dog, and Allah forgave her", "قصة المرأة التي سقت كلبًا فغفر الله لها"), ["earth", "repentance"], []),
    "the-cat": (("The woman who entered the Fire because of a cat", "قصة المرأة التي دخلت النار في هرّة"), ["earth"], []),
    "abu-umayr-bird": (("“Abu Umayr, what did the little bird do?”", "«يا أبا عُمير، ما فعل النُّغَير؟» لعب النبيّ ﷺ مع طفل"), ["children"], ["anas"]),
    "with-whom-you-love": (("“When is the Hour?” “What have you prepared for it?”", "«أنت مع من أحببت»: رجلٌ سأل النبيّ ﷺ متى الساعة"), ["friends", "hereafter"], ["anas"]),
    "ansar-hunayn": (("The Ansar after Hunayn: what they got instead of money", "قصة الأنصار وغنائم حُنين"), ["money", "community"], []),
    "tahnik-abdullah": (("Abu Talha, Umm Sulaym, and the baby Abdullah", "قصة أبي طلحة وأمّ سليم حين مات ابنهما، ومولودهما عبد الله"), ["grief", "children"], ["abu-talha", "umm-sulaym", "anas"]),
    "umamah-in-prayer": (("The Prophet ﷺ prayed while carrying his granddaughter", "صلّى النبيّ ﷺ وهو يحمل حفيدته أمامة"), ["children", "prayer"], []),
    "thorn-on-the-road": (("He moved a thorny branch off the road, and Allah forgave him", "قصة الرجل الذي أزاح غصن الشوك عن الطريق"), ["community"], []),
    "makhzumi-woman": (("The woman of Makhzum who stole: “Even if Fatimah stole…”", "قصة المرأة المخزوميّة التي سرقت"), ["justice"], []),
    "do-not-become-angry": (("“Do not become angry”: one piece of advice, again and again", "«لا تغضب»: رجلٌ طلب من النبيّ ﷺ وصيّة"), ["self", "hurt"], []),
    "the-strong-one": (("Who is really strong? “The strong one is not the wrestler”", "من هو القويّ حقًّا؟ «ليس الشديد بالصُّرَعة»"), ["self"], []),
    "abu-dharr-slave": (("Abu Dharr insulted a man's mother: what the Prophet ﷺ told him", "قصة أبي ذرٍّ حين عيّر رجلًا بأمّه"), ["racism", "work"], ["abu-dharr"]),
    "patience-first-stroke": (("The woman crying at a grave: “Patience is at the first blow”", "قصة المرأة التي كانت تبكي عند القبر"), ["grief", "hardship"], ["anas"]),
    "body-has-a-right": (("“Your body has a right over you”: he fasted every day", "«إنّ لجسدك عليك حقًّا»: رجلٌ يصوم كلّ يومٍ ويقوم كلّ ليلة"), ["health", "habits"], ["abdullah-amr"]),
    "jibril-teaching": (("The hadith of Jibril: what are Islam, iman and ihsan?", "حديث جبريل: ما الإسلام؟ وما الإيمان؟ وما الإحسان؟"), ["faith"], ["abu-hurairah"]),
    "debt-demanded-rudely": (("The man who asked the Prophet ﷺ rudely for his debt", "قصة الرجل الذي أغلظ للنبيّ ﷺ في طلب دَينه"), ["money", "hurt"], ["abu-hurairah"]),
    "religion-is-easy": (("“This religion is easy”: what the hadith means", "شرح حديث «إنّ الدين يسر»"), ["habits", "faith"], []),
    "understanding-the-religion": (("“When Allah wants good for someone, He gives him understanding”", "شرح حديث «من يُرد الله به خيرًا يُفقّهه في الدين»"), ["mind"], []),
    "two-angels-every-morning": (("Two angels come down every morning: what do they ask for?", "ملَكان ينزلان كلّ صباح: ماذا يقولان؟"), ["giving"], ["abu-hurairah"]),
    "taif-angel-mountains": (("The angel of the mountains, and the hardest day of the Prophet ﷺ", "قصة ملَك الجبال، وأشدّ يومٍ مرّ على النبيّ ﷺ"), ["hurt", "hardship"], ["aisha"]),
    "rain-and-knowledge": (("Knowledge is like rain: three kinds of land", "شرح حديث «مثل ما بعثني الله به من الهدى والعلم»"), ["mind"], ["abu-musa"]),
    "convey-one-verse": (("“Pass on from me, even one verse”", "شرح حديث «بلّغوا عنّي ولو آية»"), ["phone", "rumours"], ["abdullah-amr"]),
    "ask-me-anything": (("The day people asked the Prophet ﷺ too many questions", "يوم أكثر الناس على النبيّ ﷺ من الأسئلة"), ["questions"], ["anas", "umar"]),
    "weeping-trunk": (("The palm trunk that cried for the Prophet ﷺ", "قصة حنين الجذع إلى النبيّ ﷺ"), ["faith"], []),
}

# ------------------------------------------------------------------ hadith
# In the order of HADITHS in js/data.js: slug, the hadith's best-known words (they must
# stand in its own text), life areas. The h1 is "“...”: what does this hadith mean?".
HADITH = [
    ("actions-are-by-intentions", "Actions are by intentions", "إنما الأعمال بالنيات", ["faith"]),
    ("love-for-your-brother-what-you-love-for-yourself", "None of you believes until he loves for his brother what he loves for himself", "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه", ["community", "envy"]),
    ("best-of-you-are-the-best-in-character", "The best of you are those with the best manners", "إن من خياركم أحسنكم أخلاقا", ["character"]),
    ("speak-good-or-remain-silent", "Say something good, or be silent", "فليقل خيرا أو ليصمت", ["tongue"]),
    ("smiling-is-charity", "Your smile at your brother is charity", "تبسمك في وجه أخيك لك صدقة", ["character", "giving"]),
    ("the-strong-one-controls-his-anger", "The strong one is not the wrestler", "ليس الشديد بالصرعة", ["self"]),
    ("love-for-your-neighbour-what-you-love-for-yourself", "None of you believes until he loves for his neighbour what he loves for himself", "حتى يحب لجاره ما يحب لنفسه", ["neighbours"]),
    ("most-beloved-deeds-are-the-constant-ones", "The deeds Allah loves most are the regular ones, even if they are small", "أحب الأعمال إلى الله أدومها وإن قل", ["habits"]),
    ("feed-people-and-spread-salam", "Feed people, and greet those you know and those you do not know", "تطعم الطعام، وتقرأ السلام على من عرفت ومن لم تعرف", ["giving", "community"]),
    ("seeking-knowledge-is-an-obligation", "Seeking knowledge is a duty on every Muslim", "طلب العلم فريضة على كل مسلم", ["mind"]),
    ("the-believer-who-mixes-with-people", "The believer who mixes with people and is patient with their harm", "المؤمن الذي يخالط الناس ويصبر على أذاهم", ["community", "hurt"]),
    ("guard-your-tongue-and-chastity", "Whoever guards his tongue and his chastity, I promise him Paradise", "من يضمن لي ما بين لحييه وما بين رجليه أضمن له الجنة", ["tongue", "desire"]),
    ("best-of-people-are-most-useful-to-people", "The best people are the most useful to people", "خير الناس أنفعهم للناس", ["community", "work"]),
    ("five-before-five", "Use five things before five", "اغتنم خمسا قبل خمس", ["time", "youth"]),
    ("allah-looks-at-your-hearts-and-deeds", "Allah does not look at your faces and your money", "إن الله لا ينظر إلى صوركم وأموالكم", ["looks"]),
    ("make-things-easy-not-hard", "Make things easy, and do not make them hard", "يسروا ولا تعسروا", ["character"]),
    ("a-path-of-knowledge-is-a-path-to-paradise", "Whoever takes a road to look for knowledge", "من سلك طريقا يلتمس فيه علما سهل الله له به طريقا إلى الجنة", ["mind"]),
    ("a-believer-does-not-curse", "The believer does not insult, curse or use dirty words", "ليس المؤمن بالطعان ولا اللعان", ["tongue"]),
    ("be-in-this-world-like-a-stranger", "Be in this world like a stranger or a traveller", "كن في الدنيا كأنك غريب أو عابر سبيل", ["hereafter", "time"]),
    ("show-mercy-to-those-on-earth", "Show mercy to those on earth, and the One in heaven will show you mercy", "ارحموا من في الأرض يرحمكم من في السماء", ["character", "earth"]),
    ("relieving-a-believers-hardship", "Whoever takes one worry away from a believer", "من نفس عن مؤمن كربة من كرب الدنيا", ["giving", "community"]),
    ("whoever-shows-no-mercy", "Allah shows no mercy to those who show people no mercy", "لا يرحم الله من لا يرحم الناس", ["character"]),
    ("best-of-you-learn-and-teach-the-quran", "The best of you are those who learn the Quran and teach it", "خيركم من تعلم القرآن وعلمه", ["faith"]),
    ("a-man-follows-the-religion-of-his-friend", "A person follows the way of his close friend", "الرجل على دين خليله", ["friends"]),
    ("questions-on-the-day-of-judgement", "Nobody will move on the Day of Judgement until he is asked", "لا تزول قدما عبد يوم القيامة", ["time", "money"]),
    ("richness-of-the-soul", "Being rich is being content", "ولكن الغنى غنى النفس", ["money", "envy"]),
    ("leave-what-does-not-concern-you", "Part of being a good Muslim is leaving what does not concern you", "من حسن إسلام المرء تركه ما لا يعنيه", ["rumours", "phone"]),
    ("do-not-become-angry", "Do not become angry", "لا تغضب", ["self", "hurt"]),
    ("modesty-brings-only-good", "Modesty brings nothing but good", "الحياء لا يأتي إلا بخير", ["looks", "character"]),
    ("men-imitating-women", "Men who imitate women, and women who imitate men", "المتشبهين من الرجال بالنساء والمتشبهات من النساء بالرجال", ["looks", "youth"]),
    ("your-mother-then-your-father", "Your mother, then your mother, then your mother, then your father", "من أحق الناس بحسن صحابتي؟ قال: أمك", ["parents"]),
    ("whoever-cheats-us", "Whoever cheats us is not one of us", "من غشنا فليس منا", ["work", "money"]),
    ("cutting-family-ties", "The one who cuts his family ties will not enter Paradise", "لا يدخل الجنة قاطع رحم", ["siblings", "parents"]),
    ("best-of-you-to-his-family", "The best of you are the best to their families", "خيركم خيركم لأهله", ["marriage"]),
    ("the-muslim-harms-nobody", "A Muslim is the one whose tongue and hand do not harm people", "المسلم من سلم المسلمون من لسانه ويده", ["tongue", "bullying"]),
    ("every-intoxicant-is-forbidden", "Everything that makes you drunk is haram", "كل مسكر خمر وكل خمر حرام", ["addiction"]),
    ("oppression-is-darkness", "Injustice will be darkness on the Day of Judgement", "الظلم ظلمات يوم القيامة", ["injustice", "justice"]),
    ("be-generous-to-your-neighbour", "Whoever believes in Allah and the Last Day is good to his neighbour", "من كان يؤمن بالله واليوم الآخر فليكرم جاره", ["neighbours"]),
    ("covering-a-muslims-faults", "Whoever covers a Muslim's fault, Allah covers his", "من ستر مسلما ستره الله في الدنيا والآخرة", ["rumours", "phone"]),
    ("follow-a-bad-deed-with-a-good-one", "Fear Allah wherever you are, and follow a bad deed with a good one", "اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها", ["repentance", "character"]),
    ("no-harm-and-no-returning-harm", "No harm, and no answering harm with harm", "لا ضرر ولا ضرار", ["neighbours", "justice"]),
    ("religion-is-sincere-advice", "Religion is sincere advice", "الدين النصيحة", ["friends", "leadership"]),
    ("a-believers-soul-and-his-debt", "The soul of a believer is held by his debt until it is paid", "نفس المؤمن معلقة بدينه حتى يقضى عنه", ["money", "inheritance"]),
    ("tattoos-and-eyebrows", "Allah has cursed the women who tattoo and those who get tattooed", "لعن الله الواشمات والمستوشمات", ["looks"]),
    ("the-seven-destroyers", "Keep away from the seven destroyers", "اجتنبوا السبع الموبقات", ["repentance", "money"]),
    ("backbiting-even-if-it-is-true", "Do you know what backbiting is?", "أتدرون ما الغيبة؟", ["tongue", "rumours"]),
    ("false-testimony", "Shall I tell you about the biggest of the great sins?", "ألا أنبئكم بأكبر الكبائر؟", ["justice", "parents"]),
    ("what-is-arrogance", "Nobody with an atom's weight of arrogance in his heart will enter Paradise", "لا يدخل الجنة من كان في قلبه مثقال ذرة من كبر", ["success", "looks"]),
    ("the-wet-grain", "Why did you not put it on top, so that people see it?", "أفلا جعلته فوق الطعام كي يراه الناس؟", ["work"]),
    ("bribery", "He ﷺ cursed the one who gives a bribe and the one who takes it", "الراشي والمرتشي", ["injustice", "work"]),
    ("tale-carriers", "No one who carries tales between people will enter Paradise", "لا يدخل الجنة نمام", ["rumours", "tongue"]),
    ("hoarding-to-raise-prices", "Only a sinner holds goods back to raise the price", "لا يحتكر إلا خاطئ", ["money", "work"]),
    ("going-to-a-fortune-teller", "Whoever goes to a fortune teller and asks him about something", "من أتى عرافا فسأله عن شيء لم تقبل له صلاة أربعين ليلة", ["magic"]),
    ("if-fatimah-stole", "If Fatimah, the daughter of Muhammad, stole", "لو أن فاطمة بنت محمد سرقت لقطعت يدها", ["justice"]),
    ("truthfulness-leads-to-paradise", "Telling the truth leads to goodness, and goodness leads to Paradise", "إن الصدق يهدي إلى البر", ["tongue", "character"]),
]

# ------------------------------------------------------------------ the Golden Age
# id: the short name, and what the title adds after the question. "Who was ...?"
# unless a whole h1 is given.
GOLDEN = {
    "g-khwarizmi": ("al-Khwarizmi", "الخوارزمي", "The man who founded algebra", "مؤسس علم الجبر"),
    "g-kindi": ("al-Kindi", "الكندي", "He broke secret codes with numbers", "أول كتاب في فك الشفرات"),
    "g-khayyam": ("Omar Khayyam", "عمر الخيّام", "Equations and a new calendar", "عالم الرياضيات وصاحب التقويم"),
    "g-kashi": ("al-Kashi", "جمشيد الكاشي", "Pi to sixteen decimal places", "حساب قيمة باي بدقة عجيبة"),
    "g-battani": ("al-Battani", "البتّاني", "He measured the length of the year", "الذي قاس طول السنة"),
    "g-biruni": ("al-Biruni", "البيروني", "He measured the size of the earth", "الذي قاس حجم الأرض"),
    "g-zarqali": ("az-Zarqali (Arzachel)", "الزرقالي", "Star tables that Europe used for 400 years", "جداول فلكية استعملتها أوروبا ٤٠٠ سنة"),
    "g-tusi": ("Nasir ad-Din at-Tusi", "نصير الدين الطوسي", "The two circles that Copernicus used", "الدائرتان اللتان استعملهما كوبرنيكوس"),
    "g-ibn-ash-shatir": ("Ibn ash-Shatir", "ابن الشاطر", "The moon, 150 years before Copernicus", "حساب القمر قبل كوبرنيكوس بقرن ونصف"),
    "g-ulugh-beg": ("Ulugh Beg", "أُلُغ بك", "The ruler who listed the stars", "الحاكم الذي بنى مرصدا وعد النجوم"),
    "g-razi": ("Abu Bakr ar-Razi (Rhazes)", "أبو بكر الرازي", "How smallpox and measles differ", "الفرق بين الجدري والحصبة"),
    "g-ibn-sina": ("Ibn Sina (Avicenna)", "ابن سينا", "The doctor whose book Europe studied", "الطبيب الذي درست أوروبا كتابه"),
    "g-zahrawi": ("az-Zahrawi (Abulcasis)", "أبو القاسم الزهراوي", "He drew the tools of surgery", "الذي رسم أدوات الجراحة"),
    "g-ibn-an-nafis": ("Ibn an-Nafis", "ابن النفيس", "How the blood goes through the lungs", "الذي وصف مرور الدم في الرئتين"),
    "g-ibn-zuhr": ("Ibn Zuhr (Avenzoar)", "ابن زُهر", "The doctor who tested before he operated", "الطبيب الذي جرب قبل أن يجري العملية"),
    "g-ibn-al-haytham": ("Ibn al-Haytham (Alhazen)", "الحسن بن الهيثم", "He proved how we see", "الذي أثبت كيف نرى"),
    "g-khazini": ("al-Khazini", "عبد الرحمن الخازني", "He weighed fifty materials", "الذي قاس ثقل خمسين مادة"),
    "g-jabir": ("Jabir ibn Hayyan (Geber)", "جابر بن حيّان", "Chemistry in a laboratory", "الكيمياء في المختبر"),
    "g-jazari": ("al-Jazari", "بديع الزمان الجزري", "The engineer of the crankshaft", "المهندس الذي وصف عمود المرفق"),
    "g-banu-musa": (("Who were the Banu Musa brothers?", "من هم بنو موسى بن شاكر؟"), None, "Three brothers and a hundred machines", "ثلاثة إخوة ومئة آلة"),
    "g-ibn-firnas": ("Abbas ibn Firnas", "عبّاس بن فرناس", "Did he really fly?", "هل طار حقا؟"),
    "g-taqi-ad-din": ("Taqi ad-Din", "تقيّ الدين محمد بن معروف", "A wheel turned by steam", "عجلة يديرها البخار"),
    "g-idrisi": ("al-Idrisi", "الإدريسي", "The best map of the world for 300 years", "أدق خريطة للعالم ٣٠٠ سنة"),
    "g-ibn-battuta": ("Ibn Battuta", "ابن بطّوطة", "Twenty-nine years of travel", "رحلة تسع وعشرين سنة"),
    "g-ibn-khaldun": ("Ibn Khaldun", "ابن خلدون", "Why civilisations fall", "مؤسس علم الاجتماع: لماذا تسقط الحضارات؟"),
    "g-qarawiyyin": ("Fatima al-Fihri", "فاطمة الفهريّة", "She founded al-Qarawiyyin", "مؤسسة جامع القرويين"),
    "g-bimaristan": (("What was a bimaristan? The hospitals of the Muslims", "ما هو البيمارستان؟ مستشفيات المسلمين الأولى"), None, None, None),
    "g-paper": (("How did paper reach the world?", "كيف وصل الورق إلى العالم؟ المسلمون وصناعة الورق"), None, "The Muslims and paper", None),
    "g-uqlidisi": ("al-Uqlidisi", "أبو الحسن الإقليدسي", "The oldest book with decimals", "أقدم كتاب في الكسور العشرية"),
    "g-karaji": (("Who were al-Karaji and as-Samaw'al?", "من هما الكرجي والسموأل؟"), None, "Algebra without drawings", "الجبر من غير رسوم"),
    "g-thabit": ("Thabit ibn Qurra", "ثابت بن قُرّة", "A great mind of the House of Wisdom", "من كبار علماء بيت الحكمة"),
    "g-sufi": ("Abd ar-Rahman as-Sufi (Azophi)", "عبد الرحمن الصوفي", "He wrote down the Andromeda galaxy", "الذي سجل مجرة أندروميدا"),
    "g-farghani": ("al-Farghani (Alfraganus)", "الفرغاني", "The book that Columbus misread", "الكتاب الذي أخطأ كولومبوس في فهمه"),
    "g-ibn-yunus": ("Ibn Yunus", "ابن يونس المصري", "Thirty years of watching the sky", "ثلاثون سنة يرصد السماء"),
    "g-ibn-rushd": ("Ibn Rushd (Averroes)", "ابن رشد", "Judge, doctor and thinker", "القاضي والطبيب والفيلسوف"),
    "g-ibn-al-baitar": ("Ibn al-Baitar", "ابن البيطار", "1,400 medicines", "ألف وأربعمئة دواء"),
    "g-farisi": ("Kamal ad-Din al-Farisi", "كمال الدين الفارسي", "He explained the rainbow", "الذي فسر قوس قزح"),
    "g-sinan": ("Mimar Sinan", "معمار سنان", "Buildings that stood through earthquakes", "مبان صمدت أمام الزلازل"),
    "g-piri-reis": ("Piri Reis", "بيري ريس", "The world map of 1513", "خريطة العالم سنة ١٥١٣"),
    "g-farabi": ("al-Farabi (Alpharabius)", "الفارابي", "The Second Teacher", "المعلم الثاني"),
    "g-nizamiyya": (("What were the Nizamiyya schools?", "ما هي المدارس النظاميّة؟"), None, "Free colleges in the eleventh century", "تعليم مجاني قبل ألف سنة"),
}

# ------------------------------------------------------------------ the Day of Judgement
# id: slug, h1, life areas
JUDGEMENT = {
    "j-death": ("what-happens-when-you-die", ("What happens when you die, in Islam?", "ماذا يحدث عند الموت؟ خروج الروح"), ["hereafter", "grief"]),
    "j-grave": ("questions-in-the-grave", ("What happens in the grave? Two angels and three questions", "ماذا يحدث في القبر؟ مَلَكان وثلاثة أسئلة"), ["hereafter"]),
    "j-trumpet": ("the-trumpet", ("The Trumpet on the Day of Judgement: who blows it, and what happens?", "النفخ في الصور: من ينفخ؟ وماذا يحدث؟"), ["hereafter"]),
    "j-standing": ("the-standing-and-the-sweat", ("How will people stand on the Day of Judgement?", "كيف يقف الناس يوم القيامة؟ الموقف والعرق"), ["hereafter"]),
    "j-shafaah": ("the-great-intercession", ("The Great Intercession: people go from prophet to prophet", "ما هي الشفاعة العظمى يوم القيامة؟"), ["hereafter"]),
    "j-questions": ("what-will-allah-ask-you-about", ("What will Allah ask you about on the Day of Judgement?", "عن ماذا يسألك الله يوم القيامة؟"), ["time", "money"]),
    "j-shade": ("seven-in-the-shade-of-allah", ("Who are the seven people in the shade of Allah?", "من هم السبعة الذين يظلّهم الله في ظلّه؟"), ["youth", "desire"]),
    "j-faces": ("two-kinds-of-faces", ("How will people's faces look on the Day of Judgement?", "كيف تكون وجوه الناس يوم القيامة؟"), ["hereafter"]),
    "j-rights": ("giving-people-back-their-rights", ("Who is the bankrupt person on the Day of Judgement?", "من هو المفلس يوم القيامة؟ ردّ الحقوق"), ["justice", "tongue"]),
    "j-records": ("the-book-of-deeds", ("The book of deeds: in the right hand or the left?", "كتاب الأعمال: من يأخذه بيمينه ومن بشماله؟"), ["hereafter"]),
    "j-scales": ("the-scales", ("The Scales: how are deeds weighed on the Day of Judgement?", "الميزان يوم القيامة: كيف توزن الأعمال؟"), ["habits", "giving"]),
    "j-bridge": ("the-bridge-and-the-basin", ("The Bridge over Hell (the Sirat) and the Prophet's Basin", "الصراط والحوض يوم القيامة"), ["hereafter"]),
    "j-gates": ("gates-of-paradise-and-hell", ("The eight gates of Paradise and the seven gates of Hell", "أبواب الجنّة الثمانية وأبواب جهنّم السبعة"), ["hereafter"]),
    "j-alone": ("even-your-mother", ("Will your family help you on the Day of Judgement?", "هل ينفعك أهلك يوم القيامة؟"), ["parents", "hereafter"]),
    "sg-dajjal": ("the-dajjal", ("Who is the Dajjal? What the Prophet ﷺ told us about him", "من هو المسيح الدجّال؟ ماذا أخبرنا عنه النبيّ ﷺ"), ["faith"]),
    "sg-isa": ("the-return-of-isa", ("Will Isa (Jesus) come back? His return in Islam", "نزول عيسى ابن مريم في آخر الزمان"), ["faith"]),
    "sg-yajuj": ("yajuj-and-majuj", ("Who are Yajuj and Majuj (Gog and Magog)?", "من هم يأجوج ومأجوج؟ ومتى يخرجون؟"), []),
    "sg-sun": ("the-sun-rises-from-the-west", ("When the sun rises from the west", "طلوع الشمس من مغربها: ماذا يحدث بعده؟"), ["repentance"]),
    "sg-dabbah": ("the-beast-of-the-earth", ("What is the Beast of the earth?", "ما هي دابّة الأرض التي تكلّم الناس؟"), []),
    "sg-dukhan": ("the-smoke", ("The Smoke: a sign of the Hour", "الدخان: من علامات الساعة الكبرى"), []),
    "sg-khusuf": ("the-three-landslides", ("The three landslides before the Hour", "الخسوف الثلاثة قبل الساعة"), []),
    "sg-nar": ("the-fire-from-yemen", ("The fire from Yemen: the last sign of the Hour", "نار اليمن: آخر علامات الساعة"), []),
    "ten": ("ten-major-signs-of-the-hour", ("The ten major signs of the Hour, and their order", "علامات الساعة الكبرى العشر، وترتيبها"), []),
    "minor": ("small-signs-of-the-hour", ("The small signs of the Hour: which have already happened?", "علامات الساعة الصغرى: ما الذي ظهر منها؟"), []),
    "meet": ("will-we-see-allah", ("Will we see Allah in Paradise?", "هل نرى الله في الجنّة؟"), ["hereafter"]),
    "end": ("how-will-the-world-end", ("How will the world end? From the first blow to the rising", "كيف تنتهي الدنيا؟ من النفخة الأولى إلى البعث"), ["hereafter"]),
    "jd-length": ("how-long-is-the-day-of-judgement", ("How long is the Day of Judgement?", "كم يطول يوم القيامة؟"), ["hereafter"]),
    "jd-first": ("the-first-thing-you-are-asked-about", ("What is the first thing you are asked about on the Day of Judgement?", "ما أوّل ما يُحاسب عليه الإنسان يوم القيامة؟"), ["prayer"]),
    "jd-out": ("who-comes-out-of-the-fire", ("Do some people come out of Hell?", "هل يخرج أحدٌ من النار؟"), ["despair"]),
    "jd-last-man": ("the-last-man-to-enter-paradise", ("The last man to enter Paradise", "قصة آخر رجلٍ يدخل الجنّة"), ["despair", "hereafter"]),
}

# ------------------------------------------------------------------ the angels
# an angel with a page of its own: id in ANGELS -> slug, h1
ANGELS = [
    ("ang-jibril-full", "jibril", ("Who is Jibril (Gabriel)?", "من هو جبريل عليه السلام؟")),
    ("ang-israfil", "israfil", ("Who is Israfil, the angel of the Trumpet?", "من هو إسرافيل؟ مَلَك الصور")),
    ("ang-mikail-full", "mikail", ("Who is Mikail (Michael)?", "من هو ميكائيل؟ وما عمله؟")),
    ("ang-malik-full", "malik", ("Who is Malik, the keeper of Hell?", "من هو مالك خازن النار؟")),
    ("ang-death-full", "the-angel-of-death", ("Who is the Angel of Death?", "من هو مَلَك الموت؟ وهل اسمه عزرائيل؟")),
    ("ang-mountains", "the-angel-of-the-mountains", ("The angel of the mountains, and the answer was no", "مَلَك الجبال: ماذا عرض على النبيّ ﷺ؟")),
    ("ang-womb", "the-angel-of-the-womb", ("The angel who writes four things before you are born", "المَلَك الذي يكتب أربعة أشياء قبل أن تولد")),
]
# the rest, by group: slug, h1
ANGEL_GROUPS = {
    "sahih": ("angels-around-you", ("What do the angels do around you every day?", "ماذا تفعل الملائكة حولك كلّ يوم؟")),
    "quran": ("angels-in-the-quran", ("The angels in the Quran", "الملائكة في القرآن")),
    "miraj": ("angels-on-the-night-journey", ("The angels on the night journey (Isra and Mi'raj)", "الملائكة ليلة الإسراء والمعراج")),
    "notest": ("angel-names-that-are-not-proven", ("Azrail, Ridwan, Munkar and Nakir: are these names proven?", "عزرائيل ورضوان ومنكر ونكير: هل ثبتت هذه الأسماء؟")),
}

# ------------------------------------------------------------------ words people search with
# The cards of js/angels.js and js/golden.js carry single words among their keys
# that are not about an angel or a scientist when somebody types them alone:
# "patience", «الصبر», "inheritance", «القلب», «الحساب». Alone they would have put
# "Angels in the Quran" above everything the site says about patience. So of an
# angel's single words only the names count, and of a scientist's not these.
NAMES_ALONE = {"jibril", "gabriel", "جبريل", "israfil", "إسرافيل", "mikail", "michael", "ميكائيل", "ميكال", "malik", "مالك", "zabaniyah", "الزبانية", "azrail", "azrael", "عزرائيل",
               "harut", "marut", "هاروت", "ماروت", "miraj", "isra", "المعراج", "الإسراء", "ridwan", "رضوان", "munkar", "nakir", "منكر", "نكير", "muaqqibat", "المعقبات"}
NOT_ANGELS = {"after prayer", "بعد الصلاة", "forty days", "أربعين يوما", "الفجر والعصر", "right and left", "اليمين والشمال"}    # nor are these two words
NOT_ALONE = {"inheritance", "الفرائض", "heart", "القلب", "blood", "الدم", "lung", "women", "المرأة", "education", "التعليم", "travel", "السفر", "الرحلة", "rihla", "books", "الكتب",
             "library", "school", "المدرسة", "moon", "القمر", "stars", "النجوم", "light", "الضوء", "music", "الموسيقى", "mosque", "الجامع", "القانون", "المقدمة", "الحساب", "الميزان", "balance",
             "instruments", "الآلات", "tax", "decline", "wings", "flight", "earthquake", "الزلزال", "الجداول", "tables", "experiment", "التجربة", "control", "التحكم", "code", "plants", "النبات",
             "drugs", "translation", "الترجمة", "clock", "الساعة", "density", "alcohol", "الكحل", "الوقف", "waqf", "licensing", "الترخيص", "catalogue", "rotation", "induction", "الاستقراء",
             "المفردات", "الحيل", "الهيئة", "المناظر", "الجناحان", "map", "الخريطة", "المقدّمة", "sound", "eclipse", "الكسوف", "calendar", "التقويم", "العمران", "machine", "machines"}

# For the site's own search (js/topics-index.js -> js/sitesearch.js): the
# questions and the Judgement pages have no `keys` of their own in js/. A
# phrase is matched WHOLE: every word that was typed stands in one phrase, or
# the whole phrase stands in the sentence that was typed. One word alone finds
# a page only where that word is a phrase by itself.
KEYS = {
    "mis-sword": ["kill the unbelievers", "kill the disbelievers", "kill non muslims", "kill them wherever you find them", "sword verse", "verse of the sword", "does the quran say to kill",
                  "killing non muslims", "islam says kill", "آية السيف", "قتل غير المسلمين", "قتل الكفار", "اقتلوهم حيث وجدتموهم", "القرآن بيقول اقتلوا", "هل القرآن يأمر بالقتل", "قتال الكفار"],
    "mis-jihad": ["jihad", "what is jihad", "meaning of jihad", "holy war", "is jihad war", "types of jihad", "الجهاد", "جهاد", "معنى الجهاد", "ما هو الجهاد", "يعني ايه جهاد", "أنواع الجهاد", "الجهاد في سبيل الله",
                  "جهاد النفس", "شروط الجهاد"],
    "mis-compulsion": ["spread by the sword", "islam spread by force", "forced to become muslim", "forced conversion", "compulsion in religion", "no compulsion", "leave islam", "apostasy", "convert by force",
                       "انتشار الإسلام", "انتشر بالسيف", "الإسلام انتشر بالسيف", "الإكراه في الدين", "الإكراه على الإسلام", "إجبار الناس على الإسلام", "الجزية", "ترك الإسلام"],
    "mis-hijab": ["why hijab", "why wear hijab", "why do muslim women cover", "forced to wear hijab", "hijab oppression", "is hijab forced", "is hijab in the quran", "is hijab obligatory", "is hijab mandatory", "is hijab compulsory", "ليه الحجاب", "لماذا الحجاب", "الحجاب فرض ولا لأ",
                  "هل الحجاب فرض", "هل الحجاب واجب", "الحجاب واجب ولا لأ", "إجبار على الحجاب", "الحجاب إجبار", "الحجاب حرية", "بابا مجبرني على الحجاب", "أهلي مجبريني على الحجاب", "الحجاب قهر للمرأة"],
    "mis-women": ["women in islam", "women rights in islam", "rights of women", "does islam oppress women", "hit your wife", "beat your wife", "wife beating", "beating wives", "beat wives", "hitting wives", "hit his wife", "beat his wife", "can a man hit his wife", "quran 4 34", "half inheritance", "two women one man witness",
                  "المرأة في الإسلام", "حقوق المرأة", "ظلم المرأة", "الإسلام ظلم المرأة", "ضرب الزوجة", "ضرب المرأة", "واضربوهن", "القوامة", "نصف الميراث", "ليه الراجل ياخد الضعف", "شهادة المرأة"],
    "mis-terror": ["terrorism", "terrorist", "is islam violent", "islam and terrorism", "suicide bombing", "killing civilians", "isis", "extremism", "khawarij", "الإرهاب", "إرهاب", "الإسلام والإرهاب", "داعش", "الخوارج",
                   "التطرف", "قتل المدنيين", "العمليات الانتحارية", "تفجير نفسه", "قتل الأبرياء"],
    "mis-waiting": ["mahdi", "imam mahdi", "when will the mahdi come", "waiting for the mahdi", "who is the mahdi", "المهدي", "المهدي المنتظر", "الإمام المهدي", "ظهور المهدي", "متى يظهر المهدي", "ننتظر المهدي", "امتى المهدي هيظهر"],
    "mis-double": ["only allah can judge me", "only god can judge me", "judging others", "judging people", "leave people to allah", "advise someone", "how to advise a friend", "none of your business", "mind your own business",
                   "enjoining good and forbidding evil", "اترك الخلق للخالق", "دع الخلق للخالق", "سيب الخلق للخالق", "ملكش دعوة", "مالكش دعوة بيا", "ربنا اللي بيحاسب", "الأمر بالمعروف", "النهي عن المنكر", "أنصح صاحبي", "إزاي أنصح حد",
                   "النصيحة"],
    "j-death": ["death", "what happens when you die", "when i die", "what happens after death", "after death", "soul leaves the body", "taking of the soul", "moment of death", "signs of a good death", "good ending", "fear of death",
                "الموت", "خروج الروح", "لحظة الموت", "سكرات الموت", "ماذا بعد الموت", "بعد الموت", "بعد ما نموت", "بيحصل ايه بعد الموت", "بيحصل ايه لما نموت", "حسن الخاتمة", "سوء الخاتمة", "الخوف من الموت", "قبض الروح"],
    "j-grave": ["grave", "the grave", "what happens in the grave", "questions of the grave", "questions in the grave", "punishment of the grave", "munkar and nakir", "barzakh", "three questions", "who is your lord",
                "القبر", "عذاب القبر", "نعيم القبر", "سؤال القبر", "أسئلة القبر", "أسئلة الملكين", "منكر ونكير", "البرزخ", "حياة البرزخ", "من ربك", "ماذا يحدث في القبر", "ضمة القبر"],
    "j-trumpet": ["trumpet", "the trumpet", "blowing of the trumpet", "blow the horn", "resurrection", "rising from the graves", "الصور", "النفخ في الصور", "نفخة الصور", "النفخة الأولى", "البعث", "القيام من القبور", "البعث بعد الموت"],
    "j-standing": ["standing on the day of judgement", "sweat on the day of judgement", "sun close to people", "day of resurrection", "naked on the day of judgement", "gathering on the day of judgement", "الحشر", "أرض المحشر", "الموقف",
                   "عرق يوم القيامة", "دنو الشمس", "الوقوف يوم القيامة", "حفاة عراة", "أهوال يوم القيامة"],
    "j-shafaah": ["intercession", "great intercession", "intercession of the prophet", "shafaah", "الشفاعة", "شفاعة النبي", "الشفاعة العظمى", "المقام المحمود", "أنا لها"],
    "j-questions": ["what will allah ask me", "questions on the day of judgement", "what will i be asked about", "account on the day of judgement", "reckoning", "الحساب", "الحساب يوم القيامة", "ربنا هيسألني عن ايه",
                    "عن ماذا نسأل", "أسئلة يوم القيامة", "عمره فيما أفناه", "الحساب اليسير"],
    "j-shade": ["seven in the shade", "shade of allah", "seven people shaded by allah", "seven shaded", "سبعة يظلهم الله", "السبعة الذين يظلهم الله", "ظل العرش", "ظل الله", "يوم لا ظل إلا ظله"],
    "j-faces": ["faces on the day of judgement", "bright faces", "black faces", "وجوه يوم القيامة", "وجوه مبيضة", "وجوه مسودة", "ابيضاض الوجوه"],
    "j-rights": ["bankrupt", "bankrupt person", "rights of people", "paying back people", "someone wronged me", "wronged people on the day of judgement", "المفلس", "حديث المفلس", "حقوق العباد", "رد المظالم", "القصاص يوم القيامة",
                 "ظلمني حد وهاخد حقي", "هاخد حقي يوم القيامة", "حق الناس"],
    "j-records": ["book of deeds", "record of deeds", "right hand or left hand", "book in the right hand", "كتاب الأعمال", "صحيفة الأعمال", "تطاير الصحف", "الكتاب باليمين", "أوتي كتابه بيمينه", "كتابه بشماله"],
    "j-scales": ["scales", "the scale", "mizan", "weighing of deeds", "scale on the day of judgement", "heavy on the scales", "الميزان", "ميزان الأعمال", "وزن الأعمال", "الموازين", "أثقل شيء في الميزان", "بيتوزن ايه يوم القيامة"],
    "j-bridge": ["sirat", "the bridge", "bridge over hell", "sirat bridge", "hawd", "the basin", "al kawthar", "pool of the prophet", "الصراط", "جسر جهنم", "المرور على الصراط", "الحوض", "حوض النبي", "الكوثر", "الشرب من الحوض"],
    "j-gates": ["gates of paradise", "gates of hell", "eight gates", "seven gates", "gates of jannah", "gate of rayyan", "أبواب الجنة", "أبواب جهنم", "أبواب النار", "أبواب الجنة الثمانية", "باب الريان"],
    "j-alone": ["family on the day of judgement", "will my mother help me", "will i see my family in paradise", "man will run from his brother", "يوم يفر المرء", "أمي يوم القيامة", "هشوف أهلي في الجنة", "أهلي يوم القيامة",
                "هل ينفعني أهلي", "نفسي نفسي"],
    "sg-dajjal": ["dajjal", "the dajjal", "antichrist", "who is the dajjal", "false messiah", "protection from the dajjal", "الدجال", "المسيح الدجال", "الأعور الدجال", "فتنة الدجال", "صفات الدجال", "النجاة من الدجال", "خروج الدجال"],
    "sg-isa": ["return of jesus", "will jesus return", "second coming", "second coming of jesus", "isa coming back", "descent of isa", "نزول عيسى", "عودة المسيح", "نزول المسيح", "رجوع سيدنا عيسى", "عيسى في آخر الزمان"],
    "sg-yajuj": ["yajuj and majuj", "gog and magog", "yajuj majuj", "gog magog", "يأجوج ومأجوج", "ياجوج وماجوج", "سد يأجوج ومأجوج", "خروج يأجوج ومأجوج", "ذو القرنين والسد"],
    "sg-sun": ["sun rises from the west", "sun from the west", "when is repentance too late", "door of repentance closes", "طلوع الشمس من مغربها", "الشمس من المغرب", "إغلاق باب التوبة", "قفل باب التوبة"],
    "sg-dabbah": ["beast of the earth", "dabbat al ard", "the beast", "دابة الأرض", "الدابة", "خروج الدابة"],
    "sg-dukhan": ["smoke sign of the hour", "the smoke", "dukhan", "الدخان", "آية الدخان", "علامة الدخان"],
    "sg-khusuf": ["three landslides", "earth swallowing", "sinking of the earth", "الخسوف الثلاثة", "خسف بالمشرق", "خسف بالمغرب", "خسف بجزيرة العرب"],
    "sg-nar": ["fire from yemen", "fire that drives people", "نار من اليمن", "نار تخرج من اليمن", "نار تحشر الناس", "نار قعر عدن"],
    "ten": ["major signs", "major signs of the hour", "ten signs", "ten signs of the day of judgement", "signs of the end of times", "signs of qiyamah", "علامات الساعة", "علامات الساعة الكبرى", "علامات يوم القيامة", "أشراط الساعة الكبرى",
            "علامات القيامة", "ترتيب علامات الساعة", "علامات آخر الزمان"],
    "minor": ["minor signs", "small signs of the hour", "minor signs of the hour", "signs of the hour that happened", "علامات الساعة الصغرى", "أشراط الساعة", "أشراط الساعة الصغرى", "علامات ظهرت", "علامات الساعة اللي حصلت"],
    "meet": ["see allah", "will we see allah", "seeing allah in paradise", "meeting allah", "رؤية الله", "هل نرى الله", "هنشوف ربنا", "رؤية الله في الجنة", "لقاء الله", "النظر إلى وجه الله"],
    "end": ["end of the world", "how will the world end", "destruction of the world", "mountains destroyed", "نهاية العالم", "نهاية الدنيا", "كيف تنتهي الدنيا", "الدنيا هتخلص إزاي", "قيام الساعة", "متى تقوم الساعة", "امتى يوم القيامة"],
    "jd-length": ["length of the day of judgement", "how long is the day of judgement", "fifty thousand years", "day like a thousand years", "طول يوم القيامة", "مدة يوم القيامة", "كم يطول يوم القيامة", "خمسين ألف سنة", "يوم القيامة كم سنة"],
    "jd-first": ["first thing you are asked about", "first thing asked on the day of judgement", "first question is prayer", "first judged in blood", "أول ما يحاسب عليه العبد", "أول ما يحاسب عليه", "أول سؤال يوم القيامة",
                 "أول حاجة هنتحاسب عليها", "أول ما يقضى بين الناس"],
    "jd-out": ["come out of hell", "leave hell", "is hell forever", "is hell eternal for muslims", "الخروج من النار", "هل يخرج أحد من النار", "المسلم في النار", "الخلود في النار", "هل النار أبدية"],
    "jd-last-man": ["last man to enter paradise", "last person to enter jannah", "last person to enter paradise", "آخر رجل يدخل الجنة", "آخر من يدخل الجنة", "آخر واحد يدخل الجنة", "أقل أهل الجنة منزلة"],
    # added to the `keys` that js/scholars.js, js/golden.js and js/angels.js have
    "fq-music": ["music", "songs", "singing", "الموسيقى", "الأغاني", "الأغاني حرام", "سماع الأغاني", "الغناء"],
    "ang-jibril-full": ["jibril", "gabriel", "angel jibril", "angel gabriel", "جبريل", "سيدنا جبريل", "الملك جبريل", "الروح الأمين", "أجنحة جبريل"],
    "ang-israfil": ["israfil", "angel israfil", "who blows the trumpet", "إسرافيل", "الملك إسرافيل", "نافخ الصور", "من ينفخ في الصور"],
    "ang-mikail-full": ["mikail", "michael", "angel mikail", "angel michael", "ميكائيل", "ميكال", "الملك ميكائيل"],
    "ang-malik-full": ["malik keeper of hell", "keeper of hell", "خازن النار", "مالك خازن النار"],
    "ang-death-full": ["angel of death", "azrael", "azrail", "ملك الموت", "عزرائيل", "شكل ملك الموت"],
    "ang-womb": ["angel in the womb", "soul breathed into the baby", "when does the baby get a soul", "نفخ الروح", "نفخ الروح في الجنين", "متى تنفخ الروح في الجنين", "كتابة الرزق والأجل"],
    "sahih": ["guardian angel", "do i have an angel", "recording angels", "angels around me", "الكرام الكاتبين", "الملائكة الحفظة", "ملك اليمين وملك الشمال", "القرين", "ملائكة حواليا"],
    "notest": ["ridwan", "munkar nakir names", "رضوان", "خازن الجنة", "أسماء الملائكة"],
}

# ------------------------------------------------------------------ the Sunnah in daily life
# category: h1 with the number (%s), life areas
SUNNAH = {
    "character": ("What was the Prophet ﷺ like? %s things about his character", "كيف كانت أخلاق النبيّ ﷺ؟ %s من حياته", ["character"]),
    "purity": ("Sunnahs of wudu and being clean: %s, each with its source", "سنن الوضوء والطهارة: %s مع مصدر كلٍّ منها", ["prayer", "health"]),
    "prayer": ("Sunnahs of the prayer: %s, each with its source", "سنن الصلاة: %s مع مصدر كلٍّ منها", ["prayer"]),
    "mosque": ("Sunnahs of the mosque: %s things to do and say", "سنن المسجد وآدابه: %s", ["prayer", "community"]),
    "dhikr": ("Remembering Allah every day: %s sunnahs", "ذكر الله كلّ يوم: %s", ["habits", "mind"]),
    "quran": ("How to read the Quran: %s sunnahs", "سنن قراءة القرآن وآدابها: %s", ["faith"]),
    "food": ("Sunnahs of eating and drinking: %s, each with its source", "سنن الأكل والشرب: %s مع مصدر كلٍّ منها", ["food", "health"]),
    "dress": ("Sunnahs of clothes and appearance: %s", "سنن اللباس والمظهر: %s", ["looks"]),
    "manners": ("How to treat people: %s sunnahs of good manners", "كيف تعامل الناس؟ %s من آداب النبيّ ﷺ", ["character", "tongue"]),
    "animals": ("Kindness to animals in Islam: %s sunnahs", "الرفق بالحيوان في الإسلام: %s", ["earth"]),
    "home": ("Sunnahs at home and with your family: %s", "سنن البيت ومعاملة الأهل: %s", ["marriage", "children"]),
    "sleep": ("Sunnahs before sleeping and when you wake up: %s", "سنن النوم والاستيقاظ: %s", ["mind", "health"]),
    "friday": ("Sunnahs of Friday: %s things to do", "سنن يوم الجمعة: %s", ["prayer"]),
    "fasting": ("Sunnahs of fasting and Ramadan: %s", "سنن الصيام: %s", ["habits"]),
    "travel": ("Sunnahs of travel: %s things to do and say", "سنن السفر وآدابه: %s", ["travel"]),
    "health": ("Sunnahs when you are ill or visit someone ill: %s", "سنن المرض وعيادة المريض: %s", ["health"]),
    "hardship": ("What did the Prophet ﷺ do when he was worried? %s sunnahs", "ماذا كان النبيّ ﷺ يفعل عند الهمّ والشدّة؟ %s", ["hardship", "mind"]),
    "death": ("Sunnahs of funerals and visiting graves: %s", "سنن الجنازة وزيارة القبور: %s", ["grief"]),
}

# ------------------------------------------------------------------ the adhkar
ADHKAR = {
    "morning": ("morning-and-evening-adhkar", ("Morning and evening adhkar, with their meaning", "أذكار الصباح والمساء مكتوبةً مع الدليل"), ["mind", "habits"]),
    "wake": ("dua-when-you-wake-up", ("The dua when you wake up", "دعاء الاستيقاظ من النوم"), ["time"]),
    "sleep": ("adhkar-before-sleep", ("Adhkar before you sleep, with their meaning", "أذكار النوم مكتوبةً مع الدليل"), ["mind"]),
    "prayer": ("adhkar-after-prayer", ("What to say after the prayer", "أذكار ما بعد الصلاة مكتوبةً مع الدليل"), ["prayer"]),
    "tasbih": ("tasbih", ("Subhan Allah, and la ilaha illa Allah a hundred times: the reward", "فضل التسبيح والتهليل مئة مرّة"), ["repentance"]),
    "distress": ("dua-for-worry-and-distress", ("Duas for worry, sadness and distress", "دعاء الهمّ والحزن والكرب"), ["hardship", "despair", "mind"]),
}

# ------------------------------------------------------------------ the families: their words on every page and on topics.html
# id: (folder, main page, its hash), (name en, ar), (lead en, ar), icon
FAMILIES = [
    ("answers", "guidance.html", ("Questions people ask", "أسئلةٌ يسألها الناس"),
     ("A short answer first, then the proof from the Quran and the hadith, who said it, and where the scholars differ.",
      "إجابةٌ مختصرةٌ أوّلًا، ثمّ الدليل من القرآن والحديث، ومن قال بها، وأين اختلف العلماء."), "❓"),
    ("prophets", "prophets.html", ("Stories of the prophets", "قصص الأنبياء"),
     ("The story of each prophet in simple words, with the place in the Quran.", "قصة كلّ نبيٍّ بكلامٍ بسيط، ومعها مواضعها في القرآن."), "🌟"),
    ("companions", "companions.html", ("The Companions", "الصحابة"),
     ("Who each one was, how he or she became a Muslim, and how the life ended.", "من كان كلُّ واحدٍ منهم، وكيف أسلم، وكيف كانت نهايته."), "🤝"),
    ("stories", "stories.html", ("Stories from the hadith", "قصصٌ من الحديث"),
     ("True stories from the life of the Prophet ﷺ and the stories he told, each with its source.", "قصصٌ صحيحةٌ من حياة النبيّ ﷺ وممّا حكاه لأصحابه، ومع كلٍّ منها مصدرها."), "📖"),
    ("hadith", "hadith.html", ("Hadith explained", "شرح الأحاديث"),
     ("One hadith on each page: its words, its meaning, and where it is found.", "حديثٌ في كلّ صفحة: نصّه ومعناه وأين تجده."), "📜"),
    ("judgement", "judgement.html", ("The Day of Judgement", "يوم القيامة"),
     ("From the moment of death to the gates of Paradise, and the signs before it.", "من لحظة الموت إلى أبواب الجنّة، والعلامات التي قبله."), "⚖️"),
    ("angels", "judgement.html", ("The angels", "الملائكة"),
     ("What the Quran and the hadith say about them, and which famous names are not proven.", "ماذا يقول عنهم القرآن والحديث، وأيّ الأسماء المشهورة لم يثبت."), "🕊️"),
    ("sunnah", "sunnah.html", ("The Sunnah in your day", "السنّة في يومك"),
     ("What the Prophet ﷺ did and said in each part of the day, with the sources.", "ماذا كان النبيّ ﷺ يفعل ويقول في كلّ جزءٍ من اليوم، مع المصادر."), "🌿"),
    ("adhkar", "guidance.html", ("Adhkar and duas", "الأذكار والأدعية"),
     ("The words to say in the morning, before sleep, after the prayer and when you are worried.", "ما تقوله في الصباح وقبل النوم وبعد الصلاة وعند الهمّ."), "🤲"),
    ("golden", "golden.html", ("Muslim scientists", "علماء المسلمين"),
     ("What they discovered, how we know it, and what is left of it today.", "ماذا اكتشفوا، وكيف نعرف ذلك، وماذا بقي منه اليوم."), "🔭"),
]

HUB = dict(
    title=("All topics: questions, prophets, Companions, hadith and duas", "كل المواضيع: أسئلة وأنبياء وصحابة وأحاديث وأدعية"),
    h1=("All topics", "كلّ المواضيع"),
    lead=("Every topic of this site on one page. Each has a page of its own, in simple words, with its sources.",
          "كلّ مواضيع الموقع في صفحةٍ واحدة. ولكلٍّ منها صفحةٌ وحده، بكلامٍ بسيط، ومعها المصادر."),
    desc=("%d topics in simple words: is it haram?, stories of the prophets, who the Companions were, hadith explained, the Day of Judgement, duas and "
          "Muslim scientists. Each with its sources.",
          "%s موضوعًا بكلامٍ بسيط: أسئلةٌ في الحلال والحرام، وقصص الأنبياء، ومن هم الصحابة، وشرح الأحاديث، ويوم القيامة، والأدعية، وعلماء المسلمين. ومع كلٍّ منها مصادره."))

# ------------------------------------------------------------------ sentences that spoke of the long page they stood on
# The texts of js/ were written for cards that stand above and below one
# another: "the card above", "the next section on this page". On a page of its
# own such a sentence needs other words: (what js/ says, what the page says).
# [words](page.html) is a link. The builder stops when a line here is no
# longer said anywhere, and when it finds such a sentence that is not here.
_KILL, _HIJAB, _AWRAH = "answers/does-islam-say-kill-non-muslims.html", "answers/what-counts-as-hijab.html", "answers/what-must-men-cover.html"
_GRAVE, _ASKED = "judgement/questions-in-the-grave.html", "hadith/questions-on-the-day-of-judgement.html"
_NAWWAS, _MOUNTAINS = "stories/dajjal-description-nawwas.html", "angels/the-angel-of-the-mountains.html"
SAY = [
    # js/misunderstood.js
    ("the fighting verses in the section above are built on", "the verses about fighting are built on"),
    ("وآياتُ القتال في القسم المتقدّم مبنيّةٌ", "وآياتُ القتال مبنيّةٌ"),
    ("See Abu Bakr's ten orders in the section above", "See [Abu Bakr's ten orders](%s)" % _KILL),
    ("وانظر وصايا أبي بكر العشر في القسم المتقدّم", "وانظر [وصايا أبي بكر العشر](%s)" % _KILL),
    ("— 8:61, above.", "(8:61)."),
    ("and which is discussed in its own ruling on this page", "and which has [a page of its own](%s)" % _AWRAH),
    ("ولها في هذه الصفحة حكمٌ مفرد.", "ولها [صفحةٌ وحدها](%s)." % _AWRAH),
    ("the claim in the headline of this section", "the claim at the top of this page"),
    ("في عنوان هذا القسم", "في أوّل هذه الصفحة"),
    ("has its own detailed ruling on this page, under \"What the Scholars Explained\",", "has [a page of its own](%s)," % _HIJAB),
    ("ولها في هذه الصفحة حكمٌ مفصَّلٌ في قسم «ما شرحه أهل العلم»، مذكورةٌ فيه", "ولها [صفحةٌ وحدها](%s)، مذكورةٌ فيها" % _HIJAB),
    ("This section answers **why**", "This page answers **why**"),
    ("وهذا القسمُ يُجيب عن **لِمَ** و**من له الإلزام**، وذاك يُجيب", "وهذه الصفحة تُجيب عن **لِمَ** و**من له الإلزام**، وتلك تُجيب"),
    ("This section is not about whether", "This page is not about whether"),
    ("ليس هذا القسم في هل يخرج", "ليست هذه الصفحة في هل يخرج"),
    ("This section is about a **habit", "This page is about a **habit"),
    ("وإنما هذا القسم في **عادةٍ", "وإنما هي في **عادةٍ"),
    ("There is a section on that on this page too, with", "There is a section on that on [the Guidance page](guidance.html), with"),
    ("وفي هذه الصفحة قسمٌ في ذلك", "وفي [صفحة التوجيه](guidance.html) قسمٌ في ذلك"),
    ("to write this section and pretend otherwise", "to write this page and pretend otherwise"),
    ("ولا قيمة لهذا القسم إن كُتب على غير هذا", "ولا قيمة لهذه الصفحة إن كُتبت على غير هذا"),
    ("So this section ends where it has to end", "So this page ends where it has to end"),
    ("فينتهي هذا القسم حيث يلزم أن ينتهي", "فتنتهي هذه الصفحة حيث يلزم أن تنتهي"),
    ("all this section is asking for", "all this page is asking for"),
    ("وليس هذا القسمُ في آخره يطلب سوى ذلك", "وليست هذه الصفحة في آخرها تطلب سوى ذلك"),
    ("This section is about which of the two", "This page is about which of the two"),
    ("وهذا القسم في أيّ الجهتين", "وهذه الصفحة في أيّ الجهتين"),
    ("and the next card is entirely about how", "and the next part is entirely about how"),
    ("والبطاقةُ التي تلي كلُّها في كيفيّته", "والجزء التالي كلُّه في كيفيّته"),
    ("Someone reading only the card above", "Someone reading only the part above"),
    ("من قرأ البطاقة المتقدّمة وحدها", "من قرأ الجزء السابق وحده"),
    ("that is the command in the card above", "that is the command in the part above"),
    ("وهو الأمرُ في البطاقة المتقدّمة", "وهو الأمرُ في الجزء السابق"),
    ("The cards above could be read as", "The parts above could be read as"),
    ("قد تُقرأ البطاقات المتقدّمة على", "قد تُقرأ الأجزاء السابقة على"),
    # js/judgement.js, signs.js, angels.js, journey.js
    ("More about him is in the section on the angels, lower on this page.", "More about him is on [the page about Israfil](angels/israfil.html)."),
    ("والكلام عنه في قسم الملائكة، أسفل هذه الصفحة.", "والكلام عنه في [صفحة إسرافيل](angels/israfil.html)."),
    ("Its full words are near the end of this page, under “What will you be asked about?”.", "Its full words are on [a page of their own](%s)." % _ASKED),
    ("ونصّه كاملًا قرب آخر هذه الصفحة، تحت عنوان «عن ماذا ستُسأل؟».", "ونصّه كاملًا في [صفحةٍ وحده](%s)." % _ASKED),
    ("Every card below explains one thing from it.", "Each of the signs has a page of its own here."),
    ("وكلّ بطاقةٍ هنا بالأسفل تشرح شيئًا واحدًا منه.", "ولكلّ علامةٍ منها صفحةٌ وحدها."),
    ("والبطاقتان التاليتان تشرحان ذلك.", "والجزءان التاليان يشرحان ذلك."),
    ("The rest is on the card about the angel of the mountains.", "The rest is on [the page about the angel of the mountains](%s)." % _MOUNTAINS),
    ("والباقي في بطاقة مَلَك الجبال.", "والباقي في [صفحة مَلَك الجبال](%s)." % _MOUNTAINS),
    ("You can read the three questions on this page, in the stage about the grave.", "You can read the three questions on [the page about the grave](%s)." % _GRAVE),
    ("وتستطيع أن تقرأ الأسئلة الثلاثة في هذه الصفحة، في مرحلة القبر.", "وتستطيع أن تقرأ الأسئلة الثلاثة في [صفحة القبر](%s)." % _GRAVE),
    ("That is the next stage on this page.", "You can read them on [the page about the grave](%s)." % _GRAVE),
    ("وهذه هي المرحلة التالية في هذه الصفحة.", "وتقرؤها في [صفحة القبر](%s)." % _GRAVE),
    ("the empty white land that you read about in the stage before.", "an empty white land."),
    ("على الأرض البيضاء الخالية التي قرأت عنها في المرحلة السابقة.", "على أرضٍ بيضاء خالية."),
    ("and you will find it at the end of this section", "and you will find it at the end of this page"),
    ("وستجد طريقها في آخر هذا القسم", "وستجد طريقها في آخر هذه الصفحة"),
    ("In the stage above you read that some people will be kept away from him ﷺ.", "Some people will be kept away from him ﷺ."),
    ("قرأت في المرحلة بالأعلى أنّ بعض الناس يُمنعون من الوصول إليه ﷺ.", "وبعض الناس يُمنعون من الوصول إليه ﷺ."),
    # js/data.js, the stories
    ("This is the card to read slowly.", "This is a story to read slowly."),
    ("هذه البطاقة تُقرأ على مهل.", "هذه القصة تُقرأ على مهل."),
    ("This is the card that answers the question", "This is the story that answers the question"),
    ("هذه البطاقة تجيب عن السؤال", "هذه القصة تجيب عن السؤال"),
    ("This card explains one passage of the hadith", "This is one part of the hadith"),
    ("هذه البطاقة تشرح مقطعًا من حديث", "هذا جزءٌ من حديث"),
    ("This card is about one passage of the hadith", "This is one part of the hadith"),
    ("هذه البطاقة في مقطعٍ من حديث", "هذا جزءٌ من حديث"),
    ("told in full in the card on his description above:", "told in full on [the page about his description](%s):" % _NAWWAS),
    ("المرويِّ كاملًا في بطاقة صفته أعلاه:", "المرويِّ كاملًا في [صفحة وصف الدجّال](%s):" % _NAWWAS),
    # js/golden.js, golden-lives.js
    ("See “What was taken” below.", "See “What was taken” on [the Golden Age page](golden.html#taken)."),
    ("وانظر «ما الذي أُخذ» أدناه.", "وانظر «ما الذي أُخذ» في [صفحة العصر الذهبيّ](golden.html#taken)."),
    ("and the rest of this page is strong enough", "and the rest of the Golden Age is strong enough"),
    ("وباقي هذه الصفحة قويٌّ", "وباقي العصر الذهبيّ قويٌّ"),
    ("This card says plainly", "This page says plainly"),
    ("وهذه البطاقة تقول صراحةً", "وهذه الصفحة تقول صراحةً"),
    ("Everything else on this page stands on this.", "Everything else in the Golden Age stands on this."),
    ("وكلّ ما في هذه الصفحة قائمٌ على هذا.", "وكلّ ما في العصر الذهبيّ قائمٌ على هذا."),
    ("This card is here partly to say so.", "This page is here partly to say so."),
    ("وهذه البطاقة هنا لتقول ذلك أيضًا.", "وهذه الصفحة هنا لتقول ذلك أيضًا."),
    ("He is on this page for another reason:", "He is on this site for another reason:"),
    ("وهو في هذه الصفحة لسببٍ آخر:", "وهو في هذا الموقع لسببٍ آخر:"),
    ("one of the few people on this page whose work", "one of the few people of the Golden Age whose work"),
    ("وهو من القلّة في هذه الصفحة الذين", "وهو من القلّة في العصر الذهبيّ الذين"),
    ("and that is the very thing this page keeps coming back to", "and you meet this again and again in the Golden Age"),
    ("وهذا بالضبط ما تعود إليه هذه الصفحة مرّةً بعد مرّة", "وهذا ما تراه في العصر الذهبيّ مرّةً بعد مرّة"),
]

# a card that is a real card in the story, not a part of a page
CARDS_THAT_ARE_MEANT = ["السجلّات", "The scrolls"]        # the card on the scales
# Latin letters that belong in an Arabic sentence (a title as it stands on the book)
LATIN_THAT_IS_MEANT = set("""Albategnius Alpharabius Elementa Astronomica Alfraganus Aspectibus camera obscura Colliget Averroes Avicenna
    alkali alcohol alembic chemistry Geber algebra ALGEBRA Algoritmi ALGORITHM numero Indorum Continens Azophi Albucasis saphea Arzachel""".split())
