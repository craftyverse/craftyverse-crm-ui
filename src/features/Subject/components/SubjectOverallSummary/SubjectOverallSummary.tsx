import { CrmStatusDot } from '@/components'
import styles from '@/features/Subject/components/SubjectOverallSummary/SubjectOverallSummary.module.scss'
import type { CrmType } from '@craftyverse/types'
import type { ReactNode } from 'react'

interface SubjectOverallSummaryProps {
  summary: CrmType.subject.ListSubjectByFacultyReply['overallSummary']
}

const SubjectOverallSummaryItem = ({
  title,
  count,
  description,
}: {
  title: ReactNode
  count: number
  description: string
}) => {
  return (
    <div className={styles.itemWrapper}>
      <span className={styles.itemTitle}>{title}</span>
      <span className={styles.itemCount}>{count}</span>
      <span className={styles.itemDescription}>{description}</span>
    </div>
  )
}

export const SubjectOverallSummary: React.FC<SubjectOverallSummaryProps> = ({ summary }) => {
  const summaryItems = [
    { key: 'totalSubjectCount', title: 'Units', description: 'Total units' },
    { key: 'totalResourcesCount', title: 'Resources', description: 'Total resources' },
    { key: 'totalCollectionCount', title: 'Collections', description: 'Total collections' },
    {
      key: 'totalPublishedCount',
      title: (
        <div className={styles.summaryItemTitle}>
          <CrmStatusDot status='active' />
          Published
        </div>
      ),
      description: 'Published resources',
    },
    {
      key: 'totalReviewNeededCount',
      title: (
        <div className={styles.summaryItemTitle}>
          <CrmStatusDot status='warning' />
          Review Needed
        </div>
      ),
      description: 'Awaiting review',
    },
    {
      key: 'totalProcessingCount',
      title: (
        <div className={styles.summaryItemTitle}>
          <CrmStatusDot status='inProgress' />
          Processing
        </div>
      ),
      description: 'Currently processing',
    },
  ] satisfies {
    key: keyof CrmType.subject.ListSubjectByFacultyReply['overallSummary']
    title: ReactNode
    description: string
  }[]

  return (
    <div className={styles.wrapper}>
      {summaryItems.map(({ key, title, description }) => (
        <SubjectOverallSummaryItem key={key} title={title} count={summary[key]} description={description} />
      ))}
    </div>
  )
}
