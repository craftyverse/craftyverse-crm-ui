import { CreateUnitPage } from '@/features/Units/pages/CreateUnitPage'
import { Route, Routes } from 'react-router'

export const UnitRoutes = () => {
  return (
    <Routes>
      <Route path='/unit/create/:facultyId' element={<CreateUnitPage />} />
    </Routes>
  )
}
