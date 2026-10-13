import { CrmSidebar } from '@/components/elements/CrmSidebar/CrmSidebar'
import { useParams } from 'react-router'

export const InstitutionDashboardNav: React.FC = () => {
  const { institutionId } = useParams<{ institutionId: string }>()
  const institutionPath = `/${encodeURIComponent(institutionId ?? '')}`

  return (
    <CrmSidebar
      sections={[
        {
          id: 'management',
          title: 'Management',
          items: [
            {
              id: 'dashboard',
              label: 'Dashboard',
              icon: 'layout-grid',
              tabIndex: 1,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: institutionPath,
            },
            {
              id: 'faculty',
              label: 'Faculty',
              icon: 'landmark',
              tabIndex: 2,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: `${institutionPath}/faculty`,
              matchPaths: [`${institutionPath}/faculty/units`],
            },
            {
              id: 'units',
              label: 'Units',
              icon: 'book',
              tabIndex: 3,
              type: 'internal',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              to: `${institutionPath}/units`,
            },
          ],
        },
      ]}
    />
  )
}
