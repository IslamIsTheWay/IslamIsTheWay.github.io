/* ============================================================
   GOLDEN_LIVES — the full life of each mind
   ------------------------------------------------------------
   The same shape the prophets and companions use in js/lives.js:
   where he came from, the life he actually lived, the one thing
   he is most known for, what happened to the work afterwards,
   and when he died.

   HOW DATES ARE GIVEN. Where a birth year is not certain the
   entry says "c." and means it. Several of these men have birth
   years that are reconstructed from a single line in a later
   biographer, and pretending to precision we do not have is the
   same fault as inventing a hadith number.

   THE RANK OF EACH CLAIM, as everywhere on this site:
     work    — it is in his own surviving book, and you can open it
     latin   — his book plus the Latin translation made from it,
               so the transmission itself is documented
     history — reported by later historians, not by his own hand
     popular — widely repeated and NOT established

   The Golden Age page already refuses to inflate: it says plainly
   that Ibn Firnas's flight is a 17th-century report and that the
   Latin "Geber" works are forgeries. These entries hold the same
   line. A life that is impressive on the record does not need
   help, and helping it is what gets the true parts dismissed.
   ============================================================ */

const GOLDEN_LIVES = {

  "al-khwarizmi": {
    name: "Muhammad ibn Musa al-Khwarizmi",
    nameAr: "محمد بن موسى الخوارزمي",
    latin: "Algoritmi",
    born: "c. 780 CE, in or near Khwarazm (modern Uzbekistan / Turkmenistan)",
    bornAr: "نحو ١٦٤هـ / ٧٨٠م، بخوارزم أو قريبًا منها (أوزبكستان وتركمانستان اليوم)",
    died: "c. 850 CE, Baghdad",
    diedAr: "نحو ٢٣٥هـ / ٨٥٠م، ببغداد",
    life: "He worked in Baghdad, at the House of Wisdom, in the time of the caliph al-Ma'mun. The state was paying people to translate, to measure and to calculate. So he was not a genius alone in a room. He was a scholar with a salary, in a place that had money for learning, and that is the very thing this page keeps coming back to.\n\nHe had practical work too. It is reported that he took part in measuring how long one degree of the earth is. And he made lists of the places of the earth that corrected Ptolemy.",
    lifeAr: "عمل في بغداد، في بيت الحكمة، في زمن الخليفة المأمون. وكانت الدولة تدفع لمن يترجم ويقيس ويحسب. فلم يكن عبقريًّا وحده في غرفة. كان عالمًا له راتب، في مكانٍ عنده مالٌ للعلم، وهذا بالضبط ما تعود إليه هذه الصفحة مرّةً بعد مرّة.\n\nوكان له عملٌ في الواقع أيضًا. فيُروى أنه شارك في قياس طول الدرجة الواحدة من الأرض. ووضع قوائم بأماكن الأرض صحّح فيها بطليموس.",
    discovery: "His short book on algebra. Al-jabr means “making whole again”, and it became the word ALGEBRA.\n\nPeople had solved single problems for centuries before him. What was new is that he gave rules for the equation itself: one way that works for every problem of the same kind, instead of a clever trick for one of them.\n\nHis second book is about the Indian digits. When it was translated into Latin, his name was written as Algoritmi, and that became the word ALGORITHM.",
    discoveryAr: "كتابه الصغير في الجبر. ومعنى «الجبر» أن تُكمل الناقص، ومنه جاءت كلمة ALGEBRA.\n\nوكان الناس يحلّون مسائل بعينها قبله بقرون. والجديد أنه وضع قواعد للمعادلة نفسها: طريقةٌ واحدةٌ تصلح لكلّ المسائل التي من نوعٍ واحد، بدل حيلةٍ ذكيّةٍ لمسألةٍ واحدة.\n\nوكتابه الثاني عن الأرقام الهندية. ولمّا تُرجم إلى اللاتينية كُتب اسمه Algoritmi، ومنه جاءت كلمة ALGORITHM.",
    after: "Both words are used in every mathematics classroom in the world, and almost nobody there is told whose name it is. Through the Latin translation of his second book, the digits 0 to 9 reached Europe and took the place of Roman numerals.",
    afterAr: "والكلمتان تُستعملان في كلّ صفّ رياضياتٍ في العالم، ولا يكاد أحدٌ هناك يُقال له اسمُ من هذا. وبالترجمة اللاتينية لكتابه الثاني وصلت الأرقام من ٠ إلى ٩ إلى أوروبا، وأخذت مكان الأرقام الرومانية.",
    rank: "work",
    sources: ["His own Al-Jabr wa-l-Muqabala survives", "The Latin Algoritmi de numero Indorum documents the transmission"],
    sourcesAr: ["كتابه «الجبر والمقابلة» باقٍ", "والترجمة اللاتينية Algoritmi de numero Indorum توثّق انتقاله"]
  },

  "ibn-al-haytham": {
    name: "Al-Hasan ibn al-Haytham",
    nameAr: "الحسن بن الهيثم",
    latin: "Alhazen",
    born: "965 CE, Basra",
    bornAr: "٣٥٤هـ / ٩٦٥م، بالبصرة",
    died: "c. 1040 CE, Cairo",
    diedAr: "نحو ٤٣٢هـ / ١٠٤٠م، بالقاهرة",
    life: "He had said that he could control the flood of the Nile, and he went to Egypt to do it. When he saw the river, he understood that nobody could build what he had promised. And the ruler, al-Hakim, was not a man to whom you could say “I was wrong”.\n\nIt is reported that he was shut up in his house for years, that by some accounts he pretended to be mad in order to stay alive, and that he wrote the Kitab al-Manazir in those years. The story of the madness comes from people who wrote about him later, not from his own hand. So take it as a story from the histories.",
    lifeAr: "كان قد قال إنه يستطيع أن يتحكّم في فيضان النيل، فذهب إلى مصر ليفعل ذلك. فلمّا رأى النهر فهم أنّ أحدًا لا يستطيع أن يبني ما وعد به. ولم يكن الحاكم بأمر الله ممّن تستطيع أن تقول له: أخطأت.\n\nويُروى أنه حُبس في بيته سنين، وفي بعض الأخبار أنه تظاهر بالجنون ليبقى حيًّا، وأنه كتب «كتاب المناظر» في تلك السنين. وقصّة الجنون من كلام من كتبوا عنه بعده، لا بخطّ يده. فخذها على أنها قصّةٌ في كتب التاريخ.",
    discovery: "Kitab al-Manazir, the Book of Optics. Two things in it changed the world.\n\nThe first: he proved that we see because light goes FROM the thing INTO the eye. Euclid and Ptolemy had taught the opposite, that rays go out of the eye. He did not only argue about it. He showed it with tests, and one of them was the dark room with a small hole.\n\nThe second is bigger than light. He showed how to work: say what you think, build something to test it, do the test, and let the result win, even against the greatest names. This is how science works, and he did it six hundred years before the people who are usually given the credit.",
    discoveryAr: "«كتاب المناظر». وفيه شيئان غيّرا العالم.\n\nالأوّل: أنه أثبت أننا نرى لأنّ الضوء يذهب **من** الشيء **إلى** العين. وكان إقليدس وبطليموس يعلّمان العكس: أنّ أشعّةً تخرج من العين. ولم يكتفِ بالجدال، بل بيّن ذلك بالتجارب، ومنها الغرفة المظلمة ذات الثقب الصغير.\n\nوالثاني أكبر من الضوء. فقد بيّن كيف نعمل: قل ما تظنّه، واصنع شيئًا تختبره به، وأجرِ التجربة، ودع النتيجة تغلب، حتى على أكبر الأسماء. وهكذا يعمل العلم، وقد فعل هذا قبل من يُنسب إليهم الفضل عادةً بستّمئة سنة.",
    after: "The book was translated into Latin, and Roger Bacon, Witelo and Kepler read it. The study of light in Europe begins with it. When UNESCO made 2015 the International Year of Light, his book was one of the reasons.",
    afterAr: "تُرجم الكتاب إلى اللاتينية، وقرأه روجر بيكون وفيتيلو وكبلر. ومنه بدأت دراسة الضوء في أوروبا. ولمّا جعلت اليونسكو سنة ٢٠١٥م سنةً دوليةً للضوء، كان كتابه من الأسباب.",
    rank: "latin",
    sources: ["Kitab al-Manazir survives", "The Latin De Aspectibus documents the transmission"],
    sourcesAr: ["«كتاب المناظر» باقٍ", "والترجمة اللاتينية De Aspectibus توثّق انتقاله", "وأمّا الحبس والتظاهر بالجنون فمن المتأخّرين — خبرٌ تاريخيّ"]
  },

  "al-zahrawi": {
    name: "Abu al-Qasim al-Zahrawi",
    nameAr: "أبو القاسم الزهراوي",
    latin: "Abulcasis",
    born: "936 CE, Madinat al-Zahra near Cordoba",
    bornAr: "٣٢٤هـ / ٩٣٦م، بمدينة الزهراء قرب قرطبة",
    died: "1013 CE, Cordoba",
    diedAr: "٤٠٤هـ / ١٠١٣م، بقرطبة",
    life: "He was the doctor of the court in Cordoba, and he was a surgeon at a time when many doctors thought that surgery was beneath them and left it to barbers. He had worked for about fifty years before he wrote the book that made him famous.",
    lifeAr: "كان طبيب القصر في قرطبة، وكان جرّاحًا في زمنٍ يظنّ فيه كثيرٌ من الأطبّاء أنّ الجراحة أقلّ من مقامهم فيتركونها للحلّاقين. وعمل نحو خمسين سنةً قبل أن يكتب الكتاب الذي اشتهر به.",
    discovery: "At-Tasrif, a work in thirty parts. The last one is about surgery, and it is the one that travelled.\n\nWhat makes it different from everything before it: he DREW the tools. There are about two hundred drawings, so that a surgeon who never met him could have the tools made. He describes how to tie a blood vessel, how to sew inside the body with thread from animal gut, how to take out a stone from the bladder, and how to help in a difficult birth.",
    discoveryAr: "«التصريف لمن عجز عن التأليف»، وهو كتابٌ في ثلاثين جزءًا. وآخرها في الجراحة، وهو الذي انتشر.\n\nوالذي يجعله مختلفًا عن كلّ ما قبله أنه **رسم** الأدوات. ففيه نحو مئتَي رسم، حتى يستطيع جرّاحٌ لم يقابله أبدًا أن يصنعها. ووصف كيف يُربط العِرق، وكيف يُخاط داخل الجسم بخيطٍ من أمعاء الحيوان، وكيف تُخرج الحصاة من المثانة، وكيف تُساعَد المرأة في الولادة الصعبة.",
    after: "Gerard of Cremona translated the part on surgery into Latin in Toledo, and universities in Europe taught surgery from it for about five hundred years. You would recognise some of his tools in an operating room today.",
    afterAr: "ترجم جيرارد الكريموني جزء الجراحة إلى اللاتينية في طليطلة، ودرّست جامعات أوروبا الجراحة منه نحو خمسمئة سنة. وبعض أدواته تعرفها اليوم في غرفة العمليات.",
    rank: "latin",
    sources: ["Al-Tasrif survives with its illustrations", "The Latin translation out of Toledo documents the transmission"],
    sourcesAr: ["«التصريف» باقٍ برسومه", "والترجمة اللاتينية من طليطلة توثّق انتقاله"]
  },

  "ibn-al-nafis": {
    name: "Ibn al-Nafis",
    nameAr: "ابن النفيس",
    latin: "—",
    born: "1213 CE, near Damascus",
    bornAr: "٦١٠هـ / ١٢١٣م، قرب دمشق",
    died: "1288 CE, Cairo",
    diedAr: "٦٨٧هـ / ١٢٨٨م، بالقاهرة",
    life: "He was a doctor and also a scholar of Islamic law, of the Shafi'i school. He wrote books on both. At that time this was normal. It only looks strange to us, because we expect a scientist to be nothing else. He was the head of the Mansuri hospital in Cairo.",
    lifeAr: "كان طبيبًا وفقيهًا شافعيًّا أيضًا. وكتب في الاثنين. وكان هذا عاديًّا في ذلك الزمن. وإنما يبدو غريبًا لنا، لأننا نظنّ أنّ العالِم لا يكون إلا شيئًا واحدًا. وكان رئيس المستشفى المنصوريّ في القاهرة.",
    discovery: "How the blood goes through the lungs. For a thousand years doctors had taught, after Galen, that blood passes through the wall between the two sides of the heart. Ibn an-Nafis wrote that it goes from the right side to the LUNGS, meets the air there, and comes back to the left side.\n\nHe says it in his book on the anatomy in Ibn Sina's Canon. And he says openly that he is contradicting Galen and Ibn Sina. Notice this: Ibn Sina was the greatest name in his own world, and he still told him no.",
    discoveryAr: "كيف يمرّ الدم بالرئتين. فقد ظلّ الأطبّاء ألف سنةٍ يعلّمون، بعد جالينوس، أنّ الدم يمرّ من الجدار الذي بين جانبي القلب. فكتب ابن النفيس أنه يذهب من الجانب الأيمن إلى **الرئتين**، ويلتقي بالهواء هناك، ثم يعود إلى الجانب الأيسر.\n\nقال ذلك في كتابه عن التشريح في «قانون» ابن سينا. وقال صراحةً إنه يخالف جالينوس وابن سينا. وانتبه إلى هذا: كان ابن سينا أكبر اسمٍ في عالمه هو، ومع ذلك قال له: لا.",
    after: "Michael Servetus printed the same discovery in 1553, and William Harvey described the whole way of the blood in 1628, more than three hundred and fifty years after Ibn an-Nafis. His manuscript was found again in Berlin in 1924. By then the credit had long gone to others.\n\nDid Servetus know about it? Historians really do disagree, and this page does not say that he did. But nobody disagrees about the date on the manuscript.",
    afterAr: "طبع ميغيل سرفيتوس الاكتشاف نفسه سنة ١٥٥٣م، ووصف وليم هارفي طريق الدم كلَّه سنة ١٦٢٨م، بعد ابن النفيس بأكثر من ثلاثمئةٍ وخمسين سنة. ووُجد مخطوطه من جديدٍ في برلين سنة ١٩٢٤م. وكان الفضل قد ذهب إلى غيره من زمن.\n\nفهل كان سرفيتوس يعرف به؟ المؤرّخون يختلفون في هذا حقًّا، وهذه الصفحة لا تقول إنه كان يعرف. لكنّ أحدًا لا يختلف في تاريخ المخطوط.",
    rank: "work",
    sources: ["Sharh Tashrih al-Qanun survives — the passage is in it"],
    sourcesAr: ["«شرح تشريح القانون» باقٍ، والنصّ فيه", "وهل اطّلع سيرفيتوس عليه؟ موضع نزاع، ولا يُدّعى هنا"]
  },

  "al-biruni": {
    name: "Abu Rayhan al-Biruni",
    nameAr: "أبو الريحان البيروني",
    latin: "—",
    born: "973 CE, Kath, Khwarazm",
    bornAr: "٣٦٢هـ / ٩٧٣م، بكاث من خوارزم",
    died: "1048 CE, Ghazni",
    diedAr: "٤٤٠هـ / ١٠٤٨م، بغزنة",
    life: "He learned Sanskrit so that he could read the Hindus in their own books, and not in what others said about them. Then he wrote a book on what they believe and what they know. He also says in it where he thinks they are wrong, but he never makes fun of them. It is one of the oldest books on another religion that a reader of today would call fair.",
    lifeAr: "تعلّم السنسكريتية ليقرأ الهندوس في كتبهم هم، لا فيما قاله غيرهم عنهم. ثم كتب «تحقيق ما للهند»: ماذا يعتقدون وماذا يعرفون. ويقول فيه أيضًا أين يرى أنهم أخطؤوا، لكنه لا يسخر منهم أبدًا. وهو من أقدم الكتب عن دينٍ آخر التي يصفها قارئ اليوم بالعدل.",
    discovery: "He measured the size of the earth from one mountain, by the small angle down to the edge of the land, and his number is very close to ours. He also found how heavy metals and stones are compared with water, so exactly that it is hard to explain how he did it with the tools of his time.",
    discoveryAr: "قاس حجم الأرض من فوق جبلٍ واحد، بالزاوية الصغيرة التي ينزل بها النظر إلى آخر الأرض، ورقمه قريبٌ جدًّا من رقمنا. وعرف أيضًا كم تزن المعادن والأحجار بالنسبة إلى الماء، بدقّةٍ يصعب أن نشرح كيف وصل إليها بأدوات زمانه.",
    after: "Historians of India still read his book. The thing to take from him is his way: first go and learn their language, then judge. Most people who argue about a religion do the opposite, and have never read its books in the language they were written in.",
    afterAr: "ما زال مؤرّخو الهند يقرؤون كتابه. والذي نأخذه منه هو طريقته: اذهب أوّلًا وتعلّم لغتهم، ثم احكم. وأكثر من يجادلون في دينٍ يفعلون العكس، ولم يقرؤوا كتبه باللغة التي كُتبت بها.",
    rank: "work",
    sources: ["Tahqiq ma li-l-Hind survives", "Al-Qanun al-Mas'udi survives"],
    sourcesAr: ["«تحقيق ما للهند» باقٍ", "و«القانون المسعودي» باقٍ"]
  },

  "fatima-al-fihri": {
    name: "Fatima al-Fihri",
    nameAr: "فاطمة الفهريّة",
    latin: "—",
    born: "early 9th century CE, Qayrawan; her family moved to Fez",
    bornAr: "مطلع القرن الثالث الهجريّ، بالقيروان، ثم انتقلت أسرتها إلى فاس",
    died: "c. 880 CE, Fez",
    diedAr: "نحو ٢٦٥هـ / ٨٨٠م، بفاس",
    life: "She inherited money from her father, and she spent it on something that would last. In 859 she founded the mosque of al-Qarawiyyin in Fez, which became a place of learning.\n\nThink about what this means in that century. A woman inherited money in her own name, kept it, and decided herself how to spend it. She did not need anyone's permission, because it was hers.",
    lifeAr: "ورثت مالًا من أبيها، فأنفقته في شيءٍ يبقى. ففي سنة ٢٤٥هـ (٨٥٩م) أسّست جامع القرويّين في فاس، وصار مكانًا للعلم.\n\nففكّر فيما يعنيه هذا في ذلك القرن. امرأةٌ ورثت مالًا باسمها، واحتفظت به، وقرّرت بنفسها كيف تنفقه. ولم تحتج إلى إذن أحد، لأنه مالها.",
    discovery: "Al-Qarawiyyin. UNESCO and the Guinness Book of Records both count it as the oldest place of learning in the world that is still open and gives degrees. To be honest about it: the story of how it was founded comes from a history written more than four hundred years later.",
    discoveryAr: "القرويّون. وتعدّه اليونسكو وموسوعة غينيس أقدم مكانٍ للعلم في العالم ما زال مفتوحًا ويمنح الشهادات. وللأمانة: قصّة تأسيسه جاءت من كتاب تاريخٍ كُتب بعده بأكثر من أربعمئة سنة.",
    after: "It is still open. Ibn Khaldun studied in Fez, and so did others who carried what they had learned to the north.",
    afterAr: "وما زال مفتوحًا. ودرس ابن خلدون في فاس، ودرس فيها غيره ممّن حملوا ما تعلّموه إلى الشمال.",
    rank: "history",
    sources: ["The foundation is recorded in the histories of Fez", "UNESCO and Guinness both list al-Qarawiyyin as the oldest continually operating degree-granting institution"],
    sourcesAr: ["تأسيسها مسجّلٌ في تواريخ فاس", "وتُدرجها اليونسكو وغينيس أقدمَ مؤسّسةٍ تمنح الدرجات ولم تنقطع"]
  },

  "ibn-khaldun": {
    name: "Abd al-Rahman ibn Khaldun",
    nameAr: "عبد الرحمن ابن خلدون",
    latin: "—",
    born: "1332 CE, Tunis",
    bornAr: "٧٣٢هـ / ١٣٣٢م، بتونس",
    died: "1406 CE, Cairo",
    diedAr: "٨٠٨هـ / ١٤٠٦م، بالقاهرة",
    life: "As a teenager he lost both his parents to the Black Death, the great plague. As a grown man he worked for one ruler after another in North Africa, and more than once he was put in prison. He wrote the Muqaddimah in a few months, in a castle in Algeria, far from politics for the first time in many years.",
    lifeAr: "فقد أباه وأمّه وهو شابٌّ صغيرٌ في الطاعون الكبير. ولمّا كبر عمل عند حاكمٍ بعد حاكمٍ في شمال إفريقيا، ودخل السجن أكثر من مرّة. وكتب «المقدّمة» في أشهرٍ قليلة، في قلعةٍ بالجزائر، بعيدًا عن السياسة لأوّل مرّةٍ منذ سنين طويلة.",
    discovery: "The Muqaddimah. He sat down to write a history, and stopped at a question that comes first. How do you know whether a story from the past is true? And what makes societies rise and fall?\n\nHis answer begins with 'asabiyyah, the bond of a group. It builds the state. Then easy living melts it. And the whole round takes three or four generations. For him, society has rules that can be studied, and that is why many people call him the first sociologist.",
    discoveryAr: "«المقدّمة». جلس ليكتب تاريخًا، فوقف عند سؤالٍ يأتي قبله. كيف تعرف أنّ خبرًا من الماضي صحيح؟ وما الذي يجعل المجتمعات تقوم وتسقط؟\n\nويبدأ جوابه من **العصبيّة**، أي رباط الجماعة. فهي تبني الدولة. ثم يذيبها العيش السهل. وتستغرق الدورة كلُّها ثلاثة أجيالٍ أو أربعة. والمجتمع عنده له قواعد يمكن أن تُدرَس، ولهذا يسمّيه كثيرون أوّل عالم اجتماع.",
    after: "Arnold Toynbee called the Muqaddimah the greatest work of its kind that any mind has created in any time or place. Universities teach it in history, economics and sociology.",
    afterAr: "قال أرنولد توينبي إنّ «المقدّمة» أعظم عملٍ من نوعه أنتجه عقلٌ في أيّ زمانٍ ومكان. وتدرّسها الجامعات في التاريخ والاقتصاد وعلم الاجتماع.",
    rank: "work",
    sources: ["The Muqaddimah survives and is widely translated"],
    sourcesAr: ["«المقدّمة» باقيةٌ ومترجمةٌ إلى لغاتٍ كثيرة"]
  }
};

/* ------------------------------------------------------------
   HOW WOMEN WERE TREATED — a comparison, with dates
   ------------------------------------------------------------
   This is the part of the subject most likely to be argued with,
   so it is built the way the rest of the page is built: legal
   instruments, dates and named statutes on both sides, and a
   block saying plainly what is NOT true.

   The famous claim that a church council at Mâcon in 585 debated
   whether women have souls is FALSE, and it is refuted here
   rather than repeated. It circulates widely and it is the single
   easiest thing for an opponent to knock down — and when it
   falls, the true and documented points beside it fall with it.
   That is the same reason the Golden Age page refuses the
   "99 per cent" framing and states plainly that Ibn Firnas's
   flight is a late report.
   ------------------------------------------------------------ */
const GOLDEN_WOMEN = {
  title: "How women were treated, and what the law really said, on both sides",
  titleAr: "كيف عُوملت المرأة، وماذا قال القانون حقًّا، في الجهتين",
  lead: "With dates and with the words of the law, because people argue about this more than about anything else.",
  leadAr: "بالتواريخ وبنصّ القانون، لأنّ الناس يجادلون في هذا أكثر من أيّ شيءٍ آخر.",

  points: [
    {
      h: "Her money is hers, and it stays hers",
      hAr: "مالها لها، ويبقى لها",
      en: "In Islamic law, what a woman owns and what she earns stays hers after she marries. Her husband gets no right to it. She can trade, own, go to court and give away in her own name.\n\nEnglish law said the opposite. William Blackstone, the great writer on it, put it plainly in 1765: during marriage, the woman's legal existence stops, or becomes a part of her husband's.\n\nIn England this only changed with laws made by parliament, in 1870 and 1882. In the United States it changed one state after another, beginning with Mississippi in 1839 and New York in 1848.",
      ar: "في الشريعة يبقى ما تملكه المرأة وما تكسبه لها بعد الزواج. ولا يصير لزوجها حقٌّ فيه. فلها أن تتاجر وتملك وتذهب إلى المحكمة وتعطي باسمها هي.\n\nوقال القانون الإنجليزيّ العكس. فقد كتب وليم بلاكستون، أكبر من كتب فيه، بوضوحٍ سنة ١٧٦٥م: أنّ وجود المرأة في القانون يتوقّف مدّة الزواج، أو يصير جزءًا من وجود زوجها.\n\nولم يتغيّر هذا في إنجلترا إلا بقوانين من البرلمان، سنة ١٨٧٠م وسنة ١٨٨٢م. وفي الولايات المتّحدة تغيّر ولايةً بعد ولاية، بدايةً من مسيسيبي سنة ١٨٣٩م ونيويورك سنة ١٨٤٨م.",
      rank: "documented"
    },
    {
      h: "Inheritance: a fixed share, written in the Quran",
      hAr: "الميراث: نصيبٌ محدَّدٌ مكتوبٌ في القرآن",
      en: "Surah An-Nisa gives fixed shares to daughters, wives, mothers and sisters — “for men a share of what the parents and near relatives leave, and for women a share” (4:7).\n\nThe important thing here is not how big one share is. It is that the share is her right, and nobody has to be kind enough to give it to her. And it goes together with the rule above: what she inherits stays hers, and it is still her husband who must pay for her living, not she from her money.",
      ar: "تعطي سورة النساء أنصبةً محدَّدةً للبنات والزوجات والأمّهات والأخوات: ﴿لِّلرِّجَالِ نَصِيبٞ مِّمَّا تَرَكَ ٱلۡوَٰلِدَانِ وَٱلۡأَقۡرَبُونَ وَلِلنِّسَآءِ نَصِيبٞ﴾ (٤:٧).\n\nوالمهمّ هنا ليس كم هو كبيرٌ نصيبٌ بعينه. المهمّ أنه حقُّها، لا يعطيها إيّاه أحدٌ تفضّلًا. وهو مع القاعدة السابقة: ما ورثته يبقى لها، ويظلّ زوجها هو الذي عليه أن ينفق عليها، لا هي من مالها.",
      rank: "quran"
    },
    {
      h: "Her yes to the marriage, and a marriage cancelled because she had said no",
      hAr: "موافقتها على الزواج، وزواجٌ أُلغي لأنها رفضت",
      en: "The father of Khansa bint Khidham married her to a man she did not want. She came to the Prophet ﷺ, and he cancelled the marriage.\n\nThis is not only a rule on paper. It is a real case, in Sahih al-Bukhari: what a father had arranged was cancelled because the woman objected.",
      ar: "زوّج أبو خنساء بنت خِذام ابنتَه من رجلٍ لا تريده. فأتت النبيّ ﷺ فألغى هذا الزواج.\n\nوهذه ليست قاعدةً على الورق فقط. بل حالةٌ حقيقيّة، في صحيح البخاري: ما رتّبه الأب أُلغي لأنّ المرأة اعترضت.",
      ref: "Sahih al-Bukhari 5138",
      rank: "hadith"
    },
    {
      h: "Women who taught the men whose books we still read",
      hAr: "نساءٌ علّمن الرجال الذين نقرأ كتبهم",
      en: "Great companions of the Prophet ﷺ went to Aishah with their questions about the religion. Later there was Karima al-Marwaziyya (died 1070). She was known for passing on Sahih al-Bukhari, and scholars travelled to hear it from her. And Ibn Hajar al-Asqalani, who wrote the great explanation of al-Bukhari, names many women among his own teachers.\n\nThis is not a new way of reading the past. It is written in the chains of hadith, and Muslims kept no records more carefully than these.",
      ar: "كان كبار الصحابة يذهبون إلى عائشة بأسئلتهم في الدين. ثم كانت كريمة المروزيّة (توفّيت سنة ٤٦٣هـ / ١٠٧٠م). وكانت معروفةً برواية صحيح البخاري، ويسافر العلماء ليسمعوه منها. وابن حجر العسقلانيّ، صاحب الشرح الكبير على البخاري، يذكر نساءً كثيراتٍ بين من تعلّم منهم.\n\nوليست هذه طريقةً جديدةً في قراءة الماضي. فهي مكتوبةٌ في أسانيد الحديث، ولم يحفظ المسلمون شيئًا من السجلّات بعنايةٍ أكبر منها.",
      rank: "documented"
    },
    {
      h: "The vote, to compare",
      hAr: "حقّ التصويت، للمقارنة",
      en: "To see the dates on the other side: women in Britain could vote on the same terms as men from 1928, and in the United States from 1920. Our grandparents' parents were alive then.",
      ar: "ولنرى التواريخ في الجهة الأخرى: صار للمرأة في بريطانيا أن تصوّت بشروط الرجل نفسها منذ سنة ١٩٢٨م، وفي الولايات المتّحدة منذ سنة ١٩٢٠م. وكان آباء أجدادنا أحياءً حينها.",
      rank: "documented"
    }
  ],

  notTrue: {
    h: "What is NOT true, and what we should stop repeating",
    hAr: "ما ليس صحيحًا، ويجب أن نكفّ عن ترديده",
    en: "Some people say that in 585 a meeting of bishops in Mâcon voted on whether women have a soul. This is FALSE. People repeat it all the time in this argument, and it is the weakest thing in it.\n\nGregory of Tours, a bishop of that time, tells what really happened. One bishop asked whether the Latin word homo, “human being”, can be used for a woman. It was a question about a word, not about souls. The others answered him from the Bible, and he accepted it. There was no vote, and nobody decided that women have no soul.\n\nWe say this for the same reason that we say plainly that the flight of Ibn Firnas comes from a historian of the seventeenth century, and that the Latin books of “Geber” are not by Jabir. The points above are proved and strong. If you add one false point to them, you hand the whole argument to the other side for nothing.",
    ar: "يقول بعض الناس إنّ اجتماعًا للأساقفة في ماكون سنة ٥٨٥م صوّت على سؤال: هل للمرأة روح؟ وهذا **غير صحيح**. ويردّده الناس كثيرًا في هذا الجدال، وهو أضعف ما فيه.\n\nويحكي غريغوريوس التوري، وهو أسقفٌ من ذلك الزمن، ما حدث حقًّا. سأل أسقفٌ: هل تُقال الكلمة اللاتينية homo، ومعناها «إنسان»، عن المرأة؟ فهو سؤالٌ عن كلمة، لا عن الأرواح. فأجابه الآخرون من الكتاب المقدّس، فقبل. ولم يكن هناك تصويت، ولم يقرّر أحدٌ أنّ المرأة بلا روح.\n\nونقول هذا للسبب نفسه الذي نقول به صراحةً إنّ طيران ابن فرناس جاءنا من مؤرّخٍ في القرن السابع عشر الميلادي، وإنّ الكتب اللاتينية التي باسم Geber ليست لجابر. فالنقاط التي أعلاه ثابتةٌ وقويّة. وإذا أضفتَ إليها نقطةً واحدةً خاطئة، سلّمتَ الحجّة كلّها للطرف الآخر بلا مقابل.",
    rank: "notestablished"
  }
};

function iitwGoldenLifeFor(id) {
  return (typeof GOLDEN_LIVES !== "undefined" && GOLDEN_LIVES[id]) ? GOLDEN_LIVES[id] : null;
}
function iitwGoldenLifeCount() {
  return (typeof GOLDEN_LIVES !== "undefined") ? Object.keys(GOLDEN_LIVES).length : 0;
}
