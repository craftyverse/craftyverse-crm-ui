import { AdminDashboardRoutes } from '@/features/AdminDashboard/AdminDashboardRoutes'
import { AuthRoutes } from '@/features/auth/AuthRoutes'
import { IconProvider } from '@/providers'
import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router'
import { CrmCircularProgress } from './components/elements'
import { InstitutionsRoutes } from './features/Institutions/InstitutionsRoutes'
import { useCurrentActiveUserQuery } from './store/api/auth.api'

const AuthBootstrap = ({ children }: PropsWithChildren) => {
  const { isLoading, isError } = useCurrentActiveUserQuery()

  if (isLoading) return <CrmCircularProgress />
  if (isError) {
    return <>An error has occured</>
  }

  return children
}

function App() {
  return (
    <IconProvider>
      <BrowserRouter>
        <AuthBootstrap>
          <AuthRoutes />
          <AdminDashboardRoutes />
          <InstitutionsRoutes />
        </AuthBootstrap>
      </BrowserRouter>
    </IconProvider>
  )
}

export default App
