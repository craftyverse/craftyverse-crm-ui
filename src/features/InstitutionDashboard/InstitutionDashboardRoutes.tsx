import { FacultyRoutes } from '@/features/Faculty/FacultyRoutes'
import { InstitutionDashboardLayout } from '@/layout/InstitutionDashboardLayout/InstitutionDashboardLayout'
import { Route, Routes } from 'react-router'

export const InstitutionDashboardRoutes = () => {
  return (
    <Routes>
      {/* Global pages must not be interpreted as institution IDs. */}
      {['/login', '/overview', '/institutions', '/units'].map((path) => (
        <Route key={path} path={path} element={null} />
      ))}
      <Route path='/:institutionId' element={<InstitutionDashboardLayout />}>
        <Route index element={<>hiiii</>} />
        <Route path='faculty/*' element={<FacultyRoutes />} />
        <Route path='units' element={<>hiii</>} />
      </Route>
    </Routes>
  )
}
