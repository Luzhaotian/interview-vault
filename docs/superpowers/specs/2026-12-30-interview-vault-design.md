# Interview Vault Design

Date: 2026-12-30

## Goal

Build a personal Chinese interview question bank for an AI frontend / fullstack engineer. The app supports two uses:

1. Browse and read answers
2. Practice questions in sequence or at random

It is a local React app, not a documentation or blog site.

## Users and constraints

- Primary user: the repo owner, preparing frontend, Go, Agent, and algorithm interviews
- UI language: Chinese
- No backend, login, or payment
- Progress stays in the browser
- Visual direction: youthful, fresh, rounded, AI-product style; light background, large radii, pill tags, soft cards

## Information architecture

Categories:

- JavaScript
- TypeScript
- Vue
- React
- 浏览器与网络
- 前端工程化
- Go
- Agent
- 算法

Difficulty values: `easy` | `medium` | `hard`, shown as 简单 / 中等 / 困难.

Each question has:

- `id`: stable slug
- `title`: interview question
- `category`: one of the categories above
- `difficulty`
- `tags`: short topic labels
- `question`: prompt shown before the answer
- `answerFocus`: short interview-ready points
- `answer`: full explanation in Markdown, may include code
- `followUps`: optional follow-up questions

Content lives as Markdown files with YAML frontmatter under `content/questions/<category>/`.

## Pages

### Home `/`

- Product name and one-line purpose
- Search box that jumps to matching questions
- Category cards with question counts
- Two primary actions: 进入题库, 开始刷题
- Progress summary: practiced count, known count, unknown count

### Library `/library` and `/library/:category`

- Left or top filters: category, difficulty, tag
- Search by title, tags, and answer text
- Question rows: title, difficulty chip, tags
- Clicking a row opens the question detail in browse mode

### Question detail `/q/:id`

- Title, category, difficulty, tags
- Question body
- Hidden answer by default, with 显示答案
- Answer focus, full answer, follow-ups
- Actions: 收藏, 上一题, 下一题
- Link into practice for the current filter set

### Practice hub `/practice`

- 顺序练习
- 随机练习
- Category practice
- Daily question
- Wrong-question review
- Favorites review

### Practice session `/practice/session`

- One question at a time
- User thinks, then reveals the answer
- Marks: 会了 / 还不会
- Session progress: current index / total
- After the last question, show a short result summary

### Review `/review`

- Tabs: 错题, 收藏
- Same question row pattern as the library
- Empty state when there is nothing to review

## Practice rules

- Sequential mode follows the current filtered list order
- Random mode shuffles the current filtered list once per session
- Daily question is chosen by date from the full bank and stays stable for that calendar day
- Marking 会了 or 还不会 writes progress immediately
- 还不会 adds the question to the wrong list
- 会了 removes it from the wrong list
- Favorites are independent of practice marks

## Local progress model

Storage key: `interview-vault-progress`

```ts
type ProgressState = {
  favorites: string[]
  wrongIds: string[]
  marks: Record<string, 'known' | 'unknown'>
  practicedIds: string[]
  lastPracticeAt?: string
}
```

If stored JSON is invalid, the app resets to an empty progress state.

## Visual design

- Background: warm off-white
- Surface: white cards with 20-24px radius
- Accent: fresh teal / mint, with a secondary warm highlight
- Difficulty chips: green / amber / coral
- Typography: rounded-friendly sans, large question titles, comfortable reading width
- Motion: short hover and reveal transitions, no heavy animation

## Architecture

- Vite + React + TypeScript
- React Router for pages
- Markdown rendered in the question and practice views
- A content loader reads question Markdown at build time
- A progress store wraps `localStorage`
- Filter and search helpers stay pure and unit-tested

## Initial content

Seed a usable first bank, not an empty shell:

- At least 4 questions in each category
- Mix of easy, medium, and hard
- Answers written for interview speaking: focus first, then explanation

## Out of scope for v1

- Account system
- Remote sync
- Live AI interviewer
- Online code judge
- User-generated comments
- Documentation-site navigation

## Success criteria

- User can browse by category and difficulty, search, and read answers
- User can run sequential and random practice, mark results, and review wrong questions
- Refreshing the page keeps favorites, marks, and wrong questions
- The UI looks like a rounded learning product, not a docs theme
- `npm run dev` starts the app locally
