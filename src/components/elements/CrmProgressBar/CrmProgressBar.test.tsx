import { CrmProgressBar } from '@/components/elements/CrmProgressBar/CrmProgressBar'
import { render, screen } from '@/test'
import { describe, expect, it } from 'vitest'

const adornments = { leftAdornment: null, rightAdornment: null }

describe('CrmProgressBar', () => {
  it('renders native progress with a default maximum of 100', () => {
    render(<CrmProgressBar {...adornments} value={45} />)

    const progress = screen.getByRole('progressbar')
    expect(progress.tagName).toBe('PROGRESS')
    expect(progress).toHaveAttribute('value', '45')
    expect(progress).toHaveAttribute('max', '100')
  })

  it('supports a custom maximum', () => {
    render(<CrmProgressBar {...adornments} value={3} max={5} />)

    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '3')
    expect(screen.getByRole('progressbar')).toHaveAttribute('max', '5')
  })

  it.each([
    [0, 0],
    [-10, 0],
    [150, 100],
    [Number.NaN, 0],
    [Number.POSITIVE_INFINITY, 0],
    [Number.NEGATIVE_INFINITY, 0],
  ])('normalizes value %s to %s', (value, expected) => {
    render(<CrmProgressBar {...adornments} value={value} />)

    expect(screen.getByRole('progressbar')).toHaveAttribute('value', String(expected))
  })

  it('clamps progress to a custom maximum', () => {
    render(<CrmProgressBar {...adornments} value={10} max={5} />)

    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '5')
  })

  it.each([0, -5, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'falls back to 100 for invalid maximum %s',
    (max) => {
      render(<CrmProgressBar {...adornments} value={150} max={max} />)

      expect(screen.getByRole('progressbar')).toHaveAttribute('max', '100')
      expect(screen.getByRole('progressbar')).toHaveAttribute('value', '100')
    },
  )

  it('keeps text adornments in separate sibling elements for flex spacing', () => {
    render(<CrmProgressBar value={3} max={5} leftAdornment='Completed units' rightAdornment='3 of 5' />)

    const left = screen.getByText('Completed units')
    const right = screen.getByText('3 of 5')
    expect(left).not.toBe(right)
    expect(left.parentElement).toBe(right.parentElement)
    expect(left.nextElementSibling).toBe(right)
  })

  it('accepts React elements as adornments', () => {
    render(
      <CrmProgressBar value={50} leftAdornment={<strong>Completed</strong>} rightAdornment={<span>50%</span>} />,
    )

    expect(screen.getByText('Completed').tagName).toBe('STRONG')
    expect(screen.getByText('50%')).toBeInTheDocument()
  })

  it('applies a custom class to the progress element', () => {
    render(<CrmProgressBar {...adornments} value={50} className='custom-progress' />)

    expect(screen.getByRole('progressbar')).toHaveClass('custom-progress')
  })

  it('applies a wrapper class around both the adornments and progress', () => {
    const { container } = render(
      <CrmProgressBar
        value={50}
        leftAdornment='Completed'
        rightAdornment='50%'
        wrapperClassName='resource-progress'
      />,
    )

    expect(container.firstElementChild).toHaveClass('resource-progress')
    expect(container.firstElementChild).toContainElement(screen.getByText('Completed'))
    expect(container.firstElementChild).toContainElement(screen.getByRole('progressbar'))
    expect(screen.getByRole('progressbar')).not.toHaveClass('resource-progress')
  })
})
