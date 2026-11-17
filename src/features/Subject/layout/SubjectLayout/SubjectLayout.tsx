import { CrmBreadcrumb, CrmPageLoading } from '@/components'
import { SubjectTabs } from '@/features/Subject/components/SubjectTabs/SubjectTabs'
import { SubjectHeader } from '@/features/Subject/pages/SubjectOverviewPage/components/SubjectHeader/SubjectHeader'
import { useRetrieveFacultyQuery } from '@/store/api/faculty/faculty.api'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { useRetrieveSubjectOverviewQuery } from '@/store/api/subject/subject.api'
import { skipToken } from '@reduxjs/toolkit/query'
import { ChevronLeft, FolderOpen, LayoutGrid } from 'lucide-react'
import { matchPath, Outlet, useLocation, useNavigate, useParams, useResolvedPath, useSearchParams } from 'react-router'
import styles from './SubjectLayout.module.scss'

export type SubjectLayoutContext = { subjectCode: string }

export const SubjectLayout = () => {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const basePath = useResolvedPath('.').pathname.replace(/\/$/, '')
  const { institutionId, subjectId } = useParams<{ institutionId: string; subjectId: string }>()
  const [searchParams] = useSearchParams()
  const facultyId = searchParams.get('facultyId')
  const institutionQuery = useRetrieveInstitutionQuery(institutionId ? { institutionId } : skipToken)
  const facultyQuery = useRetrieveFacultyQuery(facultyId ? { facultyId } : skipToken)

  const subjectOverviewQuery = useRetrieveSubjectOverviewQuery(subjectId ? { subjectId } : skipToken)
  const subjectData = subjectOverviewQuery.currentData

  // TODO: we'll need to design a dedicated 404 error page
  if (subjectOverviewQuery.isError) return <div role='alert'>Unable to load subject overview.</div>
  if (!subjectData) return <CrmPageLoading />

  const pageTabs = [
    {
      id: 'overview',
      label: (
        <div className={styles.tabLayout}>
          <LayoutGrid size={20} color='currentColor' />
          Overview
        </div>
      ),
    },
    {
      id: 'shared-resources',
      label: (
        <div className={styles.tabLayout}>
          <FolderOpen size={20} color='currentColor' />
          Shared Resources
        </div>
      ),
    },
  ]
  const activeTab = pageTabs.find((tab) => matchPath({ path: `${basePath}/${tab.id}`, end: false }, pathname))?.id ?? ''

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.pageHeader}>
        <div className={styles.pageBackIconWrapper}>
          <ChevronLeft
            size={24}
            color='currentColor'
            className={styles.backBtn}
            onClick={() => {
              navigate(-1)
            }}
          />
        </div>
        <CrmBreadcrumb
          items={[
            { label: 'Institutions', to: '/institutions' },
            ...(institutionId
              ? [
                  {
                    label: institutionQuery.currentData?.name || 'Institution',
                    to: `/${encodeURIComponent(institutionId)}/faculty`,
                  },
                ]
              : []),
            ...(institutionId && facultyId
              ? [
                  {
                    label: facultyQuery.currentData?.name || 'Units',
                    to: `/${encodeURIComponent(institutionId)}/faculty/units?${new URLSearchParams({ facultyId })}`,
                  },
                ]
              : []),
            { label: subjectData.subjectInformation.code, current: true },
          ]}
        />
      </div>

      <SubjectHeader {...subjectData.subjectInformation} />

      <SubjectTabs tabs={pageTabs} activeTab={activeTab} onChange={(tab) => navigate({ pathname: tab, search })} />

      <Outlet context={{ subjectCode: subjectData.subjectInformation.code } satisfies SubjectLayoutContext} />
    </div>
  )
}
