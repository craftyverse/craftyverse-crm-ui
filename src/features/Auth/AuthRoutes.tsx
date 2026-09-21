import { OnboardingLayout } from '@/features/Auth/layouts/OnboardingLayout'
import { LoginPage } from '@/features/Auth/pages/LoginPage'
import { Navigate, Route, Routes } from 'react-router'

export const AuthRoutes = () => {
  return (
    <Routes>
      <Route element={<OnboardingLayout />}>
        <Route path='/' element={<Navigate replace to='/login' />} />
        <Route path='/login' element={<LoginPage />} />
      </Route>
    </Routes>
  )
}
