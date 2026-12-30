import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Question } from '../content/types'

export function AnswerPanel({ question }: { question: Question }) {
  return (
    <div className="answer-panel">
      <section>
        <h2>回答重点</h2>
        <p className="focus-text">{question.answerFocus}</p>
      </section>
      <section className="markdown-body">
        <Markdown remarkPlugins={[remarkGfm]}>{question.answer}</Markdown>
      </section>
      {question.followUps.length > 0 ? (
        <section>
          <h2>可能追问</h2>
          <ul className="follow-list">
            {question.followUps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
