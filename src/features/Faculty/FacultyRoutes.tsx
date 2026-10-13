import { ListFacultyPage } from '@/features/InstitutionDashboard/pages/ListFacultyPage/ListFacultyPage'
import { Route, Routes } from 'react-router'

export const FacultyRoutes = () => {
  return (
    <Routes>
      <Route index element={<ListFacultyPage />} />
      <Route path='units' element={<>faculty unit page</>} />
    </Routes>
  )
}
