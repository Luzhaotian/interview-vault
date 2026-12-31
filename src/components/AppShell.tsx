import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { CATEGORIES, type Category } from '../content/types'
import { getQuestionById, questions } from '../content/loadQuestions'
import { shelfCode } from '../lib/callNumber'

function activeShelfCategory(pathname: string): Category | undefined {
  const libraryMatch = pathname.match(/^\/library\/([^/]+)$/)
  if (libraryMatch) {
    const category = decodeURIComponent(libraryMatch[1])
    return CATEGORIES.includes(category as Category) ? (category as Category) : undefined
  }

  const questionMatch = pathname.match(/^\/q\/([^/]+)$/)
  if (!questionMatch) return undefined
  return getQuestionById(questionMatch[1])?.category
}

export function AppShell() {
  const { pathname } = useLocation()
  const shelfCategory = activeShelfCategory(pathname)
  const libraryActive =
    pathname === '/library' || pathname.startsWith('/library/') || pathname.startsWith('/q/')

  return (
    <div className="app-shell">
      <aside className="rail">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            IV
          </span>
          面试题库
        </NavLink>
        <nav className="rail-nav" aria-label="主导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          <NavLink to="/library" className={libraryActive ? 'active' : undefined}>
            题库
          </NavLink>
          <NavLink to="/practice">刷题</NavLink>
          <NavLink to="/review">复习</NavLink>
        </nav>
        <div className="shelf-list" aria-label="分类架位">
          <p className="shelf-label">架位</p>
          {CATEGORIES.map((category) => {
            const count = questions.filter((question) => question.category === category).length
            return (
              <NavLink
                key={category}
                to={`/library/${encodeURIComponent(category)}`}
                className={({ isActive }) =>
                  ['shelf-link', isActive || shelfCategory === category ? 'active' : '']
                    .filter(Boolean)
                    .join(' ')
                }
              >
                <span className="shelf-code">{shelfCode(category)}</span>
                <span>{category}</span>
                <span className="shelf-count">{count}</span>
              </NavLink>
            )
          })}
        </div>
      </aside>
      <main className="stage">
        <Outlet />
      </main>
    </div>
  )
}
