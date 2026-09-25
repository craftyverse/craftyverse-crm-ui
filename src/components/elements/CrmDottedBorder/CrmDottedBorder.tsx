import styles from '@/components/elements/CrmDottedBorder/CrmDottedBorder.module.scss'
import clsx from 'clsx'
import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface CrmDottedBorderProps extends ComponentPropsWithRef<'div'> {
  children: ReactNode
}

export function CrmDottedBorder({ children, className, ...divProps }: CrmDottedBorderProps) {
  return (
    <div {...divProps} className={clsx(styles.container, className)}>
      {children}
      <svg aria-hidden='true' className={styles.border}>
        <rect className={styles.stroke} />
      </svg>
    </div>
  )
}
