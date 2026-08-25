import { AdminDashboardPage } from '@/features/AdminDashboard/pages'
import { Route, Routes } from 'react-router'
import { AdminDashboardNav } from './components/AdminDashboardNav/AdminDashboardNav'

export const AdminDashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminDashboardNav />}>
        <Route path='/overview' element={<AdminDashboardPage />} />
      </Route>
    </Routes>
  )
}
