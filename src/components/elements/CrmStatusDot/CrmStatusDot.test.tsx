import { CrmStatusDot } from '@/components/elements/CrmStatusDot'
import { render, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmStatusDot', () => {
  it.each([
    ['active', 'success'],
    ['error', 'danger'],
    ['warning', 'warning'],
    ['inProgress', 'info'],
  ] as const)('uses the semantic color for %s', (status, color) => {
    render(<CrmStatusDot status={status} ariaLabel={status} />)

    expect(screen.getByRole('img', { name: status })).toHaveStyle({
      backgroundColor: `var(--color-${color}-700)`,
    })
  })

  it('allows a custom color to override the status color', () => {
    render(<CrmStatusDot status='active' color='#123456' ariaLabel='Custom' />)

    expect(screen.getByRole('img', { name: 'Custom' })).toHaveStyle({ backgroundColor: '#123456' })
  })

  it('provides an accessible status description when used alone', () => {
    render(<CrmStatusDot ariaLabel='Published' />)

    expect(screen.getByRole('img', { name: 'Published' })).toHaveStyle({ width: '8px', height: '8px' })
  })

  it('is decorative when no description is provided', () => {
    const { container } = render(<CrmStatusDot />)

    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('supports a custom size and color', () => {
    render(<CrmStatusDot ariaLabel='Processing' size={12} color='#123456' />)

    expect(screen.getByRole('img', { name: 'Processing' })).toHaveStyle({
      width: '12px',
      height: '12px',
      backgroundColor: '#123456',
    })
  })
})
