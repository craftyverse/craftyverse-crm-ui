import { CraftyverseLogoCompact } from '@/components/brand/CraftyverseLogoCompact'
import styles from '@/components/elements/CrmSidebar/CrmSidebarHeader/CrmSidebarHeader.module.scss'

export const CrmSidebarHeader: React.FC = () => {
  return (
    <div className={styles.logoContainer}>
      <CraftyverseLogoCompact />
      <span>Craftyverse CRM</span>
    </div>
  )
}
