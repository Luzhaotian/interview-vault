import { useMemo, useState, type ReactNode } from 'react'
import type { ProgressState } from '../content/types'
import { loadProgress, markQuestion, saveProgress, toggleFavorite } from '../lib/progress'
import { ProgressContext, type ProgressContextValue } from './progressContext'

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      toggleFavorite: (id) => {
        setProgress((current) => {
          const next = toggleFavorite(current, id)
          saveProgress(next)
          return next
        })
      },
      markQuestion: (id, mark) => {
        setProgress((current) => {
          const next = markQuestion(current, id, mark)
          saveProgress(next)
          return next
        })
      },
    }),
    [progress],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}
