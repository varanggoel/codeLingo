/**
 * ui.js — Shared UI helper functions
 * Navigation, toast notifications, stat rendering, card rendering.
 */

// ─────────────────────────────────────────────
//  Page navigation
// ─────────────────────────────────────────────

/**
 * Show a named page and update the active nav button.
 * @param {string} id - Page identifier (e.g. 'home', 'quiz', 'progress')
 */
function showPage(id) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Deactivate all nav buttons
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  // Show target page
  document.getElementById('page-' + id).classList.add('active');

  // Activate matching nav button (quiz-select → nav-quiz)
  const navId = id === 'quiz-select' ? 'quiz' : id;
  const navBtn = document.getElementById('nav-' + navId);
  if (navBtn) navBtn.classList.add('active');

  // Trigger page-specific renders
  if (id === 'progress')    renderProgress();
  if (id === 'home')        renderHomeLangCards();
  if (id === 'quiz-select') renderQuizSelectCards();
}

// ─────────────────────────────────────────────
//  Home — Language cards
// ─────────────────────────────────────────────

function renderHomeLangCards() {
  const grid = document.getElementById('lang-cards-home');

  grid.innerHTML = LANGUAGES.map(lang => {
    const prog  = appState.langProgress[lang.id] || 0;
    const pct   = Math.min(100, Math.round((prog / lang.xpNeeded) * 100));
    const badge = lang.badge
      ? `<div class="lang-badge ${lang.badge}">${lang.badge}</div>`
      : '';

    return `
      <div class="lang-card" style="--card-color:${lang.color}" onclick="startQuiz('${lang.id}')">
        ${badge}
        <div class="lang-icon">${lang.icon}</div>
        <div class="lang-name">${lang.name}</div>
        <div class="lang-level">${getLevelLabel(pct)}</div>
        <div class="lang-progress-bar">
          <div class="lang-progress-fill" style="width:${pct}%; background:${lang.color}"></div>
        </div>
        <div class="lang-xp">${prog} / ${lang.xpNeeded} XP</div>
      </div>`;
  }).join('');
}

// ─────────────────────────────────────────────
//  Quiz select — Language cards
// ─────────────────────────────────────────────

function renderQuizSelectCards() {
  const grid = document.getElementById('quiz-select-grid');

  grid.innerHTML = LANGUAGES.map(lang => {
    const qb = QUIZ_BANK[lang.id];
    return `
      <div class="quiz-select-card" style="--card-color:${lang.color}" onclick="startQuiz('${lang.id}')">
        <div class="qsc-icon">${lang.icon}</div>
        <div class="qsc-name">${lang.name}</div>
        <div class="qsc-info">${qb.questions.length} questions · ${qb.topics.length} topics</div>
        <div class="qsc-topics">
          ${qb.topics.map(t => `<span class="topic-tag">${t}</span>`).join('')}
        </div>
      </div>`;
  }).join('');
}

// ─────────────────────────────────────────────
//  Home stats bar
// ─────────────────────────────────────────────

function updateHomeStats() {
  document.getElementById('total-quizzes-stat').textContent = appState.quizzesDone;
  document.getElementById('total-xp-stat').textContent      = appState.xp;
  document.getElementById('streak-stat').textContent        = appState.streak;

  const acc = appState.totalAnswered > 0
    ? Math.round((appState.totalCorrect / appState.totalAnswered) * 100) + '%'
    : '—';
  document.getElementById('accuracy-stat').textContent = acc;
}

// ─────────────────────────────────────────────
//  Nav XP badge
// ─────────────────────────────────────────────

function updateNavXP() {
  document.getElementById('xp-display').textContent = `⚡ ${appState.xp} XP`;
}

// ─────────────────────────────────────────────
//  Toast notifications
// ─────────────────────────────────────────────

let _toastTimer = null;

/**
 * Show a brief toast notification.
 * @param {string} msg   - Message text
 * @param {string} type  - 'success' | 'error'
 */
function showToast(msg, type = 'success') {
  const toast   = document.getElementById('toast');
  toast.textContent = msg;
  toast.className   = `toast show ${type}`;

  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─────────────────────────────────────────────
//  Level label helper
// ─────────────────────────────────────────────

/**
 * Return a human-readable level label based on completion percentage.
 * @param {number} pct - 0–100
 * @returns {string}
 */
function getLevelLabel(pct) {
  if (pct === 0)   return 'Not Started';
  if (pct < 25)    return 'Beginner';
  if (pct < 55)    return 'Intermediate';
  if (pct < 80)    return 'Advanced';
  return 'Expert';
}
