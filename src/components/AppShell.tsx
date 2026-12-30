import { NavLink, Outlet } from 'react-router-dom'
import { CATEGORIES } from '../content/types'
import { questions } from '../content/loadQuestions'
import { shelfCode } from '../lib/callNumber'

export function AppShell() {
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
          <NavLink to="/library">题库</NavLink>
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
                className="shelf-link"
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
