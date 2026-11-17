import type { CrmDeepKey } from '@/components/utils/CrmDeepKey'
import { CommonTypes } from '@craftyverse/types'
import type { IconName } from 'lucide-react/dynamic'

interface SidebarAccess {
  requiresRole: CommonTypes.UserRole[]
  salesRepOnly: boolean
}

interface SidebarBaseItem extends SidebarAccess {
  id: string
  label: string
  icon?: IconName
  secondaryIcon?: IconName
  // TODO: sidebar notification
  notificationKey?: CrmDeepKey<number>
  tabIndex: number
}

export interface CrmSidebarInternalItem extends SidebarBaseItem {
  type: 'internal'
  to: string
  matchPaths?: readonly (string | RegExp)[]
}

export interface CrmSidebarExternalItem extends SidebarBaseItem {
  type: 'external'
  href: string
  matchPaths?: readonly (string | RegExp)[]
}

export type CrmSidebarItemConfig = CrmSidebarInternalItem | CrmSidebarExternalItem | CrmSidebarGroupConfig

export interface CrmSidebarGroupConfig extends SidebarBaseItem {
  type: 'group'
  children: readonly CrmSidebarItemConfig[]
  collapsible?: boolean
  defaultExpanded?: boolean
}

export interface CrmSidebarSectionConfig {
  id: string
  title: string
  items: readonly CrmSidebarItemConfig[]
}
