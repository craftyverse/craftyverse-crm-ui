import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout'
import { CreateInstitutionPage } from '@/features/Institutions/pages/CreateInstitutionPage/CreateInstitutionPage'
import { Route, Routes } from 'react-router'

export const InstitutionsRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<CreateInstitutionPage />} />
      </Route>
    </Routes>
  )
}
