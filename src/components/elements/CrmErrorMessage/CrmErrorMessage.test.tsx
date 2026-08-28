import { CrmErrorMessage } from '@/components/elements/CrmErrorMessage/CrmErrorMessage'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

const { reduceMotion } = vi.hoisted(() => ({
  reduceMotion: vi.fn(() => false),
}))

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()

  return {
    ...actual,
    useReducedMotion: () => reduceMotion(),
  }
})

describe('CrmErrorMessage', () => {
  it('announces the message as an alert', () => {
    renderWithProviders(<CrmErrorMessage id='email-error'>Enter an email address</CrmErrorMessage>)

    const alert = screen.getByRole('alert')

    expect(alert).toHaveAttribute('id', 'email-error')
    expect(alert).toHaveTextContent('Enter an email address')
  })

  it('renders without motion when the user prefers reduced motion', () => {
    reduceMotion.mockReturnValue(true)

    renderWithProviders(<CrmErrorMessage id='email-error'>Enter an email address</CrmErrorMessage>)

    expect(screen.getByRole('alert')).toHaveTextContent('Enter an email address')
    reduceMotion.mockReturnValue(false)
  })
})
