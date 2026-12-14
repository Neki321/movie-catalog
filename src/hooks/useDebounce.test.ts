import { act, renderHook } from '@testing-library/react'
import { useDebounce } from './useDebounce'

function renderDebounce() {
  return renderHook(({ value }) => useDebounce(value, 500), { initialProps: { value: 'a' } })
}

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the first value at once', () => {
    const { result } = renderDebounce()

    expect(result.current).toBe('a')
  })

  it('returns a new value only after the delay', () => {
    const { result, rerender } = renderDebounce()

    rerender({ value: 'ab' })
    act(() => vi.advanceTimersByTime(499))
    expect(result.current).toBe('a')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe('ab')
  })

  it('starts waiting again when the value changes before the delay ends', () => {
    const { result, rerender } = renderDebounce()

    rerender({ value: 'ab' })
    act(() => vi.advanceTimersByTime(300))
    rerender({ value: 'abc' })
    act(() => vi.advanceTimersByTime(300))
    expect(result.current).toBe('a')

    act(() => vi.advanceTimersByTime(200))
    expect(result.current).toBe('abc')
  })
})
