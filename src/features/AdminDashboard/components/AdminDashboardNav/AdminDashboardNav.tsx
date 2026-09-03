import { CrmSidebar } from '@/components/elements/CrmSidebar/CrmSidebar'
import React from 'react'

export const AdminDashboardNav: React.FC = () => {
  return (
    <CrmSidebar
      sections={[
        {
          id: 'management',
          title: 'Management',
          items: [
            {
              id: 'overview',
              label: 'Overview',
              icon: 'layout-grid',
              tabIndex: 1,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/overview',
            },
            {
              id: 'institutions',
              label: 'Institutions',
              icon: 'building-with-plant',
              tabIndex: 2,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/institutions',
            },
            {
              id: 'integrations',
              label: 'Integrations',
              icon: 'plug-connected',
              tabIndex: 3,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/integrations',
            },
            {
              id: 'billing',
              label: 'Payment and Billing',
              icon: 'receipt',
              tabIndex: 4,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/billing',
            },
          ],
        },
        {
          id: 'support',
          title: 'Support',
          items: [
            {
              id: 'documentation',
              label: 'Documentation',
              icon: 'book',
              tabIndex: 5,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/docs',
            },
            {
              id: 'help',
              label: 'Help Center',
              icon: 'question-circle-outlined',
              tabIndex: 6,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/help',
            },
            {
              id: 'settings',
              label: 'System Settings',
              icon: 'settings',
              tabIndex: 7,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: '/settings',
            },
          ],
        },
      ]}
    />
  )
}
