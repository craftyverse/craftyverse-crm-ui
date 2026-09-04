import { CraftyverseLogo } from '@/components/brand/CraftyverseLogo/CraftyverseLogo'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CraftyverseLogo', () => {
  it('renders an accessible brand image at the default medium height', () => {
    renderWithProviders(<CraftyverseLogo />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toHaveStyle({ height: '44px' })
  })

  it.each([
    [{ small: true }, '32px'],
    [{ medium: true }, '44px'],
    [{ large: true }, '64px'],
    [{ height: '80px' }, '80px'],
  ] as const)('sizes the logo from %o', (props, height) => {
    renderWithProviders(<CraftyverseLogo {...props} />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toHaveStyle({ height })
  })

  it('applies color, fill, background, title, className, and click handling without a link', () => {
    const onClick = vi.fn()

    renderWithProviders(
      <CraftyverseLogo
        backgroundFillOverride='#111'
        className='logo'
        color='dark'
        fillColourOverride='#f00'
        onClick={onClick}
        style={{ opacity: 0.9 }}
        title='Craftyverse home'
      />,
    )

    const logo = screen.getByRole('img', { name: 'Craftyverse home' })

    expect(logo).toHaveClass('logo')
    expect(logo).toHaveStyle({
      backgroundColor: 'rgb(17, 17, 17)',
      color: 'rgb(255, 0, 0)',
      opacity: '0.9',
    })

    fireEvent.click(logo)

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('uses the brand and light color tokens', () => {
    const { rerender } = renderWithProviders(<CraftyverseLogo color='brand' />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toHaveStyle({
      color: 'var(--color-primary-400)',
    })

    rerender(<CraftyverseLogo color='light' />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toHaveStyle({
      color: 'var(--color-greyscale-50)',
    })
  })

  it('wraps the logo in a link when href is provided', () => {
    const onClick = vi.fn()

    renderWithProviders(<CraftyverseLogo className='linked-logo' href='/overview' onClick={onClick} />)

    fireEvent.click(screen.getByRole('link', { name: 'Craftyverse' }))

    expect(screen.getByRole('link', { name: 'Craftyverse' })).toHaveClass('linked-logo')
    expect(onClick).toHaveBeenCalledOnce()
  })
})
