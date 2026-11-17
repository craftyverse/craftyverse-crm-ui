import styles from '@/components/elements/CrmAlert/CrmAlert.module.scss'
import clsx from 'clsx'
import { X } from 'lucide-react'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
import { type ReactNode } from 'react'

type CrmAlertVariant = 'success' | 'warning' | 'error' | 'info'

interface CrmAlertProps {
  variant: CrmAlertVariant
  mode?: 'inline' | 'default'
  title?: string
  subtitle?: ReactNode
  icon?: IconName
  className?: string
  children?: ReactNode
  showCloseButton?: boolean
  onClose?: () => void
}

const defaultIconByVariant: Record<CrmAlertVariant, IconName> = {
  success: 'square-check',
  warning: 'square-exclamation-point',
  error: 'square-exclamation-point',
  info: 'square-exclamation-point',
}

const iconColorByVariant: Record<CrmAlertVariant, string> = {
  success: 'var(--color-success-700)',
  warning: 'var(--color-warning-700)',
  error: 'var(--color-danger-700)',
  info: 'var(--color-info-700)',
}

export const CrmAlert: React.FC<CrmAlertProps> = ({
  variant,
  mode = 'default',
  title,
  subtitle,
  icon,
  className,
  showCloseButton,
  onClose,
  children,
}) => {
  const iconName = icon ?? defaultIconByVariant[variant]

  return (
    <div className={clsx(styles.container, styles[variant], mode === 'inline' && styles.inline, className)}>
      <DynamicIcon size={20} className={styles.icon} name={iconName} color={iconColorByVariant[variant]} />

      <div className={styles.heading}>
        <div className={styles.headingInfo}>
          <span>{title}</span>
          <span>{subtitle}</span>
        </div>

        {showCloseButton && (
          <button>
            <X size={20} onClick={onClose} />
          </button>
        )}
      </div>

      {children && <div className={styles.content}>{children}</div>}
    </div>
  )
}
