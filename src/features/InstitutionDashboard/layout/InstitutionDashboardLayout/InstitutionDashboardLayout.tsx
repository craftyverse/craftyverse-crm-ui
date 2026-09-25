import styles from '@/features/InstitutionDashboard/layout/InstitutionDashboardLayout/InstitutionDashboardLayout.module.scss'
import { Outlet } from 'react-router'
import { InstitutionDashboardNav } from '../../components/InstitutionDashboardNav/InstitutionDashboardNav'
import { InstitutionDashboardTopNav } from '../../components/InstitutionDashboardTopNav/InstitutionDashboardTopNav'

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
