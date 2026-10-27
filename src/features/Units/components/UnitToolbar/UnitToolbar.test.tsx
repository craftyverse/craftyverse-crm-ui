import { act, fireEvent, renderWithProviders, screen } from '@/test'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { UnitToolbar } from './UnitToolbar'

describe('UnitToolbar', () => {
  afterEach(() => vi.useRealTimers())

  it('provides an accessible search and forwards debounced searches and clearing', () => {
    vi.useFakeTimers()
    const onSearch = vi.fn()
    renderWithProviders(<UnitToolbar onSearch={onSearch} />)
    const input = screen.getByRole('searchbox', { name: 'Search units' })
    expect(input).toHaveAttribute('placeholder', 'Search by name or code')
    expect(onSearch).toHaveBeenCalledExactlyOnceWith('')
    onSearch.mockClear()
    fireEvent.change(input, { target: { value: 'COMP101' } })
    act(() => vi.advanceTimersByTime(399))
    expect(onSearch).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))
    expect(onSearch).toHaveBeenCalledExactlyOnceWith('COMP101')
    fireEvent.click(screen.getByRole('button'))
    act(() => vi.advanceTimersByTime(400))
    expect(onSearch).toHaveBeenLastCalledWith('')
  })
})
