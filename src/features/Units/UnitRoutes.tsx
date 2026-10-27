import { CreateUnitPage } from '@/features/Units/pages/CreateUnitPage'
import { Route, Routes } from 'react-router'

export const UnitRoutes = () => {
  return (
    <Routes>
      <Route path='/unit'>
        <Route path='create/:facultyId' element={<CreateUnitPage />} />
        <Route path=':unitId'>
          <Route path='resources' element={<>hiii</>} />
        </Route>
      </Route>
    </Routes>
  )
}
