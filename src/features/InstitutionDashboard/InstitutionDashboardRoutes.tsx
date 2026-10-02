import { Route, Routes } from 'react-router'
import { InstitutionDashboardLayout } from './layout/InstitutionDashboardLayout/InstitutionDashboardLayout'
import { ListFacultyPage } from './pages/ListFacultyPage/ListFacultyPage'

export const InstitutionDashboardRoutes = () => {
  return (
    <Routes>
      <Route path='/institution/:institutionId' element={<InstitutionDashboardLayout />}>
        <Route index element={<>hiiii</>} />
        <Route path='faculty' element={<ListFacultyPage />} />
        <Route path='unit' element={<></>} />
      </Route>
    </Routes>
  )
}
