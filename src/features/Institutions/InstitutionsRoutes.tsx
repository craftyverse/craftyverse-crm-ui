import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout'
import { Route, Routes } from 'react-router'

export const InstitutionsRoutes = () => {
  return (
    <Routes>
      <Route element={<InstitutionOnboardingLayout />}>
        <Route path='/institution-onboarding/details' element={<>hiii</>} />
      </Route>
    </Routes>
  )
}
