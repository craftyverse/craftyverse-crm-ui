import { CrmTopNav } from '@/components/elements'
import { InstitutionSwitcher } from '@/features/InstitutionDashboard/components/InstitutionSwitcher'
import type { RootState } from '@/store'
import type { CrmType } from '@craftyverse/types'
import { useSelector } from 'react-redux'
import { matchPath, useLocation, useParams } from 'react-router'

interface PageHeading {
  title: string
  subtitle?: string
}

const pageHeadings: Record<string, PageHeading> = {
  dashboard: {
    title: 'Dashboard',
  },
  faculty: {
    title: 'Faculty',
  },
  units: {
    title: 'Units',
  },
}

export const InstitutionDashboardTopNav = () => {
  const { pathname } = useLocation()
  const { institutionId } = useParams<{ institutionId: string }>()
  const isUnitPage = Boolean(matchPath('/unit/*', pathname) || matchPath('/:institutionId/unit/*', pathname))
  const currentUser = useSelector((state: RootState) => state.user)
  const currentUserFirstName = useSelector((state: RootState) => state.user?.firstName)
  const tab = matchPath({ path: '/:institutionId/:facultyId', end: false }, pathname)?.params.facultyId ?? 'dashboard'
  const pageHeading = pageHeadings[tab] ?? {
    title: `Hi, ${currentUserFirstName}`,
  }

  return (
    <CrmTopNav
      title={isUnitPage ? undefined : pageHeading.title}
      trailingContent={<InstitutionSwitcher institutionId={institutionId || ''} />}
      user={currentUser as CrmType.common.CurrentUser}
    />
  )
}
