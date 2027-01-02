import { parseQuestionMarkdown } from './parseQuestion'

const modules = import.meta.glob('../../content/questions/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

describe('question bank parse', () => {
  it('parses every markdown question with follow-up answers', () => {
    const entries = Object.entries(modules)
    expect(entries.length).toBe(385)

    for (const [file, raw] of entries) {
      let question
      try {
        question = parseQuestionMarkdown(raw)
      } catch (error) {
        throw new Error(`${file}: ${error instanceof Error ? error.message : String(error)}`)
      }

      const id = file.split('/').pop()?.replace(/\.md$/, '')
      expect(question.id, file).toBe(id)
      expect(question.followUps.length, file).toBeGreaterThanOrEqual(3)
      for (const followUp of question.followUps) {
        expect(followUp.question, file).not.toBe('')
        expect(followUp.answer, file).not.toBe('')
      }
    }
  })
})
