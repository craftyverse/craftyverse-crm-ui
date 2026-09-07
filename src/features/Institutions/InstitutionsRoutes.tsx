import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout'
import { CreateInstitutionPage } from '@/features/Institutions/pages/CreateInstitutionPage/CreateInstitutionPage'
import { Route, Routes } from 'react-router'
import { CreateFacultiesPage } from './pages/CreateFacultiesPage/CreateFacultiesPage'

export const InstitutionsRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<CreateInstitutionPage />} />
        <Route path='/institution-onboarding/faculties' element={<CreateFacultiesPage />} />
      </Route>
    </Routes>
  )
}
