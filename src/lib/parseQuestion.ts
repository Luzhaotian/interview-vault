import {
  CATEGORIES,
  type Category,
  type Difficulty,
  type FollowUp,
  type Question,
} from '../content/types'

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard']

function parseFrontmatter(raw: string): {
  data: Record<string, string | string[]>
  followUps: FollowUp[]
  body: string
} {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) {
    throw new Error('Question markdown must start with YAML frontmatter')
  }

  const data: Record<string, string | string[]> = {}
  const followUps: FollowUp[] = []
  let currentListKey: string | null = null
  let currentFollowUp: FollowUp | null = null
  let readingFollowAnswer = false

  for (const line of match[1].split('\n')) {
    const followQuestion = line.match(/^\s+-\s+question:\s*(.*)$/)
    if (followQuestion && currentListKey === 'followUps') {
      currentFollowUp = { question: followQuestion[1].trim(), answer: '' }
      followUps.push(currentFollowUp)
      readingFollowAnswer = false
      continue
    }

    const followAnswer = line.match(/^\s+answer:\s*(.*)$/)
    if (followAnswer && currentFollowUp) {
      currentFollowUp.answer = followAnswer[1].trim()
      readingFollowAnswer = true
      continue
    }

    if (readingFollowAnswer && currentFollowUp && /^\s+\S/.test(line) && !/^\s+-\s+/.test(line)) {
      currentFollowUp.answer = currentFollowUp.answer
        ? `${currentFollowUp.answer} ${line.trim()}`
        : line.trim()
      continue
    }

    const listItem = line.match(/^\s+-\s+(.*)$/)
    if (listItem && currentListKey && currentListKey !== 'followUps') {
      const current = data[currentListKey]
      if (Array.isArray(current)) {
        current.push(listItem[1].trim())
      }
      continue
    }

    const pair = line.match(/^([A-Za-z][\w]*):\s*(.*)$/)
    if (!pair) {
      continue
    }

    const [, key, value] = pair
    if (value === '') {
      currentListKey = key
      currentFollowUp = null
      readingFollowAnswer = false
      if (key !== 'followUps') {
        data[key] = []
      }
      continue
    }

    currentListKey = null
    currentFollowUp = null
    readingFollowAnswer = false
    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
      continue
    }

    data[key] = value.trim()
  }

  for (const item of followUps) {
    if (!item.question || !item.answer) {
      throw new Error('Each follow-up needs both question and answer')
    }
  }

  return { data, followUps, body: match[2].trim() }
}

function asString(value: string | string[] | undefined, field: string): string {
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`Missing ${field}`)
  }
  return value
}

function asStringArray(value: string | string[] | undefined): string[] {
  if (!value) return []
  return Array.isArray(value) ? value : [value]
}

export function parseQuestionMarkdown(raw: string): Question {
  const { data, followUps, body } = parseFrontmatter(raw.replace(/\r\n/g, '\n'))
  const category = asString(data.category, 'category')
  const difficulty = asString(data.difficulty, 'difficulty')

  if (!CATEGORIES.includes(category as Category)) {
    throw new Error(`Unknown category: ${category}`)
  }
  if (!DIFFICULTIES.includes(difficulty as Difficulty)) {
    throw new Error(`Unknown difficulty: ${difficulty}`)
  }

  return {
    id: asString(data.id, 'id'),
    title: asString(data.title, 'title'),
    category: category as Category,
    difficulty: difficulty as Difficulty,
    tags: asStringArray(data.tags),
    hot: data.hot === 'true',
    question: asString(data.question, 'question'),
    answerFocus: asString(data.answerFocus, 'answerFocus'),
    answer: body,
    followUps,
  }
}
