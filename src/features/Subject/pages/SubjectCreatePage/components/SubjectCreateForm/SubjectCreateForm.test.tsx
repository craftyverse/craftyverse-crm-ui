import {
  SubjectCreateForm,
  type SubjectCreateFormValues,
} from '@/features/Subject/pages/SubjectCreatePage/components/SubjectCreateForm/SubjectCreateForm'
import { act, fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import type { CrmType } from '@craftyverse/types'
import { useForm } from 'react-hook-form'
import { Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

type SubmitRequest = (values: SubjectCreateFormValues) => Promise<CrmType.subject.CreateSubjectReply>

const FormHarness = ({ onSubmit }: { onSubmit: SubmitRequest }) => {
  const methods = useForm<SubjectCreateFormValues>({
    defaultValues: { name: '', code: '', description: '' },
  })
  return <SubjectCreateForm methods={methods} onSubmit={onSubmit} />
}

const renderForm = (onSubmit: SubmitRequest) =>
  renderWithProviders(
    <Routes>
      <Route path='/previous' element={<div>Previous page</div>} />
      <Route path='/create' element={<FormHarness onSubmit={onSubmit} />} />
    </Routes>,
    { initialEntries: ['/previous', '/create'] },
  )

const fillRequiredFields = () => {
  fireEvent.change(screen.getByRole('textbox', { name: 'Unit code' }), { target: { value: 'COMP1001' } })
  fireEvent.change(screen.getByRole('textbox', { name: 'Unit name' }), {
    target: { value: 'Introduction to Computer Science' },
  })
}

describe('SubjectCreateForm', () => {
  it('validates required fields without submitting', async () => {
    const onSubmit = vi.fn<SubmitRequest>()
    renderForm(onSubmit)

    // Exercise React Hook Form validation beyond the browser's native required checks.
    fireEvent.submit(screen.getByRole('button', { name: 'Create Unit' }).closest('form')!)

    expect(await screen.findByText('Please enter a unit code')).toBeInTheDocument()
    expect(screen.getByText('Please enter a unit name')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it.each(['', 'Computing fundamentals\nPractical programming'])(
    'submits valid fields with description %j',
    async (description) => {
      const onSubmit = vi.fn<SubmitRequest>().mockResolvedValue({ message: 'Unit created' })
      renderForm(onSubmit)
      fillRequiredFields()
      fireEvent.change(screen.getByRole('textbox', { name: 'Description' }), { target: { value: description } })
      fireEvent.click(screen.getByRole('button', { name: 'Create Unit' }))

      await waitFor(() =>
        expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
          code: 'COMP1001',
          name: 'Introduction to Computer Science',
          description,
        }),
      )
    },
  )

  it('disables the form and prevents duplicate clicks while submission is pending', async () => {
    let resolveSubmission!: (response: CrmType.subject.CreateSubjectReply) => void
    const pending = new Promise<CrmType.subject.CreateSubjectReply>((resolve) => {
      resolveSubmission = resolve
    })
    const onSubmit = vi.fn<SubmitRequest>(() => pending)
    renderForm(onSubmit)
    fillRequiredFields()
    const submitButton = screen.getByRole('button', { name: 'Create Unit' })
    fireEvent.click(submitButton)

    await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce())
    expect(submitButton).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    expect(screen.getByRole('textbox', { name: 'Unit name' })).toBeDisabled()
    fireEvent.click(submitButton)
    expect(onSubmit).toHaveBeenCalledOnce()

    await act(async () => {
      resolveSubmission({ message: 'Unit created' })
      await pending
    })
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  it.each(['', '   '])('cancels without confirmation when the form contains %j', async (name) => {
    const onSubmit = vi.fn<SubmitRequest>()
    renderForm(onSubmit)
    fireEvent.change(screen.getByRole('textbox', { name: 'Unit name' }), { target: { value: name } })
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(await screen.findByText('Previous page')).toBeInTheDocument()
    expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('preserves entered values when the user chooses to keep editing', async () => {
    const onSubmit = vi.fn<SubmitRequest>()
    renderForm(onSubmit)
    fillRequiredFields()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(await screen.findByText('Leave without saving?')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Keep editing' }))

    await waitFor(() => expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument())
    expect(screen.getByRole('textbox', { name: 'Unit code' })).toHaveValue('COMP1001')
    expect(screen.getByRole('textbox', { name: 'Unit name' })).toHaveValue('Introduction to Computer Science')
    expect(screen.queryByText('Previous page')).not.toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('confirms cancellation when only the optional description has been entered', async () => {
    const onSubmit = vi.fn<SubmitRequest>()
    renderForm(onSubmit)
    fireEvent.change(screen.getByRole('textbox', { name: 'Description' }), {
      target: { value: 'An unsaved description' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(await screen.findByText('Leave without saving?')).toBeInTheDocument()
    expect(screen.queryByText('Previous page')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Discard & leave' }))

    expect(await screen.findByText('Previous page')).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument())
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
