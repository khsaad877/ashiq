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
  lastCelebratedDay: "sakina_last_celebrated_day"
};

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

// تشغيل التطبيق عند جاهزية الصفحة
document.addEventListener("DOMContentLoaded", () => {
  initDailyQuote();
  initCounter();
  initVentSpace();
  initTasks();
  initQuiz();
  initEmergencyModal();
  initNotifications();
});
