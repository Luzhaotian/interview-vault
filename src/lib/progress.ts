import type { PracticeMark, ProgressState } from '../content/types'

export const PROGRESS_KEY = 'interview-vault-progress'

export const EMPTY_PROGRESS: ProgressState = {
  favorites: [],
  wrongIds: [],
  marks: {},
  practicedIds: [],
}

function unique(ids: string[]): string[] {
  return [...new Set(ids)]
}

function isProgressState(value: unknown): value is ProgressState {
  if (!value || typeof value !== 'object') return false
  const state = value as ProgressState
  return (
    Array.isArray(state.favorites) &&
    Array.isArray(state.wrongIds) &&
    Array.isArray(state.practicedIds) &&
    typeof state.marks === 'object' &&
    state.marks !== null
  )
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return { ...EMPTY_PROGRESS, marks: {} }
    const parsed: unknown = JSON.parse(raw)
    if (!isProgressState(parsed)) {
      return { ...EMPTY_PROGRESS, marks: {} }
    }
    return {
      favorites: unique(parsed.favorites),
      wrongIds: unique(parsed.wrongIds),
      marks: parsed.marks,
      practicedIds: unique(parsed.practicedIds),
      lastPracticeAt: parsed.lastPracticeAt,
    }
  } catch {
    return { ...EMPTY_PROGRESS, marks: {} }
  }
}

export function saveProgress(state: ProgressState): void {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(state))
}

export function toggleFavorite(state: ProgressState, id: string): ProgressState {
  const exists = state.favorites.includes(id)
  return {
    ...state,
    favorites: exists ? state.favorites.filter((item) => item !== id) : [...state.favorites, id],
  }
}

export function markQuestion(state: ProgressState, id: string, mark: PracticeMark): ProgressState {
  const wrongIds =
    mark === 'unknown'
      ? unique([...state.wrongIds, id])
      : state.wrongIds.filter((item) => item !== id)

  return {
    ...state,
    wrongIds,
    marks: { ...state.marks, [id]: mark },
    practicedIds: unique([...state.practicedIds, id]),
    lastPracticeAt: new Date().toISOString(),
  }
}
