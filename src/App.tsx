import { AdminDashboardRoutes } from '@/features/AdminDashboard/AdminDashboardRoutes'
import { AuthRoutes } from '@/features/auth/AuthRoutes'
import { IconProvider } from '@/providers'
import { BrowserRouter } from 'react-router'

function App() {
  return (
    <IconProvider>
      <BrowserRouter>
        <AuthRoutes />
        <AdminDashboardRoutes />
      </BrowserRouter>
    </IconProvider>
  )
}

export default App
