import { CrmSidebar } from '@/components/elements'
import { useParams } from 'react-router'

export const InstitutionDashboardNav: React.FC = () => {
  const { institutionId } = useParams<{ institutionId: string }>()
  if (!institutionId) return null
  const institutionPath = `/${encodeURIComponent(institutionId)}`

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
              id: 'academicManagement',
              label: 'Academic Management',
              icon: 'landmark',
              tabIndex: 2,
              type: 'group',
              requiresRole: ['platform-admin'],
              salesRepOnly: true,
              children: [
                {
                  id: 'faculties',
                  label: 'Faculties',
                  to: `${institutionPath}/faculty`,
                  matchPaths: [`${institutionPath}/faculty/units`],
                  type: 'internal',
                  tabIndex: 3,
                  requiresRole: ['platform-admin'],
                  salesRepOnly: true,
                },
                {
                  id: 'courses',
                  label: 'Courses',
                  to: `${institutionPath}/courses`,
                  type: 'internal',
                  tabIndex: 3,
                  requiresRole: ['platform-admin'],
                  salesRepOnly: true,
                },
                {
                  id: 'units',
                  label: 'Units',
                  to: `${institutionPath}/units`,
                  type: 'internal',
                  tabIndex: 3,
                  requiresRole: ['platform-admin'],
                  salesRepOnly: true,
                  matchPaths: [`${institutionPath}/unit/:unitId/*`],
                },
              ],
            },
          ],
        },
      ]}
    />
  )
}
