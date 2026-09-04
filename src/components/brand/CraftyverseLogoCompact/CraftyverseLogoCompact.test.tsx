import { CraftyverseLogoCompact } from '@/components/brand/CraftyverseLogoCompact/CraftyverseLogoCompact'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CraftyverseLogoCompact', () => {
  it('renders the compact logo image at the default medium height', () => {
    renderWithProviders(<CraftyverseLogoCompact />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toHaveStyle({ height: '44px', width: '44px' })
  })

  it.each([
    [{ small: true }, '32px'],
    [{ medium: true }, '44px'],
    [{ large: true }, '64px'],
    [{ height: '80px' }, '80px'],
  ] as const)('sizes the logo from %o', (props, height) => {
    renderWithProviders(<CraftyverseLogoCompact {...props} />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toHaveStyle({ height })
  })

  it('acts as a button when onClick is provided without a href', () => {
    const onClick = vi.fn()

    renderWithProviders(
      <CraftyverseLogoCompact className='compact' onClick={onClick} style={{ opacity: 0.8 }} title='Open CRM' />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Open CRM' }))

    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.getByRole('img', { name: 'Open CRM' })).toHaveStyle({ opacity: '0.8' })
  })

  it('links to the provided href', () => {
    const onClick = vi.fn()

    renderWithProviders(<CraftyverseLogoCompact className='linked' href='/overview' onClick={onClick} />)

    fireEvent.click(screen.getByRole('link', { name: 'Craftyverse' }))

    expect(screen.getByRole('link', { name: 'Craftyverse' })).toHaveClass('linked')
    expect(onClick).toHaveBeenCalledOnce()
  })
})
