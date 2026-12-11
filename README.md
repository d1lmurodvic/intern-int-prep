# PrepLab — Frontend & AI Interview Preparation

A React + TypeScript + Vite starter built from the supplied Uzbek interview Q&A HTML source.

## Included
- Interview library with all 116 Q&A entries extracted from the supplied source (HTML, CSS, JavaScript, React, AI Engineering).
- Search, topic and difficulty filters, expandable answers, bookmarks.
- Quiz practice and exam modes, shuffled questions, multiple question formats, hints, answer feedback, question map, timer, early finish and answer review.
- Local progress analytics, attempt history, CSV export and local leaderboard.
- Coding challenge workspace with editable TypeScript/JS/CSS snippets, guided test cases and reference solutions.
- Optional AI tutor endpoint integration via `VITE_AI_TUTOR_ENDPOINT`.
- Light/dark theme and responsive layout.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Important implementation notes

- This is a frontend-only starter. User name, bookmarks, attempts, theme and leaderboard are stored in the current browser's `localStorage`.
- The leaderboard is local to one browser/device. A shared leaderboard requires authentication and a database/API.
- Coding Lab is currently a guided editor/checklist. It does **not** execute arbitrary user code. Add a secure sandboxed execution service before enabling real code execution.
- AI Tutor is integration-ready but does not pretend to be an AI without a backend. Set `VITE_AI_TUTOR_ENDPOINT` to your own server-side proxy. Keep provider API keys on the server, never in frontend environment variables.
- `public/original-interview-reference.html` preserves the original uploaded HTML file.
- The extracted interview Q&A is in `src/data/interviewQuestions.json` and can be edited independently.

## Suggested next engineering steps
1. Add backend auth + database for real accounts, shared leaderboard and cross-device progress.
2. Add secure code execution using isolated containers or a trusted judge API with time/memory limits.
3. Add server-side AI tutor with rate limiting, moderation, and per-user usage limits.
4. Expand the quiz bank and add admin question management.
