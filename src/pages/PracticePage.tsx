import { Link } from 'react-router-dom'
import { CATEGORIES } from '../content/types'
import { questions } from '../content/loadQuestions'
import { pickDailyQuestion, todayKey } from '../lib/practice'
import { callNumber, shelfCode } from '../lib/callNumber'
import { useProgress } from '../state/progressContext'

export function PracticePage() {
  const { progress } = useProgress()
  const daily = pickDailyQuestion(questions, todayKey())

  return (
    <div className="stack-lg">
      <section className="page-intro">
        <h1>选一种练法</h1>
        <p className="lead">先自己想，再看答案，最后标记会不会。</p>
      </section>

      <div className="mode-list">
        <Link className="mode-row mode-row-primary" to="/practice/session?mode=sequential">
          <span className="call-no">SEQ</span>
          <div>
            <h2>顺序练习</h2>
            <p>按题库顺序把 {questions.length} 道题过一遍。</p>
          </div>
        </Link>
        <Link className="mode-row" to="/practice/session?mode=random">
          <span className="call-no">RND</span>
          <div>
            <h2>随机练习</h2>
            <p>打乱顺序，检查是不是真的会。</p>
          </div>
        </Link>
        <Link className="mode-row" to="/practice/session?mode=daily">
          <span className="call-no">{daily ? callNumber(daily) : 'DAY'}</span>
          <div>
            <h2>每日一题</h2>
            <p>{daily ? daily.title : '今天还没有题目'}</p>
          </div>
        </Link>
        <Link className="mode-row" to="/practice/session?mode=wrong">
          <span className="call-no">{String(progress.wrongIds.length).padStart(2, '0')}</span>
          <div>
            <h2>错题重练</h2>
            <p>把还不会的题再过一遍。</p>
          </div>
        </Link>
        <Link className="mode-row" to="/practice/session?mode=favorites">
          <span className="call-no">{String(progress.favorites.length).padStart(2, '0')}</span>
          <div>
            <h2>收藏练习</h2>
            <p>只练你标过的重点题。</p>
          </div>
        </Link>
      </div>

      <section className="catalog-card">
        <h2>按架位练习</h2>
        <div className="pill-row">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              className="pill"
              to={`/practice/session?mode=sequential&category=${encodeURIComponent(category)}`}
            >
              {shelfCode(category)} · {category}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
