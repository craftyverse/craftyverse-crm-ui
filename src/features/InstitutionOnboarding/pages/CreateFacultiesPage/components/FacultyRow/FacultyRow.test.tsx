import type { IconName } from 'lucide-react/dynamic'
import { FacultyRow } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow'
import { fireEvent, render, screen, waitFor } from '@/test'
import { describe, expect, it, vi } from 'vitest'

const props = {
  icon: 'school' as const,
  name: 'Engineering',
  code: 'ENG',
  description: 'Engineering and technology',
}

describe('FacultyRow', () => {
  it('renders the faculty name, description, supplied icon, and action icons', async () => {
    render(<FacultyRow {...props} onEdit={vi.fn()} />)

    expect(screen.getByText(props.name)).toBeInTheDocument()
    expect(screen.getByText(props.description)).toBeInTheDocument()
    await waitFor(() => expect(document.querySelector('svg.lucide')).toBeInTheDocument())
    expect(document.querySelector('.lucide-landmark')).not.toBeInTheDocument()
    expect(document.querySelector('.lucide-pencil')!).toBeInTheDocument()
    expect(document.querySelector('.lucide-trash-2')!).toBeInTheDocument()
  })

  it('uses the fallback icon when the runtime icon value is missing', async () => {
    // Exercise the defensive fallback for data arriving without the required icon.
    render(<FacultyRow {...props} icon={undefined as unknown as IconName} onEdit={vi.fn()} />)

    await waitFor(() => expect(document.querySelector('svg.lucide')).toBeInTheDocument())
    expect(document.querySelector('.lucide-school')).not.toBeInTheDocument()
  })

  it('calls only onEdit when the pencil is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    render(<FacultyRow {...props} onEdit={onEdit} onDelete={onDelete} />)

    fireEvent.click(document.querySelector('.lucide-pencil')!)

    expect(onEdit).toHaveBeenCalledOnce()
    expect(onDelete).not.toHaveBeenCalled()
  })

  it('calls only onDelete when the trash icon is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    render(<FacultyRow {...props} onEdit={onEdit} onDelete={onDelete} />)

    fireEvent.click(document.querySelector('.lucide-trash-2')!)

    expect(onDelete).toHaveBeenCalledOnce()
    expect(onEdit).not.toHaveBeenCalled()
  })

  it('allows the delete callback to be omitted without triggering edit', () => {
    const onEdit = vi.fn()
    render(<FacultyRow {...props} onEdit={onEdit} />)

    expect(() => fireEvent.click(document.querySelector('.lucide-trash-2')!)).not.toThrow()
    expect(onEdit).not.toHaveBeenCalled()
  })
})
