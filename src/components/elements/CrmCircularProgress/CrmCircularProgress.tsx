import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'

import styles from '@/components/elements/CrmCircularProgress/CrmCircularProgress.module.scss'

export type CrmCircularProgressVariant = 'determinate' | 'indeterminate'

export type CrmCircularProgressProps = {
  value?: number
  variant?: CrmCircularProgressVariant
  size?: number
  thickness?: number
  color?: string
  trackColor?: string
  ariaLabel?: string
  className?: string
  style?: CSSProperties
  'data-testid'?: string
}

const DefaultSize = 40
const DefaultThickness = 3.6

function clampProgressValue(value: number) {
  return Math.min(100, Math.max(0, value))
}

type IndeterminateCircleStyle = CSSProperties & {
  '--cv-circular-progress-short-dash': string
  '--cv-circular-progress-short-gap': string
  '--cv-circular-progress-long-dash': string
  '--cv-circular-progress-long-gap': string
  '--cv-circular-progress-circumference': string
  '--cv-circular-progress-middle-offset': string
  '--cv-circular-progress-end-offset': string
}

export function CrmCircularProgress({
  value = 0,
  variant = 'indeterminate',
  size = DefaultSize,
  thickness = DefaultThickness,
  color = 'currentColor',
  trackColor = 'transparent',
  ariaLabel = 'Loading',
  className,
  style,
  'data-testid': dataTestId,
}: CrmCircularProgressProps) {
  const isDeterminate = variant === 'determinate'
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  const clampedValue = clampProgressValue(value)
  const dashOffset = circumference - (clampedValue / 100) * circumference
  const indeterminateShortDash = circumference * 0.18
  const indeterminateLongDash = circumference * 0.72
  const indeterminateCircleStyle: IndeterminateCircleStyle = {
    '--cv-circular-progress-short-dash': `${indeterminateShortDash}`,
    '--cv-circular-progress-short-gap': `${circumference - indeterminateShortDash}`,
    '--cv-circular-progress-long-dash': `${indeterminateLongDash}`,
    '--cv-circular-progress-long-gap': `${circumference - indeterminateLongDash}`,
    '--cv-circular-progress-circumference': `${circumference}`,
    '--cv-circular-progress-middle-offset': `${-circumference * 0.35}`,
    '--cv-circular-progress-end-offset': `${-circumference}`,
  }

  return (
    <span
      aria-label={ariaLabel}
      aria-valuemax={isDeterminate ? 100 : undefined}
      aria-valuemin={isDeterminate ? 0 : undefined}
      aria-valuenow={isDeterminate ? clampedValue : undefined}
      className={className}
      data-testid={dataTestId}
      role='progressbar'
      style={{
        color,
        display: 'inline-flex',
        flexShrink: 0,
        height: size,
        lineHeight: 0,
        width: size,
        ...style,
      }}
    >
      <svg
        className={isDeterminate ? undefined : styles.indeterminateSvg}
        height={size}
        style={{
          display: 'block',
          transform: isDeterminate ? 'rotate(-90deg)' : undefined,
          transformOrigin: '50% 50%',
        }}
        viewBox={`0 0 ${size} ${size}`}
        width={size}
      >
        {trackColor !== 'transparent' && (
          <circle cx={size / 2} cy={size / 2} fill='none' r={radius} stroke={trackColor} strokeWidth={thickness} />
        )}

        {isDeterminate ? (
          <motion.circle
            animate={{ strokeDashoffset: dashOffset }}
            cx={size / 2}
            cy={size / 2}
            fill='none'
            initial={{ strokeDashoffset: circumference }}
            r={radius}
            stroke='currentColor'
            strokeDasharray={circumference}
            strokeLinecap='round'
            strokeWidth={thickness}
            transition={{
              duration: 0.28,
              ease: 'easeOut',
            }}
          />
        ) : (
          <circle
            className={styles.indeterminateCircle}
            cx={size / 2}
            cy={size / 2}
            fill='none'
            r={radius}
            stroke='currentColor'
            strokeLinecap='round'
            strokeWidth={thickness}
            style={indeterminateCircleStyle}
          />
        )}
      </svg>
    </span>
  )
}
