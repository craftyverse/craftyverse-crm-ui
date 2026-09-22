import { InstitutionOnboardingRoutes } from '@/features/InstitutionOnboarding/InstitutionOnboardingRoutes'
import { renderWithProviders, screen } from '@/test'
import { useParams } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/InstitutionOnboarding/pages/ConfirmationPage/ConfirmationPage', () => ({
  ConfirmationPage: () => <div>Institution confirmation</div>,
}))

vi.mock('@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage', () => ({
  CreateInstitutionOnboardingPage: () => <div>Institution details form</div>,
}))

vi.mock('@/features/InstitutionOnboarding/pages/CreateFacultiesPage', () => ({
  CreateFacultiesPage: () => {
    const { institutionId } = useParams()
    return <div>Faculty setup for {institutionId}</div>
  },
}))

describe('InstitutionOnboardingRoutes', () => {
  it('renders institution details inside the onboarding layout', () => {
    renderWithProviders(<InstitutionOnboardingRoutes />, {
      initialEntries: ['/institution-onboarding/details'],
    })

    expect(screen.getByText('Institution details form')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Create Institution' })).toBeInTheDocument()
    expect(screen.getByText('GETTING STARTED')).toBeInTheDocument()
  })

  it('renders faculty setup with the institution ID inside the onboarding layout', () => {
    renderWithProviders(<InstitutionOnboardingRoutes />, {
      initialEntries: ['/institution-onboarding/faculties/institution-1'],
    })

    expect(screen.getByText('Faculty setup for institution-1')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Create Faculties' })).toBeInTheDocument()
    expect(screen.getByText('GETTING STARTED')).toBeInTheDocument()
  })

  it('renders confirmation outside the onboarding layout', () => {
    renderWithProviders(<InstitutionOnboardingRoutes />, {
      initialEntries: ['/institution-onboarding/confirm/institution-1'],
    })

    expect(screen.getByText('Institution confirmation')).toBeInTheDocument()
    expect(screen.queryByText('GETTING STARTED')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Exit' })).not.toBeInTheDocument()
    expect(screen.queryByText('Institution details form')).not.toBeInTheDocument()
    expect(screen.queryByText('Faculty setup for institution-1')).not.toBeInTheDocument()
  })
})
