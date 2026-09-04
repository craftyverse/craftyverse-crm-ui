import { CrmCountdownTimer } from '@/components/elements/CrmCountdownTimer/CrmCountdownTimer'
import { act, renderWithProviders, screen } from '@/test'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('CrmCountdownTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-28T10:00:00.000Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('formats the remaining duration before the timer starts', () => {
    renderWithProviders(<CrmCountdownTimer autoStart={false} className='timer' durationMs={65_000} />)

    const timer = screen.getByText('1:05')

    expect(timer).toBeInTheDocument()
    expect(timer).toHaveClass('timer')
  })

  it('counts down and calls onComplete when the duration elapses', async () => {
    const onComplete = vi.fn()

    renderWithProviders(<CrmCountdownTimer autoStart durationMs={1_000} onComplete={onComplete} />)

    expect(screen.getByText('0:01')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_250)
    })

    expect(screen.getByText('0:00')).toBeInTheDocument()
    expect(onComplete).toHaveBeenCalledOnce()
  })

  it('can complete without an onComplete handler', async () => {
    renderWithProviders(<CrmCountdownTimer autoStart durationMs={500} />)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(750)
    })

    expect(screen.getByText('0:00')).toBeInTheDocument()
  })
})
