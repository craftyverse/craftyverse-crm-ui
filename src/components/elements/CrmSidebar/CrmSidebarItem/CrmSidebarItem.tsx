import type { CrmSidebarItemConfig } from '@/components/elements/CrmSidebar'
import styles from '@/components/elements/CrmSidebar/CrmSidebarItem/CrmSidebarItem.module.scss'
import { matchSidebarItemPath } from '@/components/elements/CrmSidebar/matchSidebarItemPath'
import { DynamicIcon } from 'lucide-react/dynamic'
import { motion, type Transition, type Variants } from 'framer-motion'
import { Link, useLocation } from 'react-router'

export interface CrmSidebarItemProps {
  item: CrmSidebarItemConfig
  // TODO: Notification function
}

const itemVariants: Variants = {
  rest: {
    backgroundColor: 'rgba(254, 246, 245, 0)',
    color: 'var(--color-greyscale-900)',
  },
  hover: {
    backgroundColor: 'var(--color-primary-50)',
    color: 'var(--color-primary-400)',
  },
  active: {
    backgroundColor: 'var(--color-primary-50)',
    color: 'var(--color-primary-400)',
  },
}

const hoverTransition: Transition = {
  duration: 0.1,
  ease: 'easeIn',
}

export const CrmSidebarItem: React.FC<CrmSidebarItemProps> = ({ item }) => {
  const { pathname } = useLocation()
  const isActive = item.type === 'internal' && matchSidebarItemPath(item, pathname)

  if (item.type !== 'internal') {
    return null
  }

  return (
    <Link to={item.to} className={styles.link} aria-current={isActive ? 'page' : undefined}>
      <motion.div
        animate={isActive ? 'active' : 'rest'}
        className={styles.container}
        initial='rest'
        transition={hoverTransition}
        variants={itemVariants}
        whileHover='hover'
      >
        {item.icon && <DynamicIcon size={20} color='currentColor' name={item.icon} />}
        <span>{item.label}</span>
      </motion.div>
    </Link>
  )
}
