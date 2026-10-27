import { useDebounceValue } from '@/hooks/useDebounceValue/useDebounceValue'
import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('useDebounceValue', () => {
  beforeEach(() => vi.useFakeTimers())

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('initializes both values from initValue', () => {
    const { result } = renderHook(() => useDebounceValue({ initValue: 'math', delay: 400 }))

    expect(result.current.searchQuery).toBe('math')
    expect(result.current.debouncedSearchQuery).toBe('math')
  })

  it('updates the input immediately and the debounced value after the delay', () => {
    const { result } = renderHook(() => useDebounceValue({ initValue: '', delay: 400 }))

    act(() => result.current.setSearchQuery('math'))
    expect(result.current.searchQuery).toBe('math')
    expect(result.current.debouncedSearchQuery).toBe('')

    act(() => vi.advanceTimersByTime(399))
    expect(result.current.debouncedSearchQuery).toBe('')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current.debouncedSearchQuery).toBe('math')
  })

  it('restarts the delay on each update and publishes only the latest value', () => {
    const { result } = renderHook(() => useDebounceValue({ initValue: '', delay: 400 }))

    act(() => result.current.setSearchQuery('math'))
    act(() => vi.advanceTimersByTime(300))
    act(() => result.current.setSearchQuery('maths'))
    act(() => vi.advanceTimersByTime(399))

    expect(result.current.searchQuery).toBe('maths')
    expect(result.current.debouncedSearchQuery).toBe('')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current.debouncedSearchQuery).toBe('maths')
  })

  it('debounces clearing a value', () => {
    const { result } = renderHook(() => useDebounceValue({ initValue: 'math', delay: 400 }))

    act(() => result.current.setSearchQuery(''))
    expect(result.current.searchQuery).toBe('')
    expect(result.current.debouncedSearchQuery).toBe('math')

    act(() => vi.advanceTimersByTime(400))
    expect(result.current.debouncedSearchQuery).toBe('')
  })

  it('restarts a pending update using the new delay when delay changes', () => {
    const { result, rerender } = renderHook(({ delay }) => useDebounceValue({ initValue: '', delay }), {
      initialProps: { delay: 400 },
    })

    act(() => result.current.setSearchQuery('math'))
    act(() => vi.advanceTimersByTime(200))
    rerender({ delay: 800 })
    act(() => vi.advanceTimersByTime(799))
    expect(result.current.debouncedSearchQuery).toBe('')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current.debouncedSearchQuery).toBe('math')
  })

  it('clears its pending timer on unmount', () => {
    const { result, unmount } = renderHook(() => useDebounceValue({ initValue: '', delay: 400 }))

    act(() => result.current.setSearchQuery('math'))
    expect(vi.getTimerCount()).toBe(1)

    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
