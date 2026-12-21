(() => {
  "use strict";

  const DATA = window.QUIZ_DATA || {};
  const QUESTIONS = Array.isArray(DATA.questions) ? DATA.questions : [];
  const META = DATA.meta || {};
  const MODULES = Array.isArray(META.modules) ? META.modules : [];
  const EXAM = META.exam || {};
  const TYPE_ORDER = ["single", "multiple", "judge", "comprehensive", "application"];
  const TYPE_SHORT = { single: "单选", multiple: "多选", judge: "判断", comprehensive: "综合", application: "应用" };
  const TYPE_FULL = { single: "单项选择题", multiple: "多项选择题", judge: "判断题", comprehensive: "综合题", application: "应用题" };
  const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const MODULE_BY_ID = Object.fromEntries(MODULES.map((m) => [m.id, m]));
  const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
  const STORAGE_KEYS = {
    wrong: "carry_quiz_wrong_v1",
    stats: "carry_quiz_stats_v1"
  };

  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const initialStats = { objectiveAttempts: 0, objectiveCorrect: 0, lastExam: null };
  let toastTimer = null;
  let examTimerId = null;

  function loadJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // 隐私模式或存储空间不足时静默失败，不阻塞刷题。
    }
  }

  function normalizeStats(value) {
    const source = value && typeof value === "object" ? value : {};
    const lastExam = source.lastExam && typeof source.lastExam === "object" ? source.lastExam : null;
    return {
      objectiveAttempts: Number(source.objectiveAttempts) || 0,
      objectiveCorrect: Number(source.objectiveCorrect) || 0,
      lastExam
    };
  }

  function loadWrongIds() {
    const raw = loadJSON(STORAGE_KEYS.wrong, []);
    const ids = Array.isArray(raw) ? raw : [];
    return new Set(ids.filter((id) => QUESTION_BY_ID.has(id)));
  }

  const state = {
    view: "home",
    practice: null,
    exam: null,
    wrongIds: loadWrongIds(),
    stats: normalizeStats(loadJSON(STORAGE_KEYS.stats, initialStats)),
    practiceSetup: { moduleId: "all", type: "all" }
  };

  function saveWrong() {
    saveJSON(STORAGE_KEYS.wrong, Array.from(state.wrongIds));
  }

  function saveStats() {
    saveJSON(STORAGE_KEYS.stats, state.stats);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function moduleName(id) {
    return MODULE_BY_ID[id] ? MODULE_BY_ID[id].name : "未分类";
  }

  function isObjective(q) {
    return q.type === "single" || q.type === "multiple" || q.type === "judge";
  }

  function isSubjective(q) {
    return q.type === "comprehensive" || q.type === "application";
  }

  function letter(index) {
    return LETTERS[index] || String(index + 1);
  }

  function isAnswered(q, answer) {
    if (q.type === "single" || q.type === "judge") {
      return answer !== undefined && answer !== null;
    }
    if (q.type === "multiple") {
      return Array.isArray(answer) && answer.length > 0;
    }
    return typeof answer === "string" && answer.trim().length > 0;
  }

  function isCorrectObjective(q, answer) {
    if (q.type === "single") {
      return Number(answer) === Number(q.answer);
    }
    if (q.type === "judge") {
      return answer === q.answer;
    }
    if (q.type === "multiple") {
      if (!Array.isArray(answer) || !Array.isArray(q.answer)) return false;
      const a = answer.slice().sort((x, y) => x - y);
      const b = q.answer.slice().sort((x, y) => x - y);
      return a.length === b.length && a.every((value, index) => value === b[index]);
    }
    return false;
  }

  function correctAnswerText(q) {
    if (q.type === "single") {
      return `${letter(q.answer)}．${q.options[q.answer]}`;
    }
    if (q.type === "multiple") {
      return q.answer.map((index) => letter(index)).join("、");
    }
    if (q.type === "judge") {
      return q.answer ? "正确" : "错误";
    }
    return "";
  }

  function userAnswerText(q, answer) {
    if (!isAnswered(q, answer)) return "未作答";
    if (q.type === "single") {
      return `${letter(answer)}．${q.options[answer]}`;
    }
    if (q.type === "multiple") {
      return answer.slice().sort((x, y) => x - y).map((index) => letter(index)).join("、");
    }
    if (q.type === "judge") {
      return answer ? "正确" : "错误";
    }
    return String(answer);
  }

  function typeCounts() {
    const counts = {};
    TYPE_ORDER.forEach((type) => { counts[type] = 0; });
    QUESTIONS.forEach((q) => {
      if (Object.prototype.hasOwnProperty.call(counts, q.type)) counts[q.type] += 1;
    });
    return counts;
  }

  function moduleCounts() {
    const counts = {};
    QUESTIONS.forEach((q) => {
      counts[q.moduleId] = (counts[q.moduleId] || 0) + 1;
    });
    return counts;
  }

  const TYPE_COUNTS = typeCounts();
  const MODULE_COUNTS = moduleCounts();

  function formatDate(iso) {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function formatElapsed(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPreserveScroll() {
    const top = window.scrollY;
    render();
    window.scrollTo(0, top);
  }

  function syncNav() {
    document.querySelectorAll(".nav-btn").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.view === state.view);
    });
  }

  function render() {
    syncNav();
    if (state.view === "home") {
      app.innerHTML = renderHome();
    } else if (state.view === "practice") {
      app.innerHTML = renderPractice();
    } else if (state.view === "exam") {
      app.innerHTML = renderExam();
    } else if (state.view === "wrong") {
      app.innerHTML = renderWrongBook();
    }
    const timer = document.getElementById("examTimer");
    if (timer && state.exam && !state.exam.submitted) {
      timer.textContent = formatElapsed(Date.now() - state.exam.startedAt);
    }
  }

  function navigate(view) {
    if (state.view === "exam" && state.exam && !state.exam.submitted && view !== "exam") {
      if (!window.confirm("模拟考试尚未提交，确定离开吗？进度会保留，回到“模拟考试”可继续。")) {
        return;
      }
    }
    state.view = view;
    render();
    scrollTop();
  }

  function renderBadge(type) {
    return `<span class="badge badge-${type}">${TYPE_SHORT[type] || type}</span>`;
  }

  function renderModuleBadge(q) {
    return `<span class="badge badge-module">${esc(moduleName(q.moduleId))}</span>`;
  }

  function renderBlueprint(compact = false) {
    const cards = TYPE_ORDER.map((type) => {
      const config = EXAM[type] || { count: 0, score: 0 };
      const label = compact ? TYPE_SHORT[type] : TYPE_FULL[type];
      return `
        <div class="blueprint-card">
          <div class="blueprint-top">
            <span class="blueprint-type">${label}</span>
            <span class="blueprint-score">${config.score} 分 / 题</span>
          </div>
          <div class="blueprint-count">${config.count} 题 · 共 ${config.count * config.score} 分</div>
        </div>
      `;
    }).join("");
    return `
      <div class="blueprint-grid">${cards}</div>
      <div class="blueprint-total">模拟考试共 39 题 / 100 分：客观题 36 分（自动批改）+ 主观题 64 分（按参考答案自评）</div>
    `;
  }

  function renderHome() {
    const lastExam = state.stats.lastExam;
    const activeExam = state.exam && !state.exam.submitted;
    const objectiveRate = state.stats.objectiveAttempts > 0
      ? Math.round((state.stats.objectiveCorrect / state.stats.objectiveAttempts) * 100)
      : null;
    const moduleCards = MODULES.map((mod) => {
      const count = MODULE_COUNTS[mod.id] || 0;
      return `
        <div class="module-card">
          <div>
            <div class="module-name">${esc(mod.name)}</div>
            <div class="module-meta">${count} 道题 · 随机顺序</div>
          </div>
          <button class="btn btn-soft btn-small" type="button" data-action="practice-module" data-module="${esc(mod.id)}">练习 →</button>
        </div>
      `;
    }).join("");

    return `
      <section class="hero">
        <span class="hero-kicker">CarryEducate · 计算机导论</span>
        <h1>期末复习，不只刷选择题。</h1>
        <p>按 39 题 / 100 分考试结构练习：单选、多选、判断自动批改；综合题、应用题写完可分别查看参考答案、评分要点和解析，再自评得分。</p>
        <div class="hero-actions">
          <button class="btn btn-light" type="button" data-action="go-exam">${activeExam ? "继续模拟考试" : "开始模拟考试"}</button>
          <button class="btn btn-ghost-light" type="button" data-view="practice">按章节练习</button>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">题库概览</h2>
            <p class="section-sub">共 ${QUESTIONS.length} 题，覆盖 ${MODULES.length} 个复习模块。</p>
          </div>
        </div>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">题库总数</div>
            <div class="stat-value">${QUESTIONS.length}</div>
            <div class="stat-note">单选 ${TYPE_COUNTS.single} · 多选 ${TYPE_COUNTS.multiple} · 判断 ${TYPE_COUNTS.judge}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">主观题</div>
            <div class="stat-value">${TYPE_COUNTS.comprehensive + TYPE_COUNTS.application}</div>
            <div class="stat-note">综合 ${TYPE_COUNTS.comprehensive} · 应用 ${TYPE_COUNTS.application}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">错题本</div>
            <div class="stat-value">${state.wrongIds.size}</div>
            <div class="stat-note">答错的客观题自动加入</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">最近模考</div>
            <div class="stat-value">${lastExam ? `${lastExam.total} 分` : "—"}</div>
            <div class="stat-note">${lastExam ? `客观 ${lastExam.objective} / 36 · ${formatDate(lastExam.date)}` : "还没有模考记录"}</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">考试题型与分值</h2>
            <p class="section-sub">模拟考试按下面的结构随机抽题组卷。</p>
          </div>
        </div>
        ${renderBlueprint()}
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">按模块练习</h2>
            <p class="section-sub">从薄弱章节开始；题目顺序会随机打乱。</p>
          </div>
        </div>
        <div class="module-grid">${moduleCards}</div>
      </section>

      <section class="section">
        <div class="panel">
          <h3 class="panel-title">使用说明</h3>
          <ul class="note-list">
            <li>客观题提交后立即判分；多选题按“全部选对得 2 分，少选、错选均不得分”计算。</li>
            <li>综合题、应用题不自动判分：写完答案后，可分别点击“查看参考答案”“查看评分要点”“查看解析”，再给自己评分。</li>
            <li>模考提交后先显示客观题得分；主观题在下方逐题自评后，总分实时更新。</li>
            <li>错题本和练习统计保存在当前浏览器，不需要登录；换设备或清理浏览器数据后不会同步。</li>
            <li>${esc(META.notice || "本题库仅供复习参考。")}</li>
          </ul>
          <div class="answer-actions">
            <span class="muted">已练客观题 ${state.stats.objectiveAttempts} 次${objectiveRate !== null ? `，正确率 ${objectiveRate}%` : ""}</span>
            <button class="btn btn-outline btn-small" type="button" data-action="clear-data">清空本机学习记录</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderPracticeSetup() {
    const counts = MODULE_COUNTS;
    const moduleQuestions = QUESTIONS.filter((q) => (
      state.practiceSetup.moduleId === "all" || q.moduleId === state.practiceSetup.moduleId
    ));
    const moduleTypeCounts = {};
    moduleQuestions.forEach((q) => {
      moduleTypeCounts[q.type] = (moduleTypeCounts[q.type] || 0) + 1;
    });

    // 当前模块没有该题型时，自动回到“全部题型”，避免出现 0 题的空组合。
    if (state.practiceSetup.type !== "all" && !moduleTypeCounts[state.practiceSetup.type]) {
      state.practiceSetup.type = "all";
    }

    const filtered = moduleQuestions.filter((q) => (
      state.practiceSetup.type === "all" || q.type === state.practiceSetup.type
    ));
    const moduleOptions = MODULES.map((mod) => {
      const selected = mod.id === state.practiceSetup.moduleId ? " selected" : "";
      return `<option value="${esc(mod.id)}"${selected}>${esc(mod.name)}（${counts[mod.id] || 0}题）</option>`;
    }).join("");
    const availableTypes = TYPE_ORDER.filter((type) => moduleTypeCounts[type] > 0);
    const typeOptions = availableTypes.map((type) => {
      const selected = type === state.practiceSetup.type ? " selected" : "";
      return `<option value="${type}"${selected}>${TYPE_FULL[type]}（${moduleTypeCounts[type]}题）</option>`;
    }).join("");

    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">章节练习</h1>
          <p class="page-subtitle">按模块或题型筛选，提交后立即看到对错和解析。</p>
        </div>
      </div>
      <div class="panel setup-panel">
        <h2 class="panel-title">选择练习范围</h2>
        <p class="panel-desc">可以只练某一章，也可以只练单选、多选、判断或主观题。综合题、应用题会提供参考答案和评分要点。</p>
        <div class="form-grid">
          <div>
            <label class="field-label" for="moduleSelect">模块</label>
            <select id="moduleSelect" class="select" data-setup="moduleId">
              <option value="all"${state.practiceSetup.moduleId === "all" ? " selected" : ""}>全部模块（${QUESTIONS.length}题）</option>
              ${moduleOptions}
            </select>
          </div>
          <div>
            <label class="field-label" for="typeSelect">题型</label>
            <select id="typeSelect" class="select" data-setup="type">
              <option value="all"${state.practiceSetup.type === "all" ? " selected" : ""}>全部题型（${moduleQuestions.length}题）</option>
              ${typeOptions}
            </select>
          </div>
        </div>
        <div class="setup-summary">
          <span>当前筛选：<strong>${filtered.length} 题</strong></span>
          <button class="btn btn-primary" type="button" data-action="start-practice" ${filtered.length === 0 ? "disabled" : ""}>开始练习</button>
        </div>
      </div>
    `;
  }

  function startPractice(options) {
    const config = Object.assign({ mode: "practice", title: "章节练习", moduleId: "all", type: "all" }, options || {});
    let list;
    if (Array.isArray(config.ids)) {
      const idSet = new Set(config.ids);
      list = QUESTIONS.filter((q) => idSet.has(q.id));
    } else {
      list = QUESTIONS.filter((q) => {
        const modOk = config.moduleId === "all" || q.moduleId === config.moduleId;
        const typeOk = config.type === "all" || q.type === config.type;
        return modOk && typeOk;
      });
    }
    if (list.length === 0) {
      toast("当前范围没有题目");
      return;
    }
    list = shuffle(list);
    state.practice = {
      mode: config.mode,
      title: config.title,
      config,
      questions: list,
      index: 0,
      answers: {},
      submitted: {},
      selfScores: {},
      revealed: {},
      finished: false
    };
    state.view = "practice";
    render();
    scrollTop();
  }

  function renderPractice() {
    if (!state.practice) return renderPracticeSetup();
    if (state.practice.finished) return renderPracticeResult();
    const practice = state.practice;
    const q = practice.questions[practice.index];
    const total = practice.questions.length;
    const index = practice.index;
    const answer = practice.answers[q.id];
    const submitted = Boolean(practice.submitted[q.id]);
    const revealed = practice.revealed[q.id] || {};
    const selfScore = practice.selfScores[q.id];
    const progress = total ? Math.round(((index + 1) / total) * 100) : 0;

    let body = "";
    if (isObjective(q)) {
      body = `
        ${renderObjectiveOptions(q, answer, submitted)}
        ${submitted ? renderObjectiveFeedback(q, answer) : ""}
        <div class="answer-actions">
          ${!submitted ? `<button class="btn btn-primary" type="button" data-action="practice-submit">提交答案</button>` : `<span class="badge badge-module">已提交</span>`}
        </div>
      `;
    } else {
      body = `
        <div class="subjective-box">
          <label class="field-label" for="answer-${esc(q.id)}">你的答案</label>
          <textarea id="answer-${esc(q.id)}" data-subjective-answer data-id="${esc(q.id)}" data-context="practice" placeholder="先写出你的思路和要点，再查看参考答案……">${esc(answer || "")}</textarea>
        </div>
        ${renderRevealControls(q, revealed, selfScore, "practice")}
      `;
    }

    return `
      <div class="quiz-shell">
        <div class="page-head">
          <div>
            <h1 class="page-title">${esc(practice.title)}</h1>
            <p class="page-subtitle">共 ${total} 题 · 当前第 ${index + 1} 题</p>
          </div>
          <button class="btn btn-outline btn-small" type="button" data-action="practice-exit">退出练习</button>
        </div>
        <div class="progress-track"><div class="progress-bar" style="width:${progress}%"></div></div>
        <div class="question-card" data-question-id="${esc(q.id)}" data-question-type="${esc(q.type)}" data-context="practice">
          <div class="question-meta">${renderBadge(q.type)}${renderModuleBadge(q)}</div>
          <div class="question-stem">${esc(q.stem)}</div>
          ${renderQuestionTip(q)}
          ${body}
        </div>
        <div class="bottom-nav">
          <button class="btn btn-outline" type="button" data-action="practice-prev" ${index === 0 ? "disabled" : ""}>上一题</button>
          <button class="btn btn-primary" type="button" data-action="practice-next">${index === total - 1 ? "完成本轮" : "下一题"}</button>
        </div>
      </div>
    `;
  }

  function renderQuestionTip(q) {
    if (q.type === "multiple") {
      return `<p class="question-tip">多选题：选出全部正确选项，全部选对得 2 分。</p>`;
    }
    if (isSubjective(q)) {
      return `<p class="question-tip">主观题不自动判分，可先作答，再分别查看参考答案、评分要点和解析，最后自评。</p>`;
    }
    return "";
  }

  function renderObjectiveOptions(q, selected, submitted) {
    let items = [];
    if (q.type === "judge") {
      items = [
        { value: "true", label: "正确", correct: q.answer === true },
        { value: "false", label: "错误", correct: q.answer === false }
      ];
    } else {
      items = q.options.map((text, index) => ({
        value: String(index),
        label: text,
        correct: q.type === "multiple" ? q.answer.includes(index) : q.answer === index
      }));
    }

    return `<div class="options">${items.map((item, index) => {
      let isSelected = false;
      if (q.type === "multiple") {
        isSelected = Array.isArray(selected) && selected.includes(Number(item.value));
      } else if (q.type === "judge") {
        isSelected = selected === (item.value === "true");
      } else {
        isSelected = Number(selected) === Number(item.value);
      }
      let cls = "option";
      if (isSelected) cls += " is-selected";
      if (submitted) {
        if (item.correct) cls += " is-correct";
        else if (isSelected) cls += " is-wrong";
        cls += " is-disabled";
      }
      const inputType = q.type === "multiple" ? "checkbox" : "radio";
      const inputName = `choice-${q.id}`;
      const displayLetter = q.type === "judge" ? (index === 0 ? "√" : "×") : letter(index);
      return `
        <label class="${cls}">
          <input type="${inputType}" name="${inputName}" value="${item.value}" data-choice="true" ${isSelected ? "checked" : ""} ${submitted ? "disabled" : ""}>
          <span class="option-letter">${displayLetter}</span>
          <span class="option-text">${esc(item.label)}</span>
        </label>
      `;
    }).join("")}</div>`;
  }

  function renderObjectiveFeedback(q, answer) {
    const correct = isCorrectObjective(q, answer);
    return `
      <div class="feedback ${correct ? "is-correct" : "is-wrong"}">
        <div class="feedback-title">${correct ? "回答正确" : "回答错误"}</div>
        <div class="feedback-answer">正确答案：${esc(correctAnswerText(q))}</div>
        ${q.type === "multiple" ? `<p class="question-tip">多选题按全部选对计分；少选、错选均不得分。</p>` : ""}
        <div class="explanation">${esc(q.explanation)}</div>
      </div>
    `;
  }

  function renderRevealControls(q, revealed, selfScore, context) {
    const rev = revealed || {};
    const scoreOptions = [];
    for (let i = 0; i <= q.score; i += 1) {
      const selected = selfScore !== undefined && selfScore !== null && Number(selfScore) === i ? " selected" : "";
      scoreOptions.push(`<option value="${i}"${selected}>${i} 分</option>`);
    }
    const unselected = selfScore === undefined || selfScore === null ? " selected" : "";
    const wrongLabel = state.wrongIds.has(q.id) ? "移出错题本" : "加入错题本";
    return `
      <div class="reveal-actions">
        <button class="btn btn-soft btn-small" type="button" data-action="toggle-reveal" data-field="reference" data-id="${esc(q.id)}" data-context="${context}">${rev.reference ? "隐藏参考答案" : "查看参考答案"}</button>
        <button class="btn btn-soft btn-small" type="button" data-action="toggle-reveal" data-field="rubric" data-id="${esc(q.id)}" data-context="${context}">${rev.rubric ? "隐藏评分要点" : "查看评分要点"}</button>
        <button class="btn btn-soft btn-small" type="button" data-action="toggle-reveal" data-field="explanation" data-id="${esc(q.id)}" data-context="${context}">${rev.explanation ? "隐藏解析" : "查看解析"}</button>
      </div>
      ${rev.reference ? `<div class="reveal-panel"><h4>参考答案</h4><div class="rich-text">${esc(q.reference)}</div></div>` : ""}
      ${rev.rubric ? `<div class="reveal-panel"><h4>评分要点</h4><ul class="rubric-list">${(q.rubric || []).map((item) => `<li><span>${esc(item.text)}</span><span class="rubric-points">${item.points} 分</span></li>`).join("")}</ul></div>` : ""}
      ${rev.explanation ? `<div class="reveal-panel"><h4>解析</h4><div class="rich-text">${esc(q.explanation)}</div></div>` : ""}
      <div class="self-score-row">
        <label for="score-${esc(q.id)}-${context}">自评得分</label>
        <select id="score-${esc(q.id)}-${context}" data-self-score="true" data-id="${esc(q.id)}" data-context="${context}">
          <option value=""${unselected}>未评分</option>
          ${scoreOptions.join("")}
        </select>
        <span>满分 ${q.score} 分</span>
        <button class="btn btn-outline btn-small" type="button" data-action="toggle-wrong" data-id="${esc(q.id)}">${wrongLabel}</button>
      </div>
    `;
  }

  function practiceObjectiveStats() {
    if (!state.practice) return { total: 0, answered: 0, correct: 0, wrong: 0, selfTotal: 0, selfMax: 0 };
    const questions = state.practice.questions;
    const objectives = questions.filter(isObjective);
    const subjectives = questions.filter(isSubjective);
    const answered = objectives.filter((q) => state.practice.submitted[q.id]);
    const correct = answered.filter((q) => isCorrectObjective(q, state.practice.answers[q.id])).length;
    const selfTotal = subjectives.reduce((sum, q) => sum + (Number(state.practice.selfScores[q.id]) || 0), 0);
    const selfMax = subjectives.reduce((sum, q) => sum + q.score, 0);
    return {
      total: questions.length,
      answered: answered.length,
      correct,
      wrong: answered.length - correct,
      selfTotal,
      selfMax
    };
  }

  function renderPracticeResult() {
    const stats = practiceObjectiveStats();
    const practice = state.practice;
    const wrongEmpty = practice.mode === "wrong" && state.wrongIds.size === 0;
    return `
      <div class="result-card">
        <h1 class="page-title">本轮练习完成</h1>
        <p class="page-subtitle">${esc(practice.title)} · 共 ${stats.total} 题</p>
        <div class="result-hero" style="margin-top:22px">
          <div class="result-score">
            <strong>${stats.correct}</strong>
            <span>客观题答对</span>
          </div>
          <div class="result-text">
            <h2>${stats.answered === 0 ? "先看解析，再继续练习。" : "继续巩固，把错题变成会做的题。"}</h2>
            <p>客观题已提交 ${stats.answered} 题，答对 ${stats.correct} 题，答错 ${stats.wrong} 题。${stats.selfMax > 0 ? `主观题自评 ${stats.selfTotal} / ${stats.selfMax} 分。` : ""}${wrongEmpty ? "错题本已经清空。" : ""}</p>
          </div>
        </div>
        <div class="result-breakdown">
          <div class="breakdown-card"><div class="breakdown-label">本轮题量</div><div class="breakdown-value">${stats.total} 题</div></div>
          <div class="breakdown-card"><div class="breakdown-label">客观题答对</div><div class="breakdown-value">${stats.correct} 题</div></div>
          <div class="breakdown-card"><div class="breakdown-label">错题本</div><div class="breakdown-value">${state.wrongIds.size} 题</div></div>
        </div>
        <div class="answer-actions">
          <button class="btn btn-primary" type="button" data-action="practice-restart">再练一次</button>
          <button class="btn btn-outline" type="button" data-action="practice-exit">返回练习设置</button>
          <button class="btn btn-outline" type="button" data-view="wrong">查看错题本</button>
        </div>
      </div>
    `;
  }

  function practiceSubmit() {
    if (!state.practice) return;
    const q = state.practice.questions[state.practice.index];
    if (!q || !isObjective(q)) return;
    const answer = state.practice.answers[q.id];
    if (!isAnswered(q, answer)) {
      toast("请先选择答案");
      return;
    }
    const correct = isCorrectObjective(q, answer);
    state.practice.submitted[q.id] = true;
    state.stats.objectiveAttempts += 1;
    if (correct) state.stats.objectiveCorrect += 1;
    if (correct) {
      if (state.practice.mode === "wrong") state.wrongIds.delete(q.id);
    } else {
      state.wrongIds.add(q.id);
    }
    saveStats();
    saveWrong();
    renderPreserveScroll();
  }

  function practiceNext() {
    if (!state.practice) return;
    if (state.practice.index >= state.practice.questions.length - 1) {
      state.practice.finished = true;
      render();
      scrollTop();
      return;
    }
    state.practice.index += 1;
    render();
    scrollTop();
  }

  function practicePrev() {
    if (!state.practice || state.practice.index <= 0) return;
    state.practice.index -= 1;
    render();
    scrollTop();
  }

  function examScores() {
    if (!state.exam) return { objectiveScore: 0, objectiveTotal: 0, subjectiveScore: 0, subjectiveTotal: 0, total: 0 };
    let objectiveScore = 0;
    let objectiveTotal = 0;
    let subjectiveScore = 0;
    let subjectiveTotal = 0;
    state.exam.questions.forEach((q) => {
      if (isObjective(q)) {
        objectiveTotal += q.score;
        if (isCorrectObjective(q, state.exam.answers[q.id])) objectiveScore += q.score;
      } else {
        subjectiveTotal += q.score;
        subjectiveScore += Number(state.exam.selfScores[q.id]) || 0;
      }
    });
    return {
      objectiveScore,
      objectiveTotal,
      subjectiveScore,
      subjectiveTotal,
      total: objectiveScore + subjectiveScore
    };
  }

  function recordExamResult() {
    if (!state.exam || !state.exam.submitted) return;
    const scores = examScores();
    state.stats.lastExam = {
      date: new Date().toISOString(),
      objective: scores.objectiveScore,
      subjective: scores.subjectiveScore,
      total: scores.total,
      objectiveTotal: scores.objectiveTotal,
      subjectiveTotal: scores.subjectiveTotal
    };
    saveStats();
  }

  function clearExamTimer() {
    if (examTimerId) {
      window.clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function startExamTimer() {
    clearExamTimer();
    examTimerId = window.setInterval(() => {
      const timer = document.getElementById("examTimer");
      if (timer && state.exam && !state.exam.submitted) {
        timer.textContent = formatElapsed(Date.now() - state.exam.startedAt);
      }
    }, 1000);
  }

  function countAnsweredExam() {
    if (!state.exam) return 0;
    return state.exam.questions.filter((q) => isAnswered(q, state.exam.answers[q.id])).length;
  }

  function startExam() {
    const selected = [];
    for (const type of TYPE_ORDER) {
      const need = Number((EXAM[type] || {}).count) || 0;
      const pool = QUESTIONS.filter((q) => q.type === type);
      if (pool.length < need) {
        toast(`${TYPE_FULL[type]}数量不足，无法组卷`);
        return;
      }
      selected.push(...shuffle(pool).slice(0, need));
    }
    state.exam = {
      questions: selected,
      index: 0,
      answers: {},
      selfScores: {},
      revealed: {},
      submitted: false,
      startedAt: Date.now(),
      submittedAt: null
    };
    state.view = "exam";
    startExamTimer();
    render();
    scrollTop();
  }

  function renderExamSetup() {
    const lastExam = state.stats.lastExam;
    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">模拟考试</h1>
          <p class="page-subtitle">39 题 / 100 分，按真实题型结构随机组卷。</p>
        </div>
      </div>
      <div class="panel setup-panel">
        <h2 class="panel-title">考试说明</h2>
        <p class="panel-desc">客观题（单选、多选、判断）提交后自动批改；综合题、应用题共 64 分，提交后对照参考答案与评分要点逐题自评。</p>
        ${renderBlueprint(true)}
        <ul class="note-list">
          <li>当前题库：单选 ${TYPE_COUNTS.single} 题、多选 ${TYPE_COUNTS.multiple} 题、判断 ${TYPE_COUNTS.judge} 题、综合 ${TYPE_COUNTS.comprehensive} 题、应用 ${TYPE_COUNTS.application} 题。</li>
          <li>多选题按全部选对得 2 分，少选、错选均不得分。</li>
          <li>考试过程中可以开关“答题卡”跳题；提交后不能修改答案。</li>
          <li>主观题不自动判分，未自评时按 0 分计入总分。</li>
        </ul>
        <div class="answer-actions">
          <button class="btn btn-primary" type="button" data-action="start-exam">开始模拟考试</button>
          ${lastExam ? `<span class="muted">上次模考：${lastExam.total} 分（${formatDate(lastExam.date)}）</span>` : ""}
        </div>
      </div>
    `;
  }

  function renderExam() {
    if (!state.exam) return renderExamSetup();
    if (!state.exam.submitted) return renderExamQuestion();
    return renderExamReview();
  }

  function renderExamQuestion() {
    const exam = state.exam;
    const q = exam.questions[exam.index];
    const total = exam.questions.length;
    const answer = exam.answers[q.id];
    const answeredCount = countAnsweredExam();
    const sheetButtons = exam.questions.map((item, index) => {
      const classes = ["answer-btn"];
      if (index === exam.index) classes.push("is-current");
      if (isAnswered(item, exam.answers[item.id])) classes.push("is-answered");
      return `<button class="${classes.join(" ")}" type="button" data-action="exam-jump" data-index="${index}" aria-label="跳到第 ${index + 1} 题">${index + 1}</button>`;
    }).join("");

    let body = "";
    if (isObjective(q)) {
      body = `${renderObjectiveOptions(q, answer, false)}`;
    } else {
      body = `
        <div class="subjective-box">
          <label class="field-label" for="exam-answer-${esc(q.id)}">你的答案</label>
          <textarea id="exam-answer-${esc(q.id)}" data-subjective-answer data-id="${esc(q.id)}" data-context="exam" placeholder="写出你的答案；提交后可查看参考答案并自评……">${esc(answer || "")}</textarea>
        </div>
        <p class="question-tip">考试中不显示答案；提交后进入逐题自评。</p>
      `;
    }

    return `
      <div class="quiz-shell">
        <div class="exam-topbar">
          <div>
            <h1 class="page-title">模拟考试</h1>
            <div class="exam-status">
              <span>第 <strong>${exam.index + 1}</strong> / ${total} 题</span>
              <span>已答 <strong id="examAnswered">${answeredCount}</strong> / ${total}</span>
              <span class="exam-timer">用时 <span id="examTimer">${formatElapsed(Date.now() - exam.startedAt)}</span></span>
            </div>
          </div>
          <button class="btn btn-primary btn-small" type="button" data-action="submit-exam">提交试卷</button>
        </div>
        <details class="answer-sheet">
          <summary>答题卡（已答 <span id="examAnsweredSummary">${answeredCount}</span> / ${total}）</summary>
          <div class="answer-grid">${sheetButtons}</div>
        </details>
        <div class="progress-track"><div class="progress-bar" style="width:${Math.round(((exam.index + 1) / total) * 100)}%"></div></div>
        <div class="question-card" data-question-id="${esc(q.id)}" data-question-type="${esc(q.type)}" data-context="exam">
          <div class="question-meta">${renderBadge(q.type)}${renderModuleBadge(q)}</div>
          <div class="question-stem">${esc(q.stem)}</div>
          ${renderQuestionTip(q)}
          ${body}
        </div>
        <div class="bottom-nav">
          <button class="btn btn-outline" type="button" data-action="exam-prev" ${exam.index === 0 ? "disabled" : ""}>上一题</button>
          ${exam.index === total - 1
            ? `<button class="btn btn-primary" type="button" data-action="submit-exam">提交试卷</button>`
            : `<button class="btn btn-primary" type="button" data-action="exam-next">下一题</button>`}
        </div>
      </div>
    `;
  }

  function renderExamReview() {
    const exam = state.exam;
    const scores = examScores();
    const items = exam.questions.map((q, index) => {
      const answer = exam.answers[q.id];
      let resultBadge = "";
      let answerBlock = "";
      if (isObjective(q)) {
        const correct = isCorrectObjective(q, answer);
        resultBadge = `<span class="review-result ${correct ? "correct" : "wrong"}">${correct ? "正确" : "错误"} · ${correct ? q.score : 0}/${q.score} 分</span>`;
        answerBlock = `
          <div class="review-answer"><strong>你的答案：</strong>${esc(userAnswerText(q, answer))}</div>
          <div class="review-answer"><strong>正确答案：</strong>${esc(correctAnswerText(q))}</div>
          <div class="explanation">${esc(q.explanation)}</div>
        `;
      } else {
        const revealed = exam.revealed[q.id] || {};
        const selfScore = exam.selfScores[q.id];
        resultBadge = `<span class="review-result pending">主观题 · ${selfScore === undefined || selfScore === null ? "待自评" : `已自评 ${selfScore}/${q.score}`}</span>`;
        answerBlock = `
          <div class="review-answer"><strong>你的作答：</strong>${answer && String(answer).trim() ? esc(answer) : "未作答"}</div>
          ${renderRevealControls(q, revealed, selfScore, "exam")}
        `;
      }
      return `
        <article class="review-item">
          <div class="review-head">
            <div class="question-meta"><span class="review-number">第 ${index + 1} 题</span>${renderBadge(q.type)}${renderModuleBadge(q)}</div>
            ${resultBadge}
          </div>
          <div class="review-stem">${esc(q.stem)}</div>
          ${answerBlock}
        </article>
      `;
    }).join("");

    return `
      <div class="quiz-shell">
        <div class="result-card">
          <div class="result-hero">
            <div class="result-score"><strong>${scores.total}</strong><span>总分 / 100</span></div>
            <div class="result-text">
              <h2>模考已提交</h2>
              <p>客观题已自动批改；主观题请在下方逐题对照参考答案和评分要点自评。总分 = 客观题得分 + 主观题自评得分。</p>
            </div>
          </div>
          <div class="result-breakdown">
            <div class="breakdown-card"><div class="breakdown-label">客观题（自动批改）</div><div class="breakdown-value">${scores.objectiveScore} / ${scores.objectiveTotal}</div></div>
            <div class="breakdown-card"><div class="breakdown-label">主观题（自评）</div><div class="breakdown-value">${scores.subjectiveScore} / ${scores.subjectiveTotal}</div></div>
            <div class="breakdown-card"><div class="breakdown-label">总分</div><div class="breakdown-value">${scores.total} / 100</div></div>
          </div>
          <div class="answer-actions">
            <button class="btn btn-primary" type="button" data-action="retry-exam">重新考试</button>
            <button class="btn btn-outline" type="button" data-view="home">返回首页</button>
            <button class="btn btn-outline" type="button" data-view="wrong">查看错题本</button>
          </div>
        </div>
        <div class="review-list">${items}</div>
      </div>
    `;
  }

  function countUnansweredExam() {
    if (!state.exam) return 0;
    return state.exam.questions.filter((q) => !isAnswered(q, state.exam.answers[q.id])).length;
  }

  function submitExam() {
    if (!state.exam || state.exam.submitted) return;
    const unanswered = countUnansweredExam();
    const message = unanswered > 0
      ? `还有 ${unanswered} 题未作答，确定提交吗？`
      : "确定提交试卷吗？提交后不能修改答案。";
    if (!window.confirm(message)) return;
    state.exam.submitted = true;
    state.exam.submittedAt = Date.now();
    clearExamTimer();
    let objectiveAttempts = 0;
    let objectiveCorrect = 0;
    state.exam.questions.forEach((q) => {
      if (!isObjective(q)) return;
      objectiveAttempts += 1;
      if (isCorrectObjective(q, state.exam.answers[q.id])) {
        objectiveCorrect += 1;
      } else if (isAnswered(q, state.exam.answers[q.id])) {
        state.wrongIds.add(q.id);
      }
    });
    state.stats.objectiveAttempts += objectiveAttempts;
    state.stats.objectiveCorrect += objectiveCorrect;
    saveWrong();
    saveStats();
    recordExamResult();
    render();
    scrollTop();
  }

  function renderWrongBook() {
    if (state.wrongIds.size === 0) {
      return `
        <div class="empty-state">
          <div class="empty-icon">✓</div>
          <h2>错题本是空的</h2>
          <p>做错的客观题会自动出现在这里；主观题也可以在自评时手动加入。先去练几题吧。</p>
          <div class="empty-actions">
            <button class="btn btn-primary" type="button" data-view="practice">去章节练习</button>
          </div>
        </div>
      `;
    }
    const list = QUESTIONS.filter((q) => state.wrongIds.has(q.id));
    const items = list.map((q) => `
      <div class="wrong-item">
        <div class="wrong-item-main">
          <div class="question-meta">${renderBadge(q.type)}${renderModuleBadge(q)}</div>
          <div class="wrong-stem">${esc(q.stem)}</div>
        </div>
        <div class="wrong-actions">
          <button class="btn btn-outline btn-small" type="button" data-action="remove-wrong" data-id="${esc(q.id)}">移出</button>
        </div>
      </div>
    `).join("");
    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">错题本</h1>
          <p class="page-subtitle">共 ${state.wrongIds.size} 道错题；客观题重做正确会自动移出，主观题可手动移出。</p>
        </div>
        <div class="answer-actions">
          <button class="btn btn-primary" type="button" data-action="start-wrong">开始重做错题</button>
          <button class="btn btn-outline btn-small" type="button" data-action="clear-wrong">清空错题本</button>
        </div>
      </div>
      <div class="wrong-list">${items}</div>
    `;
  }

  function handleToggleReveal(button) {
    const context = button.dataset.context;
    const id = button.dataset.id;
    const field = button.dataset.field;
    const store = context === "practice" ? state.practice : state.exam;
    if (!store) return;
    if (!store.revealed[id]) store.revealed[id] = {};
    store.revealed[id][field] = !store.revealed[id][field];
    renderPreserveScroll();
  }

  function handleToggleWrong(button) {
    const id = button.dataset.id;
    if (state.wrongIds.has(id)) {
      state.wrongIds.delete(id);
      toast("已移出错题本");
    } else {
      state.wrongIds.add(id);
      toast("已加入错题本");
    }
    saveWrong();
    renderPreserveScroll();
  }

  function handlePracticeExit() {
    if (state.practice && !state.practice.finished) {
      if (!window.confirm("确定退出当前练习吗？当前练习进度不会保留。")) return;
    }
    state.practice = null;
    state.view = "practice";
    render();
    scrollTop();
  }

  function handleAction(action, element) {
    switch (action) {
      case "go-exam": {
        if (state.exam && !state.exam.submitted) {
          state.view = "exam";
          render();
          scrollTop();
        } else {
          state.exam = null;
          clearExamTimer();
          state.view = "exam";
          render();
          scrollTop();
        }
        break;
      }
      case "start-exam":
        startExam();
        break;
      case "practice-module": {
        const id = element.dataset.module;
        startPractice({
          mode: "practice",
          title: moduleName(id),
          moduleId: id,
          type: "all"
        });
        break;
      }
      case "start-practice":
        startPractice({
          mode: "practice",
          title: "章节练习",
          moduleId: state.practiceSetup.moduleId,
          type: state.practiceSetup.type
        });
        break;
      case "practice-exit":
        handlePracticeExit();
        break;
      case "practice-submit":
        practiceSubmit();
        break;
      case "practice-next":
        practiceNext();
        break;
      case "practice-prev":
        practicePrev();
        break;
      case "practice-restart": {
        if (state.practice && state.practice.config) {
          startPractice(state.practice.config);
        }
        break;
      }
      case "toggle-reveal":
        handleToggleReveal(element);
        break;
      case "toggle-wrong":
        handleToggleWrong(element);
        break;
      case "start-wrong":
        startPractice({
          mode: "wrong",
          title: "错题重做",
          ids: Array.from(state.wrongIds)
        });
        break;
      case "clear-wrong":
        if (state.wrongIds.size === 0) {
          toast("错题本已经是空的");
          break;
        }
        if (window.confirm("确定清空错题本吗？")) {
          state.wrongIds.clear();
          saveWrong();
          render();
          toast("错题本已清空");
        }
        break;
      case "remove-wrong": {
        const id = element.dataset.id;
        state.wrongIds.delete(id);
        saveWrong();
        render();
        toast("已移出错题本");
        break;
      }
      case "submit-exam":
        submitExam();
        break;
      case "exam-jump": {
        if (!state.exam || state.exam.submitted) break;
        const index = Number(element.dataset.index);
        if (Number.isInteger(index) && index >= 0 && index < state.exam.questions.length) {
          state.exam.index = index;
          render();
          scrollTop();
        }
        break;
      }
      case "exam-prev": {
        if (!state.exam || state.exam.submitted) break;
        if (state.exam.index > 0) {
          state.exam.index -= 1;
          render();
          scrollTop();
        }
        break;
      }
      case "exam-next": {
        if (!state.exam || state.exam.submitted) break;
        if (state.exam.index < state.exam.questions.length - 1) {
          state.exam.index += 1;
          render();
          scrollTop();
        }
        break;
      }
      case "retry-exam":
        state.exam = null;
        clearExamTimer();
        state.view = "exam";
        render();
        scrollTop();
        break;
      case "clear-data":
        if (window.confirm("确定清空错题本、练习统计和上次模考记录吗？")) {
          state.wrongIds.clear();
          state.stats = { objectiveAttempts: 0, objectiveCorrect: 0, lastExam: null };
          saveWrong();
          saveStats();
          render();
          toast("本机学习记录已清空");
        }
        break;
      default:
        break;
    }
  }

  document.addEventListener("click", (event) => {
    const nav = event.target.closest("[data-view]");
    if (nav) {
      event.preventDefault();
      navigate(nav.dataset.view);
      return;
    }
    const brand = event.target.closest("[data-nav]");
    if (brand) {
      event.preventDefault();
      navigate(brand.dataset.nav);
      return;
    }
    const actionEl = event.target.closest("[data-action]");
    if (!actionEl) return;
    handleAction(actionEl.dataset.action, actionEl);
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches("[data-setup]")) {
      const key = target.dataset.setup;
      if (key === "moduleId" || key === "type") {
        state.practiceSetup[key] = target.value;
        render();
      }
      return;
    }

    if (target.matches("[data-self-score]")) {
      const context = target.dataset.context;
      const id = target.dataset.id;
      const store = context === "practice" ? state.practice : state.exam;
      if (!store) return;
      if (target.value === "") {
        delete store.selfScores[id];
      } else {
        store.selfScores[id] = Number(target.value);
      }
      if (context === "exam") recordExamResult();
      renderPreserveScroll();
      return;
    }

    if (target.matches("[data-choice]")) {
      handleChoiceChange(target);
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLTextAreaElement)) return;
    if (!target.matches("[data-subjective-answer]")) return;
    const context = target.dataset.context;
    const id = target.dataset.id;
    const store = context === "practice" ? state.practice : state.exam;
    if (!store) return;
    store.answers[id] = target.value;
    if (context === "exam") updateExamAnswerSheet(id);
  });

  function handleChoiceChange(input) {
    const card = input.closest(".question-card");
    if (!card) return;
    const id = card.dataset.questionId;
    const type = card.dataset.questionType;
    const context = card.dataset.context;
    const store = context === "practice" ? state.practice : state.exam;
    if (!store || !id) return;
    if (type === "multiple") {
      const checked = Array.from(card.querySelectorAll("input[data-choice]:checked"))
        .map((el) => Number(el.value))
        .sort((a, b) => a - b);
      store.answers[id] = checked;
    } else if (type === "judge") {
      store.answers[id] = input.value === "true";
    } else {
      store.answers[id] = Number(input.value);
    }

    const labels = card.querySelectorAll(".option");
    if (type === "multiple") {
      const label = input.closest(".option");
      if (label) label.classList.toggle("is-selected", input.checked);
    } else {
      labels.forEach((label) => label.classList.remove("is-selected"));
      const label = input.closest(".option");
      if (label) label.classList.add("is-selected");
    }

    if (context === "exam") updateExamAnswerSheet(id);
  }

  function updateExamAnswerSheet(id) {
    if (!state.exam) return;
    const q = QUESTION_BY_ID.get(id);
    if (!q) return;
    const index = state.exam.questions.findIndex((item) => item.id === id);
    if (index < 0) return;
    const button = document.querySelector(`.answer-btn[data-index="${index}"]`);
    if (button) {
      const answered = isAnswered(q, state.exam.answers[id]);
      button.classList.toggle("is-answered", answered);
    }
    const count = countAnsweredExam();
    const topCount = document.getElementById("examAnswered");
    const summaryCount = document.getElementById("examAnsweredSummary");
    if (topCount) topCount.textContent = String(count);
    if (summaryCount) summaryCount.textContent = String(count);
  }

  // 简单处理浏览器后退/刷新前未提交的模拟考试。
  window.addEventListener("beforeunload", (event) => {
    if (state.exam && !state.exam.submitted) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  render();
})();
