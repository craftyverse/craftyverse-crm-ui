import styles from '@/components/elements/CvAlert/CvAlert.module.scss'
import { CvIcon } from '@/components/elements/CvIcon'
import type { IconName } from '@/IconName'
import clsx from 'clsx'
import React, { type ReactNode } from 'react'

type CvAlertVariant = 'success' | 'warning' | 'error' | 'info'

interface CvAlertProps {
  variant: CvAlertVariant
  mode?: 'inline' | 'default'
  title?: string
  subtitle?: ReactNode
  icon?: IconName
  className?: string
  children?: ReactNode
  showCloseButton?: boolean
  onClose?: () => void
}

const defaultIconByVariant: Record<CvAlertVariant, IconName> = {
  success: 'square-rounded-check',
  warning: 'alert-square-rounded',
  error: 'alert-square-rounded',
  info: 'alert-square-rounded',
}

const iconColorByVariant: Record<CvAlertVariant, string> = {
  success: 'var(--color-success-700)',
  warning: 'var(--color-warning-700)',
  error: 'var(--color-danger-700)',
  info: 'var(--color-info-700)',
}

export const CvAlert: React.FC<CvAlertProps> = ({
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
      <CvIcon className={styles.icon} name={iconName} color={iconColorByVariant[variant]} />

      <div className={styles.heading}>
        <div className={styles.headingInfo}>
          <span>{title}</span>
          <span>{subtitle}</span>
        </div>

        {showCloseButton && (
          <button>
            <CvIcon name={'x'} onClick={onClose} />
          </button>
        )}
      </div>

      {children && <div className={styles.content}>{children}</div>}
    </div>
  )
}
