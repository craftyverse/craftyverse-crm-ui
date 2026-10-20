import { CrmBreadcrumb, CrmCircularProgress } from '@/components'
import { FacultyUnitsHeading } from '@/features/Faculty/Pages/FacultyUnitsPage/Components/FacultyUnitsHeading'
import type { IconName } from '@/IconName'
import { useRetrieveFacultyQuery, useRetrieveFacultySummaryQuery } from '@/store/api/faculty/faculty.api'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { skipToken } from '@reduxjs/toolkit/query'
import { useParams, useSearchParams } from 'react-router'

export const FacultyUnitsPage = () => {
  const [searchParams] = useSearchParams()
  const facultyId = searchParams.get('facultyId')
  const { institutionId } = useParams<{ institutionId: string }>()
  const hasContext = Boolean(institutionId && facultyId)

  const institutionQuery = useRetrieveInstitutionQuery(hasContext ? { institutionId: institutionId! } : skipToken)
  const facultyQuery = useRetrieveFacultyQuery(hasContext ? { facultyId: facultyId! } : skipToken)
  const summaryQuery = useRetrieveFacultySummaryQuery(hasContext ? { facultyId: facultyId! } : skipToken)
  const { currentData: institution } = institutionQuery
  const { currentData: faculty } = facultyQuery
  const { currentData: facultySummary } = summaryQuery

  if (!hasContext) return <p>Select a faculty to view its units.</p>
  if (institutionQuery.isError || facultyQuery.isError || summaryQuery.isError) {
    return (
      <div role='alert'>
        Failed to load faculty details.{' '}
        <button
          onClick={() => {
            void institutionQuery.refetch()
            void facultyQuery.refetch()
            void summaryQuery.refetch()
          }}
        >
          Try again
        </button>
      </div>
    )
  }
  if (!institution || !faculty || !facultySummary) return <CrmCircularProgress />
  if (faculty.institutionId !== institutionId) return <p role='alert'>Faculty does not belong to this institution.</p>

  const institutionName = institution.name
  return (
    <div>
      <CrmBreadcrumb
        items={[
          {
            label: 'Institutions',
          },
          {
            label: `${institutionName}`,
          },
          {
            label: faculty.name,
          },
          {
            label: 'Units',
            current: true,
          },
        ]}
      />
      <FacultyUnitsHeading
        facultyId={facultyId || ''}
        name={faculty?.name}
        icon={faculty?.iconKey as IconName}
        iconColor={faculty?.colorKey}
        institutionName={institution?.name}
        description={faculty?.description}
        summary={facultySummary}
        status={faculty.status}
      />
    </div>
  )
}
