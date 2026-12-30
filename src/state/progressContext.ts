import { createContext, useContext } from 'react'
import type { PracticeMark, ProgressState } from '../content/types'

export type ProgressContextValue = {
  progress: ProgressState
  toggleFavorite: (id: string) => void
  markQuestion: (id: string, mark: PracticeMark) => void
}

export const ProgressContext = createContext<ProgressContextValue | null>(null)

export function useProgress() {
  const value = useContext(ProgressContext)
  if (!value) {
    throw new Error('useProgress must be used within ProgressProvider')
  }
  return value
}
