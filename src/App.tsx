import { CrmCircularProgress } from '@/components/elements'
import { AdminDashboardRoutes } from '@/features/AdminDashboard/AdminDashboardRoutes'
import { AuthRoutes } from '@/features/Auth/AuthRoutes'
import { InstitutionDashboardRoutes } from '@/features/InstitutionDashboard/InstitutionDashboardRoutes'
import { InstitutionOnboardingRoutes } from '@/features/InstitutionOnboarding/InstitutionOnboardingRoutes'
import { IconProvider } from '@/providers'
import { CrmModalManagerProvider } from '@/providers/Modal/CrmModalManagerProvider'
import { useCurrentActiveUserQuery } from '@/store/api/auth/auth.api'
import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router'
import { UnitRoutes } from './features/Units/UnitRoutes'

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
        <CrmModalManagerProvider>
          <AuthBootstrap>
            <AuthRoutes />
            <AdminDashboardRoutes />
            <InstitutionOnboardingRoutes />
            <InstitutionDashboardRoutes />
            <UnitRoutes />
          </AuthBootstrap>
        </CrmModalManagerProvider>
      </BrowserRouter>
    </IconProvider>
  )
}

export default App
