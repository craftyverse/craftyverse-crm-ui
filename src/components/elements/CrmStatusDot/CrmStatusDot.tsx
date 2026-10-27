import styles from '@/components/elements/CrmStatusDot/CrmStatusDot.module.scss'
import type { CSSProperties } from 'react'

export interface CrmStatusDotProps {
  /** Semantic color: green, red, amber, or blue respectively. */
  status?: 'active' | 'error' | 'warning' | 'inProgress'
  /** Dot diameter in pixels. @default 8 */
  size?: number
  /** Overrides the status color. Without a status, inherits the surrounding text color. */
  color?: CSSProperties['color']
  /** Accessible description. Omit when adjacent text already conveys the status. */
  ariaLabel?: string
}

const statusColors = {
  active: 'var(--color-success-700)',
  error: 'var(--color-danger-700)',
  warning: 'var(--color-warning-700)',
  inProgress: 'var(--color-info-700)',
}

/** A status dot that can stand alone or accompany a status label. */
export const CrmStatusDot = ({ size = 8, status, color, ariaLabel }: CrmStatusDotProps) => (
  <span
    className={styles.dot}
    style={{ width: size, height: size, backgroundColor: color ?? (status ? statusColors[status] : 'currentColor') }}
    role={ariaLabel ? 'img' : undefined}
    aria-label={ariaLabel}
    aria-hidden={ariaLabel ? undefined : true}
  />
)
