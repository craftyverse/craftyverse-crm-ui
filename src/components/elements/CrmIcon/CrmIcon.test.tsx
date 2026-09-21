import { CrmIcon } from '@/components/elements/CrmIcon/CrmIcon'
import { IconContext, type IconMap } from '@/providers/Icon/IconContext'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { testIcons } from '@/test/icons'
import type { ReactElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

const renderWithIcons = (ui: ReactElement, icons: IconMap = testIcons) =>
  renderWithProviders(<IconContext value={{ icons, isLoaded: true }}>{ui}</IconContext>)

describe('CrmIcon', () => {
  it('renders nothing until icons have loaded', () => {
    const { container } = renderWithProviders(
      <IconContext value={{ icons: {}, isLoaded: false }}>
        <CrmIcon name='x' />
      </IconContext>,
    )

    expect(container.querySelector('svg')).not.toBeInTheDocument()
  })

  it('renders the requested icon from the sprite', () => {
    const { container } = renderWithProviders(<CrmIcon data-testid='icon-x' name='x' />)

    expect(screen.getByTestId('icon-x')).toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('width', '24')
    expect(container.querySelector('svg')).toHaveAttribute('height', '24')
  })

  it('warns and renders nothing when the icon is missing', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

    const { container } = renderWithIcons(<CrmIcon name={'missing-icon' as 'x'} />)

    expect(container.querySelector('svg')).not.toBeInTheDocument()
    expect(warn).toHaveBeenCalledWith('Icon "missing-icon" was not found in the SVG sprite.')

    warn.mockRestore()
  })

  it('uses named and numeric sizes', () => {
    const { rerender } = renderWithProviders(<CrmIcon data-testid='sized-icon' name='x' size='small' />)

    expect(screen.getByTestId('sized-icon')).toHaveAttribute('width', '16')

    rerender(<CrmIcon data-testid='sized-icon' name='x' size={48} />)

    expect(screen.getByTestId('sized-icon')).toHaveAttribute('width', '48')
    expect(screen.getByTestId('sized-icon')).toHaveAttribute('height', '48')
  })

  it('falls back to the medium size when the symbol has no usable viewBox', () => {
    const { container } = renderWithIcons(<CrmIcon name='x' />, {
      x: '<symbol id="x"><circle cx="12" cy="12" r="10" /></symbol>',
    })

    expect(container.querySelector('svg')).toHaveAttribute('width', '20')
    expect(container.querySelector('svg')).toHaveAttribute('height', '20')
  })

  it('copies extra symbol attributes and remaps fill and stroke to currentColor', () => {
    const { container } = renderWithIcons(<CrmIcon color='red' name='x' />, {
      x: '<symbol id="x" viewBox="0 0 24 24" fill="black"><path fill="#111" stroke="#222" /><path fill="none" /></symbol>',
    })

    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('fill', 'black')
    expect(svg?.innerHTML).toContain('fill="currentColor"')
    expect(svg?.innerHTML).toContain('stroke="currentColor"')
    expect(svg?.innerHTML).toContain('fill="none"')
  })

  it('handles malformed symbol markup without crashing', () => {
    const { container } = renderWithIcons(<CrmIcon name='x' />, {
      x: 'not-a-symbol fill="" viewBox="bad"',
    })

    expect(container.querySelector('svg')).toHaveAttribute('width', '20')
  })

  it('wraps the icon when centered or clickable', () => {
    const onClick = vi.fn()

    renderWithProviders(<CrmIcon centered data-testid='clickable-icon' name='x' onClick={onClick} />)

    const wrapper = screen.getByTestId('clickable-icon')

    expect(wrapper.tagName).toBe('DIV')
    expect(wrapper).toHaveStyle({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' })

    fireEvent.click(wrapper)

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('leaves fill and stroke unchanged when no color is provided', () => {
    const { container } = renderWithIcons(<CrmIcon name='x' />, {
      x: '<symbol id="x" viewBox="0 0 10 12"><path fill="#111" /></symbol>',
    })

    expect(container.querySelector('svg')).toHaveAttribute('width', '10')
    expect(container.querySelector('svg')).toHaveAttribute('height', '12')
    expect(container.querySelector('svg')?.innerHTML).toContain('fill="#111"')
  })
})
