import { Route, Routes } from 'react-router'
import { CreateUnitPage } from './pages/CreateUnitPage/CreateUnitPage'

export const UnitRoutes = () => {
  return (
    <Routes>
      <Route path='/unit/create/:facultyId' element={<CreateUnitPage />} />
    </Routes>
  )
}
