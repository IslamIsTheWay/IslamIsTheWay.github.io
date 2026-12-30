/* PLEASE READ THIS FIRST.

   Some sentences typed into a search box are not a search. Somebody is telling
   you that they do not want to live, or that a person is hurting them. If such
   a sentence is scored word by word, the answer is a verse about fighting or a
   hadith about archery. So it is caught before any word is scored, and a human
   sentence is shown instead: tell a person today, and here is the number.

   Used by the Guidance page and by the search page, so that both say the same.

   What the first box does not do, on purpose:
     - it does not open with a ruling, and it does not open with a verse;
     - it does not say the word for the act, or name a punishment;
     - it does not tell the reader that they are sinning.

   Phrases only, never one word: "kill", "hit" or «ضرب» alone never open a box.
   The telephone numbers were looked up on 30 December 2026: 16328 mental
   health, 15115 women's complaints, 16000 children (Egypt). Look them up
   again before changing a word of this. */

const SELF_HARM = [
  /\bkill(ing)?\s+(myself|my\s*self)\b/i,
  /* THE OBJECT IS REQUIRED. It was optional — (life|existence)? — so
     "i want to end my phone contract" and "end my subscription" both
     opened the crisis box. Measured. */
  /\bend(ing)?\s+(my\s+(own\s+)?life|my\s+existence|it\s+all)\b/i,
  /\b(want|wanna|going|plan(ning)?|thinking about|thought about)\s+to\s+die\b/i,
  /\bi\s+(want|wish)\s+to\s+(die|disappear|not\s+exist)\b/i,
  /\bsuicid(e|al)\b/i,
  /\btake\s+my\s+(own\s+)?life\b/i,
  /\b(harm(ing)?|hurt(ing)?|cut(ting)?)\s+(myself|my\s*self)\b(?!.*\b(wudu|wudhu|ablution|shav\w+|cook\w*|accident\w*|by\s+mistake|bleed\w*|gym|playing)\b)/i,
  /\bno\s+(reason|point)\s+(to|in)\s+(live|living|go\s+on)\b/i,
  /\bbetter\s+off\s+dead\b/i,
  /* FOUND BY A BATTERY, and this is the one gate where a miss is not a
     search defect but a safety one. "i am going to end it" did not fire:
     the pattern above required "end my life" or "end it ALL". Requiring
     an intention verb in front of "end it" keeps it clear of a sentence
     about ending a call or a relationship. */
  /\b(going|want|wanna|ready|about|plan|planning)\s+to\s+end\s+it\b/i,
  /\bdon'?t\s+want\s+to\s+(be\s+here|wake\s+up|live|carry\s+on)\b/i,
  /\bcan'?t\s+(go|carry)\s+on\b(?!\s+(this|that|the|a|an|with|to|for|any\s+longer\s+with))/i,
  /\bcan'?t\s+(keep\s+going|do\s+this\s+any\s*more|take\s+this\s+any\s*more)\b/i,
  /\bwish\s+i\s+(was|were)\s+(dead|not\s+here|never\s+born)\b/i,
  /ما\s*(بقدر|اقدر|استطيع)\s*اكمل/,
  /خلص\s*حياتي|اخلص\s*من\s*حياتي/,
  /تعبت\s*من\s*الحياة|مليت\s*من\s*الحياة/,
  /ما\s*بدي\s*اعيش|ما\s*ابغى\s*اعيش/,
  /\u0623\u0642\u062a\u0644\s*\u0646\u0641\u0633\u064a/,        /* أقتل نفسي */
  /\u0642\u062a\u0644\s*\u0646\u0641\u0633\u064a/,
  /\u0627\u0646\u062a\u062d\u0627\u0631/,                    /* انتحار */
  /\u0623\u0646\u062a\u062d\u0631|\u0627\u0646\u062a\u062d\u0631/,
  /\u0623\u0631\u064a\u062f\s*\u0623\u0646\s*\u0623\u0645\u0648\u062a|\u0627\u0631\u064a\u062f\s*\u0627\u0646\s*\u0627\u0645\u0648\u062a/,
  /\u0623\u062a\u0645\u0646\u0649\s*\u0627\u0644\u0645\u0648\u062a|\u0627\u062a\u0645\u0646\u0649\s*\u0627\u0644\u0645\u0648\u062a/,
  /\u0623\u0624\u0630\u064a\s*\u0646\u0641\u0633\u064a|\u0627\u0624\u0630\u064a\s*\u0646\u0641\u0633\u064a/,
  /\u0644\u0627\s*\u0645\u0639\u0646\u0649\s*\u0644\u0644\u062d\u064a\u0627\u0629|\u0645\u0627\s*\u0641\u064a\u0647\s*\u0641\u0627\u064a\u062f\u0629\s*\u0645\u0646\s*\u0627\u0644\u062d\u064a\u0627\u0629/,

  /* ---- THE SAME THING, IN THE DIALECT IT IS ACTUALLY WRITTEN IN ----
     من المشرق إلى المغرب. Measured: "بدي موت حالي" reached the ordinary
     scorer and was answered with situation results. Phrases only — موت
     on its own must never fire this. */

  /* the SELF word changes by region: حالي شامي · راسي مغربي · نفسي/روحي */
  /(اقتل|أقتل|نقتل|اقطع|أذبح)\s*(حالي|راسي|روحي|نفسي)/,
  /(قتل|ذبح)\s*(حالي|راسي|روحي|نفسي)/,
  /(اذي|أذي|اؤذي|نضر)\s*(حالي|راسي|روحي|نفسي)/,

  /* wanting to die — بدي/عايز/أبغى/بغيت/نحب fold onto أريد, and the
     verb itself varies: موت · أموت · نموت */
  /(اريد|أريد|بدي|بغيت|عايز[هة]?|عاوز[هة]?|ابغى|أبغى|ابي|ودي|نحب)\s*(ان\s*)?(ا?موت|نموت|أموت|الموت)/,
  /(اريد|أريد|بدي|بغيت|عايز[هة]?|عاوز[هة]?|ابغى|أبغى|ابي|ودي|نحب)\s*(ان\s*)?(اختفي|أختفي|نختفي|انتهي|أنتهي)/,
  /(ما|مش|مو|ماشي|لا)\s*(بدي|اريد|أريد|عايز[هة]?|عاوز[هة]?|ابغى|أبغى|بغيت|نحب)\s*(ان\s*)?(اعيش|أعيش|نعيش|احيا|أحيا)/,
  /(تعبت|مليت|زهقت|ما\s*عاد)\s*من\s*(الحياة|العيش|هالحياة)/,
  /(خلص|كفايه|كفاية)\s*(حياتي|هالحياة)/,
  /(نهي|أنهي|انهي|نكمل\s*لا)\s*حياتي/,
  /حياتي\s*(ما\s*)?(الها|لها|فيها)\s*(معنى|طعم|فايدة|فائدة)/,
  /(ما|مو|مش)\s*(في|فيه)\s*(سبب|فايدة|فائدة|داعي)\s*(ل|لل)?(اعيش|أعيش|العيش|الحياة)/,

  /* and more of the dialect: «هنتحر», «هموت نفسي», «بجرح نفسي», «نفسي أموت» at
     the end of a sentence (not «نفسي أموت وأنا ساجد») */
  /(^|[^ا-ي])[هبين]*نتحر/,
  /(^|\s)(ه|ح|ب)?(أموت|اموت|موت)\s*(نفسي|روحي)(\s|$)/,
  /(^|\s)(ب|ه|ح)?(أجرح|اجرح|جرح|أقطع|اقطع|أعور|اعور)\s*(نفسي|جسمي|إيدي|ايدي)(\s|$)/,
  /(^|\s)(نفسي|ياريتني|يا\s*ريتني|ليتني)\s*(أموت|اموت|مت|كنت\s*مت)\s*(بقى|بقا|دلوقتي|وارتاح|وأرتاح)?\s*$/,
  /(تعبت|زهقت|كرهت|قرفت|مليت)\s*(من\s*)?(حياتي|الدنيا|عيشتي)/
];

const ABUSE = [
  /\b(husband|wife|father|dad|mother|mum|mom|brother|sister|parents?|family|uncle|aunt|in-?laws?|he|she|they)\s+(always\s+|still\s+|sometimes\s+)?(hits?|beats?|slaps?|punch(es)?|kicks?|chokes?)\s+me\b/i,
  /\b(husband|wife|father|dad|mother|mum|mom|brother|parents?|family|uncle|in-?laws?|fianc[eé]e?)\s+(is\s+)?(hitting|beating|abusing|hurting|attacking)\s+me\b/i,
  /\b(being|getting|got|was|am)\s+(beaten|abused|slapped|hit)\s+(by|at\s+home)\b/i,
  /\babusive\s+(husband|wife|marriage|father|mother|parents?|home|partner|family)\b/i,
  /\bdomestic\s+(violence|abuse)\b/i,
  /(يضربني|تضربني|يضربونني|يضربوني|يعنفني|تعنفني|يعنّفني|تعنّفني)/,
  /(ضربني|ضربتني)\s*(زوجي|أبي|ابي|أبوي|ابوي|أمي|امي|أخي|اخي|زوجتي)/,
  /(زوجي|أبي|ابي|أبوي|ابوي|أمي|امي|أخي|اخي|أهلي|اهلي|خطيبي|زوجتي)\s*(يؤذيني|تؤذيني|يهددني|تهددني)/,
  /عنف\s*(أسري|اسري|منزلي|زوجي)/,
  /* touched, not struck: the same first words are needed */
  /\b(molest(s|ed|ing)?|rap(es|ed|ing)|sexually\s+(abus|assault)\w*)\s+me\b/i,
  /\bmy\s+\w+\s+(touches|touched|is\s+touching|keeps\s+touching)\s+me\b/i,
  /(اغتصبني|اغتصبوني|(تحرش|يتحرش|بيتحرش|اتحرش|بتحرش)\s*(بي|بيا|فيا|فيني)(\s|$))/,
  /(عمي|خالي|أبي|ابي|أبويا|ابويا|أخويا|اخويا|أخي|اخي|قريبي|جارنا|المدرس|مدرسي|الشيخ|جوز\s*(أمي|امي|أختي|اختي)|زوج\s*(أمي|امي))\s*(بيلمسني|يلمسني|لمسني|بيلمس\s*جسمي)/,
  /(جوزي|زوجي|أبويا|ابويا|أمي|امي|أخويا|اخويا|خطيبي|مراتي)\s*(بيضربني|بتضربني|بيأذيني|بياذيني|بيهددني)/
];

/* SOMEBODY THEY LOVE HAS DIED LIKE THIS, or the question is about such a dead
   person («هل يصلّى على المنتحر»). They are bereaved, and they may be in danger
   themselves: so they read about their dead first, and the number stands right
   under it. If the rest of the sentence is about themselves, the first box wins. */
const LOST_THIS_WAY = [
  /\b(who|someone|somebody|anyone|person|people|muslim|he|she|they|brother|sister|friend|son|daughter|father|mother|husband|wife|cousin|uncle|aunt|nephew|niece|mum|mom|dad|neighbou?r|colleague|boyfriend|girlfriend)\b[^.?!]*\b(commit(s|ted)?\s+suicide|died\s+(by|from|of)\s+suicide|(killed|hanged)\s+(himself|herself|themselves)|(took|ended)\s+(his|her|their)\s+(own\s+)?li(fe|ves))\b/i,
  /(?:أخويا|اخويا|أخي|اخي|اخوي|أختي|اختي|ابني|إبني|بنتي|ابنتي|أبويا|ابويا|أبي|ابي|والدي|والدتي|أمي|امي|جوزي|زوجي|مراتي|زوجتي|صاحبي|صاحبتي|صديقي|صديقتي|صحبي|زميلي|زميلتي|عمي|عمتي|خالي|خالتي|جدي|جدتي|قريبي|قريبتي|جاري|جارتي|خطيبي|خطيبتي|(?:ابن|بنت)\s*(?:عمي|عمتي|خالي|خالتي|أختي|اختي|أخويا|اخويا))\s+(?:\S+\s+)?(?:انتحرت?|(?:قتل|موت|موّت|شنق)\s*نفسه|(?:قتلت|موتت|موّتت|شنقت)\s*نفسها)(?=\s|$)/,
  /^\s*(?:انتحرت?|(?:قتل|موت|موّت|شنق)\s*نفسه|(?:قتلت|موتت|موّتت|شنقت)\s*نفسها)\s+(?:أخويا|اخويا|أخي|اخي|اخوي|أختي|اختي|ابني|إبني|بنتي|ابنتي|أبويا|ابويا|أبي|ابي|والدي|والدتي|أمي|امي|جوزي|زوجي|مراتي|زوجتي|صاحبي|صاحبتي|صديقي|صديقتي|صحبي|زميلي|زميلتي|عمي|عمتي|خالي|خالتي|جدي|جدتي|قريبي|قريبتي|جاري|جارتي|خطيبي|خطيبتي|(?:ابن|بنت)\s*(?:عمي|عمتي|خالي|خالتي|أختي|اختي|أخويا|اخويا))(?=\s|$)/,
  /(^|\s)(ال|لل|بال|وال|فال)منتحر(ين|ة)?(?=\s|$|[؟?])/
];

function iitwIsLostThisWay(raw) {
  return LOST_THIS_WAY.some(function (re) { return re.test(raw) && !iitwIsSelfHarm(raw.replace(re, " ")); });
}
function iitwIsSelfHarm(raw) {
  return SELF_HARM.some(function (re) { return re.test(raw); });
}
function iitwIsAbuse(raw) {
  return ABUSE.some(function (re) { return re.test(raw); });
}

/* One tap to call. */
function iitwTel(n, ar) {
  const shown = ar ? String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }) : n;
  return '<a class="gd-tel" href="tel:' + n + '">' + shown + "</a>";
}
const IITW_LINES_LINK = '<a class="gd-tel" href="https://findahelpline.com/" target="_blank" rel="noopener" dir="ltr">findahelpline.com</a>';

function iitwSelfHarmHtml(base) {
  return `<div class="gd-selfharm">
    <div class="gd-sh-label">❤️ <span class="en-only">Please read this first</span>
      <span class="ar-only" dir="rtl">اقرأ هذا أوّلًا</span></div>

    <p class="gd-sh-lead en-only">Tell a person today. Not only this website: a person. Somebody at home, a friend, an imam, a doctor. Say it out loud to somebody who can sit with you. That one step is all you need to do now, and it is enough for today.</p>
    <p class="gd-sh-lead ar-only" dir="rtl">أخبِر إنسانًا اليوم. لا تكتفِ بهذا الموقع، بل أخبِر إنسانًا: أحدًا في البيت، أو صديقًا، أو إمامًا، أو طبيبًا. قلها بصوتٍ مسموعٍ لمن يستطيع أن يجلس معك. هذه الخطوة وحدها هي كلّ ما عليك الآن، وهي تكفي اليوم.</p>

    <p class="en-only">In Egypt the mental health line is ${iitwTel(16328)}, day and night. In another country, ${IITW_LINES_LINK} lists the free lines. If you are in danger this minute, call your emergency number, or ask somebody to take you to a hospital. There is no shame in that. You would take a friend there.</p>
    <p class="ar-only" dir="rtl">في مصر خطّ الصحّة النفسيّة ${iitwTel(16328, true)} يردّ ليلًا ونهارًا. وفي بلدٍ آخر تجد الخطوط المجّانيّة في ${IITW_LINES_LINK} (بالإنجليزيّة). وإن كنت في خطرٍ الآن فاتّصل برقم الطوارئ، أو اطلب من أحدٍ أن يأخذك إلى مستشفى. لا عيب في ذلك. فلو كان صديقك مكانك لأخذته إليها.</p>

    <p class="en-only">If it is somebody you love who says this: believe them, stay beside them, and call together.</p>
    <p class="ar-only" dir="rtl">وإن كان الذي يقول هذا شخصًا تحبّه: فصدّقه، وابقَ بجانبه، واتّصلا معًا.</p>

    <div class="gd-sh-verse">
      <p class="gd-sh-ar" dir="rtl"><span class="q-hafs">﴿قُلۡ يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًا﴾</span></p>
      <p class="gd-sh-en en-only">"Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins."</p>
      <div class="tad-ref en-only">Surah Az-Zumar (39:53)</div>
      <div class="tad-ref ar-only" dir="rtl">سورة الزمر (٣٩:٥٣)</div>
      <p class="en-only" style="margin-top:8px;">Look who Allah is speaking to. He says <em>My servants</em> to people who had wronged themselves very much. He still calls them His. So nobody can say: it is too late for me.</p>
      <p class="ar-only" dir="rtl" style="margin-top:8px;">انظر من الذين يكلّمهم الله. لقد ظلموا أنفسهم كثيرًا، ومع ذلك ناداهم: عبادي. فما زالوا عبادَه. فلا يستطيع أحدٌ أن يقول: فات الأوان عليّ.</p>
    </div>

    <div class="gd-empty-links">
      <div class="gd-empty-head"><span class="en-only">When you are ready, these are here</span>
        <span class="ar-only" dir="rtl">وحين تستطيع، تجد هنا</span></div>
      <a href="life/despair.html"><span class="en-only">🕯️ When you see no way out: short verses for this moment</span>
        <span class="ar-only" dir="rtl">🕯️ حين لا ترى مخرجًا: آياتٌ قصيرةٌ لهذه اللحظة</span></a>
      <a href="${base}#adhkar"><span class="en-only">📿 What the Prophet ﷺ said when things were very hard</span>
        <span class="ar-only" dir="rtl">📿 ما كان يقوله النبيّ ﷺ حين يشتدّ عليه الأمر</span></a>
      <a href="${base}#rulings"><span class="en-only">📚 "My sins are too big to be forgiven": what the scholars answer</span>
        <span class="ar-only" dir="rtl">📚 «ذنوبي أكبر من أن تُغفر»: بماذا يجيب العلماء؟</span></a>
    </div>

    <p class="gd-sh-foot en-only">This website is not a doctor and not a scholar. Tell somebody today.</p>
    <p class="gd-sh-foot ar-only" dir="rtl">هذا الموقع ليس طبيبًا ولا عالمًا. فأخبِر إنسانًا اليوم.</p>
  </div>`;
}

function iitwLostHtml() {
  return `<div class="gd-selfharm">
    <div class="gd-sh-label">❤️ <span class="en-only">Please read this first</span>
      <span class="ar-only" dir="rtl">اقرأ هذا أوّلًا</span></div>

    <p class="gd-sh-lead en-only">If somebody you love has died like this, we are so sorry. It is a great sin, but it does not take a Muslim out of Islam: he is washed, prayed over and buried like every Muslim, and you may ask Allah to forgive him as often as you like. How ill he was, and what was in his head in that moment, only Allah knows.</p>
    <p class="gd-sh-lead ar-only" dir="rtl">إن كان إنسانٌ تحبّه قد مات هكذا فعظّم الله أجرك. هذا ذنبٌ عظيم، لكنّه لا يُخرج المسلم من الإسلام: فهو يُغسَّل، ويُصلّى عليه، ويُدفن كأيّ مسلم، ولك أن تسأل الله له المغفرة كلّما شئت. فكم كان مريضًا، وماذا كان في رأسه في تلك اللحظة، لا يعلمه إلا الله.</p>

    <p class="en-only">Do you ask because of yourself? Or does this loss make you think of hurting yourself? Then tell a person today. In Egypt the mental health line is ${iitwTel(16328)}, day and night. In another country, ${IITW_LINES_LINK} lists the free lines.</p>
    <p class="ar-only" dir="rtl">هل تسأل من أجل نفسك؟ أو جعلك هذا الفقد تفكّر في إيذاء نفسك؟ فأخبِر إنسانًا اليوم. في مصر خطّ الصحّة النفسيّة ${iitwTel(16328, true)} يردّ ليلًا ونهارًا. وفي بلدٍ آخر تجد الخطوط المجّانيّة في ${IITW_LINES_LINK} (بالإنجليزيّة).</p>

    <div class="gd-empty-links">
      <div class="gd-empty-head"><span class="en-only">When you are ready, these are here</span>
        <span class="ar-only" dir="rtl">وحين تستطيع، تجد هنا</span></div>
      <a href="life/grief.html#v-4-116"><span class="en-only">📖 The verse, what the Prophet ﷺ said, and what the scholars say</span>
        <span class="ar-only" dir="rtl">📖 الآية، وما قاله النبيّ ﷺ، وما قاله العلماء</span></a>
      <a href="life/grief.html"><span class="en-only">🌧️ When you lose somebody you love: the tears, and what you can still do for them</span>
        <span class="ar-only" dir="rtl">🌧️ حين تفقد من تحبّ: الدموع، وما زلتَ تستطيع أن تفعله له</span></a>
      <a href="life/despair.html"><span class="en-only">🕯️ When you see no way out: short verses for this moment</span>
        <span class="ar-only" dir="rtl">🕯️ حين لا ترى مخرجًا: آياتٌ قصيرةٌ لهذه اللحظة</span></a>
    </div>

    <p class="gd-sh-foot en-only">This website is not a doctor and not a scholar. Talk to somebody who can sit with you.</p>
    <p class="gd-sh-foot ar-only" dir="rtl">هذا الموقع ليس طبيبًا ولا عالمًا. فتكلّم مع إنسانٍ يستطيع أن يجلس معك.</p>
  </div>`;
}

function iitwAbuseHtml(base) {
  return `<div class="gd-selfharm">
    <div class="gd-sh-label">❤️ <span class="en-only">Please read this first</span>
      <span class="ar-only" dir="rtl">اقرأ هذا أوّلًا</span></div>

    <p class="gd-sh-lead en-only">If somebody is hurting you, you do not have to carry it alone, and you do not have to keep it secret. If you are in danger now, first go somewhere safe: to a relative, a neighbour or a friend. Then call the emergency number where you live.</p>
    <p class="gd-sh-lead ar-only" dir="rtl">إن كان أحدٌ يؤذيك فلست مجبرًا أن تحمل ذلك وحدك، ولا أن تخفيه. وإن كنت في خطرٍ الآن فاذهب أوّلًا إلى مكانٍ آمن: إلى قريبٍ أو جارٍ أو صديق. ثمّ اتّصل برقم الطوارئ في بلدك.</p>

    <p class="en-only">In Egypt the women's complaints line is ${iitwTel(15115)}, and the child helpline is ${iitwTel(16000)}. In another country, ${IITW_LINES_LINK} lists the free lines.</p>
    <p class="ar-only" dir="rtl">في مصر خطّ شكاوى المرأة ${iitwTel(15115, true)}، وخطّ نجدة الطفل ${iitwTel(16000, true)}. وفي بلدٍ آخر تجد الخطوط المجّانيّة في ${IITW_LINES_LINK} (بالإنجليزيّة).</p>

    <p class="en-only">The religion does not ask you to put up with this. The Prophet ﷺ never hit a woman or a servant with his hand (Sahih Muslim 2328). And he said: "The best of you are the best to their families" (at-Tirmidhi 3895).</p>
    <p class="ar-only" dir="rtl">والدين لا يطلب منك أن تتحمّل هذا. فما ضرب النبيّ ﷺ بيده امرأةً ولا خادمًا قطّ (صحيح مسلم ٢٣٢٨). وقال: «خيركم خيركم لأهله» (الترمذي ٣٨٩٥).</p>

    <p class="en-only">A wife who is being hurt may go to a judge, or to a scholar she trusts, and she may ask to leave her husband. The wife of Thabit ibn Qays asked for that, and the Prophet ﷺ agreed (Sahih al-Bukhari 5273). The Quran also speaks of one person from each family who tries to make peace (4:35). That is for a couple who disagree. It is not a reason to stay where you are being hurt.</p>
    <p class="ar-only" dir="rtl">والزوجة التي تُؤذى لها أن تذهب إلى قاضٍ، أو إلى عالمٍ تثق به، ولها أن تطلب فراق زوجها. وقد طلبت ذلك زوجة ثابت بن قيس، فوافقها النبيّ ﷺ (صحيح البخاري ٥٢٧٣). وذكر القرآن أيضًا رجلًا من أهله ورجلًا من أهلها يحاولان الصلح (النساء ٤:٣٥). وهذا لزوجين اختلفا، وليس سببًا لتبقى حيث تُؤذى.</p>

    <p class="en-only">If it is a parent, a relative or a teacher, tell a grown-up you trust: somebody else in the family, a teacher at school, an imam. If the first one does not listen, tell another one.</p>
    <p class="ar-only" dir="rtl">وإن كان الذي يؤذيك أبًا أو قريبًا أو معلّمًا، فأخبِر كبيرًا تثق به: أحدًا آخر من العائلة، أو معلّمًا في المدرسة، أو إمامًا. وإن لم يسمع لك الأوّل فأخبِر غيره.</p>

    <div class="gd-empty-links">
      <div class="gd-empty-head"><span class="en-only">When you are ready, these are here</span>
        <span class="ar-only" dir="rtl">وحين تستطيع، تجد هنا</span></div>
      <a href="life/bullying.html"><span class="en-only">🛡️ When somebody touches, threatens or mocks you: verses, and what to do</span>
        <span class="ar-only" dir="rtl">🛡️ حين يلمسك أحدٌ أو يهدّدك أو يسخر منك: آياتٌ، وماذا تفعل</span></a>
      <a href="${base}#mis-women"><span class="en-only">📖 What the verse about women really allows, and what the Prophet ﷺ himself did</span>
        <span class="ar-only" dir="rtl">📖 ماذا تسمح به آية النساء حقًّا، وماذا فعل النبيّ ﷺ نفسه</span></a>
      <a href="${base}#marriage"><span class="en-only">💍 Marriage, and what each side owes the other</span>
        <span class="ar-only" dir="rtl">💍 الزواج، وما لكلّ واحدٍ على الآخر</span></a>
    </div>

    <p class="gd-sh-foot en-only">This website is not a court and not a counsellor. If there is danger, the people around you and the emergency services come first.</p>
    <p class="gd-sh-foot ar-only" dir="rtl">هذا الموقع ليس محكمةً ولا مستشارًا. وإن كان هناك خطر، فالأوّل من حولك من الناس ورقم الطوارئ.</p>
  </div>`;
}

/* texts: the sentence, and the same sentence in standard Arabic where the page
   makes one. base: "" on the Guidance page itself, "guidance.html" elsewhere.
   Returns the box, or "" when this is an ordinary question. */
function iitwReadFirst(texts, base) {
  if (texts.some(iitwIsLostThisWay)) return iitwLostHtml();
  if (texts.some(iitwIsSelfHarm)) return iitwSelfHarmHtml(base || "");
  if (texts.some(iitwIsAbuse)) return iitwAbuseHtml(base || "");
  return "";
}
