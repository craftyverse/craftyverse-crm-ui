import styles from '@/components/controls/CrmButton/CrmButton.module.scss'
import { CrmCircularProgress } from '@/components/elements/CrmCircularProgress'
import clsx from 'clsx'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import {
  type CSSProperties,
  type FocusEventHandler,
  type MouseEventHandler,
  type ReactNode,
  useRef,
  useState,
} from 'react'

export type ButtonColour = 'primary' | 'secondary' | 'tertiary' | 'alert' | 'success' | 'warning' | 'successDark'

interface CrmButtonProps {
  type: 'button' | 'submit'
  buttonColor: ButtonColour
  disabled?: boolean
  isLoading?: boolean
  children: ReactNode
  variant?: 'filled' | 'outlined' | 'outlinedDark' | 'tertiary'
  buttonSize: 'large' | 'medium' | 'small'
  onClick?: MouseEventHandler<HTMLButtonElement>
  onFocus?: FocusEventHandler
  onBlur?: FocusEventHandler
  fullWidth?: boolean
  width?: CSSProperties['width']
  startAdornment?: ReactNode
  endAdornment?: ReactNode
  className?: string
  alignment?: 'left' | 'center' | 'right'
}

interface Ripple {
  id: number
  size: number
  x: number
  y: number
}

const rippleMotion: Variants = {
  initial: {
    opacity: 0.26,
    scale: 0,
  },
  animate: {
    opacity: 0,
    scale: 1,
  },
}

interface CrmButtonRippleProps {
  onComplete: () => void
  ripple: Ripple
}

const loadingIndicatorSize = {
  small: 16,
  medium: 20,
  large: 24,
} satisfies Record<CrmButtonProps['buttonSize'], number>

const CrmButtonRipple: React.FC<CrmButtonRippleProps> = ({ onComplete, ripple }) => (
  <motion.span
    aria-hidden='true'
    animate='animate'
    className={styles.ripple}
    initial='initial'
    onAnimationComplete={onComplete}
    style={{
      height: ripple.size,
      left: ripple.x,
      top: ripple.y,
      width: ripple.size,
    }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
    variants={rippleMotion}
  />
)

export const CrmButton: React.FC<CrmButtonProps> = ({
  buttonColor,
  buttonSize,
  children,
  disabled,
  isLoading,
  onBlur,
  onClick,
  onFocus,
  type,
  variant,
  startAdornment,
  endAdornment,
  fullWidth,
  width,
  className,
  alignment = 'center',
}) => {
  const rippleId = useRef(0)
  const [ripples, setRipples] = useState<Ripple[]>([])
  const shouldReduceMotion = useReducedMotion()

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (variant === 'tertiary' || disabled || isLoading || shouldReduceMotion) {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2
    const id = rippleId.current

    rippleId.current += 1
    setRipples((currentRipples) => [...currentRipples, { id, size, x, y }])
  }

  return (
    <motion.button
      className={clsx(styles.container, {
        [styles.small]: buttonSize === 'small',
        [styles.medium]: buttonSize === 'medium',
        [styles.large]: buttonSize === 'large',
        [styles.filled]: variant === 'filled',
        [styles.outlined]: variant === 'outlined',
        [styles.tertiary]: variant === 'tertiary',
        [styles.outlinedDark]: variant === 'outlinedDark',
        [styles.alignLeft]: alignment === 'left',
        [styles.alignRight]: alignment === 'right',
        [styles.secondary]: buttonColor === 'secondary',
        [styles.alert]: buttonColor === 'alert',
        [styles.success]: buttonColor === 'success',
        [styles.warning]: buttonColor === 'warning',
        [styles.disabled]: disabled,
        [styles.fullWidth]: fullWidth,
      })}
      disabled={disabled || isLoading}
      onBlur={onBlur}
      onClick={onClick}
      onFocus={onFocus}
      onPointerDown={handlePointerDown}
      style={{ width: fullWidth ? undefined : width }}
      type={type}
    >
      {isLoading ? (
        <CrmCircularProgress
          className={styles.loadingIndicator}
          size={loadingIndicatorSize[buttonSize]}
          thickness={2.4}
        />
      ) : (
        <div className={styles.content}>
          {startAdornment != null && <span className={styles.adornment}>{startAdornment}</span>}
          <span className={clsx(styles.label, className)}>{children}</span>
          {endAdornment != null && <span className={styles.adornment}>{endAdornment}</span>}
        </div>
      )}

      <AnimatePresence>
        {ripples.map((ripple) => (
          <CrmButtonRipple
            key={ripple.id}
            onComplete={() => {
              setRipples((currentRipples) => currentRipples.filter(({ id }) => id !== ripple.id))
            }}
            ripple={ripple}
          />
        ))}
      </AnimatePresence>
    </motion.button>
  )
}
