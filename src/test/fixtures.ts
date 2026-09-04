import type {
  CrmSidebarGroupConfig,
  CrmSidebarInternalItem,
  CrmSidebarSectionConfig,
} from '@/components/elements/CrmSidebar/CrmSidebar.type'
import type { CrmType } from '@craftyverse/types'

export const mockCurrentUser: CrmType.common.CurrentUser = {
  id: 'user-1',
  email: 'ada@example.com',
  firstName: 'Ada',
  lastName: 'Lovelace',
  status: 'verified',
  createdAt: '2026-08-26T00:00:00.000Z',
  updatedAt: '2026-08-26T00:00:00.000Z',
  role: 'platform-admin',
}

export const createSidebarItem = (
  overrides: Partial<CrmSidebarInternalItem> & Pick<CrmSidebarInternalItem, 'id' | 'label' | 'to'>,
): CrmSidebarInternalItem => ({
  icon: 'layout-grid',
  requiresRole: ['platform-admin'],
  salesRepOnly: false,
  tabIndex: 0,
  type: 'internal',
  ...overrides,
})

export const createSidebarGroup = (
  overrides: Partial<CrmSidebarGroupConfig> & Pick<CrmSidebarGroupConfig, 'id' | 'label' | 'children'>,
): CrmSidebarGroupConfig => ({
  icon: 'layout-grid',
  requiresRole: ['platform-admin'],
  salesRepOnly: false,
  tabIndex: 0,
  type: 'group',
  ...overrides,
})

export const createSidebarSection = (
  overrides: Partial<CrmSidebarSectionConfig> & Pick<CrmSidebarSectionConfig, 'id' | 'title' | 'items'>,
): CrmSidebarSectionConfig => overrides
