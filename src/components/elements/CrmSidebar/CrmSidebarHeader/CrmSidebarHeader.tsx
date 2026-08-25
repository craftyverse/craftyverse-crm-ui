import { CraftyverseLogoCompact } from '@/components/brand'
import styles from '@/components/elements/CrmSidebar/CrmSidebarHeader/CrmSidebarHeader.module.scss'
import React from 'react'

export const CrmSidebarHeader: React.FC = () => {
  return (
    <div className={styles.logoContainer}>
      <CraftyverseLogoCompact />
      <span>Craftyverse CRM</span>
    </div>
  )
}
