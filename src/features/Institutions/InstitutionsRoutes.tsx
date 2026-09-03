import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout'
import { Route, Routes } from 'react-router'
import { CreateInstitutionPage } from './pages/CreateInstitutionPage/CreateInstitutionPage'

export const InstitutionsRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<CreateInstitutionPage />} />
      </Route>
    </Routes>
  )
}
