import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getQuestionById, questions } from '../content/loadQuestions'
import { AnswerPanel } from '../components/AnswerPanel'
import { DifficultyChip } from '../components/DifficultyChip'
import { HotMark } from '../components/HotMark'
import { callNumber } from '../lib/callNumber'
import { useProgress } from '../state/progressContext'

export function QuestionPage() {
  const { id = '' } = useParams()
  return <QuestionDetail key={id} id={id} />
}

function QuestionDetail({ id }: { id: string }) {
  const question = getQuestionById(id)
  const { progress, toggleFavorite } = useProgress()
  const [revealed, setRevealed] = useState(true)

  if (!question) {
    return (
      <div className="empty-card">
        没有找到这道题。<Link to="/library">回到题库</Link>
      </div>
    )
  }

  const sameCategory = questions.filter((item) => item.category === question.category)
  const index = sameCategory.findIndex((item) => item.id === question.id)
  const prev = sameCategory[index - 1]
  const next = sameCategory[index + 1]
  const favorited = progress.favorites.includes(question.id)

  return (
    <article className="question-sheet">
      <Link className="back-link" to={`/library/${encodeURIComponent(question.category)}`}>
        返回 {question.category} 架
      </Link>
      <div className="sheet-head">
        <span className="call-no">{callNumber(question)}</span>
        <h1>{question.title}</h1>
      </div>
      <div className="tag-row">
        <span className="chip">{question.category}</span>
        <DifficultyChip difficulty={question.difficulty} />
        {question.hot ? <HotMark /> : null}
        {question.tags.map((tag) => (
          <span key={tag} className="chip chip-ghost">
            {tag}
          </span>
        ))}
      </div>
      <p className="lead">{question.question}</p>
      <div className="hero-actions">
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => setRevealed((value) => !value)}
        >
          {revealed ? '收起答案' : '显示答案'}
        </button>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => toggleFavorite(question.id)}
        >
          {favorited ? '已收藏' : '收藏'}
        </button>
        <Link
          className="btn btn-ghost"
          to={`/practice/session?mode=sequential&category=${encodeURIComponent(question.category)}`}
        >
          练习这一架
        </Link>
      </div>
      {revealed ? (
        <AnswerPanel question={question} />
      ) : (
        <p className="muted">先自己组织一遍回答，再展开对照。</p>
      )}
      <div className="pager">
        {prev ? (
          <Link to={`/q/${prev.id}`}>
            上一题 · {callNumber(prev)} {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/q/${next.id}`}>
            下一题 · {callNumber(next)} {next.title}
          </Link>
        ) : (
          <span />
        )}
      </div>
    </article>
  )
}
