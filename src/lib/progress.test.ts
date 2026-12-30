import {
  EMPTY_PROGRESS,
  loadProgress,
  markQuestion,
  saveProgress,
  toggleFavorite,
} from './progress'

describe('progress store', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('resets invalid stored JSON', () => {
    localStorage.setItem('interview-vault-progress', '{bad')
    expect(loadProgress()).toEqual(EMPTY_PROGRESS)
  })

  it('marks unknown questions as wrong and known questions as cleared', () => {
    let state = markQuestion(EMPTY_PROGRESS, 'js-closure', 'unknown')
    expect(state.wrongIds).toEqual(['js-closure'])
    expect(state.marks['js-closure']).toBe('unknown')

    state = markQuestion(state, 'js-closure', 'known')
    expect(state.wrongIds).toEqual([])
    expect(state.marks['js-closure']).toBe('known')
    expect(state.practicedIds).toContain('js-closure')
  })

  it('toggles favorites independently from marks', () => {
    const favorited = toggleFavorite(EMPTY_PROGRESS, 'vue-ref')
    expect(favorited.favorites).toEqual(['vue-ref'])
    expect(toggleFavorite(favorited, 'vue-ref').favorites).toEqual([])
  })

  it('persists progress', () => {
    const state = toggleFavorite(EMPTY_PROGRESS, 'go-slice')
    saveProgress(state)
    expect(loadProgress().favorites).toEqual(['go-slice'])
  })
})
