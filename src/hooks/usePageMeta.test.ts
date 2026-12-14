import { renderHook } from '@testing-library/react'
import { usePageMeta } from './usePageMeta'

describe('usePageMeta', () => {
  const meta = document.createElement('meta')
  meta.name = 'description'

  beforeEach(() => {
    document.head.append(meta)
  })

  afterEach(() => {
    meta.remove()
  })

  it('sets the page title and description', () => {
    renderHook(() => usePageMeta('Inception', 'A thief who steals secrets from dreams.'))

    expect(document.title).toBe('Inception | Movie Catalog')
    expect(meta.content).toBe('A thief who steals secrets from dreams.')
  })

  it('falls back to the app title and description', () => {
    renderHook(() => usePageMeta())

    expect(document.title).toBe('Movie Catalog')
    expect(meta.content).toContain('Search movies')
  })
})
