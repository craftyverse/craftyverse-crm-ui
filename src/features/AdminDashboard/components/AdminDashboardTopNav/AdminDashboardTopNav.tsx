import { CrmTopNav } from '@/components/elements/CrmTopNav/CrmTopNav'
import type { RootState } from '@/store'
import type { CrmType } from '@craftyverse/types'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router'

interface PageHeading {
  title: string
  subtitle: string
}

const pageHeadings: Record<string, PageHeading> = {
  '/institutions': {
    title: 'Institutions',
    subtitle: 'Manage institutions on the platform',
  },
  '/integrations': {
    title: 'Integrations',
    subtitle: 'Manage platform integrations',
  },
  '/billing': {
    title: 'Payment and Billing',
    subtitle: 'Manage payments and billing',
  },
  '/docs': {
    title: 'Documentation',
    subtitle: 'Browse platform documentation',
  },
  '/help': {
    title: 'Help Center',
    subtitle: 'Find help and support',
  },
  '/settings': {
    title: 'System Settings',
    subtitle: 'Manage platform settings',
  },
}

export const AdminDashboardTopNav = () => {
  const { pathname } = useLocation()
  const currentUser = useSelector((state: RootState) => state.user.currentUser)
  const currentUserFirstName = useSelector((state: RootState) => state.user.currentUser?.firstName)
  const pageHeading = pageHeadings[pathname] ?? {
    title: `Hi, ${currentUserFirstName}`,
    subtitle: 'Welcome back!',
  }

  return (
    <CrmTopNav
      title={pageHeading.title}
      subtitle={pageHeading.subtitle}
      user={currentUser as CrmType.common.CurrentUser}
    />
  )
}
