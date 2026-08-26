import { AdminDashboardPage } from '@/features/AdminDashboard/pages'
import { Route, Routes } from 'react-router'
import { AdminDashboardLayout } from './layout/AdminDashboardLayout/AdminDashboardLayout'

export const AdminDashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminDashboardLayout />}>
        <Route path='/overview' element={<AdminDashboardPage />} />
        <Route path='/institutions' element={<>hiii</>} />
      </Route>
    </Routes>
  )
}
