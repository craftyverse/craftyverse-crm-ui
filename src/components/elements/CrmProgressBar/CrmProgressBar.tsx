import styles from '@/components/elements/CrmProgressBar/CrmProgressBar.module.scss'
import clsx from 'clsx'
import type { ReactNode } from 'react'

interface CrmProgressBarProps {
  leftAdornment?: ReactNode
  rightAdornment?: ReactNode
  value: number
  max?: number
  className?: string
  wrapperClassName?: string
}
export const CrmProgressBar: React.FC<CrmProgressBarProps> = ({
  value,
  max = 100,
  className,
  wrapperClassName,
  leftAdornment,
  rightAdornment,
}) => {
  // use max value if not undefined or greater than 0, otherwise default to 100
  const safeMaxValue = max !== undefined && Number.isFinite(max) && max > 0 ? max : 100

  // use value if it's a finite number, otherwise use 0
  const safeValue = Number.isFinite(value) ? value : 0

  // Keeping progress between 0 and the max number
  const progress = Math.min(safeMaxValue, Math.max(0, safeValue))

  return (
    <div className={clsx(styles.wrapper, wrapperClassName)}>
      <div className={styles.adornments}>
        <div>{leftAdornment}</div>
        <div>{rightAdornment}</div>
      </div>
      <progress className={clsx(styles.progressBar, className)} value={progress} max={safeMaxValue} />
    </div>
  )
}
