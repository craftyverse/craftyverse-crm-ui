import { CrmStatusDot } from '@/components'
import styles from '@/features/Units/components/UnitsOverallSummary/UnitsOverallSummary.module.scss'
import type { CrmType } from '@craftyverse/types'
import type { ReactNode } from 'react'

interface UnitsOverallSummaryProps {
  summary: CrmType.subject.OverallSummary
}

const UnitOverallSummaryItem = ({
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

export const UnitsOverallSummary: React.FC<UnitsOverallSummaryProps> = ({ summary }) => {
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
    key: keyof CrmType.subject.OverallSummary
    title: ReactNode
    description: string
  }[]

  return (
    <div className={styles.wrapper}>
      {summaryItems.map(({ key, title, description }) => (
        <UnitOverallSummaryItem key={key} title={title} count={summary[key]} description={description} />
      ))}
    </div>
  )
}
