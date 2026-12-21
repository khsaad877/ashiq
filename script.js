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
  quranBookmark: "sakina_quran_bookmark",
  quranFontSize: "sakina_quran_font_size",
  quranReciter: "sakina_quran_reciter"
};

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
let activeReaderSurah = null;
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

  // أدوات القارئ
  document.getElementById("backToSurahsBtn").addEventListener("click", () => {
    document.getElementById("surahReaderView").classList.add("hidden");
    document.getElementById("surahListView").classList.remove("hidden");
  });

  document.getElementById("playCurrentSurahBtn").addEventListener("click", () => {
    if (activeReaderSurah) {
      playSurahAudio(activeReaderSurah.number);
    }
  });

  // التحكم بحجم الخط
  const ayahsContainer = document.getElementById("ayahsContainer");
  let fontSize = Number(localStorage.getItem(STORAGE_KEYS.quranFontSize) || 1.55);
  const applyFontSize = () => {
    ayahsContainer.style.fontSize = `${fontSize}rem`;
    localStorage.setItem(STORAGE_KEYS.quranFontSize, String(fontSize));
  };
  applyFontSize();

  document.getElementById("fontIncreaseBtn").addEventListener("click", () => {
    fontSize = Math.min(2.4, +(fontSize + 0.15).toFixed(2));
    applyFontSize();
  });

  document.getElementById("fontDecreaseBtn").addEventListener("click", () => {
    fontSize = Math.max(1.1, +(fontSize - 0.15).toFixed(2));
    applyFontSize();
  });

  // إكمال القراءة من العلامة المرجعية
  document.getElementById("resumeBookmarkBtn").addEventListener("click", () => {
    const bm = loadJSON(STORAGE_KEYS.quranBookmark, null);
    if (bm) {
      openSurahReader(bm.surahNumber, bm.ayahNumber);
    }
  });

  initAudioPlayer();
  renderBookmarkBar();
  loadSurahsList();
}

function renderBookmarkBar() {
  const bm = loadJSON(STORAGE_KEYS.quranBookmark, null);
  const bar = document.getElementById("quranBookmarkBar");
  const text = document.getElementById("bookmarkText");
  if (!bm) {
    bar.classList.add("hidden");
    return;
  }
  text.textContent = `موضع القراءة المحفوظ: ${bm.surahName} — آية ${bm.ayahNumber}`;
  bar.classList.remove("hidden");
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

    item.addEventListener("click", () => openSurahReader(surah.number));
    item.append(main, playBtn);
    grid.appendChild(item);
  });
}

async function openSurahReader(surahNumber, scrollToAyah = null) {
  const listView = document.getElementById("surahListView");
  const readerView = document.getElementById("surahReaderView");
  const loadingEl = document.getElementById("readerLoading");
  const container = document.getElementById("ayahsContainer");
  const basmalahEl = document.getElementById("readerBasmalah");

  listView.classList.add("hidden");
  readerView.classList.remove("hidden");
  container.innerHTML = "";
  loadingEl.classList.remove("hidden");

  const surahInfo = allSurahs.find((s) => s.number === surahNumber) || {
    number: surahNumber,
    name: `سورة رقم ${surahNumber}`,
    revelationType: "",
    numberOfAyahs: ""
  };
  activeReaderSurah = surahInfo;

  document.getElementById("readerSurahTitle").textContent = surahInfo.name;
  const typeAr = surahInfo.revelationType === "Meccan" ? "مكية" : "مدنية";
  document.getElementById("readerSurahMeta").textContent = `${typeAr} • ${surahInfo.numberOfAyahs} آية`;

  if (surahNumber !== 1 && surahNumber !== 9) {
    basmalahEl.classList.remove("hidden");
  } else {
    basmalahEl.classList.add("hidden");
  }

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`);
    const json = await res.json();
    loadingEl.classList.add("hidden");

    if (!json || !json.data || !json.data.ayahs) {
      container.textContent = "تعذر تحميل آيات السورة.";
      return;
    }

    const bm = loadJSON(STORAGE_KEYS.quranBookmark, null);
    const basmalahPrefix = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ";

    json.data.ayahs.forEach((ayah) => {
      let text = ayah.text;
      if (surahNumber !== 1 && ayah.numberInSurah === 1 && text.startsWith(basmalahPrefix)) {
        text = text.slice(basmalahPrefix.length);
      }

      const span = document.createElement("span");
      span.className = "ayah-span";
      span.dataset.ayah = ayah.numberInSurah;
      if (bm && bm.surahNumber === surahNumber && bm.ayahNumber === ayah.numberInSurah) {
        span.classList.add("bookmarked");
      }

      span.append(document.createTextNode(text));

      const num = document.createElement("span");
      num.className = "ayah-num";
      num.textContent = ayah.numberInSurah;
      span.appendChild(num);

      span.addEventListener("click", () => {
        container.querySelectorAll(".ayah-span.bookmarked").forEach((el) => el.classList.remove("bookmarked"));
        span.classList.add("bookmarked");
        saveJSON(STORAGE_KEYS.quranBookmark, {
          surahNumber,
          surahName: surahInfo.name,
          ayahNumber: ayah.numberInSurah
        });
        renderBookmarkBar();
        showToast(`تم حفظ موضع القراءة: ${surahInfo.name} — آية ${ayah.numberInSurah}`);
      });

      container.appendChild(span);
    });

    if (scrollToAyah) {
      const target = container.querySelector(`.ayah-span[data-ayah="${scrollToAyah}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  } catch {
    loadingEl.classList.add("hidden");
    container.textContent = "حدث خطأ أثناء تحميل السورة. تأكد من اتصالك بالإنترنت.";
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
});
