import { InstitutionOnboardingLayout } from '@/features/InstitutionOnboarding/layouts'
import { ConfirmationPage } from '@/features/InstitutionOnboarding/pages/ConfirmationPage/ConfirmationPage'
import { CreateFacultiesPage } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage'
import { CreateInstitutionOnboardingPage } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage'
import { Route, Routes } from 'react-router'

export const InstitutionOnboardingRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<CreateInstitutionOnboardingPage />} />
        <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
      </Route>
      <Route path={'/institution-onboarding/confirm/:institutionId'} element={<ConfirmationPage />} />
    </Routes>
  )
}
