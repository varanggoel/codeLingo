/**
 * quiz.js — Quiz session logic
 * Handles starting, rendering, answering, and completing quizzes.
 */

/** Active quiz session */
let session = {
  lang:      null,
  questions: [],
  current:   0,
  score:     0,
  answered:  false,
};

// ─────────────────────────────────────────────
//  Start
// ─────────────────────────────────────────────

/**
 * Launch a quiz for the given language ID.
 * @param {string} langId
 */
function startQuiz(langId) {
  const lang = LANGUAGES.find(l => l.id === langId);
  const qb   = QUIZ_BANK[langId];

  // Shuffle and pick 5 questions
  const shuffled = [...qb.questions].sort(() => Math.random() - 0.5).slice(0, 5);

  session = { lang, questions: shuffled, current: 0, score: 0, answered: false };

  // Style the lang badge
  const badge = document.getElementById('quiz-lang-badge');
  badge.textContent      = lang.name;
  badge.style.background = lang.color + '22';
  badge.style.color      = lang.color;
  badge.style.border     = `1px solid ${lang.color}66`;

  // Set difficulty label
  const pct = Math.min(100, Math.round((appState.langProgress[langId] / lang.xpNeeded) * 100));
  document.getElementById('quiz-difficulty').textContent = getLevelLabel(pct);

  // Reset UI
  document.getElementById('quiz-active').style.display = 'block';
  document.getElementById('result-screen').classList.remove('show');
  document.getElementById('quiz-progress-fill').style.width = '0%';

  showPage('quiz');
  renderQuestion();
}

// ─────────────────────────────────────────────
//  Render question
// ─────────────────────────────────────────────

function renderQuestion() {
  const q     = session.questions[session.current];
  const total = session.questions.length;

  // Progress bar
  document.getElementById('quiz-progress-fill').style.width =
    `${(session.current / total) * 100}%`;
  document.getElementById('quiz-counter').textContent =
    `${session.current + 1} / ${total}`;

  // Question meta
  document.getElementById('q-type').textContent =
    q.type === 'Code' ? '💻 Code Snippet' : '✦ Multiple Choice';
  document.getElementById('q-text').textContent = q.text;

  // Code block
  const codeEl = document.getElementById('q-code');
  if (q.code) {
    codeEl.style.display = 'block';
    codeEl.innerHTML     = highlightSyntax(q.code);
  } else {
    codeEl.style.display = 'none';
  }

  // Answer options
  const keys = ['A', 'B', 'C', 'D'];
  document.getElementById('options-grid').innerHTML = q.options
    .map((opt, i) => `
      <button class="option-btn" onclick="selectAnswer(${i})" id="opt-${i}">
        <span class="option-key">${keys[i]}</span>
        <span>${opt}</span>
      </button>`)
    .join('');

  // Reset feedback
  const fb        = document.getElementById('feedback-box');
  fb.className    = 'feedback-box';
  fb.innerHTML    = '';
  document.getElementById('btn-next').style.display = 'none';
  session.answered = false;
}

// ─────────────────────────────────────────────
//  Answer selection
// ─────────────────────────────────────────────

/**
 * Handle the user selecting an answer option.
 * @param {number} idx - Index of the chosen option
 */
function selectAnswer(idx) {
  if (session.answered) return;
  session.answered = true;

  const q         = session.questions[session.current];
  const correct   = q.correct;
  const isCorrect = idx === correct;

  // Mark options
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct)            btn.classList.add('correct');
    if (i === idx && !isCorrect)  btn.classList.add('wrong');
  });

  // Show feedback
  const fb = document.getElementById('feedback-box');
  if (isCorrect) {
    fb.className = 'feedback-box correct show';
    fb.innerHTML = `✓ Correct! <p>${q.explain}</p>`;
    session.score++;
  } else {
    fb.className = 'feedback-box wrong show';
    fb.innerHTML = `✗ Incorrect. <p>${q.explain}</p>`;
  }

  document.getElementById('btn-next').style.display = 'inline-flex';
}

// ─────────────────────────────────────────────
//  Navigation
// ─────────────────────────────────────────────

/** Advance to the next question or show results. */
function nextQuestion() {
  session.current++;
  if (session.current >= session.questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

/** Retry the same language quiz. */
function retryQuiz() {
  startQuiz(session.lang.id);
}

// ─────────────────────────────────────────────
//  Results
// ─────────────────────────────────────────────

function showResult() {
  const total    = session.questions.length;
  const pct      = Math.round((session.score / total) * 100);
  const xpEarned = session.score * 20 + (pct === 100 ? 50 : 0);

  // Update global state
  appState.xp            += xpEarned;
  appState.quizzesDone   += 1;
  appState.totalCorrect  += session.score;
  appState.totalAnswered += total;
  appState.langProgress[session.lang.id] =
    (appState.langProgress[session.lang.id] || 0) + xpEarned;
  appState.langQuizzes[session.lang.id] =
    (appState.langQuizzes[session.lang.id] || 0) + 1;

  saveState(appState);
  updateNavXP();
  updateHomeStats();

  // Swap views
  document.getElementById('quiz-active').style.display = 'none';
  document.getElementById('result-screen').classList.add('show');
  document.getElementById('quiz-progress-fill').style.width = '100%';

  // Populate result UI
  document.getElementById('result-ring').style.setProperty('--pct', pct);
  document.getElementById('result-pct').textContent = pct + '%';

  const titles = {
    100: 'Perfect Score! 🏆',
    80:  'Excellent! 🎉',
    60:  'Good Job! 👍',
    40:  'Keep Practicing 💪',
    0:   "Don't Give Up! 🔄",
  };
  const key = [100, 80, 60, 40, 0].find(k => pct >= k);
  document.getElementById('result-title').textContent = titles[key];
  document.getElementById('result-sub').textContent   =
    `You answered ${session.score} out of ${total} correctly`;
  document.getElementById('result-xp').textContent    = `⚡ +${xpEarned} XP Earned`;

  showToast(`+${xpEarned} XP earned!`, 'success');
}

// ─────────────────────────────────────────────
//  Syntax highlighting (lightweight, no deps)
// ─────────────────────────────────────────────

/**
 * Apply simple token-based syntax highlighting to a code string.
 * @param {string} code - Raw source code
 * @returns {string} HTML string with <span> highlight classes
 */
function highlightSyntax(code) {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /\b(int|void|return|include|using|namespace|std|class|public|private|static|final|import|def|print|cout|cin|SELECT|FROM|WHERE|COUNT|JOIN|ON|NULL|GROUP BY|ORDER BY|HAVING|CREATE|INSERT|UPDATE|DELETE|let|const|var|function|console|printf|scanf|malloc|free|new|delete|this|self|if|else|for|while|do|switch|case|break|continue)\b/g,
      '<span class="kw">$1</span>'
    )
    .replace(/"([^"]*)"/g,  '<span class="str">"$1"</span>')
    .replace(/'([^']*)'/g,  '<span class="str">\'$1\'</span>')
    .replace(/\/\/.*/g,     '<span class="cm">$&</span>')
    .replace(/\b(\d+)\b/g,  '<span class="num">$1</span>');
}
