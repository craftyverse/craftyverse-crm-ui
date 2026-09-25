import { CrmDottedBorder } from '@/components/elements/CrmDottedBorder/CrmDottedBorder'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

describe('CrmDottedBorder', () => {
  it('renders children and a decorative border without inline styles', () => {
    const { container } = renderWithProviders(
      <CrmDottedBorder className='custom-border'>Drop a document here</CrmDottedBorder>,
    )

    expect(screen.getByText('Drop a document here')).toBeInTheDocument()
    expect(container.firstChild).toHaveClass('custom-border')
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('[style]')).toBeNull()
  })

  it('forwards interaction handlers, accessibility attributes, and the ref to the wrapper', () => {
    const ref = createRef<HTMLDivElement>()
    const onClick = vi.fn()
    const onKeyDown = vi.fn()
    const onDrop = vi.fn()
    renderWithProviders(
      <CrmDottedBorder
        ref={ref}
        role='button'
        aria-label='Upload document'
        tabIndex={0}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onDrop={onDrop}
      >
        Browse
      </CrmDottedBorder>,
    )

    const wrapper = screen.getByRole('button', { name: 'Upload document' })
    expect(ref.current).toBe(wrapper)
    expect(wrapper).toHaveAttribute('tabindex', '0')
    fireEvent.click(wrapper)
    fireEvent.keyDown(wrapper, { key: 'Enter' })
    fireEvent.drop(wrapper)
    expect(onClick).toHaveBeenCalledOnce()
    expect(onKeyDown).toHaveBeenCalledOnce()
    expect(onDrop).toHaveBeenCalledOnce()
  })
})
