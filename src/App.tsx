import { AuthRoutes } from '@/features/auth/AuthRoutes'
import { DashboardRoutes } from '@/features/dashboard/DashboardRoutes'
import { IconProvider } from '@/providers'
import { BrowserRouter } from 'react-router'

function App() {
  return (
    <IconProvider>
      <BrowserRouter>
        <AuthRoutes />
        <DashboardRoutes />
      </BrowserRouter>
    </IconProvider>
  )
}

export default App
