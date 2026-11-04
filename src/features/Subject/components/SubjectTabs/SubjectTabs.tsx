import { CrmBadge } from '@/components'
import styles from '@/features/Subject/components/SubjectTabs/SubjectTabs.module.scss'
import clsx from 'clsx'
import type { ReactNode } from 'react'

interface SubjectTab {
  id: string
  label: ReactNode
  count?: number
}

interface SubjectTabsProps {
  tabs: SubjectTab[]
  activeTab: string
  onChange: (tab: string) => void
}

export const SubjectTabs: React.FC<SubjectTabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div className={styles.wrapper}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type='button'
          className={clsx(styles.tab, {
            [styles.active]: activeTab === tab.id,
          })}
          onClick={() => onChange(tab.id)}
        >
          <div className={styles.tabLabel}>{tab.label}</div>
          {tab.count != null && (
            <div className={styles.tabCount}>
              <CrmBadge variant='dark' label={String(tab.count)} compact />
            </div>
          )}
        </button>
      ))}
    </div>
  )
}
