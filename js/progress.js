/**
 * progress.js — Render the progress page: overview, language bars,
 *               activity calendar and achievements.
 */

/** Re-render the entire progress page from current appState. */
function renderProgress() {
  renderOverviewCards();
  renderLangBars();
  renderCalendar();
  renderAchievements();
}

// ─────────────────────────────────────────────
//  Overview cards
// ─────────────────────────────────────────────

function renderOverviewCards() {
  const acc = appState.totalAnswered > 0
    ? Math.round((appState.totalCorrect / appState.totalAnswered) * 100)
    : 0;

  document.getElementById('ov-xp').textContent       = appState.xp;
  document.getElementById('ov-quizzes').textContent  = appState.quizzesDone;
  document.getElementById('ov-streak').textContent   = appState.streak + '🔥';
  document.getElementById('ov-acc').textContent      = `Accuracy: ${acc}%`;
  document.getElementById('ov-xp-delta').textContent =
    appState.xp > 0 ? `Level ${Math.floor(appState.xp / 100) + 1}` : 'Start quizzing!';
}

// ─────────────────────────────────────────────
//  Language mastery bars
// ─────────────────────────────────────────────

function renderLangBars() {
  const list = document.getElementById('lang-progress-list');

  list.innerHTML = LANGUAGES.map(lang => {
    const prog    = appState.langProgress[lang.id] || 0;
    const pct     = Math.min(100, Math.round((prog / lang.xpNeeded) * 100));
    const quizzes = appState.langQuizzes[lang.id] || 0;

    return `
      <div class="lang-progress-row">
        <div class="lp-name" style="color:${lang.color}">${lang.icon} ${lang.name}</div>
        <div class="lp-bar-wrap">
          <div class="lp-bar-fill" style="width:${pct}%; background:${lang.color}"></div>
        </div>
        <div class="lp-pct" style="color:${lang.color}">${pct}%</div>
        <div class="lp-quizzes">${quizzes} quiz${quizzes !== 1 ? 'es' : ''}</div>
      </div>`;
  }).join('');
}

// ─────────────────────────────────────────────
//  Activity calendar (simulated — last 6 months)
// ─────────────────────────────────────────────

function renderCalendar() {
  const grid  = document.getElementById('calendar-grid');
  const cells = 26 * 7; // 26 weeks × 7 days
  let   html  = '';

  for (let i = 0; i < cells; i++) {
    const r     = Math.random();
    const level = r < 0.55 ? '' : r < 0.70 ? 'l1' : r < 0.82 ? 'l2' : r < 0.92 ? 'l3' : 'l4';
    html += `<div class="cal-day ${level}" title="Activity day ${i + 1}"></div>`;
  }

  grid.innerHTML = html;
}

// ─────────────────────────────────────────────
//  Achievements
// ─────────────────────────────────────────────

/**
 * Build the achievement definitions based on current state.
 * @returns {Array<{icon, name, desc, unlocked}>}
 */
function getAchievements() {
  const langsWith = Object.values(appState.langProgress).filter(v => v > 0).length;

  return [
    {
      icon: '🚀', name: 'First Launch',
      desc: 'Complete your first quiz',
      unlocked: appState.quizzesDone >= 1,
    },
    {
      icon: '🔥', name: 'On Fire',
      desc: 'Complete 5 quizzes',
      unlocked: appState.quizzesDone >= 5,
    },
    {
      icon: '⚡', name: 'Speed Runner',
      desc: 'Score 100% on any quiz',
      unlocked: false, // would need per-quiz tracking
    },
    {
      icon: '🏆', name: 'Polyglot',
      desc: 'Progress in 3+ languages',
      unlocked: langsWith >= 3,
    },
    {
      icon: '💯', name: 'Century',
      desc: 'Earn 100+ XP',
      unlocked: appState.xp >= 100,
    },
    {
      icon: '🌟', name: 'Star Student',
      desc: 'Earn 500+ XP',
      unlocked: appState.xp >= 500,
    },
    {
      icon: '🐍', name: 'Pythonista',
      desc: 'Earn 200+ XP in Python',
      unlocked: (appState.langProgress.python || 0) >= 200,
    },
    {
      icon: '☕', name: 'Java Master',
      desc: 'Earn 200+ XP in Java',
      unlocked: (appState.langProgress.java || 0) >= 200,
    },
  ];
}

function renderAchievements() {
  const achievements = getAchievements();

  document.getElementById('achievements-grid').innerHTML = achievements
    .map(a => `
      <div class="achievement ${a.unlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-icon">${a.icon}</div>
        <div class="achievement-name">${a.name}</div>
        <div class="achievement-desc">${a.desc}</div>
      </div>`)
    .join('');
}
