import { CrmCircularProgress } from '@/components/elements'
import { AdminDashboardRoutes } from '@/features/AdminDashboard/AdminDashboardRoutes'
import { AuthRoutes } from '@/features/auth/AuthRoutes'
import { InstitutionsRoutes } from '@/features/Institutions/InstitutionsRoutes'
import { IconProvider } from '@/providers'
import { useCurrentActiveUserQuery } from '@/store/api/auth.api'
import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router'

const AuthBootstrap = ({ children }: PropsWithChildren) => {
  const { isLoading, error } = useCurrentActiveUserQuery()

  if (isLoading) return <CrmCircularProgress />
  const isUnauthorized = error && 'status' in error && error.status === 401

  if (error && !isUnauthorized) {
    return <>An error has occurred</>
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
