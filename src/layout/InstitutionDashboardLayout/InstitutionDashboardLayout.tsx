import { InstitutionDashboardNav } from '@/features/InstitutionDashboard/components/InstitutionDashboardNav/InstitutionDashboardNav'
import { InstitutionDashboardTopNav } from '@/features/InstitutionDashboard/components/InstitutionDashboardTopNav/InstitutionDashboardTopNav'
import styles from '@/layout/InstitutionDashboardLayout/InstitutionDashboardLayout.module.scss'
import { Outlet } from 'react-router'

export const InstitutionDashboardLayout: React.FC = () => {
  return (
    <div className={styles.layout}>
      <InstitutionDashboardNav />
      <div className={styles.page}>
        <InstitutionDashboardTopNav />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
