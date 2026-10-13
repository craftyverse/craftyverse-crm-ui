import type { IconName } from '@/IconName'
import type { CrmIcon } from '@/components/elements'
import { FacultyRow } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow'
import { fireEvent, render, screen } from '@/test'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

// Expose icon names and callbacks at the component boundary, independent of the SVG provider.
vi.mock('@/components/elements', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/components/elements')>()),
  CrmIcon: ({ name, onClick }: ComponentProps<typeof CrmIcon>) => (
    <div data-testid={`icon-${name}`} onClick={onClick} />
  ),
}))

const props = {
  icon: 'school' as const,
  name: 'Engineering',
  code: 'ENG',
  description: 'Engineering and technology',
}

describe('FacultyRow', () => {
  it('renders the faculty name, description, supplied icon, and action icons', () => {
    render(<FacultyRow {...props} onEdit={vi.fn()} />)

    expect(screen.getByText(props.name)).toBeInTheDocument()
    expect(screen.getByText(props.description)).toBeInTheDocument()
    expect(screen.getByTestId('icon-school')).toBeInTheDocument()
    expect(screen.queryByTestId('icon-landmark')).not.toBeInTheDocument()
    expect(screen.getByTestId('icon-pencil')).toBeInTheDocument()
    expect(screen.getByTestId('icon-trash')).toBeInTheDocument()
  })

  it('uses the fallback icon when the runtime icon value is missing', () => {
    // Exercise the defensive fallback for data arriving without the required icon.
    render(<FacultyRow {...props} icon={undefined as unknown as IconName} onEdit={vi.fn()} />)

    expect(screen.getByTestId('icon-landmark')).toBeInTheDocument()
    expect(screen.queryByTestId('icon-school')).not.toBeInTheDocument()
  })

  it('calls only onEdit when the pencil is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    render(<FacultyRow {...props} onEdit={onEdit} onDelete={onDelete} />)

    fireEvent.click(screen.getByTestId('icon-pencil'))

    expect(onEdit).toHaveBeenCalledOnce()
    expect(onDelete).not.toHaveBeenCalled()
  })

  it('calls only onDelete when the trash icon is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    render(<FacultyRow {...props} onEdit={onEdit} onDelete={onDelete} />)

    fireEvent.click(screen.getByTestId('icon-trash'))

    expect(onDelete).toHaveBeenCalledOnce()
    expect(onEdit).not.toHaveBeenCalled()
  })

  it('allows the delete callback to be omitted without triggering edit', () => {
    const onEdit = vi.fn()
    render(<FacultyRow {...props} onEdit={onEdit} />)

    expect(() => fireEvent.click(screen.getByTestId('icon-trash'))).not.toThrow()
    expect(onEdit).not.toHaveBeenCalled()
  })
})
