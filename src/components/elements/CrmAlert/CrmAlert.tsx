import styles from '@/components/elements/CrmAlert/CrmAlert.module.scss'
import { CrmIcon } from '@/components/elements/CrmIcon'
import type { IconName } from '@/IconName'
import clsx from 'clsx'
import React, { type ReactNode } from 'react'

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
  success: 'square-rounded-check',
  warning: 'alert-square-rounded',
  error: 'alert-square-rounded',
  info: 'alert-square-rounded',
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
      <CrmIcon className={styles.icon} name={iconName} color={iconColorByVariant[variant]} />

      <div className={styles.heading}>
        <div className={styles.headingInfo}>
          <span>{title}</span>
          <span>{subtitle}</span>
        </div>

        {showCloseButton && (
          <button>
            <CrmIcon name={'x'} onClick={onClose} />
          </button>
        )}
      </div>

      {children && <div className={styles.content}>{children}</div>}
    </div>
  )
}
