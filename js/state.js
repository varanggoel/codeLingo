/**
 * state.js — Application state management
 * Handles reading/writing user progress to localStorage.
 */

const DEFAULT_STATE = {
  xp:            0,
  quizzesDone:   0,
  totalCorrect:  0,
  totalAnswered: 0,
  streak:        1,
  langProgress: { python: 0, cpp: 0, java: 0, js: 0, c: 0, sql: 0 },
  langQuizzes:  { python: 0, cpp: 0, java: 0, js: 0, c: 0, sql: 0 },
};

const STORAGE_KEY = 'codelingo_state';

/**
 * Load state from localStorage, falling back to defaults.
 * @returns {object} Application state
 */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    return { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...JSON.parse(raw) };
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

/**
 * Persist current state to localStorage.
 * @param {object} state
 */
function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    console.warn('Could not save state to localStorage.');
  }
}

/**
 * Reset all progress (used for development / testing).
 */
function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

// Global mutable state object — initialised on load
let appState = loadState();
