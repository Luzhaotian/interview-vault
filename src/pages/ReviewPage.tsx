import { useMemo, useState } from 'react'
import { questions } from '../content/loadQuestions'
import { QuestionList } from '../components/QuestionList'
import { sortByShelf } from '../lib/callNumber'
import { useProgress } from '../state/progressContext'

export function ReviewPage() {
  const { progress } = useProgress()
  const [tab, setTab] = useState<'wrong' | 'favorites'>('wrong')
  const list = useMemo(() => {
    const ids = tab === 'wrong' ? progress.wrongIds : progress.favorites
    return sortByShelf(questions.filter((question) => ids.includes(question.id)))
  }, [progress.favorites, progress.wrongIds, tab])

  return (
    <div className="stack-lg">
      <section className="page-intro">
        <h1>错题和收藏</h1>
      </section>
      <div className="pill-row review-tabs">
        <button
          className={`pill ${tab === 'wrong' ? 'is-active' : ''}`}
          type="button"
          onClick={() => setTab('wrong')}
        >
          错题 {progress.wrongIds.length}
        </button>
        <button
          className={`pill ${tab === 'favorites' ? 'is-active' : ''}`}
          type="button"
          onClick={() => setTab('favorites')}
        >
          收藏 {progress.favorites.length}
        </button>
      </div>
      {list.length === 0 ? (
        <div className="empty-card">
          {tab === 'wrong'
            ? '还没有错题。刷题时点“还不会”，就会出现在这里。'
            : '还没有收藏。看题时点收藏，方便回头再看。'}
        </div>
      ) : (
        <QuestionList questions={list} />
      )}
    </div>
  )
}
