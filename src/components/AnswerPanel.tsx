import { Children, isValidElement, type ComponentProps } from 'react'
import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import type { Question } from '../content/types'

const LANGUAGE_LABEL: Record<string, string> = {
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  tsx: 'TSX',
  typescript: 'TypeScript',
  go: 'Go',
  java: 'Java',
  vue: 'Vue',
}

function languageFromClass(className?: string) {
  return className?.match(/language-([\w-]+)/)?.[1]
}

function CodeBlock({
  children,
  node: _node,
  ...props
}: ComponentProps<'pre'> & { node?: unknown }) {
  const child = Children.toArray(children)[0]
  const className = isValidElement<{ className?: string }>(child)
    ? child.props.className
    : undefined
  const language = languageFromClass(className)
  const label = language ? (LANGUAGE_LABEL[language] ?? language) : null

  return (
    <div className="code-block">
      {label ? <div className="code-lang">{label}</div> : null}
      <pre {...props}>{children}</pre>
    </div>
  )
}

export function AnswerPanel({ question }: { question: Question }) {
  return (
    <div className="answer-panel">
      <section>
        <h2>回答重点</h2>
        <p className="focus-text">{question.answerFocus}</p>
      </section>
      <section className="markdown-body">
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[[rehypeHighlight, { aliases: { xml: ['vue'] } }]]}
          components={{ pre: CodeBlock }}
        >
          {question.answer}
        </Markdown>
      </section>
      {question.followUps.length > 0 ? (
        <section>
          <h2>可能追问</h2>
          <ul className="follow-list">
            {question.followUps.map((item) => (
              <li key={item.question}>
                <p className="follow-q">{item.question}</p>
                <p className="follow-a">{item.answer}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
