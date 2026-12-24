/* =========================================
   سَكينة / عاشق — نظام التبويبات السفلية + الميزات الـ 7 الجديدة
   ========================================= */

const NEW_KEYS = {
  moodLog: "sakina_mood_log",
  mailbox: "sakina_future_mailbox",
  timeMachine: "sakina_time_machine_90",
  sermonFavs: "sakina_sermon_favorites",
  podcastPositions: "sakina_podcast_positions"
};

// تغذيات RSS الرسمية للبودكاستات العربية (تُجلب أحدث الحلقات الصوتية MP3 مباشرة داخل الموقع)
const PODCAST_RSS_FEEDS = [
  { showKey: "waee", showName: "بودكاست وعي", rss: "https://anchor.fm/s/da7c8f28/podcast/rss" },
  { showKey: "abajora", showName: "بودكاست أبجورة • لبنى الخميس", rss: "https://feeds.soundcloud.com/users/soundcloud:users:92059239/sounds.rss" },
  { showKey: "soqrat", showName: "بودكاست سقراط • إذاعة ثمانية", rss: "https://files.hosting.thmanyah.com/podcasts/87/1713892895500-429/rss-feed.rss" },
  { showKey: "bidoun", showName: "بودكاست بدون ورق", rss: "https://feeds.simplecast.com/_rXD2gwQ" }
];

// حلقات مميزة مدمجة (تعمل مباشرة داخل الموقع بدون تحويل خارجي نهائياً)
const SERMONS_LIBRARY = {
  podcast: [
    {
      id: "pod_hazimi",
      showKey: "finjan",
      title: "كيف تنجح العلاقات — ياسر الحزيمي",
      category: "بودكاست فنجان • إذاعة ثمانية",
      duration: "حلقة كاملة",
      body: "حوار عميق ومؤثر حول التوازن في العلاقات، حب الذات، وكيف تحمي قلبك من الاستنزاف.",
      youtubeId: "pJ0auP7dbcY"
    }
  ]
};

// مكتبة المواعظ المولّدة (تعمل محلياً بدون إنترنت، ومهيأة للربط المستقبلي بـ Gemini API)
const AI_SERMONS_POOL = {
  nostalgia: [
    {
      title: "حين يغلبك الحنين..",
      body: "الحنين الذي تشعر به الآن ليس دليلاً على أن العودة صحيحة؛ هو مجرد صدى لعادة قديمة ألفها قلبك. تذكّر أن الله لم يُبعدك عن ذلك الطريق إلا رحمةً بك، فاصبر على مرارة الدواء اليوم لتنعم بعافية الغد."
    },
    {
      title: "لا تُجمّل ما آلمك",
      body: "العقل في لحظات الاشتياق يختار أجمل لقطة فقط ويُخفي باقي المشهد. كن منصفاً مع نفسك، واشكر الله أنك تجاوزت مرحلة استنزفت طاقتك، وامضِ قدماً نحو ما يليق بك."
    }
  ],
  boredom: [
    {
      title: "الفراغ بوابة الوساوس.. املأه بالخير",
      body: "الضيق والملل هما اللحظة التي يحاول فيها قلبك الهروب نحو الماضي. انهض الآن، غيّر مكانك، اشرب ماءً بارداً، وافتح صفحة من المصحف أو أتمم مهمة صغيرة؛ ستجد أن هذا الضيق يتبخر سريعاً."
    },
    {
      title: "استثمر وقتك في بناء نسختك الأفضل",
      body: "كل ساعة تقضيها في تطوير نفسك أو التقرب من الله هي لبنة جديدة في حياتك القادمة. لا تترك الفراغ يسرق منك ما بنيته من ثبات."
    }
  ],
  motivation: [
    {
      title: "أنت أقوى مما تظن",
      body: "انظر إلى الأيام التي ظننت أنك لن تعبرها.. ها أنت قد عبرتها! لديك في داخلك قوة وصبر أكبر بكثير من لحظة الضعف هذه. اثبت، فالنصر صبر ساعة."
    },
    {
      title: "اصنع لنفسك مجداً يليق بصبرك",
      body: "اجعل هذه المرحلة نقطة تحوّل حقيقية في حياتك: في صلاتك، في صحتك، في عملك، وفي احترامك لذاتك. بعد أشهر ستنظر للوراء وتبتسم فخراً بثباتك اليوم."
    }
  ],
  night: [
    {
      title: "موعظة السحر والهدوء",
      body: "الليل ليس للندم ولا لمراقبة الغائبين، الليل خُلق للسكينة والمناجاة. اترك هاتفك الآن، وارفع يديك إلى الله بصدق: يا رب اربط على قلبي وأبدلني خيراً مما فقدت.. وستشعر ببرد الطمأنينة يغمر صدرك."
    },
    {
      title: "انتصارك الليلة يساوي الكثير",
      body: "إذا عبرت هذه الليلة دون أن تضعف أو تتواصل، فقد سجلت انتصاراً عظيماً على نفسك. نم الآن مطمئناً، فغداً يوم جديد أخفّ وأجمل بإذن الله."
    }
  ]
};

const CAPSULES_DATA = [
  { word: "الفراق", wisdom: "«ومَن يتهيّب صعودَ الجبالِ.. يعش أبدَ الدهرِ بين الحُفر» — ليس كل فراقٍ خسارة، بعضه نجاة." },
  { word: "الندم", wisdom: "لا تندم على صدق مشاعرك؛ الصدق شرفٌ لك، والخذلان عيبٌ فيمن لم يصنه." },
  { word: "الوحدة", wisdom: "الوحدة الهادئة أرحم بكثير من رفقةٍ تشعرك فيها بالغربة والقلق الدائم." },
  { word: "الشوق", wisdom: "الشوق موجةٌ تعلو ثم تنكسر على شاطئ الصبر؛ لا تغرق نفسك فيها بمراسلة من رحل." },
  { word: "العوض", wisdom: "«وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ» — سيعوضك الله بما يُنسيك مرارة ما فقدت." },
  { word: "الكرامة", wisdom: "كرامتك هي السقف الذي يحمي قلبك؛ لا تهدمه لأجل لحظة ضعف عابرة." }
];

// =========================================
// 1. نظام التنقل السفلي (5 تبويبات) + بوابة أدواتي
// =========================================
function initNavigationSystem() {
  const navButtons = document.querySelectorAll(".bottom-nav-item");
  const tabViews = document.querySelectorAll(".tab-view");

  window.switchMainTab = (tabId) => {
    tabViews.forEach((v) => v.classList.toggle("hidden", v.id !== tabId));
    navButtons.forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab === "tab-tools") {
        showToolsHub();
      }
      window.switchMainTab(btn.dataset.tab);
    });
  });

  // بوابة أدواتي
  const hub = document.getElementById("toolsHubView");
  const backBar = document.getElementById("toolBackBar");
  const panels = document.querySelectorAll(".tool-panel");

  function showToolsHub() {
    hub.classList.remove("hidden");
    backBar.classList.add("hidden");
    panels.forEach((p) => p.classList.add("hidden"));
  }

  function openToolPanel(panelId) {
    window.switchMainTab("tab-tools");
    hub.classList.add("hidden");
    backBar.classList.remove("hidden");
    panels.forEach((p) => p.classList.toggle("hidden", p.id !== panelId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".tool-tile").forEach((tile) => {
    tile.addEventListener("click", () => openToolPanel(tile.dataset.tool));
  });

  document.querySelectorAll(".quick-shortcut-card").forEach((card) => {
    card.addEventListener("click", () => openToolPanel(card.dataset.openTool));
  });

  document.getElementById("backToToolsBtn").addEventListener("click", showToolsHub);

  // زر فتح الإشعارات من تبويب خاص
  const privNotifBtn = document.getElementById("openNotifFromPrivateBtn");
  if (privNotifBtn) {
    privNotifBtn.addEventListener("click", () => {
      document.getElementById("openNotificationsBtn").click();
    });
  }
}

// =========================================
// 2. رادار المزاج اليومي (في الرئيسية)
// =========================================
function initMoodRadar() {
  let selectedMood = null;
  const btns = document.querySelectorAll(".mood-btn");
  const form = document.getElementById("moodNoteForm");
  const noteInput = document.getElementById("moodNoteInput");
  const badge = document.getElementById("moodTodayBadge");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedMood = {
        key: btn.dataset.mood,
        score: Number(btn.dataset.score),
        label: btn.dataset.label
      };
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!selectedMood) {
      showToast("اختر حالتك المزاجية أولاً.");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const logs = loadJSON(NEW_KEYS.moodLog, {});
    logs[today] = {
      ...selectedMood,
      note: noteInput.value.trim()
    };
    saveJSON(NEW_KEYS.moodLog, logs);
    noteInput.value = "";
    renderMoodChart();
    showToast(`تم تسجيل مزاجك اليوم: ${selectedMood.label}`);
  });

  function renderMoodChart() {
    const logs = loadJSON(NEW_KEYS.moodLog, {});
    const today = new Date().toISOString().slice(0, 10);
    if (logs[today]) {
      badge.textContent = `اليوم: ${logs[today].label}`;
    }

    const container = document.getElementById("moodChartBars");
    container.innerHTML = "";

    const dayNames = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const entry = logs[key];
      const heightPct = entry ? entry.score * 18 : 8;

      const col = document.createElement("div");
      col.className = "mood-bar-col";
      col.title = entry ? `${entry.label}${entry.note ? " — " + entry.note : ""}` : "لم يُسجل";

      const bar = document.createElement("div");
      bar.className = "mood-bar-fill";
      bar.style.height = `${heightPct}%`;
      if (!entry) bar.style.opacity = "0.2";

      const lbl = document.createElement("span");
      lbl.className = "mood-bar-day";
      lbl.textContent = dayNames[d.getDay()];

      col.append(bar, lbl);
      container.appendChild(col);
    }
  }

  renderMoodChart();
}

// =========================================
// 3. صندوق البريد المستقبلي
// =========================================
function initFutureMailbox() {
  const form = document.getElementById("mailboxForm");
  const input = document.getElementById("mailboxInput");
  const durationSel = document.getElementById("mailboxDuration");
  const listEl = document.getElementById("mailboxList");
  const readyDot = document.getElementById("mailboxReadyDot");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const days = Number(durationSel.value) || 7;
    const unlockAt = Date.now() + days * 86400000;

    const list = loadJSON(NEW_KEYS.mailbox, []);
    list.unshift({ id: Date.now(), text, createdAt: Date.now(), unlockAt });
    saveJSON(NEW_KEYS.mailbox, list);
    input.value = "";
    renderMailbox();
    showToast(`تم إقفال رسالتك وستُفتح بعد ${days} يوماً.`);
  });

  function renderMailbox() {
    const list = loadJSON(NEW_KEYS.mailbox, []);
    listEl.innerHTML = "";
    let hasReady = false;

    list.forEach((item) => {
      const now = Date.now();
      const isReady = now >= item.unlockAt;
      if (isReady) hasReady = true;

      const card = document.createElement("div");
      card.className = `mailbox-item${isReady ? " ready" : ""}`;

      if (isReady) {
        card.innerHTML = `<p class="log-item-text"></p><div class="log-item-footer"><span>رسالة مفتوحة الآن ✨</span></div>`;
        card.querySelector(".log-item-text").textContent = item.text;
      } else {
        const remDays = Math.ceil((item.unlockAt - now) / 86400000);
        card.innerHTML = `<p class="muted-text">🔒 رسالة مقفلة لنفسك المستقبلية — متبقي ${remDays} يوم للفتح.</p>`;
      }

      listEl.appendChild(card);
    });

    readyDot.classList.toggle("hidden", !hasReady);
  }

  renderMailbox();
}

// =========================================
// 4. آلة الزمن (يومك بعد 90 يوماً)
// =========================================
function initTimeMachine() {
  const form = document.getElementById("timeMachineForm");
  const input = document.getElementById("timeMachineInput");
  const card = document.getElementById("timeMachineCard");
  const goalText = document.getElementById("pledgeGoalText");
  const startEl = document.getElementById("pledgeStartDate");
  const endEl = document.getElementById("pledgeEndDate");

  function renderPledge() {
    const saved = loadJSON(NEW_KEYS.timeMachine, null);
    if (!saved) {
      form.classList.remove("hidden");
      card.classList.add("hidden");
      return;
    }
    form.classList.add("hidden");
    card.classList.remove("hidden");
    goalText.textContent = `«${saved.text}»`;
    startEl.textContent = `البداية: ${new Date(saved.startTs).toLocaleDateString("ar-SA")}`;
    endEl.textContent = `الوصول (+90 يوم): ${new Date(saved.endTs).toLocaleDateString("ar-SA")}`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const txt = input.value.trim();
    if (!txt) return;
    const startTs = Date.now();
    const endTs = startTs + 90 * 86400000;
    saveJSON(NEW_KEYS.timeMachine, { text: txt, startTs, endTs });
    renderPledge();
    showToast("تم حفظ بطاقة عهد الـ 90 يوماً.");
  });

  document.getElementById("editPledgeBtn").addEventListener("click", () => {
    const saved = loadJSON(NEW_KEYS.timeMachine, null);
    if (saved) input.value = saved.text;
    form.classList.remove("hidden");
    card.classList.add("hidden");
  });

  document.getElementById("copyPledgeBtn").addEventListener("click", () => {
    const saved = loadJSON(NEW_KEYS.timeMachine, null);
    if (!saved) return;
    const copyStr = `عهد التعافي (90 يوماً):\n"${saved.text}"\nتاريخ الوصول: ${new Date(saved.endTs).toLocaleDateString("ar-SA")}`;
    navigator.clipboard?.writeText(copyStr);
    showToast("تم نسخ بطاقة العهد.");
  });

  renderPledge();
}

// =========================================
// 5. محكمة العقل (كسر الوهم)
// =========================================
function initMindCourt() {
  const form = document.getElementById("mindCourtForm");
  const verdict = document.getElementById("mindCourtVerdict");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q1 = document.getElementById("courtQ1").value.trim();
    const q2 = document.getElementById("courtQ2").value;
    const q3 = document.getElementById("courtQ3").value.trim();

    let middle = "عقلك الآن يبحث عن تسكين سريع للفراغ، وليس عن عودة حقيقية مريحة.";
    if (q2 === "feeling") middle = "أنت تشتاق لشعور الأمان والاهتمام الذي كنت تعيشه، لا للشخص نفسه كما أصبح لاحقاً.";
    if (q2 === "habit") middle = "الحنين هنا مجرد عادة يومية اعتادها عقلك ويطلب تكرارها الآن.";

    verdict.innerHTML = `
      <strong>حكم العقل الواعي:</strong><br/>
      تذكّرت الآن «${q1}»، لكن ${middle}<br/>
      ولا تنسَ الحقيقة التي كتبتها بيدك قبل ثوانٍ: <strong>«${q3}»</strong>.<br/>
      اختر سلامك اليوم.. ولا تعد لما آلمك.
    `;
    verdict.classList.remove("hidden");
    showToast("تذكّر الحقيقة كاملة.. وليس الجزء الجميل فقط.");
  });
}

// =========================================
// 6. مُشتّت فوري (لعبة ذاكرة + مؤقت 3 دقائق)
// =========================================
function initDistractGame() {
  const grid = document.getElementById("memoryGrid");
  const movesEl = document.getElementById("memoryMovesText");
  const timerBadge = document.getElementById("distractTimerBadge");
  const restartBtn = document.getElementById("restartMemoryBtn");

  const icons = ["🌙", "⭐", "🌊", "🌿", "☕", "🕊️"];
  let flipped = [];
  let matched = 0;
  let moves = 0;
  let lock = false;
  let timerSec = 180;
  let timerInt = null;

  function startRound() {
    clearInterval(timerInt);
    timerSec = 180;
    moves = 0;
    matched = 0;
    flipped = [];
    lock = false;
    movesEl.textContent = "المحاولات: 0";
    timerBadge.textContent = "03:00";

    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
    grid.innerHTML = "";

    deck.forEach((icon) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mem-card";
      btn.textContent = icon;
      btn.addEventListener("click", () => {
        if (lock || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;
        if (!timerInt) {
          timerInt = setInterval(() => {
            timerSec = Math.max(0, timerSec - 1);
            const m = Math.floor(timerSec / 60);
            const s = timerSec % 60;
            timerBadge.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
            if (timerSec === 0) clearInterval(timerInt);
          }, 1000);
        }

        btn.classList.add("flipped");
        flipped.push(btn);

        if (flipped.length === 2) {
          moves++;
          movesEl.textContent = `المحاولات: ${moves}`;
          const [a, b] = flipped;
          if (a.textContent === b.textContent) {
            a.classList.add("matched");
            b.classList.add("matched");
            matched++;
            flipped = [];
            if (matched === icons.length) {
              clearInterval(timerInt);
              showToast("أحسنت! كسرت لحظة التفكير بنجاح.");
            }
          } else {
            lock = true;
            setTimeout(() => {
              a.classList.remove("flipped");
              b.classList.remove("flipped");
              flipped = [];
              lock = false;
            }, 650);
          }
        }
      });
      grid.appendChild(btn);
    });
  }

  restartBtn.addEventListener("click", () => {
    timerInt = null;
    startRound();
  });

  startRound();
}

// =========================================
// 7. مؤقت الصمت + صوت مطر هادئ (Web Audio API)
// =========================================
function initSilenceTimer() {
  const display = document.getElementById("silenceTimeDisplay");
  const ring = document.getElementById("silenceRing");
  const startBtn = document.getElementById("silenceStartBtn");
  const rainBtn = document.getElementById("silenceRainBtn");

  let totalSec = 15 * 60;
  let remSec = totalSec;
  let running = false;
  let interval = null;

  // توليد صوت مطر ناعم عبر Web Audio API
  let audioCtx = null;
  let rainNode = null;
  let rainPlaying = false;

  function toggleRain() {
    if (rainPlaying) {
      if (rainNode) rainNode.stop();
      if (audioCtx) audioCtx.close();
      audioCtx = null;
      rainNode = null;
      rainPlaying = false;
      rainBtn.textContent = "صوت المطر: متوقف";
      return;
    }

    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      const bufferSize = audioCtx.sampleRate * 2;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 0.25;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;

      const gain = audioCtx.createGain();
      gain.gain.value = 0.35;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();

      rainNode = noise;
      rainPlaying = true;
      rainBtn.textContent = "صوت المطر: يعمل 🌧️";
    } catch {
      showToast("تعذر تشغيل صوت الخلفية على هذا المتصفح.");
    }
  }

  function updateRing() {
    const m = Math.floor(remSec / 60);
    const s = remSec % 60;
    display.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    const deg = ((totalSec - remSec) / totalSec) * 360;
    ring.style.background = `conic-gradient(var(--accent-gold) ${deg}deg, rgba(255, 255, 255, 0.08) ${deg}deg)`;
  }

  document.querySelectorAll(".silence-presets .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".silence-presets .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      clearInterval(interval);
      running = false;
      startBtn.textContent = "ابدأ الصمت";
      totalSec = Number(pill.dataset.mins) * 60;
      remSec = totalSec;
      updateRing();
    });
  });

  startBtn.addEventListener("click", () => {
    if (running) {
      clearInterval(interval);
      running = false;
      startBtn.textContent = "مواصلة الصمت";
      return;
    }
    running = true;
    startBtn.textContent = "إيقاف مؤقت";
    interval = setInterval(() => {
      remSec--;
      updateRing();
      if (remSec <= 0) {
        clearInterval(interval);
        running = false;
        startBtn.textContent = "ابدأ الصمت";
        showToast("أتممت جلسة الصمت بنجاح.. عاد الهدوء لعقلك.");
      }
    }, 1000);
  });

  rainBtn.addEventListener("click", toggleRain);
  updateRing();
}

// =========================================
// 8. مكتبة الكبسولات (Flip Cards 3D)
// =========================================
function initCapsules() {
  const grid = document.getElementById("capsulesGrid");
  if (!grid) return;
  grid.innerHTML = "";

  CAPSULES_DATA.forEach((cap) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-front">${cap.word}</div>
        <div class="flip-back">${cap.wisdom}</div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
}

// =========================================
// 9. قسم صوتيات ومواعظ (مع Web Speech API ومولّد المواعظ)
// =========================================
function initSermonsSection() {
  const listContainer = document.getElementById("sermonsListContainer");
  const aiView = document.getElementById("sermonsAiView");
  const clipsView = document.getElementById("privateClipsView");
  const showsBar = document.getElementById("podcastShowsBar");
  const favFilterBtn = document.getElementById("sermonsFavFilterBtn");
  const favCountEl = document.getElementById("sermonsFavCount");
  const speechBar = document.getElementById("speechControlBar");
  const speechLabel = document.getElementById("speechNowLabel");
  const pauseResumeBtn = document.getElementById("speechPauseResumeBtn");
  const stopBtn = document.getElementById("speechStopBtn");

  // مشغل البودكاست والفيديو الداخلي الاحترافي (MP3 + YouTube IFrame API)
  const podPlayerBox = document.getElementById("podcastPlayerBox");
  const podAudio = document.getElementById("podcastAudioEl");
  const podTitleEl = document.getElementById("podPlayerTitle");
  const podShowEl = document.getElementById("podPlayerShow");
  const podPlayPauseBtn = document.getElementById("podPlayPauseBtn");
  const podRewindBtn = document.getElementById("podRewindBtn");
  const podForwardBtn = document.getElementById("podForwardBtn");
  const podSpeedBtn = document.getElementById("podSpeedBtn");
  const podMuteBtn = document.getElementById("podMuteBtn");
  const podVolumeBar = document.getElementById("podVolumeBar");
  const podSleepSelect = document.getElementById("podSleepSelect");
  const podFullscreenBtn = document.getElementById("podFullscreenBtn");
  const podMiniToggleBtn = document.getElementById("podMiniToggleBtn");
  const podCloseBtn = document.getElementById("podCloseBtn");
  const podSeekBar = document.getElementById("podSeekBar");
  const podCurrEl = document.getElementById("podCurrentTime");
  const podDurEl = document.getElementById("podDuration");
  const podYtWrap = document.getElementById("podYtWrap");

  let activeTab = "podcast";
  let activeShowFilter = "all";
  let showOnlyFavs = false;
  let selectedAiState = "nostalgia";
  let lastGeneratedAi = null;
  let livePodcastEpisodes = [...SERMONS_LIBRARY.podcast];
  let currentPodId = null;
  let podMode = "audio"; // "audio" | "youtube"
  let ytPlayer = null;
  let ytPollInterval = null;
  let sleepTimerTimeout = null;
  const speeds = [1, 1.25, 1.5, 2];
  let speedIdx = 0;

  function savePodPosition(sec) {
    if (!currentPodId || !Number.isFinite(sec)) return;
    const pos = loadJSON(NEW_KEYS.podcastPositions, {});
    pos[currentPodId] = Math.floor(sec);
    saveJSON(NEW_KEYS.podcastPositions, pos);
  }

  function stopYouTubePolling() {
    if (ytPollInterval) {
      clearInterval(ytPollInterval);
      ytPollInterval = null;
    }
  }

  function startYouTubePolling() {
    stopYouTubePolling();
    ytPollInterval = setInterval(() => {
      if (podMode !== "youtube" || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;
      podCurrEl.textContent = formatAudioTime(cur);
      if (dur > 0) {
        podDurEl.textContent = formatAudioTime(dur);
        podSeekBar.value = String(Math.floor((cur / dur) * 100));
      }
      if (Math.floor(cur) % 3 === 0) savePodPosition(cur);
    }, 1000);
  }

  function playPodcastMp3(item) {
    stopYouTubePolling();
    if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
    podYtWrap.classList.add("hidden");
    podFullscreenBtn.classList.add("hidden");

    podMode = "audio";
    currentPodId = item.id;
    podTitleEl.textContent = item.title;
    podShowEl.textContent = item.category;
    podPlayerBox.classList.remove("hidden", "is-mini");

    const positions = loadJSON(NEW_KEYS.podcastPositions, {});
    const savedSec = positions[item.id] || 0;

    podAudio.src = item.audioUrl;
    podAudio.playbackRate = speeds[speedIdx];
    podAudio.volume = Number(podVolumeBar.value) / 100;
    podAudio.onloadedmetadata = () => {
      podDurEl.textContent = formatAudioTime(podAudio.duration);
      if (savedSec > 5 && savedSec < podAudio.duration - 5) {
        podAudio.currentTime = savedSec;
      }
    };
    podAudio.play().catch(() => {
      showToast("اضغط على زر التشغيل لبدء الحلقة.");
    });
  }

  function playPodcastYouTube(item) {
    podAudio.pause();
    podMode = "youtube";
    currentPodId = item.id;
    podTitleEl.textContent = item.title;
    podShowEl.textContent = item.category;
    podPlayerBox.classList.remove("hidden", "is-mini");
    podYtWrap.classList.remove("hidden");
    podFullscreenBtn.classList.remove("hidden");

    const positions = loadJSON(NEW_KEYS.podcastPositions, {});
    const savedSec = positions[item.id] || 0;

    const mountPlayer = () => {
      if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
        ytPlayer.loadVideoById({ videoId: item.youtubeId, startSeconds: savedSec });
        ytPlayer.setPlaybackRate(speeds[speedIdx]);
        startYouTubePolling();
        return;
      }
      ytPlayer = new window.YT.Player("podYtPlayerMount", {
        host: "https://www.youtube-nocookie.com",
        videoId: item.youtubeId,
        playerVars: {
          controls: 1,
          playsinline: 1,
          enablejsapi: 1,
          rel: 0,
          start: savedSec
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(Number(podVolumeBar.value));
            e.target.setPlaybackRate(speeds[speedIdx]);
            e.target.playVideo();
            startYouTubePolling();
          },
          onStateChange: (e) => {
            podPlayPauseBtn.textContent = e.data === 1 ? "⏸" : "▶";
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      mountPlayer();
    } else {
      window.onYouTubeIframeAPIReady = mountPlayer;
      showToast("جاري تجهيز مشغل الفيديو...");
    }
  }

  podPlayPauseBtn.addEventListener("click", () => {
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.getPlayerState === "function") {
      if (ytPlayer.getPlayerState() === 1) ytPlayer.pauseVideo();
      else ytPlayer.playVideo();
    } else {
      if (podAudio.paused) podAudio.play().catch(() => {});
      else podAudio.pause();
    }
  });

  podRewindBtn.addEventListener("click", () => {
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      ytPlayer.seekTo(Math.max(0, ytPlayer.getCurrentTime() - 15), true);
    } else {
      podAudio.currentTime = Math.max(0, podAudio.currentTime - 15);
    }
  });

  podForwardBtn.addEventListener("click", () => {
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      ytPlayer.seekTo(Math.min(ytPlayer.getDuration() || 0, ytPlayer.getCurrentTime() + 15), true);
    } else {
      podAudio.currentTime = Math.min(podAudio.duration || 0, podAudio.currentTime + 15);
    }
  });

  podSpeedBtn.addEventListener("click", () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    const rate = speeds[speedIdx];
    podSpeedBtn.textContent = `${rate}x`;
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.setPlaybackRate === "function") {
      ytPlayer.setPlaybackRate(rate);
    } else {
      podAudio.playbackRate = rate;
    }
  });

  podMuteBtn.addEventListener("click", () => {
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.isMuted === "function") {
      if (ytPlayer.isMuted()) {
        ytPlayer.unMute();
        podMuteBtn.textContent = "🔊";
      } else {
        ytPlayer.mute();
        podMuteBtn.textContent = "🔇";
      }
    } else {
      podAudio.muted = !podAudio.muted;
      podMuteBtn.textContent = podAudio.muted ? "🔇" : "🔊";
    }
  });

  podVolumeBar.addEventListener("input", () => {
    const val = Number(podVolumeBar.value);
    podMuteBtn.textContent = val === 0 ? "🔇" : "🔊";
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.setVolume === "function") {
      ytPlayer.setVolume(val);
    } else {
      podAudio.volume = val / 100;
      podAudio.muted = val === 0;
    }
  });

  podSleepSelect.addEventListener("change", () => {
    if (sleepTimerTimeout) clearTimeout(sleepTimerTimeout);
    const mins = Number(podSleepSelect.value);
    if (mins > 0) {
      showToast(`سيتم إيقاف البودكاست تلقائياً بعد ${mins} دقيقة.`);
      sleepTimerTimeout = setTimeout(() => {
        if (podMode === "youtube" && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
          ytPlayer.pauseVideo();
        } else {
          podAudio.pause();
        }
        podSleepSelect.value = "0";
        showToast("انتهى مؤقت النوم وتم إيقاف التشغيل تلقائياً.");
      }, mins * 60000);
    }
  });

  podFullscreenBtn.addEventListener("click", () => {
    if (podYtWrap.requestFullscreen) podYtWrap.requestFullscreen();
    else if (podYtWrap.webkitRequestFullscreen) podYtWrap.webkitRequestFullscreen();
  });

  podMiniToggleBtn.addEventListener("click", () => {
    const mini = podPlayerBox.classList.toggle("is-mini");
    podMiniToggleBtn.textContent = mini ? "▢" : "—";
  });

  podCloseBtn.addEventListener("click", () => {
    podAudio.pause();
    stopYouTubePolling();
    if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
    podPlayerBox.classList.add("hidden");
  });

  podAudio.addEventListener("play", () => { podPlayPauseBtn.textContent = "⏸"; });
  podAudio.addEventListener("pause", () => { podPlayPauseBtn.textContent = "▶"; });
  podAudio.addEventListener("timeupdate", () => {
    if (podMode !== "audio") return;
    podCurrEl.textContent = formatAudioTime(podAudio.currentTime);
    if (podAudio.duration) {
      podDurEl.textContent = formatAudioTime(podAudio.duration);
      podSeekBar.value = String(Math.floor((podAudio.currentTime / podAudio.duration) * 100));
    }
    if (Math.floor(podAudio.currentTime) % 3 === 0) savePodPosition(podAudio.currentTime);
  });

  podSeekBar.addEventListener("input", () => {
    const pct = Number(podSeekBar.value) / 100;
    if (podMode === "youtube" && ytPlayer && typeof ytPlayer.getDuration === "function") {
      const dur = ytPlayer.getDuration();
      if (dur) ytPlayer.seekTo(pct * dur, true);
    } else if (podAudio.duration) {
      podAudio.currentTime = pct * podAudio.duration;
    }
  });

  // جلب أحدث حلقات البودكاست الصوتية تلقائياً عبر RSS
  async function loadRssPodcasts() {
    const fetched = [];
    await Promise.allSettled(
      PODCAST_RSS_FEEDS.map(async (feed) => {
        try {
          const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.rss)}`);
          const json = await res.json();
          if (json && json.items) {
            json.items.slice(0, 3).forEach((ep, idx) => {
              const mp3 = ep.enclosure && ep.enclosure.link ? ep.enclosure.link : "";
              if (!mp3) return;
              const cleanDesc = (ep.description || "").replace(/<[^>]+>/g, "").trim().slice(0, 120);
              fetched.push({
                id: `${feed.showKey}_${idx}_${(ep.guid || ep.title).slice(0, 12)}`,
                showKey: feed.showKey,
                title: ep.title,
                category: feed.showName,
                duration: "صوت مباشر (MP3)",
                body: cleanDesc ? `${cleanDesc}...` : "حلقة صوتية متاحة للاستماع المباشر داخل التطبيق.",
                audioUrl: mp3
              });
            });
          }
        } catch {
          // تجاهل أي تغذية متعثرة بهدوء
        }
      })
    );
    if (fetched.length > 0) {
      livePodcastEpisodes = [...SERMONS_LIBRARY.podcast, ...fetched];
      if (activeTab === "podcast" && !showOnlyFavs) renderList();
    }
  }

  const getFavs = () => loadJSON(NEW_KEYS.sermonFavs, []);
  const saveFavs = (arr) => {
    saveJSON(NEW_KEYS.sermonFavs, arr);
    favCountEl.textContent = arr.length;
  };
  favCountEl.textContent = getFavs().length;

  function toggleFavorite(item) {
    const favs = getFavs();
    const exists = favs.some((f) => f.id === item.id);
    const updated = exists ? favs.filter((f) => f.id !== item.id) : [item, ...favs];
    saveFavs(updated);
    showToast(exists ? "تمت الإزالة من المفضلة." : "تم الحفظ في المفضلة ♥");
    if (!aiView.classList.contains("hidden")) return;
    renderList();
  }

  function speakArabicText(title, text) {
    if (!("speechSynthesis" in window)) {
      showToast("المتصفح لا يدعم القراءة الصوتية المباشرة.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${title}. ${text}`);
    utter.lang = "ar-SA";
    utter.rate = 0.9;
    utter.pitch = 1;

    utter.onstart = () => {
      speechLabel.textContent = `جاري الاستماع: ${title}`;
      pauseResumeBtn.textContent = "إيقاف مؤقت";
      speechBar.classList.remove("hidden");
    };
    utter.onend = () => speechBar.classList.add("hidden");
    utter.onerror = () => speechBar.classList.add("hidden");

    window.speechSynthesis.speak(utter);
  }

  pauseResumeBtn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      pauseResumeBtn.textContent = "إيقاف مؤقت";
    } else {
      window.speechSynthesis.pause();
      pauseResumeBtn.textContent = "استئناف";
    }
  });

  stopBtn.addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speechBar.classList.add("hidden");
  });

  function renderList() {
    listContainer.classList.remove("hidden");
    showsBar.classList.toggle("hidden", showOnlyFavs);
    aiView.classList.add("hidden");
    clipsView.classList.add("hidden");
    listContainer.innerHTML = "";

    const favs = getFavs();
    let items = showOnlyFavs ? favs : livePodcastEpisodes;
    if (!showOnlyFavs && activeShowFilter !== "all") {
      items = items.filter((i) => i.showKey === activeShowFilter);
    }

    if (items.length === 0) {
      listContainer.innerHTML = `<p class="muted-text quran-status">${showOnlyFavs ? "لا توجد حلقات أو مواعظ محفوظة في المفضلة بعد." : "جاري تحميل الحلقات الصوتية..."}</p>`;
      return;
    }

    items.forEach((item) => {
      const isFav = favs.some((f) => f.id === item.id);
      const card = document.createElement("div");
      card.className = "sermon-card";

      const actionLabel = item.audioUrl
        ? "▶ استماع مباشر هنا"
        : item.youtubeId
          ? "▶ مشاهدة / استماع هنا"
          : "🔊 استمع للموعظة";

      card.innerHTML = `
        <div class="sermon-meta-row">
          <span class="status-badge">${item.category}</span>
          <span class="sermon-duration">${item.duration || ""}</span>
        </div>
        <h3 class="sermon-title"></h3>
        <p class="sermon-body"></p>
        <div class="sermon-actions">
          <button type="button" class="btn btn-primary btn-sm listen-btn">${actionLabel}</button>
          <button type="button" class="btn btn-secondary btn-sm fav-btn${isFav ? " is-fav" : ""}">${isFav ? "في المفضلة ♥" : "حفظ ♥"}</button>
        </div>
        <div class="embed-slot"></div>
      `;

      card.querySelector(".sermon-title").textContent = item.title;
      card.querySelector(".sermon-body").textContent = item.body;

      card.querySelector(".listen-btn").addEventListener("click", () => {
        if (item.audioUrl) {
          playPodcastMp3(item);
        } else if (item.youtubeId) {
          playPodcastYouTube(item);
        } else {
          speakArabicText(item.title, item.body);
        }
      });

      card.querySelector(".fav-btn").addEventListener("click", () => toggleFavorite(item));
      listContainer.appendChild(card);
    });
  }

  document.querySelectorAll("#podcastShowsBar .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#podcastShowsBar .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeShowFilter = pill.dataset.podShow;
      renderList();
    });
  });

  document.querySelectorAll(".sermons-tabs .adhkar-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      showOnlyFavs = false;
      document.querySelectorAll(".sermons-tabs .adhkar-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.sermonTab;

      if (activeTab === "ai") {
        listContainer.classList.add("hidden");
        showsBar.classList.add("hidden");
        clipsView.classList.add("hidden");
        aiView.classList.remove("hidden");
      } else if (activeTab === "clips") {
        listContainer.classList.add("hidden");
        showsBar.classList.add("hidden");
        aiView.classList.add("hidden");
        clipsView.classList.remove("hidden");
      } else {
        renderList();
      }
    });
  });

  loadRssPodcasts();

  favFilterBtn.addEventListener("click", () => {
    showOnlyFavs = !showOnlyFavs;
    renderList();
  });

  // مولّد المواعظ (AI)
  document.querySelectorAll(".ai-mood-pills .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".ai-mood-pills .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedAiState = pill.dataset.aiState;
    });
  });

  document.getElementById("generateAiSermonBtn").addEventListener("click", () => {
    const pool = AI_SERMONS_POOL[selectedAiState] || AI_SERMONS_POOL.nostalgia;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lastGeneratedAi = {
      id: "ai_" + Date.now(),
      title: pick.title,
      category: "موعظة AI",
      duration: "قراءة صوتية",
      body: pick.body
    };

    document.getElementById("aiSermonTitle").textContent = pick.title;
    document.getElementById("aiSermonBody").textContent = pick.body;
    document.getElementById("aiSermonResult").classList.remove("hidden");
    showToast("تم توليد موعظة مخصصة لحالتك الآن.");
  });

  document.getElementById("listenAiSermonBtn").addEventListener("click", () => {
    if (lastGeneratedAi) speakArabicText(lastGeneratedAi.title, lastGeneratedAi.body);
  });

  document.getElementById("saveAiSermonFavBtn").addEventListener("click", () => {
    if (lastGeneratedAi) toggleFavorite(lastGeneratedAi);
  });

  renderList();
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigationSystem();
  initMoodRadar();
  initFutureMailbox();
  initTimeMachine();
  initMindCourt();
  initDistractGame();
  initSilenceTimer();
  initCapsules();
  initSermonsSection();
});
