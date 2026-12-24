/* =========================================
   سَكينة — منطق التطبيق وحفظ البيانات محلياً
   ========================================= */

const STORAGE_KEYS = {
  journeyStart: "sakina_journey_start",
  relapseCount: "sakina_relapse_count",
  privateLogs: "sakina_private_logs",
  tasks: "sakina_daily_tasks",
  reasons: "sakina_distance_reasons",
  quizResult: "sakina_quiz_result",
  notifSettings: "sakina_notif_settings",
  lastCelebratedDay: "sakina_last_celebrated_day",
  quranSurahsCache: "sakina_quran_surahs_v1",
  quranBookmark: "sakina_quran_bookmark_page",
  quranLastPage: "sakina_quran_last_page",
  quranTheme: "sakina_mushaf_theme",
  quranReciter: "sakina_quran_reciter",
  prayerLocation: "sakina_prayer_location",
  prayerTracker: "sakina_prayer_tracker",
  tasbihState: "sakina_tasbih_state",
  tasbihCustomList: "sakina_tasbih_custom"
};

const ADHKAR_DATA = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "مرة واحدة" },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", count: 1, note: "مرة واحدة" },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3, note: "3 مرات" },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, note: "3 مرات" },
    { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7, note: "7 مرات — يكفيك الله ما أهمك" }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "مرة واحدة" },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1, note: "مرة واحدة" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3, note: "3 مرات" },
    { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.", count: 3, note: "3 مرات" }
  ],
  afterPrayer: [
    { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً)، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1, note: "بعد السلام مباشرة" },
    { text: "سُبْحَانَ اللَّهِ.", count: 33, note: "33 مرة" },
    { text: "الْحَمْدُ لِلَّهِ.", count: 33, note: "33 مرة" },
    { text: "اللَّهُ أَكْبَرُ.", count: 33, note: "33 مرة" },
    { text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.", count: 1, note: "مرة واحدة" }
  ],
  sleep: [
    { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1, note: "عند النوم" },
    { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3, note: "3 مرات عند النوم" },
    { text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", count: 1, note: "عند الاستيقاظ" }
  ],
  calmDuas: [
    { text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.", count: 3, note: "دعوة ذي النون لتفريج الكرب" },
    { text: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ... أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.", count: 1, note: "دعاء الهم والحزن" },
    { text: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ.", count: 3, note: "دعاء السكينة والتوكل" },
    { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 3, note: "3 مرات" }
  ]
};

const DEFAULT_TASBIH_LIST = [
  { id: "ts1", text: "أستغفر الله وأتوب إليه", target: 100 },
  { id: "ts2", text: "سبحان الله", target: 33 },
  { id: "ts3", text: "الحمد لله", target: 33 },
  { id: "ts4", text: "الله أكبر", target: 33 },
  { id: "ts5", text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", target: 100 },
  { id: "ts6", text: "اللهم صلّ وسلم على نبينا محمد", target: 100 }
];

// أرقام الصفحات الافتتاحية لكل سورة في مصحف المدينة (1 إلى 604)
const SURAH_START_PAGES = [
  1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,
  322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,
  477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,
  551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,
  586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,
  600,600,601,601,601,602,602,602,603,603,603,604,604,604
];

// أرقام الصفحات الافتتاحية للأجزاء الـ 30 في مصحف المدينة
const JUZ_START_PAGES = [
  1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,
  302,322,342,362,382,402,422,442,462,482,502,522,542,562,582
];

const QURAN_RECITERS = {
  basit: {
    name: "الشيخ عبد الباسط عبد الصمد (مجوّد)",
    baseUrl: "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/"
  },
  minshawi: {
    name: "الشيخ محمد صديق المنشاوي (مجوّد)",
    baseUrl: "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/"
  },
  husary: {
    name: "الشيخ محمود خليل الحصري (مجوّد)",
    baseUrl: "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/"
  },
  mustafa: {
    name: "الشيخ مصطفى إسماعيل (مجوّد)",
    baseUrl: "https://server8.mp3quran.net/mustafa/Almusshaf-Al-Mojawwad/"
  },
  maher: {
    name: "الشيخ ماهر المعيقلي (مرتل هادئ)",
    baseUrl: "https://server12.mp3quran.net/maher/"
  },
  yasser: {
    name: "الشيخ ياسر الدوسري (مرتل هادئ)",
    baseUrl: "https://server11.mp3quran.net/yasser/"
  }
};

const CALM_VERSES = [
  {
    text: "«أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»",
    ref: "سورة الرعد • آية 28",
    audio: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/013028.mp3"
  },
  {
    text: "«وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰ أَن تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَّكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ»",
    ref: "سورة البقرة • آية 216",
    audio: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/002216.mp3"
  },
  {
    text: "«فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا»",
    ref: "سورة الشرح • آية 5-6",
    audio: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/094005.mp3"
  },
  {
    text: "«وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ»",
    ref: "سورة الضحى • آية 5",
    audio: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/093005.mp3"
  },
  {
    text: "«لَا تَدْرِي لَعَلَّ اللَّهَ يُحْدِثُ بَعْدَ ذَٰلِكَ أَمْرًا»",
    ref: "سورة الطلاق • آية 1",
    audio: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/065001.mp3"
  },
  {
    text: "«قُلْ إِن يَعْلَمِ اللَّهُ فِي قُلُوبِكُمْ خَيْرًا يُؤْتِكُمْ خَيْرًا مِّمَّا أُخِذَ مِنكُمْ»",
    ref: "سورة الأنفال • آية 70",
    audio: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/008070.mp3"
  }
];

const DEFAULT_NOTIF_SETTINGS = {
  enabled: false,
  time: "22:00",
  types: {
    newDay: true,
    support: true,
    tasks: true
  },
  lastNotifiedDate: ""
};

let swRegistration = null;

// اقتباسات أدبية واقعية وهادئة
const DAILY_QUOTES = [
  "«أنت لا تفقد شخصاً حين تبتعد، أنت تستعيد نفسك التي تبعثرت في انتظاره.»",
  "«الشوق ليس دليلاً على أن العودة صحيحة؛ أحياناً هو مجرد عادة قديمة تطلب طعامها.»",
  "«الهدوء الذي تبحث عنه في رسالة منهم، موجود في اللحظة التي تقرر فيها ألا تنتظرها.»",
  "«بعض الأبواب لا تُغلق قسوةً، بل رحمةً بقلبك الذي تعب من الوقوف عند العتبة.»",
  "«سيتلاشى الثقل تدريجياً.. ليس لأنك نسيت، بل لأنك كبرت وتجاوزت.»"
];

const RELAPSE_MESSAGES = [
  "لا تقسُ على نفسك. التعافي ليس خطاً مستقيماً، والوعي الذي جعلك تعود إلى هنا الآن أقوى من لحظة الضعف التي مرت.",
  "تواصلت؟ لا بأس. خذ نفساً عميقاً، تعلّم ما الذي أثار لحظة الضعف هذه، ولنبدأ من جديد بهدوء دون جلد للذات.",
  "أنت إنسان، والمشاعر قد تغلبنا أحياناً. المهم أنك لم تستسلم للفوضى وقررت العودة لمساحتك الآمنة فوراً."
];

const EMERGENCY_MESSAGES = [
  "هذه لحظة اشتياق عابرة وليست قراراً حقيقياً. امنح نفسك دقيقتين فقط قبل أي تصرف قد تندم عليه بعد ساعة.",
  "اسأل نفسك بصدق: هل تريد هذا الشخص كما هو فعلاً، أم تريد فقط تسكين ألم الفراغ الآن؟",
  "الرسالة التي تفكر في إرسالها لن تمنحك الطمأنينة التي تتخيلها، بل ستعيدك لنقطة القلق والانتظار.",
  "تذكّر كم تعبت لتصل إلى هدوئك اليوم. لا تفرّط في سلامك مقابل لحظة اندفاع عابرة."
];

const DEFAULT_TASKS = [
  { id: "t1", text: "المشي أو ممارسة الرياضة لمدة 20 دقيقة", done: false },
  { id: "t2", text: "الخروج مع الأصدقاء أو مهاتفة شخص قريب", done: false },
  { id: "t3", text: "قراءة 10 صفحات من كتاب أو مقال مفيد", done: false },
  { id: "t4", text: "تحضير كوب قهوة أو شاي والاستمتاع به بهدوء", done: false },
  { id: "t5", text: "ترتيب الغرفة وتجديد هواء المكان", done: false }
];

const DEFAULT_REASONS = [
  "أستحق علاقة واضحة ومطمئنة لا تستهلك طاقتي في القلق.",
  "العودة لنفس الدائرة ستعطيني نفس الألم الذي هربت منه.",
  "احترامي لنفسي وسلامي النفسي أولى من لحظة اشتياق عابرة."
];

const QUIZ_QUESTIONS = [
  {
    q: "كم مرة تتفقد حساباتهم أو آخر ظهور لهم خلال اليوم؟",
    options: [
      { label: "بشكل شبه مستمر طوال اليوم", score: 3 },
      { label: "عدة مرات، خاصة في المساء أو وقت الفراغ", score: 2 },
      { label: "نادراً أو توقفت تماماً عن المراقبة", score: 1 }
    ]
  },
  {
    q: "كيف تتعامل مع فكرة إرسال رسالة أو الاتصال بهم؟",
    options: [
      { label: "أشعر برغبة ملحة جداً ويصعب عليّ مقاومتها", score: 3 },
      { label: "تراودني الفكرة أحياناً لكنني أتمالك نفسي", score: 2 },
      { label: "لم أعد أرى جدوى من التواصل وأحترم قراري بالبعد", score: 1 }
    ]
  },
  {
    q: "ما مدى تأثير التفكير بهم على يومك ونومك ومهامك؟",
    options: [
      { label: "يشتت تركيزي ويؤثر بوضوح على يومي ونومي", score: 3 },
      { label: "يأتي على شكل موجات متقطعة ثم يهدأ", score: 2 },
      { label: "أمارس يومي بشكل طبيعي ومستقر غالباً", score: 1 }
    ]
  },
  {
    q: "عندما تتذكر العلاقة، ما الذي يغلب على تفكيرك؟",
    options: [
      { label: "أتذكر اللحظات الجميلة فقط وأتمنى لو تعود", score: 3 },
      { label: "أتأرجح بين الحنين وتذكّر أسباب البعد", score: 2 },
      { label: "أراها بواقعية كمرحلة انتهت وتعلمت منها", score: 1 }
    ]
  },
  {
    q: "كيف تنظر إلى مستقبلك وحياتك بدون وجود هذا الشخص؟",
    options: [
      { label: "أشعر بفراغ كبير وصعوبة في تخيل الحياة بدونهم", score: 3 },
      { label: "أعلم أنني سأتجاوز، لكنني ما زلت أحتاج وقتاً", score: 2 },
      { label: "أشعر بحماس هادئ لاستعادة نفسي وبناء أيامي", score: 1 }
    ]
  }
];

// أدوات مساعدة للتخزين المحلي
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatArabicDate(timestamp) {
  return new Date(timestamp).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// =========================================
// 0. الاقتباس اليومي
// =========================================
function initDailyQuote() {
  const quoteEl = document.getElementById("dailyQuote");
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % DAILY_QUOTES.length;
  quoteEl.textContent = DAILY_QUOTES[dayIndex];
}

// =========================================
// 1. عداد أيام التعافي (No Contact Counter)
// =========================================
let counterInterval = null;

function initCounter() {
  const startBtn = document.getElementById("startJourneyBtn");
  const relapseBtn = document.getElementById("relapseBtn");
  const relapseModal = document.getElementById("relapseModal");
  const confirmRelapseBtn = document.getElementById("confirmRelapseBtn");
  const cancelRelapseBtn = document.getElementById("cancelRelapseBtn");
  const closeRelapseModalBtn = document.getElementById("closeRelapseModalBtn");
  const dismissSupportBtn = document.getElementById("dismissSupportBtn");

  startBtn.addEventListener("click", () => {
    localStorage.setItem(STORAGE_KEYS.journeyStart, String(Date.now()));
    localStorage.setItem(STORAGE_KEYS.lastCelebratedDay, "0");
    renderCounterState();
    showToast("بدأت رحلة تعافيك الآن.. خطوة شجاعة نحو سلامك.");
  });

  relapseBtn.addEventListener("click", () => {
    relapseModal.classList.remove("hidden");
  });

  const closeRelapse = () => relapseModal.classList.add("hidden");
  cancelRelapseBtn.addEventListener("click", closeRelapse);
  closeRelapseModalBtn.addEventListener("click", closeRelapse);
  relapseModal.addEventListener("click", (e) => {
    if (e.target === relapseModal) closeRelapse();
  });

  confirmRelapseBtn.addEventListener("click", () => {
    const currentRelapses = Number(localStorage.getItem(STORAGE_KEYS.relapseCount) || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.relapseCount, String(currentRelapses));
    localStorage.setItem(STORAGE_KEYS.journeyStart, String(Date.now()));
    closeRelapse();
    renderCounterState();

    const banner = document.getElementById("relapseSupportBanner");
    const text = document.getElementById("relapseSupportText");
    text.textContent = RELAPSE_MESSAGES[currentRelapses % RELAPSE_MESSAGES.length];
    banner.classList.remove("hidden");
  });

  dismissSupportBtn.addEventListener("click", () => {
    document.getElementById("relapseSupportBanner").classList.add("hidden");
  });

  renderCounterState();
}

function renderCounterState() {
  const startRaw = localStorage.getItem(STORAGE_KEYS.journeyStart);
  const notStartedEl = document.getElementById("counterNotStarted");
  const activeEl = document.getElementById("counterActive");
  const badgeEl = document.getElementById("streakBadge");

  if (counterInterval) {
    clearInterval(counterInterval);
    counterInterval = null;
  }

  if (!startRaw) {
    notStartedEl.classList.remove("hidden");
    activeEl.classList.add("hidden");
    badgeEl.textContent = "مستعد للبداية";
    return;
  }

  const startTs = Number(startRaw);
  notStartedEl.classList.add("hidden");
  activeEl.classList.remove("hidden");

  const updateTick = () => {
    const diff = Math.max(0, Date.now() - startTs);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("daysVal").textContent = days;
    document.getElementById("hoursVal").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutesVal").textContent = String(minutes).padStart(2, "0");
    document.getElementById("secondsVal").textContent = String(seconds).padStart(2, "0");

    if (days === 0) badgeEl.textContent = "بداية شجاعة";
    else if (days < 7) badgeEl.textContent = "الأسبوع الأول";
    else if (days < 21) badgeEl.textContent = "ثبات متصاعد";
    else badgeEl.textContent = "مساحة تعافٍ ناضجة";

    document.getElementById("counterMeta").textContent = `بدأت هذه المرحلة في ${formatArabicDate(startTs)}`;

    const lastDay = Number(localStorage.getItem(STORAGE_KEYS.lastCelebratedDay) || 0);
    if (days > lastDay) {
      localStorage.setItem(STORAGE_KEYS.lastCelebratedDay, String(days));
      const msg = `أتممت اليوم ${days} في رحلة التعافي! فخورون بثباتك.`;
      showToast(msg);
      const settings = loadJSON(STORAGE_KEYS.notifSettings, DEFAULT_NOTIF_SETTINGS);
      if (settings.enabled && settings.types.newDay) {
        sendSystemNotification("إنجاز يوم جديد في عاشق", msg);
      }
    }
  };

  updateTick();
  counterInterval = setInterval(updateTick, 1000);
}

// =========================================
// 2. مساحة التفريغ (رسائل لن تُرسل)
// =========================================
function initVentSpace() {
  const input = document.getElementById("ventInput");
  const overlay = document.getElementById("evaporateOverlay");
  const releaseBtn = document.getElementById("releaseBtn");
  const savePrivateBtn = document.getElementById("savePrivateBtn");
  const feedback = document.getElementById("ventFeedback");
  const toggleLogBtn = document.getElementById("toggleLogBtn");
  const logList = document.getElementById("privateLogList");

  const showFeedback = (msg) => {
    feedback.textContent = msg;
    setTimeout(() => {
      if (feedback.textContent === msg) feedback.textContent = "";
    }, 3500);
  };

  releaseBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) {
      showFeedback("اكتب ما في خاطرك أولاً قبل تحريره.");
      return;
    }

    overlay.textContent = text;
    overlay.classList.remove("hidden");
    // إعادة تشغيل الأنميشن
    overlay.style.animation = "none";
    void overlay.offsetWidth;
    overlay.style.animation = "";

    input.value = "";
    showFeedback("تلاشت الرسالة بهدوء.. خفّ العبء عن صدرك الآن.");
    showToast("تم تحرير الرسالة وتبخيرها بهدوء.");

    setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.textContent = "";
    }, 1550);
  });

  savePrivateBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) {
      showFeedback("اكتب شيئاً لحفظه في سجلك الخاص.");
      return;
    }

    const logs = loadJSON(STORAGE_KEYS.privateLogs, []);
    logs.unshift({
      id: Date.now(),
      text,
      createdAt: Date.now()
    });
    saveJSON(STORAGE_KEYS.privateLogs, logs);
    input.value = "";
    renderPrivateLogs();
    showFeedback("تم حفظ الرسالة في سجلك الخاص على جهازك فقط.");
  });

  toggleLogBtn.addEventListener("click", () => {
    const isHidden = logList.classList.toggle("hidden");
    toggleLogBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  renderPrivateLogs();
}

function renderPrivateLogs() {
  const logs = loadJSON(STORAGE_KEYS.privateLogs, []);
  const logList = document.getElementById("privateLogList");
  const logCount = document.getElementById("logCount");

  logCount.textContent = logs.length;
  logList.innerHTML = "";

  if (logs.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted-text";
    empty.textContent = "لا توجد رسائل محفوظة في سجلك الخاص بعد.";
    logList.appendChild(empty);
    return;
  }

  logs.forEach((item) => {
    const card = document.createElement("div");
    card.className = "log-item";

    const textEl = document.createElement("p");
    textEl.className = "log-item-text";
    textEl.textContent = item.text;

    const footer = document.createElement("div");
    footer.className = "log-item-footer";

    const dateSpan = document.createElement("span");
    dateSpan.textContent = formatArabicDate(item.createdAt);

    const delBtn = document.createElement("button");
    delBtn.className = "btn-link";
    delBtn.type = "button";
    delBtn.textContent = "حذف";
    delBtn.addEventListener("click", () => {
      const updated = loadJSON(STORAGE_KEYS.privateLogs, []).filter((l) => l.id !== item.id);
      saveJSON(STORAGE_KEYS.privateLogs, updated);
      renderPrivateLogs();
    });

    footer.append(dateSpan, delBtn);
    card.append(textEl, footer);
    logList.appendChild(card);
  });
}

// =========================================
// 3. قائمة التشتيت والإنجاز اليومي
// =========================================
function initTasks() {
  if (!localStorage.getItem(STORAGE_KEYS.tasks)) {
    saveJSON(STORAGE_KEYS.tasks, DEFAULT_TASKS);
  }

  const form = document.getElementById("addTaskForm");
  const input = document.getElementById("newTaskInput");
  const resetBtn = document.getElementById("resetTasksBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    const tasks = loadJSON(STORAGE_KEYS.tasks, []);
    tasks.push({ id: "t_" + Date.now(), text: val, done: false });
    saveJSON(STORAGE_KEYS.tasks, tasks);
    input.value = "";
    renderTasks();
  });

  resetBtn.addEventListener("click", () => {
    const tasks = loadJSON(STORAGE_KEYS.tasks, []).map((t) => ({ ...t, done: false }));
    saveJSON(STORAGE_KEYS.tasks, tasks);
    renderTasks();
  });

  renderTasks();
}

function renderTasks() {
  const tasks = loadJSON(STORAGE_KEYS.tasks, []);
  const listEl = document.getElementById("tasksList");
  const progressText = document.getElementById("tasksProgressText");
  const progressBar = document.getElementById("tasksProgressBar");

  listEl.innerHTML = "";
  const doneCount = tasks.filter((t) => t.done).length;
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  progressText.textContent = `${doneCount} / ${tasks.length}`;
  progressBar.style.width = `${percent}%`;

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " done" : ""}`;

    const label = document.createElement("label");
    label.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      const updated = loadJSON(STORAGE_KEYS.tasks, []).map((t) =>
        t.id === task.id ? { ...t, done: checkbox.checked } : t
      );
      saveJSON(STORAGE_KEYS.tasks, updated);
      renderTasks();
      if (checkbox.checked) {
        showToast(`أحسنت! أنجزت: ${task.text}`);
      }
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    label.append(checkbox, span);

    const delBtn = document.createElement("button");
    delBtn.className = "task-delete";
    delBtn.type = "button";
    delBtn.setAttribute("aria-label", "حذف المهمة");
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => {
      const updated = loadJSON(STORAGE_KEYS.tasks, []).filter((t) => t.id !== task.id);
      saveJSON(STORAGE_KEYS.tasks, updated);
      renderTasks();
    });

    li.append(label, delBtn);
    listEl.appendChild(li);
  });
}

// =========================================
// 4. اختبار مقياس التعلق
// =========================================
let currentQuizIdx = 0;
let currentQuizScore = 0;

function initQuiz() {
  const startBtn = document.getElementById("startQuizBtn");
  const retakeBtn = document.getElementById("retakeQuizBtn");

  startBtn.addEventListener("click", startQuiz);
  retakeBtn.addEventListener("click", startQuiz);

  const saved = loadJSON(STORAGE_KEYS.quizResult, null);
  if (saved) {
    showQuizResult(saved);
  }
}

function startQuiz() {
  currentQuizIdx = 0;
  currentQuizScore = 0;
  document.getElementById("quizStartView").classList.add("hidden");
  document.getElementById("quizResultView").classList.add("hidden");
  document.getElementById("quizQuestionView").classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const item = QUIZ_QUESTIONS[currentQuizIdx];
  document.getElementById("quizStepLabel").textContent = `السؤال ${currentQuizIdx + 1} من ${QUIZ_QUESTIONS.length}`;
  document.getElementById("quizQuestionText").textContent = item.q;

  const optionsEl = document.getElementById("quizOptions");
  optionsEl.innerHTML = "";

  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    btn.type = "button";
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      currentQuizScore += opt.score;
      currentQuizIdx++;
      if (currentQuizIdx < QUIZ_QUESTIONS.length) {
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });
    optionsEl.appendChild(btn);
  });
}

function finishQuiz() {
  let result;
  if (currentQuizScore >= 12) {
    result = {
      badge: "المرحلة الأولى • تعلق مرتفع",
      title: "مرحلة الانسحاب والاحتياج الحاد",
      advice:
        "أنت في أصعب جزء من الطريق، وهذا طبيعي تماماً. لا تطالب نفسك بالنسيان الفوري؛ ركّز فقط على منع التواصل والمراقبة ليوم واحد في كل مرة، واستخدم زر الطوارئ ومساحة التفريغ كلما اشتد الشعور."
    };
  } else if (currentQuizScore >= 8) {
    result = {
      badge: "المرحلة الثانية • تذبذب ووعي",
      title: "مرحلة التأرجح بين الحنين والواقع",
      advice:
        "عقلك بدأ يرى الصورة بوضوح، لكن القلب ما زال يحنّ أحياناً. هذا الوقت المثالي لملء فراغك بعادات جديدة وأنشطة يومية، وتذكير نفسك بأسباب البعد كلما لمع الحنين."
    };
  } else {
    result = {
      badge: "المرحلة الثالثة • استقرار وتعافٍ",
      title: "مرحلة استعادة الذات والهدوء",
      advice:
        "قطعت شوطاً رائعاً في فك التعلق. حافظ على حدودك الهادئة، ولا تختبر قوتك بالعودة للمراقبة أو المحادثات العابرة. استثمر هذه الطمأنينة في نفسك وأهدافك القادمة."
    };
  }

  saveJSON(STORAGE_KEYS.quizResult, result);
  showQuizResult(result);
}

function showQuizResult(result) {
  document.getElementById("quizStartView").classList.add("hidden");
  document.getElementById("quizQuestionView").classList.add("hidden");
  document.getElementById("quizResultView").classList.remove("hidden");

  document.getElementById("resultStageBadge").textContent = result.badge;
  document.getElementById("resultStageTitle").textContent = result.title;
  document.getElementById("resultAdvice").textContent = result.advice;
}

// =========================================
// 5. نافذة الطوارئ (تنفس + أسباب البعد)
// =========================================
let breathInterval = null;
let breathRunning = false;
let emergencyMsgIdx = 0;

function initEmergencyModal() {
  if (!localStorage.getItem(STORAGE_KEYS.reasons)) {
    saveJSON(STORAGE_KEYS.reasons, DEFAULT_REASONS);
  }

  const modal = document.getElementById("emergencyModal");
  const openBtn = document.getElementById("openEmergencyBtn");
  const closeBtn = document.getElementById("closeEmergencyBtn");
  const calmBtn = document.getElementById("calmNowBtn");
  const nextMsgBtn = document.getElementById("nextEmergencyMsgBtn");
  const toggleBreathBtn = document.getElementById("toggleBreathBtn");
  const addReasonForm = document.getElementById("addReasonForm");
  const newReasonInput = document.getElementById("newReasonInput");

  const openModal = () => {
    modal.classList.remove("hidden");
    renderReasons();
    startBreathing();
    showToast("توقف لحظة وتنفس ببطء.. أنت أقوى من لحظة الضعف.");
  };

  const closeModal = () => {
    modal.classList.add("hidden");
    stopBreathing();
  };

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  calmBtn.addEventListener("click", () => {
    closeModal();
    showToast("انتصار جديد لنفسك.. شكراً لأنك اخترت هدوءك.");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  nextMsgBtn.addEventListener("click", () => {
    emergencyMsgIdx = (emergencyMsgIdx + 1) % EMERGENCY_MESSAGES.length;
    document.getElementById("emergencyMessage").textContent = EMERGENCY_MESSAGES[emergencyMsgIdx];
  });

  toggleBreathBtn.addEventListener("click", () => {
    if (breathRunning) {
      stopBreathing();
    } else {
      startBreathing();
    }
  });

  addReasonForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = newReasonInput.value.trim();
    if (!val) return;
    const reasons = loadJSON(STORAGE_KEYS.reasons, []);
    reasons.push(val);
    saveJSON(STORAGE_KEYS.reasons, reasons);
    newReasonInput.value = "";
    renderReasons();
  });
}

function startBreathing() {
  stopBreathing();
  breathRunning = true;
  const circle = document.getElementById("breathCircle");
  const phaseEl = document.getElementById("breathPhase");
  const timerEl = document.getElementById("breathTimer");
  const toggleBtn = document.getElementById("toggleBreathBtn");
  toggleBtn.textContent = "إيقاف التمرين";

  const phases = [
    { name: "شهيق", cls: "inhale", seconds: 4 },
    { name: "حبس", cls: "hold", seconds: 4 },
    { name: "زفير", cls: "exhale", seconds: 6 }
  ];

  let phaseIdx = 0;
  let remaining = phases[0].seconds;

  const applyPhase = () => {
    const p = phases[phaseIdx];
    circle.classList.remove("inhale", "hold", "exhale");
    circle.classList.add(p.cls);
    phaseEl.textContent = p.name;
    timerEl.textContent = remaining;
  };

  applyPhase();

  breathInterval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      phaseIdx = (phaseIdx + 1) % phases.length;
      remaining = phases[phaseIdx].seconds;
      applyPhase();
    } else {
      timerEl.textContent = remaining;
    }
  }, 1000);
}

function stopBreathing() {
  breathRunning = false;
  if (breathInterval) {
    clearInterval(breathInterval);
    breathInterval = null;
  }
  const circle = document.getElementById("breathCircle");
  const phaseEl = document.getElementById("breathPhase");
  const timerEl = document.getElementById("breathTimer");
  const toggleBtn = document.getElementById("toggleBreathBtn");

  circle.classList.remove("inhale", "hold", "exhale");
  phaseEl.textContent = "استعد";
  timerEl.textContent = "4";
  toggleBtn.textContent = "ابدأ التمرين";
}

function renderReasons() {
  const reasons = loadJSON(STORAGE_KEYS.reasons, []);
  const listEl = document.getElementById("reasonsList");
  listEl.innerHTML = "";

  reasons.forEach((reason, index) => {
    const li = document.createElement("li");
    li.className = "reason-item";

    const span = document.createElement("span");
    span.textContent = reason;

    const delBtn = document.createElement("button");
    delBtn.className = "task-delete";
    delBtn.type = "button";
    delBtn.setAttribute("aria-label", "حذف السبب");
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => {
      const updated = loadJSON(STORAGE_KEYS.reasons, []).filter((_, i) => i !== index);
      saveJSON(STORAGE_KEYS.reasons, updated);
      renderReasons();
    });

    li.append(span, delBtn);
    listEl.appendChild(li);
  });
}

// =========================================
// 6. الإشعارات داخل الصفحة (Toast) + Service Worker + التذكيرات
// =========================================
function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";

  const dot = document.createElement("span");
  dot.className = "toast-dot";

  const text = document.createElement("span");
  text.textContent = message;

  toast.append(dot, text);
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}

async function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      swRegistration = await navigator.serviceWorker.register("/sw.js");
    } catch {
      swRegistration = null;
    }
  }
}

async function sendSystemNotification(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return false;
  }

  const options = {
    body,
    icon: "/apple-touch-icon.png",
    badge: "/favicon.png",
    dir: "rtl",
    lang: "ar"
  };

  try {
    if (swRegistration && swRegistration.showNotification) {
      await swRegistration.showNotification(title, options);
      return true;
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

function getReminderPayload(settings) {
  const startRaw = localStorage.getItem(STORAGE_KEYS.journeyStart);
  const days = startRaw ? Math.floor(Math.max(0, Date.now() - Number(startRaw)) / 86400000) : 0;
  const candidates = [];

  if (settings.types.support) {
    candidates.push({
      title: "رسالة تثبيت — عاشق",
      body: "لا ترسل، لا تتصل.. انتصارك اليوم أهم من لحظة ضعف."
    });
  }
  if (settings.types.newDay) {
    candidates.push({
      title: "عداد التعافي — عاشق",
      body: startRaw
        ? `واصلت الثبات حتى اليوم ${days}. كل ساعة تمر تقرّبك من هدوئك.`
        : "ابدأ عداد التعافي اليوم وامنح قلبك مساحة للراحة."
    });
  }
  if (settings.types.tasks) {
    candidates.push({
      title: "مهام التشتيت اليومية",
      body: "هل أنجزت مهمة صغيرة لنفسك اليوم؟ خطوة بسيطة تصنع فرقاً."
    });
  }

  if (candidates.length === 0) {
    return {
      title: "تذكير هادئ — عاشق",
      body: "لا ترسل، لا تتصل.. انتصارك اليوم أهم من لحظة ضعف."
    };
  }
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function initNotifications() {
  registerServiceWorker();

  const modal = document.getElementById("notificationsModal");
  const openBtn = document.getElementById("openNotificationsBtn");
  const closeBtn = document.getElementById("closeNotificationsBtn");
  const saveBtn = document.getElementById("saveNotificationsBtn");
  const enableBtn = document.getElementById("enableNotificationsBtn");
  const testBtn = document.getElementById("testNotificationBtn");
  const statusBadge = document.getElementById("notifPermissionStatus");
  const statusDot = document.getElementById("notifStatusDot");

  const timeInput = document.getElementById("reminderTimeInput");
  const typeNewDay = document.getElementById("typeNewDay");
  const typeSupport = document.getElementById("typeSupport");
  const typeTasks = document.getElementById("typeTasks");

  const getSettings = () => {
    const saved = loadJSON(STORAGE_KEYS.notifSettings, DEFAULT_NOTIF_SETTINGS);
    return {
      ...DEFAULT_NOTIF_SETTINGS,
      ...saved,
      types: { ...DEFAULT_NOTIF_SETTINGS.types, ...(saved.types || {}) }
    };
  };

  const syncUI = () => {
    const s = getSettings();
    timeInput.value = s.time || "22:00";
    typeNewDay.checked = Boolean(s.types.newDay);
    typeSupport.checked = Boolean(s.types.support);
    typeTasks.checked = Boolean(s.types.tasks);

    if (!("Notification" in window)) {
      statusBadge.textContent = "غير مدعومة هنا";
      statusDot.classList.add("hidden");
    } else if (Notification.permission === "granted") {
      statusBadge.textContent = "مفعّلة";
      statusDot.classList.remove("hidden");
    } else if (Notification.permission === "denied") {
      statusBadge.textContent = "مرفوضة من المتصفح";
      statusDot.classList.add("hidden");
    } else {
      statusBadge.textContent = "غير مفعّلة";
      statusDot.classList.add("hidden");
    }
  };

  const persistSettings = () => {
    const current = getSettings();
    const updated = {
      ...current,
      enabled: "Notification" in window && Notification.permission === "granted",
      time: timeInput.value || "22:00",
      types: {
        newDay: typeNewDay.checked,
        support: typeSupport.checked,
        tasks: typeTasks.checked
      }
    };
    saveJSON(STORAGE_KEYS.notifSettings, updated);
    syncUI();
  };

  openBtn.addEventListener("click", () => {
    syncUI();
    modal.classList.remove("hidden");
  });

  const closeModal = () => modal.classList.add("hidden");
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  saveBtn.addEventListener("click", () => {
    persistSettings();
    closeModal();
    showToast("تم حفظ إعدادات التذكيرات.");
  });

  enableBtn.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showToast("المتصفح الحالي لا يدعم إشعارات النظام؛ ستصلك التذكيرات داخل الموقع.");
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      persistSettings();
      if (permission === "granted") {
        showToast("تم تفعيل إشعارات التعافي بنجاح.");
      } else if (permission === "denied") {
        showToast("تم رفض صلاحية الإشعارات؛ يمكنك تفعيلها من إعدادات المتصفح.");
      }
    } catch {
      showToast("تعذر طلب صلاحية الإشعارات.");
    }
  });

  testBtn.addEventListener("click", async () => {
    persistSettings();
    const payload = getReminderPayload(getSettings());
    const sent = await sendSystemNotification(payload.title, payload.body);
    if (sent) {
      showToast("تم إرسال إشعار تجريبي إلى جهازك الآن.");
    } else {
      showToast(`${payload.title}: ${payload.body}`);
    }
  });

  // فحص التذكير اليومي كل 30 ثانية أثناء فتح التطبيق
  setInterval(() => {
    const s = getSettings();
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const todayKey = now.toISOString().slice(0, 10);

    if (`${hh}:${mm}` === s.time && s.lastNotifiedDate !== todayKey) {
      s.lastNotifiedDate = todayKey;
      saveJSON(STORAGE_KEYS.notifSettings, s);
      const payload = getReminderPayload(s);
      sendSystemNotification(payload.title, payload.body);
      showToast(payload.body);
    }
  }, 30000);

  syncUI();
}

// =========================================
// 7. المصحف الصوتي والقرآن الكريم
// =========================================
let allSurahs = [];
let currentSurahFilter = "all";
let currentMushafPage = 1;
let currentPagePrimarySurah = 1;
let playingSurahNumber = null;
let isAudioRepeat = false;
let currentCalmVerseIdx = 0;

function normalizeArabic(str) {
  return String(str || "")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim()
    .toLowerCase();
}

function formatAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function initQuran() {
  const reciterSelect = document.getElementById("reciterSelect");
  const savedReciter = localStorage.getItem(STORAGE_KEYS.quranReciter);
  if (savedReciter && QURAN_RECITERS[savedReciter]) {
    reciterSelect.value = savedReciter;
  }

  reciterSelect.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEYS.quranReciter, reciterSelect.value);
    if (playingSurahNumber) {
      playSurahAudio(playingSurahNumber);
    }
  });

  // آية لطمأنينة القلب
  const calmBtn = document.getElementById("calmVerseBtn");
  const calmBox = document.getElementById("calmVerseBox");
  const nextCalmBtn = document.getElementById("nextCalmVerseBtn");
  const playCalmBtn = document.getElementById("playCalmVerseBtn");

  const showCalmVerse = () => {
    const v = CALM_VERSES[currentCalmVerseIdx];
    document.getElementById("calmVerseText").textContent = v.text;
    document.getElementById("calmVerseRef").textContent = v.ref;
    calmBox.classList.remove("hidden");
  };

  calmBtn.addEventListener("click", () => {
    currentCalmVerseIdx = Math.floor(Math.random() * CALM_VERSES.length);
    showCalmVerse();
  });

  nextCalmBtn.addEventListener("click", () => {
    currentCalmVerseIdx = (currentCalmVerseIdx + 1) % CALM_VERSES.length;
    showCalmVerse();
  });

  playCalmBtn.addEventListener("click", () => {
    const v = CALM_VERSES[currentCalmVerseIdx];
    playDirectAudio(v.audio, v.ref, "الشيخ محمد صديق المنشاوي (مجوّد)");
  });

  // البحث والتصفية
  const searchInput = document.getElementById("surahSearchInput");
  searchInput.addEventListener("input", renderSurahGrid);

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      currentSurahFilter = pill.dataset.filter;
      renderSurahGrid();
    });
  });

  // تعبئة قائمة الأجزاء (1-30)
  const juzSelect = document.getElementById("juzSelect");
  for (let i = 1; i <= 30; i++) {
    const opt = document.createElement("option");
    opt.value = String(JUZ_START_PAGES[i - 1]);
    opt.textContent = `الجزء ${i}`;
    juzSelect.appendChild(opt);
  }
  juzSelect.addEventListener("change", () => {
    if (juzSelect.value) {
      openMushafPage(Number(juzSelect.value));
      juzSelect.value = "";
    }
  });

  // فتح المصحف مباشرة أو القفز لصفحة محددة
  document.getElementById("openMushafBtn").addEventListener("click", () => {
    const last = Number(localStorage.getItem(STORAGE_KEYS.quranLastPage) || 1);
    openMushafPage(last);
  });

  document.getElementById("pageJumpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("pageJumpInput");
    const num = Number(input.value);
    if (num >= 1 && num <= 604) {
      openMushafPage(num);
      input.value = "";
    } else {
      showToast("أدخل رقم صفحة صحيح بين 1 و 604.");
    }
  });

  // أدوات القارئ وتقليب الصفحات
  document.getElementById("backToSurahsBtn").addEventListener("click", () => {
    document.getElementById("surahReaderView").classList.add("hidden");
    document.getElementById("surahListView").classList.remove("hidden");
  });

  document.getElementById("playCurrentSurahBtn").addEventListener("click", () => {
    if (currentPagePrimarySurah) {
      playSurahAudio(currentPagePrimarySurah);
    }
  });

  document.getElementById("prevPageBtn").addEventListener("click", () => {
    if (currentMushafPage > 1) openMushafPage(currentMushafPage - 1);
  });

  document.getElementById("nextPageBtn").addEventListener("click", () => {
    if (currentMushafPage < 604) openMushafPage(currentMushafPage + 1);
  });

  // دعم السحب باللمس (Swipe) لتقليب الصفحات على الآيفون والجوال
  const pageFrame = document.getElementById("mushafPageFrame");
  let touchStartX = 0;
  let touchStartY = 0;
  pageFrame.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  pageFrame.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx > 0 && currentMushafPage < 604) {
        openMushafPage(currentMushafPage + 1);
      } else if (dx < 0 && currentMushafPage > 1) {
        openMushafPage(currentMushafPage - 1);
      }
    }
  }, { passive: true });

  // فاصل المصحف (Bookmark Ribbon)
  document.getElementById("mushafRibbonBtn").addEventListener("click", () => {
    const savedBm = Number(localStorage.getItem(STORAGE_KEYS.quranBookmark) || 0);
    if (savedBm === currentMushafPage) {
      localStorage.removeItem(STORAGE_KEYS.quranBookmark);
      showToast("تمت إزالة فاصل المصحف من هذه الصفحة.");
    } else {
      localStorage.setItem(STORAGE_KEYS.quranBookmark, String(currentMushafPage));
      showToast(`تم حفظ فاصل المصحف عند صفحة ${currentMushafPage}.`);
    }
    updateRibbonUI();
    renderBookmarkBar();
  });

  // التبديل بين الوضع الورقي الدافئ والوضع الليلي الداكن
  const imageWrap = document.getElementById("mushafImageWrap");
  const themeBtn = document.getElementById("mushafThemeToggleBtn");
  let mushafTheme = localStorage.getItem(STORAGE_KEYS.quranTheme) || "warm";

  const applyMushafTheme = () => {
    const isDark = mushafTheme === "dark";
    imageWrap.classList.toggle("theme-dark", isDark);
    imageWrap.classList.toggle("theme-warm", !isDark);
    themeBtn.textContent = isDark ? "ورقي دافئ" : "وضع ليلي داكن";
    localStorage.setItem(STORAGE_KEYS.quranTheme, mushafTheme);
  };
  applyMushafTheme();

  themeBtn.addEventListener("click", () => {
    mushafTheme = mushafTheme === "dark" ? "warm" : "dark";
    applyMushafTheme();
  });

  // إكمال القراءة من الفاصل أو آخر صفحة
  document.getElementById("resumeBookmarkBtn").addEventListener("click", () => {
    const bmPage = Number(localStorage.getItem(STORAGE_KEYS.quranBookmark) || 0);
    if (bmPage >= 1 && bmPage <= 604) openMushafPage(bmPage);
  });

  document.getElementById("resumeLastPageBtn").addEventListener("click", () => {
    const lastPage = Number(localStorage.getItem(STORAGE_KEYS.quranLastPage) || 0);
    if (lastPage >= 1 && lastPage <= 604) openMushafPage(lastPage);
  });

  initAudioPlayer();
  renderBookmarkBar();
  loadSurahsList();
}

function updateRibbonUI() {
  const btn = document.getElementById("mushafRibbonBtn");
  const label = document.getElementById("ribbonLabel");
  const savedBm = Number(localStorage.getItem(STORAGE_KEYS.quranBookmark) || 0);
  const isSaved = savedBm === currentMushafPage;
  btn.classList.toggle("active", isSaved);
  label.textContent = isSaved ? "محفوظ" : "فاصل";
}

function renderBookmarkBar() {
  const bmPage = Number(localStorage.getItem(STORAGE_KEYS.quranBookmark) || 0);
  const lastPage = Number(localStorage.getItem(STORAGE_KEYS.quranLastPage) || 0);
  const bar = document.getElementById("quranBookmarkBar");
  const text = document.getElementById("bookmarkText");
  const bmBtn = document.getElementById("resumeBookmarkBtn");
  const lastBtn = document.getElementById("resumeLastPageBtn");

  if (!bmPage && !lastPage) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  if (bmPage) {
    text.textContent = `فاصل المصحف: صفحة ${bmPage}` + (lastPage && lastPage !== bmPage ? ` • آخر صفحة: ${lastPage}` : "");
    bmBtn.classList.remove("hidden");
  } else {
    text.textContent = `آخر صفحة توقفت عندها: صفحة ${lastPage}`;
    bmBtn.classList.add("hidden");
  }

  if (lastPage && lastPage !== bmPage) {
    lastBtn.classList.remove("hidden");
  } else {
    lastBtn.classList.add("hidden");
  }
}

async function loadSurahsList() {
  const statusEl = document.getElementById("surahListStatus");
  const cached = loadJSON(STORAGE_KEYS.quranSurahsCache, null);
  if (cached && cached.length === 114) {
    allSurahs = cached;
    statusEl.classList.add("hidden");
    renderSurahGrid();
    return;
  }

  try {
    const res = await fetch("https://api.alquran.cloud/v1/surah");
    const json = await res.json();
    if (json && json.data && json.data.length === 114) {
      allSurahs = json.data;
      saveJSON(STORAGE_KEYS.quranSurahsCache, allSurahs);
      statusEl.classList.add("hidden");
      renderSurahGrid();
    } else {
      statusEl.textContent = "تعذر تحميل فهرس السور. تأكد من اتصالك بالإنترنت.";
    }
  } catch {
    statusEl.textContent = "تعذر الاتصال بخادم القرآن الكريم. حاول مجدداً لاحقاً.";
  }
}

function renderSurahGrid() {
  const grid = document.getElementById("surahGrid");
  const query = normalizeArabic(document.getElementById("surahSearchInput").value);
  grid.innerHTML = "";

  const filtered = allSurahs.filter((s) => {
    if (currentSurahFilter !== "all" && s.revelationType !== currentSurahFilter) {
      return false;
    }
    if (!query) return true;
    const normName = normalizeArabic(s.name);
    const normEng = (s.englishName || "").toLowerCase();
    return normName.includes(query) || normEng.includes(query) || String(s.number) === query;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted-text quran-status";
    empty.textContent = "لا توجد سورة مطابقة لبحثك.";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((surah) => {
    const item = document.createElement("div");
    item.className = "surah-item";

    const main = document.createElement("div");
    main.className = "surah-item-main";

    const numBadge = document.createElement("span");
    numBadge.className = "surah-num-badge";
    numBadge.textContent = surah.number;

    const info = document.createElement("div");
    const nameEl = document.createElement("div");
    nameEl.className = "surah-item-name";
    nameEl.textContent = surah.name;

    const metaEl = document.createElement("div");
    metaEl.className = "surah-item-meta";
    const typeAr = surah.revelationType === "Meccan" ? "مكية" : "مدنية";
    metaEl.textContent = `${typeAr} • ${surah.numberOfAyahs} آية`;

    info.append(nameEl, metaEl);
    main.append(numBadge, info);

    const playBtn = document.createElement("button");
    playBtn.className = "surah-play-mini";
    playBtn.type = "button";
    playBtn.setAttribute("aria-label", `استماع إلى ${surah.name}`);
    playBtn.textContent = "▶";
    playBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      playSurahAudio(surah.number);
    });

    item.addEventListener("click", () => {
      const startPage = SURAH_START_PAGES[surah.number - 1] || 1;
      openMushafPage(startPage);
    });
    item.append(main, playBtn);
    grid.appendChild(item);
  });
}

function getPagePrimarySurahNumber(page) {
  let surahNum = 1;
  for (let i = 0; i < SURAH_START_PAGES.length; i++) {
    if (SURAH_START_PAGES[i] <= page) {
      surahNum = i + 1;
    } else {
      break;
    }
  }
  return surahNum;
}

function getPageJuzNumber(page) {
  let juzNum = 1;
  for (let i = 0; i < JUZ_START_PAGES.length; i++) {
    if (JUZ_START_PAGES[i] <= page) {
      juzNum = i + 1;
    } else {
      break;
    }
  }
  return juzNum;
}

function getMushafImageUrl(page, useFallback = false) {
  const padded = String(page).padStart(3, "0");
  return useFallback
    ? `https://android.quran.com/data/width_1024/page${padded}.png`
    : `https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${padded}.png`;
}

function openMushafPage(pageNumber) {
  const safePage = Math.max(1, Math.min(604, Number(pageNumber) || 1));
  currentMushafPage = safePage;
  localStorage.setItem(STORAGE_KEYS.quranLastPage, String(safePage));
  renderBookmarkBar();
  updateRibbonUI();

  const listView = document.getElementById("surahListView");
  const readerView = document.getElementById("surahReaderView");
  const loadingEl = document.getElementById("readerLoading");
  const imgEl = document.getElementById("mushafPageImg");

  listView.classList.add("hidden");
  readerView.classList.remove("hidden");
  loadingEl.classList.remove("hidden");

  // تحديث رأس وتذييل الصفحة فوراً
  const surahNum = getPagePrimarySurahNumber(safePage);
  currentPagePrimarySurah = surahNum;
  const surahObj = allSurahs.find((s) => s.number === surahNum);
  document.getElementById("pageSurahHeader").textContent = surahObj ? surahObj.name : `سورة رقم ${surahNum}`;
  document.getElementById("pageJuzHeader").textContent = `الجزء ${getPageJuzNumber(safePage)}`;
  document.getElementById("pageNumberFooter").textContent = `— صفحة ${safePage} من 604 —`;
  document.getElementById("prevPageBtn").disabled = safePage <= 1;
  document.getElementById("nextPageBtn").disabled = safePage >= 604;

  // تحميل صورة صفحة المصحف عالية الدقة مع مصدر احتياطي تلقائي
  imgEl.style.opacity = "0.25";
  imgEl.dataset.fallbackTried = "0";
  imgEl.onload = () => {
    loadingEl.classList.add("hidden");
    imgEl.style.opacity = "1";
  };
  imgEl.onerror = () => {
    if (imgEl.dataset.fallbackTried === "0") {
      imgEl.dataset.fallbackTried = "1";
      imgEl.src = getMushafImageUrl(safePage, true);
    } else {
      loadingEl.textContent = "تعذر تحميل صورة الصفحة. تأكد من اتصالك بالإنترنت.";
    }
  };
  imgEl.alt = `صفحة ${safePage} من مصحف المدينة المنورة`;
  imgEl.src = getMushafImageUrl(safePage, false);

  // تحميل مسبق للصفحة التالية والسابقة لتسريع التقليب
  if (safePage < 604) {
    const nextPreload = new Image();
    nextPreload.src = getMushafImageUrl(safePage + 1, false);
  }
  if (safePage > 1) {
    const prevPreload = new Image();
    prevPreload.src = getMushafImageUrl(safePage - 1, false);
  }
}

function initAudioPlayer() {
  const audio = document.getElementById("quranAudioElement");
  const playPauseBtn = document.getElementById("audioPlayPauseBtn");
  const prevBtn = document.getElementById("audioPrevBtn");
  const nextBtn = document.getElementById("audioNextBtn");
  const repeatBtn = document.getElementById("audioRepeatBtn");
  const closeBtn = document.getElementById("audioCloseBtn");
  const seekBar = document.getElementById("audioSeekBar");
  const currentTimeEl = document.getElementById("audioCurrentTime");
  const durationEl = document.getElementById("audioDuration");

  playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (playingSurahNumber && playingSurahNumber > 1) {
      playSurahAudio(playingSurahNumber - 1);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (playingSurahNumber && playingSurahNumber < 114) {
      playSurahAudio(playingSurahNumber + 1);
    }
  });

  repeatBtn.addEventListener("click", () => {
    isAudioRepeat = !isAudioRepeat;
    audio.loop = isAudioRepeat;
    repeatBtn.classList.toggle("active", isAudioRepeat);
    showToast(isAudioRepeat ? "تم تفعيل تكرار التلاوة" : "تم إيقاف التكرار");
  });

  closeBtn.addEventListener("click", () => {
    audio.pause();
    document.getElementById("quranAudioBar").classList.add("hidden");
    document.body.classList.remove("has-audio-bar");
  });

  audio.addEventListener("play", () => {
    playPauseBtn.textContent = "⏸";
  });

  audio.addEventListener("pause", () => {
    playPauseBtn.textContent = "▶";
  });

  audio.addEventListener("timeupdate", () => {
    currentTimeEl.textContent = formatAudioTime(audio.currentTime);
    if (audio.duration) {
      durationEl.textContent = formatAudioTime(audio.duration);
      seekBar.value = String(Math.floor((audio.currentTime / audio.duration) * 100));
    }
  });

  audio.addEventListener("ended", () => {
    if (!isAudioRepeat && playingSurahNumber && playingSurahNumber < 114) {
      playSurahAudio(playingSurahNumber + 1);
    }
  });

  seekBar.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
    }
  });
}

function playSurahAudio(surahNumber) {
  const reciterKey = document.getElementById("reciterSelect").value || "basit";
  const reciter = QURAN_RECITERS[reciterKey] || QURAN_RECITERS.basit;
  const padded = String(surahNumber).padStart(3, "0");
  const surahObj = allSurahs.find((s) => s.number === surahNumber);
  const surahName = surahObj ? surahObj.name : `سورة ${surahNumber}`;

  playingSurahNumber = surahNumber;
  playDirectAudio(`${reciter.baseUrl}${padded}.mp3`, surahName, reciter.name);
}

function playDirectAudio(url, title, reciterName) {
  const audio = document.getElementById("quranAudioElement");
  const bar = document.getElementById("quranAudioBar");

  document.getElementById("audioSurahName").textContent = title;
  document.getElementById("audioReciterName").textContent = reciterName;
  bar.classList.remove("hidden");
  document.body.classList.add("has-audio-bar");

  audio.src = url;
  audio.play().catch(() => {
    showToast("اضغط على زر التشغيل في الشريط السفلي لبدء التلاوة.");
  });
}

// =========================================
// 8. الصلوات ومواقيت الأذان + الأذكار اليومية
// =========================================
let prayerTimingsData = null;
let prayerCountdownInterval = null;
let lastNotifiedPrayerKey = "";
let activeAdhkarTab = "morning";
let adhkarRemaining = {};

const PRAYER_META = [
  { key: "Fajr", name: "الفجر", trackable: true },
  { key: "Sunrise", name: "الشروق", trackable: false },
  { key: "Dhuhr", name: "الظهر", trackable: true },
  { key: "Asr", name: "العصر", trackable: true },
  { key: "Maghrib", name: "المغرب", trackable: true },
  { key: "Isha", name: "العشاء", trackable: true }
];

function format12Hour(timeStr) {
  if (!timeStr) return "—";
  const clean = timeStr.split(" ")[0];
  const [hStr, mStr] = clean.split(":");
  let h = Number(hStr);
  const suffix = h >= 12 ? "م" : "ص";
  h = h % 12 || 12;
  return `${h}:${mStr} ${suffix}`;
}

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function getPrayerTracker() {
  const today = getTodayDateKey();
  const saved = loadJSON(STORAGE_KEYS.prayerTracker, null);
  if (!saved || saved.date !== today) {
    const fresh = { date: today, done: {} };
    saveJSON(STORAGE_KEYS.prayerTracker, fresh);
    return fresh;
  }
  return saved;
}

function initPrayersAndAdhkar() {
  const citySelect = document.getElementById("citySelect");
  const gpsBtn = document.getElementById("detectLocationBtn");

  const savedLoc = loadJSON(STORAGE_KEYS.prayerLocation, {
    mode: "city",
    city: "Makkah",
    country: "Saudi Arabia"
  });

  if (savedLoc.mode === "city") {
    const val = `${savedLoc.city}|${savedLoc.country}`;
    if ([...citySelect.options].some((o) => o.value === val)) {
      citySelect.value = val;
    }
  }

  citySelect.addEventListener("change", () => {
    const [city, country] = citySelect.value.split("|");
    saveJSON(STORAGE_KEYS.prayerLocation, { mode: "city", city, country });
    fetchPrayerTimes({ mode: "city", city, country });
  });

  gpsBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast("المتصفح لا يدعم تحديد الموقع؛ يمكنك اختيار المدينة يدوياً.");
      return;
    }
    showToast("جاري تحديد موقعك لجلب مواقيت الصلاة...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          mode: "gps",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        saveJSON(STORAGE_KEYS.prayerLocation, loc);
        fetchPrayerTimes(loc);
        showToast("تم تحديث مواقيت الصلاة حسب موقعك الحالي.");
      },
      () => {
        showToast("تم استخدام مكة المكرمة افتراضياً؛ يمكنك اختيار مدينتك من القائمة.");
      },
      { timeout: 8000 }
    );
  });

  fetchPrayerTimes(savedLoc);

  // الأذكار اليومية
  document.querySelectorAll(".adhkar-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".adhkar-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeAdhkarTab = tab.dataset.tab;
      renderAdhkarList();
    });
  });

  document.getElementById("resetAdhkarBtn").addEventListener("click", () => {
    delete adhkarRemaining[activeAdhkarTab];
    renderAdhkarList();
    showToast("تمت إعادة تعيين أذكار هذا القسم.");
  });

  renderAdhkarList();
}

async function fetchPrayerTimes(loc) {
  let url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(loc.city || "Makkah")}&country=${encodeURIComponent(loc.country || "Saudi Arabia")}&method=4`;
  if (loc.mode === "gps" && loc.lat && loc.lng) {
    url = `https://api.aladhan.com/v1/timings?latitude=${loc.lat}&longitude=${loc.lng}&method=4`;
  }

  try {
    const res = await fetch(url);
    const json = await res.json();
    if (!json || !json.data || !json.data.timings) return;

    prayerTimingsData = json.data.timings;
    const hijri = json.data.date.hijri;
    const greg = json.data.date.gregorian;
    document.getElementById("hijriDateText").textContent = `${hijri.weekday.ar} ${hijri.day} ${hijri.month.ar} ${hijri.year} هـ`;
    document.getElementById("gregorianDateText").textContent = `${greg.day} / ${greg.month.number} / ${greg.year} م`;

    renderPrayersGrid();
    startPrayerCountdown();
  } catch {
    document.getElementById("nextPrayerName").textContent = "تعذر جلب المواقيت";
  }
}

function getPrayerDateObj(timeStr, dayOffset = 0) {
  const clean = timeStr.split(" ")[0];
  const [h, m] = clean.split(":").map(Number);
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, m, 0, 0);
  return d;
}

function getNextAndCurrentPrayer() {
  if (!prayerTimingsData) return { next: null, currentKey: null };
  const now = new Date();
  const list = PRAYER_META.map((p) => ({
    ...p,
    date: getPrayerDateObj(prayerTimingsData[p.key], 0)
  }));

  let next = list.find((p) => p.date > now);
  let currentKey = "Isha";
  if (next) {
    const idx = list.indexOf(next);
    currentKey = idx > 0 ? list[idx - 1].key : "Isha";
  } else {
    next = { ...PRAYER_META[0], date: getPrayerDateObj(prayerTimingsData.Fajr, 1) };
    currentKey = "Isha";
  }
  return { next, currentKey };
}

function renderPrayersGrid() {
  const grid = document.getElementById("prayersGrid");
  if (!prayerTimingsData) return;

  const tracker = getPrayerTracker();
  const { currentKey } = getNextAndCurrentPrayer();
  grid.innerHTML = "";

  let doneCount = 0;

  PRAYER_META.forEach((p) => {
    const isPrayed = Boolean(tracker.done[p.key]);
    if (p.trackable && isPrayed) doneCount++;

    const box = document.createElement("div");
    box.className = `prayer-box${currentKey === p.key ? " current" : ""}${isPrayed ? " prayed" : ""}`;

    const top = document.createElement("div");
    top.className = "prayer-box-top";

    const nameEl = document.createElement("span");
    nameEl.className = "prayer-name";
    nameEl.textContent = p.name;

    const timeEl = document.createElement("span");
    timeEl.className = "prayer-time";
    timeEl.textContent = format12Hour(prayerTimingsData[p.key]);

    top.append(nameEl, timeEl);
    box.appendChild(top);

    if (p.trackable) {
      const label = document.createElement("label");
      label.className = "prayer-check-label";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isPrayed;
      cb.addEventListener("change", () => {
        const t = getPrayerTracker();
        t.done[p.key] = cb.checked;
        saveJSON(STORAGE_KEYS.prayerTracker, t);
        renderPrayersGrid();
        if (cb.checked) showToast(`تقبل الله منك صلاة ${p.name}.`);
      });

      const span = document.createElement("span");
      span.textContent = isPrayed ? "تم الأداء ✓" : "تأكيد الأداء";

      label.append(cb, span);
      box.appendChild(label);
    }

    grid.appendChild(box);
  });

  document.getElementById("prayerTrackerBadge").textContent = `${doneCount} / 5 صلوات`;
}

function startPrayerCountdown() {
  if (prayerCountdownInterval) clearInterval(prayerCountdownInterval);

  const tick = () => {
    const { next } = getNextAndCurrentPrayer();
    if (!next) return;

    document.getElementById("nextPrayerName").textContent = next.name;
    document.getElementById("nextPrayerTime").textContent = format12Hour(prayerTimingsData[next.key]);

    const diffSec = Math.max(0, Math.floor((next.date - new Date()) / 1000));
    const h = Math.floor(diffSec / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    const s = diffSec % 60;
    document.getElementById("nextPrayerCountdown").textContent =
      `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;

    if (diffSec === 0 && lastNotifiedPrayerKey !== `${getTodayDateKey()}_${next.key}`) {
      lastNotifiedPrayerKey = `${getTodayDateKey()}_${next.key}`;
      const msg = `حان الآن موعد أذان ${next.name}`;
      showToast(msg);
      sendSystemNotification("مواقيت الصلاة — عاشق", msg);
      renderPrayersGrid();
    }
  };

  tick();
  prayerCountdownInterval = setInterval(tick, 1000);
}

function renderAdhkarList() {
  const listEl = document.getElementById("adhkarList");
  const items = ADHKAR_DATA[activeAdhkarTab] || [];
  if (!adhkarRemaining[activeAdhkarTab]) {
    adhkarRemaining[activeAdhkarTab] = items.map((i) => i.count);
  }
  const counts = adhkarRemaining[activeAdhkarTab];
  listEl.innerHTML = "";

  items.forEach((item, idx) => {
    const rem = counts[idx];
    const card = document.createElement("div");
    card.className = `dhikr-card${rem === 0 ? " done" : ""}`;

    const textEl = document.createElement("p");
    textEl.className = "dhikr-text";
    textEl.textContent = item.text;

    const footer = document.createElement("div");
    footer.className = "dhikr-footer";

    const noteEl = document.createElement("span");
    noteEl.textContent = item.note;

    const pill = document.createElement("span");
    pill.className = "dhikr-counter-pill";
    pill.textContent = rem === 0 ? "مكتمل ✓" : `المتبقي: ${rem}`;

    footer.append(noteEl, pill);
    card.append(textEl, footer);

    card.addEventListener("click", () => {
      if (counts[idx] > 0) {
        counts[idx]--;
        if (navigator.vibrate) navigator.vibrate(12);
        renderAdhkarList();
      }
    });

    listEl.appendChild(card);
  });
}

// =========================================
// 9. المسبحة الإلكترونية
// =========================================
function initTasbih() {
  const selectEl = document.getElementById("tasbihSelect");
  const activeTextEl = document.getElementById("tasbihActiveText");
  const countEl = document.getElementById("tasbihCurrentCount");
  const targetLabelEl = document.getElementById("tasbihTargetLabel");
  const totalBadgeEl = document.getElementById("tasbihTotalBadge");
  const circleBtn = document.getElementById("tasbihCircleBtn");
  const resetBtn = document.getElementById("tasbihResetBtn");
  const continueBtn = document.getElementById("tasbihContinueBtn");
  const customForm = document.getElementById("customTasbihForm");
  const customText = document.getElementById("customTasbihText");
  const customTarget = document.getElementById("customTasbihTarget");

  const getAllItems = () => [
    ...DEFAULT_TASBIH_LIST,
    ...loadJSON(STORAGE_KEYS.tasbihCustomList, [])
  ];

  let state = loadJSON(STORAGE_KEYS.tasbihState, {
    selectedId: "ts1",
    currentCount: 0,
    totalCount: 0
  });

  const saveState = () => saveJSON(STORAGE_KEYS.tasbihState, state);

  const renderSelect = () => {
    const items = getAllItems();
    selectEl.innerHTML = "";
    items.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = `${item.text} (${item.target})`;
      selectEl.appendChild(opt);
    });
    if (items.some((i) => i.id === state.selectedId)) {
      selectEl.value = state.selectedId;
    } else {
      state.selectedId = items[0].id;
    }
  };

  const renderUI = () => {
    const items = getAllItems();
    const active = items.find((i) => i.id === state.selectedId) || items[0];
    activeTextEl.textContent = active.text;
    countEl.textContent = state.currentCount;
    targetLabelEl.textContent = `الهدف: ${active.target}`;
    totalBadgeEl.textContent = `الإجمالي: ${state.totalCount}`;
  };

  selectEl.addEventListener("change", () => {
    state.selectedId = selectEl.value;
    state.currentCount = 0;
    saveState();
    renderUI();
  });

  circleBtn.addEventListener("click", () => {
    const items = getAllItems();
    const active = items.find((i) => i.id === state.selectedId) || items[0];
    state.currentCount++;
    state.totalCount++;
    saveState();
    renderUI();

    circleBtn.classList.remove("tap-pop");
    void circleBtn.offsetWidth;
    circleBtn.classList.add("tap-pop");
    setTimeout(() => circleBtn.classList.remove("tap-pop"), 120);

    if (state.currentCount === active.target) {
      if (navigator.vibrate) navigator.vibrate([35, 50, 35]);
      showToast(`أتممت الهدف (${active.target}) من الذكر! تقبل الله منك.`);
    } else if (navigator.vibrate) {
      navigator.vibrate(15);
    }
  });

  resetBtn.addEventListener("click", () => {
    state.currentCount = 0;
    saveState();
    renderUI();
    showToast("تم تصفير العداد الحالي.");
  });

  continueBtn.addEventListener("click", () => {
    showToast("يمكنك مواصلة التسبيح بحرية؛ مجموعك محفوظ تلقائياً.");
  });

  customForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const txt = customText.value.trim();
    const tgt = Math.max(1, Number(customTarget.value) || 33);
    if (!txt) return;

    const customList = loadJSON(STORAGE_KEYS.tasbihCustomList, []);
    const newItem = { id: "tsc_" + Date.now(), text: txt, target: tgt };
    customList.push(newItem);
    saveJSON(STORAGE_KEYS.tasbihCustomList, customList);

    state.selectedId = newItem.id;
    state.currentCount = 0;
    saveState();

    customText.value = "";
    renderSelect();
    renderUI();
    showToast("تمت إضافة الذكر المخصص إلى المسبحة.");
  });

  renderSelect();
  renderUI();
}

// =========================================
// 10. صوتيات مؤثرة مختارة لك (يمكن تعديل الأسماء أو إضافة مقاطع جديدة بسهولة هنا)
// =========================================
const PRIVATE_AUDIOS = [
  {
    id: "pa1",
    title: "سورة الضحى — ولسوف يعطيك ربك فترضى",
    subtitle: "الشيخ محمد صديق المنشاوي (مجوّد) • للطمأنينة والعوض",
    src: "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/093.mp3"
  },
  {
    id: "pa2",
    title: "سورة الشرح — فإن مع العسر يسراً",
    subtitle: "الشيخ عبد الباسط عبد الصمد (مجوّد) • لتفريج الصدر",
    src: "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/094.mp3"
  },
  {
    id: "pa3",
    title: "ألا بذكر الله تطمئن القلوب",
    subtitle: "الشيخ محمد صديق المنشاوي (مجوّد) • آية السكينة",
    src: "https://everyayah.com/data/Minshawy_Mujawwad_192kbps/013028.mp3"
  },
  {
    id: "pa4",
    title: "سورة الرحمن — تلاوة خاشعة ومريحة للقلب",
    subtitle: "الشيخ ياسر الدوسري • للهدوء الليلي",
    src: "https://server11.mp3quran.net/yasser/055.mp3"
  }
];

function initPrivateAudios() {
  const listEl = document.getElementById("privateAudioList");
  if (!listEl) return;

  listEl.innerHTML = "";
  const audioInstances = [];

  PRIVATE_AUDIOS.forEach((clip) => {
    const item = document.createElement("div");
    item.className = "private-audio-item";

    const audio = new Audio(clip.src);
    audio.preload = "metadata";
    audioInstances.push({ audio, item, playBtn: null });

    const top = document.createElement("div");
    top.className = "private-audio-top";

    const playBtn = document.createElement("button");
    playBtn.className = "private-audio-play";
    playBtn.type = "button";
    playBtn.setAttribute("aria-label", `تشغيل ${clip.title}`);
    playBtn.textContent = "▶";
    audioInstances[audioInstances.length - 1].playBtn = playBtn;

    const meta = document.createElement("div");
    meta.className = "private-audio-meta";

    const titleEl = document.createElement("span");
    titleEl.className = "private-audio-title";
    titleEl.textContent = clip.title;

    const subEl = document.createElement("span");
    subEl.className = "private-audio-sub";
    subEl.textContent = clip.subtitle || "";

    meta.append(titleEl, subEl);
    top.append(playBtn, meta);

    const progressRow = document.createElement("div");
    progressRow.className = "audio-progress-row";

    const currTimeEl = document.createElement("span");
    currTimeEl.className = "audio-time";
    currTimeEl.textContent = "00:00";

    const seekBar = document.createElement("input");
    seekBar.type = "range";
    seekBar.min = "0";
    seekBar.max = "100";
    seekBar.value = "0";
    seekBar.className = "audio-seek";
    seekBar.setAttribute("aria-label", `شريط التقدم - ${clip.title}`);

    const durTimeEl = document.createElement("span");
    durTimeEl.className = "audio-time";
    durTimeEl.textContent = "00:00";

    progressRow.append(currTimeEl, seekBar, durTimeEl);
    item.append(top, progressRow);
    listEl.appendChild(item);

    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audioInstances.forEach((inst) => {
          if (inst.audio !== audio && !inst.audio.paused) {
            inst.audio.pause();
          }
        });
        audio.play().catch(() => {
          showToast("تعذر تشغيل المقطع الصوتي.");
        });
      } else {
        audio.pause();
      }
    });

    audio.addEventListener("loadedmetadata", () => {
      durTimeEl.textContent = formatAudioTime(audio.duration);
    });

    audio.addEventListener("play", () => {
      playBtn.textContent = "⏸";
      item.classList.add("playing");
    });

    audio.addEventListener("pause", () => {
      playBtn.textContent = "▶";
      item.classList.remove("playing");
    });

    audio.addEventListener("ended", () => {
      playBtn.textContent = "▶";
      item.classList.remove("playing");
      seekBar.value = "0";
      currTimeEl.textContent = "00:00";
    });

    audio.addEventListener("timeupdate", () => {
      currTimeEl.textContent = formatAudioTime(audio.currentTime);
      if (audio.duration) {
        durTimeEl.textContent = formatAudioTime(audio.duration);
        seekBar.value = String(Math.floor((audio.currentTime / audio.duration) * 100));
      }
    });

    seekBar.addEventListener("input", () => {
      if (audio.duration) {
        audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
      }
    });
  });
}

// تشغيل التطبيق عند جاهزية الصفحة
document.addEventListener("DOMContentLoaded", () => {
  initDailyQuote();
  initCounter();
  initVentSpace();
  initTasks();
  initQuiz();
  initEmergencyModal();
  initNotifications();
  initQuran();
  initPrayersAndAdhkar();
  initTasbih();
  initPrivateAudios();
});
