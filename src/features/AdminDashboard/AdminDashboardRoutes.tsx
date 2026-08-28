import { AdminDashboardPage } from '@/features/AdminDashboard/pages'
import { Route, Routes } from 'react-router'
<<<<<<< Updated upstream
import { AdminDashboardNav } from './components/AdminDashboardNav/AdminDashboardNav'
=======
import { ListInstitutionPage } from '../Institutions/pages/ListInstitutionsPage/ListInstitutionsPage'
import { AdminDashboardLayout } from './layout/AdminDashboardLayout/AdminDashboardLayout'
>>>>>>> Stashed changes

export const AdminDashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminDashboardNav />}>
        <Route path='/overview' element={<AdminDashboardPage />} />
<<<<<<< Updated upstream
=======
        <Route path='/institutions' element={<ListInstitutionPage />} />
>>>>>>> Stashed changes
      </Route>
    </Routes>
  )
}
