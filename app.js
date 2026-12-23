/* ==========================================================================
   App Logic — ระบบฝึกทำข้อสอบอัตนัย (ผู้ช่วยนักวิชาการคอมพิวเตอร์)
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'mtp_comp_exam_v1';
  const THEME_KEY = 'mtp_comp_theme';

  const QUESTIONS = window.EXAM_QUESTIONS || [];
  const CATEGORIES = window.EXAM_CATEGORIES || [];
  const CHEAT_SHEETS = window.CHEAT_SHEETS || [];

  // Default persistent state
  let state = {
    currentQuestionId: QUESTIONS[0] ? QUESTIONS[0].id : 1,
    answers: {},      // { [qId]: { text: string, checked: boolean, rubric: { [rId]: boolean }, score: number, updatedAt: number } }
    bookmarks: {},    // { [qId]: boolean }
    categoryFilter: 'all',
    statusFilter: 'all',
    view: 'practice'
  };

  // Ephemeral mock exam session
  let mockSession = null;
  let mockTimerInterval = null;
  let activeCheatTab = CHEAT_SHEETS[0] ? CHEAT_SHEETS[0].id : '';
  let toastTimer = null;

  // SQL Lab state
  let sqlDb = null;
  let sqlInitialized = false;
  let sqlHistory = [];
  let sqlLastResult = null;
  let sqlPassedChallenges = {};
  let sqlActiveLiveTable = 'citizens';

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  // -------------------- Persistence --------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.answers = parsed.answers || {};
        state.bookmarks = parsed.bookmarks || {};
        if (parsed.currentQuestionId && QUESTIONS.some((q) => q.id === parsed.currentQuestionId)) {
          state.currentQuestionId = parsed.currentQuestionId;
        }
      }
    } catch (e) {
      console.warn('Could not load saved state:', e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentQuestionId: state.currentQuestionId,
          answers: state.answers,
          bookmarks: state.bookmarks
        })
      );
    } catch (e) {
      console.warn('Could not save state:', e);
    }
  }

  function getAnswerRecord(qId) {
    if (!state.answers[qId]) {
      state.answers[qId] = {
        text: '',
        checked: false,
        rubric: {},
        score: 0,
        updatedAt: null
      };
    }
    return state.answers[qId];
  }

  // -------------------- Text Matching & Scoring --------------------
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function evaluateKeywords(question, answerText) {
    const norm = ' ' + normalizeText(answerText) + ' ';
    const results = question.keywords.map((kw) => {
      const found = kw.patterns.some((pat) => {
        const normPat = normalizeText(pat);
        return normPat && norm.includes(normPat);
      });
      return { label: kw.label, found };
    });
    const foundCount = results.filter((r) => r.found).length;
    const coverage = results.length ? Math.round((foundCount / results.length) * 100) : 0;
    return { results, foundCount, total: results.length, coverage };
  }

  function autoDetectRubric(question, answerText) {
    const norm = ' ' + normalizeText(answerText) + ' ';
    const rubricMap = {};
    question.rubric.forEach((item) => {
      if (!answerText.trim()) {
        rubricMap[item.id] = false;
        return;
      }
      const patterns = item.autoPatterns || [];
      // Mark checked if at least half of autoPatterns appear (minimum 1)
      const hits = patterns.filter((p) => norm.includes(normalizeText(p))).length;
      const needed = patterns.length <= 1 ? 1 : Math.ceil(patterns.length * 0.5);
      rubricMap[item.id] = hits >= needed;
    });
    return rubricMap;
  }

  function computeRubricScore(question, rubricMap) {
    let total = 0;
    question.rubric.forEach((item) => {
      if (rubricMap && rubricMap[item.id]) {
        total += item.points;
      }
    });
    return Math.round(total * 10) / 10;
  }

  function formatScore(val) {
    return Number.isInteger(val) ? String(val) : val.toFixed(1);
  }

  // -------------------- Toast --------------------
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // -------------------- Theme --------------------
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    updateThemeIcon();
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(THEME_KEY, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(THEME_KEY, 'dark');
    }
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('sunIcon').style.display = isDark ? 'block' : 'none';
    $('moonIcon').style.display = isDark ? 'none' : 'block';
  }

  // -------------------- View Switching --------------------
  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    $('practiceView').classList.toggle('active', viewName === 'practice');
    $('sqllabView').classList.toggle('active', viewName === 'sqllab');
    $('mockView').classList.toggle('active', viewName === 'mock');
    $('analyticsView').classList.toggle('active', viewName === 'analytics');

    const mainLayout = document.querySelector('.main-layout');
    mainLayout.classList.toggle('no-sidebar', viewName !== 'practice');
    mainLayout.classList.toggle('sqllab-wide', viewName === 'sqllab');
    closeMobileSidebar();
    window.scrollTo({ top: 0 });

    if (viewName === 'analytics') {
      renderAnalytics();
    } else if (viewName === 'sqllab') {
      initSqlLabIfNeeded();
    } else if (viewName === 'practice') {
      renderSidebar();
      renderCurrentQuestion();
    }
  }

  // -------------------- Sidebar & Filtering --------------------
  function getCategoryName(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found.name : catId;
  }

  function populateCategoryDropdown() {
    const select = $('categoryFilter');
    select.innerHTML = `<option value="all">ทุกหมวดหมู่ (${QUESTIONS.length} ข้อ)</option>`;
    CATEGORIES.forEach((cat) => {
      const count = QUESTIONS.filter((q) => q.category === cat.id).length;
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = `${cat.name} (${count} ข้อ)`;
      select.appendChild(opt);
    });
  }

  function getFilteredQuestions() {
    return QUESTIONS.filter((q) => {
      if (state.categoryFilter !== 'all' && q.category !== state.categoryFilter) {
        return false;
      }
      const rec = state.answers[q.id];
      const isChecked = rec && rec.checked;
      if (state.statusFilter === 'unanswered' && isChecked) return false;
      if (state.statusFilter === 'bookmarked' && !state.bookmarks[q.id]) return false;
      if (state.statusFilter === 'needs-review') {
        if (!isChecked) return false;
        const pct = (rec.score / q.points) * 100;
        if (pct >= 70) return false;
      }
      return true;
    });
  }

  function renderProgressSummary() {
    const checkedEntries = QUESTIONS.filter((q) => state.answers[q.id] && state.answers[q.id].checked);
    const completed = checkedEntries.length;
    const total = QUESTIONS.length;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    $('overallProgressText').textContent = `${completed} / ${total} ข้อ`;
    $('overallProgressFill').style.width = `${pct}%`;

    if (completed > 0) {
      const sumPct = checkedEntries.reduce((acc, q) => {
        return acc + (state.answers[q.id].score / q.points) * 100;
      }, 0);
      $('avgScoreText').textContent = `คะแนนเฉลี่ย: ${Math.round(sumPct / completed)}%`;
    } else {
      $('avgScoreText').textContent = 'คะแนนเฉลี่ย: -';
    }

    const bmCount = Object.values(state.bookmarks).filter(Boolean).length;
    $('bookmarkedCountText').textContent = `บุ๊กมาร์ก: ${bmCount}`;
  }

  function renderSidebar() {
    renderProgressSummary();
    const listEl = $('questionList');
    const filtered = getFilteredQuestions();
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">ไม่พบข้อสอบที่ตรงกับตัวกรอง</div>`;
      return;
    }

    filtered.forEach((q) => {
      const rec = state.answers[q.id];
      const isChecked = rec && rec.checked;
      const isBookmarked = !!state.bookmarks[q.id];

      const btn = document.createElement('button');
      btn.className = 'q-list-item';
      if (q.id === state.currentQuestionId) btn.classList.add('active');
      if (isChecked) btn.classList.add('answered');

      btn.innerHTML = `
        <span class="q-list-num">${q.id}</span>
        <span class="q-list-info">
          <span class="q-list-title">${escapeHtml(q.title)}</span>
          <span class="q-list-meta">
            <span>${escapeHtml(q.type)}</span>
            ${isChecked ? `<span class="q-list-score">• ${formatScore(rec.score)}/${q.points}</span>` : ''}
            ${isBookmarked ? `<span class="q-list-bookmark">★</span>` : ''}
          </span>
        </span>
      `;
      btn.addEventListener('click', () => {
        state.currentQuestionId = q.id;
        saveState();
        renderSidebar();
        renderCurrentQuestion();
        closeMobileSidebar();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      listEl.appendChild(btn);
    });
  }

  // -------------------- Practice View --------------------
  function getCurrentQuestion() {
    return QUESTIONS.find((q) => q.id === state.currentQuestionId) || QUESTIONS[0];
  }

  function renderCurrentQuestion() {
    const q = getCurrentQuestion();
    if (!q) return;

    const rec = getAnswerRecord(q.id);
    const isBookmarked = !!state.bookmarks[q.id];

    $('qPartBadge').textContent = q.part;
    $('qCategoryBadge').textContent = getCategoryName(q.category);
    $('qTypeBadge').textContent = q.type;
    const diffEl = $('qDifficultyBadge');
    diffEl.textContent = q.difficulty;
    diffEl.classList.toggle('hard', q.difficulty.includes('ออกสอบบ่อย'));

    $('qNumberLabel').textContent = `ข้อที่ ${q.id} จาก ${QUESTIONS.length}`;
    $('qPointsLabel').textContent = `คะแนนเต็ม ${q.points} คะแนน`;
    $('qTitle').textContent = q.title;

    const ctxEl = $('qContextBox');
    if (q.contextHtml) {
      ctxEl.innerHTML = q.contextHtml;
      ctxEl.style.display = 'block';
    } else {
      ctxEl.style.display = 'none';
    }

    // Hint reset
    $('hintBox').innerHTML = `<strong>แนวทางการตอบ:</strong> ${q.hint}`;
    $('hintBox').style.display = 'none';

    // Bookmark
    const bmBtn = $('bookmarkBtn');
    bmBtn.classList.toggle('active', isBookmarked);
    bmBtn.querySelector('span').textContent = isBookmarked ? 'บุ๊กมาร์กแล้ว' : 'บุ๊กมาร์ก';

    // Editor
    const textarea = $('answerInput');
    textarea.value = rec.text || '';
    const monoToggle = $('monoToggle');
    monoToggle.checked = !!q.isCodeDefault;
    textarea.classList.toggle('mono', !!q.isCodeDefault);
    $('openInSqlLabBtn').style.display = q.type.includes('SQL') ? 'inline-flex' : 'none';
    updateCharCount();
    $('saveStatus').textContent = rec.updatedAt ? 'บันทึกแล้ว' : 'บันทึกอัตโนมัติ';

    // Feedback panel
    if (rec.checked) {
      renderFeedbackPanel(q, rec);
    } else {
      $('feedbackPanel').style.display = 'none';
    }

    // Prev / Next buttons based on filtered list (or full list if current not in filter)
    const filtered = getFilteredQuestions();
    const listToUse = filtered.some((item) => item.id === q.id) ? filtered : QUESTIONS;
    const idx = listToUse.findIndex((item) => item.id === q.id);
    $('prevQuestionBtn').disabled = idx <= 0;
    $('nextQuestionBtn').disabled = idx >= listToUse.length - 1;
    $('navPositionText').textContent = `ข้อที่ ${idx + 1} / ${listToUse.length}`;
  }

  function updateCharCount() {
    const val = $('answerInput').value;
    const chars = val.trim().length;
    const lines = val.trim() ? val.trim().split(/\n+/).length : 0;
    $('charCount').textContent = `${chars} ตัวอักษร • ${lines} บรรทัด`;
  }

  function renderFeedbackPanel(q, rec) {
    const panel = $('feedbackPanel');
    panel.style.display = 'block';

    // 1. Keyword evaluation
    const kwEval = evaluateKeywords(q, rec.text);
    $('keywordCoverageBadge').textContent = `พบ ${kwEval.foundCount}/${kwEval.total} คำสำคัญ (${kwEval.coverage}%)`;
    const chipsEl = $('keywordChips');
    chipsEl.innerHTML = '';
    kwEval.results.forEach((item) => {
      const chip = document.createElement('span');
      chip.className = `kw-chip ${item.found ? 'found' : 'missing'}`;
      chip.textContent = `${item.found ? '✓' : '○'} ${item.label}`;
      chipsEl.appendChild(chip);
    });

    // 2. Rubric checklist
    const rubricEl = $('rubricList');
    rubricEl.innerHTML = '';
    q.rubric.forEach((r) => {
      const checked = !!(rec.rubric && rec.rubric[r.id]);
      const label = document.createElement('label');
      label.className = 'rubric-item';
      label.innerHTML = `
        <input type="checkbox" ${checked ? 'checked' : ''} data-rubric-id="${r.id}" />
        <span class="rubric-item-text">${escapeHtml(r.text)}</span>
        <span class="rubric-item-pts">+${formatScore(r.points)} คะแนน</span>
      `;
      label.querySelector('input').addEventListener('change', (e) => {
        rec.rubric[r.id] = e.target.checked;
        rec.score = computeRubricScore(q, rec.rubric);
        $('questionScoreDisplay').textContent = `${formatScore(rec.score)} / ${q.points}`;
        saveState();
        renderSidebar();
      });
      rubricEl.appendChild(label);
    });

    $('questionScoreDisplay').textContent = `${formatScore(rec.score)} / ${q.points}`;

    // 3. Model Answer & Pro Tip
    $('modelAnswerContent').innerHTML = q.modelAnswerHtml;
    $('proTipText').textContent = q.proTip;
  }

  function handleCheckAnswer() {
    const q = getCurrentQuestion();
    const rec = getAnswerRecord(q.id);
    rec.text = $('answerInput').value;
    rec.updatedAt = Date.now();
    rec.checked = true;
    rec.rubric = autoDetectRubric(q, rec.text);
    rec.score = computeRubricScore(q, rec.rubric);

    saveState();
    renderFeedbackPanel(q, rec);
    renderSidebar();

    $('feedbackPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('ตรวจคำสำคัญเบื้องต้นแล้ว — คุณสามารถติ๊กปรับเกณฑ์คะแนนได้');
  }

  function navigateQuestion(delta) {
    const q = getCurrentQuestion();
    const filtered = getFilteredQuestions();
    const listToUse = filtered.some((item) => item.id === q.id) ? filtered : QUESTIONS;
    const idx = listToUse.findIndex((item) => item.id === q.id);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < listToUse.length) {
      state.currentQuestionId = listToUse[nextIdx].id;
      saveState();
      renderSidebar();
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // -------------------- Mock Exam Mode --------------------
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickMockQuestions(count, focus) {
    let pool = QUESTIONS.slice();
    if (focus === 'part1') {
      pool = QUESTIONS.filter((q) => q.part === 'ส่วนที่ 1');
      return shuffle(pool).slice(0, Math.min(count, pool.length));
    }
    if (focus === 'part2') {
      pool = QUESTIONS.filter((q) => q.part === 'ส่วนที่ 2');
      return shuffle(pool).slice(0, Math.min(count, pool.length));
    }
    // Balanced: ~60% part 1, ~40% part 2
    const p1 = shuffle(QUESTIONS.filter((q) => q.part === 'ส่วนที่ 1'));
    const p2 = shuffle(QUESTIONS.filter((q) => q.part === 'ส่วนที่ 2'));
    const p2Target = Math.max(1, Math.round(count * 0.4));
    const p1Target = count - p2Target;
    return shuffle(p1.slice(0, p1Target).concat(p2.slice(0, p2Target)));
  }

  function startMockExam() {
    const count = parseInt($('mockCountSelect').value, 10) || 6;
    const focus = $('mockFocusSelect').value || 'balanced';
    const minutesMap = { 4: 30, 6: 60, 10: 90 };
    const totalSeconds = (minutesMap[count] || 60) * 60;

    const selected = pickMockQuestions(count, focus);
    mockSession = {
      questions: selected,
      answers: {},
      rubrics: {},
      scores: {},
      totalSeconds,
      remainingSeconds: totalSeconds,
      startedAt: Date.now()
    };

    $('mockSetupCard').style.display = 'none';
    $('mockResultArea').style.display = 'none';
    $('mockActiveArea').style.display = 'block';

    renderMockActiveQuestions();
    updateMockTimerUI();
    clearInterval(mockTimerInterval);
    mockTimerInterval = setInterval(() => {
      if (!mockSession) return;
      mockSession.remainingSeconds -= 1;
      updateMockTimerUI();
      if (mockSession.remainingSeconds <= 0) {
        clearInterval(mockTimerInterval);
        showToast('หมดเวลาสอบแล้ว! ระบบกำลังส่งกระดาษคำตอบ');
        submitMockExam(true);
      }
    }, 1000);
  }

  function updateMockTimerUI() {
    if (!mockSession) return;
    const sec = Math.max(0, mockSession.remainingSeconds);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    const timerEl = $('mockTimer');
    timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    timerEl.classList.toggle('warning', sec <= 300);
  }

  function renderMockActiveQuestions() {
    const container = $('mockQuestionsContainer');
    container.innerHTML = '';

    const updateAnsweredCounter = () => {
      const answered = mockSession.questions.filter((q) => (mockSession.answers[q.id] || '').trim().length > 0).length;
      $('mockAnsweredCount').textContent = `ตอบแล้ว ${answered} / ${mockSession.questions.length} ข้อ`;
    };

    mockSession.questions.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="q-header">
          <div class="q-badges">
            <span class="badge badge-part">${escapeHtml(q.part)}</span>
            <span class="badge badge-cat">${escapeHtml(getCategoryName(q.category))}</span>
            <span class="badge badge-type">${escapeHtml(q.type)}</span>
          </div>
          <span class="q-points">${q.points} คะแนน</span>
        </div>
        <div class="q-number-row">
          <span class="q-number">ข้อสอบจำลองข้อที่ ${idx + 1}</span>
        </div>
        <h3 class="q-title" style="font-size:18px">${escapeHtml(q.title)}</h3>
        ${q.contextHtml ? `<div class="q-context">${q.contextHtml}</div>` : ''}
        <textarea
          class="answer-textarea ${q.isCodeDefault ? 'mono' : ''}"
          rows="7"
          placeholder="พิมพ์คำตอบข้อที่ ${idx + 1} ที่นี่..."
          data-mock-qid="${q.id}"
        ></textarea>
      `;
      const ta = card.querySelector('textarea');
      ta.addEventListener('input', () => {
        mockSession.answers[q.id] = ta.value;
        updateAnsweredCounter();
      });
      container.appendChild(card);
    });

    updateAnsweredCounter();
  }

  function submitMockExam(force) {
    if (!mockSession) return;
    if (!force && !confirm('ยืนยันการส่งกระดาษคำตอบข้อสอบจำลองเพื่อตรวจเฉลย?')) {
      return;
    }

    clearInterval(mockTimerInterval);
    const usedSec = mockSession.totalSeconds - mockSession.remainingSeconds;
    const usedMin = Math.floor(usedSec / 60);
    const usedRemSec = usedSec % 60;

    // Auto-evaluate each question
    mockSession.questions.forEach((q) => {
      const txt = mockSession.answers[q.id] || '';
      const rubricMap = autoDetectRubric(q, txt);
      mockSession.rubrics[q.id] = rubricMap;
      mockSession.scores[q.id] = computeRubricScore(q, rubricMap);
    });

    $('mockActiveArea').style.display = 'none';
    $('mockResultArea').style.display = 'block';
    $('mockTimeUsedText').textContent = `เวลาที่ใช้ไป: ${usedMin} นาที ${usedRemSec} วินาที`;

    renderMockReview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateMockTotalScoreUI() {
    if (!mockSession) return;
    const maxScore = mockSession.questions.reduce((acc, q) => acc + q.points, 0);
    const earned = mockSession.questions.reduce((acc, q) => acc + (mockSession.scores[q.id] || 0), 0);
    const pct = maxScore ? Math.round((earned / maxScore) * 100) : 0;
    $('mockTotalScore').textContent = `${formatScore(earned)} / ${maxScore}`;
    $('mockPercentText').textContent = `คิดเป็น ${pct}% ${pct >= 80 ? '— ยอดเยี่ยม พร้อมสอบ!' : pct >= 60 ? '— ผ่านเกณฑ์พื้นฐาน แนะนำทบทวนเพิ่ม' : '— ควรทบทวนเนื้อหาและฝึกเขียนเพิ่ม'}`;
  }

  function renderMockReview() {
    updateMockTotalScoreUI();
    const container = $('mockReviewContainer');
    container.innerHTML = '';

    mockSession.questions.forEach((q, idx) => {
      const userText = mockSession.answers[q.id] || '';
      const kwEval = evaluateKeywords(q, userText);
      const rubricMap = mockSession.rubrics[q.id] || {};

      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="feedback-header" style="margin-bottom:12px">
          <div>
            <span class="q-number">ข้อที่ ${idx + 1} • ${escapeHtml(getCategoryName(q.category))}</span>
            <h3 style="font-size:17px;margin-top:4px">${escapeHtml(q.title)}</h3>
          </div>
          <div class="score-pill-box">
            <span class="score-pill-label">คะแนนข้อนี้</span>
            <strong class="score-pill-value" data-mock-score="${q.id}">${formatScore(mockSession.scores[q.id])} / ${q.points}</strong>
          </div>
        </div>

        <div class="compare-grid">
          <div class="compare-box">
            <h4>คำตอบของคุณ</h4>
            <div class="user-answer-preview">${userText.trim() ? escapeHtml(userText) : '<em style="color:var(--text-muted)">(ไม่ได้ตอบข้อนี้)</em>'}</div>
          </div>
          <div class="compare-box" style="border-color:var(--teal)">
            <h4>เฉลยมาตรฐาน</h4>
            <div class="model-answer-content">${q.modelAnswerHtml}</div>
          </div>
        </div>

        <div class="feedback-block">
          <div class="feedback-block-title">
            <span>คีย์เวิร์ดที่ตรวจพบ</span>
            <span class="mini-badge">${kwEval.foundCount}/${kwEval.total} (${kwEval.coverage}%)</span>
          </div>
          <div class="keyword-chips">
            ${kwEval.results
              .map((r) => `<span class="kw-chip ${r.found ? 'found' : 'missing'}">${r.found ? '✓' : '○'} ${escapeHtml(r.label)}</span>`)
              .join('')}
          </div>
        </div>

        <div class="feedback-block" style="margin-bottom:0">
          <div class="feedback-block-title"><span>เกณฑ์ให้คะแนน (Rubric Checklist — ติ๊กปรับคะแนนได้)</span></div>
          <div class="rubric-list" data-mock-rubric-list="${q.id}"></div>
        </div>
      `;

      const rList = card.querySelector(`[data-mock-rubric-list="${q.id}"]`);
      q.rubric.forEach((r) => {
        const lbl = document.createElement('label');
        lbl.className = 'rubric-item';
        lbl.innerHTML = `
          <input type="checkbox" ${rubricMap[r.id] ? 'checked' : ''} />
          <span class="rubric-item-text">${escapeHtml(r.text)}</span>
          <span class="rubric-item-pts">+${formatScore(r.points)} คะแนน</span>
        `;
        lbl.querySelector('input').addEventListener('change', (e) => {
          rubricMap[r.id] = e.target.checked;
          mockSession.scores[q.id] = computeRubricScore(q, rubricMap);
          card.querySelector(`[data-mock-score="${q.id}"]`).textContent = `${formatScore(mockSession.scores[q.id])} / ${q.points}`;
          updateMockTotalScoreUI();
        });
        rList.appendChild(lbl);
      });

      container.appendChild(card);
    });
  }

  function resetMockToSetup() {
    clearInterval(mockTimerInterval);
    mockSession = null;
    $('mockActiveArea').style.display = 'none';
    $('mockResultArea').style.display = 'none';
    $('mockSetupCard').style.display = 'block';
  }

  // -------------------- Analytics Dashboard --------------------
  function renderAnalytics() {
    const checked = QUESTIONS.filter((q) => state.answers[q.id] && state.answers[q.id].checked);
    const total = QUESTIONS.length;
    const completed = checked.length;
    const pctDone = total ? Math.round((completed / total) * 100) : 0;

    $('kpiCompleted').textContent = `${completed} / ${total}`;
    $('kpiCompletedSub').textContent = `${pctDone}% ของคลังข้อสอบทั้งหมด`;

    if (completed > 0) {
      const avgPct = Math.round(
        checked.reduce((acc, q) => acc + (state.answers[q.id].score / q.points) * 100, 0) / completed
      );
      $('kpiAverage').textContent = `${avgPct}%`;
    } else {
      $('kpiAverage').textContent = '-';
    }

    const mastered = checked.filter((q) => (state.answers[q.id].score / q.points) * 100 >= 80).length;
    $('kpiMastered').textContent = `${mastered} ข้อ`;

    const bookmarked = QUESTIONS.filter((q) => state.bookmarks[q.id]).length;
    $('kpiBookmarked').textContent = `${bookmarked} ข้อ`;

    // Category breakdown
    const breakdownEl = $('categoryBreakdown');
    breakdownEl.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const catQs = QUESTIONS.filter((q) => q.category === cat.id);
      const catChecked = catQs.filter((q) => state.answers[q.id] && state.answers[q.id].checked);
      const avgCatPct = catChecked.length
        ? Math.round(
            catChecked.reduce((acc, q) => acc + (state.answers[q.id].score / q.points) * 100, 0) / catChecked.length
          )
        : 0;
      const donePct = catQs.length ? Math.round((catChecked.length / catQs.length) * 100) : 0;

      const row = document.createElement('div');
      row.innerHTML = `
        <div class="cat-row-top">
          <strong>${escapeHtml(cat.name)}</strong>
          <span class="cat-row-meta">ทำแล้ว ${catChecked.length}/${catQs.length} ข้อ • คะแนนเฉลี่ย ${catChecked.length ? avgCatPct + '%' : '-'}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width:${catChecked.length ? avgCatPct : donePct}%"></div>
        </div>
      `;
      breakdownEl.appendChild(row);
    });

    // Review recommendations (low score, bookmarked, or unanswered high-priority)
    const recEl = $('reviewRecommendations');
    recEl.innerHTML = '';
    const needReview = QUESTIONS.filter((q) => {
      const rec = state.answers[q.id];
      const lowScore = rec && rec.checked && (rec.score / q.points) * 100 < 75;
      return lowScore || state.bookmarks[q.id];
    });

    const list = needReview.length > 0
      ? needReview.slice(0, 8)
      : QUESTIONS.filter((q) => q.difficulty.includes('ออกสอบบ่อย') && !(state.answers[q.id] && state.answers[q.id].checked)).slice(0, 6);

    if (list.length === 0) {
      recEl.innerHTML = `<p style="color:var(--text-muted);font-size:14px;">ยอดเยี่ยม! คุณทำข้อสอบสำคัญครบและได้คะแนนสูงทุกข้อแล้ว ลองทดสอบตัวเองในโหมด "จำลองสอบจับเวลา" ได้เลย</p>`;
      return;
    }

    list.forEach((q) => {
      const rec = state.answers[q.id];
      const statusText = rec && rec.checked
        ? `คะแนนล่าสุด ${formatScore(rec.score)}/${q.points}`
        : 'ยังไม่เคยทำ (หัวข้อออกสอบบ่อย)';
      const item = document.createElement('div');
      item.className = 'rec-item';
      item.innerHTML = `
        <div>
          <div class="rec-item-title">ข้อที่ ${q.id}: ${escapeHtml(q.title)}</div>
          <div class="rec-item-sub">${escapeHtml(getCategoryName(q.category))} • ${statusText}${state.bookmarks[q.id] ? ' • ★ บุ๊กมาร์ก' : ''}</div>
        </div>
        <button class="btn btn-outline btn-sm">ฝึกข้อนี้</button>
      `;
      item.querySelector('button').addEventListener('click', () => {
        state.currentQuestionId = q.id;
        saveState();
        switchView('practice');
      });
      recEl.appendChild(item);
    });
  }

  // -------------------- Cheat Sheet Modal --------------------
  function renderCheatSheetModal() {
    const tabsEl = $('cheatSheetTabs');
    const bodyEl = $('cheatSheetBody');
    tabsEl.innerHTML = '';

    CHEAT_SHEETS.forEach((sheet) => {
      const btn = document.createElement('button');
      btn.className = `modal-tab ${sheet.id === activeCheatTab ? 'active' : ''}`;
      btn.textContent = sheet.title;
      btn.addEventListener('click', () => {
        activeCheatTab = sheet.id;
        renderCheatSheetModal();
      });
      tabsEl.appendChild(btn);
    });

    const active = CHEAT_SHEETS.find((s) => s.id === activeCheatTab) || CHEAT_SHEETS[0];
    bodyEl.innerHTML = active.cards
      .map(
        (c) => `
      <div class="cheat-card">
        <h4>${escapeHtml(c.heading)}</h4>
        <div>${c.html}</div>
      </div>`
      )
      .join('');
  }

  function openCheatSheet() {
    renderCheatSheetModal();
    $('cheatSheetModal').classList.add('open');
    $('cheatSheetModal').setAttribute('aria-hidden', 'false');
  }

  function closeCheatSheet() {
    if (document.activeElement && $('cheatSheetModal').contains(document.activeElement)) {
      $('cheatSheetBtn').focus();
    }
    $('cheatSheetModal').classList.remove('open');
    $('cheatSheetModal').setAttribute('aria-hidden', 'true');
  }

  // -------------------- Export Markdown --------------------
  function exportMarkdownNotes() {
    const lines = [
      '# บันทึกฝึกทำข้อสอบอัตนัย — ผู้ช่วยนักวิชาการคอมพิวเตอร์',
      '## กองยุทธศาสตร์และงบประมาณ เทศบาลนครมาบตาพุด',
      '',
      `วันที่ส่งออก: ${new Date().toLocaleString('th-TH')}`,
      ''
    ];

    QUESTIONS.forEach((q) => {
      const rec = state.answers[q.id];
      lines.push(`---`);
      lines.push(`### ข้อที่ ${q.id} [${q.part} | ${getCategoryName(q.category)}]`);
      lines.push(`**โจทย์:** ${q.title}`);
      lines.push('');
      if (rec && rec.text && rec.text.trim()) {
        lines.push(`**คำตอบที่ฝึกเขียน (${rec.checked ? `คะแนน ${formatScore(rec.score)}/${q.points}` : 'ยังไม่ตรวจ'}):**`);
        lines.push(rec.text.trim());
        lines.push('');
      } else {
        lines.push(`**คำตอบที่ฝึกเขียน:** _(ยังไม่ได้ทำ)_`);
        lines.push('');
      }
      lines.push(`**แนวคำตอบมาตรฐาน:**`);
      lines.push(q.modelAnswerPlain);
      lines.push('');
      lines.push(`> **เทคนิคอัปคะแนน:** ${q.proTip}`);
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'แนวข้อสอบอัตนัย-ผู้ช่วยนักวิชาการคอมพิวเตอร์-มาบตาพุด.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดไฟล์สรุปคำตอบ (.md) เรียบร้อยแล้ว');
  }

  // -------------------- SQL Lab (Simulated Database) --------------------
  function initSqlLabIfNeeded() {
    if (!window.SimulatedDatabase) return;
    if (!sqlDb) {
      sqlDb = new window.SimulatedDatabase();
    }
    if (!sqlInitialized) {
      sqlInitialized = true;
      renderSqlPresets();
      renderSqlQuickKeys();
      renderSqlSchema();
      renderSqlChallenges();
      renderSqlLiveTables();
      // Run an initial SELECT so the user immediately sees live data
      const starter = 'SELECT * FROM citizens;';
      $('sqlQueryInput').value = starter;
      runSqlQuery(starter, { silentToast: true });
    } else {
      renderSqlSchema();
      renderSqlLiveTables();
    }
  }

  function insertAtCursor(textarea, text, cursorOffsetBack) {
    const start = textarea.selectionStart != null ? textarea.selectionStart : textarea.value.length;
    const end = textarea.selectionEnd != null ? textarea.selectionEnd : textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    textarea.value = before + text + after;
    const newPos = start + text.length - (cursorOffsetBack || 0);
    textarea.focus();
    if (textarea.setSelectionRange) {
      textarea.setSelectionRange(newPos, newPos);
    }
  }

  function renderSqlQuickKeys() {
    const bar = $('sqlQuickKeys');
    if (!bar) return;
    const keys = [
      { label: 'SELECT ', insert: 'SELECT ' },
      { label: 'FROM ', insert: 'FROM ' },
      { label: 'WHERE ', insert: 'WHERE ' },
      { label: 'AND ', insert: 'AND ' },
      { label: 'JOIN ', insert: 'INNER JOIN ' },
      { label: 'LEFT JOIN ', insert: 'LEFT JOIN ' },
      { label: 'GROUP BY ', insert: 'GROUP BY ' },
      { label: 'HAVING ', insert: 'HAVING ' },
      { label: 'ORDER BY ', insert: 'ORDER BY ' },
      { label: 'DESC', insert: 'DESC' },
      { label: 'COUNT(*)', insert: 'COUNT(*)' },
      { label: 'SUM()', insert: 'SUM()', back: 1 },
      { label: "'...'", insert: "''", back: 1 },
      { label: '=', insert: ' = ' },
      { label: '>=', insert: ' >= ' },
      { label: '<=', insert: ' <= ' },
      { label: '!=', insert: ' != ' },
      { label: '*', insert: '*' },
      { label: ';', insert: ';' }
    ];
    bar.innerHTML = '';
    keys.forEach((k) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sql-quick-key';
      btn.textContent = k.label.trim();
      btn.addEventListener('click', () => {
        insertAtCursor($('sqlQueryInput'), k.insert, k.back || 0);
      });
      bar.appendChild(btn);
    });
  }

  function renderSqlPresets() {
    const container = $('sqlPresetChips');
    const presets = window.SQL_PRESETS || [];
    container.innerHTML = '';
    presets.forEach((p) => {
      const btn = document.createElement('button');
      btn.className = 'sql-preset-chip';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        $('sqlQueryInput').value = p.sql;
        runSqlQuery(p.sql);
      });
      container.appendChild(btn);
    });
  }

  function renderSqlSchema() {
    if (!sqlDb) return;
    const schema = sqlDb.getSchemaSummary();
    $('sqlTableCountBadge').textContent = `${schema.length} ตาราง`;
    const listEl = $('sqlSchemaList');
    listEl.innerHTML = '';

    schema.forEach((tbl) => {
      const card = document.createElement('div');
      card.className = 'schema-table-card';
      card.innerHTML = `
        <button class="schema-table-btn" title="คลิกเพื่อดูข้อมูลในตาราง ${escapeHtml(tbl.name)}">
          <span>${escapeHtml(tbl.name)}</span>
          <span class="schema-row-count">${tbl.rowCount} แถว</span>
        </button>
        <div class="schema-cols">
          ${tbl.columns
            .map(
              (c) => `
            <div class="schema-col-row">
              <span class="schema-col-name">
                ${c.key === 'PK' ? '<span class="key-badge pk">PK</span>' : c.key === 'FK' ? '<span class="key-badge fk">FK</span>' : ''}
                <span>${escapeHtml(c.name)}</span>
              </span>
              <span class="schema-col-type">${escapeHtml(c.type)}</span>
            </div>`
            )
            .join('')}
        </div>
      `;
      card.querySelector('.schema-table-btn').addEventListener('click', () => {
        const q = `SELECT * FROM ${tbl.name};`;
        $('sqlQueryInput').value = q;
        runSqlQuery(q);
      });
      listEl.appendChild(card);
    });
  }

  function formatCellValue(colName, val) {
    if (val === null || val === undefined) {
      return { html: '<span class="sql-null-pill">NULL</span>', isNum: false };
    }
    if (typeof val === 'number') {
      const colLower = String(colName || '').toLowerCase();
      const noComma = colLower.includes('id') || colLower.includes('year');
      const text = noComma ? String(val) : val.toLocaleString('th-TH');
      return { html: escapeHtml(text), isNum: true };
    }
    return { html: escapeHtml(String(val)), isNum: false };
  }

  function buildSqlTableHtml(columns, rows) {
    if (!columns || columns.length === 0) {
      return '<div class="sql-empty-state">คำสั่งทำงานสำเร็จ (ไม่มีตารางผลลัพธ์)</div>';
    }
    if (!rows || rows.length === 0) {
      return `
        <table class="sql-data-table">
          <thead><tr><th class="sql-row-idx">#</th>${columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
          <tbody><tr><td colspan="${columns.length + 1}" class="sql-empty-state">ไม่พบแถวข้อมูลที่ตรงตามเงื่อนไข (0 แถว)</td></tr></tbody>
        </table>
      `;
    }
    const headerCells = columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
    const bodyRows = rows
      .map((r, idx) => {
        const cells = columns
          .map((c) => {
            const formatted = formatCellValue(c, r[c]);
            return `<td class="${formatted.isNum ? 'sql-num-cell' : ''}">${formatted.html}</td>`;
          })
          .join('');
        return `<tr><td class="sql-row-idx">${idx + 1}</td>${cells}</tr>`;
      })
      .join('');

    return `
      <table class="sql-data-table">
        <thead><tr><th class="sql-row-idx">#</th>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  }

  function pushSqlHistory(sql) {
    const clean = sql.trim();
    if (!clean) return;
    sqlHistory = [clean, ...sqlHistory.filter((item) => item !== clean)].slice(0, 12);
    const sel = $('sqlHistorySelect');
    sel.innerHTML = '<option value="">ประวัติคำสั่งล่าสุด...</option>';
    sqlHistory.forEach((item, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      const oneLine = item.replace(/\s+/g, ' ');
      opt.textContent = oneLine.length > 52 ? oneLine.slice(0, 52) + '…' : oneLine;
      sel.appendChild(opt);
    });
  }

  function runSqlQuery(sqlOverride, options) {
    initSqlLabIfNeeded();
    const opts = options || {};
    const sql = (sqlOverride !== undefined ? sqlOverride : $('sqlQueryInput').value).trim();
    const statusEl = $('sqlStatusBanner');
    const warnEl = $('sqlWarningBanner');
    const wrapEl = $('sqlResultTableWrap');
    const csvBtn = $('sqlExportCsvBtn');

    warnEl.style.display = 'none';

    try {
      const res = sqlDb.execute(sql);
      sqlLastResult = res;
      pushSqlHistory(sql);

      statusEl.className = 'sql-status-banner success';
      statusEl.textContent = `✓ ${res.summaryMessage} (${res.elapsedMs} ms)`;

      if (res.warning) {
        warnEl.textContent = `⚠ ${res.warning}`;
        warnEl.style.display = 'block';
      }

      wrapEl.innerHTML = buildSqlTableHtml(res.columns, res.rows);
      csvBtn.style.display = res.columns && res.columns.length > 0 && res.rows.length > 0 ? 'inline-flex' : 'none';

      if (res.mutated) {
        renderSqlSchema();
        if (res.affectedTable) sqlActiveLiveTable = res.affectedTable;
        renderSqlLiveTables();
      }

      // Check SQL mini-challenges
      let newlyPassed = null;
      (window.SQL_CHALLENGES || []).forEach((ch) => {
        if (!sqlPassedChallenges[ch.id] && ch.check(res)) {
          sqlPassedChallenges[ch.id] = true;
          newlyPassed = ch.title;
        }
      });
      renderSqlChallenges();

      if (newlyPassed && !opts.silentToast) {
        showToast(`ผ่าน${newlyPassed}!`);
      }
    } catch (err) {
      sqlLastResult = null;
      statusEl.className = 'sql-status-banner error';
      statusEl.textContent = `✗ ข้อผิดพลาด SQL: ${err.message}`;
      wrapEl.innerHTML = '<div class="sql-empty-state">ตรวจสอบไวยากรณ์ ชื่อตาราง ชื่อคอลัมน์ หรือเครื่องหมาย Single Quote (\'...\') แล้วลองรันใหม่อีกครั้ง</div>';
      csvBtn.style.display = 'none';
    }
  }

  function renderSqlChallenges() {
    const listEl = $('sqlChallengesList');
    const challenges = window.SQL_CHALLENGES || [];
    listEl.innerHTML = '';

    challenges.forEach((ch) => {
      const passed = !!sqlPassedChallenges[ch.id];
      const item = document.createElement('div');
      item.className = `sql-challenge-item ${passed ? 'passed' : ''}`;
      item.innerHTML = `
        <div class="sql-challenge-info">
          <div class="sql-challenge-title">
            <span>${passed ? '✓' : '○'} ${escapeHtml(ch.title)}</span>
            ${passed ? '<span class="mini-badge">ผ่านแล้ว</span>' : ''}
          </div>
          <p class="sql-challenge-desc">${escapeHtml(ch.prompt)}</p>
        </div>
        <div class="sql-challenge-actions">
          <button class="btn btn-outline btn-xs" data-hint-btn="${ch.id}">ดูคำใบ้</button>
        </div>
      `;
      item.querySelector(`[data-hint-btn="${ch.id}"]`).addEventListener('click', () => {
        $('sqlQueryInput').value = ch.hint;
        $('sqlQueryInput').focus();
        showToast('ใส่คำใบ้ลงในช่องคำสั่ง SQL แล้ว — กด "รันคำสั่ง SQL" เพื่อตรวจผล');
      });
      listEl.appendChild(item);
    });
  }

  function renderSqlLiveTables() {
    if (!sqlDb) return;
    const schema = sqlDb.getSchemaSummary();
    const tabsEl = $('sqlLiveTableTabs');
    const contentEl = $('sqlLiveTableContent');
    tabsEl.innerHTML = '';

    if (schema.length === 0) {
      contentEl.innerHTML = '<div class="sql-empty-state">ไม่มีตารางในฐานข้อมูล (กดรีเซ็ตฐานข้อมูลเริ่มต้นได้ด้านบน)</div>';
      return;
    }

    if (!schema.some((t) => t.name === sqlActiveLiveTable)) {
      sqlActiveLiveTable = schema[0].name;
    }

    schema.forEach((tbl) => {
      const btn = document.createElement('button');
      btn.className = `sql-live-tab ${tbl.name === sqlActiveLiveTable ? 'active' : ''}`;
      btn.textContent = `${tbl.name} (${tbl.rowCount})`;
      btn.addEventListener('click', () => {
        sqlActiveLiveTable = tbl.name;
        renderSqlLiveTables();
      });
      tabsEl.appendChild(btn);
    });

    const activeTbl = sqlDb.tables[sqlActiveLiveTable];
    if (activeTbl) {
      contentEl.innerHTML = buildSqlTableHtml(
        activeTbl.columns.map((c) => c.name),
        activeTbl.rows
      );
    }
  }

  function exportSqlResultCsv() {
    if (!sqlLastResult || !sqlLastResult.columns || !sqlLastResult.rows.length) return;
    const cols = sqlLastResult.columns;
    const escapeCsv = (v) => {
      if (v === null || v === undefined) return '';
      const s = String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csvLines = [
      cols.map(escapeCsv).join(','),
      ...sqlLastResult.rows.map((r) => cols.map((c) => escapeCsv(r[c])).join(','))
    ];
    // Add UTF-8 BOM so Microsoft Excel opens Thai characters cleanly
    const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sql-result-maptaphut.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('ส่งออกผลลัพธ์เป็นไฟล์ CSV เรียบร้อยแล้ว');
  }

  // -------------------- Mobile Sidebar --------------------
  function openMobileSidebar() {
    $('sidebar').classList.add('open');
    $('sidebarBackdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    $('sidebar').classList.remove('open');
    $('sidebarBackdrop').classList.remove('open');
  }

  // -------------------- Utility --------------------
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // -------------------- Event Bindings --------------------
  function bindEvents() {
    // Topbar view switcher
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    $('themeToggleBtn').addEventListener('click', toggleTheme);
    $('cheatSheetBtn').addEventListener('click', openCheatSheet);
    $('closeCheatSheetBtn').addEventListener('click', closeCheatSheet);
    $('cheatSheetModal').addEventListener('click', (e) => {
      if (e.target === $('cheatSheetModal')) closeCheatSheet();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('cheatSheetModal').classList.contains('open')) {
        closeCheatSheet();
      }
    });

    // Mobile sidebar
    $('mobileMenuBtn').addEventListener('click', () => {
      if ($('sidebar').classList.contains('open')) closeMobileSidebar();
      else openMobileSidebar();
    });
    $('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Filters
    $('categoryFilter').addEventListener('change', (e) => {
      state.categoryFilter = e.target.value;
      renderSidebar();
    });
    document.querySelectorAll('.filter-pills .pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pills .pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        state.statusFilter = pill.dataset.filter;
        renderSidebar();
      });
    });

    // Practice interactions
    $('bookmarkBtn').addEventListener('click', () => {
      const q = getCurrentQuestion();
      state.bookmarks[q.id] = !state.bookmarks[q.id];
      saveState();
      renderCurrentQuestion();
      renderSidebar();
      showToast(state.bookmarks[q.id] ? 'บุ๊กมาร์กข้อนี้ไว้ทบทวนแล้ว' : 'ยกเลิกบุ๊กมาร์กแล้ว');
    });

    $('toggleHintBtn').addEventListener('click', () => {
      const box = $('hintBox');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    $('insertTemplateBtn').addEventListener('click', () => {
      const q = getCurrentQuestion();
      const ta = $('answerInput');
      if (ta.value.trim() && !confirm('ช่องคำตอบมีข้อความอยู่แล้ว ต้องการแทนที่ด้วยโครงร่างคำตอบหรือไม่?')) {
        return;
      }
      ta.value = q.template || '';
      const rec = getAnswerRecord(q.id);
      rec.text = ta.value;
      rec.updatedAt = Date.now();
      saveState();
      updateCharCount();
      ta.focus();
      showToast('แทรกโครงร่างคำตอบแล้ว');
    });

    $('monoToggle').addEventListener('change', (e) => {
      $('answerInput').classList.toggle('mono', e.target.checked);
    });

    $('answerInput').addEventListener('input', () => {
      const q = getCurrentQuestion();
      const rec = getAnswerRecord(q.id);
      rec.text = $('answerInput').value;
      rec.updatedAt = Date.now();
      saveState();
      updateCharCount();
      $('saveStatus').textContent = 'บันทึกแล้ว';
    });

    $('clearAnswerBtn').addEventListener('click', () => {
      const q = getCurrentQuestion();
      if (!$('answerInput').value.trim()) return;
      if (!confirm('ล้างคำตอบและผลตรวจของข้อนี้?')) return;
      state.answers[q.id] = { text: '', checked: false, rubric: {}, score: 0, updatedAt: null };
      saveState();
      renderCurrentQuestion();
      renderSidebar();
    });

    $('checkAnswerBtn').addEventListener('click', handleCheckAnswer);

    $('copyModelBtn').addEventListener('click', () => {
      const q = getCurrentQuestion();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(q.modelAnswerPlain).then(() => {
          showToast('คัดลอกเฉลยมาตรฐานแล้ว');
        });
      }
    });

    $('prevQuestionBtn').addEventListener('click', () => navigateQuestion(-1));
    $('nextQuestionBtn').addEventListener('click', () => navigateQuestion(1));

    // Jump from SQL practice question straight into SQL Lab
    $('openInSqlLabBtn').addEventListener('click', () => {
      const q = getCurrentQuestion();
      const userSql = $('answerInput').value.trim();
      switchView('sqllab');
      const fallbackPreset = (window.SQL_PRESETS && window.SQL_PRESETS[q.id - 1]) ? window.SQL_PRESETS[q.id - 1].sql : 'SELECT * FROM citizens;';
      const sqlToLoad = userSql || fallbackPreset;
      $('sqlQueryInput').value = sqlToLoad;
      runSqlQuery(sqlToLoad);
    });

    // SQL Lab events
    $('sqlRunBtn').addEventListener('click', () => runSqlQuery());
    $('sqlQueryInput').addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runSqlQuery();
      }
    });
    $('sqlClearBtn').addEventListener('click', () => {
      $('sqlQueryInput').value = '';
      $('sqlQueryInput').focus();
    });
    $('sqlHistorySelect').addEventListener('change', (e) => {
      const idx = parseInt(e.target.value, 10);
      if (!Number.isNaN(idx) && sqlHistory[idx]) {
        $('sqlQueryInput').value = sqlHistory[idx];
        runSqlQuery(sqlHistory[idx]);
      }
      e.target.value = '';
    });
    $('sqlResetDbBtn').addEventListener('click', () => {
      if (!sqlDb) return;
      sqlDb.reset();
      renderSqlSchema();
      renderSqlLiveTables();
      const resetQuery = 'SELECT * FROM citizens;';
      $('sqlQueryInput').value = resetQuery;
      runSqlQuery(resetQuery, { silentToast: true });
      showToast('รีเซ็ตฐานข้อมูลจำลองกลับเป็นค่าเริ่มต้นเรียบร้อยแล้ว');
    });
    $('sqlExportCsvBtn').addEventListener('click', exportSqlResultCsv);
    document.querySelectorAll('.sqllab-subtab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        document.querySelectorAll('.sqllab-subtab').forEach((b) => b.classList.remove('active'));
        tabBtn.classList.add('active');
        const target = tabBtn.dataset.subtab;
        $('sqlChallengesPane').classList.toggle('active', target === 'challenges');
        $('sqlLiveTablesPane').classList.toggle('active', target === 'live-tables');
        if (target === 'live-tables') renderSqlLiveTables();
      });
    });

    // Mock exam
    $('startMockBtn').addEventListener('click', startMockExam);
    $('submitMockBtn').addEventListener('click', () => submitMockExam(false));
    $('cancelMockBtn').addEventListener('click', () => {
      if (confirm('ยกเลิกการทำข้อสอบจำลองรอบนี้?')) {
        resetMockToSetup();
      }
    });
    $('newMockBtn').addEventListener('click', resetMockToSetup);
    $('backToPracticeBtn').addEventListener('click', () => switchView('practice'));

    // Export & Reset
    $('exportNotesBtn').addEventListener('click', exportMarkdownNotes);
    $('exportAnalyticsBtn').addEventListener('click', exportMarkdownNotes);
    $('resetProgressBtn').addEventListener('click', () => {
      if (!confirm('ต้องการรีเซ็ตคำตอบ คะแนน และบุ๊กมาร์กทั้งหมดใช่หรือไม่?')) return;
      state.answers = {};
      state.bookmarks = {};
      saveState();
      renderSidebar();
      renderCurrentQuestion();
      renderAnalytics();
      showToast('รีเซ็ตข้อมูลความคืบหน้าทั้งหมดแล้ว');
    });
  }

  // -------------------- Init --------------------
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    initTheme();
    loadState();
    populateCategoryDropdown();
    bindEvents();
    renderSidebar();
    renderCurrentQuestion();
    registerServiceWorker();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
