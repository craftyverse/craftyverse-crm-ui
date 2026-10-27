import { FacultyUnitsPage } from '@/features/Faculty/Pages/FacultyUnitsPage'
import { ListFacultyPage } from '@/features/InstitutionDashboard/pages/ListFacultyPage'
import { Route, Routes } from 'react-router'

export const FacultyRoutes = () => {
  return (
    <Routes>
      <Route index element={<ListFacultyPage />} />
      <Route path='units' element={<FacultyUnitsPage />} />
    </Routes>
  )
}
