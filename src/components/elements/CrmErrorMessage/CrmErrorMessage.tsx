import styles from '@/components/elements/CrmErrorMessage/CrmErrorMessage.module.scss'
import { CrmIcon } from '@/components/elements/CrmIcon'
import { motion, useReducedMotion, type MotionProps } from 'framer-motion'
import { type ReactNode } from 'react'

interface CrmErrorMessageProps {
  children: ReactNode
  id: string
}

const errorMessageAnimation = (shouldReduceMotion: boolean): MotionProps => ({
  animate: 'visible',
  exit: 'hidden',
  initial: 'hidden',
  transition: {
    duration: shouldReduceMotion ? 0 : 0.1,
    ease: 'easeOut',
  },
  variants: {
    hidden: {
      height: 0,
      marginTop: 'calc(var(--spacing-12) * -1)',
      opacity: 0,
      y: shouldReduceMotion ? 0 : -4,
    },
    visible: {
      height: 'auto',
      marginTop: 0,
      opacity: 1,
      y: 0,
    },
  },
})

export const CrmErrorMessage: React.FC<CrmErrorMessageProps> = ({ children, id }) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={styles.errorMsgWrapper}
      id={id}
      role='alert'
      {...errorMessageAnimation(Boolean(shouldReduceMotion))}
    >
      <div className={styles.errorMsgContainer}>
        <CrmIcon name='alert-circle' color='var(--color-danger-700)' size='medium' />
        <span>{children}</span>
      </div>
    </motion.div>
  )
}
