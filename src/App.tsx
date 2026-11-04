import { CrmPageLoading } from '@/components/elements'
import { AdminDashboardRoutes } from '@/features/AdminDashboard/AdminDashboardRoutes'
import { AuthRoutes } from '@/features/Auth/AuthRoutes'
import { InstitutionDashboardRoutes } from '@/features/InstitutionDashboard/InstitutionDashboardRoutes'
import { InstitutionOnboardingRoutes } from '@/features/InstitutionOnboarding/InstitutionOnboardingRoutes'
import { SubjectRoutes } from '@/features/Subject/SubjectRoutes'
import { IconProvider } from '@/providers'
import { CrmModalManagerProvider } from '@/providers/Modal/CrmModalManagerProvider'
import { useCurrentActiveUserQuery } from '@/store/api/auth/auth.api'
import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router'

const AuthBootstrap = ({ children }: PropsWithChildren) => {
  const { isLoading, error } = useCurrentActiveUserQuery()

  if (isLoading) return <CrmPageLoading />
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
            <SubjectRoutes />
          </AuthBootstrap>
        </CrmModalManagerProvider>
      </BrowserRouter>
    </IconProvider>
  )
}

export default App
