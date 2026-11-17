import { CrmBreadcrumb, CrmPageLoading } from '@/components'
import { FacultyUnitsHeading } from '@/features/Faculty/Pages/FacultyUnitsPage/Components/FacultyUnitsHeading'
import styles from '@/features/Faculty/Pages/FacultyUnitsPage/FacultyUnitsPage.module.scss'
import { SubjectOverallSummary } from '@/features/Subject/components/SubjectOverallSummary/SubjectOverallSummary'
import { SubjectSummaryCard } from '@/features/Subject/components/SubjectSummaryCard/SubjectSummaryCard'
import { SubjectTabs, type SubjectTabId } from '@/features/Subject/components/SubjectTabs/SubjectTabs'
import { SubjectToolbar } from '@/features/Subject/components/SubjectToolbar/SubjectToolbar'
import type { IconName } from 'lucide-react/dynamic'
import { useRetrieveFacultyQuery } from '@/store/api/faculty/faculty.api'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { useListSubjectsByFacultyQuery } from '@/store/api/subject/subject.api'
import type { CrmType } from '@craftyverse/types'
import { skipToken } from '@reduxjs/toolkit/query'
import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router'

const UnitPageContents = ({
  institutionId,
  facultyId,
  listSubjectQueryResult,
  listSubjects,
}: {
  institutionId: string
  facultyId: string
  listSubjectQueryResult: ReturnType<typeof useListSubjectsByFacultyQuery>
  listSubjects?: CrmType.subject.ListSubjectByFacultyReply
}) => {
  if (listSubjectQueryResult.isError) {
    return (
      <p className={styles.message} role='alert'>
        Failed to load units.
      </p>
    )
  }

  if (!listSubjects) return <CrmPageLoading />

  return (
    <div className={styles.UnitPageContentsWrapper}>
      {listSubjects.subjects.map((subject) => (
        <SubjectSummaryCard
          key={subject.id}
          institutionId={institutionId}
          facultyId={facultyId}
          id={subject.id}
          code={subject.code}
          name={subject.name}
          description={subject.description}
          summary={{
            totalResources: Number(subject.totalResourceCount) || 0,
            totalCollections: Number(subject.collectionCount) || 0,
            totalLectures: Number(subject.resourceSummary.lectureTypeCount) || 0,
            totalTutorials: Number(subject.resourceSummary.tutorialTypeCount) || 0,
            totalAssessments: Number(subject.resourceSummary.assessmentTypeCount) || 0,
            totalGuides: Number(subject.resourceSummary.unitGuideTypeCount) || 0,
          }}
          updatedAt={subject.timestamps.updatedAt || subject.timestamps.createdAt}
        />
      ))}
    </div>
  )
}

export const FacultyUnitsPage = () => {
  const [searchParams] = useSearchParams()
  const facultyId = searchParams.get('facultyId')
  const { institutionId } = useParams<{ institutionId: string }>()
  const hasContext = Boolean(institutionId && facultyId)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [activeTab, setActiveTab] = useState<SubjectTabId>('all')

  const institutionQuery = useRetrieveInstitutionQuery(hasContext ? { institutionId: institutionId! } : skipToken)
  const facultyQuery = useRetrieveFacultyQuery(hasContext ? { facultyId: facultyId! } : skipToken)
  const listSubjectsQuery = useListSubjectsByFacultyQuery(
    hasContext ? { facultyId: facultyId!, page: 1, pageSize: 20, q: searchQuery.trim() || undefined } : skipToken,
  )
  const { currentData: institution } = institutionQuery
  const { currentData: faculty } = facultyQuery
  const { currentData: listSubjects } = listSubjectsQuery

  if (!hasContext) return <p className={styles.message}>Select a faculty to view its units.</p>

  if (institutionQuery.isError || facultyQuery.isError) {
    return (
      <p className={styles.message} role='alert'>
        Failed to load faculty details.
      </p>
    )
  }

  if (!institution || !faculty) return <CrmPageLoading />

  const institutionName = institution.name
  return (
    <div className={styles.pageWrapper}>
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
        status={faculty.status}
      />
      {listSubjects && <SubjectOverallSummary summary={listSubjects.overallSummary} />}
      <SubjectToolbar onSearch={setSearchQuery} />
      <SubjectTabs
        tabs={[{ id: 'all', label: 'All units', count: listSubjects?.overallSummary.totalSubjectCount || 0 }]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      <UnitPageContents
        institutionId={institutionId!}
        facultyId={facultyId!}
        listSubjectQueryResult={listSubjectsQuery}
        listSubjects={listSubjects}
      />
    </div>
  )
}
