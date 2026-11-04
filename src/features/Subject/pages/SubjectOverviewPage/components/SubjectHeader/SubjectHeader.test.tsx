import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'
import { SubjectHeader } from './SubjectHeader'

describe('SubjectHeader', () => {
  it('renders the subject details and edit action', () => {
    renderWithProviders(<SubjectHeader name='Computer Science' code='COMP1001' description='Learn to program' />)

    expect(screen.getByText('Computer Science')).toBeInTheDocument()
    expect(screen.getByText('COMP1001')).toBeInTheDocument()
    expect(screen.getByText('Learn to program')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /edit unit/i })).toBeInTheDocument()
  })
})
