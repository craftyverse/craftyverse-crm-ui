import styles from '@/components/elements/CrmPill/CrmPill.module.scss'
import clsx from 'clsx'

interface CrmPillProps {
  title: string
  type: 'neutral' | 'alert'
}

export const CrmPill: React.FC<CrmPillProps> = ({ title, type }) => {
  return (
    <div className={clsx(styles.container, { [styles.neutral]: type === 'neutral', [styles.alert]: type === 'alert' })}>
      <span>{title}</span>
    </div>
  )
}
