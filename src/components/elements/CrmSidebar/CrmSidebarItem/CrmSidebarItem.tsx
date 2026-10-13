import { CrmIcon } from '@/components/elements/CrmIcon'
import type { CrmSidebarInternalItem, CrmSidebarItemConfig } from '@/components/elements/CrmSidebar/CrmSidebar.type'
import styles from '@/components/elements/CrmSidebar/CrmSidebarItem/CrmSidebarItem.module.scss'
import { motion, type Transition, type Variants } from 'framer-motion'
import { Link, matchPath, useLocation } from 'react-router'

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

const matchItemPath = (item: CrmSidebarInternalItem, pathname: string) => {
  const matchesDestination = matchPath(
    {
      path: item.to,
      end: true,
    },
    pathname,
  )

  const matchesAdditionalPath = item.matchPaths?.some((path) =>
    typeof path === 'string' ? Boolean(matchPath({ path, end: true }, pathname)) : path.test(pathname),
  )

  return Boolean(matchesDestination || matchesAdditionalPath)
}

export const CrmSidebarItem: React.FC<CrmSidebarItemProps> = ({ item }) => {
  const { pathname } = useLocation()
  const isActive = item.type === 'internal' && matchItemPath(item, pathname)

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
        <CrmIcon color='currentColor' name={item.icon} />
        <span>{item.label}</span>
      </motion.div>
    </Link>
  )
}
