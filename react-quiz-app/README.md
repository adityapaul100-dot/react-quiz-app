# Quizzly – Online Quiz App

A timed multiple-choice quiz built with **React 18** and **Vite**.

## Features
- Choose from 3 topics (JavaScript, React, Web basics)
- Questions are shuffled on every attempt
- 20-second timer per question, with instant right/wrong feedback
- Progress bar and a full answer review at the end
- Best score per topic saved with `localStorage`
- Responsive layout with keyboard focus styles

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Add your own questions
Edit `src/data/questions.js`. Each question looks like:
```js
{ q: "Your question?", options: ["A", "B", "C", "D"], answer: 1 } // answer = index of correct option
```
Add a new key (e.g. `Python: [...]`) and it appears on the home screen automatically.

## Project structure
```
src/
├── App.jsx              # screen flow + scoring
├── components/
│   ├── StartScreen.jsx  # topic picker
│   ├── Quiz.jsx         # question, timer, feedback
│   └── Result.jsx       # score + review
├── data/questions.js    # quiz content
└── index.css
```

## Deploy to GitHub Pages
Build with `npm run build`, then publish the `dist/` folder (for example with the `gh-pages` package or a GitHub Actions workflow).

## Ideas to extend
Add a login/leaderboard backend, fetch questions from an API such as Open Trivia DB, or add difficulty levels.
