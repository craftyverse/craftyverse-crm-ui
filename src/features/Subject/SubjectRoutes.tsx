import { SubjectLayout } from '@/features/Subject/layout/SubjectLayout/SubjectLayout'
import { SubjectCreatePage } from '@/features/Subject/pages/SubjectCreatePage'
import { SubjectOverviewPage } from '@/features/Subject/pages/SubjectOverviewPage/SubjectOverviewPage'
import { InstitutionDashboardLayout } from '@/layout/InstitutionDashboardLayout'
import { Route, Routes } from 'react-router'

export const SubjectRoutes = () => {
  return (
    <Routes>
      <Route path='/unit'>
        <Route path='create/:facultyId' element={<SubjectCreatePage />} />
      </Route>
      <Route path='/:institutionId/unit'>
        <Route path=':subjectId' element={<InstitutionDashboardLayout />}>
          <Route element={<SubjectLayout />}>
            <Route path='overview' element={<SubjectOverviewPage />} />
            <Route path='shared-resources' element={<>hiii</>} />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}
