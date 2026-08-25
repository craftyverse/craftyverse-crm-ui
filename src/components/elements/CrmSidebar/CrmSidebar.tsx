import styles from '@/components/elements/CrmSidebar/CrmSidebar.module.scss'
import type { CrmSidebarSectionConfig } from '@/components/elements/CrmSidebar/CrmSidebar.type'
import { CrmSidebarGroup } from '@/components/elements/CrmSidebar/CrmSidebarGroup/CrmSidebarGroup'
import { CrmSidebarHeader } from '@/components/elements/CrmSidebar/CrmSidebarHeader/CrmSidebarHeader'
import { CrmSidebarItem } from '@/components/elements/CrmSidebar/CrmSidebarItem/CrmSidebarItem'
import React from 'react'

interface CrmSidebarProps {
  sections: CrmSidebarSectionConfig[]
}

export const CrmSidebar: React.FC<CrmSidebarProps> = ({ sections }) => {
  return (
    <div className={styles.container}>
      <CrmSidebarHeader />
      <div className={styles.contents}>
        {sections.map((section) => (
          <section className={styles.section} key={section.id}>
            <div className={styles.sectionTitle}>{section.title}</div>
            <div className={styles.sectionItems}>
              {section.items.map((item) =>
                item.type === 'group' ? (
                  <CrmSidebarGroup group={item} key={item.id} />
                ) : (
                  <CrmSidebarItem item={item} key={item.id} />
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
