import { Link } from 'react-router-dom'
import type { Question } from '../content/types'
import { callNumber } from '../lib/callNumber'
import { DifficultyChip } from './DifficultyChip'
import { HotMark } from './HotMark'

export function QuestionList({ questions }: { questions: Question[] }) {
  if (questions.length === 0) {
    return <div className="empty-card">没有符合条件的题目。换个分类、难度或关键词再试。</div>
  }

  return (
    <div className="question-list">
      {questions.map((question) => (
        <Link key={question.id} className="question-row" to={`/q/${question.id}`}>
          <span className="call-no">{callNumber(question)}</span>
          <div>
            <h3>
              {question.title}
              {question.hot ? <HotMark /> : null}
            </h3>
            <p className="question-meta">
              {question.category}
              {question.tags.length > 0 ? ` · ${question.tags.join(' · ')}` : ''}
            </p>
          </div>
          <DifficultyChip difficulty={question.difficulty} />
        </Link>
      ))}
    </div>
  )
}
