import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'

import { IconProvider } from '@/providers'
import { CrmSidebar } from './CrmSidebar'
import type { CrmSidebarGroupConfig, CrmSidebarItemConfig, CrmSidebarSectionConfig } from './CrmSidebar.type'

const dashboardGroup = {
  id: 'dashboard',
  label: 'Dashboard',
  icon: 'layout-grid',
  requiresRole: [],
  salesRepOnly: false,
  tabIndex: 0,
  type: 'group',
  children: [
    {
      id: 'dashboard-overview',
      label: 'Overview',
      icon: 'layout-grid',
      requiresRole: [],
      salesRepOnly: false,
      tabIndex: 1,
      type: 'internal',
      to: '/dashboard',
    },
    {
      id: 'dashboard-reports',
      label: 'Reports',
      icon: 'layout-grid',
      requiresRole: [],
      salesRepOnly: false,
      tabIndex: 2,
      type: 'internal',
      to: '/dashboard/reports',
    },
  ],
  collapsible: true,
  defaultExpanded: false,
} satisfies CrmSidebarGroupConfig

const tasksItem = {
  id: 'tasks',
  label: 'Tasks',
  icon: 'square-rounded-check',
  requiresRole: [],
  salesRepOnly: false,
  tabIndex: 3,
  type: 'internal',
  to: '/tasks',
} satisfies CrmSidebarItemConfig

const customersGroup = {
  id: 'customers',
  label: 'Customers',
  icon: 'user-primary',
  requiresRole: [],
  salesRepOnly: false,
  tabIndex: 4,
  type: 'group',
  children: [
    {
      id: 'all-customers',
      label: 'All customers',
      icon: 'user-primary',
      requiresRole: [],
      salesRepOnly: false,
      tabIndex: 5,
      type: 'internal',
      to: '/customers',
    },
    {
      id: 'customer-follow-ups',
      label: 'Follow-ups',
      icon: 'clock',
      requiresRole: [],
      salesRepOnly: false,
      tabIndex: 6,
      type: 'internal',
      to: '/customers/follow-ups',
    },
  ],
  collapsible: true,
  defaultExpanded: true,
} satisfies CrmSidebarGroupConfig

const settingsItem = {
  id: 'settings',
  label: 'Settings',
  icon: 'shield',
  requiresRole: [],
  salesRepOnly: false,
  tabIndex: 7,
  type: 'internal',
  to: '/settings',
} satisfies CrmSidebarItemConfig

const defaultSections = [
  {
    id: 'general',
    title: 'General',
    items: [dashboardGroup],
  },
] satisfies readonly CrmSidebarSectionConfig[]

const fullSidebarSections = [
  {
    id: 'general',
    title: 'General',
    items: [dashboardGroup, tasksItem],
  },
  {
    id: 'workspace',
    title: 'Workspace',
    items: [customersGroup, settingsItem],
  },
] satisfies readonly CrmSidebarSectionConfig[]

const meta = {
  title: 'Components/Elements/CrmSidebar',
  component: CrmSidebar,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/dashboard']}>
        <IconProvider>
          <Story />
        </IconProvider>
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CrmSidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    sections: defaultSections,
  },
}

export const FullSidebar: Story = {
  args: {
    sections: fullSidebarSections,
  },
}
