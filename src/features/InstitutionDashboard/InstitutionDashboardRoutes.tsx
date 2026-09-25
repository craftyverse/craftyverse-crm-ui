import { Route, Routes } from 'react-router'
import { InstitutionDashboardLayout } from './layout/InstitutionDashboardLayout/InstitutionDashboardLayout'

export const InstitutionDashboardRoutes = () => {
  return (
    <Routes>
      <Route path='/institution/:institutionId' element={<InstitutionDashboardLayout />}>
        <Route index element={<>hiiii</>} />
        <Route path='faculty' element={<></>} />
        <Route path='unit' element={<></>} />
      </Route>
    </Routes>
  )
}
