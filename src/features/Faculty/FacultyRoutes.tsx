import { ListFacultyPage } from '@/features/InstitutionDashboard/pages/ListFacultyPage/ListFacultyPage'
import { Route, Routes } from 'react-router'
import { FacultyUnitsPage } from './Pages/FacultyUnitsPage/FacultyUnitsPage'

export const FacultyRoutes = () => {
  return (
    <Routes>
      <Route index element={<ListFacultyPage />} />
      <Route path='units' element={<FacultyUnitsPage />} />
    </Routes>
  )
}
