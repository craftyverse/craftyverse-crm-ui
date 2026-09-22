import { AdminDashboardLayout } from '@/features/AdminDashboard/layout/AdminDashboardLayout/AdminDashboardLayout'
import { AdminDashboardPage } from '@/features/AdminDashboard/pages'
import { ListInstitutionOnboardingPage } from '@/features/InstitutionOnboarding/pages/ListInstitutionOnboardingPage'
import { Route, Routes } from 'react-router'

export const AdminDashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminDashboardLayout />}>
        <Route path='/overview' element={<AdminDashboardPage />} />
        <Route path='/institutions' element={<ListInstitutionOnboardingPage />} />
      </Route>
    </Routes>
  )
}
