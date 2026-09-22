import { InstitutionOnboardingLayout } from '@/features/InstitutionOnboarding/layouts'
import { CreateInstitutionOnboardingPage } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage'
import { Route, Routes } from 'react-router'
import { CreateFacultiesPage } from './pages/CreateFacultiesPage'

export const InstitutionOnboardingRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<CreateInstitutionOnboardingPage />} />
        <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
      </Route>
      <Route path={'/institution-onboarding/confirm/:institutionId'} element={<>hiii</>} />
    </Routes>
  )
}
