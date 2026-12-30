import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORIES, type Category } from '../content/types'
import { questions } from '../content/loadQuestions'
import { AnswerPanel } from '../components/AnswerPanel'
import { DifficultyChip } from '../components/DifficultyChip'
import { HotMark } from '../components/HotMark'
import { callNumber, sortByShelf } from '../lib/callNumber'
import { filterQuestions } from '../lib/filterQuestions'
import { pickDailyQuestion, shuffleQuestions, todayKey } from '../lib/practice'
import { useProgress } from '../state/progressContext'

export function PracticeSessionPage() {
  const [params] = useSearchParams()
  const { progress, markQuestion } = useProgress()
  const mode = params.get('mode') ?? 'sequential'
  const categoryParam = params.get('category')
  const category = CATEGORIES.includes(categoryParam as Category)
    ? (categoryParam as Category)
    : 'all'

  const [sessionQuestions] = useState(() => {
    if (mode === 'daily') {
      const daily = pickDailyQuestion(questions, todayKey())
      return daily ? [daily] : []
    }
    if (mode === 'wrong') {
      return questions.filter((question) => progress.wrongIds.includes(question.id))
    }
    if (mode === 'favorites') {
      return questions.filter((question) => progress.favorites.includes(question.id))
    }

    const filtered = sortByShelf(filterQuestions(questions, { category }))
    return mode === 'random' ? shuffleQuestions(filtered) : filtered
  })

  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [known, setKnown] = useState(0)
  const [unknown, setUnknown] = useState(0)
  const current = sessionQuestions[index]
  const finished = sessionQuestions.length > 0 && index >= sessionQuestions.length

  if (sessionQuestions.length === 0) {
    return (
      <div className="empty-card">
        这一组暂时没有题目。<Link to="/practice">回到刷题页</Link>
      </div>
    )
  }

  if (finished) {
    return (
      <section className="result-card">
        <h1>练完了 {sessionQuestions.length} 题</h1>
        <p className="lead">
          会了 {known} 题，还不会 {unknown} 题。
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/review">
            去复习
          </Link>
          <Link className="btn btn-secondary" to="/practice">
            再来一组
          </Link>
        </div>
      </section>
    )
  }

  function handleMark(mark: 'known' | 'unknown') {
    markQuestion(current.id, mark)
    if (mark === 'known') setKnown((value) => value + 1)
    else setUnknown((value) => value + 1)
    setRevealed(false)
    setIndex((value) => value + 1)
  }

  return (
    <article className="question-sheet">
      <div className="practice-progress">
        <span className="call-no">
          {String(index + 1).padStart(2, '0')} / {String(sessionQuestions.length).padStart(2, '0')}
        </span>
        <div className="progress-track">
          <span style={{ width: `${((index + 1) / sessionQuestions.length) * 100}%` }} />
        </div>
      </div>
      <div className="sheet-head">
        <span className="call-no">{callNumber(current)}</span>
        <h1>{current.title}</h1>
      </div>
      <div className="tag-row">
        <span className="chip">{current.category}</span>
        <DifficultyChip difficulty={current.difficulty} />
        {current.hot ? <HotMark /> : null}
      </div>
      <p className="lead">{current.question}</p>
      {!revealed ? (
        <button className="btn btn-primary" type="button" onClick={() => setRevealed(true)}>
          我想好了，看答案
        </button>
      ) : (
        <>
          <AnswerPanel question={current} />
          <div className="hero-actions">
            <button className="btn btn-primary" type="button" onClick={() => handleMark('known')}>
              会了
            </button>
            <button className="btn btn-unknown" type="button" onClick={() => handleMark('unknown')}>
              还不会
            </button>
          </div>
        </>
      )}
    </article>
  )
}
