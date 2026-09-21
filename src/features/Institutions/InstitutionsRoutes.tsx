import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts'
import { CreateInstitutionPage } from '@/features/Institutions/pages/CreateInstitutionPage'
import { Route, Routes } from 'react-router'
import { CreateFacultiesPage } from './pages/CreateFacultiesPage'

export const InstitutionsRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<CreateInstitutionPage />} />
        <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
      </Route>
    </Routes>
  )
}
