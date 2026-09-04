import styles from '@/components/elements/CrmPill/CrmPill.module.scss'
import clsx from 'clsx'

interface CrmPillProps {
  title: string
  type: 'neutral'
}

export const CrmPill: React.FC<CrmPillProps> = ({ title, type }) => {
  return (
    <div className={clsx(styles.container, { [styles.neutral]: type === 'neutral' })}>
      <span>{title}</span>
    </div>
  )
}
