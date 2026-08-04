import { OnboardingLayout } from '@/features/auth/layouts/OnboardingLayout'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { IconProvider } from '@/providers'
import { BrowserRouter, Route, Routes } from 'react-router'

function App() {
  return (
    <IconProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<OnboardingLayout />}>
            <Route path='*' element={<LoginPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </IconProvider>
  )
}

export default App
