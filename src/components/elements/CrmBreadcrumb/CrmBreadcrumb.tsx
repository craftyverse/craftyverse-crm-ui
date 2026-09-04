import styles from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb.module.scss'
import { CrmIcon } from '@/components/elements/CrmIcon'
import clsx from 'clsx'
import React from 'react'
import { Link } from 'react-router'

interface CrmBreadcrumbItem {
  label: string
  to?: string
  onClick?: (e: React.MouseEvent) => void
  current?: boolean
}

interface CrmBreadcrumbProps {
  items: CrmBreadcrumbItem[]
}

export const CrmBreadcrumb: React.FC<CrmBreadcrumbProps> = ({ items }) => {
  if (!items || items.length === 0) return null
  return (
    <ol className={styles.container}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        return (
          <li key={idx} className={styles.item}>
            {item.to && !isLast ? (
              <Link className={styles.breadcrumbLink} to={item.to}>
                {item.label}
              </Link>
            ) : (
              <span
                className={clsx({
                  [styles.breadcrumbCurrent]: isLast,
                  [styles.breadcrumbPast]: !isLast,
                })}
              >
                {item.label}
              </span>
            )}

            {!isLast && <CrmIcon name='chevron-right' size={14} />}
          </li>
        )
      })}
    </ol>
  )
}
