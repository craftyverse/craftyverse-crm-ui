import { CrmCircularProgress } from '@/components/elements/CrmCircularProgress/CrmCircularProgress'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmCircularProgress', () => {
  it('renders an indeterminate progressbar by default', () => {
    renderWithProviders(<CrmCircularProgress className='spinner' data-testid='progress' />)

    const progressbar = screen.getByRole('progressbar', { name: 'Loading' })

    expect(progressbar).toHaveClass('spinner')
    expect(progressbar).toHaveAttribute('data-testid', 'progress')
    expect(progressbar).not.toHaveAttribute('aria-valuenow')
  })

  it('exposes the clamped value for determinate progress', () => {
    const { rerender } = renderWithProviders(
      <CrmCircularProgress ariaLabel='Upload' value={140} variant='determinate' />,
    )

    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuenow', '100')
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuemin', '0')
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuemax', '100')

    rerender(<CrmCircularProgress ariaLabel='Upload' value={-20} variant='determinate' />)

    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuenow', '0')
  })

  it('renders a track circle when a track color is provided', () => {
    const { container } = renderWithProviders(
      <CrmCircularProgress color='red' size={32} style={{ opacity: 0.8 }} trackColor='#eee' />,
    )

    expect(container.querySelectorAll('circle')).toHaveLength(2)
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toHaveStyle({
      color: 'rgb(255, 0, 0)',
      height: '32px',
      opacity: '0.8',
      width: '32px',
    })
  })
})
