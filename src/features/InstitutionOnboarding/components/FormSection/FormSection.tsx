import { CrmIcon } from '@/components/elements'
import styles from '@/features/InstitutionOnboarding/components/FormSection/FormSection.module.scss'
import type { IconName } from '@/IconName'
import clsx from 'clsx'
import { AnimatePresence, motion, useReducedMotion, type Transition, type Variants } from 'framer-motion'
import { useState, type ReactNode } from 'react'

interface FormSectionProps {
  children: ReactNode
  icon: IconName
  title: string
  subtitle?: string
  badge?: ReactNode
  collapsible?: boolean
  defaultExpanded?: boolean
  isExpanded?: boolean
  onExpand?: (expanded: boolean) => void
  isSectionCentered?: boolean
}

const sectionContentsTransition: Transition = {
  duration: 0.2,
  ease: 'easeIn',
}

const sectionContentsVariants: Variants = {
  collapsed: { height: 0, opacity: 0, overflow: 'hidden' },
  expanded: {
    height: 'auto',
    opacity: 1,
    transitionEnd: { overflow: 'visible' },
  },
}

export const FormSection: React.FC<FormSectionProps> = ({
  children,
  icon,
  title,
  subtitle,
  badge,
  isExpanded,
  defaultExpanded,
  collapsible,
  onExpand,
  isSectionCentered,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultExpanded ?? false)
  const shouldReduceMotion = useReducedMotion()
  const expanded = isExpanded ?? isOpen

  const handleExpand = () => {
    if (!collapsible) return

    const nextExpanded = !expanded
    if (isExpanded === undefined) {
      setIsOpen(nextExpanded)
    }

    onExpand?.(nextExpanded)
  }
  return (
    <section className={styles.container}>
      <div
        className={clsx(styles.header, { [styles.headerExpanded]: !collapsible || expanded })}
        onClick={handleExpand}
      >
        <div className={styles.heading}>
          <div className={styles.icon}>
            <CrmIcon color='var(--color-primary-400)' name={icon} size='medium' />
          </div>
          <div className={styles.headingText}>
            <div className={styles.title}>
              <span>{title}</span>
              {badge}
            </div>
            <span className={styles.subtitle}>{subtitle}</span>
          </div>
        </div>
        {collapsible && (
          <span className={clsx(styles.toggleIcon, { [styles.toggleIconExpanded]: expanded })} aria-hidden='true'>
            <CrmIcon name='chevron-down' color='var(--color-greyscale-500)' />
          </span>
        )}
      </div>
      <AnimatePresence initial={false}>
        {(!collapsible || expanded) && (
          <motion.div
            animate='expanded'
            className={clsx(styles.content, { [styles.sectionCentered]: isSectionCentered })}
            exit='collapsed'
            initial='collapsed'
            transition={shouldReduceMotion ? { duration: 0 } : sectionContentsTransition}
            variants={sectionContentsVariants}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
