import { useMemo } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { CATEGORIES, resolveCategory, type Difficulty } from '../content/types'
import { questions } from '../content/loadQuestions'
import { QuestionList } from '../components/QuestionList'
import { filterQuestions } from '../lib/filterQuestions'
import { shelfCode, sortByShelf } from '../lib/callNumber'

const DIFFICULTIES: Array<Difficulty | 'all'> = ['all', 'easy', 'medium', 'hard']
const DIFFICULTY_TEXT = { all: '全部难度', easy: '简单', medium: '中等', hard: '困难' }

export function LibraryPage() {
  const { category: categoryParam } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const decodedCategory = categoryParam ? decodeURIComponent(categoryParam) : 'all'
  const resolvedCategory = resolveCategory(decodedCategory)
  const category = resolvedCategory ?? 'all'
  const difficulty = (searchParams.get('difficulty') as Difficulty | 'all' | null) ?? 'all'
  const query = searchParams.get('q') ?? ''
  const hotOnly = searchParams.get('hot') === '1'

  const filtered = useMemo(
    () =>
      sortByShelf(
        filterQuestions(questions, {
          category,
          difficulty: DIFFICULTIES.includes(difficulty) ? difficulty : 'all',
          query,
          hot: hotOnly,
        }),
      ),
    [category, difficulty, query, hotOnly],
  )

  if (decodedCategory === '前端工程化') {
    return <Navigate to={`/library/${encodeURIComponent('全站工程化')}`} replace />
  }

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setSearchParams(next)
  }

  return (
    <div className="stack-lg">
      <section className="page-intro library-intro">
        <div className="sheet-head">
          <span className="call-no">{category === 'all' ? '全部' : shelfCode(category)}</span>
          <h1>{category === 'all' ? '全部题目' : category}</h1>
        </div>
        <div className="library-intro-actions">
          <span className="muted">{filtered.length} 题</span>
          <Link
            className="btn btn-primary"
            to={`/practice/session?mode=sequential${category === 'all' ? '' : `&category=${encodeURIComponent(category)}`}`}
          >
            练习当前列表
          </Link>
        </div>
      </section>

      <div className="toolbar">
        <input
          value={query}
          onChange={(event) => updateParam('q', event.target.value)}
          placeholder="在题库中搜索"
          aria-label="在题库中搜索"
        />
        <div className="pill-row">
          <Link className={`pill ${category === 'all' ? 'is-active' : ''}`} to="/library">
            全部
          </Link>
          {CATEGORIES.map((item) => (
            <Link
              key={item}
              className={`pill ${category === item ? 'is-active' : ''}`}
              to={`/library/${encodeURIComponent(item)}`}
            >
              {item}
            </Link>
          ))}
        </div>
        <div className="pill-row">
          <button
            className={`pill ${hotOnly ? 'is-active' : ''}`}
            type="button"
            onClick={() => updateParam('hot', hotOnly ? '' : '1')}
          >
            高频
          </button>
          {DIFFICULTIES.map((item) => (
            <button
              key={item}
              className={`pill ${difficulty === item ? 'is-active' : ''}`}
              type="button"
              onClick={() => updateParam('difficulty', item)}
            >
              {DIFFICULTY_TEXT[item]}
            </button>
          ))}
        </div>
      </div>

      <QuestionList questions={filtered} />
    </div>
  )
}
