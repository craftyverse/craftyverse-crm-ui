import { CrmIcon } from '@/components/elements/CrmIcon'
import type { CrmSidebarGroupConfig } from '@/components/elements/CrmSidebar/CrmSidebar.type'
import styles from '@/components/elements/CrmSidebar/CrmSidebarGroup/CrmSidebarGroup.module.scss'
import { CrmSidebarItem } from '@/components/elements/CrmSidebar/CrmSidebarItem/CrmSidebarItem'
import { AnimatePresence, motion, type Transition, type Variants } from 'framer-motion'
import React, { useState } from 'react'

export interface CrmSidebarGroupProps {
  group: CrmSidebarGroupConfig
  // TODO: Notification function
}

const groupContentsVariants: Variants = {
  rest: {
    backgroundColor: 'rgba(254, 246, 245, 0)',
    color: 'var(--color-greyscale-900)',
  },
  hover: {
    backgroundColor: 'var(--color-primary-50)',
    color: 'var(--color-primary-400)',
  },
}

const hoverTransition: Transition = {
  duration: 0.1,
  ease: 'easeIn',
}

const groupItemsVariants: Variants = {
  collapsed: {
    opacity: 0,
  },
  expanded: {
    opacity: 1,
  },
}

const expansionTransition: Transition = {
  duration: 0.1,
  ease: 'easeInOut',
}

export const CrmSidebarGroup: React.FC<CrmSidebarGroupProps> = ({ group }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(group.defaultExpanded ?? false)

  const handleGroupExpand = () => {
    setIsExpanded((prev) => !prev)
  }
  return (
    <div className={styles.crmSidebarGroupContainer}>
      <motion.div
        className={styles.groupContents}
        initial='rest'
        transition={hoverTransition}
        variants={groupContentsVariants}
        whileHover='hover'
        onClick={handleGroupExpand}
      >
        <div className={styles.leftContent}>
          <div className={styles.left}>
            <CrmIcon color='currentColor' name={group.icon} />
          </div>
          <div className={styles.label}>{group.label}</div>
        </div>

        <div className={styles.rightContent}>
          {!isExpanded ? (
            <CrmIcon color='currentColor' name={'chevron-down'} />
          ) : (
            <CrmIcon color='currentColor' name='chevron-up' />
          )}
        </div>
      </motion.div>
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            animate='expanded'
            className={styles.groupItemContents}
            exit='collapsed'
            initial='collapsed'
            transition={expansionTransition}
            variants={groupItemsVariants}
          >
            {group.children.map((item) => (
              <CrmSidebarItem item={item} key={item.id} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
