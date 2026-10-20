import type { CrmSidebarInternalItem } from '@/components/elements/CrmSidebar/CrmSidebar.type'
import { matchPath } from 'react-router'

export const matchSidebarItemPath = (item: CrmSidebarInternalItem, pathname: string) => {
  const matchesDestination = matchPath(
    {
      path: item.to,
      end: true,
    },
    pathname,
  )

  const matchesAdditionalPath = item.matchPaths?.some((path) =>
    typeof path === 'string' ? Boolean(matchPath({ path, end: true }, pathname)) : path.test(pathname),
  )

  return Boolean(matchesDestination || matchesAdditionalPath)
}
