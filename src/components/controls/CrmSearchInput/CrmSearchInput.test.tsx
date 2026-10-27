import { CrmSearchInput } from '@/components/controls/CrmSearchInput/CrmSearchInput'
import { act, fireEvent, renderWithProviders, screen } from '@/test'
import { afterEach, describe, expect, it, vi } from 'vitest'

describe('CrmSearchInput', () => {
  afterEach(() => vi.useRealTimers())

  it('searches only after typing stops for the debounce delay', () => {
    vi.useFakeTimers()
    const onSearch = vi.fn()
    renderWithProviders(<CrmSearchInput label='Search units' onSearch={onSearch} debounceMs={400} />)
    onSearch.mockClear()

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'math' } })
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
    act(() => vi.advanceTimersByTime(300))
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'maths' } })
    act(() => vi.advanceTimersByTime(399))
    expect(onSearch).not.toHaveBeenCalled()

    act(() => vi.advanceTimersByTime(1))
    expect(onSearch).toHaveBeenCalledExactlyOnceWith('maths')
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('debounces clearing the search value', () => {
    vi.useFakeTimers()
    const onSearch = vi.fn()
    renderWithProviders(<CrmSearchInput onSearch={onSearch} initialValue='math' />)
    onSearch.mockClear()

    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('searchbox')).toHaveValue('')
    expect(onSearch).not.toHaveBeenCalled()

    act(() => vi.advanceTimersByTime(400))
    expect(onSearch).toHaveBeenCalledExactlyOnceWith('')
  })
})
