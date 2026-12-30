import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { questions } from '../content/loadQuestions'
import { HotMark } from '../components/HotMark'
import { QuestionList } from '../components/QuestionList'
import { callNumber, sortByShelf } from '../lib/callNumber'
import { filterQuestions } from '../lib/filterQuestions'
import { pickDailyQuestion, todayKey } from '../lib/practice'
import { useProgress } from '../state/progressContext'

export function HomePage() {
  const navigate = useNavigate()
  const { progress } = useProgress()
  const [query, setQuery] = useState('')
  const daily = pickDailyQuestion(questions, todayKey())
  const results = useMemo(
    () => (query.trim() ? filterQuestions(questions, { query }).slice(0, 5) : []),
    [query],
  )
  const knownCount = Object.values(progress.marks).filter((mark) => mark === 'known').length
  const recent = sortByShelf(questions).slice(0, 6)

  return (
    <div className="home">
      <section className="home-pair">
        {daily ? (
          <article className="catalog-card daily-card">
            <div className="sheet-head">
              <span className="call-no">{callNumber(daily)}</span>
              <h1>{daily.title}</h1>
            </div>
            <p className="lead">每日一题 · {daily.category} · 先自己组织一遍回答，再翻开对照。</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/practice/session?mode=daily">
                开始这题
              </Link>
              <Link className="btn btn-secondary" to="/practice">
                开始刷题
              </Link>
            </div>
          </article>
        ) : null}

        <section className="catalog-card">
          <h2>查题</h2>
          <form
            className="search-bar"
            onSubmit={(event) => {
              event.preventDefault()
              navigate(`/library?q=${encodeURIComponent(query.trim())}`)
            }}
          >
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜题目，比如 事件循环、RAG"
              aria-label="搜索题目"
            />
            <button className="btn btn-primary" type="submit">
              搜索
            </button>
          </form>
          {results.length > 0 ? (
            <div className="search-suggest">
              {results.map((question) => (
                <Link key={question.id} to={`/q/${question.id}`}>
                  <span className="call-no">{callNumber(question)}</span>
                  {question.title}
                  {question.hot ? <HotMark /> : null}
                </Link>
              ))}
            </div>
          ) : null}
          <dl className="stat-row">
            <div>
              <dt>在库</dt>
              <dd>{questions.length}</dd>
            </div>
            <div>
              <dt>已练</dt>
              <dd>{progress.practicedIds.length}</dd>
            </div>
            <div>
              <dt>会了</dt>
              <dd>{knownCount}</dd>
            </div>
            <div>
              <dt>还不会</dt>
              <dd>{progress.wrongIds.length}</dd>
            </div>
          </dl>
          <Link className="btn btn-secondary" to="/library">
            进入题库
          </Link>
        </section>
      </section>

      <section className="home-recent">
        <div className="section-head">
          <h2>架上近题</h2>
          <Link to="/library">查看全部</Link>
        </div>
        <QuestionList questions={recent} />
      </section>
    </div>
  )
}
