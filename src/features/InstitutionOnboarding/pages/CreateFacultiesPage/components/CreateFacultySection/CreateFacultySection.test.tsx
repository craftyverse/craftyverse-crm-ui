import { CreateFacultySection } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CreateFacultySection', () => {
  it('shows the faculty empty state and an available add action', () => {
    renderWithProviders(<CreateFacultySection institutionId='institution-1' createdByUserId='user-1' />)

    expect(screen.getByText('Faculties')).toBeInTheDocument()
    expect(screen.getByText('No Faculties yet')).toBeInTheDocument()
    expect(screen.getByText('Create your first faculty to organise your academic structure.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Faculty' })).toBeEnabled()

    fireEvent.click(screen.getByText('Faculties'))
    expect(screen.getByText('No Faculties yet')).toBeInTheDocument()
  })

  it('opens and closes the add faculty modal', async () => {
    renderWithProviders(<CreateFacultySection institutionId='institution-1' createdByUserId='user-1' />)

    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
    await waitFor(() => expect(screen.getByRole('dialog', { name: /^Add new Faculty/ })).toBeVisible())

    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('does not submit an enclosing form when adding a faculty', () => {
    const onSubmit = vi.fn((event) => event.preventDefault())
    renderWithProviders(
      <form onSubmit={onSubmit}>
        <CreateFacultySection institutionId='institution-1' createdByUserId='user-1' />
      </form>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))

    expect(onSubmit).not.toHaveBeenCalled()
  })
})
