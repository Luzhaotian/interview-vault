# Interview Vault Implementation Plan

> **For agentic workers:** Implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local React interview vault with browse-and-read and practice modes.

**Architecture:** Vite React app loads Markdown questions at build time, filters them in pure helpers, and stores progress in `localStorage`. Pages cover home, library, question detail, practice, and review.

**Tech Stack:** Vite, React, TypeScript, React Router, react-markdown, Vitest

---

## File structure

- `content/questions/**/*.md` — question source
- `src/content/loadQuestions.ts` — parse Markdown into question objects
- `src/content/types.ts` — shared types
- `src/lib/filterQuestions.ts` — search and filter
- `src/lib/practice.ts` — sequential, random, daily selection
- `src/lib/progress.ts` — localStorage progress
- `src/pages/*.tsx` — route pages
- `src/components/*.tsx` — shared UI
- `src/styles.css` — visual system
- `src/lib/*.test.ts` — unit tests

### Task 1: Scaffold app

- [ ] Create Vite React TypeScript app
- [ ] Add router, markdown, and test dependencies
- [ ] Add Vitest config

### Task 2: Content model and helpers

- [ ] Define types and Markdown loader
- [ ] Implement filter, search, practice selection, progress store
- [ ] Add unit tests for helpers

### Task 3: Seed questions

- [ ] Add at least 4 Markdown questions per category
- [ ] Mix easy, medium, and hard

### Task 4: UI

- [ ] Build shell, home, library, question detail, practice, review
- [ ] Apply rounded youthful visual system
- [ ] Persist favorites, marks, and wrong questions

### Task 5: Verify

- [ ] Run unit tests
- [ ] Run production build
- [ ] Exercise browse and practice flows in the browser
