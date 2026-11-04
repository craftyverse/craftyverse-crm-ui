import { fireEvent, renderWithProviders, screen, waitFor, within } from '@/test'
import { describe, expect, it } from 'vitest'
import { SubjectOfferingCreator } from './SubjectOfferingCreator'

describe('SubjectOfferingCreator', () => {
  it('shows the empty state and opens and closes the offering modal', async () => {
    renderWithProviders(<SubjectOfferingCreator />)

    expect(screen.getByText('Current and upcoming offerings')).toBeInTheDocument()
    expect(screen.getByText('No offerings yet')).toBeInTheDocument()
    expect(screen.getByText(/An offering is a run of this unit/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'upload-offering-illustration' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Create Offering' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Not yet implemented')).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close modal' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })
})
