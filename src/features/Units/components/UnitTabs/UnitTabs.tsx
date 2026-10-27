import { CrmBadge } from '@/components'
import styles from '@/features/Units/components/UnitTabs/UnitTabs.module.scss'
import clsx from 'clsx'

export type UnitTabId = 'all' | 'favourites'

interface UnitTab {
  id: UnitTabId
  label: string
  count: number
}

interface UnitTabsProps {
  tabs: UnitTab[]
  activeTab: UnitTabId
  onChange: (tab: UnitTabId) => void
}

export const UnitTabs: React.FC<UnitTabsProps> = ({ tabs, activeTab, onChange }) => {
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
          <span className={styles.tabLabel}>{tab.label}</span>{' '}
          <CrmBadge variant='dark' label={String(tab.count)} compact />
        </button>
      ))}
    </div>
  )
}
