/**
 * app.js — Application entry point
 * Bootstraps the app once the DOM is ready.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Sync nav XP badge with persisted state
  updateNavXP();

  // Render home stats
  updateHomeStats();

  // Render home language cards
  renderHomeLangCards();

  // Render quiz-select cards (pre-render so switching is instant)
  renderQuizSelectCards();

  console.log(
    '%cCodeLingo 🚀',
    'color:#00f5a0; font-size:18px; font-weight:bold;'
  );
  console.log('%cLoaded state:', 'color:#7070a0', appState);
});
