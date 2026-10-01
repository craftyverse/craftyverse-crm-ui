import { CreateFacultySection } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components'
import type { FacultyRow } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import type { ComponentProps } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { createFaculty, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn()
  return { createFaculty: vi.fn(() => ({ unwrap })), unwrap }
})

vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
  useCreateFacultyMutation: () => [createFaculty],
}))

// Keep row presentation isolated; exercise its real behavior in FacultyRow.test.tsx.
vi.mock('@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow', () => ({
  FacultyRow: ({ name, code, description, onEdit }: ComponentProps<typeof FacultyRow>) => (
    <article aria-label={name}>
      <h3>{name}</h3>
      <span>{code}</span>
      <p>{description}</p>
      <button type='button' onClick={onEdit}>
        Edit {name}
      </button>
    </article>
  ),
}))

const faculty = { name: 'Engineering', code: 'ENG', description: 'Engineering and technology' }

const fillFacultyForm = () => {
  for (const [name, value] of [
    ['Faculty Name', faculty.name],
    ['Faculty Code', faculty.code],
    ['Description', faculty.description],
  ]) {
    fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } })
  }
}

describe('CreateFacultySection', () => {
  beforeEach(() => {
    createFaculty.mockClear()
    unwrap.mockReset().mockResolvedValue({})
  })

  it('shows the empty state for an empty faculty list', () => {
    renderWithProviders(<CreateFacultySection institutionId='institution-1' createdByUserId='user-1' faculties={[]} />)

    expect(screen.getByText('No Faculties yet')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Faculty' })).toBeEnabled()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('renders all faculties and falls back for missing or empty descriptions', () => {
    renderWithProviders(
      <CreateFacultySection
        institutionId='institution-1'
        createdByUserId='user-1'
        faculties={[faculty, { name: 'Arts', code: 'ART' }, { name: 'Science', code: 'SCI', description: '' }]}
      />,
    )

    expect(screen.getAllByRole('article')).toHaveLength(3)
    for (const text of [faculty.name, faculty.code, faculty.description, 'Arts', 'ART', 'Science', 'SCI']) {
      expect(screen.getByText(text)).toBeInTheDocument()
    }
    expect(screen.getAllByText('No description')).toHaveLength(2)
    expect(screen.queryByText('No Faculties yet')).not.toBeInTheDocument()
    expect(screen.getByText('Add Faculty')).toBeInTheDocument()
  })

  it.each(['Add Faculty', 'Edit Engineering'])('opens the modal from the populated list via %s', async (action) => {
    renderWithProviders(
      <CreateFacultySection institutionId='institution-1' createdByUserId='user-1' faculties={[faculty]} />,
    )

    fireEvent.click(screen.getByText(action))

    await waitFor(() => expect(screen.getByRole('dialog', { name: /^Add new Faculty/ })).toBeVisible())
    expect(createFaculty).not.toHaveBeenCalled()
  })

  it('submits faculty fields with institution and creator IDs and closes on success', async () => {
    renderWithProviders(<CreateFacultySection institutionId='institution-1' createdByUserId='user-1' />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
    fillFacultyForm()
    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(createFaculty).toHaveBeenCalledExactlyOnceWith({
      ...faculty,
      institutionId: 'institution-1',
      createdById: 'user-1',
    })
    expect(unwrap).toHaveBeenCalledOnce()
  })

  it('keeps entered values after a failed submission and allows retrying', async () => {
    unwrap.mockRejectedValueOnce(new Error('Network unavailable'))
    renderWithProviders(<CreateFacultySection institutionId='institution-1' createdByUserId='user-1' />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
    fillFacultyForm()
    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    await waitFor(() => expect(unwrap).toHaveBeenCalledOnce())
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save Faculty' })).toBeEnabled())
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Faculty Name' })).toHaveValue(faculty.name)
    expect(screen.getByRole('textbox', { name: 'Faculty Code' })).toHaveValue(faculty.code)
    expect(screen.getByRole('textbox', { name: 'Description' })).toHaveValue(faculty.description)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save Faculty' })).toBeEnabled())
    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(createFaculty).toHaveBeenCalledTimes(2)
    expect(unwrap).toHaveBeenCalledTimes(2)
    expect(createFaculty).toHaveBeenLastCalledWith({
      ...faculty,
      institutionId: 'institution-1',
      createdById: 'user-1',
    })
  })

  it('does not submit when the faculty name is missing', () => {
    renderWithProviders(<CreateFacultySection institutionId='institution-1' createdByUserId='user-1' />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    expect(screen.getByRole('textbox', { name: 'Faculty Name' })).toBeInvalid()
    expect(createFaculty).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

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
