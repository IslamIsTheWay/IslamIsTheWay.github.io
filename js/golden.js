/* ============================================================
   THE GOLDEN AGE OF ISLAM — العصر الذهبي للإسلام
   ============================================================
   What Muslims built, who built it, what Europe did with it,
   and whose name ended up on it.

   THE SAME RULE AS THE REST OF THE SITE APPLIES HERE:
   say how strong the source is, every time. In hadith that
   means Bukhari and Muslim first. In history it means this:

     "his own surviving work"  — we still have the book. The
                                 strongest kind of claim there is.
     "his work and its Latin translation" — we have both ends of
                                 the chain: what he wrote, and the
                                 European copy made from it.
     "reported in the histories" — the historians report it; it is
                                 not in his own hand. Weaker.
     "popular but not established" — it is repeated everywhere and
                                 the evidence for it is thin or
                                 absent. Said plainly, on the entry.

   WHY THAT MATTERS MORE HERE THAN ANYWHERE:
   the achievement is so large that it does not need helping. Every
   exaggerated claim that circulates gives someone a reason to wave
   away the twenty true ones standing beside it. The case below is
   built only out of what can be checked — and it is devastating
   without a single embellishment.
   ============================================================ */

const GOLDEN_FIELDS = [
  { id: "math",         en: "Mathematics",              ar: "الرياضيات",              icon: "🔢" },
  { id: "astronomy",    en: "Astronomy",                ar: "الفلك",                  icon: "🔭" },
  { id: "medicine",     en: "Medicine & surgery",       ar: "الطب والجراحة",          icon: "⚕️" },
  { id: "optics",       en: "Optics & physics",         ar: "البصريات والفيزياء",     icon: "💡" },
  { id: "chemistry",    en: "Chemistry",                ar: "الكيمياء",               icon: "⚗️" },
  { id: "engineering",  en: "Engineering & machines",   ar: "الهندسة والآلات",        icon: "⚙️" },
  { id: "earth",        en: "The earth, maps & travel", ar: "الأرض والخرائط والرحلة", icon: "🧭" },
  { id: "society",      en: "History & society",        ar: "التاريخ والعمران",       icon: "🏛️" },
  { id: "institutions", en: "What was built, not only written", ar: "ما بُني لا ما كُتب فقط", icon: "🏥" }
];

/* ============================================================
   WHAT THIS ACTUALLY WAS — الملخّص
   ------------------------------------------------------------
   Rendered FIRST, above everything else, because most people
   who open this page have never been told that this period
   existed at all. Before any names or any argument about who
   took the credit, the reader needs four plain answers:

       what was it · when exactly · where · what came out of it

   Only then do the detailed cards make sense. Everything below
   is a summary of what the rest of the page proves in detail.
   ============================================================ */

const GOLDEN_OVERVIEW = {
  title: "First — what was the Golden Age of Islam?",
  titleAr: "أولًا — ما العصر الذهبي للإسلام؟",

  what: "For about seven hundred years, the place where the world went to learn was not in Europe. It was in Baghdad, Cordoba, Cairo, Damascus and Samarkand.\n\nMuslims in that time did keep what the Greeks and the Indians had written, and Europe later got much of its own Greek learning back through Arabic. But they did much more than keep it. They tested it, corrected it, and began new sciences: algebra, the study of light, chemistry in a laboratory, medicine learned at the bedside, and the study of society. They built hospitals that treated anyone for free, and a place of learning in Fez that is still teaching today.\n\nIf you have never heard this, you are like most people, and like most Muslims too. It is not a small note at the edge of European history. For several centuries, this WAS where the history of knowledge was happening.",
  whatAr: "نحو سبعمئة سنة، لم يكن المكان الذي يذهب إليه العالم ليتعلّم في أوروبا. كان في بغداد وقرطبة والقاهرة ودمشق وسمرقند.\n\nنعم، حفظ المسلمون في ذلك الوقت ما كتبه اليونان والهنود، ومن العربية استعادت أوروبا بعد ذلك كثيرًا من علم اليونان. لكنهم فعلوا أكثر من الحفظ بكثير. جرّبوه وصحّحوه، وبدأوا علومًا جديدة: الجبر، وعلم الضوء، والكيمياء في المعمل، والطبّ الذي يُتعلَّم عند سرير المريض، وعلم المجتمع. وبنوا مستشفياتٍ تعالج أيَّ إنسانٍ بلا مقابل، ومكانًا للعلم في فاس ما زال يُدرَّس فيه إلى اليوم.\n\nوإذا لم تسمع بهذا من قبل فأنت مثل أكثر الناس، ومثل أكثر المسلمين أيضًا. وهو ليس ملاحظةً صغيرةً على هامش تاريخ أوروبا. فقرونًا عديدة، كان تاريخ العلم يحدث هنا.",

  when: "The usual answer is 750 to 1258 (132 to 656 AH): from the beginning of the Abbasid state and the building of Baghdad, to the day the Mongols destroyed the city.\n\nBut that answer looks only at Baghdad. Muslim Spain had its own story, from 756 to 1492. And science did not stop in 1258. The observatory at Maragha was founded the year AFTER Baghdad fell. In the 1300s Ibn ash-Shatir was working out the movement of the planets in Damascus. Ibn Khaldun wrote the Muqaddimah in 1377. In the 1420s Ulugh Beg's observatory in Samarkand was measuring the stars. And around 1550 Taqi ad-Din described a wheel turned by steam.\n\nSo the honest answer is: it was at its highest from about the 8th to the 13th century. It went down slowly, not in one disaster. And in some places great work went on for another three hundred years.",
  whenAr: "الجواب المعتاد: من سنة ١٣٢هـ إلى ٦٥٦هـ (٧٥٠–١٢٥٨م)، من بداية الدولة العباسية وبناء بغداد، إلى اليوم الذي دمّر فيه المغول المدينة.\n\nلكنّ هذا الجواب ينظر إلى بغداد وحدها. فللأندلس قصّتها، من سنة ١٣٨هـ إلى ٨٩٧هـ (٧٥٦–١٤٩٢م). ولم يتوقّف العلم سنة ٦٥٦هـ (١٢٥٨م). فمرصد مراغة أُسّس في السنة التي بعد سقوط بغداد. وفي القرن الثامن الهجري (الرابع عشر الميلادي) كان ابن الشاطر يحسب حركة الكواكب في دمشق. وكتب ابن خلدون «المقدّمة» سنة ٧٧٩هـ (١٣٧٧م). ونحو سنة ٨٢٣هـ (١٤٢٠م) كان مرصد أُلُغ بك في سمرقند يقيس النجوم. ونحو سنة ٩٥٧هـ (١٥٥٠م) وصف تقيّ الدين عجلةً يديرها البخار.\n\nفالجواب الأمين: كان في أعلى حالاته من القرن الثاني إلى السابع الهجري تقريبًا (من الثامن إلى الثالث عشر الميلادي). ثم نزل ببطءٍ لا في كارثةٍ واحدة. وفي بعض الأماكن استمرّ العمل العظيم ثلاثمئة سنةٍ أخرى.",

  where: "Baghdad, with its House of Wisdom; the city was founded in 762. Cordoba, whose library under al-Hakam II is reported to have had hundreds of thousands of books, when the largest library in Christian Europe had a few hundred. Cairo, with al-Azhar from 970. Damascus. Fez, with al-Qarawiyyin from 859. And later Maragha, Samarkand and Istanbul.",
  whereAr: "بغداد وفيها بيت الحكمة، وقد بُنيت المدينة سنة ١٤٥هـ (٧٦٢م). وقرطبة، ويُروى أنّ مكتبتها في عهد الحَكَم المستنصر كان فيها مئات الآلاف من الكتب، حين كان في أكبر مكتبةٍ في أوروبا النصرانية بضع مئات. والقاهرة وفيها الأزهر من سنة ٣٥٩هـ (٩٧٠م). ودمشق. وفاس وفيها القرويّون من سنة ٢٤٥هـ (٨٥٩م). ثم بعد ذلك مراغة وسمرقند وإسطنبول.",

  /* ---------- The one-line summary of what came out of it ----------
     Everything here is proved in detail further down the page. This is
     the version someone can read in ninety seconds and walk away with. */
  harvestTitle: "What came out of it, in short",
  harvestTitleAr: "ماذا خرج منه، باختصار",
  harvest: [
    { icon: "🔢", en: "Algebra: it began as a subject in a book written so that people could share an inheritance correctly.", ar: "الجبر: بدأ علمًا في كتابٍ كُتب ليقسم الناس الميراث قسمةً صحيحة." },
    { icon: "⚙️", en: "The word algorithm: it is al-Khwarizmi's own name, changed by eight hundred years of use.", ar: "كلمة «الخوارزمية»: هي اسم الخوارزمي نفسه، وصارت algorithm بعد ثمانمئة سنةٍ من الاستعمال." },
    { icon: "0️⃣", en: "The ten digits and the zero, brought to Europe. Without them you would be doing your sums in Roman numerals.", ar: "الأرقام العشرة والصفر، وصلت إلى أوروبا. ولولاها لكنتَ تحسب بالأرقام الرومانية." },
    { icon: "💡", en: "How we see: light comes into the eye, it does not go out of it. And with this, the way to test an idea, written down around 1020.", ar: "كيف نرى: الضوء يدخل العين ولا يخرج منها. ومعه طريقةُ اختبار الفكرة بالتجربة، مكتوبةً نحو سنة ٤١٠هـ (١٠٢٠م)." },
    { icon: "📷", en: "The dark room with a small hole that throws a picture on the wall. The camera comes from it.", ar: "الغرفة المظلمة ذات الثقب الصغير الذي يرسم صورةً على الجدار. ومنها جاءت الكاميرا." },
    { icon: "⚕️", en: "A great book of medicine that European universities taught for about five hundred years.", ar: "كتابٌ كبيرٌ في الطبّ درّسته جامعات أوروبا نحو خمسمئة سنة." },
    { icon: "🔪", en: "Surgery with pictures: about two hundred tools drawn, many of them easy to recognise today, and thread that dissolves inside the body.", ar: "الجراحة بالصور: نحو مئتَي أداةٍ مرسومة، كثيرٌ منها تعرفه اليوم بسهولة، وخيطٌ يذوب داخل الجسم." },
    { icon: "🫀", en: "How the blood goes through the lungs, three hundred years before Europe described it.", ar: "كيف يمرّ الدم بالرئتين، قبل أن تصفه أوروبا بثلاثمئة سنة." },
    { icon: "⚗️", en: "Chemistry as work in a laboratory, and the words alkali, alcohol and chemistry.", ar: "الكيمياء عملًا في المعمل، وكلمات القِلْي والكُحْل والكيمياء التي دخلت لغات أوروبا." },
    { icon: "🏥", en: "The hospital as we know it: a section for each illness, notes on each patient, students at the bedside, free treatment for anyone, and an exam for doctors in the year 931.", ar: "المستشفى كما نعرفه: قسمٌ لكلّ مرض، وملاحظاتٌ عن كلّ مريض، وطلّابٌ عند السرير، وعلاجٌ مجّانيٌّ لأيّ إنسان، وامتحانٌ للأطبّاء سنة ٣١٩هـ (٩٣١م)." },
    { icon: "🎓", en: "Al-Qarawiyyin in Fez: a place of learning founded by a woman in 859 and still teaching.", ar: "القرويّون في فاس: مكانٌ للعلم أسّسته امرأةٌ سنة ٢٤٥هـ (٨٥٩م) وما زال يُدرَّس فيه." },
    { icon: "🌍", en: "The size of the earth, measured from one mountain, and only about half a percent off.", ar: "حجم الأرض، مقيسًا من فوق جبلٍ واحد، بخطأ نحو نصفٍ في المئة فقط." },
    { icon: "🧭", en: "The best map of the world for the next three hundred years.", ar: "أحسن خريطةٍ للعالم في الثلاثمئة سنة التالية." },
    { icon: "🔭", en: "Lists of the stars so good that Europe kept their Arabic names. About two hundred of them are still used today.", ar: "قوائمُ للنجوم بلغت من الجودة أنّ أوروبا أبقت أسماءها العربية. وما زال نحو مئتين منها يُستعمل اليوم." },
    { icon: "🏛️", en: "The study of society, and an explanation of why civilisations rise and fall, written more than four hundred years before the word sociology existed.", ar: "علم المجتمع، وشرحُ لماذا تقوم الحضارات وتسقط، كُتب قبل أن يكون لعلم الاجتماع اسمٌ بأكثر من أربعمئة سنة." },
    { icon: "📄", en: "Cheap paper, made in large quantities and passed on to Europe. Without it, none of the rest would have lasted or spread.", ar: "الورق الرخيص، صُنع بكمّياتٍ كبيرةٍ ثم انتقل إلى أوروبا. ولولاه لما بقي شيءٌ من هذا كلّه ولا انتشر." }
  ],

  /* ---------- The timeline ----------
     Dated so the reader can place it against something they already know.
     `era` groups the entries; `note` is used where the usual telling is
     misleading and needs a word of correction. */
  timelineTitle: "When it happened: the dates",
  timelineTitleAr: "متى حدث: التواريخ",
  timeline: [
    { year: "610 CE", yearAr: "قبل الهجرة بـ ١٣ سنة", era: "before",
      en: "The first revelation to the Prophet ﷺ. The first word is “Read.”",
      ar: "أول ما نزل على النبي ﷺ، وأول كلمةٍ فيه: ﴿ٱقۡرَأۡ﴾." },
    { year: "622 CE / 1 AH", yearAr: "١ هـ", era: "before",
      en: "The Prophet ﷺ moves to Madinah. The Islamic calendar and the Muslim state begin here.",
      ar: "هجرة النبيّ ﷺ إلى المدينة. ومنها يبدأ التقويم الهجريّ ودولة المسلمين." },
    { year: "661–750 CE", yearAr: "٤١–١٣٢ هـ", era: "rise",
      en: "The Umayyads rule from Damascus. The state grows, and the first books are translated.",
      ar: "الأمويّون يحكمون من دمشق. تتّسع الدولة، وتُترجم أوائل الكتب." },
    { year: "751 CE", yearAr: "١٣٣ هـ", era: "rise",
      en: "Papermaking comes to the Muslim world, around the time of the battle of Talas. This is the most important line in the list: without paper, nothing else on it would have lasted.",
      ar: "تصل صناعة الورق إلى بلاد المسلمين، في زمن وقعة نهر طلاس. وهذا أهمّ سطرٍ في القائمة: فلولا الورق لما بقي شيءٌ ممّا بعده." },
    { year: "762 CE", yearAr: "١٤٥ هـ", era: "peak",
      en: "Al-Mansur builds Baghdad as a round city, planned from the start. It becomes the place where the world goes to learn.",
      ar: "يبني المنصور بغداد مدينةً مستديرةً مخطَّطةً من البداية. فتصير المكان الذي يذهب إليه العالم ليتعلّم." },
    { year: "c. 794 CE", yearAr: "نحو ١٧٨ هـ", era: "peak",
      en: "The first paper mill in Baghdad. Books are no longer only for the rich.",
      ar: "أوّل مطحنة ورقٍ في بغداد. فلم يعد الكتاب للأغنياء وحدهم." },
    { year: "813–833 CE", yearAr: "١٩٨–٢١٨ هـ", era: "peak",
      en: "The caliph al-Ma'mun. The House of Wisdom is at its best: books from Greece, Persia and India are translated into Arabic, and then corrected.",
      ar: "الخليفة المأمون. بيت الحكمة في أحسن أيّامه: تُترجم كتب اليونان وفارس والهند إلى العربية، ثم تُصحَّح." },
    { year: "c. 820 CE", yearAr: "نحو ٢٠٥ هـ", era: "peak",
      en: "Al-Khwarizmi writes the book with which algebra begins.",
      ar: "الخوارزمي يكتب الكتاب الذي يبدأ به علم الجبر." },
    { year: "859 CE", yearAr: "٢٤٥ هـ", era: "peak",
      en: "Fatima al-Fihri founds al-Qarawiyyin in Fez. UNESCO and Guinness count it as the oldest place in the world that is still teaching and giving degrees.",
      ar: "فاطمة الفهرية تؤسّس القرويّين في فاس. وتعدّه اليونسكو وغينيس أقدم مكانٍ في العالم ما زال يُدرِّس ويمنح الشهادات." },
    { year: "929–1031 CE", yearAr: "٣١٦–٤٢٢ هـ", era: "peak",
      en: "The caliphs of Cordoba. Muslim Spain is at its best, with the library of al-Hakam II.",
      ar: "خلفاء قرطبة. الأندلس في أحسن أيّامها، ومعها مكتبة الحَكَم المستنصر." },
    { year: "931 CE", yearAr: "٣١٩ هـ", era: "peak",
      en: "A patient dies because of a doctor's mistake. The caliph orders that every doctor in Baghdad must take an exam: a licence to practise, in the tenth century.",
      ar: "يموت مريضٌ بخطأ طبيب. فيأمر الخليفة بأن يُمتحن كلُّ طبيبٍ في بغداد: رخصةٌ لمزاولة الطبّ، في القرن الرابع الهجري." },
    { year: "970 CE", yearAr: "٣٥٩ هـ", era: "peak",
      en: "Al-Azhar is founded in Cairo.",
      ar: "تأسيس الأزهر بالقاهرة." },
    { year: "c. 1020 CE", yearAr: "نحو ٤١٠ هـ", era: "peak",
      en: "Ibn al-Haytham finishes the Book of Optics in Cairo, and shows in it how to test an idea, six hundred years before Europe gave this method a name.",
      ar: "ابن الهيثم ينتهي من «كتاب المناظر» في القاهرة، ويبيّن فيه كيف تُختبر الفكرة، قبل أن تعطي أوروبا هذه الطريقة اسمًا بستّمئة سنة." },
    { year: "1025 CE", yearAr: "٤١٦ هـ", era: "peak",
      en: "Ibn Sina finishes the Canon of Medicine.",
      ar: "ابن سينا ينتهي من «القانون في الطبّ»." },
    { year: "1085 CE", yearAr: "٤٧٨ هـ", era: "transfer",
      en: "Toledo falls, and its libraries with it. For a hundred years Europeans come there to translate from Arabic into Latin. This is the door through which most of it went.",
      ar: "تسقط طليطلة ومعها مكتباتها. ويأتي الأوروبيون إليها مئة سنةٍ ليترجموا من العربية إلى اللاتينية. وهذا هو الباب الذي مرّ منه أكثرُه." },
    { year: "1258 CE", yearAr: "٦٥٦ هـ", era: "break",
      en: "The Mongols destroy Baghdad. People usually give this date as the end, and this is where the usual story goes wrong.",
      ar: "المغول يدمّرون بغداد. ويقول الناس عادةً إنّ هذا هو تاريخ النهاية، وهنا تخطئ القصّة المعتادة.",
      note: "Science did not stop here. Most of what is below happened after Baghdad fell.",
      noteAr: "لم يتوقّف العلم هنا. فأكثر ما تحت هذا السطر حدث بعد سقوط بغداد." },
    { year: "1259 CE", yearAr: "٦٥٧ هـ", era: "after",
      en: "The observatory of Maragha is founded, the year AFTER Baghdad falls. Copernicus later used what at-Tusi found there.",
      ar: "تأسيس مرصد مراغة، في السنة التي بعد سقوط بغداد. وما وجده الطوسي فيه استعمله كوبرنيكوس بعد ذلك." },
    { year: "c. 1242 CE", yearAr: "نحو ٦٤٠ هـ", era: "after",
      en: "In Damascus, Ibn an-Nafis describes how the blood goes through the lungs.",
      ar: "في دمشق يصف ابن النفيس كيف يمرّ الدم بالرئتين." },
    { year: "1377 CE", yearAr: "٧٧٩ هـ", era: "after",
      en: "Ibn Khaldun writes the Muqaddimah, and explains in it how civilisations go down.",
      ar: "ابن خلدون يكتب «المقدّمة»، ويشرح فيها كيف تنزل الحضارات." },
    { year: "1420s CE", yearAr: "العشرينيات من القرن ٩ هـ", era: "after",
      en: "Ulugh Beg's observatory in Samarkand makes the first really new list of the stars since ancient times.",
      ar: "مرصد أُلُغ بك في سمرقند يضع أوّل قائمةٍ جديدةٍ حقًّا للنجوم منذ القدم." },
    { year: "1492 CE", yearAr: "٨٩٧ هـ", era: "after",
      en: "Granada falls. Almost eight hundred years of Muslim Spain come to an end.",
      ar: "تسقط غرناطة. وتنتهي نحو ثمانمئة سنةٍ من الأندلس." },
    { year: "1577 CE", yearAr: "٩٨٥ هـ", era: "after",
      en: "Taqi ad-Din, who had described a wheel turned by steam, builds the observatory of Istanbul. Three years later it is pulled down, not by an enemy but by its own people.",
      ar: "تقيّ الدين، الذي وصف عجلةً يديرها البخار، يبني مرصد إسطنبول. وبعد ثلاث سنين يُهدم، لا بيد عدوٍّ بل بيد أهله." }
  ],

  eras: [
    { id: "before",   en: "Before it began",            ar: "ما قبله" },
    { id: "rise",     en: "Getting ready",      ar: "الاستعداد" },
    { id: "peak",     en: "At its highest",                   ar: "أعلى أيّامه" },
    { id: "transfer", en: "It crosses into Europe",   ar: "الانتقال إلى أوروبا" },
    { id: "break",    en: "The blow",                   ar: "الضربة" },
    { id: "after",    en: "After the date people give you", ar: "بعد التاريخ الذي يقولونه لك" }
  ],

  close: "That is the short version. Everything in it is explained below, name by name, and every card says how strong the proof is.",
  closeAr: "هذا هو المختصر. وكلُّ ما فيه مشروحٌ أدناه، اسمًا اسمًا، وكلُّ بطاقةٍ تقول كم هو قويٌّ دليلها."
};

/* ============================================================
   WHY IT HAPPENED
   ------------------------------------------------------------
   This is the part usually left out, and it is the part that
   matters most — because if the peak came from the religion, then
   the way back is not a mystery.

   Every one of these men was a Muslim scholar before he was
   anything a modern university would recognise. The sciences they
   founded were not a distraction from the religion. Several of
   them exist BECAUSE of it: the prayer needs a direction and a
   time, so trigonometry and astronomy; the inheritance shares in
   Surah An-Nisa need exact arithmetic, so algebra — al-Khwarizmi
   says so himself in his own preface.
   ============================================================ */

const GOLDEN_ROOT = {
  title: "Why did it happen at all?",
  titleAr: "لماذا حدث هذا أصلًا؟",
  intro: "People often tell it as if Muslims did all this in spite of their religion, or by some lucky accident. The scholars themselves said the opposite. The first word that came down to the Prophet ﷺ was “Read”. The Quran tells people again and again to look at the sky, the earth, the mountains and themselves, and to think about what they see. And several of these sciences were born from an act of worship that has to be exact.",
  introAr: "كثيرًا ما تُحكى القصّة كأنّ المسلمين فعلوا هذا كلّه رغم دينهم، أو بمصادفةٍ سعيدة. والعلماء أنفسهم قالوا العكس. فأوّل كلمةٍ نزلت على النبيّ ﷺ أمرٌ بالقراءة. والقرآن يقول للناس مرّةً بعد مرّةٍ أن ينظروا إلى السماء والأرض والجبال وإلى أنفسهم، وأن يفكّروا فيما يرون. وعددٌ من هذه العلوم وُلد من عبادةٍ لا بدّ أن تكون دقيقة.",
  points: [
    { en: "The first thing revealed was not a law and not a threat. It was: “Read, in the name of your Lord who created — created man from a clinging clot. Read, and your Lord is the most Generous, who taught by the pen, taught man what he did not know.”",
      ar: "لم يكن أول ما نزل حكمًا ولا وعيدًا، بل كان: ﴿ٱقۡرَأۡ بِٱسۡمِ رَبِّكَ ٱلَّذِي خَلَقَ • خَلَقَ ٱلۡإِنسَٰنَ مِنۡ عَلَقٍ • ٱقۡرَأۡ وَرَبُّكَ ٱلۡأَكۡرَمُ • ٱلَّذِي عَلَّمَ بِٱلۡقَلَمِ • عَلَّمَ ٱلۡإِنسَٰنَ مَا لَمۡ يَعۡلَمۡ﴾.",
      ref: "Surah Al-Alaq (96:1-5)" },
    { en: "The Quran sends the reader outward to look, and treats what is seen as evidence: “Do they not look at the camels — how they are created? And at the sky — how it is raised? And at the mountains — how they are fixed? And at the earth — how it is spread out?”",
      ar: "ويوجّه القرآن القارئ إلى النظر، ويجعل المرئيّ دليلًا: ﴿أَفَلَا يَنظُرُونَ إِلَى ٱلۡإِبِلِ كَيۡفَ خُلِقَتۡ • وَإِلَى ٱلسَّمَآءِ كَيۡفَ رُفِعَتۡ • وَإِلَى ٱلۡجِبَالِ كَيۡفَ نُصِبَتۡ • وَإِلَى ٱلۡأَرۡضِ كَيۡفَ سُطِحَتۡ﴾.",
      ref: "Surah Al-Ghashiyah (88:17-20)" },
    { en: "And it makes reflection on the creation the mark of the people of understanding: “Indeed in the creation of the heavens and the earth and the alternation of the night and the day are signs for those of understanding — those who remember Allah standing, sitting and on their sides, and reflect on the creation of the heavens and the earth.”",
      ar: "ويجعل التفكّر في الخلق علامةَ أولي الألباب: ﴿إِنَّ فِي خَلۡقِ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَٱخۡتِلَٰفِ ٱلَّيۡلِ وَٱلنَّهَارِ لَأٓيَٰتٖ لِّأُوْلِي ٱلۡأَلۡبَٰبِ • ٱلَّذِينَ يَذۡكُرُونَ ٱللَّهَ قِيَٰمٗا وَقُعُودٗا وَعَلَىٰ جُنُوبِهِمۡ وَيَتَفَكَّرُونَ فِي خَلۡقِ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ﴾.",
      ref: "Surah Aal-Imran (3:190-191)" },
    { en: "And it asks the question flatly: “Say: are those who know equal to those who do not know?”",
      ar: "ويسأل صراحةً: ﴿قُلۡ هَلۡ يَسۡتَوِي ٱلَّذِينَ يَعۡلَمُونَ وَٱلَّذِينَ لَا يَعۡلَمُونَۗ﴾.",
      ref: "Surah Az-Zumar (39:9)" },
    { en: "The Prophet ﷺ said: “Whoever travels a path seeking knowledge, Allah makes easy for him by it a path to Paradise.”",
      ar: "وقال النبي ﷺ: «مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ».",
      ref: "Sahih Muslim, Book of Dhikr and Supplication, Hadith 2699 — Sahih" },
    { en: "And he ﷺ said: “Allah has not sent down a disease without sending down a cure for it.” Medicine was pursued as something commanded, not merely permitted.",
      ar: "وقال ﷺ: «مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً». فطُلب الطبّ باعتباره مأمورًا به لا مباحًا فقط.",
      ref: "Sahih al-Bukhari, Book of Medicine, Hadith 5678 — Sahih" },
    { en: "In prayer you face one point on the earth, five times a day, from wherever you are. How do you find that direction from any city, when the earth is a ball? It is a hard problem of triangles drawn on a ball, and Muslim scholars solved it.",
      ar: "في الصلاة تستقبل نقطةً واحدةً من الأرض، خمس مرّاتٍ في اليوم، من أيّ مكانٍ أنت فيه. فكيف تعرف هذا الاتجاه من أيّ مدينةٍ والأرضُ كرة؟ إنها مسألةٌ صعبةٌ في مثلّثاتٍ مرسومةٍ على كرة، وقد حلّها علماء المسلمين.",
      ref: "Surah Al-Baqarah (2:144)" },
    { en: "The times of prayer, Ramadan and the Hajj all depend on watching the sun and the moon exactly: “It is He who made the sun a shining light and the moon a derived light, and determined for it phases, that you may know the number of years and the reckoning.”",
      ar: "وأوقات الصلاة ورمضان والحجّ كلُّها تعتمد على مراقبة الشمس والقمر بدقّة: ﴿هُوَ ٱلَّذِي جَعَلَ ٱلشَّمۡسَ ضِيَآءٗ وَٱلۡقَمَرَ نُورٗا وَقَدَّرَهُۥ مَنَازِلَ لِتَعۡلَمُواْ عَدَدَ ٱلسِّنِينَ وَٱلۡحِسَابَۚ﴾.",
      ref: "Surah Yunus (10:5)" },
    { en: "In Surah An-Nisa each heir has a fixed share of what the dead person left: a half, a quarter, an eighth, a sixth, a third. You cannot guess that, you have to work it out. Al-Khwarizmi says in the introduction of the book that began algebra that he wrote it for this: what people need in inheritance, wills, sharing, court cases and trade.",
      ar: "في سورة النساء لكلّ وارثٍ نصيبٌ محدَّدٌ ممّا تركه الميّت: النصف والربع والثمن والسدس والثلث. ولا يمكنك أن تخمّن هذا، بل لا بدّ أن تحسبه. وقال الخوارزمي في مقدّمة الكتاب الذي بدأ به علم الجبر إنه كتبه لهذا: لما يحتاجه الناس في الميراث والوصايا والقسمة والقضايا والتجارة.",
      ref: "Surah An-Nisa (4:11-12); al-Khwarizmi, Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala" }
  ],
  close: "So how did they do it? They were told to read, they were told to look, and they were given acts of worship that need exact sums. It was no accident, and it was not in spite of the religion. It grew out of it.",
  closeAr: "فكيف فعلوا ذلك؟ قيل لهم اقرؤوا، وقيل لهم انظروا، وأُعطوا عباداتٍ تحتاج إلى حسابٍ دقيق. فلم يكن مصادفة، ولم يكن رغم الدين. بل خرج منه."
};

/* ============================================================
   THE FIGURES
   ------------------------------------------------------------
   `latin` is the name Europe gave him. It is on every card on
   purpose: a student can study optics, medicine or algebra for
   years under these Latin names and never once be told that the
   man was a Muslim.
   ============================================================ */

const GOLDEN_FIGURES = [

  /* ================= MATHEMATICS ================= */
  {
    id: "g-khwarizmi",
    cat: "math",
    name: "Muhammad ibn Musa al-Khwarizmi",
    nameAr: "محمد بن موسى الخوارزمي",
    latin: "Algoritmi / Algorismus",
    years: "c. 780–850 CE",
    yearsAr: "نحو ١٦٤–٢٣٥ هـ",
    place: "Baghdad — the House of Wisdom",
    placeAr: "بغداد — بيت الحكمة",
    headline: "He founded algebra, and the word “algorithm” is his own name.",
    headlineAr: "أسّس علم الجبر، وكلمة «الخوارزمية» هي اسمه هو.",
    detail: "He wrote a short book about problems that have an unknown number in them. Its Arabic title has the word al-jabr, which means “making whole again”: if something is being taken away on one side of an equation, you add it to both sides, and that side is whole. From this word came “algebra”, in all the languages of Europe. Before him, each problem was a riddle with its own trick. He gave fixed steps that solve every problem of the same kind, and this is how schools still teach it. In his introduction he says why he wrote it: for what people need in inheritance, wills, sharing, court cases and trade.\n\nHis second book explained how to write any number with ten signs, 0 to 9, a way that came from India. In the twelfth century it was translated into Latin, and his name was written there as “Algoritmi”. Europeans thought that this was the name of the method. So “algorithm” is a man's name, changed a little by eight hundred years of use.",
    detailAr: "كتب كتابًا صغيرًا في المسائل التي فيها رقمٌ مجهول. وفي عنوانه كلمة «الجبر»، ومعناها أن تُكمل الناقص: فإذا كان في أحد طرفي المعادلة شيءٌ مطروح، أضفتَه إلى الطرفين فاكتمل هذا الطرف. ومن هذه الكلمة جاءت algebra في لغات أوروبا كلّها. وكانت كلُّ مسألةٍ قبله لغزًا له حيلته الخاصّة، فوضع خطواتٍ ثابتةً تحلّ كلَّ المسائل التي من نوعٍ واحد، وهكذا تُدرّس في المدارس إلى اليوم. وقال في أوّل الكتاب لماذا كتبه: لما يحتاجه الناس في الميراث والوصايا والقسمة والقضايا والتجارة.\n\nوشرح في كتابه الثاني كيف تُكتب كلُّ الأعداد بعشر علاماتٍ من ٠ إلى ٩، وهي طريقةٌ جاءت من الهند. وتُرجم الكتاب إلى اللاتينية في القرن الثاني عشر الميلادي، وكُتب اسمه فيه Algoritmi. فظنّ الأوروبيون أنه اسم الطريقة. فكلمة «الخوارزمية» اسمُ رجل، غيّرته قليلًا ثمانمئة سنةٍ من الاستعمال.",
    works: [
      { t: "Al-Jabr wal-Muqabala", tAr: "الجبر والمقابلة", d: "The book with which algebra began as a subject.", dAr: "الكتاب الذي بدأ به علم الجبر." },
      { t: "On Calculation with Hindu Numerals", tAr: "الجمع والتفريق بحساب الهند", d: "Brought the ten digits and the zero to Europe.", dAr: "نقل الأرقام العشرة والصفر إلى أوروبا." },
      { t: "Kitab Surat al-Ard", tAr: "كتاب صورة الأرض", d: "The positions of more than 2,000 places on the map, corrected.", dAr: "مواقعُ أكثر من ألفَي مكانٍ على الخريطة، بعد تصحيحها." }
    ],
    after: "Every time anyone says “algorithm”, they are saying his name. Every algebra lesson at school goes back to his book. Few people are ever told either of these.",
    afterAr: "كلّما قال أحدٌ «خوارزمية» فهو يقول اسمه. وكلُّ درس جبرٍ في المدرسة أصلُه كتابه. وقليلٌ من الناس من يُقال له أيٌّ من الأمرين.",
    plain: "Every time a computer follows a set of steps, it is running an <strong>algorithm</strong>, and that word is his name as Europeans said it. The word “algebra” comes from the title of his book.",
    plainAr: "كلّما اتّبع الحاسوب خطواتٍ مرتَّبة فهو ينفّذ «خوارزميّة»، وهذه الكلمة هي اسمه كما نطقه الأوروبيون. وكلمة «الجبر» من عنوان كتابه.",
    today: ["The word <strong>algorithm</strong> — every app, search result and feed is running one.", "School algebra: the unknown, the equation, moving a term across.", "The digits 0–9 you write with, and the zero that makes them work."],
    todayAr: ["كلمة <strong>خوارزميّة</strong> — وكلُّ تطبيقٍ ونتيجةِ بحثٍ تعمل بها.", "جبرُ المدرسة: المجهول، والمعادلة، ونقلُ الحدّ من طرفٍ إلى طرف.", "الأرقامُ من ٠ إلى ٩ التي تكتب بها، والصفرُ الذي لا تعمل من دونه."],
    strength: "Documented — his own surviving work, and the Latin translation made from it",
    strengthAr: "موثّق — من كتابه الباقي بنصّه، ومن الترجمة اللاتينية المنقولة عنه",
    keys: ["algebra","algorithm","khwarizmi","mathematics","zero","numerals","equation","inheritance","الجبر","الخوارزمي","الرياضيات","الصفر","المعادلة","الفرائض","خوارزمية"]
  },
  {
    id: "g-kindi",
    cat: "math",
    name: "Abu Yusuf Yaqub al-Kindi",
    nameAr: "أبو يوسف يعقوب الكندي",
    latin: "Alkindus",
    years: "c. 801–873 CE",
    yearsAr: "نحو ١٨٥–٢٦٠ هـ",
    place: "Basra and Baghdad",
    placeAr: "البصرة وبغداد",
    headline: "He wrote the oldest work we know on how to break a secret code.",
    headlineAr: "كتب أقدم ما نعرفه في كسر الكتابة السرّيّة.",
    detail: "In every language some letters are used much more than others; in Arabic it is alif, in English it is E. Al-Kindi saw that this can open a secret message. Count which sign appears most in the message, count which letter appears most in ordinary writing, and match the two. Any code that only swaps one letter for another can be opened this way. Nobody in Europe had a better way for six hundred years.\n\nHe wrote on about two hundred and sixty subjects, among them light and seeing, how much medicine to give, music and metals. And there is a reason why he was thinking about how often letters appear: Muslim scholars were counting the letters of the Quran, and what they learned from that turned out to open secret codes.",
    detailAr: "في كلّ لغةٍ حروفٌ تُستعمل أكثر من غيرها؛ ففي العربيّة الألف، وفي الإنجليزية حرف E. ورأى الكندي أنّ هذا يفتح الرسالة السرّيّة. عُدّ العلامة التي تتكرّر فيها أكثر، وعُدّ الحرف الذي يتكرّر أكثر في الكلام العاديّ، ثم قابل بينهما. وكلُّ كتابةٍ سرّيّةٍ يُوضع فيها حرفٌ مكان حرفٍ تنفتح بهذه الطريقة. ولم تكن عند أحدٍ في أوروبا طريقةٌ أحسن منها ستّمئة سنة.\n\nوكتب في نحو مئتين وستّين موضوعًا، منها الضوء والنظر، ومقدار الدواء، والموسيقى، والمعادن. ولتفكيره في تكرار الحروف سبب: فقد كان علماء المسلمين يعدّون حروف القرآن، فإذا بما تعلّموه من ذلك يفتح الكتابة السرّيّة.",
    works: [
      { t: "Risalah fi Istikhraj al-Mu'amma", tAr: "رسالة في استخراج المعمّى", d: "Counting the letters: the oldest known way to break a code.", dAr: "عدُّ الحروف: أقدم طريقةٍ معروفةٍ لكسر الكتابة السرّيّة." },
      { t: "On First Philosophy", tAr: "في الفلسفة الأولى", d: "The book with which philosophy in Arabic began.", dAr: "الكتاب الذي بدأت به الفلسفة بالعربية." }
    ],
    after: "The manuscript lay unread in an Ottoman archive in Istanbul until 1987. Before that, people said that the method was found by Europeans of the fifteenth and sixteenth centuries.",
    afterAr: "بقيت الرسالة في أرشيفٍ عثمانيٍّ بإسطنبول لا يقرؤها أحدٌ إلى سنة ١٩٨٧م. وكان يُقال قبل ذلك إنّ أصحاب الطريقة أوروبيّون من القرنين الخامس عشر والسادس عشر.",
    plain: "He worked out that you can break a secret code by counting how often each letter appears. That is still the first thing taught in code-breaking today.",
    plainAr: "توصّل إلى أنّ الكتابة السرّيّة تُكسر إذا عددتَ كم مرّةً يظهر كلُّ حرف. وهذا إلى اليوم أوّل ما يُعلَّم في كسر الشيفرات.",
    today: ["Breaking a code by counting which letters appear most: still the first lesson in the subject.", "The same trick you use on a word puzzle."],
    todayAr: ["كسرُ الكتابة السرّيّة بعدّ الحروف الأكثر ظهورًا: وهو أوّل درسٍ في هذا العلم إلى اليوم.", "وهي الحيلةُ نفسها التي تستعملها في لُغز الكلمات."],
    strength: "Documented — the surviving manuscript, rediscovered in Istanbul in 1987",
    strengthAr: "موثّق — بالمخطوط الباقي الذي أُعيد اكتشافه في إسطنبول سنة ١٩٨٧م",
    keys: ["kindi","cryptography","code","cipher","frequency analysis","philosophy","الكندي","التعمية","الشيفرة","تحليل التكرار","الفلسفة"]
  },
  {
    id: "g-khayyam",
    cat: "math",
    name: "Umar al-Khayyam",
    nameAr: "عمر الخيّام",
    latin: "Omar Khayyam",
    years: "1048–1131 CE",
    yearsAr: "٤٤٠–٥٢٦ هـ",
    place: "Nishapur and Isfahan",
    placeAr: "نيسابور وأصفهان",
    headline: "He solved a harder kind of equation by drawing curves, and made a calendar more accurate than the one the world uses now.",
    headlineAr: "حلّ نوعًا أصعب من المعادلات برسم المنحنيات، ووضع تقويمًا أدقّ من التقويم الذي يستعمله العالم اليوم.",
    detail: "In some equations the unknown is multiplied by itself three times; they are called cubic equations. Khayyam sorted all their kinds and solved them by drawing two curves: the answer is at the point where the curves cross. Nobody in Europe had a way to solve them all until centuries later. He also worked on an old question about parallel lines. Long after him, that question opened the door to a new kind of geometry, for curved surfaces.\n\nThe Seljuk state asked him to repair the calendar, and he led the group that made the Jalali calendar. By the usual reckoning, its year goes wrong by one day in about five thousand years. The calendar that the world uses today came five centuries later, and it goes wrong by one day in about three thousand three hundred years.",
    detailAr: "في بعض المعادلات يُضرب المجهول في نفسه ثلاث مرّات، وتُسمّى المعادلات التكعيبية. فرتّب الخيّام أنواعها كلّها، وحلّها برسم منحنيين: فالجواب عند النقطة التي يتقاطعان فيها. ولم تكن عند أحدٍ في أوروبا طريقةٌ لحلّها كلّها إلا بعده بقرون. وبحث أيضًا في سؤالٍ قديمٍ عن الخطوط المتوازية. وبعد زمنٍ طويلٍ فتح ذلك السؤال الباب لنوعٍ جديدٍ من الهندسة، هو هندسة السطوح المنحنية.\n\nوطلبت منه الدولة السلجوقية أن يُصلح التقويم، فقاد الفريق الذي وضع التقويم الجلالي. والمشهور في حسابه أنّ سنته لا تختلّ إلا يومًا في نحو خمسة آلاف سنة. أمّا التقويم الذي يستعمله العالم اليوم فجاء بعده بخمسة قرون، ويختلّ يومًا في نحو ثلاثة آلافٍ وثلاثمئة سنة.",
    works: [
      { t: "Treatise on Demonstration of Problems of Algebra", tAr: "رسالة في براهين مسائل الجبر والمقابلة", d: "All the kinds of cubic equations, solved by drawing curves.", dAr: "أنواع المعادلات التكعيبية كلُّها، وحلُّها برسم المنحنيات." },
      { t: "The Jalali calendar", tAr: "التقويم الجلالي", d: "A solar calendar more accurate than the one in use today.", dAr: "تقويمٌ شمسيٌّ أدقّ من المستعمل اليوم." }
    ],
    after: "The English-speaking world knows him almost only as a poet, from a free translation made in the nineteenth century of short poems that are said to be his. The mathematician was left behind.",
    afterAr: "لا يكاد العالم الذي يتكلّم الإنجليزية يعرفه إلا شاعرًا، من ترجمةٍ حرّةٍ في القرن التاسع عشر لأشعارٍ قصيرةٍ تُنسب إليه. أمّا عالم الرياضيات فتُرك خلفهم.",
    plain: "The calendar he built was more accurate than the one most of the world uses now — and he is remembered in the West only for his poetry.",
    plainAr: "التقويم الذي وضعه أدقّ من التقويم الذي يستعمله أكثر العالم اليوم، ولا يُذكر في الغرب إلا بشعره.",
    today: ["The Persian solar calendar, still the official calendar of Iran and Afghanistan.", "Cubic equations, in school maths and in engineering."],
    todayAr: ["التقويمُ الشمسيّ الفارسيّ، وهو التقويمُ الرسميّ في إيران وأفغانستان إلى اليوم.", "المعادلاتُ التكعيبيّة، في رياضيّات المدرسة وفي الهندسة."],
    strength: "Documented — his own surviving treatise; the calendar is recorded in the state chronicles of the period",
    strengthAr: "موثّق — برسالته الباقية، والتقويم مسجَّلٌ في تواريخ الدولة في عصره",
    keys: ["khayyam","cubic","equation","calendar","geometry","conic","الخيام","المعادلة التكعيبية","التقويم","الهندسة","القطوع المخروطية"]
  },
  {
    id: "g-kashi",
    cat: "math",
    name: "Jamshid al-Kashi",
    nameAr: "غياث الدين جمشيد الكاشي",
    latin: "—",
    years: "c. 1380–1429 CE",
    yearsAr: "نحو ٧٨٢–٨٣٢ هـ",
    place: "Samarkand — the observatory of Ulugh Beg",
    placeAr: "سمرقند — مرصد أُلُغ بك",
    headline: "He worked out π to sixteen decimal places, and nobody did better for nearly a hundred and eighty years.",
    headlineAr: "حسب النسبة التقريبية (π) إلى ستّة عشر رقمًا بعد الفاصلة، ولم يتفوّق عليه أحدٌ ما يقرب من مئةٍ وثمانين سنة.",
    detail: "π is the number you get when you divide the length around a circle by the width of the circle. Its figures never end, so people can only come closer and closer to it. Al-Kashi worked it out with a shape inside the circle that has more than eight hundred million sides, and got sixteen correct figures after the decimal point. He said what he wanted: to be so exact that a circle as wide as the whole known universe could be worked out without a mistake as wide as a hair. Nobody did better until the end of the sixteenth century.\n\nHe also gave the rule that finds the third side of any triangle when you know two sides and the angle between them. In French it still has his name: le théorème d'Al-Kashi. He used decimal fractions with ease, and he designed instruments that show where the planets are without long sums.",
    detailAr: "النسبة التقريبية (π) هي العدد الذي يخرج لك إذا قسمتَ محيط الدائرة على قطرها. وأرقامها لا تنتهي، فلا يستطيع الناس إلا أن يقتربوا منها أكثر فأكثر. فحسبها الكاشي بشكلٍ داخل الدائرة له أكثر من ثمانمئة مليون ضلع، فوصل إلى ستّة عشر رقمًا صحيحًا بعد الفاصلة. وقال ما الذي أراده: أن يبلغ من الدقّة أن تُحسب دائرةٌ بسعة الكون المعروف كلّه من غير خطأٍ بعرض شعرة. ولم يصل أحدٌ إلى أدقّ من ذلك إلى آخر القرن السادس عشر.\n\nوذكر أيضًا القاعدة التي يُعرف بها الضلع الثالث في أيّ مثلّثٍ إذا عرفتَ ضلعين والزاوية التي بينهما. وما زالت بالفرنسية تحمل اسمه: «مبرهنة الكاشي». واستعمل الكسور العشرية بسهولة، وصمّم آلاتٍ تبيّن أماكن الكواكب من غير حسابٍ طويل.",
    works: [
      { t: "Ar-Risalah al-Muhitiyyah", tAr: "الرسالة المحيطية", d: "π to sixteen decimal places.", dAr: "النسبة التقريبية إلى ستّة عشر رقمًا بعد الفاصلة." },
      { t: "Miftah al-Hisab", tAr: "مفتاح الحساب", d: "A full course in arithmetic, decimal fractions and measuring.", dAr: "درسٌ كاملٌ في الحساب والكسور العشرية والقياس." }
    ],
    after: "In French, the rule of the triangle still has his name. In English it has nobody's name.",
    afterAr: "ما زالت قاعدة المثلّث تحمل اسمه بالفرنسية، ولا تحمل بالإنجليزية اسم أحد.",
    plain: "He worked out π to sixteen decimal places by hand. Nobody beat that for nearly a hundred and eighty years.",
    plainAr: "حسب النسبة التقريبيّة (π) بيده إلى ستّة عشر رقمًا بعد الفاصلة، ولم يتفوّق عليه أحدٌ ما يقرب من مئةٍ وثمانين سنة.",
    today: ["π to more decimal places than any machine you own needs.", "Decimal fractions — the way you write money and measurements."],
    todayAr: ["النسبةُ التقريبيّة بدقّةٍ أكثر ممّا يحتاجه أيُّ جهازٍ عندك.", "الكسورُ العشريّة: وهي الطريقةُ التي تكتب بها المال والمقادير."],
    strength: "Documented — his own surviving treatises",
    strengthAr: "موثّق — برسائله الباقية",
    keys: ["kashi","pi","decimal","cosine","samarkand","الكاشي","النسبة التقريبية","الكسور العشرية","جيب التمام","سمرقند"]
  },

  /* ================= ASTRONOMY ================= */
  {
    id: "g-battani",
    cat: "astronomy",
    name: "Muhammad ibn Jabir al-Battani",
    nameAr: "محمد بن جابر البتّاني",
    latin: "Albategnius",
    years: "c. 858–929 CE",
    yearsAr: "نحو ٢٤٤–٣١٧ هـ",
    place: "Harran and Raqqa",
    placeAr: "حرّان والرقّة",
    headline: "He measured the length of the year and was only about two minutes off, in the ninth century.",
    headlineAr: "قاس طول السنة فلم يخطئ إلا بنحو دقيقتين، في القرن التاسع الميلادي.",
    detail: "Al-Battani watched the sky for decades and put what he found into a book of tables, Az-Zij as-Sabi'. It corrected Ptolemy, the great Greek astronomer, in several places. One of them: Ptolemy thought that the point where the sun is farthest from us never moves, and al-Battani showed that it does. He gave the length of the year as 365 days, 5 hours, 46 minutes and 24 seconds, which is about two minutes off. And he did his sums with sines and tangents, where the Greeks had used longer and harder ways. That is why the study of triangles looks the way it does at school today.",
    detailAr: "ظلّ البتّاني يراقب السماء عشرات السنين، وجمع ما وجده في كتاب جداولَ سمّاه «الزيج الصابئ». وصحّح فيه لبطليموس، عالم الفلك اليونانيّ الكبير، في أكثر من موضع. منها أنّ بطليموس ظنّ أنّ النقطة التي تكون الشمس فيها أبعد ما تكون عنّا ثابتةٌ لا تتحرّك، فبيّن البتّاني أنها تتحرّك. وقدّر طول السنة بـ ٣٦٥ يومًا و٥ ساعاتٍ و٤٦ دقيقةً و٢٤ ثانية، أي بخطأ نحو دقيقتين. واستعمل في حسابه الجيب والظلّ، وكان اليونان يستعملون طرقًا أطول وأصعب. ولذلك نرى حساب المثلّثات في المدرسة على صورته اليوم.",
    works: [
      { t: "Az-Zij as-Sabi'", tAr: "الزيج الصابئ", d: "Tables of the sky that corrected Ptolemy and were used in Europe for centuries.", dAr: "جداولُ للسماء صحّحت بطليموس، واستُعملت في أوروبا قرونًا." }
    ],
    after: "Copernicus names him in his book. Tycho Brahe and Kepler used what he had measured. A crater on the moon is called Albategnius: the Latin form, not his real name.",
    afterAr: "ذكره كوبرنيكوس باسمه في كتابه. واستعمل تيخو براهي وكبلر قياساته. وعلى القمر فُوَّهةٌ اسمها Albategnius: وهي الصيغة اللاتينية لا اسمه الحقيقيّ.",
    plain: "He measured the length of a year to within about two minutes — without a telescope, in the ninth century.",
    plainAr: "قدّر طول السنة بفارقٍ نحو دقيقتين عن الحقيقة، بلا تلسكوب، في القرن التاسع الميلادي.",
    today: ["The length of the solar year your calendar is built on.", "Sine and tangent: the sums with triangles that your phone uses to find where you are."],
    todayAr: ["طولُ السنة الشمسيّة الذي بُني عليه تقويمك.", "الجيبُ والظلّ: وهي حساباتُ المثلّثات التي يعرف بها هاتفُك أين أنت."],
    strength: "Documented — his Zij survives, and Copernicus names him in his own book",
    strengthAr: "موثّق — زيجه باقٍ، وكوبرنيكوس يسمّيه في كتابه نفسه",
    keys: ["battani","astronomy","solar year","trigonometry","copernicus","البتاني","الفلك","السنة الشمسية","حساب المثلثات","كوبرنيكوس"]
  },
  {
    id: "g-biruni",
    cat: "astronomy",
    name: "Abu ar-Rayhan al-Biruni",
    nameAr: "أبو الريحان البيروني",
    latin: "Alberonius",
    years: "973–1048 CE",
    yearsAr: "٣٦٢–٤٤٠ هـ",
    place: "Khwarezm and Ghazni",
    placeAr: "خوارزم وغزنة",
    headline: "He measured the size of the earth from the top of one mountain, and was off by only about half a percent.",
    headlineAr: "قاس حجم الأرض من فوق جبلٍ واحد، ولم يخطئ إلا بنحو نصفٍ في المئة.",
    detail: "Before him, measuring the earth needed a team to walk a long straight line across flat land. Al-Biruni found an easier way. Measure how high a mountain is, then climb it. From the top, the far edge of the land is not straight ahead of you but a little lower: measure that small angle. With these two numbers you can work out how big the whole earth is. He did it in India, and his answer was very close to today's figure, 6,371 km from the centre to the surface.\n\nHe also found how heavy eighteen metals and stones are compared with water, so exactly that nobody matched him for centuries. He wrote that the movements of the sky can be worked out just as well if it is the earth that turns. And he learned Sanskrit, read the books of the Hindus themselves, and wrote a book about India that is still given as an example of how to describe fairly people you do not agree with.",
    detailAr: "كان قياس الأرض قبله يحتاج إلى فريقٍ يمشي خطًّا مستقيمًا طويلًا في أرضٍ مستوية. فوجد البيروني طريقةً أسهل. قِس ارتفاع جبل، ثم اصعد إليه. ومن فوقه لا ترى آخر الأرض أمامك تمامًا بل أسفل قليلًا: فقِس هذه الزاوية الصغيرة. وبهذين الرقمين تستطيع أن تحسب حجم الأرض كلّها. وفعل ذلك في الهند، فخرج جوابه قريبًا جدًّا من رقم اليوم، وهو ٦٣٧١ كيلومترًا من المركز إلى السطح.\n\nوعرف أيضًا كم يزن ثمانية عشر معدنًا وحجرًا بالنسبة إلى الماء، بدقّةٍ لم يصل إليها أحدٌ قرونًا. وكتب أنّ حركات السماء يصحّ حسابها أيضًا لو كانت الأرض هي التي تدور. وتعلّم السنسكريتية وقرأ كتب الهندوس أنفسهم، وكتب عن الهند كتابًا ما زال يُضرب به المثل في وصف قومٍ تخالفهم وصفًا عادلًا.",
    works: [
      { t: "Al-Qanun al-Mas'udi", tAr: "القانون المسعودي", d: "His great book on the sky and on measuring the earth.", dAr: "كتابه الكبير في الفلك وقياس الأرض." },
      { t: "Kitab al-Hind", tAr: "تحقيق ما للهند من مقولة", d: "A study of India from its own books, in its own language.", dAr: "دراسةٌ للهند من كتبها وبلغتها." },
      { t: "Al-Athar al-Baqiyah", tAr: "الآثار الباقية عن القرون الخالية", d: "The calendars and eras of many nations, compared.", dAr: "تقاويم الأمم وتواريخها، ومقارنةٌ بينها." }
    ],
    after: "Western books usually call him one of the greatest scientists of the Middle Ages, and then leave him out when they tell how the earth was measured.",
    afterAr: "تسمّيه الكتب الغربية عادةً من أعظم علماء العصور الوسطى، ثم لا تذكره حين تحكي كيف قِيست الأرض.",
    plain: "He found out how big the earth is by climbing one mountain and measuring one angle. He was off by about half a percent.",
    plainAr: "عرف حجم الأرض بصعود جبلٍ واحدٍ وقياس زاويةٍ واحدة، ولم يخطئ إلا بنحو نصفٍ في المئة.",
    today: ["The way to measure the size of a planet from one mountain, still taught.", "Writing honestly about another people's religion, from their own books."],
    todayAr: ["طريقةُ قياس حجم الكوكب من فوق جبلٍ واحد، وما زالت تُدرَّس.", "أن تكتب بأمانةٍ عن دين قومٍ آخرين، من كتبهم هم."],
    strength: "Documented — his own surviving works",
    strengthAr: "موثّق — بكتبه الباقية",
    keys: ["biruni","earth radius","geodesy","india","specific gravity","rotation","البيروني","نصف قطر الأرض","الجغرافيا","الوزن النوعي","دوران الأرض","الهند"]
  },
  {
    id: "g-zarqali",
    cat: "astronomy",
    name: "Abu Ishaq az-Zarqali",
    nameAr: "أبو إسحاق الزرقالي",
    latin: "Arzachel",
    years: "1029–1087 CE",
    yearsAr: "٤٢٠–٤٨٠ هـ",
    place: "Toledo and Cordoba, al-Andalus",
    placeAr: "طليطلة وقرطبة بالأندلس",
    headline: "Astronomers in Europe worked with his tables for four hundred years.",
    headlineAr: "عمل فلكيّو أوروبا بجداوله أربعمئة سنة.",
    detail: "Az-Zarqali led the group in Toledo, in Muslim Spain, that made the Toledan Tables: lists that tell you where the sun, the moon and the planets will be on any day. When Toledo fell in 1085, the tables went straight into Christian Europe. A new set, the Alfonsine Tables, was built on them, and Europe used it into the sixteenth century.\n\nHe also made a better astrolabe, the instrument that finds the time and the direction from the sky. The ordinary one needed a different plate for every city; his had one plate that works everywhere. And he corrected the map: Ptolemy had made the Mediterranean Sea 62 degrees long, he made it about 42, and the true figure is 41.",
    detailAr: "قاد الزرقالي في طليطلة بالأندلس الفريقَ الذي وضع «الجداول الطليطلية»، وهي قوائم تخبرك أين تكون الشمس والقمر والكواكب في أيّ يوم. ولمّا سقطت طليطلة سنة ٤٧٨هـ (١٠٨٥م) انتقلت الجداول مباشرةً إلى أوروبا النصرانية. وبُنيت عليها جداولُ جديدةٌ هي «الجداول الألفونسية»، وظلّت أوروبا تستعملها إلى القرن السادس عشر.\n\nوصنع أيضًا أُسطرلابًا أحسن، والأُسطرلاب آلةٌ يُعرف بها الوقت والاتجاه من السماء. وكان المعتاد منه يحتاج إلى صفيحةٍ مختلفةٍ لكلّ مدينة، فجعل له صفيحةً واحدةً تصلح في كلّ مكان. وصحّح الخريطة: فقد جعل بطليموس طول البحر المتوسط ٦٢ درجة، فجعله هو نحو ٤٢، والصحيح ٤١.",
    works: [
      { t: "The Toledan Tables", tAr: "الجداول الطليطلية", d: "The tables that Europe's astronomers worked with for four hundred years.", dAr: "الجداول التي عمل بها فلكيّو أوروبا أربعمئة سنة." },
      { t: "The saphea (as-safihah)", tAr: "الصفيحة الزرقالية", d: "An astrolabe with one plate that works in every city.", dAr: "أُسطرلابٌ بصفيحةٍ واحدةٍ تصلح في كلّ مدينة." }
    ],
    after: "In Europe his plate was called the saphea, from the Arabic word for plate, safiha. A crater on the moon is named Arzachel, the Latin form of his name. The tables were given the name of a king of Castile.",
    afterAr: "سُمّيت صفيحتُه في أوروبا saphea، من الكلمة العربية نفسها. وعلى القمر فُوَّهةٌ اسمها Arzachel، وهي صيغة اسمه باللاتينية. أمّا الجداول فصارت تحمل اسم ملكٍ من قشتالة.",
    plain: "For four hundred years, European astronomers used his tables to know where the sun, the moon and the planets would be.",
    plainAr: "ظلّ فلكيّو أوروبا أربعمئة سنةٍ يعرفون بجداوله أين تكون الشمس والقمر والكواكب.",
    today: ["The tables of the sky that Europe worked from for four hundred years.", "An astrolabe with one plate for the whole world."],
    todayAr: ["جداولُ السماء التي عملت بها أوروبا أربعمئة سنة.", "أُسطرلابٌ بصفيحةٍ واحدةٍ للعالم كلّه."],
    strength: "Documented — the tables and the instrument both survive, and their transmission through Toledo is recorded",
    strengthAr: "موثّق — الجداول والآلة كلاهما باقٍ، وانتقالهما عبر طليطلة مسجَّل",
    keys: ["zarqali","arzachel","toledo","tables","astrolabe","andalus","الزرقالي","طليطلة","الجداول","الأسطرلاب","الأندلس"]
  },
  {
    id: "g-tusi",
    cat: "astronomy",
    name: "Nasir ad-Din at-Tusi",
    nameAr: "نصير الدين الطوسي",
    latin: "Nasireddin",
    years: "1201–1274 CE",
    yearsAr: "٥٩٧–٦٧٢ هـ",
    place: "Maragha",
    placeAr: "مراغة",
    headline: "He found the trick with two circles that Copernicus used three hundred years later: the “Tusi couple”.",
    headlineAr: "وجد حيلة الدائرتين التي استعملها كوبرنيكوس بعده بثلاثمئة سنة: «مزدوجة الطوسي».",
    detail: "Everyone agreed that things in the sky move in even circles. But Ptolemy's system only gave the right answers by breaking that rule. At the observatory of Maragha, at-Tusi found a way out. Let a circle roll inside another circle twice as wide, and a point on the small one goes back and forth in a straight line. So a straight movement can be made from two circles alone. It is still called the Tusi couple.\n\nHe also wrote the first book that treats trigonometry, the study of the sides and angles of triangles, as a subject of its own. Before him it was only a tool for astronomers.",
    detailAr: "كان الجميع متّفقين على أنّ ما في السماء يتحرّك في دوائر منتظمة. لكنّ نظام بطليموس لم يكن يعطي الجواب الصحيح إلا بكسر هذه القاعدة. فوجد الطوسي في مرصد مراغة مخرجًا. اجعل دائرةً تتدحرج داخل دائرةٍ أوسع منها مرّتين، فتذهب نقطةٌ من الصغيرة وتجيء في خطٍّ مستقيم. وهكذا تخرج حركةٌ مستقيمةٌ من دائرتين فقط. وما زالت تُسمّى «مزدوجة الطوسي».\n\nوكتب أيضًا أوّل كتابٍ يجعل حساب المثلّثات، أي أضلاعها وزواياها، علمًا قائمًا وحده. وكان قبله مجرّد أداةٍ لعلماء الفلك.",
    works: [
      { t: "At-Tadhkirah fi Ilm al-Hay'ah", tAr: "التذكرة في علم الهيئة", d: "Where he explains the Tusi couple.", dAr: "وفيه شرحُ المزدوجة." },
      { t: "Kitab ash-Shakl al-Qatta'", tAr: "كتاب الشكل القطّاع", d: "The study of triangles as a subject of its own.", dAr: "حساب المثلّثات علمًا قائمًا وحده." },
      { t: "Zij-i Ilkhani", tAr: "الزيج الإيلخاني", d: "The tables made from what was measured at Maragha.", dAr: "الجداول التي خرجت من قياسات مرصد مراغة." }
    ],
    after: "The same drawing is in Copernicus's book of 1543, with almost the same letters on it. See “What was taken” below.",
    afterAr: "والرسم نفسه موجودٌ في كتاب كوبرنيكوس سنة ١٥٤٣م، وعليه الحروف نفسها تقريبًا. وانظر «ما الذي أُخذ» أدناه.",
    plain: "He found a way to make a straight movement out of two circles. Copernicus used exactly the same thing three centuries later.",
    plainAr: "وجد طريقةً لصنع حركةٍ مستقيمةٍ من دائرتين. واستعملها كوبرنيكوس بعينها بعده بثلاثة قرون.",
    today: ["The trick with two circles inside Copernicus's picture of the heavens.", "Trigonometry taught as its own subject, not a tool of astronomy."],
    todayAr: ["حيلةُ الدائرتين التي في صورة كوبرنيكوس للسماء.", "علمُ المثلّثات درسٌ مستقلٌّ بنفسه، لا أداةٌ للفلك."],
    strength: "Documented — his own surviving work, and Copernicus's printed book to compare it with",
    strengthAr: "موثّق — بكتابه الباقي، وبكتاب كوبرنيكوس المطبوع للمقابلة",
    keys: ["tusi","maragha","copernicus","trigonometry","tusi couple","astronomy","الطوسي","مراغة","كوبرنيكوس","حساب المثلثات","مزدوجة الطوسي"]
  },
  {
    id: "g-ibn-ash-shatir",
    cat: "astronomy",
    name: "Ibn ash-Shatir",
    nameAr: "ابن الشاطر",
    latin: "—",
    years: "1304–1375 CE",
    yearsAr: "٧٠٤–٧٧٧ هـ",
    place: "Damascus — timekeeper of the Umayyad Mosque",
    placeAr: "دمشق — موقّت الجامع الأموي",
    headline: "The way he worked out the moon's movement is the same, in its mathematics, as the one Copernicus published a hundred and fifty years later.",
    headlineAr: "طريقته في حساب حركة القمر هي نفسها، في الرياضيات، التي نشرها كوبرنيكوس بعده بمئةٍ وخمسين سنة.",
    detail: "Ibn ash-Shatir kept the prayer times at the Umayyad Mosque in Damascus. That is why it mattered to him: the places of the sun and the moon had to be right. In his book Nihayat as-Sul he worked out again, from the beginning, how the planets move. He threw out a trick of Ptolemy's called the equant, which broke the rule of even circles, and used only circles that turn evenly.\n\nHe also repaired a mistake that people had known about for a long time. If Ptolemy's picture of the moon were right, the moon would look almost twice as wide at some times of the month as at others, and anyone can see that it does not. And he made the large sundial on the minaret of the mosque, which showed the times of prayer too.",
    detailAr: "كان ابن الشاطر يضبط مواقيت الصلاة في الجامع الأموي بدمشق. ولهذا كان الأمر يهمّه: فأماكن الشمس والقمر يجب أن تكون صحيحة. فحسب في كتابه «نهاية السؤل في تصحيح الأصول»، من البداية، كيف تتحرّك الكواكب. وحذف حيلةً لبطليموس اسمها «معدِّل المسير» كانت تكسر قاعدة الدوائر المنتظمة، ولم يستعمل إلا دوائر تدور بانتظام.\n\nوأصلح أيضًا خطأً كان الناس يعرفونه من زمن. فلو كانت صورة بطليموس للقمر صحيحة، لرأينا القمر في بعض أيّام الشهر أعرض مرّتين تقريبًا منه في أيّامٍ أخرى، وكلُّ أحدٍ يرى أنّ هذا لا يحدث. وصنع الساعة الشمسية الكبيرة على مئذنة الجامع، وكانت تبيّن أوقات الصلاة أيضًا.",
    works: [
      { t: "Nihayat as-Sul fi Tashih al-Usul", tAr: "نهاية السؤل في تصحيح الأصول", d: "How the planets move, worked out again without Ptolemy's trick.", dAr: "حركةُ الكواكب، محسوبةً من جديدٍ بلا حيلة بطليموس." }
    ],
    after: "In 1957 a historian of science, E. S. Kennedy, compared his work with that of Copernicus and found that the mathematics is the same. Copernicus never mentions him. See “What was taken” below.",
    afterAr: "في سنة ١٩٥٧م قارن مؤرّخ العلوم إ. س. كينيدي بين عمله وعمل كوبرنيكوس فوجد أنّ الرياضيات واحدة. ولم يذكره كوبرنيكوس أبدًا. وانظر «ما الذي أُخذ» أدناه.",
    plain: "His way of working out the moon and the one Copernicus published are the same mathematics, a hundred and fifty years apart.",
    plainAr: "طريقته في حساب القمر والطريقة التي نشرها كوبرنيكوس رياضياتٌ واحدة، بينهما مئةٌ وخمسون سنة.",
    today: ["The path of the moon that Copernicus published a hundred and fifty years later, point for point."],
    todayAr: ["مسارُ القمر الذي نشره كوبرنيكوس بعده بمئةٍ وخمسين سنة، نقطةً نقطة."],
    strength: "Documented — his manuscript survives and the comparison with Copernicus is published, checkable work",
    strengthAr: "موثّق — مخطوطه باقٍ، والمقارنة بكوبرنيكوس منشورةٌ يمكن التحقّق منها",
    keys: ["ibn ash-shatir","damascus","copernicus","moon","planetary","muwaqqit","ابن الشاطر","دمشق","كوبرنيكوس","القمر","الهيئة","الموقّت"]
  },
  {
    id: "g-ulugh-beg",
    cat: "astronomy",
    name: "Ulugh Beg",
    nameAr: "أُلُغ بك",
    latin: "Ulugh Beg",
    years: "1394–1449 CE",
    yearsAr: "٧٩٦–٨٥٣ هـ",
    place: "Samarkand",
    placeAr: "سمرقند",
    headline: "A ruler who built an observatory and listed the stars himself, more exactly than anyone for the next century and a half.",
    headlineAr: "حاكمٌ بنى مرصدًا وسجّل النجوم بنفسه، بدقّةٍ لم يصل إليها أحدٌ بعده قرنًا ونصفًا.",
    detail: "Ulugh Beg ruled Samarkand, and he used his position to build one of the greatest observatories in history. Its main instrument was an arc with a radius of about forty metres, set in a trench cut into the rock so that it could not move. With it, he and his astronomers made a list of 1,018 stars. They looked at the sky again and measured; they did not copy Ptolemy's numbers. It was the first really new list of the stars since ancient times. His figure for the length of the solar year is only about twenty-five seconds away from ours.",
    detailAr: "كان أُلُغ بك حاكم سمرقند، فاستعمل مكانه ليبني واحدًا من أعظم المراصد في التاريخ. وكانت أكبر آلاته قوسًا نصفُ قطرها نحو أربعين مترًا، وضعها في خندقٍ محفورٍ في الصخر حتى لا تتحرّك. وبها وضع هو وفلكيّوه قائمةً بألفٍ وثمانية عشر نجمًا. فقد نظروا إلى السماء من جديدٍ وقاسوا، ولم ينقلوا أرقام بطليموس. وكانت أوّل قائمةٍ جديدةٍ حقًّا للنجوم منذ القدم. ورقمه لطول السنة الشمسية لا يبعد عن رقمنا إلا نحو خمسٍ وعشرين ثانية.",
    works: [
      { t: "Zij-i Sultani", tAr: "الزيج السلطاني", d: "1,018 stars, measured again.", dAr: "ألفٌ وثمانية عشر نجمًا، قِيست من جديد." }
    ],
    after: "The list was printed at Oxford in 1665 and used all over Europe. The observatory was pulled down after his death; it is reported that those who did it thought its work was against religion. That is a warning from our own history about what ends a golden age.",
    afterAr: "طُبعت القائمة في أكسفورد سنة ١٦٦٥م واستُعملت في أوروبا كلّها. وهُدم المرصد بعد موته، ويُروى أنّ الذين هدموه ظنّوا أنّ عمله ضدّ الدين. وهذا تحذيرٌ من تاريخنا نحن: ما الذي يُنهي عصرًا ذهبيًّا.",
    plain: "A king who measured the stars himself. Nobody had a better list for a century and a half.",
    plainAr: "ملكٌ قاس النجوم بنفسه، ولم تكن عند أحدٍ قائمةٌ أدقّ منها قرنًا ونصفًا.",
    today: ["A list of stars that nobody bettered until Tycho Brahe, about a century and a half later.", "His observatory in Samarkand: part of the great arc is still in the ground."],
    todayAr: ["قائمةُ نجومٍ لم يتفوّق عليها أحدٌ حتى تيخو براهي، بعدها بنحو قرنٍ ونصف.", "مرصدُه في سمرقند: جزءٌ من القوس الكبيرة ما زال في الأرض."],
    strength: "Documented — the catalogue survives and the observatory's foundations were excavated in 1908",
    strengthAr: "موثّق — الفهرس باقٍ، وأُسس المرصد نُقّب عنها سنة ١٩٠٨م",
    keys: ["ulugh beg","samarkand","observatory","star catalogue","sextant","ألغ بك","سمرقند","المرصد","فهرس النجوم","السدس"]
  },

  /* ================= MEDICINE ================= */
  {
    id: "g-razi",
    cat: "medicine",
    name: "Abu Bakr ar-Razi",
    nameAr: "أبو بكر الرازي",
    latin: "Rhazes",
    years: "c. 865–925 CE",
    yearsAr: "نحو ٢٥١–٣١٣ هـ",
    place: "Rayy and Baghdad",
    placeAr: "الرَّيّ وبغداد",
    headline: "He was the first to write down how smallpox and measles differ, and he wrote what he really saw in his patients.",
    headlineAr: "أوّل من كتب الفرق بين الجدري والحصبة، وكان يكتب ما رآه فعلًا في مرضاه.",
    detail: "Smallpox and measles both begin with fever and a rash, and people mixed them up. Ar-Razi wrote a small book that tells them apart by their signs and by what happens in each one day after day. He took it from what he saw at the bedside, not from what older books said. In Europe it was printed about forty times between the fifteenth and the nineteenth century.\n\nIn Al-Hawi, his huge notebook, he wrote what happened to his patients, even the times when his treatment failed. That kind of honesty is rare in medical books before him, and for a long time after him. He also ran hospitals well. There is a famous story that he chose the place for a hospital in Baghdad by hanging pieces of meat around the city and building where the meat went bad last. It comes from people who wrote about him later, not from him, so we give it here as a story that is told, not as an established fact.",
    detailAr: "يبدأ الجدري والحصبة كلاهما بالحمّى والطفح، وكان الناس يخلطون بينهما. فكتب الرازي كتابًا صغيرًا يفرّق بينهما بالعلامات وبما يحدث في كلٍّ منهما يومًا بعد يوم. وأخذ ذلك ممّا رآه عند سرير المريض، لا ممّا قالته الكتب القديمة. وطُبع في أوروبا نحو أربعين مرّةً بين القرنين الخامس عشر والتاسع عشر.\n\nوفي «الحاوي»، وهو دفتره الضخم، كتب ما حدث لمرضاه، حتى المرّات التي لم ينجح فيها علاجه. وهذه أمانةٌ نادرةٌ في كتب الطبّ قبله، وبعده بزمنٍ طويل. وكان يدير المستشفيات إدارةً جيّدة. وتُحكى عنه قصّةٌ مشهورة: أنه اختار مكان مستشفًى ببغداد بتعليق قطع اللحم في أنحاء المدينة، ثم بناه حيث فسد اللحم آخر شيء. وهي من كلام من كتبوا عنه بعده لا من كلامه، فنذكرها هنا على أنها قصّةٌ تُحكى، لا على أنها ثابتة.",
    works: [
      { t: "Al-Judari wal-Hasbah", tAr: "الجدري والحصبة", d: "The first book to tell smallpox from measles.", dAr: "أوّل كتابٍ يفرّق بين الجدري والحصبة." },
      { t: "Al-Hawi", tAr: "الحاوي في الطب", d: "A huge notebook of cases, translated into Latin as Continens.", dAr: "دفترٌ ضخمٌ للحالات، تُرجم إلى اللاتينية باسم Continens." },
      { t: "Kitab al-Asrar", tAr: "كتاب الأسرار", d: "Chemistry: the materials sorted, and the tools described.", dAr: "الكيمياء: ترتيب المواد ووصف الأدوات." }
    ],
    after: "In 1395 the whole library of the medical school in Paris was nine books. Al-Hawi was one of them.",
    afterAr: "في سنة ١٣٩٥م كانت مكتبة كلّية الطبّ بباريس كلُّها تسعة كتب، و«الحاوي» واحدٌ منها.",
    plain: "He was the first to write down how to tell smallpox from measles, and he kept notes on each patient, even when the treatment failed.",
    plainAr: "أوّل من كتب كيف تفرّق بين الجدري والحصبة، وكان يدوّن حال كلّ مريض، حتى حين يفشل العلاج.",
    today: ["The patient file: writing down what you actually observed, case by case.", "Telling two diseases apart by their signs, not by guessing."],
    todayAr: ["ملفُّ المريض: أن تكتب ما رأيتَه بالفعل، حالةً حالة.", "التفريقُ بين مرضين بعلاماتهما، لا بالتخمين."],
    strength: "Documented — his own surviving works and the Latin printings; the hanging-meat account is reported in the histories, not established",
    strengthAr: "موثّق — بكتبه الباقية وطبعاتها اللاتينية؛ وخبر تعليق اللحم مرويٌّ في كتب التراجم لا ثابت",
    keys: ["razi","rhazes","smallpox","measles","hospital","clinical","medicine","الرازي","الجدري","الحصبة","المستشفى","الطب","الحاوي"]
  },
  {
    id: "g-ibn-sina",
    cat: "medicine",
    name: "Ibn Sina",
    nameAr: "ابن سينا",
    latin: "Avicenna",
    years: "980–1037 CE",
    yearsAr: "٣٧٠–٤٢٨ هـ",
    place: "Bukhara, Rayy, Hamadan",
    placeAr: "بخارى والرَّيّ وهمذان",
    headline: "His book of medicine was taught in the universities of Europe for about five hundred years.",
    headlineAr: "ظلّ كتابه في الطبّ يُدرّس في جامعات أوروبا نحو خمسمئة سنة.",
    detail: "Al-Qanun, the Canon of Medicine, puts all of medicine in order in one work: the parts of the body, the causes of illness, its signs, its treatment, and a list of about eight hundred medicines. It was translated into Latin in the twelfth century, and students learned from it in Montpellier, Bologna, Padua and Paris. Montpellier was still teaching it in the seventeenth century.\n\nSome of what is in it only became well known much later: that tuberculosis passes from one person to another, that illness can travel in water and soil, that a medicine should be tried on one illness at a time, and that the result must come out the same again before you trust it. He knew the Quran by heart at ten, and at sixteen he had already read the medicine of his time.",
    detailAr: "جمع «القانون في الطبّ» الطبَّ كلَّه مرتَّبًا في كتابٍ واحد: أعضاء الجسم، وأسباب المرض وعلاماته وعلاجه، وقائمةً بنحو ثمانمئة دواء. وتُرجم إلى اللاتينية في القرن الثاني عشر، وتعلّم منه الطلّاب في مونبلييه وبولونيا وبادوفا وباريس. وكانت مونبلييه ما زالت تُدرّسه في القرن السابع عشر.\n\nوفيه أشياء لم تشتهر إلا بعده بزمنٍ طويل: أنّ السلّ ينتقل من شخصٍ إلى شخص، وأنّ المرض قد ينتقل بالماء والتراب، وأنّ الدواء يُجرَّب على مرضٍ واحدٍ في كلّ مرّة، وأنّ النتيجة يجب أن تتكرّر قبل أن تثق بها. وحفظ القرآن وهو ابن عشر سنين، وكان قد قرأ طبّ زمانه وهو ابن ستّ عشرة.",
    works: [
      { t: "Al-Qanun fi at-Tibb", tAr: "القانون في الطب", d: "The great book of medicine that Europe learned from for about five centuries.", dAr: "كتاب الطبّ الكبير الذي تعلّمت منه أوروبا نحو خمسة قرون." },
      { t: "Kitab ash-Shifa", tAr: "كتاب الشفاء", d: "Logic, natural science, mathematics and metaphysics in one work.", dAr: "المنطق والطبيعيات والرياضيات والإلهيات في كتابٍ واحد." }
    ],
    after: "His picture is on the wall of the great hall of the medical school in Paris, under the name Avicenna. Many who walk past it do not know that he was a Muslim who knew the Quran by heart as a child.",
    afterAr: "صورته على جدار القاعة الكبرى في كلّية الطبّ بباريس، باسم Avicenna. وكثيرٌ ممّن يمرّون بها لا يعرفون أنه مسلمٌ حفظ القرآن صغيرًا.",
    plain: "His book was the standard book of medicine in European universities for about five hundred years.",
    plainAr: "كان كتابه هو كتاب الطبّ المعتمد في جامعات أوروبا نحو خمسمئة سنة.",
    today: ["One book that holds all of medicine, and a course that students are examined on.", "Testing a drug before trusting it."],
    todayAr: ["كتابٌ واحدٌ يجمع الطبّ كلّه، ومنهجٌ يدرسه الطلّاب ويُمتحنون فيه.", "أن يُختبَر الدواء قبل أن يُوثق به."],
    strength: "Documented — his own surviving work, the Latin translations, and the university records that show it on the syllabus",
    strengthAr: "موثّق — بكتابه الباقي، وبالترجمات اللاتينية، وبسجلّات الجامعات التي تُظهره في المقرّر",
    keys: ["ibn sina","avicenna","canon","medicine","contagion","tuberculosis","clinical trial","ابن سينا","القانون","الطب","العدوى","السل","التجربة السريرية"]
  },
  {
    id: "g-zahrawi",
    cat: "medicine",
    name: "Abu al-Qasim az-Zahrawi",
    nameAr: "أبو القاسم الزهراوي",
    latin: "Abulcasis",
    years: "936–1013 CE",
    yearsAr: "٣٢٤–٤٠٤ هـ",
    place: "Madinat az-Zahra, near Cordoba",
    placeAr: "مدينة الزهراء قرب قرطبة",
    headline: "He drew about two hundred tools for surgery, and Europe learned surgery from his book for five hundred years.",
    headlineAr: "رسم نحو مئتَي آلةٍ للجراحة، وتعلّمت أوروبا الجراحة من كتابه خمسمئة سنة.",
    detail: "The last part of his great book At-Tasrif is the oldest book on surgery we know that has pictures. He did not only say how to do an operation. He drew the tool for each one, so that a doctor far away could have it made and use it. Forceps, the scalpel, hooks, bone saws: many of them are easy to recognise in an operating room today.\n\nHe sewed wounds inside the body with thread made from animal gut, because he had noticed that the body dissolves it. He described how to tie a blood vessel to stop bleeding, how to open the windpipe, and how to take a stone out of the bladder. He used cotton in dressings. He wrote that calming a frightened patient is part of the work. And he said again and again that a surgeon who does not know the inside of the body will kill.",
    detailAr: "الجزء الأخير من كتابه الكبير «التصريف لمن عجز عن التأليف» هو أقدم كتابٍ نعرفه في الجراحة فيه صور. ولم يكتفِ بأن يقول كيف تُجرى العملية، بل رسم آلة كلِّ عملية، حتى يصنعها طبيبٌ في بلدٍ بعيدٍ ويستعملها. فالملقط والمشرط والخُطّاف ومنشار العظم: كثيرٌ منها تعرفه بسهولةٍ في غرفة العمليات اليوم.\n\nوخاط الجروح داخل الجسم بخيطٍ من أمعاء الحيوان، لأنه لاحظ أنّ الجسم يذيبه. ووصف كيف يُربط العِرق ليقف النزيف، وكيف تُفتح القصبة الهوائية، وكيف تُخرج الحصاة من المثانة. واستعمل القطن في الضمادات. وكتب أنّ تهدئة المريض الخائف جزءٌ من العمل. وكرّر أنّ الجرّاح الذي لا يعرف داخل الجسم يقتل.",
    works: [
      { t: "Kitab at-Tasrif", tAr: "التصريف لمن عجز عن التأليف", d: "Thirty parts. Europe learned surgery from the last one for five centuries.", dAr: "ثلاثون جزءًا، تعلّمت أوروبا الجراحة من آخرها خمسة قرون." }
    ],
    after: "Gerard of Cremona translated the part on surgery in Toledo. A French surgeon of the fourteenth century, Guy de Chauliac, names “Albucasis” in his book more than two hundred times.",
    afterAr: "ترجم جيرارد الكريموني جزء الجراحة في طليطلة. وذكره الجرّاح الفرنسيّ غي دي شولياك في كتابه، في القرن الرابع عشر، باسم Albucasis أكثر من مئتَي مرّة.",
    plain: "He drew about two hundred tools for surgery, and surgeons in Europe worked from his book for five hundred years.",
    plainAr: "رسم نحو مئتَي آلةٍ للجراحة، وعمل جرّاحو أوروبا بكتابه خمسمئة سنة.",
    today: ["The shapes of tools that are still on the surgeon's tray: the forceps, the scalpel, the retractor.", "The thread that dissolves inside the body.", "Using plaster to hold a broken bone still."],
    todayAr: ["أشكالُ أدواتٍ ما زالت في صينيّة الجرّاح: الملقط والمشرط والمِبعاد.", "الخيطُ الذي يذوب داخل الجسم.", "الجبسُ الذي يثبّت العظم المكسور."],
    strength: "Documented — his own surviving illustrated work and the Latin translation made from it",
    strengthAr: "موثّق — بكتابه المصوَّر الباقي، وبالترجمة اللاتينية المنقولة عنه",
    keys: ["zahrawi","abulcasis","surgery","instruments","catgut","cordoba","الزهراوي","الجراحة","الآلات","التصريف","قرطبة"]
  },
  {
    id: "g-ibn-an-nafis",
    cat: "medicine",
    name: "Ibn an-Nafis",
    nameAr: "ابن النفيس",
    latin: "—",
    years: "1213–1288 CE",
    yearsAr: "٦١٠–٦٨٧ هـ",
    place: "Damascus and Cairo",
    placeAr: "دمشق والقاهرة",
    headline: "He described how the blood goes through the lungs, about three hundred years before Europe did.",
    headlineAr: "وصف كيف يمرّ الدم بالرئتين، قبل أوروبا بنحو ثلاثمئة سنة.",
    detail: "The heart has a right side and a left side, with a wall between them. Galen, the great Greek doctor, taught that blood passes through that wall by holes too small to see. Ibn an-Nafis said plainly that there are no holes, and that the wall is solid. So the blood must go from the right side to the lungs, mix there with air, and come back to the left side. That is what we learn at school today.\n\nHe was also a scholar of Islamic law. To write this, he had to say that the two greatest names in medicine, Galen and Ibn Sina, were wrong. His reason was what the body shows and what the mind can work out.",
    detailAr: "للقلب جانبٌ أيمن وجانبٌ أيسر بينهما جدار. وكان جالينوس، الطبيب اليونانيّ الكبير، يعلّم أنّ الدم يمرّ من هذا الجدار عبر ثقوبٍ لا تُرى من صغرها. فقال ابن النفيس بوضوحٍ إنه لا ثقوب هناك، وإنّ الجدار لا منفذ فيه. فلا بدّ أن يذهب الدم من الجانب الأيمن إلى الرئتين، ويختلط هناك بالهواء، ثم يعود إلى الجانب الأيسر. وهذا ما نتعلّمه في المدرسة اليوم.\n\nوكان فقيهًا أيضًا. ولكي يكتب هذا كان عليه أن يقول إنّ أكبر اسمين في الطبّ، جالينوس وابن سينا، أخطآ. وحجّته ما يدلّ عليه الجسم وما يصل إليه العقل.",
    works: [
      { t: "Sharh Tashrih al-Qanun", tAr: "شرح تشريح القانون", d: "Where he describes the way of the blood through the lungs.", dAr: "وفيه وصفُ مرور الدم بالرئتين." },
      { t: "Ash-Shamil fi at-Tibb", tAr: "الشامل في الصناعة الطبية", d: "A great work on medicine that he planned in three hundred volumes.", dAr: "كتابٌ كبيرٌ في الطبّ خطّط له في ثلاثمئة مجلَّد." }
    ],
    after: "The credit went to Michael Servetus (1553) and William Harvey (1628). In 1924 an Egyptian doctor, Muhyi ad-Din at-Tatawi, found Ibn an-Nafis's manuscript in a library in Berlin and wrote his doctor's thesis on it. Schoolbooks have been slow to correct this.",
    afterAr: "ونُسب الفضل إلى ميغيل سرفيتوس (١٥٥٣م) ووليم هارفي (١٦٢٨م). وفي سنة ١٩٢٤م وجد الطبيب المصريّ محيي الدين التطاوي مخطوط ابن النفيس في مكتبةٍ ببرلين، وكتب عنه رسالة الدكتوراه. وما زالت الكتب المدرسية بطيئةً في تصحيح ذلك.",
    plain: "He worked out that blood goes from the heart to the lungs and back, about three centuries before Europe did.",
    plainAr: "عرف أنّ الدم يذهب من القلب إلى الرئتين ثم يعود، قبل أوروبا بنحو ثلاثة قرون.",
    today: ["The path your blood takes through the lungs, exactly as taught in school biology."],
    todayAr: ["مسارُ دمك في الرئتين، كما يُدرَّس في الأحياء تمامًا."],
    strength: "Documented — the manuscript survives in Berlin and the 1924 rediscovery is a matter of record",
    strengthAr: "موثّق — المخطوط باقٍ في برلين، واكتشافه سنة ١٩٢٤م أمرٌ مسجَّل",
    keys: ["ibn nafis","pulmonary","circulation","blood","heart","lung","harvey","servetus","ابن النفيس","الدورة الدموية","القلب","الرئة","الدم","التشريح"]
  },
  {
    id: "g-ibn-zuhr",
    cat: "medicine",
    name: "Abu Marwan ibn Zuhr",
    nameAr: "أبو مروان ابن زُهر",
    latin: "Avenzoar",
    years: "1094–1162 CE",
    yearsAr: "٤٨٧–٥٥٧ هـ",
    place: "Seville, al-Andalus",
    placeAr: "إشبيلية بالأندلس",
    headline: "He tried an operation on an animal before doing it on a person, and saw what causes scabies.",
    headlineAr: "جرّب العملية على الحيوان قبل الإنسان، وعرف ما الذي يسبّب الجَرَب.",
    detail: "Ibn Zuhr is one of the first doctors we know who tried an operation on an animal before using it on a patient: he opened the windpipe of a goat to see whether it would heal. He described how to feed a patient who cannot swallow. He described clearly an illness of the covering of the heart, and swellings in the middle of the chest.\n\nHe also wrote that scabies comes from a tiny creature that lives in the skin. Doctors then usually explained illness by the balance of fluids in the body. He said: this illness has a small living cause, and you can see it.",
    detailAr: "ابن زهر من أوائل من نعرف من الأطبّاء الذين جرّبوا العملية على حيوانٍ قبل المريض: فقد فتح القصبة الهوائية لعنزٍ ليرى هل تلتئم. ووصف كيف يُطعَم المريض الذي لا يقدر على البلع. ووصف وصفًا واضحًا مرضًا يصيب غلاف القلب، وأورامًا في وسط الصدر.\n\nوكتب أيضًا أنّ الجرب يأتي من كائنٍ صغيرٍ جدًّا يعيش في الجلد. وكان الأطبّاء حينها يفسّرون المرض عادةً بتوازن السوائل في الجسم. فقال هو: لهذا المرض سببٌ صغيرٌ حيّ، ويمكنك أن تراه.",
    works: [
      { t: "Kitab at-Taysir", tAr: "التيسير في المداواة والتدبير", d: "Written to go together with Ibn Rushd's general book of medicine.", dAr: "كُتب ليُقرأ مع كتاب ابن رشد العامّ في الطبّ، «الكلّيات»." }
    ],
    after: "His book At-Taysir was translated into Latin and printed many times in Venice. In 1687 the creature that causes scabies was “discovered” in Europe.",
    afterAr: "تُرجم كتابه «التيسير» إلى اللاتينية وطُبع مرّاتٍ كثيرةً في البندقية. وفي سنة ١٦٨٧م «اكتُشف» الكائن الذي يسبّب الجرب في أوروبا.",
    plain: "He tried an operation on an animal before doing it on a person. That idea is now a rule everywhere.",
    plainAr: "كان يجرّب العملية على حيوانٍ قبل أن يجريها على إنسان. وهذه اليوم قاعدةٌ في كلّ مكان.",
    today: ["Trying an operation on an animal before doing it on a person.", "Knowing that scabies comes from a tiny living creature."],
    todayAr: ["تجربةُ العملية على حيوانٍ قبل إجرائها على إنسان.", "أن نعرف أنّ الجرب يأتي من كائنٍ حيٍّ صغيرٍ جدًّا."],
    strength: "Documented — his own surviving work and its Latin printings",
    strengthAr: "موثّق — بكتابه الباقي وطبعاته اللاتينية",
    keys: ["ibn zuhr","avenzoar","surgery","scabies","tracheotomy","seville","ابن زهر","الجراحة","الجرب","شق الحنجرة","إشبيلية"]
  },

  /* ================= OPTICS & PHYSICS ================= */
  {
    id: "g-ibn-al-haytham",
    cat: "optics",
    name: "Ibn al-Haytham",
    nameAr: "الحسن بن الهيثم",
    latin: "Alhazen",
    years: "965–1040 CE",
    yearsAr: "٣٥٤–٤٣٠ هـ",
    place: "Basra and Cairo",
    placeAr: "البصرة والقاهرة",
    headline: "He proved how we see, and on the way he wrote down how science should work.",
    headlineAr: "أثبت كيف نرى، وكتب في الطريق كيف ينبغي أن يعمل العلم.",
    detail: "For about a thousand years, great Greek scholars such as Euclid and Ptolemy taught that we see because the eye sends something out to the things around us. Ibn al-Haytham showed with simple tests that this is wrong. If you look at the sun, it hurts. If you look at a bright light and close your eyes, you still see it for a while. So something is coming into the eye. He proved that light goes from the thing to the eye, and everything we know about light and seeing is built on this.\n\nHow he worked matters even more. In another book, his Doubts about Ptolemy, he says that whoever looks for the truth must not simply trust the books of those who came before. He must question them from every side, and suspect himself too. And in his Kitab al-Manazir, the Book of Optics, he proves each point with a test that the reader can do again. That is how science works to this day. He wrote it in Cairo around 1020, six hundred years before Europe gave this method a name. He also explained clearly how a small hole in the wall of a dark room throws a picture of the outside on the wall opposite. The camera comes from this.",
    detailAr: "ظلّ كبار علماء اليونان، مثل إقليدس وبطليموس، يعلّمون نحو ألف سنةٍ أننا نرى لأنّ العين ترسل شيئًا إلى ما حولنا. فبيّن ابن الهيثم بتجارب بسيطةٍ أنّ هذا خطأ. فإذا نظرتَ إلى الشمس آلمتك عينك. وإذا نظرتَ إلى ضوءٍ قويٍّ ثم أغمضتَ عينيك بقيتَ تراه قليلًا. فهناك إذن شيءٌ يدخل العين. فأثبت أنّ الضوء يذهب من الشيء إلى العين، وعلى هذا بُني كلُّ ما نعرفه عن الضوء والنظر.\n\nوطريقتُه في العمل أهمّ من ذلك. ففي كتابٍ آخر له، هو «الشكوك على بطليموس»، يقول إنّ من يطلب الحقّ لا يكفيه أن يثق بكتب من سبقوه، بل يسألها من كلّ جهة، ويشكّ في نفسه أيضًا. وفي «كتاب المناظر» يثبت كلَّ نقطةٍ بتجربةٍ يستطيع القارئ أن يعيدها. وهكذا يعمل العلم إلى اليوم. وكتب ذلك في القاهرة نحو سنة ٤١٠هـ (١٠٢٠م)، قبل أن تعطي أوروبا هذه الطريقة اسمًا بستّمئة سنة. وشرح بوضوحٍ أيضًا كيف يرسم ثقبٌ صغيرٌ في جدار غرفةٍ مظلمةٍ صورةَ ما في الخارج على الجدار المقابل. ومن هذا جاءت الكاميرا.",
    works: [
      { t: "Kitab al-Manazir", tAr: "كتاب المناظر", d: "Seven books on light, seeing, mirrors and the bending of light, and on how to test what you claim.", dAr: "سبعُ مقالاتٍ في الضوء والنظر والمرايا وانكسار الضوء، وفي كيف تختبر ما تدّعيه." },
      { t: "On the Configuration of the World", tAr: "في هيئة العالم", d: "What the heavens are made of, and not only how to calculate them.", dAr: "ممَّ تتكوّن السماوات، لا كيف نحسبها فقط." }
    ],
    after: "His book was translated into Latin as De Aspectibus. Roger Bacon, Witelo, Leonardo and Kepler learned from it, and Kepler's work on the eye begins where his ends. The word “camera” comes from the Latin camera obscura, which means “dark room”. UNESCO chose 2015 as the International Year of Light, and a thousand years since the Kitab al-Manazir was one of the reasons.",
    afterAr: "تُرجم كتابه إلى اللاتينية باسم De Aspectibus. وتعلّم منه روجر بيكون وفيتيلو وليوناردو وكبلر، ويبدأ عمل كبلر في العين من حيث انتهى عمله. وكلمة camera من اللاتينية camera obscura ومعناها «الغرفة المظلمة». واختارت اليونسكو سنة ٢٠١٥م سنةً دوليةً للضوء، وكان من أسباب ذلك مرور ألف سنةٍ على «كتاب المناظر».",
    plain: "He proved that we see because light enters the eye, not because the eye sends something out. On the way he wrote down the way science still works: say what you think, test it, and let the test decide.",
    plainAr: "أثبت أننا نرى لأنّ الضوء يدخل العين، لا لأنّ العين ترسل شيئًا. وكتب في الطريق كيف يعمل العلم إلى اليوم: قل ما تظنّه، ثم جرّبه، ودع التجربة تحكم.",
    today: ["The way science works: a claim, a test that could prove it wrong, then the result.", "The <strong>camera</strong>: its name is Latin for “dark room”, and he explained how that room makes a picture.", "The reason you see anything: light comes from the object into your eye."],
    todayAr: ["طريقةُ العلم: قولٌ، ثم تجربةٌ يمكن أن تُثبت خطأه، ثم النتيجة.", "<strong>الكاميرا</strong>: واسمها باللاتينية «الغرفة المظلمة»، وهو الذي شرح كيف تصنع هذه الغرفة صورة.", "سببُ أنك ترى أصلًا: أنّ الضوء يأتي من الشيء إلى عينك."],
    strength: "Documented — his own surviving work, the Latin translation, and the European authors who cite it",
    strengthAr: "موثّق — بكتابه الباقي، وبالترجمة اللاتينية، وبمن نقل عنه من الأوروبيين",
    keys: ["ibn al-haytham","alhazen","optics","light","vision","camera","scientific method","experiment","ابن الهيثم","المناظر","البصريات","الضوء","الإبصار","الكاميرا","المنهج التجريبي","التجربة"]
  },
  {
    id: "g-khazini",
    cat: "optics",
    name: "Abd ar-Rahman al-Khazini",
    nameAr: "عبد الرحمن الخازني",
    latin: "—",
    years: "fl. c. 1115–1130 CE",
    yearsAr: "ازدهر نحو ٥١٠–٥٢٥ هـ",
    place: "Merv",
    placeAr: "مرو",
    headline: "He found how heavy fifty different materials are, so exactly that today's figures hardly correct him.",
    headlineAr: "عرف كم يزن خمسون نوعًا من المواد، بدقّةٍ لا تكاد أرقام اليوم تصحّح فيها شيئًا.",
    detail: "In the Book of the Balance of Wisdom he describes a scale that he designed himself, which weighs a thing in air and then in water. In this way he found how heavy metals, stones and liquids are for their size. Several of his figures differ from today's by less than one part in a hundred. He also wrote that weight pulls towards the centre of the earth and changes with the distance from it, that air has weight, and that air pushes up a little on whatever is in it. This was centuries before Newton.\n\nHe had a very practical reason. A scale like this shows whether a coin has been mixed with cheaper metal, or whether a jewel is false. So this is science in the service of honest trade, and the Quran orders that directly: “Give full measure and do not be of those who cause loss.”",
    detailAr: "وصف في «كتاب ميزان الحكمة» ميزانًا صمّمه بنفسه، يزن الشيء في الهواء ثم يزنه في الماء. وبهذا عرف كم تزن المعادن والأحجار والسوائل بالنسبة إلى حجمها. وكثيرٌ من أرقامه لا يختلف عن أرقام اليوم بجزءٍ من مئة. وكتب أيضًا أنّ الثقل يشدّ نحو مركز الأرض ويتغيّر بالبعد عنه، وأنّ للهواء وزنًا، وأنه يدفع ما فيه إلى أعلى قليلًا. وكان هذا قبل نيوتن بقرون.\n\nوكان له سببٌ عمليٌّ جدًّا. فميزانٌ كهذا يبيّن هل خُلطت العملة بمعدنٍ أرخص، وهل الحجر الكريم مزيَّف. فهذا علمٌ في خدمة الأمانة في التجارة، وقد أمر القرآن بها صراحةً: ﴿أَوۡفُواْ ٱلۡكَيۡلَ وَلَا تَكُونُواْ مِنَ ٱلۡمُخۡسِرِينَ﴾.",
    works: [
      { t: "Kitab Mizan al-Hikmah", tAr: "كتاب ميزان الحكمة", d: "How heavy things are, the water scale, weight and floating.", dAr: "كم تزن الأشياء، وميزانُ الماء، والثقلُ والطفو." }
    ],
    after: "The West hardly knew the book until the nineteenth century. By then, other people had discovered everything in it again.",
    afterAr: "لم يكد الغرب يعرف الكتاب إلى القرن التاسع عشر. وكان غيره قد اكتشف كلَّ ما فيه من جديد.",
    plain: "He measured how heavy fifty different materials are, so exactly that today's instruments hardly correct him.",
    plainAr: "قاس كم تزن خمسون مادّةً مختلفة، بدقّةٍ لا تكاد أجهزة اليوم تصحّح فيها شيئًا.",
    today: ["Tables of how heavy each material is for its size.", "Finding out whether a metal is real by weighing it in water."],
    todayAr: ["جداولُ تبيّن كم تزن كلُّ مادّةٍ بالنسبة إلى حجمها.", "أن تعرف هل المعدنُ حقيقيٌّ بوزنه في الماء."],
    strength: "Documented — his own surviving work",
    strengthAr: "موثّق — بكتابه الباقي",
    keys: ["khazini","density","specific gravity","balance","gravity","buoyancy","الخازني","الكثافة","الوزن النوعي","الميزان","الجاذبية","الطفو"]
  },

  /* ================= CHEMISTRY ================= */
  {
    id: "g-jabir",
    cat: "chemistry",
    name: "Jabir ibn Hayyan",
    nameAr: "جابر بن حيّان",
    latin: "Geber",
    years: "c. 721–815 CE",
    yearsAr: "نحو ١٠٣–٢٠٠ هـ",
    place: "Kufa",
    placeAr: "الكوفة",
    headline: "He turned alchemy into work in a laboratory: tools, fixed steps, and writing down what happened.",
    headlineAr: "حوّل الكيمياء إلى عملٍ في المعمل: أدواتٌ، وخطواتٌ ثابتة، وكتابةُ ما حدث.",
    detail: "The books that carry his name describe how to separate a liquid by boiling it and catching the steam, how to make crystals, how to filter and how to dry. Each step has its tool, and each tool has a name. One of them is al-anbiq, and European languages took the word from there. The books tell how to prepare acids, and they sort materials by what they do, not by magic.\n\nWhat they repeat most is: do it yourself. Whoever does not do the work with his own hands, they say, will never learn even a little of this art. That is a rule for a laboratory. And it is why chemistry in English still uses Arabic words: alkali from al-qili, alcohol from al-kuhl, alembic from al-anbiq, and “chemistry” itself through al-kimiya.",
    detailAr: "تصف الكتب التي تحمل اسمه كيف تفصل السائل بغليه وجمع بخاره، وكيف تصنع البلّورات، وكيف ترشّح وكيف تجفّف. ولكلّ خطوةٍ أداتها، ولكلّ أداةٍ اسم. ومنها «الإنبيق»، ومنه أخذت لغات أوروبا الكلمة. وتشرح كيف تُحضَّر الأحماض، وترتّب المواد بحسب ما تفعله، لا بحسب السحر.\n\nوأكثر ما تكرّره: اعمل بيدك. فمن لا يعمل بيديه، كما تقول، لن يتعلّم من هذا الفنّ ولا القليل. وهذه قاعدةٌ في المعمل. ولذلك ما زالت الكيمياء في الإنجليزية تستعمل كلماتٍ عربية: alkali من القِلْي، وalcohol من الكُحْل، وalembic من الإنبيق، وكلمة chemistry نفسها جاءت عن طريق «الكيمياء».",
    works: [
      { t: "Kitab al-Kimiya", tAr: "كتاب الكيمياء", d: "Translated into Latin in the twelfth century.", dAr: "تُرجم إلى اللاتينية في القرن الثاني عشر." },
      { t: "Kitab as-Sab'een", tAr: "كتاب السبعين", d: "Seventy short works on materials and what is done with them.", dAr: "سبعون رسالةً في المواد وما يُعمل بها." }
    ],
    after: "To be honest about it: later, Europeans wrote many books in Latin and put his name on them, “Geber”, so that people would respect them. Historians call their writer “the false Geber”. So some of what goes round under his name is not his. We say it plainly, because this is exactly what is used to throw out the whole story.",
    afterAr: "وللأمانة: كتب أوروبيّون بعده كتبًا كثيرةً باللاتينية ووضعوا عليها اسمه، Geber، حتى يحترمها الناس. ويسمّي المؤرّخون كاتبها «جابر المزيَّف». فبعض ما ينتشر باسمه ليس له. ونقول هذا صراحةً، لأنه بالضبط ما يُستعمل لرفض القصّة كلّها.",
    plain: "He turned alchemy into work in a laboratory: real tools, written steps, and a record of what happened.",
    plainAr: "نقل الكيمياء من الكلام إلى المعمل: أدواتٌ حقيقية، وخطواتٌ مكتوبة، وتسجيلٌ لما حدث.",
    today: ["The laboratory: tools, written steps, and a result that anyone can get again.", "Boiling and catching the steam: perfume, fuel and many medicines are made this way.", "The word <strong>alkali</strong>, and many other words of chemistry."],
    todayAr: ["المعملُ: أدواتٌ، وخطواتٌ مكتوبة، ونتيجةٌ يستطيع أيُّ أحدٍ أن يصل إليها مرّةً أخرى.", "التقطير، أي غليُ السائل وجمعُ بخاره: وبه يُصنع العطرُ والوقودُ وكثيرٌ من الدواء.", "كلمةُ <strong>القِلْي</strong> (alkali)، وكلماتٌ كثيرةٌ غيرها في الكيمياء."],
    strength: "Documented for the Arabic corpus and the apparatus; the attribution of individual treatises to the man himself is debated by historians, and the Latin “Geber” works are known forgeries",
    strengthAr: "موثّقٌ في المجموعة العربية والآلات؛ وأما نسبة آحاد الرسائل إليه بعينه فمختلَفٌ فيها عند المؤرّخين، ومصنّفات Geber اللاتينية منتحَلةٌ معروفة",
    keys: ["jabir","geber","chemistry","alchemy","distillation","alembic","alkali","alcohol","جابر بن حيان","الكيمياء","التقطير","الإنبيق","القلي","الكحل"]
  },

  /* ================= ENGINEERING ================= */
  {
    id: "g-jazari",
    cat: "engineering",
    name: "Badi az-Zaman al-Jazari",
    nameAr: "بديع الزمان الجزري",
    latin: "—",
    years: "1136–1206 CE",
    yearsAr: "٥٣٠–٦٠٢ هـ",
    place: "Diyarbakir",
    placeAr: "ديار بكر",
    headline: "He described the crankshaft and the camshaft, two parts that no car engine works without.",
    headlineAr: "وصف عمود المرفق وعمود الكامات، وهما قطعتان لا يعمل محرّك السيارة من دونهما.",
    detail: "Al-Jazari's book describes fifty machines, with drawings and with the steps to build each one. He says that he wrote it so that a craftsman could make the machine without him. In it is the crankshaft, which turns going round into going up and down, and the camshaft, which opens and closes parts at the right moment. There is a pump with two pistons that push and pull in turn, and there are water clocks, and machines that move by themselves, driven by a drum with pegs: move the pegs and the machine does something else.\n\nA crank and a rod are at the heart of the engine in every car. Here they are described and drawn, in Arabic, in 1206.",
    detailAr: "يصف كتاب الجزري، «الجامع بين العلم والعمل النافع في صناعة الحيل»، خمسين آلة، برسومها وخطوات صنع كلٍّ منها. وقال إنه كتبه حتى يصنع الصانع الآلة من غير أن يحتاج إليه. وفيه عمود المرفق الذي يحوّل الدوران إلى صعودٍ ونزول، وعمود الكامات الذي يفتح القطع ويغلقها في وقتها. وفيه مضخّةٌ لها مكبسان يدفعان ويسحبان بالتناوب، وساعاتٌ تعمل بالماء، وآلاتٌ تتحرّك وحدها تديرها أسطوانةٌ عليها أوتاد: غيّر أماكن الأوتاد فتفعل الآلة شيئًا آخر.\n\nوالمرفق والذراع في قلب محرّك كلّ سيارة. وهما هنا موصوفان مرسومان، بالعربية، سنة ٦٠٢هـ (١٢٠٦م).",
    works: [
      { t: "Al-Jami' bayn al-Ilm wal-Amal", tAr: "الجامع بين العلم والعمل النافع في صناعة الحيل", d: "Fifty machines, with drawings good enough to build from.", dAr: "خمسون آلةً برسومٍ تكفي لصنعها." }
    ],
    after: "Some museums today have working machines built from his drawings, because the drawings are complete enough. Most histories of engineering do not mention him.",
    afterAr: "في بعض المتاحف اليوم آلاتٌ تعمل، صُنعت من رسومه، لأنّ الرسوم كاملةٌ بما يكفي. وأكثر كتب تاريخ الهندسة لا تذكره.",
    plain: "He described the crankshaft and the camshaft. A car engine cannot work without these two parts.",
    plainAr: "وصف عمود المرفق وعمود الكامات. ولا يستطيع محرّك السيارة أن يعمل من دون هاتين القطعتين.",
    today: ["The <strong>crankshaft</strong>, in every car engine: it joins going round and going up and down.", "The <strong>camshaft</strong> that opens and closes the valves.", "Machines that go through a set of steps by themselves."],
    todayAr: ["<strong>عمودُ المِرفق</strong>، وهو في كلّ محرّك سيارة: يربط بين الدوران وبين الصعود والنزول.", "<strong>عمودُ الكامات</strong> الذي يفتح الصمّامات ويُغلقها.", "آلاتٌ تمرّ بخطواتٍ مرتَّبةٍ وحدها."],
    strength: "Documented — his own illustrated manuscript survives in several copies",
    strengthAr: "موثّق — مخطوطه المصوَّر باقٍ في نسخٍ عدّة",
    keys: ["jazari","crankshaft","camshaft","pump","machine","robot","clock","engineering","الجزري","عمود المرفق","الحدبات","المضخة","الآلات","الحيل","الساعة","الهندسة"]
  },
  {
    id: "g-banu-musa",
    cat: "engineering",
    name: "The Banu Musa brothers",
    nameAr: "بنو موسى بن شاكر",
    latin: "—",
    years: "9th century CE",
    yearsAr: "القرن الثالث الهجري",
    place: "Baghdad — the House of Wisdom",
    placeAr: "بغداد — بيت الحكمة",
    headline: "Three brothers who wrote a book of a hundred machines, and some of them could control themselves.",
    headlineAr: "ثلاثة إخوةٍ كتبوا كتابًا في مئة آلة، وبعضها يتحكّم في نفسه.",
    detail: "Muhammad, Ahmad and al-Hasan, the sons of Musa ibn Shakir, wrote Kitab al-Hiyal, the Book of Clever Devices. It describes about a hundred of them: fountains that change their shape, cups that fill themselves up to a line and stop, a lamp that pushes out its own wick, and valves that turn the water by themselves. In some of them the machine notices its own state and answers to it. That is the idea behind every machine that controls itself.\n\nThey worked in mathematics too, on the size of a ball and on dividing an angle into three. And they paid translators from their own money, and sent people to look for Greek books and bring them to Baghdad.",
    detailAr: "كتب محمد وأحمد والحسن، أبناء موسى بن شاكر، «كتاب الحيل»، أي الآلات الذكيّة. وفيه نحو مئة آلة: نوافير يتغيّر شكلها، وأكوابٌ تمتلئ وحدها إلى حدٍّ ثم تقف، ومصباحٌ يُخرج فتيله بنفسه، وصمّاماتٌ تحوّل الماء وحدها. وفي بعضها تنتبه الآلة إلى حالها وتتصرّف بحسبه. وهذه هي الفكرة وراء كلّ آلةٍ تتحكّم في نفسها.\n\nوعملوا في الرياضيات أيضًا، في حجم الكرة وفي قسمة الزاوية ثلاثة أقسام. ودفعوا للمترجمين من مالهم، وأرسلوا من يبحث عن الكتب اليونانية ويأتي بها إلى بغداد.",
    works: [
      { t: "Kitab al-Hiyal", tAr: "كتاب الحيل", d: "About a hundred clever machines.", dAr: "نحو مئة آلةٍ ذكيّة." }
    ],
    after: "Al-Jazari learned from their book. In Europe, the idea of a machine that corrects itself was found again at the time of the industrial revolution.",
    afterAr: "تعلّم الجزري من كتابهم. وفي أوروبا وُجدت فكرة الآلة التي تصحّح نفسها من جديدٍ في زمن الثورة الصناعية.",
    plain: "Three brothers wrote a book of a hundred machines. Some of them corrected themselves, and that is the idea behind automatic control.",
    plainAr: "ثلاثة إخوةٍ كتبوا كتابًا في مئة آلة. وبعضها كان يصحّح نفسه، وهذه هي فكرة التحكّم الآليّ.",
    today: ["Automatic control: a machine that corrects itself without anyone touching it.", "The idea behind the thermostat, and the float that stops the water when the tank is full."],
    todayAr: ["التحكّمُ الآليّ: آلةٌ تصحّح نفسها من غير أن يلمسها أحد.", "الفكرةُ التي وراء منظّم الحرارة، ووراء العوّامة التي توقف الماء إذا امتلأ الخزّان."],
    strength: "Documented — their own surviving work",
    strengthAr: "موثّق — بكتابهم الباقي",
    keys: ["banu musa","hiyal","machines","automatic","control","baghdad","بنو موسى","الحيل","الآلات","التحكم","بغداد","بيت الحكمة"]
  },
  {
    id: "g-ibn-firnas",
    cat: "engineering",
    name: "Abbas ibn Firnas",
    nameAr: "عبّاس بن فرناس",
    latin: "—",
    years: "810–887 CE",
    yearsAr: "١٩٤–٢٧٤ هـ",
    place: "Cordoba, al-Andalus",
    placeAr: "قرطبة بالأندلس",
    headline: "He tried to fly with wings in Cordoba. This story needs care: how do we know it?",
    headlineAr: "حاول أن يطير بجناحين في قرطبة. وهذه القصّة تحتاج إلى حذر: كيف عرفناها؟",
    detail: "Ibn Firnas was a poet and an astronomer who made instruments. It is well recorded that he had a room in his house that looked like the sky, that he worked on cutting crystal, and that he made a water clock.\n\nThe famous story is the flight. He covered himself with feathers, put on two wings, jumped from a high place and glided some distance. He was hurt when he came down, because he had not made himself a tail. We must say plainly where this comes from. Al-Maqqari, a historian of the seventeenth century, copied it from older writers, together with a line of poetry about it by a man of Ibn Firnas's own time. We do not have a book from that time that tells it. So it is told in the histories; it is not proved from his own days. It may well be true. But the honest label should be on it, and the rest of this page is strong enough that we lose nothing by saying so.",
    detailAr: "كان ابن فرناس شاعرًا وعالم فلكٍ وصانع أدوات. ومن الثابت عنه أنه كانت له في بيته غرفةٌ تشبه السماء، وأنه عمل في قطع البلّور، وصنع ساعةً تعمل بالماء.\n\nوالقصّة المشهورة هي الطيران. كسا نفسه بالريش، ولبس جناحين، وقفز من مكانٍ عالٍ فطار مسافة. وأُصيب حين نزل، لأنه لم يصنع لنفسه ذيلًا. ويجب أن نقول صراحةً من أين جاء هذا. فقد نقله المقّري، وهو مؤرّخٌ من القرن الحادي عشر الهجري (السابع عشر الميلادي)، عن كُتّابٍ أقدم منه، ومعه بيتُ شعرٍ في ذلك لرجلٍ من زمن ابن فرناس. وليس عندنا كتابٌ من ذلك الزمن يحكيها. فهي إذن قصّةٌ في كتب التاريخ، لا شيءٌ ثابتٌ من أيّامه. وقد تكون صحيحة. لكنّ الأمانة أن يُكتب عليها وصفها الصحيح، وباقي هذه الصفحة قويٌّ بحيث لا نخسر شيئًا إذا قلنا ذلك.",
    works: [
      { t: "\u2014", tAr: "\u2014", d: "No book of his has come down to us; we know him from what others wrote.", dAr: "لم يصلنا له كتاب، وإنما نعرفه ممّا كتبه غيره." }
    ],
    after: "A bridge in Cordoba and a crater on the moon have his name, and there is a statue of him near Baghdad's airport.",
    afterAr: "يحمل اسمه جسرٌ في قرطبة وفُوَّهةٌ على القمر، وله تمثالٌ قرب مطار بغداد.",
    plain: "He tried to fly with wings in Cordoba. This card says plainly which parts of the story we can prove and which we cannot.",
    plainAr: "حاول أن يطير بجناحين في قرطبة. وهذه البطاقة تقول صراحةً ما الذي نستطيع إثباته من القصّة وما الذي لا نستطيع.",
    worksIcon: "🕊️",
    worksHead: "What he attempted",
    worksHeadAr: "ما حاول",
    today: ["A crater on the far side of the Moon carries his name.", "What people remember is that he tried."],
    todayAr: ["فُوّهةٌ في الجانب البعيد من القمر تحمل اسمه.", "والذي يذكره الناس أنه حاول."],
    strength: "Reported in the histories — the flight account comes from al-Maqqari in the 17th century quoting earlier writers, not from a surviving contemporary source",
    strengthAr: "مرويٌّ في كتب التاريخ — خبر الطيران عند المقّري في القرن الحادي عشر الهجري (السابع عشر الميلادي) نقلًا عمّن قبله، لا من مصدرٍ معاصرٍ باقٍ",
    keys: ["ibn firnas","flight","flying","cordoba","glider","wings","ابن فرناس","الطيران","قرطبة","الجناحان","الأندلس"]
  },
  {
    id: "g-taqi-ad-din",
    cat: "engineering",
    name: "Taqi ad-Din Muhammad ibn Ma'ruf",
    nameAr: "تقيّ الدين محمد بن معروف",
    latin: "—",
    years: "1526–1585 CE",
    yearsAr: "٩٣٢–٩٩٣ هـ",
    place: "Damascus, Cairo and Istanbul",
    placeAr: "دمشق والقاهرة وإسطنبول",
    headline: "In the sixteenth century he described a wheel turned by steam, and a pump with six cylinders.",
    headlineAr: "وصف في القرن السادس عشر عجلةً يديرها البخار، ومضخّةً بستّ أسطوانات.",
    detail: "In his book on machines, Taqi ad-Din describes a pot of boiling water whose steam blows on a wheel with blades and turns it. The wheel turns the spit on which meat is roasted. That is a small steam turbine doing useful work. The same book describes a pump with six cylinders cut in one block and driven by a water wheel.\n\nIn 1577 he also built the observatory of Istanbul, and he wrote about light and about mechanical clocks. The observatory was pulled down in 1580, only three years later, in a quarrel about reading the future in the stars. It is worth thinking about this loss: no enemy came from outside to do it.",
    detailAr: "وصف تقيّ الدين في كتابه «الطرق السنيّة في الآلات الروحانية» وعاءً من ماءٍ يغلي، ينفخ بخاره على عجلةٍ لها ريشٌ فيديرها. والعجلة تدير السيخ الذي يُشوى عليه اللحم. فهذه تُوربينةٌ بخاريةٌ صغيرةٌ تعمل عملًا نافعًا. وفي الكتاب نفسه مضخّةٌ بستّ أسطواناتٍ في كتلةٍ واحدةٍ تديرها ساقيةُ ماء.\n\nوبنى أيضًا مرصد إسطنبول سنة ٩٨٥هـ (١٥٧٧م)، وكتب في الضوء وفي الساعات الميكانيكية. وهُدم المرصد سنة ٩٨٨هـ (١٥٨٠م)، بعد ثلاث سنين فقط، في خلافٍ حول قراءة المستقبل في النجوم. وتستحقّ هذه الخسارة أن نفكّر فيها: فلم يأتِ عدوٌّ من الخارج ليهدمه.",
    works: [
      { t: "At-Turuq as-Saniyyah", tAr: "الطرق السنيّة في الآلات الروحانية", d: "The wheel turned by steam and the pump with six cylinders.", dAr: "العجلةُ التي يديرها البخار، والمضخّةُ ذات الأسطوانات الستّ." },
      { t: "Sidrat Muntaha al-Afkar", tAr: "سدرة منتهى الأفكار", d: "What was observed at the Istanbul observatory.", dAr: "ما رُصد في مرصد إسطنبول." }
    ],
    after: "In most histories, steam power begins with Savery and Newcomen, about a hundred and fifty years after his book.",
    afterAr: "وفي أكثر كتب التاريخ تبدأ قوّة البخار بسافري ونيوكومن، بعد كتابه بنحو مئةٍ وخمسين سنة.",
    plain: "He described steam turning a wheel to roast meat, and a pump with six cylinders, in the sixteenth century.",
    plainAr: "وصف بخارًا يدير عجلةً لشواء اللحم، ومضخّةً بستّ أسطوانات، في القرن السادس عشر.",
    today: ["The idea of the steam turbine: steam that turns a wheel. Most power stations still work this way.", "The pump with several cylinders."],
    todayAr: ["فكرةُ التوربينة البخارية: بخارٌ يدير عجلة. وما زالت أكثر محطّات الكهرباء تعمل هكذا.", "المضخّةُ ذاتُ الأسطوانات الكثيرة."],
    strength: "Documented — his own surviving works",
    strengthAr: "موثّق — بكتبه الباقية",
    keys: ["taqi ad-din","steam","turbine","pump","istanbul","observatory","clock","تقي الدين","البخار","العنفة","المضخة","إسطنبول","المرصد","الساعة"]
  },

  /* ================= THE EARTH, MAPS & TRAVEL ================= */
  {
    id: "g-idrisi",
    cat: "earth",
    name: "Muhammad al-Idrisi",
    nameAr: "محمد الإدريسي",
    latin: "Dreses",
    years: "1100–1165 CE",
    yearsAr: "٤٩٣–٥٦٠ هـ",
    place: "Ceuta, Cordoba and Palermo",
    placeAr: "سبتة وقرطبة وبلرم",
    headline: "For the next three hundred years, nobody made a better map of the world than his.",
    headlineAr: "لم يرسم أحدٌ خريطةً للعالم أدقّ من خريطته في الثلاثمئة سنة التالية.",
    detail: "Al-Idrisi worked for Roger II, the king of Sicily. For fifteen years he collected reports, questioned travellers, and sent men to look when something could not be confirmed. The result was the book Nuzhat al-Mushtaq, known in Europe as the Book of Roger: a map of the world, seventy maps of its parts, and a text that describes them. The big map was also cut into a disc of silver that weighed hundreds of pounds.\n\nIt shows where the Nile begins, long before Europeans got there. It even shows the shape of Europe better than anything Europe had. Like most Muslim maps of the time, it has south at the top. Turn it over, and you will be surprised how well you know the coasts.",
    detailAr: "عمل الإدريسي عند روجر الثاني ملك صقلّية. وظلّ خمس عشرة سنةً يجمع الأخبار، ويسأل المسافرين، ويرسل رجالًا لينظروا بأنفسهم إذا لم يتأكّد من شيء. فكان كتاب «نزهة المشتاق في اختراق الآفاق»، ويُعرف في أوروبا بكتاب روجر: خريطةٌ للعالم، وسبعون خريطةً لأجزائه، وكلامٌ يصفها. ونُقشت الخريطة الكبيرة أيضًا على قرصٍ من الفضّة يزن مئات الأرطال.\n\nوفيها من أين يبدأ النيل، قبل أن يصل الأوروبيون إلى هناك بزمنٍ طويل. بل فيها شكل أوروبا أحسن من كلّ ما كان عند أوروبا. وهي كأكثر خرائط المسلمين حينها، والجنوبُ في أعلاها. فاقلبها، وستتعجّب كم تعرف سواحلها.",
    works: [
      { t: "Nuzhat al-Mushtaq", tAr: "نزهة المشتاق في اختراق الآفاق", d: "The map of the world, and the book that describes it.", dAr: "خريطةُ العالم، والكتابُ الذي يصفها." }
    ],
    after: "Mapmakers copied it for centuries. The silver disc was lost when the palace was looted. The book is still here.",
    afterAr: "ظلّ رسّامو الخرائط ينقلون عنها قرونًا. وضاع القرص الفضّي حين نُهب القصر. وبقي الكتاب.",
    plain: "He drew the best map of the world that anyone had for three hundred years.",
    plainAr: "رسم أحسن خريطةٍ للعالم كانت عند الناس ثلاثمئة سنة.",
    today: ["A map made from the reports of many travellers, compared with each other, and not from one man's guess."],
    todayAr: ["خريطةٌ من أخبار مسافرين كثيرين قُورن بعضها ببعض، لا من تخمين رجلٍ واحد."],
    strength: "Documented — the book and its maps survive",
    strengthAr: "موثّق — الكتاب وخرائطه باقية",
    keys: ["idrisi","map","geography","world map","sicily","nile","الإدريسي","الخريطة","الجغرافيا","نزهة المشتاق","صقلية","النيل"]
  },
  {
    id: "g-ibn-battuta",
    cat: "earth",
    name: "Ibn Battuta",
    nameAr: "ابن بطّوطة",
    latin: "—",
    years: "1304–1369 CE",
    yearsAr: "٧٠٣–٧٧٠ هـ",
    place: "Tangier — and about forty countries",
    placeAr: "طنجة — ونحو أربعين بلدًا",
    headline: "He travelled about 117,000 km in twenty-nine years, much farther than Marco Polo.",
    headlineAr: "سافر نحو ١١٧ ألف كيلومترٍ في تسعٍ وعشرين سنة، أبعد بكثيرٍ من ماركو بولو.",
    detail: "He left Tangier at twenty-one to go on Hajj, and he did not settle down again for almost thirty years. He saw Egypt, Syria, Arabia, East Africa, Turkey, southern Russia, Central Asia and India, where he was a judge for years. He saw the Maldives, Sri Lanka, Bengal, Sumatra and China. Then he crossed the Sahara to the kingdom of Mali. When he came home, he told it all to a writer, and that is his book, the Rihla.\n\nHis book is so useful because he was a scholar of Islamic law. So he noticed how people lived: what they ate, how they married, how the markets, the courts and the hospitals worked. Much of what we know about Mali in the fourteenth century comes from him.",
    detailAr: "خرج من طنجة وهو ابن إحدى وعشرين سنةً يريد الحجّ، فلم يستقرّ بعدها نحو ثلاثين سنة. فرأى مصر والشام وجزيرة العرب وشرق إفريقيا وتركيا وجنوب روسيا وآسيا الوسطى والهند، وكان قاضيًا فيها سنين. ورأى المالديف وسريلانكا والبنغال وسومطرة والصين. ثم عبر الصحراء إلى مملكة مالي. ولمّا رجع حكى ذلك كلَّه لكاتب، وهذا هو كتابه «الرحلة».\n\nوكتابه نافعٌ جدًّا لأنه كان فقيهًا. فانتبه إلى كيف يعيش الناس: ماذا يأكلون، وكيف يتزوّجون، وكيف تعمل الأسواق والمحاكم والمستشفيات. وكثيرٌ ممّا نعرفه عن مالي في القرن الثامن الهجري (الرابع عشر الميلادي) جاء منه.",
    works: [
      { t: "Tuhfat an-Nuzzar (the Rihla)", tAr: "تحفة النظّار في غرائب الأمصار — الرحلة", d: "What he saw in twenty-nine years of travel.", dAr: "ما رآه في تسعٍ وعشرين سنةً من السفر." }
    ],
    after: "In the West everyone knows the name of Marco Polo. Few know Ibn Battuta, who went much farther and described more places.",
    afterAr: "كلُّ الناس في الغرب يعرفون اسم ماركو بولو. وقليلٌ منهم يعرف ابن بطّوطة، وقد سافر أبعد منه بكثيرٍ ووصف أماكن أكثر.",
    plain: "He travelled about 117,000 km over twenty-nine years, much farther than Marco Polo.",
    plainAr: "سافر نحو مئةٍ وسبعة عشر ألف كيلومترٍ في تسعٍ وعشرين سنة، أبعد بكثيرٍ من ماركو بولو.",
    today: ["Travel writing: telling others honestly what you saw.", "What an eyewitness saw in Africa and Asia in the fourteenth century; historians still use it."],
    todayAr: ["أدبُ الرحلات: أن تحكي للناس بأمانةٍ ما رأيت.", "ما رآه شاهدُ عيانٍ في إفريقيا وآسيا في القرن الرابع عشر، وما زال المؤرّخون يرجعون إليه."],
    strength: "Documented — the Rihla survives; some individual episodes are questioned by historians and that is normal for any travel account",
    strengthAr: "موثّق — «الرحلة» باقية؛ وبعض أخبارها المفردة موضع نظرٍ عند المؤرّخين، وهذا معتادٌ في كتب الرحلات",
    keys: ["ibn battuta","travel","rihla","mali","china","india","marco polo","ابن بطوطة","الرحلة","السفر","مالي","الصين","الهند"]
  },

  /* ================= HISTORY & SOCIETY ================= */
  {
    id: "g-ibn-khaldun",
    cat: "society",
    name: "Ibn Khaldun",
    nameAr: "ابن خلدون",
    latin: "—",
    years: "1332–1406 CE",
    yearsAr: "٧٣٢–٨٠٨ هـ",
    place: "Tunis, Fez, Granada, Cairo",
    placeAr: "تونس وفاس وغرناطة والقاهرة",
    headline: "He began the study of society itself, and explained how a civilisation falls.",
    headlineAr: "بدأ علم المجتمع نفسه، وشرح كيف تسقط الحضارة.",
    detail: "At the beginning of the Muqaddimah he says that history had been written as a list of events, and that something was missing: why do these things happen to a society? Why do states rise, why do they grow stiff, and why do they fall? He gave this study a name, ilm al-umran, and said plainly that it was new. He was right.\n\nHis main idea is asabiyyah: the bond that makes a group stand together. A people who live a hard life and stand together win power. Power brings comfort. Comfort brings luxury. Luxury melts the bond that had won them the power. Then the state pays others to fight for it, and takes more taxes from its people to pay them. In the end it falls to another group that still has the bond which it has lost. He said that this takes three or four generations.\n\nRead it with our own history in mind and it is not comfortable, because it describes something we have lived through. He also wrote that when taxes are too heavy people stop working and the state gets less, and that light taxes bring in more. In the twentieth century this idea was discovered again and was given another man's name.",
    detailAr: "يقول في أوّل «المقدّمة» إنّ التاريخ كان يُكتب على أنه قائمة أحداث، وإنّ شيئًا كان ينقصه: لماذا تحدث هذه الأشياء لمجتمعٍ ما؟ ولماذا تقوم الدول، ولماذا تجمد، ولماذا تسقط؟ وسمّى هذا العلم «علم العمران»، وقال صراحةً إنه جديد. وكان على حقّ.\n\nوفكرته الكبرى هي «العصبيّة»: الرباط الذي يجعل الجماعة تقف معًا. فالقوم الذين يعيشون حياةً صعبةً ويقفون معًا يصلون إلى الحكم. والحكم يجلب الراحة. والراحة تجلب الترف. والترف يذيب الرباط الذي وصلوا به إلى الحكم. فتدفع الدولة لغيرها ليقاتل عنها، وتأخذ من الناس ضرائب أكثر لتدفع لهم. وفي النهاية تسقط في يد جماعةٍ أخرى ما زال عندها الرباط الذي فقدته. وقال إنّ هذا يستغرق ثلاثة أجيالٍ أو أربعة.\n\nواقرأ هذا وتاريخُنا في ذهنك، فلن ترتاح، لأنه يصف شيئًا عشناه. وكتب أيضًا أنّ الضرائب إذا ثقلت توقّف الناس عن العمل فقلّ ما تأخذه الدولة، وأنّ الضرائب الخفيفة تجلب أكثر. وفي القرن العشرين اكتُشفت هذه الفكرة من جديد، وسُمّيت باسم رجلٍ آخر.",
    works: [
      { t: "Al-Muqaddimah", tAr: "المقدّمة", d: "How societies work, and why states rise and fall.", dAr: "كيف تعمل المجتمعات، ولماذا تقوم الدول وتسقط." },
      { t: "Kitab al-Ibar", tAr: "كتاب العبر", d: "The big history of the world for which the Muqaddimah is the introduction.", dAr: "كتابُ التاريخ الكبير الذي كانت «المقدّمة» مقدّمةً له." }
    ],
    after: "The historian Arnold Toynbee called it the greatest work of its kind that any mind has created in any time or place. Today universities teach him as one of the founders of sociology and economics, six centuries after he wrote, and mostly outside the Muslim world.",
    afterAr: "قال المؤرّخ أرنولد توينبي إنه أعظم عملٍ من نوعه أنتجه عقلٌ في أيّ زمانٍ ومكان. وتدرّسه الجامعات اليوم على أنه من مؤسّسي علم الاجتماع والاقتصاد، بعد أن كتب بستّة قرون، وأكثر ذلك في غير بلاد المسلمين.",
    plain: "He began the study of how societies rise and fall. The science of society starts with him.",
    plainAr: "بدأ دراسة كيف تقوم المجتمعات وكيف تسقط. وعلم الاجتماع يبدأ منه.",
    today: ["Sociology and economics as subjects you can study.", "The rule that a tax which is too high brings in less, not more.", "<em>Asabiyyah</em>, the bond of a group. The word is still used as he used it."],
    todayAr: ["أن يكون المجتمع والاقتصاد علمين يُدرَسان.", "القاعدةُ أنّ الضريبة إذا زادت عن الحدّ جلبت أقلّ لا أكثر.", "<em>العصبيّة</em>، أي رباط الجماعة. وما زالت الكلمة تُستعمل كما استعملها."],
    strength: "Documented — his own surviving work",
    strengthAr: "موثّق — بكتابه الباقي",
    keys: ["ibn khaldun","muqaddimah","sociology","asabiyyah","civilisation","decline","economics","tax","ابن خلدون","المقدمة","علم الاجتماع","العصبية","العمران","سقوط الحضارة","الاقتصاد","الجباية"]
  },

  /* ================= WHAT WAS BUILT ================= */
  {
    id: "g-qarawiyyin",
    cat: "institutions",
    name: "Fatima al-Fihri and al-Qarawiyyin",
    nameAr: "فاطمة الفهرية وجامع القرويين",
    latin: "—",
    years: "founded 245 AH / 859 CE",
    yearsAr: "أُسّس سنة ٢٤٥ هـ",
    place: "Fez, Morocco",
    placeAr: "فاس بالمغرب",
    headline: "A Muslim woman founded what is counted as the oldest university in the world that still gives degrees.",
    headlineAr: "امرأةٌ مسلمةٌ أسّست ما يُعدّ أقدم جامعةٍ في العالم ما زالت تمنح الشهادات.",
    detail: "Fatima al-Fihri inherited money from her father, and she spent it on a great mosque in Fez in 859. People began to teach in it, and teaching has gone on there ever since. UNESCO and the Guinness Book of Records call al-Qarawiyyin the oldest place of learning in the world that is still open and gives degrees. For the sake of honesty: the story of how it was founded comes from a history written more than four hundred years later, and historians do not agree on the year from which it should be called a university.\n\nHer sister Maryam founded the mosque of al-Andalus in the same city. Think about it: at the beginning of this place stands a woman, in a Muslim city, about two hundred years before Bologna and Oxford. Ibn Khaldun taught and studied in Fez, and so did scholars from Muslim Spain whose books later went into Europe.",
    detailAr: "ورثت فاطمة الفهرية مالًا من أبيها، فأنفقته على مسجدٍ كبيرٍ في فاس سنة ٢٤٥هـ (٨٥٩م). وبدأ الناس يدرّسون فيه، ولم يتوقّف التعليم هناك منذ ذلك الوقت. وتسمّي اليونسكو وموسوعة غينيس القرويّين أقدمَ مكانٍ للعلم في العالم ما زال مفتوحًا ويمنح الشهادات. وللأمانة: قصّة تأسيسه جاءت من كتاب تاريخٍ كُتب بعدها بأكثر من أربعمئة سنة، والمؤرّخون لا يتّفقون على السنة التي يصحّ أن يُسمّى فيها جامعة.\n\nوأسّست أختها مريم جامع الأندلس في المدينة نفسها. ففكّر في هذا: في بداية هذا المكان تقف امرأة، في مدينةٍ مسلمة، قبل بولونيا وأكسفورد بنحو مئتَي سنة. وقد درّس ابن خلدون ودرس في فاس، ومثله علماء من الأندلس عبرت كتبهم بعد ذلك إلى أوروبا.",
    works: [
      { t: "Al-Qarawiyyin", tAr: "جامع القرويين", d: "Founded in 859, and teaching ever since.", dAr: "أُسّس سنة ٢٤٥هـ، والتعليم فيه إلى اليوم." }
    ],
    after: "Books about the history of the university usually begin with Bologna, in 1088.",
    afterAr: "وتبدأ كتب تاريخ الجامعات عادةً ببولونيا، سنة ١٠٨٨م.",
    plain: "The oldest university in the world that still gives degrees, as UNESCO and Guinness count it, began with a Muslim woman.",
    plainAr: "أقدم جامعةٍ في العالم ما زالت تمنح الشهادات، كما تعدّها اليونسكو وغينيس، بدأت بامرأةٍ مسلمة.",
    worksIcon: "🏛️",
    worksHead: "What she built",
    worksHeadAr: "ما بَنَت",
    today: ["Al-Qarawiyyin in Fez: open, teaching, and older than any university in Europe.", "The idea of a certificate from a teacher that says you may teach: the <em>ijazah</em>."],
    todayAr: ["القرويّون في فاس: مفتوحٌ، ويُدرَّس فيه، وأقدم من كلّ جامعةٍ في أوروبا.", "فكرةُ أن يعطيك أستاذُك شهادةً بأنك تستطيع أن تُعلّم: <em>الإجازة</em>."],
    strength: "Documented — the institution stands and teaches; the UNESCO and Guinness recognitions are on record",
    strengthAr: "موثّق — المؤسسة قائمةٌ يُدرَّس فيها، وإقرار اليونسكو وغينيس مسجَّل",
    keys: ["qarawiyyin","fatima al-fihri","university","fez","women","education","القرويين","فاطمة الفهرية","الجامعة","فاس","المرأة","التعليم"]
  },
  {
    id: "g-bimaristan",
    cat: "institutions",
    name: "The bimaristan — the hospital as we know it",
    nameAr: "البيمارستان — المستشفى كما نعرفه",
    latin: "—",
    years: "from the 8th century CE onward",
    yearsAr: "من القرن الثاني الهجري فصاعدًا",
    place: "Baghdad, Damascus, Cairo, Cordoba",
    placeAr: "بغداد ودمشق والقاهرة وقرطبة",
    headline: "Free treatment for everyone, separate rooms for each illness, written notes, students, and an exam before a doctor could work.",
    headlineAr: "علاجٌ مجّانيٌّ للجميع، وقسمٌ لكلّ مرض، وملاحظاتٌ مكتوبة، وطلّاب، وامتحانٌ قبل أن يعمل الطبيب.",
    detail: "The bimaristan was not a place where the sick were kept until they died. It had separate rooms for each kind of illness, a pharmacy, doctors who took turns, students who learned at the bedside, and written notes on the patients. Most surprising of all, it was free for everyone: Muslim or not, rich or poor. The money came from waqf, property that people had given for good, for the sake of Allah. Ahmad ibn Tulun's hospital in Cairo, built in 872, took no money, and it kept the patient's clothes and valuables safe until he went home.\n\nDoctors were examined too. In Baghdad in 931 a patient died because of a doctor's mistake. The caliph al-Muqtadir ordered that everyone who treated people must take an exam, and the chief doctor, Sinan ibn Thabit, examined about 860 of them. That is a licence to practise medicine, in the tenth century.\n\nHere you see most clearly where it came from. To treat whoever comes, for nothing, from money given for good: that is not an idea of science. It is an idea of religion.",
    detailAr: "لم يكن البيمارستان مكانًا يُترك فيه المرضى حتى يموتوا. كان فيه قسمٌ لكلّ نوعٍ من المرض، وصيدليّة، وأطبّاء يتناوبون، وطلّابٌ يتعلّمون عند سرير المريض، وملاحظاتٌ مكتوبةٌ عن المرضى. والأعجب من هذا كلّه أنه كان مجّانًا للجميع: المسلم وغير المسلم، والغنيّ والفقير. وكان المال من الوقف، أي أملاكٌ أعطاها الناس للخير لوجه الله. ومستشفى أحمد بن طولون بالقاهرة، المبنيّ سنة ٢٥٩هـ (٨٧٢م)، لم يكن يأخذ مالًا، وكان يحفظ ثياب المريض وأشياءه حتى يرجع إلى بيته.\n\nوكان الأطبّاء يُمتحنون أيضًا. ففي بغداد سنة ٣١٩هـ (٩٣١م) مات مريضٌ بخطأ طبيب. فأمر الخليفة المقتدر بأن يُمتحن كلُّ من يعالج الناس، فامتحن رئيس الأطبّاء سنان بن ثابت نحو ثمانمئةٍ وستّين منهم. وهذه رخصةٌ لمزاولة الطبّ، في القرن الرابع الهجري.\n\nوهنا ترى أوضح ما يكون من أين جاء هذا. أن تعالج كلَّ من يأتي بلا مقابل، من مالٍ أُعطي للخير: هذه ليست فكرةً من العلم، بل فكرةٌ من الدين.",
    works: [
      { t: "The waqf system", tAr: "نظام الوقف", d: "The waqf that paid for it, one generation after another.", dAr: "الوقف الذي أنفق عليه، جيلًا بعد جيل." }
    ],
    after: "In Europe, hospitals of this kind appear after people there had met the Muslim world in Sicily, in Spain and in Syria.",
    afterAr: "وفي أوروبا ظهرت المستشفيات من هذا النوع بعد أن عرف أهلُها بلاد المسلمين في صقلّية والأندلس والشام.",
    plain: "Free treatment for whoever came, a room for each illness, written notes, students beside the doctors, and an exam before a doctor could work. That is the hospital of today, a thousand years ago.",
    plainAr: "علاجٌ مجّانيٌّ لكلّ من يأتي، وقسمٌ لكلّ مرض، وملاحظاتٌ مكتوبة، وطلّابٌ مع الأطبّاء، وامتحانٌ قبل أن يعمل الطبيب. هذا مستشفى اليوم، قبل ألف سنة.",
    worksIcon: "🏛️",
    worksHead: "What was built",
    worksHeadAr: "ما أُقيم",
    today: ["Free treatment, whoever walks in.", "A separate section for each kind of illness.", "Written notes on each patient, and an exam before a doctor may work."],
    todayAr: ["علاجٌ مجّانيٌّ لكلّ من يدخل.", "قسمٌ منفصلٌ لكلّ نوعٍ من المرض.", "ملاحظاتٌ مكتوبةٌ عن كلّ مريض، وامتحانٌ قبل أن يُسمح للطبيب بالعمل."],
    strength: "Documented — the buildings survive in Damascus and Cairo, along with their endowment deeds and the chronicles recording the 931 examination",
    strengthAr: "موثّق — الأبنية قائمةٌ في دمشق والقاهرة، ومعها وثائق أوقافها، والتواريخ المسجِّلة لامتحان سنة ٣١٩هـ",
    keys: ["hospital","bimaristan","waqf","free treatment","licensing","pharmacy","medicine","البيمارستان","المستشفى","الوقف","العلاج المجاني","الترخيص","الصيدلة","الطب"]
  },
  {
    id: "g-paper",
    cat: "institutions",
    name: "Paper — and what it did",
    nameAr: "الورق — وما صنعه",
    latin: "—",
    years: "from 134 AH / 751 CE",
    yearsAr: "من سنة ١٣٤ هـ",
    place: "Samarkand, then Baghdad, then Cordoba",
    placeAr: "سمرقند ثم بغداد ثم قرطبة",
    headline: "Muslims learned papermaking from China, made it in large quantities, and gave the world cheap books.",
    headlineAr: "تعلّم المسلمون صناعة الورق من الصين، وصنعوه بكمّياتٍ كبيرة، فأعطوا العالم الكتاب الرخيص.",
    detail: "Papermaking came to the Muslim world around the time of the battle of Talas, in 751. A few decades later, around 794, there was a paper mill in Baghdad. The Chinese made paper from the bark of trees; the Muslims made it from linen and hemp rags, and so it became cheap and could be made in large quantities. Then paper went west with them: to Damascus, Cairo, Fez, and Xativa in Muslim Spain, and from there into Europe.\n\nIt is hard to say how much this changed. Before paper, one book needed the skins of a whole herd of animals. With paper, there could be a whole street of booksellers. Baghdad had one, and so did Cordoba. The library of Cordoba under al-Hakam II is reported to have had hundreds of thousands of volumes, at a time when the largest libraries of Christian Europe had a few hundred. Everything else on this page stands on this. Without cheap paper, none of it would have been kept, or passed on, or translated.",
    detailAr: "وصلت صناعة الورق إلى بلاد المسلمين في زمن وقعة نهر طلاس، سنة ١٣٣هـ (٧٥١م). وبعدها بعشرات السنين، نحو سنة ١٧٨هـ (٧٩٤م)، كانت في بغداد مطحنة ورق. وكان الصينيون يصنعون الورق من لحاء الشجر، فصنعه المسلمون من خِرَق الكتّان والقنّب، فصار رخيصًا يُصنع بكمّياتٍ كبيرة. ثم سار الورق معهم غربًا: إلى دمشق والقاهرة وفاس وشاطبة بالأندلس، ومنها إلى أوروبا.\n\nومن الصعب أن نصف كم غيّر هذا. فقبل الورق كان الكتاب الواحد يحتاج إلى جلود قطيعٍ كامل. ومع الورق صار من الممكن أن يكون للكتب شارعٌ كامل. وكان لبغداد شارع، ولقرطبة مثله. ويُروى أنّ مكتبة قرطبة في عهد الحَكَم المستنصر كان فيها مئات الآلاف من المجلّدات، حين كان في أكبر مكتبات أوروبا النصرانية بضع مئات. وكلّ ما في هذه الصفحة قائمٌ على هذا. فلولا الورق الرخيص لما حُفظ منه شيء، ولا انتقل، ولا تُرجم.",
    works: [
      { t: "The paper mills", tAr: "مطاحن الورق", d: "Baghdad around 794, then the rest of the Muslim world, then Europe through Spain.", dAr: "بغداد نحو ١٧٨هـ، ثم في بلاد المسلمين، ثم إلى أوروبا عبر الأندلس." }
    ],
    after: "Printing began in Europe about six hundred years later. It was only worth doing because there was cheap paper, and the paper had come by this road.",
    afterAr: "وبدأت الطباعة في أوروبا بعد ذلك بنحو ستّمئة سنة. ولم تكن لتنفع لولا الورق الرخيص، وقد جاء الورق من هذا الطريق.",
    plain: "Muslims took paper from China and made it cheap. That is why books stopped being only for the rich.",
    plainAr: "أخذ المسلمون الورق من الصين وجعلوه رخيصًا. ولهذا لم يعد الكتاب للأغنياء وحدهم.",
    worksIcon: "🏭",
    worksHead: "What was built",
    worksHeadAr: "ما أُقيم",
    today: ["Cheap paper: the notebook, the book, the receipt in your pocket.", "The paper mill. With it, for the first time, people could make books in large numbers."],
    todayAr: ["الورقُ الرخيص: الدفترُ والكتابُ والإيصالُ الذي في جيبك.", "مطحنةُ الورق. وبها استطاع الناس لأوّل مرّةٍ أن يصنعوا الكتب بأعدادٍ كبيرة."],
    strength: "Documented — the mills, the trade and the transmission route are recorded in both Muslim and European sources; the exact size of the Cordoba library is reported in the histories and the figure varies between them",
    strengthAr: "موثّق — المطاحن والتجارة وطريق الانتقال مسجَّلةٌ في مصادر المسلمين وأوروبا؛ وأما عدد مكتبة قرطبة فمرويٌّ في كتب التاريخ ويختلف الرقم بينها",
    keys: ["paper","books","library","cordoba","baghdad","printing","talas","الورق","الكتب","المكتبة","قرطبة","بغداد","الطباعة","الورّاقين"]
  },

  /* ================= MORE MATHEMATICS ================= */
  {
    id: "g-uqlidisi",
    cat: "math",
    name: "Abu al-Hasan al-Uqlidisi",
    nameAr: "أبو الحسن الإقليدسي",
    latin: "—",
    years: "fl. c. 952 CE",
    yearsAr: "ازدهر نحو ٣٤١ هـ",
    place: "Damascus",
    placeAr: "دمشق",
    headline: "His book is the oldest we have that writes parts of a number the way we do: 0.5.",
    headlineAr: "كتابه أقدم كتابٍ عندنا يكتب أجزاء العدد كما نكتبها نحن: ٠٫٥.",
    detail: "The book of al-Uqlidisi, written in Damascus in 952, is the oldest one we still have that uses decimal fractions. This is the way of writing that lets you put a half as 0.5, and he made a small mark to show where the whole number ends. Every price, every measurement and every result in science is written like this today.\n\nHe did something else that sounds small. The Indian way of doing sums used a board covered with dust, and you wiped it as you went. He changed it so that it could be done with ink on paper. After that you could go back, read your steps and find the mistake. That is the difference between a sum that disappears and a sum that can be checked.",
    detailAr: "كتاب الإقليدسي، «الفصول في الحساب الهندي»، المكتوب بدمشق سنة ٣٤١هـ (٩٥٢م)، أقدم كتابٍ بقي عندنا يستعمل الكسور العشرية. وهي الكتابة التي تجعلك تكتب النصف ٠٫٥، وقد وضع علامةً صغيرةً تبيّن أين ينتهي العدد الصحيح. وكلُّ سعرٍ وكلُّ قياسٍ وكلُّ نتيجةٍ في العلم تُكتب اليوم هكذا.\n\nوفعل شيئًا آخر يبدو صغيرًا. فقد كانت الطريقة الهندية في الحساب على لوحٍ عليه تراب، تمسحه كلّما تقدّمت. فغيّرها لتُكتب بالحبر على الورق. وبعدها صار يمكنك أن ترجع وتقرأ خطواتك وتجد الخطأ. وهذا هو الفرق بين حسابٍ يختفي وحسابٍ يمكن أن يُراجَع.",
    works: [
      { t: "Kitab al-Fusul fi al-Hisab al-Hindi", tAr: "الفصول في الحساب الهندي", d: "The oldest book we have that uses decimal fractions.", dAr: "أقدم كتابٍ عندنا يستعمل الكسور العشرية." }
    ],
    after: "In Europe, decimal fractions are usually said to begin with Simon Stevin in 1585, more than six hundred years later.",
    afterAr: "وفي أوروبا يُقال عادةً إنّ الكسور العشرية بدأت بسيمون ستيفن سنة ١٥٨٥م، أي بعده بأكثر من ستّمئة سنة.",
    plain: "The point in 3.5: his is the oldest book we have that marks that place.",
    plainAr: "الفاصلة في ٣٫٥: كتابه أقدم كتابٍ عندنا يضع علامةً في هذا الموضع.",
    today: ["The <strong>decimal point</strong>, in every price and every measurement you read."],
    todayAr: ["<strong>الفاصلةُ العشريّة</strong>، في كلّ سعرٍ وكلّ قياسٍ تقرؤه."],
    strength: "Documented — his own surviving manuscript",
    strengthAr: "موثّق — بمخطوطه الباقي",
    keys: ["uqlidisi","decimal","fraction","arithmetic","decimal point","الإقليدسي","الكسور العشرية","الحساب","الفاصلة العشرية"]
  },
  {
    id: "g-karaji",
    cat: "math",
    name: "Al-Karaji and as-Samaw'al",
    nameAr: "الكرجي والسموأل",
    latin: "—",
    years: "c. 953–1029 and c. 1130–1180 CE",
    yearsAr: "نحو ٣٤٢–٤٢٠ و٥٢٥–٥٧٥ هـ",
    place: "Baghdad and Maragha",
    placeAr: "بغداد ومراغة",
    headline: "They freed algebra from drawings, and used an early form of a proof that mathematics still uses every day.",
    headlineAr: "حرّرا الجبر من الرسوم، واستعملا صورةً مبكّرةً من برهانٍ ما زالت الرياضيات تستعمله كلّ يوم.",
    detail: "Al-Khwarizmi still explained algebra with drawings: a square was a real square that you could draw. Al-Karaji let go of the drawing. For him the unknown was simply a quantity, and you work on it with rules. Algebra has been like this ever since. He taught how to add, subtract, multiply and divide whole expressions, not only numbers.\n\nAs-Samaw'al went further. He showed that if something is true for one case, it must be true for the next, and the next after that, and so for all of them. Today we call this proof by induction: like a row of dominoes, where each one pushes over the next. He also set out the triangle of numbers that Europe later named after Pascal.",
    detailAr: "كان الخوارزمي ما زال يشرح الجبر بالرسوم: فالمربّع مربّعٌ حقيقيٌّ يمكنك أن ترسمه. فترك الكرجي الرسم. فالمجهول عنده مقدارٌ فقط، وأنت تعمل عليه بقواعد. والجبر هكذا منذ ذلك الوقت. وعلّم كيف تجمع وتطرح وتضرب وتقسم عباراتٍ كاملة، لا أعدادًا فقط.\n\nومضى السموأل أبعد من ذلك. فبيّن أنّ الشيء إذا صحّ في حالةٍ وجب أن يصحّ في التي بعدها، ثم التي بعدها، وهكذا فيها كلّها. ونسمّي هذا اليوم البرهان بالاستقراء: كصفٍّ من قطع الدومينو، كلُّ قطعةٍ تدفع التي بعدها. ورتّب أيضًا مثلّث الأعداد الذي سمّته أوروبا بعد ذلك باسم باسكال.",
    works: [
      { t: "Al-Fakhri fi al-Jabr", tAr: "الفخري في الجبر", d: "Al-Karaji: algebra that works on quantities, not on drawings.", dAr: "الكرجي: جبرٌ يعمل على المقادير لا على الرسوم." },
      { t: "Al-Bahir fi al-Jabr", tAr: "الباهر في الجبر", d: "As-Samaw'al: proof by induction, and the triangle of numbers.", dAr: "السموأل: البرهان بالاستقراء، ومثلّث الأعداد." }
    ],
    after: "It is called Pascal's triangle. Pascal was born in 1623, more than four hundred and fifty years after as-Samaw'al set it out.",
    afterAr: "يُسمّى «مثلّث باسكال». وقد وُلد باسكال سنة ١٦٢٣م، بعد أن رتّبه السموأل بأكثر من أربعمئةٍ وخمسين سنة.",
    plain: "They separated algebra from drawing shapes, and used an early form of proof by induction, which is still one of the main tools of mathematics.",
    plainAr: "فصلا الجبر عن رسم الأشكال، واستعملا صورةً مبكّرةً من البرهان بالاستقراء، وهو إلى اليوم من أهمّ أدوات الرياضيات.",
    today: ["Proof by induction, which every student of mathematics learns.", "Algebra with rules and symbols, and not with drawings."],
    todayAr: ["البرهانُ بالاستقراء، ويتعلّمه كلُّ طالب رياضيّات.", "الجبرُ بالقواعد والرموز، لا بالرسوم."],
    strength: "Documented — both works survive",
    strengthAr: "موثّق — الكتابان باقيان",
    keys: ["karaji","samawal","algebra","induction","polynomial","binomial","pascal","الكرجي","السموأل","الجبر","الاستقراء","كثيرات الحدود","مثلث باسكال"]
  },
  {
    id: "g-thabit",
    cat: "math",
    name: "Thabit ibn Qurra",
    nameAr: "ثابت بن قُرّة",
    latin: "Thebit",
    years: "826–901 CE",
    yearsAr: "٢١١–٢٨٨ هـ",
    place: "Harran and Baghdad",
    placeAr: "حرّان وبغداد",
    headline: "One of the best minds of the House of Wisdom, and he was not a Muslim.",
    headlineAr: "من أحسن العقول في بيت الحكمة، ولم يكن مسلمًا.",
    detail: "Thabit ibn Qurra was a Sabian, a follower of an old religion, from the city of Harran. This card is here partly to say so. He translated Archimedes, Apollonius and Euclid into Arabic, corrected them, and went further than they did. There are pairs of numbers where each one is the sum of the divisors of the other; he found a general rule that makes such pairs. And he worked out the size of curved shapes by adding up very many thin slices, which is close to what we do today in calculus.\n\nThe caliph paid him and honoured him, and his name is on his work. This is what to take from him: people who are sure of themselves can learn from someone who does not agree with them. And this is the same civilisation that some people today imagine as closed and afraid.",
    detailAr: "كان ثابت بن قرّة صابئيًّا، على دينٍ قديم، من مدينة حرّان. وهذه البطاقة هنا لتقول ذلك أيضًا. نقل كتب أرخميدس وأبولونيوس وإقليدس إلى العربية، وصحّحها، وذهب أبعد منها. وهناك أزواجٌ من الأعداد يساوي كلٌّ منها مجموع قواسم الآخر، فوجد قاعدةً عامّةً تُخرج مثل هذه الأزواج. وحسب حجم الأشكال المنحنية بجمع شرائح رقيقةٍ كثيرةٍ جدًّا، وهذا قريبٌ ممّا نفعله اليوم في حساب التكامل.\n\nوكان الخليفة يدفع له ويكرمه، واسمه على عمله. وهذا ما نأخذه منه: أنّ الواثقين بأنفسهم يستطيعون أن يتعلّموا ممّن لا يوافقهم. وهي الحضارة نفسها التي يتخيّلها بعض الناس اليوم منغلقةً خائفة.",
    works: [
      { t: "On Amicable Numbers", tAr: "في الأعداد المتحابّة", d: "A general rule that makes such pairs of numbers.", dAr: "قاعدةٌ عامّةٌ تُخرج هذه الأزواج من الأعداد." },
      { t: "His translations", tAr: "ترجماته", d: "Archimedes, Apollonius and Euclid in Arabic. Some of these books survive only in his translation.", dAr: "أرخميدس وأبولونيوس وإقليدس بالعربية. وبعض هذه الكتب لم يبقَ إلا في ترجمته." }
    ],
    after: "To be honest about it: he was a Sabian and not a Muslim, and it would be wrong to count him among the Muslim scientists. He is on this page for another reason: he shows what it was like to work in that civilisation.",
    afterAr: "وللأمانة: كان صابئيًّا لا مسلمًا، ولا يصحّ أن نعدّه من علماء المسلمين. وهو في هذه الصفحة لسببٍ آخر: أنه يبيّن كيف كان العمل في تلك الحضارة.",
    plain: "One of the best minds in the House of Wisdom was not a Muslim. The page says so, and that is why he is here.",
    plainAr: "من أحسن العقول في بيت الحكمة رجلٌ لم يكن مسلمًا. والصفحة تقول ذلك، ولهذا وُضع هنا.",
    today: ["His rule about numbers, still taught under his name.", "Translations without which much of Greek mathematics would be lost."],
    todayAr: ["قاعدتُه في الأعداد، وما زالت تُدرَّس باسمه.", "ترجماتٌ لولاها لضاع كثيرٌ من رياضيّات اليونان."],
    strength: "Documented — his own surviving works and translations",
    strengthAr: "موثّق — بمصنّفاته وترجماته الباقية",
    keys: ["thabit","qurra","amicable numbers","translation","sabian","calculus","ثابت بن قرة","الأعداد المتحابة","الترجمة","الصابئة","بيت الحكمة"]
  },

  /* ================= MORE ASTRONOMY ================= */
  {
    id: "g-sufi",
    cat: "astronomy",
    name: "Abd ar-Rahman as-Sufi",
    nameAr: "عبد الرحمن الصوفي",
    latin: "Azophi",
    years: "903–986 CE",
    yearsAr: "٢٩١–٣٧٦ هـ",
    place: "Isfahan and Shiraz",
    placeAr: "أصفهان وشيراز",
    headline: "He wrote down the Andromeda galaxy almost a thousand years before anyone knew what a galaxy is.",
    headlineAr: "سجّل مجرّة المرأة المسلسلة قبل أن يعرف أحدٌ ما هي المجرّة بنحو ألف سنة.",
    detail: "In his Book of the Fixed Stars, as-Sufi went through Ptolemy's list of stars group by group. He looked for himself, and corrected how bright each star is and where it stands. He drew each group twice: once as you see it in the sky, and once as it looks on a globe. And he added the Arabic names that the people of the desert already used.\n\nIn the group called the Chained Woman he describes a “little cloud” that is not a star. This is the oldest record we know of the Andromeda galaxy, the nearest large galaxy to ours. He saw it with his eyes alone, more than six hundred years before the telescope. He also mentions white patches far in the south that cannot be seen from Iraq. They are thought to be the Clouds of Magellan, two small galaxies that cannot be seen from Europe at all.",
    detailAr: "مرّ الصوفي في «كتاب صور الكواكب الثابتة» على قائمة النجوم عند بطليموس، مجموعةً مجموعة. ونظر بنفسه، وصحّح كم يلمع كلُّ نجمٍ وأين مكانه. ورسم كلَّ مجموعةٍ مرّتين: مرّةً كما تراها في السماء، ومرّةً كما تظهر على كرة. وأضاف الأسماء العربية التي كان أهل البادية يستعملونها.\n\nوفي المجموعة التي تُسمّى المرأة المسلسلة يصف «سحابةً صغيرة» ليست نجمًا. وهذا أقدم ذكرٍ نعرفه لمجرّة المرأة المسلسلة (أندروميدا)، أقرب مجرّةٍ كبيرةٍ إلينا. وقد رآها بعينه فقط، قبل التلسكوب بأكثر من ستّمئة سنة. ويذكر أيضًا بقعًا بيضاء بعيدةً في الجنوب لا تُرى من العراق. ويُظنّ أنها سحابتا ماجلان، وهما مجرّتان صغيرتان لا تُريان من أوروبا أصلًا.",
    works: [
      { t: "Kitab Suwar al-Kawakib", tAr: "كتاب صور الكواكب الثابتة", d: "The list of stars, corrected, with drawings and the Arabic names.", dAr: "قائمةُ النجوم بعد تصحيحها، برسومها وأسمائها العربية." }
    ],
    after: "The “discovery” of Andromeda is usually given to Simon Marius, in 1612. A crater on the moon is named Azophi: the Latin form of the name again.",
    afterAr: "يُنسب «اكتشاف» أندروميدا عادةً إلى سيمون ماريوس سنة ١٦١٢م. وعلى القمر فُوَّهةٌ اسمها Azophi: وهي الصيغة اللاتينية مرّةً أخرى.",
    plain: "He wrote down the Andromeda galaxy almost a thousand years before anyone knew that galaxies exist.",
    plainAr: "سجّل مجرّة أندروميدا قبل أن يعرف أحدٌ أنّ المجرّات موجودةٌ بنحو ألف سنة.",
    today: ["Andromeda, the galaxy you can see with your own eyes on a dark night.", "Arabic star names that astronomers still use."],
    todayAr: ["مجرّةُ أندروميدا، وتراها بعينك في ليلةٍ مظلمة.", "أسماءُ نجومٍ عربيةٌ ما زال علماء الفلك يستعملونها."],
    strength: "Documented — his own illustrated work survives in many copies",
    strengthAr: "موثّق — كتابه المصوَّر باقٍ في نسخٍ كثيرة",
    keys: ["sufi","azophi","stars","andromeda","galaxy","constellation","catalogue","الصوفي","صور الكواكب","المرأة المسلسلة","المجرة","النجوم"]
  },
  {
    id: "g-farghani",
    cat: "astronomy",
    name: "Ahmad al-Farghani",
    nameAr: "أحمد الفرغاني",
    latin: "Alfraganus",
    years: "9th century CE",
    yearsAr: "القرن الثالث الهجري",
    place: "Farghana and Baghdad",
    placeAr: "فرغانة وبغداد",
    headline: "Europe learned astronomy from his book for more than four hundred years, and Columbus misread one of its numbers.",
    headlineAr: "تعلّمت أوروبا الفلك من كتابه أكثر من أربعمئة سنة، وأخطأ كولمبس في قراءة رقمٍ من أرقامه.",
    detail: "Al-Farghani wrote a clear book that explains the astronomy of Ptolemy without hard mathematics. He corrected several of Ptolemy's numbers, and gave the size of the earth and how far away the planets are. It was translated into Latin twice in the twelfth century, and European students learned from it. The poet Dante took the astronomy of his Divine Comedy from it.\n\nThere is a story here worth telling. Columbus wanted to know how far it is to Asia, and he took al-Farghani's figure for one degree of the earth. But al-Farghani had measured in Arabic miles, and Columbus read them as Roman miles, which are shorter. So he thought that the earth is about a quarter smaller than it really is. That is one of the reasons why he believed he could reach Asia by sailing west. A misread Muslim measurement helped to take Europe to America.",
    detailAr: "كتب الفرغاني كتابًا واضحًا هو «جوامع علم النجوم»، يشرح فلك بطليموس بلا رياضياتٍ صعبة. وصحّح أرقامًا لبطليموس، وذكر حجم الأرض وكم تبعد الكواكب. وتُرجم إلى اللاتينية مرّتين في القرن الثاني عشر، وتعلّم منه طلّاب أوروبا. وأخذ منه الشاعر دانتي ما في «الكوميديا الإلهية» من الفلك.\n\nوهنا قصّةٌ تستحقّ أن تُحكى. أراد كولمبس أن يعرف كم تبعد آسيا، فأخذ رقم الفرغاني لطول الدرجة الواحدة من الأرض. لكنّ الفرغاني قاسها بالميل العربيّ، فقرأها كولمبس بالميل الرومانيّ، وهو أقصر. فظنّ أنّ الأرض أصغر ممّا هي عليه بنحو الربع. وهذا من أسباب ظنّه أنه يصل إلى آسيا إذا أبحر غربًا. فقياسٌ إسلاميٌّ قُرئ خطأً ساعد على وصول أوروبا إلى أمريكا.",
    works: [
      { t: "Jawami' Ilm an-Nujum", tAr: "جوامع علم النجوم", d: "The book from which Europe learned astronomy, under the name Elementa Astronomica.", dAr: "الكتاب الذي تعلّمت منه أوروبا الفلك، باسم Elementa Astronomica." }
    ],
    after: "A crater on the moon is named Alfraganus after him.",
    afterAr: "وعلى القمر فُوَّهةٌ اسمها Alfraganus، على اسمه.",
    plain: "Europe learned astronomy from his book for more than four hundred years, and Columbus misread one of his numbers.",
    plainAr: "تعلّمت أوروبا الفلك من كتابه أكثر من أربعمئة سنة، وأخطأ كولمبس في قراءة رقمٍ من أرقامه.",
    today: ["The size of the earth and the distances in the sky, as Europe knew them for centuries."],
    todayAr: ["حجمُ الأرض والمسافاتُ في السماء، كما عرفتها أوروبا قرونًا."],
    strength: "Documented — his own work and the two Latin translations; the Columbus mile confusion is standard in the history of navigation",
    strengthAr: "موثّق — بكتابه وترجمتيه اللاتينيتين؛ والتباس الميل عند كولمبس مقرَّرٌ في تاريخ الملاحة",
    keys: ["farghani","alfraganus","astronomy","columbus","earth size","dante","الفرغاني","الفلك","كولمبس","حجم الأرض","دانتي"]
  },
  {
    id: "g-ibn-yunus",
    cat: "astronomy",
    name: "Ibn Yunus",
    nameAr: "ابن يونس المصري",
    latin: "—",
    years: "c. 950–1009 CE",
    yearsAr: "نحو ٣٣٩–٣٩٩ هـ",
    place: "Cairo",
    placeAr: "القاهرة",
    headline: "He watched the sky for thirty years, so carefully that astronomers used his notes eight hundred years later.",
    headlineAr: "راقب السماء ثلاثين سنة، بعنايةٍ جعلت الفلكيّين يستعملون ملاحظاته بعده بثمانمئة سنة.",
    detail: "Ibn Yunus watched the sky from Cairo for about thirty years and wrote the Hakimi Tables. They hold more than ten thousand positions of the sun. More important still, he wrote down each eclipse with its exact date and how it looked. Eight hundred years later, astronomers in Europe wanted to know whether the moon slowly changes its speed. For that they needed old and exact dates of eclipses, and they used his. What he wrote in Cairo around the year 1000 was still working for science in the nineteenth century.\n\nHe is also credited with a rule that turns a multiplication into an addition. Before logarithms, this was the fastest way to multiply large numbers, and astronomers used it for centuries.",
    detailAr: "راقب ابن يونس السماء من القاهرة نحو ثلاثين سنة، وكتب «الزيج الحاكمي»، وهو جداول فيها أكثر من عشرة آلاف موضعٍ للشمس. والأهمّ من ذلك أنه كتب كلَّ كسوفٍ وخسوفٍ بتاريخه الدقيق وكيف كان شكله. وبعد ثمانمئة سنة أراد فلكيّو أوروبا أن يعرفوا هل تتغيّر سرعة القمر ببطء. فاحتاجوا إلى تواريخ قديمةٍ دقيقةٍ للكسوف والخسوف، فاستعملوا تواريخه. فما كتبه في القاهرة نحو سنة ٣٩٠هـ (١٠٠٠م) كان ما زال يخدم العلم في القرن التاسع عشر.\n\nوتُنسب إليه أيضًا قاعدةٌ تحوّل الضرب إلى جمع. وكانت قبل اللوغاريتمات أسرع طريقةٍ لضرب الأعداد الكبيرة، واستعملها الفلكيون قرونًا.",
    works: [
      { t: "Az-Zij al-Hakimi", tAr: "الزيج الحاكمي الكبير", d: "Thirty years of watching the sky, and the dates of the eclipses.", dAr: "ثلاثون سنةً من مراقبة السماء، وتواريخُ الكسوف والخسوف." }
    ],
    after: "Nineteenth-century astronomers used his eclipses to study how the moon's movement changes over a very long time.",
    afterAr: "استعمل فلكيّو القرن التاسع عشر ما سجّله من الكسوف والخسوف ليدرسوا كيف تتغيّر حركة القمر على مدى زمنٍ طويلٍ جدًّا.",
    plain: "His notes on the sky were so careful that scientists still used them eight hundred years later.",
    plainAr: "كانت ملاحظاته للسماء من الدقّة بحيث ظلّ العلماء يستعملونها بعده بثمانمئة سنة.",
    today: ["Careful notes with a date on them: they can serve someone you will never meet."],
    todayAr: ["ملاحظاتٌ دقيقةٌ عليها تاريخ: فقد تنفع إنسانًا لن تلقاه أبدًا."],
    strength: "Documented — his Zij survives, and its later scientific use is a matter of record",
    strengthAr: "موثّق — زيجه باقٍ، واستعماله العلميّ بعده مسجَّل",
    keys: ["ibn yunus","cairo","eclipse","zij","moon","newton","laplace","ابن يونس","القاهرة","الكسوف","الزيج","القمر"]
  },

  /* ================= MORE MEDICINE ================= */
  {
    id: "g-ibn-rushd",
    cat: "medicine",
    name: "Ibn Rushd",
    nameAr: "ابن رشد",
    latin: "Averroes",
    years: "1126–1198 CE",
    yearsAr: "٥٢٠–٥٩٥ هـ",
    place: "Cordoba, al-Andalus",
    placeAr: "قرطبة بالأندلس",
    headline: "A judge and a doctor, and the man through whom Europe learned Aristotle again.",
    headlineAr: "قاضٍ وطبيب، ومن طريقه تعلّمت أوروبا أرسطو من جديد.",
    detail: "Ibn Rushd was the chief judge of Cordoba, and he worked as a doctor too. His general book of medicine was printed in Europe as Colliget. He was one of the first to write that a person who has had smallpox does not get it again. Today we call this immunity.\n\nBut his greatest effect was in philosophy. He explained almost all the books of Aristotle, and when his explanations were translated into Latin, they started a whole movement in the universities of Europe. For two hundred years people there called him simply “the Commentator”, as if there were no other. Thomas Aquinas, the great Christian thinker, argues with him again and again. So Europe learned much of its own Greek philosophy again from a Muslim judge in Cordoba.",
    detailAr: "كان ابن رشد قاضي القضاة في قرطبة، وكان يعمل طبيبًا أيضًا. وكتابه العامّ في الطبّ، «الكلّيات»، طُبع في أوروبا باسم Colliget. وكان من أوائل من كتب أنّ من أصابه الجدري لا يُصاب به مرّةً أخرى. ونسمّي هذا اليوم المناعة.\n\nلكنّ أثره الأكبر كان في الفلسفة. فقد شرح كتب أرسطو كلّها تقريبًا، ولمّا تُرجمت شروحه إلى اللاتينية بدأت بها حركةٌ كاملةٌ في جامعات أوروبا. وظلّوا مئتَي سنةٍ يسمّونه «الشارح» فقط، كأنه لا شارح غيره. وتوما الأكويني، المفكّر المسيحيّ الكبير، يناقشه مرّةً بعد مرّة. فتعلّمت أوروبا كثيرًا من فلسفتها اليونانية من جديدٍ من قاضٍ مسلمٍ في قرطبة.",
    works: [
      { t: "Al-Kulliyat fi at-Tibb", tAr: "الكلّيات في الطب", d: "A general book of medicine, printed in Europe as Colliget.", dAr: "كتابٌ عامٌّ في الطبّ، طُبع في أوروبا باسم Colliget." },
      { t: "Bidayat al-Mujtahid", tAr: "بداية المجتهد ونهاية المقتصد", d: "What each school of Islamic law says on a question, and why they differ.", dAr: "ماذا يقول كلُّ مذهبٍ في المسألة، ولماذا اختلفوا." },
      { t: "The commentaries on Aristotle", tAr: "شروح أرسطو", d: "Short, middle and long explanations of Aristotle. Because of them Latin Europe called him “the Commentator”.", dAr: "شروحٌ قصيرةٌ ومتوسّطةٌ وطويلةٌ لأرسطو. وبسببها سمّته أوروبا اللاتينية «الشارح»." }
    ],
    after: "He is in Raphael's famous painting, the School of Athens, near the front, with a turban on his head. Europe calls him Averroes.",
    afterAr: "وهو في لوحة رفائيل المشهورة «مدرسة أثينا»، قريبًا من المقدّمة، وعلى رأسه عمامة. وتسمّيه أوروبا Averroes.",
    plain: "Europe learned Aristotle again through him. Much of what it knew of its own Greek past came from a Muslim judge in Cordoba.",
    plainAr: "من طريقه تعلّمت أوروبا أرسطو من جديد. وكثيرٌ ممّا عرفته عن ماضيها اليونانيّ جاءها من قاضٍ مسلمٍ في قرطبة.",
    today: ["Aristotle, back in the universities of Europe.", "A judge must say why he decided so, and keep out what he himself likes."],
    todayAr: ["أرسطو، وقد عاد إلى جامعات أوروبا.", "أن يقول القاضي لماذا حكم بهذا، وأن يُبعد ما يحبّه هو."],
    strength: "Documented — his own surviving works, the Latin translations, and the European authors who argue with him by name",
    strengthAr: "موثّق — بكتبه الباقية وترجماتها اللاتينية وبمن ناقشه من الأوروبيين باسمه",
    keys: ["ibn rushd","averroes","aristotle","philosophy","medicine","immunity","cordoba","smallpox","ابن رشد","أرسطو","الفلسفة","الطب","المناعة","قرطبة","الجدري","بداية المجتهد"]
  },
  {
    id: "g-ibn-al-baitar",
    cat: "medicine",
    name: "Ibn al-Baitar",
    nameAr: "ابن البيطار",
    latin: "—",
    years: "c. 1197–1248 CE",
    yearsAr: "نحو ٥٩٣–٦٤٦ هـ",
    place: "Malaga, then Cairo and Damascus",
    placeAr: "مالقة ثم القاهرة ودمشق",
    headline: "He described about 1,400 medicines, and he went and looked at the plants himself.",
    headlineAr: "وصف نحو ألفٍ وأربعمئة دواء، وذهب ونظر إلى النبات بنفسه.",
    detail: "Ibn al-Baitar travelled from Spain across North Africa to Egypt, Syria and Turkey, and collected plants all the way. His big book describes about 1,400 things that heal, most of them plants, and some 300 of them had never been written down before. It is the largest book of medicines from the Middle Ages.\n\nWhat makes it science is how he worked. He names the writers before him. He tells you when he is copying and when he saw it himself. When a plant in his hand does not look like the old description, he corrects the description. And he gives the name of each plant in Arabic, Greek, Berber and Latin, so that a reader in another country can find the same one. Scientists still work by these rules, and he wrote this in the thirteenth century.",
    detailAr: "سافر ابن البيطار من الأندلس عبر شمال إفريقيا إلى مصر والشام وتركيا، وجمع النبات في طريقه كلّه. وكتابه الكبير «الجامع لمفردات الأدوية والأغذية» يصف نحو ألفٍ وأربعمئة شيءٍ يُتداوى به، أكثرها نبات، ونحو ثلاثمئةٍ منها لم يكتبها أحدٌ قبله. وهو أكبر كتابٍ في الأدوية من العصور الوسطى.\n\nوالذي يجعله علمًا هو طريقته. فهو يسمّي من كتبوا قبله. ويقول لك متى ينقل ومتى رأى بنفسه. وإذا كان النبات في يده لا يشبه الوصف القديم صحّح الوصف. ويذكر اسم كلّ نباتٍ بالعربية واليونانية والأمازيغية واللاتينية، حتى يجد القارئ في بلدٍ آخر النبات نفسه. وما زال العلماء يعملون بهذه القواعد، وهو كتب هذا في القرن السابع الهجري (الثالث عشر الميلادي).",
    works: [
      { t: "Al-Jami' li-Mufradat al-Adwiya wal-Aghdhiya", tAr: "الجامع لمفردات الأدوية والأغذية", d: "About 1,400 medicines. He says where each piece of knowledge comes from, and what he saw himself.", dAr: "نحو ١٤٠٠ دواء. ويقول من أين جاءت كلُّ معلومة، وما الذي رآه بنفسه." }
    ],
    after: "It was translated into Latin, and pharmacists in Europe used it into the eighteenth century.",
    afterAr: "تُرجم إلى اللاتينية، وظلّ الصيادلة في أوروبا يستعملونه إلى القرن الثامن عشر.",
    plain: "He listed about 1,400 medicines, and he went and looked at the plants himself instead of copying earlier books.",
    plainAr: "وصف نحو ألفٍ وأربعمئة دواء، وكان يذهب وينظر إلى النبات بنفسه بدل أن ينقل عن الكتب القديمة.",
    today: ["The official list of medicines that a pharmacist works from: what each one is and what it does.", "Going to look at the plant yourself, and not just copying an older book."],
    todayAr: ["قائمةُ الأدوية الرسمية التي يعمل بها الصيدليّ: ما هو كلُّ دواءٍ وماذا يفعل.", "أن تذهب وتنظر إلى النبات بنفسك، لا أن تنقل عن كتابٍ أقدم."],
    strength: "Documented — his own surviving work",
    strengthAr: "موثّق — بكتابه الباقي",
    keys: ["ibn al-baitar","pharmacy","drugs","plants","botany","medicine","ابن البيطار","الصيدلة","الأدوية","النبات","المفردات"]
  },

  /* ================= MORE OPTICS ================= */
  {
    id: "g-farisi",
    cat: "optics",
    name: "Kamal ad-Din al-Farisi",
    nameAr: "كمال الدين الفارسي",
    latin: "—",
    years: "c. 1267–1319 CE",
    yearsAr: "نحو ٦٦٥–٧١٨ هـ",
    place: "Tabriz",
    placeAr: "تبريز",
    headline: "He explained the rainbow with a glass ball full of water.",
    headlineAr: "شرح قوس قزح بكرةٍ من الزجاج مملوءةٍ بالماء.",
    detail: "Al-Farisi was studying Ibn al-Haytham's book on light, and he asked what a drop of rain really does to light. A raindrop is too small to study, so he made a big one: a large glass ball full of water, in a dark room, with a small opening for the light. Then he followed the light. It bends as it goes in, it is thrown back once from the far side, and it bends again as it comes out. That gives the rainbow. In the second, paler bow the light is thrown back twice, and that is why its colours are in the opposite order.\n\nThis explanation is right. And look at how he found it: he did not argue about the sky, he made a raindrop that he could hold still, and tested it. In Europe, Theodoric of Freiberg came to the same answer at almost the same time.",
    detailAr: "كان كمال الدين الفارسي يدرس كتاب ابن الهيثم في الضوء، فسأل: ماذا تفعل قطرة المطر بالضوء حقًّا؟ والقطرة أصغر من أن تُدرس، فصنع واحدةً كبيرة: كرةً كبيرةً من الزجاج مملوءةً بالماء، في غرفةٍ مظلمةٍ لها فتحةٌ صغيرةٌ يدخل منها الضوء. ثم تتبّع الضوء. فهو ينكسر وهو داخل، ويرتدّ مرّةً من الجهة البعيدة، وينكسر ثانيةً وهو خارج. ومن هذا يكون قوس قزح. وفي القوس الثاني الأخفّ يرتدّ الضوء مرّتين، ولذلك تجيء ألوانه بترتيبٍ معكوس.\n\nوهذا الشرح صحيح. وانظر كيف وصل إليه: لم يجادل في السماء، بل صنع قطرة مطرٍ يستطيع أن يثبّتها أمامه، وجرّب عليها. وفي أوروبا وصل تيودوريك الفرايبرغي إلى الجواب نفسه في الوقت نفسه تقريبًا.",
    works: [
      { t: "Tanqih al-Manazir", tAr: "تنقيح المناظر", d: "His new edition of Ibn al-Haytham's book, with the test of the rainbow in it.", dAr: "كتابُ ابن الهيثم بعد أن راجعه وزاد عليه، وفيه تجربةُ قوس قزح." }
    ],
    after: "The rainbow is usually credited to Descartes, about three hundred years later.",
    afterAr: "ويُنسب شرح قوس قزح عادةً إلى ديكارت، بعده بنحو ثلاثمئة سنة.",
    plain: "He explained why a rainbow appears, with a glass ball of water that played the part of a giant raindrop.",
    plainAr: "شرح لماذا يظهر قوس قزح، بكرةٍ من الزجاج فيها ماءٌ جعلها مكان قطرة مطرٍ كبيرة.",
    today: ["The explanation of the rainbow that you were taught at school."],
    todayAr: ["شرحُ قوس قزح الذي تعلّمتَه في المدرسة."],
    strength: "Documented — his own surviving work",
    strengthAr: "موثّق — بكتابه الباقي",
    keys: ["farisi","rainbow","refraction","light","optics","experiment","descartes","الفارسي","قوس قزح","الانكسار","الضوء","البصريات","التجربة"]
  },

  /* ================= MORE ENGINEERING ================= */
  {
    id: "g-sinan",
    cat: "engineering",
    name: "Mimar Sinan",
    nameAr: "معمار سنان",
    latin: "—",
    years: "c. 1489–1588 CE",
    yearsAr: "نحو ٨٩٥–٩٩٦ هـ",
    place: "Istanbul",
    placeAr: "إسطنبول",
    headline: "About three hundred and fifty buildings, and many of them have stood through more than four hundred years of earthquakes.",
    headlineAr: "نحو ثلاثمئةٍ وخمسين مبنًى، وكثيرٌ منها صمد أمام الزلازل أكثر من أربعمئة سنة.",
    detail: "Sinan was the chief architect of three Ottoman sultans. He built mosques, bridges, water channels, hospitals, baths and kitchens for the poor, about three hundred and fifty works by the usual count. The two that people judge him by are the Suleymaniye in Istanbul and the Selimiye in Edirne. Since Hagia Sophia, builders had been asking how to hold up a very large dome without heavy walls, so that light can come in from every side. In the Selimiye he found the answer.\n\nThat they are strong matters more than that they are beautiful. The ground there shakes, and he built for it: foundations that can give a little, and lead between the stones, so that a quake moves the building instead of cracking it. Istanbul had great earthquakes in 1766, 1894 and 1999. His great mosques are still there.",
    detailAr: "كان سنان كبير المهندسين عند ثلاثة سلاطين عثمانيّين. وبنى مساجد وجسورًا وقنواتٍ للماء ومستشفياتٍ وحمّاماتٍ ومطابخ للفقراء، نحو ثلاثمئةٍ وخمسين عملًا في المشهور. واللذان يحكم الناس عليه بهما هما السليمانية في إسطنبول والسليمية في أدرنة. وكان البنّاؤون منذ آيا صوفيا يسألون: كيف نحمل قبّةً كبيرةً جدًّا بلا جدرانٍ ثقيلة، حتى يدخل الضوء من كلّ جهة؟ فوجد الجواب في السليمية.\n\nوقوّتها أهمّ من جمالها. فالأرض هناك تهتزّ، وقد بنى لذلك: أساساتٌ تلين قليلًا، ورصاصٌ بين الحجارة، حتى يحرّك الزلزالُ المبنى ولا يشقّه. وأصابت إسطنبول زلازل كبيرةٌ سنة ١٧٦٦ و١٨٩٤ و١٩٩٩م، ومساجده الكبيرة ما زالت هناك.",
    works: [
      { t: "The Selimiye Mosque, Edirne", tAr: "جامع السليمية بأدرنة", d: "He called it his masterpiece. It is on UNESCO's World Heritage list.", dAr: "سمّاه تحفته الكبرى. وهو على قائمة اليونسكو للتراث العالميّ." },
      { t: "The Suleymaniye, Istanbul", tAr: "السليمانية بإسطنبول", d: "A mosque, a hospital, schools, a kitchen and baths, all in one place.", dAr: "مسجدٌ ومستشفًى ومدارس ومطبخٌ وحمّامات، كلُّها في مكانٍ واحد." }
    ],
    after: "He is one of the few people on this page whose work you can walk into tomorrow.",
    afterAr: "وهو من القلّة في هذه الصفحة الذين يمكنك أن تدخل عملهم غدًا.",
    plain: "He built about three hundred and fifty buildings. Many are still standing after more than four hundred years, in a land of earthquakes.",
    plainAr: "بنى نحو ثلاثمئةٍ وخمسين مبنًى. وكثيرٌ منها قائمٌ بعد أكثر من أربعمئة سنة، في أرضٍ كثيرة الزلازل.",
    worksIcon: "🕌",
    worksHead: "What he built",
    worksHeadAr: "ما بنى",
    today: ["The Selimiye in Edirne and the Suleymaniye in Istanbul. You can go and stand in them.", "Domes that have held through more than four hundred years of earthquakes."],
    todayAr: ["السليميّة في أدرنة والسليمانيّة في إسطنبول. تستطيع أن تذهب وتقف فيهما.", "قِبابٌ صمدت أكثر من أربعمئة سنةٍ أمام الزلازل."],
    strength: "Documented — the buildings stand, and his own memoirs were recorded by his friend Sai Mustafa Celebi",
    strengthAr: "موثّق — الأبنية قائمة، وسيرته أملاها على صديقه سائي مصطفى چلبي",
    keys: ["sinan","architect","mosque","dome","earthquake","istanbul","selimiye","engineering","سنان","المعمار","الجامع","القبة","الزلزال","إسطنبول","السليمية","الهندسة"]
  },

  /* ================= MORE ON THE EARTH ================= */
  {
    id: "g-piri-reis",
    cat: "earth",
    name: "Piri Reis",
    nameAr: "بيري ريس",
    latin: "—",
    years: "c. 1465–1553 CE",
    yearsAr: "نحو ٨٧٠–٩٦٠ هـ",
    place: "Gallipoli and the Ottoman fleet",
    placeAr: "غاليبولي والأسطول العثماني",
    headline: "A map of the world from 1513 that shows the coast of South America, and says on it where he took everything from.",
    headlineAr: "خريطةٌ للعالم من سنة ٩١٩هـ (١٥١٣م) فيها ساحل أمريكا الجنوبية، ومكتوبٌ عليها من أين أخذ كلَّ شيء.",
    detail: "Piri Reis was an admiral of the Ottoman navy. In 1513 he drew a map of the world, and the western third of it still exists. It shows the Atlantic, the coasts of Spain and West Africa, and the coast of South America. It is surprisingly good for a map drawn only about twenty years after Columbus.\n\nThe best part is what he wrote on the map with his own hand. He says that he made it from about twenty older maps: maps of Ptolemy's kind, Arab maps, Portuguese maps and, in his own words, a map that had belonged to Columbus. That is what a scientist does: he shows where he got it, so that others can check.\n\nHe also wrote the Kitab-i Bahriye, a book for sailors in the Mediterranean. It describes one harbour after another, with the currents and the dangers. The lives of those men depended on it being right.",
    detailAr: "كان بيري ريس أميرًا في البحرية العثمانية. ورسم سنة ٩١٩هـ (١٥١٣م) خريطةً للعالم ما زال ثلثها الغربيّ موجودًا. وفيها المحيط الأطلسي، وسواحل إسبانيا وغرب إفريقيا، وساحل أمريكا الجنوبية. وهي جيّدةٌ بشكلٍ مدهشٍ لخريطةٍ رُسمت بعد كولمبس بنحو عشرين سنةً فقط.\n\nوأحسن ما فيها ما كتبه عليها بخطّ يده. فهو يقول إنه صنعها من نحو عشرين خريطةً أقدم منها: خرائط على طريقة بطليموس، وخرائط عربية، وخرائط برتغالية، وكما يقول هو نفسه: خريطةٍ كانت لكولمبس. وهذا ما يفعله العالِم: يبيّن من أين أخذ حتى يستطيع غيره أن يتأكّد.\n\nوكتب أيضًا «كتاب بحرية»، وهو كتابٌ للبحّارة في البحر المتوسط. يصف الموانئ واحدًا بعد الآخر، والتيارات والمخاطر. وكانت حياة هؤلاء الرجال متوقّفةً على أن يكون صحيحًا.",
    works: [
      { t: "The 1513 world map", tAr: "خريطة العالم سنة ٩١٩هـ", d: "The western third, which still exists, with his notes on where he took it from.", dAr: "الثلثُ الغربيّ الباقي، وعليه كلامُه عن المصادر التي أخذ منها." },
      { t: "Kitab-i Bahriye", tAr: "كتاب بحرية", d: "A guide for sailors in the Mediterranean, one harbour after another.", dAr: "دليلٌ للبحّارة في البحر المتوسط، ميناءً بعد ميناء." }
    ],
    after: "To be honest about it: many false things are said about this map, for example that it shows Antarctica without ice, or that it was drawn from the air. Nobody has proved any of this, and the map does not need it. It is a careful map that names its sources, made only twenty-one years after Columbus. That is impressive enough.",
    afterAr: "وللأمانة: يُقال عن هذه الخريطة كلامٌ كثيرٌ غير صحيح، مثل أنها تُظهر القارّة القطبية الجنوبية بلا جليد، أو أنها رُسمت من الجوّ. ولم يثبت شيءٌ من هذا، والخريطة لا تحتاج إليه. فهي خريطةٌ متقنةٌ تذكر مصادرها، صُنعت بعد كولمبس بإحدى وعشرين سنةً فقط. وهذا يكفي ليدهشك.",
    plain: "His map of 1513 shows the coast of South America, and he wrote on the map itself which maps he used. That is what an honest scholar does.",
    plainAr: "خريطته سنة ١٥١٣م تُظهر ساحل أمريكا الجنوبية، وكتب على الخريطة نفسها أيَّ الخرائط استعمل. وهذا ما يفعله العالِم الأمين.",
    today: ["Saying where you took your information from.", "The map of 1513, still in the Topkapi Palace in Istanbul."],
    todayAr: ["أن تقول من أين أخذتَ معلوماتك.", "خريطةُ سنة ١٥١٣م، وما زالت في قصر طوب قابي بإسطنبول."],
    strength: "Documented for the map and its own written notes; the popular claims about Antarctica are NOT established and are rejected by historians of cartography",
    strengthAr: "موثّقٌ في الخريطة وحواشيها بخطّه؛ وأما الدعاوى الشائعة عن القارّة الجنوبية فغير ثابتةٍ ويردّها مؤرّخو الخرائط",
    keys: ["piri reis","map","ottoman","america","navigation","atlantic","بيري ريس","الخريطة","العثمانية","أمريكا","الملاحة","الأطلسي"]
  },

  /* ================= MORE ON SOCIETY ================= */
  {
    id: "g-farabi",
    cat: "society",
    name: "Abu Nasr al-Farabi",
    nameAr: "أبو نصر الفارابي",
    latin: "Alpharabius",
    years: "c. 872–950 CE",
    yearsAr: "نحو ٢٥٩–٣٣٩ هـ",
    place: "Farab, Baghdad and Damascus",
    placeAr: "فاراب وبغداد ودمشق",
    headline: "People called him the Second Teacher. The first was Aristotle.",
    headlineAr: "سمّاه الناس المعلّم الثاني. والأوّل أرسطو.",
    detail: "Al-Farabi put logic, the rules of correct thinking, in order in Arabic. He did it so well that those after him learned it from his books, and Ibn Sina was one of them. In his book on the good city he asks: what do people live together for? He answers that a city is good when its people help each other to become better, and that it goes bad when it lives only for money, or only for fame, or only for pleasure. You can ask the same question about any city today.\n\nHe also wrote the largest book of the Middle Ages on the theory of music. It explains sounds with numbers, and how instruments are made and tuned. Ibn Sina tells that he had read Aristotle's Metaphysics forty times and still did not understand it, until he read a short book by al-Farabi that explained what it is for.",
    detailAr: "رتّب الفارابي المنطق، أي قواعد التفكير الصحيح، باللغة العربية. وأحسن ترتيبه حتى تعلّمه من كتبه من جاؤوا بعده، ومنهم ابن سينا. وفي كتابه عن المدينة الفاضلة يسأل: لماذا يعيش الناس معًا؟ ويجيب بأنّ المدينة تكون صالحةً إذا أعان أهلها بعضهم بعضًا على أن يصيروا أحسن، وأنها تفسد إذا عاشت للمال وحده، أو للشهرة وحدها، أو للّذة وحدها. وتستطيع أن تسأل السؤال نفسه عن أيّ مدينةٍ اليوم.\n\nوكتب أيضًا أكبر كتابٍ في العصور الوسطى في نظريّة الموسيقى. وهو يشرح الأصوات بالأرقام، وكيف تُصنع الآلات وتُضبط. ويحكي ابن سينا أنه قرأ كتاب أرسطو «ما بعد الطبيعة» أربعين مرّةً ولم يفهمه، حتى قرأ كتابًا صغيرًا للفارابي يشرح ما الغرض منه.",
    works: [
      { t: "Ara Ahl al-Madinah al-Fadilah", tAr: "آراء أهل المدينة الفاضلة", d: "What people live together for, and what makes a city go bad.", dAr: "لماذا يعيش الناس معًا، وما الذي يُفسد المدينة." },
      { t: "Kitab al-Musiqa al-Kabir", tAr: "كتاب الموسيقى الكبير", d: "Sounds explained with numbers, and how instruments are made.", dAr: "الأصوات مشروحةً بالأرقام، وكيف تُصنع الآلات." },
      { t: "Ihsa al-Ulum", tAr: "إحصاء العلوم", d: "All the sciences in order, and what each one is for.", dAr: "العلوم كلُّها مرتَّبة، وما الغرض من كلٍّ منها." }
    ],
    after: "His books were translated into Latin and read in Europe under the name Alpharabius.",
    afterAr: "تُرجمت كتبه إلى اللاتينية وقُرئت في أوروبا باسم Alpharabius.",
    plain: "People called him the Second Teacher. The first was Aristotle.",
    plainAr: "سمّاه الناس المعلّم الثاني. والأوّل أرسطو.",
    today: ["The study of music as a science, with measured distances between the notes.", "Sorting knowledge into subjects, as every school and library does."],
    todayAr: ["دراسةُ الموسيقى علمًا، بمسافاتٍ مقيسةٍ بين النغمات.", "تقسيمُ العلم إلى موادّ، كما تفعل كلُّ مدرسةٍ ومكتبة."],
    strength: "Documented — his own surviving works",
    strengthAr: "موثّق — بكتبه الباقية",
    keys: ["farabi","alpharabius","logic","philosophy","music","virtuous city","الفارابي","المنطق","الفلسفة","الموسيقى","المدينة الفاضلة","إحصاء العلوم"]
  },

  /* ================= MORE INSTITUTIONS ================= */
  {
    id: "g-nizamiyya",
    cat: "institutions",
    name: "The Nizamiyya schools",
    nameAr: "المدارس النظاميّة",
    latin: "—",
    years: "from 1065 CE",
    yearsAr: "من سنة ٤٥٧ هـ",
    place: "Baghdad, Nishapur, Isfahan and others",
    placeAr: "بغداد ونيسابور وأصفهان وغيرها",
    headline: "Colleges in many cities, with paid teachers, free places and rooms for students, in the eleventh century.",
    headlineAr: "مدارس في مدنٍ كثيرة، فيها أساتذةٌ برواتب، ومِنَحٌ وسكنٌ للطلّاب، في القرن الخامس الهجري (الحادي عشر الميلادي).",
    detail: "Nizam al-Mulk was the vizier of the Seljuk state. He founded colleges in many of its cities, and the greatest was the Nizamiyya of Baghdad, opened in 1067. They lived from waqf, property given for good, so the money did not depend on whether the next ruler liked them. Teachers had a salary. Students had a room and some money to live on. There was a library, a fixed course of study, and a chair for one named scholar. In Baghdad, al-Ghazali had that chair.\n\nMoney that does not run out, paid teachers, free places, rooms and a fixed course: these are the things that make a university. Here they are a generation before Bologna. How much the colleges of Europe learned from this model is something historians still discuss.",
    detailAr: "كان نظام الملك وزير الدولة السلجوقية. وأسّس مدارس في كثيرٍ من مدنها، أكبرها نظاميّة بغداد التي افتُتحت سنة ٤٥٩هـ (١٠٦٧م). وكانت تعيش من الوقف، أي أملاكٍ أُعطيت للخير، فلم يكن مالها متوقّفًا على رضا الحاكم التالي عنها. وكان للأساتذة رواتب. وكان للطلّاب غرفٌ ومالٌ يعيشون منه. وكانت فيها مكتبة، ومنهجٌ ثابت، وكرسيٌّ لعالمٍ واحدٍ يُختار له. وفي بغداد جلس الغزالي على هذا الكرسيّ.\n\nمالٌ لا ينقطع، وأساتذةٌ برواتب، ومِنَح، وسكن، ومنهجٌ ثابت: هذه هي الأشياء التي تصنع الجامعة. وهي هنا قبل بولونيا بجيل. أمّا كم تعلّمت كلّيات أوروبا من هذا المثال، فما زال المؤرّخون يتناقشون فيه.",
    works: [
      { t: "The Nizamiyya of Baghdad", tAr: "النظاميّة ببغداد", d: "Opened in 1067. Al-Ghazali taught there.", dAr: "افتُتحت سنة ٤٥٩هـ، ودرّس فيها الغزالي." },
      { t: "Siyasatnama", tAr: "سياست‌نامه — سِيَر الملوك", d: "Nizam al-Mulk's own book on how to run a state.", dAr: "كتاب نظام الملك نفسه في كيف تُدار الدولة." }
    ],
    after: "Books about the history of the university usually begin with Bologna in 1088, twenty-one years after the Nizamiyya of Baghdad opened.",
    afterAr: "تبدأ كتب تاريخ الجامعات عادةً ببولونيا سنة ١٠٨٨م، أي بعد افتتاح نظاميّة بغداد بإحدى وعشرين سنة.",
    plain: "Colleges with paid teachers, free places and rooms for the students, in the eleventh century.",
    plainAr: "مدارس فيها أساتذةٌ برواتب، ومِنَحٌ للطلّاب، وسكنٌ لهم، في القرن الحادي عشر الميلادي.",
    worksIcon: "🏛️",
    worksHead: "What was built",
    worksHeadAr: "ما أُقيم",
    today: ["A teacher with a salary: he is paid to teach, and not to please someone rich.", "Free places, and rooms where students can live.", "A college with its own money, which goes on after the man who founded it has died."],
    todayAr: ["أستاذٌ له راتب: يُدفع له ليُعلّم، لا ليُرضي غنيًّا.", "المِنَحُ، وغرفٌ يسكنها الطلّاب.", "مدرسةٌ لها مالها الخاصّ، تبقى بعد موت من أسّسها."],
    strength: "Documented — the endowment deeds, the chronicles and the named holders of the chairs",
    strengthAr: "موثّق — بوثائق الأوقاف والتواريخ وأسماء من ولي الكراسي",
    keys: ["nizamiyya","school","university","ghazali","nizam al-mulk","waqf","baghdad","النظامية","المدرسة","الجامعة","الغزالي","نظام الملك","الوقف","بغداد"]
  }
];

/* ============================================================
   WHAT WAS TAKEN, AND WHOSE NAME ENDED UP ON IT
   ------------------------------------------------------------
   This is the part the owner of this site asked for, and it is
   given here the way it deserves to be given: with the receipts.

   A percentage is easy to say and easy to wave away. What cannot
   be waved away is a specific manuscript, a specific date, a
   specific Latin translation, and a specific European book that
   contains the same diagram. That is what is below. Every case
   here can be checked by anyone who wants to check it — which is
   exactly why it lands.
   ============================================================ */

const GOLDEN_TAKEN = {
  title: "What was taken, and whose name was put on it",
  titleAr: "ما الذي أُخذ، واسمُ مَن كُتب عليه",
  intro: "Nothing on this page needs to be made bigger than it is. The best proof here is not a number. It is paper: an old manuscript with a date on it, a Latin translation made from it, and then a European book, printed later, with the same drawing, the same idea and the same answer, and not one word about where it came from. Below are the cases where all of this still exists and anyone can check it.",
  introAr: "لا شيء في هذه الصفحة يحتاج إلى مبالغة. وأحسن دليلٍ هنا ليس رقمًا، بل الورق: مخطوطٌ قديمٌ عليه تاريخ، وترجمةٌ لاتينيةٌ أُخذت منه، ثم كتابٌ أوروبيٌّ طُبع بعد ذلك فيه الرسم نفسه والفكرة نفسها والجواب نفسه، وليس فيه كلمةٌ عن المكان الذي جاء منه. وفيما يلي الحالات التي ما زال هذا كلُّه موجودًا فيها ويستطيع أيُّ أحدٍ أن يتأكّد منها.",
  cases: [
    {
      id: "tk-names",
      title: "They changed the names, and the man was hidden behind them",
      titleAr: "غيّروا الأسماء، فاختفى الرجل خلفها",
      what: "Ibn Sina became Avicenna. Ibn Rushd became Averroes. Ibn al-Haytham became Alhazen. Al-Khwarizmi became Algoritmi. Az-Zahrawi became Abulcasis. Ar-Razi became Rhazes. Ibn Zuhr became Avenzoar. Az-Zarqali became Arzachel. Jabir ibn Hayyan became Geber.\n\nA student can read for years about Alhazen and light, Avicenna and medicine, Abulcasis and surgery. Nobody ever tells him that these men were Muslims, that they wrote in Arabic, and that several of them were scholars of the religion too. The knowledge was kept. Who they were was rubbed out.",
      whatAr: "صار ابن سينا Avicenna، وابن رشد Averroes، وابن الهيثم Alhazen، والخوارزمي Algoritmi، والزهراوي Abulcasis، والرازي Rhazes، وابن زهر Avenzoar، والزرقالي Arzachel، وجابر بن حيّان Geber.\n\nفقد يقرأ الطالب سنين عن Alhazen والضوء، وعن Avicenna والطبّ، وعن Abulcasis والجراحة. ولا يقول له أحدٌ إنّ هؤلاء كانوا مسلمين، وإنهم كتبوا بالعربية، وإنّ منهم من كان عالمًا بالدين أيضًا. فالعلم حُفظ. أمّا من هم، فمُسح.",
      strength: "Documented — this is simply what the Latin manuscripts and printed books say",
      strengthAr: "موثّق — وهذا هو نصّ ما في المخطوطات والمطبوعات اللاتينية"
    },
    {
      id: "tk-copernicus",
      title: "Copernicus, and the astronomers of Damascus and Maragha",
      titleAr: "كوبرنيكوس وفلكيّو دمشق ومراغة",
      what: "This is the strongest case of all. And it was not Muslims who said it: Western historians of science proved it and published it.\n\nIn the thirteenth century at-Tusi, at Maragha, found the trick with two circles that is called the Tusi couple. In the fourteenth century Ibn ash-Shatir, who kept the prayer times at the Umayyad Mosque in Damascus, used it and other tricks like it. With them he worked out the movements of the sun, the moon and the planets, without the part of Ptolemy's system that broke its own rules.\n\nIn 1543 Copernicus printed his famous book. The Tusi couple is in it, with almost the same letters on the drawing. His way of working out the moon is the same as Ibn ash-Shatir's, and so is his way for the planet Mercury. He does not name a Muslim source for any of this.\n\nIt was no angry Muslim who found this out. The historians Otto Neugebauer, E. S. Kennedy, Noel Swerdlow and George Saliba did, by reading the manuscripts. People who study the history of science know it well today; how exactly it reached him, they still discuss. But at school, when we learn about Copernicus, nobody tells us.",
      whatAr: "هذه أقوى حالةٍ على الإطلاق. ولم يقلها المسلمون: بل أثبتها مؤرّخو العلم في الغرب ونشروها.\n\nفي القرن السابع الهجري (الثالث عشر الميلادي) وجد الطوسي في مراغة حيلة الدائرتين التي تُسمّى «مزدوجة الطوسي». وفي القرن الثامن استعملها ابن الشاطر، الذي كان يضبط مواقيت الصلاة في الجامع الأموي بدمشق، هي وحيلًا تشبهها. فحسب بها حركات الشمس والقمر والكواكب، بلا الجزء الذي كان نظام بطليموس يكسر فيه قواعده.\n\nوفي سنة ١٥٤٣م طبع كوبرنيكوس كتابه المشهور. وفيه «مزدوجة الطوسي»، وعلى الرسم الحروف نفسها تقريبًا. وطريقته في حساب القمر هي طريقة ابن الشاطر نفسها، وكذلك طريقته في كوكب عُطارد. ولا يذكر مصدرًا مسلمًا لشيءٍ من هذا.\n\nولم يكتشف هذا مسلمٌ غاضب. بل اكتشفه المؤرّخون أوتو نويغباور وإ. س. كينيدي ونويل سويردلو وجورج صليبا، بقراءة المخطوطات. ومن يدرسون تاريخ العلم يعرفونه جيّدًا اليوم؛ أمّا كيف وصل إليه بالضبط، فما زالوا يتناقشون فيه. لكن في المدرسة، حين نتعلّم عن كوبرنيكوس، لا يقول لنا أحد.",
      strength: "Documented: the manuscripts and the printed book both survive, and the comparison has been published, so anyone can check it",
      strengthAr: "موثّق: المخطوطات والكتاب المطبوع كلاهما باقٍ، والمقارنة منشورةٌ يستطيع أيُّ أحدٍ أن يراجعها"
    },
    {
      id: "tk-nafis",
      title: "Others got the credit for three hundred years, for something already found",
      titleAr: "نُسب الفضل إلى غيره ثلاثمئة سنة، في شيءٍ كان قد وُجد من قبل",
      what: "Ibn an-Nafis described in Damascus, in the thirteenth century, how the blood goes through the lungs. Michael Servetus printed it in 1553, and William Harvey's book followed in 1628. They got the credit.\n\nIn 1924 an Egyptian doctor, Muhyi ad-Din at-Tatawi, found the manuscript of Ibn an-Nafis in a library in Berlin, and wrote his thesis on it. So this is not an old complaint about a lost golden age. The proof has been on the table for a hundred years, and nobody disputes it. Still, many schoolbooks begin the story with Servetus.",
      whatAr: "وصف ابن النفيس في دمشق، في القرن السابع الهجري (الثالث عشر الميلادي)، كيف يمرّ الدم بالرئتين. ثم طبعه ميغيل سرفيتوس سنة ١٥٥٣م، وجاء بعده كتاب وليم هارفي سنة ١٦٢٨م. فنُسب الفضل إليهما.\n\nوفي سنة ١٩٢٤م وجد طبيبٌ مصريٌّ، هو محيي الدين التطاوي، مخطوط ابن النفيس في مكتبةٍ ببرلين، وكتب عنه رسالته. فليست هذه شكوى قديمةً من عصرٍ ذهبيٍّ ضاع. فالدليل على الطاولة منذ مئة سنة، ولا يجادل فيه أحد. ومع ذلك تبدأ كتبٌ مدرسيةٌ كثيرةٌ القصّة من سرفيتوس.",
      strength: "Documented — the Berlin manuscript and the 1924 thesis",
      strengthAr: "موثّق — بمخطوط برلين وأطروحة سنة ١٩٢٤م"
    },
    {
      id: "tk-toledo",
      title: "Toledo: the door, and what went through it",
      titleAr: "طليطلة: الباب، وما مرّ منه",
      what: "When Toledo fell in 1085, its libraries fell too. For a hundred years Europeans came there to translate. One man alone, Gerard of Cremona, turned about eighty-seven books from Arabic into Latin. Among them were Ibn Sina's Canon, the surgery of az-Zahrawi, books of ar-Razi and al-Khwarizmi, and Ptolemy's great book on the sky, the Almagest.\n\nStop at that last one. It is a Greek book, but Western Europe did not have it. It got it back from Arabic, and that is why it is called the Almagest: this is how the Arabs said its Greek name, with “al-” in front. So Europe received a large part of its own Greek learning from Muslim hands, translated, corrected and with more added to it. But the usual story jumps straight from the Greeks to Italy, as if the five hundred years in between, and the language they happened in, were only an empty corridor. They were the workshop.",
      whatAr: "لمّا سقطت طليطلة سنة ٤٧٨هـ (١٠٨٥م) سقطت مكتباتها أيضًا. وظلّ الأوروبيون مئة سنةٍ يأتون إليها ليترجموا. ورجلٌ واحد، هو جيرارد الكريموني، نقل نحو سبعةٍ وثمانين كتابًا من العربية إلى اللاتينية. منها «القانون» لابن سينا، وجراحة الزهراوي، وكتبٌ للرازي والخوارزمي، وكتاب بطليموس الكبير عن السماء، «المجسطي».\n\nوقف عند هذا الأخير. فهو كتابٌ يونانيّ، لكنه لم يكن عند أوروبا الغربية. فأخذته من العربية، ولذلك اسمه عندهم Almagest: فهكذا نطق العرب اسمه اليونانيّ، ومعه «الـ» في أوّله. فتسلّمت أوروبا جزءًا كبيرًا من علم اليونان من أيدي المسلمين، مترجَمًا ومصحَّحًا ومزيدًا عليه. لكنّ القصّة المعتادة تقفز من اليونان إلى إيطاليا مباشرة، كأنّ الخمسمئة سنة التي بينهما، واللغة التي حدثت بها، مجرّد ممرٍّ فارغ. وقد كانت هي الورشة.",
      strength: "Documented: the translations still exist, with the names of the translators on them",
      strengthAr: "موثّق: الترجمات ما زالت موجودة، وعليها أسماء من ترجموها"
    },
    {
      id: "tk-words",
      title: "The words are still in use",
      titleAr: "الكلمات ما زالت تُستعمل",
      what: "Some names could not be changed, because they had already become part of the language. These words came to Europe through Arabic:\n\nAlgebra, algorithm, alchemy and chemistry, alkali, alcohol, alembic, elixir, cipher and zero (from sifr), nadir, zenith and azimuth (from as-samt), admiral, arsenal, tariff, cotton, sugar, syrup, sofa, magazine, monsoon, lemon and coffee.\n\nAnd the sky over Europe still speaks Arabic: Aldebaran, Betelgeuse, Rigel, Altair, Vega, Deneb, Fomalhaut, Algol, Mizar. About two hundred names of stars that astronomers use today are Arabic. Europeans took their lists of stars from Muslims and kept the names. Astronomers all over the world still say them.",
      whatAr: "وهناك أسماءٌ لم يمكن تغييرها، لأنها كانت قد صارت جزءًا من اللغة. وهذه كلماتٌ وصلت إلى أوروبا عن طريق العربية:\n\nalgebra من الجبر، وalgorithm من الخوارزمي، وalchemy وchemistry من الكيمياء، وalkali من القِلْي، وalcohol من الكُحْل، وalembic من الإنبيق، وelixir من الإكسير، وcipher وzero من الصفر، وnadir من النظير، وzenith وazimuth من السَّمْت، وadmiral من أمير البحر، وarsenal من دار الصناعة، وtariff من التعريفة، وcotton من القطن، وsugar من السكّر، وsyrup من الشراب، وsofa من الصُّفّة، وmagazine من المخزن، وmonsoon من الموسم، وlemon من الليمون، وcoffee من القهوة.\n\nوسماء أوروبا ما زالت تتكلّم العربية: الدَّبَران (Aldebaran)، ويد الجوزاء (Betelgeuse)، ورِجْل الجوزاء (Rigel)، والطائر (Altair)، والواقع (Vega)، وذَنَب الدجاجة (Deneb)، وفم الحوت (Fomalhaut)، والغول (Algol)، والمِئْزَر (Mizar). فنحو مئتَي اسم نجمٍ ممّا يستعمله علماء الفلك اليوم عربيّ. لأنّ الأوروبيين أخذوا قوائم النجوم من المسلمين فأبقوا الأسماء. وما زال علماء الفلك في العالم كلّه ينطقون بها.",
      strength: "Documented: any good dictionary tells you where these words come from",
      strengthAr: "موثّق: وأيُّ معجمٍ جيّدٍ يقول لك من أين جاءت هذه الكلمات"
    },
    {
      id: "tk-clean",
      title: "Washing, soap, and perfume",
      titleAr: "النظافة والصابون والعطر",
      what: "People tell this one in a very exaggerated way, so let us say it carefully. The part that can be proved is strong. The part that most people repeat is not.\n\n**Begin with why.** In Islam, washing is not a matter of taste. It is part of worship. There is wudu for the five prayers. There is a full bath, ghusl, after a husband and wife have been together. The Prophet ﷺ said: \"the ghusl of Friday is obligatory upon everyone who has reached puberty\" (al-Bukhari 879); most scholars understand this as strongly urged. And the teeth: \"Were it not that I would burden my ummah, I would have ordered them to use the siwak at every prayer\" (al-Bukhari 887). People who must wash several times a day build cities that can bring them the water.\n\n**So the public bath was a part of the city, not a luxury.** When Arab writers such as al-Muqaddasi and Ibn Hawqal describe what a real city has, they count the bath together with the mosque, the market and the mill. The old books give very different numbers for the baths of each city, so we give no number here.\n\n**Hard soap.** If you boil olive oil with alkali (from the Arabic al-qili), you get a hard bar, where people in ancient times had mostly known soft soap. The recipe is written in Arabic books on crafts. And the soaps of Aleppo and Nablus, still named after their cities, are made in much the same way today.\n\n**Perfume from steam.** In Baghdad, in the ninth century, al-Kindi wrote a book on making perfume, with more than a hundred recipes for scented oils and waters, and a description of the tool. That tool is the point. You boil the plant and catch the steam, in a pot called al-anbiq, and so English says alembic. From the same kind of work come the words alcohol, alkali, elixir and chemistry.\n\n**And this is the part that is NOT true. We say it on purpose.** Europeans did not invent perfume to cover a bad smell. Perfume is thousands of years older than all this: Egypt, Iraq, India, Greece and Rome used it a lot, in worship and in medicine long before it was for beauty. And towns in Europe in the Middle Ages had public baths of their own. They were closed LATER, from about the sixteenth to the eighteenth century, because people were afraid of the plague. So “they never washed” is about the wrong time, and it is exaggerated.\n\nWhat we can prove is smaller, and much stronger. A duty to wash gave the cities running water, a trade in soap, and a way to make perfume from steam, and the English words for the tools are still Arabic. Nobody can argue with that. The other story can be knocked down, and when it falls, the true half falls with it.",
      whatAr: "يحكي الناس هذه القصّة بمبالغةٍ شديدة، فلنقلها بحذر. فالجزء الذي يمكن إثباته قويّ. والجزء الذي يردّده أكثر الناس ليس كذلك.\n\n**ابدأ بالسؤال: لماذا؟** النظافة في الإسلام ليست مسألة ذوق، بل جزءٌ من العبادة. فهناك الوضوء للصلوات الخمس. وهناك الغُسل بعد الجماع. وقال النبيّ ﷺ: «غُسْلُ يَوْمِ الْجُمُعَةِ وَاجِبٌ عَلَى كُلِّ مُحْتَلِمٍ» (البخاري ٨٧٩)، وأكثر العلماء يفهمونه على أنه مطلوبٌ طلبًا مؤكَّدًا. وكذلك الأسنان: «لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ مَعَ كُلِّ صَلَاةٍ» (البخاري ٨٨٧). ومن عليهم أن يغتسلوا مرّاتٍ في اليوم يبنون مدنًا تستطيع أن توصل إليهم الماء.\n\n**فالحمّام العامّ كان جزءًا من المدينة، لا رفاهية.** وحين يصف كُتّابٌ عربٌ مثل المقدسي وابن حوقل ما الذي يجعل المدينة مدينة، يعدّون الحمّام مع المسجد والسوق والطاحونة. وتختلف الكتب القديمة كثيرًا في عدد حمّامات كلّ مدينة، فلم نذكر هنا رقمًا.\n\n**والصابون الصلب.** إذا غليتَ زيت الزيتون مع القِلْي (ومنه كلمة alkali) خرج لك قالبٌ صلب، وكان الناس في القديم يعرفون الصابون الليّن غالبًا. والطريقة مكتوبةٌ في كتب الصناعات العربية. وصابون حلب وصابون نابلس، وما زالا يحملان اسم المدينتين، يُصنعان اليوم بالطريقة نفسها تقريبًا.\n\n**والعطر من البخار.** في بغداد، في القرن الثالث الهجري (التاسع الميلادي)، كتب الكِنديّ كتابًا في صناعة العطر، فيه أكثر من مئة وصفةٍ للزيوت والمياه المعطّرة، ووصفُ الأداة. وهذه الأداة هي المهمّ. تغلي النبات وتجمع بخاره في وعاءٍ اسمه الإنبيق، ومنه تقول الإنجليزية alembic. ومن العمل نفسه جاءت كلمات alcohol من الكُحْل، وalkali من القِلْي، وelixir من الإكسير، وchemistry من الكيمياء.\n\n**وهذا هو الجزء غير الصحيح، ونقوله عن قصد.** لم يخترع الأوروبيّون العطر ليغطّوا رائحةً كريهة. فالعطر أقدم من هذا كلّه بآلاف السنين: استعملته مصر والعراق والهند واليونان وروما كثيرًا، في العبادة والطبّ قبل أن يكون للزينة بزمنٍ طويل. وكان في مدن أوروبا في العصور الوسطى حمّاماتٌ عامّةٌ أيضًا. وإنما أُغلقت **بعد ذلك**، من القرن السادس عشر إلى الثامن عشر تقريبًا، لأنّ الناس خافوا من الطاعون. فقولهم «لم يكونوا يستحمّون» يتكلّم عن الزمن الخطأ، وفيه مبالغة.\n\nوالذي نستطيع إثباته أصغر من ذلك، وأقوى بكثير. فواجبُ النظافة أعطى المدن ماءً جاريًا، وتجارةً في الصابون، وطريقةً لصنع العطر من البخار، وما زالت أسماء الأدوات في الإنجليزية عربية. ولا يستطيع أحدٌ أن يجادل في هذا. أمّا القصّة الأخرى فيمكن إسقاطها، وإذا سقطت سقط معها النصف الصحيح.",
      strength: "Sahih al-Bukhari 879 and 887; al-Kindi's book survives in a published edition; the etymologies are settled. The claim about Europeans and perfume is FALSE and is refused here",
      strengthAr: "صحيح البخاري ٨٧٩ و٨٨٧؛ وكتاب الكِنديّ باقٍ وله طبعةٌ منشورة؛ والاشتقاقات مقرَّرة. وأمّا الدعوى في الأوروبيين والعطر فباطلةٌ وقد رُدّت هنا"
    },
    {
      id: "tk-honest",
      title: "And this is what is NOT true. We say it on purpose",
      titleAr: "وهذا ما ليس صحيحًا، ونقوله عن قصد",
      what: "This site tells you how strong every hadith is, even when a famous one is not authentic. We owe you the same honesty here. It does not make the argument weaker. It is the reason why nobody can answer it.\n\nSo: not everything on social media about Muslim inventions is true. Some of it is exaggerated, some rests on one late source, and some is simply wrong. The flight of Ibn Firnas comes to us from a historian who wrote more than seven hundred years later, and his card says so. The story of ar-Razi and the hanging meat was told by others, not by him. Many Latin books on chemistry with the name “Geber” were written by Europeans, not by Jabir. And the old histories give very different numbers for the library of Cordoba.\n\nWhy do we insist on this? Because when one exaggerated claim falls, people throw out everything that stood beside it. There is no need to risk that. Al-Khwarizmi's book exists. Ibn al-Haytham's tests are there to read. Ibn ash-Shatir's drawings are in the manuscript, those of Copernicus are in print, and anyone can put them side by side. All this needs no help. Say it exactly as it is, and nobody can answer it.",
      whatAr: "يقول لك هذا الموقع كم هو قويٌّ كلُّ حديث، حتى إذا كان المشهور غير صحيح. ولك علينا الأمانة نفسها هنا. وهي لا تُضعف الحجّة، بل هي السبب في أنّ أحدًا لا يستطيع أن يردّها.\n\nفليس كلُّ ما في وسائل التواصل عن اختراعات المسلمين صحيحًا. بعضه مبالَغٌ فيه، وبعضه يقوم على مصدرٍ واحدٍ متأخّر، وبعضه خطأٌ وانتهى. فطيران ابن فرناس جاءنا من مؤرّخٍ كتب بعده بأكثر من سبعمئة سنة، وبطاقته تقول ذلك. وقصّة الرازي واللحم المعلَّق حكاها غيره لا هو. وكتبٌ لاتينيةٌ كثيرةٌ في الكيمياء عليها اسم Geber كتبها أوروبيّون لا جابر. وكتب التاريخ القديمة تعطي أرقامًا مختلفةً جدًّا لمكتبة قرطبة.\n\nولماذا نصرّ على هذا؟ لأنه إذا سقطت معلومةٌ واحدةٌ مبالَغٌ فيها، رمى الناس كلَّ ما كان بجانبها. ولا حاجة إلى هذه المخاطرة. فكتاب الخوارزمي موجود. وتجارب ابن الهيثم يمكنك أن تقرأها. ورسوم ابن الشاطر في المخطوط، ورسوم كوبرنيكوس في المطبوع، ويستطيع أيُّ أحدٍ أن يضعها جنبًا إلى جنب. وهذا كلُّه لا يحتاج إلى مساعدة. قله كما هو، فلن يستطيع أحدٌ أن يردّه.",
      strength: "This is the site's own rule, applied to history the same way it is applied to hadith",
      strengthAr: "وهذه قاعدة الموقع نفسها، طُبّقت على التاريخ كما تُطبَّق على الحديث"
    },
    {
      id: "tk-fair",
      title: "And one thing to say for us, fairly",
      titleAr: "وشيءٌ يُقال لنا، بإنصاف",
      what: "Christians, Jews and Sabians worked in the House of Wisdom in Baghdad. Hunayn ibn Ishaq, the greatest of the translators, was a Christian. Thabit ibn Qurra, the mathematician, was a Sabian. They were paid and honoured, and their names stood on their work.\n\nThis is not a stain on that civilisation. It is one of the best things you can say about it: it was sure enough of itself to look for knowledge wherever it was, and to name the man who brought it. There is a famous saying, reported from the Prophet ﷺ in at-Tirmidhi and Ibn Majah: “Wisdom is the lost property of the believer; wherever he finds it he has the best right to it.” We must add that its chain is weak, though scholars agree that the meaning is right.\n\nNotice that confidence today. When this civilisation was at its highest, it took knowledge from Greece, India, Persia and China and did not feel small. It wrote its own name honestly next to theirs. What came in place of that confidence is part of the answer to the question why it ended.",
      whatAr: "كان في بيت الحكمة ببغداد نصارى ويهودٌ وصابئة. وكان حُنين بن إسحاق، أعظم المترجمين، نصرانيًّا. وكان ثابت بن قرّة، عالم الرياضيات، صابئًا. وكانوا يأخذون رواتبهم ويُكرَمون، وأسماؤهم على أعمالهم.\n\nوليس هذا عيبًا في تلك الحضارة. بل هو من أحسن ما يُقال فيها: أنها كانت واثقةً من نفسها، فتطلب العلم أينما كان، وتسمّي الرجل الذي جاء به. وهناك كلمةٌ مشهورةٌ تُروى عن النبيّ ﷺ عند الترمذي وابن ماجه: «الحكمة ضالّة المؤمن، حيث وجدها فهو أحقّ بها». ويجب أن نضيف أنّ إسنادها ضعيف، وإن كان العلماء متّفقين على أنّ معناها صحيح.\n\nوانتبه إلى هذه الثقة اليوم. فحين كانت هذه الحضارة في أعلى أيّامها أخذت العلم من اليونان والهند وفارس والصين ولم تشعر بأنها صغيرة. وكتبت اسمها بأمانةٍ بجانب أسمائهم. والذي جاء مكان هذه الثقة جزءٌ من جواب السؤال: لماذا انتهى ذلك كلُّه.",
      strength: "Documented for the translators; the saying about wisdom is weak in its chain — said plainly, as this site says it everywhere else",
      strengthAr: "موثّقٌ في شأن المترجمين؛ وأما كلمة «الحكمة ضالّة المؤمن» فإسنادها ضعيف — يُقال ذلك صراحةً كما يُقال في هذا الموقع في كلّ موضع"
    }
  ],
  close: "So what is the honest summary? Not a percentage. It is this. For about seven hundred years, most of the world's learning was in Muslim cities. Europe got its Greek learning back through Arabic, and built its sciences on what had been done in Baghdad, Cordoba, Cairo, Damascus, Maragha and Samarkand. And when the story was told afterwards, the names were turned into Latin, the sources were not mentioned, and the five hundred years in between were called dark. The knowledge was received. The debt was not written down.",
  closeAr: "فما هو المختصر الأمين؟ ليس نسبةً مئوية، بل هذا. نحو سبعمئة سنة، كان أكثر علم العالم في مدن المسلمين. واستعادت أوروبا علم اليونان من العربية، وبنت علومها على ما تمّ في بغداد وقرطبة والقاهرة ودمشق ومراغة وسمرقند. ولمّا حُكيت القصّة بعد ذلك، كُتبت الأسماء باللاتينية، ولم تُذكر المصادر، وسُمّيت الخمسمئة سنة التي بينهما عصور ظلام. فالعلم أُخذ. والدَّين لم يُكتب."
};
