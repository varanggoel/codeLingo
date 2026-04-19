# CodeLingo 🚀

> An interactive programming language learning platform with quizzes and progress tracking.

![CodeLingo Preview](https://img.shields.io/badge/HTML-CSS-JS-brightgreen?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-6-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

---

## 📌 About

**CodeLingo** is a college project — a front-end web application that helps users learn programming languages through interactive multiple-choice and code-snippet quizzes. Progress is tracked with an XP system, per-language mastery bars, an activity calendar, and unlockable achievements.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧩 Interactive Quizzes | MCQ and code-snippet questions for 6 languages |
| ⚡ XP System | Earn XP per correct answer; bonus for perfect scores |
| 📊 Progress Tracking | Per-language mastery bars with level labels |
| 🏆 Achievements | 8 unlockable badges based on milestones |
| 🗓️ Activity Calendar | GitHub-style heatmap for last 6 months |
| 💾 Persistent State | Progress saved via `localStorage` |
| 📱 Responsive Design | Works on desktop, tablet, and mobile |

---

## 🗂️ Project Structure

```
codelingo/
│
├── index.html              # Main HTML — all pages/templates
│
├── css/
│   ├── reset.css           # Normalize + base resets
│   ├── variables.css       # CSS custom properties (design tokens)
│   ├── layout.css          # Navbar, hero, grid, page layouts
│   ├── components.css      # Buttons, cards, badges, toast
│   ├── quiz.css            # Quiz header, question card, options, results
│   ├── progress.css        # Progress bars, calendar, achievements
│   └── animations.css      # Keyframes + animation utility classes
│
├── js/
│   ├── data.js             # Language definitions + quiz question bank
│   ├── state.js            # App state + localStorage persistence
│   ├── quiz.js             # Quiz session logic (start, answer, result)
│   ├── progress.js         # Progress page rendering
│   ├── ui.js               # Shared UI helpers (navigation, toast, cards)
│   └── app.js              # Entry point — bootstraps the app
│
└── README.md
```

---

## 🔤 Supported Languages

| Language | Topics Covered |
|---|---|
| 🐍 Python | Syntax, Functions, OOP, Data Structures |
| ⚙️ C++ | Pointers, OOP, STL, Memory Management |
| ☕ Java | OOP, Collections, Threads, JVM |
| ⚡ JavaScript | DOM, Async, ES6+, Closures |
| 🔧 C | Pointers, Memory, Structs, Files |
| 🗄️ SQL | SELECT, JOINs, Aggregates, Subqueries |

---

## 🚀 Getting Started

### Option 1 — Open directly (no server needed)

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/codelingo.git

# Open in browser
open codelingo/index.html
```

### Option 2 — Live server (recommended for development)

If you have VS Code, install the **Live Server** extension, then right-click `index.html` → **Open with Live Server**.

Or use Python's built-in server:

```bash
cd codelingo
python -m http.server 8000
# Visit http://localhost:8000
```

---

## 🎮 How to Use

1. **Home** — View language cards and overall stats
2. **Quizzes** — Pick a language and answer 5 questions
3. **Progress** — See XP, mastery per language, activity calendar, and achievements

Each correct answer earns **20 XP**. A perfect score earns a bonus **+50 XP**.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure and templating |
| CSS3 | Styling, animations, CSS variables |
| Vanilla JavaScript | Quiz logic, state, DOM manipulation |
| Google Fonts | Syne (display) + Space Mono (code) |
| localStorage | Persistent user progress |

> **No frameworks. No build tools. No dependencies.**

---

## 📁 CSS Architecture

| File | Responsibility |
|---|---|
| `reset.css` | Normalize browser defaults |
| `variables.css` | All design tokens in one place |
| `layout.css` | Structural layout (nav, hero, grids) |
| `components.css` | Reusable UI components |
| `quiz.css` | Quiz-specific styles |
| `progress.css` | Progress page styles |
| `animations.css` | Keyframes and animation helpers |

---

## 📁 JS Architecture

| File | Responsibility |
|---|---|
| `data.js` | Static data (languages + 30 questions) |
| `state.js` | App state + localStorage read/write |
| `quiz.js` | Quiz session: start, answer, score, XP |
| `progress.js` | Render progress page components |
| `ui.js` | Navigation, cards, toast, helpers |
| `app.js` | DOMContentLoaded bootstrap |

---

## 📸 Pages

- **Home** — Hero section, stats bar, language card grid
- **Quizzes** — Language selector with topic tags
- **Quiz** — Active question with progress bar, code highlighting, instant feedback
- **Results** — Score ring, XP earned, retry/back options
- **Progress** — Overview stats, mastery bars, activity heatmap, achievements

---

## 👨‍💻 Author

Made with ❤️ as a college project.

---

## 📄 License

This project is open source under the [MIT License](LICENSE).
