import { DIFFICULTY_LABEL, type Difficulty } from '../content/types'

export function DifficultyChip({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`diff-mark diff-${difficulty}`}>
      <i aria-hidden="true" />
      {DIFFICULTY_LABEL[difficulty]}
    </span>
  )
}
