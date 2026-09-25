import { CrmTopNav } from '@/components/elements/CrmTopNav/CrmTopNav'
import type { RootState } from '@/store'
import type { CrmType } from '@craftyverse/types'
import { useSelector } from 'react-redux'
import { matchPath, useLocation, useParams } from 'react-router'
import { InstitutionSwitcher } from '../InstitutionSwitcher/InstitutionSwitcher'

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
  unit: {
    title: 'Units',
  },
}

export const InstitutionDashboardTopNav = () => {
  const { pathname } = useLocation()
  const { institutionId } = useParams<{ institutionId: string }>()
  const currentUser = useSelector((state: RootState) => state.user.currentUser)
  const currentUserFirstName = useSelector((state: RootState) => state.user.currentUser?.firstName)
  const tab = matchPath('/institution/:institutionId/:tab', pathname)?.params.tab ?? 'dashboard'
  const pageHeading = pageHeadings[tab] ?? {
    title: `Hi, ${currentUserFirstName}`,
  }

  return (
    <CrmTopNav
      title={pageHeading.title}
      trailingContent={<InstitutionSwitcher institutionId={institutionId || ''} />}
      user={currentUser as CrmType.common.CurrentUser}
    />
  )
}
