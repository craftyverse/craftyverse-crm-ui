import styles from '@/features/AdminDashboard/layout/AdminDashboardLayout/AdminDashboardLayout.module.scss'
import React from 'react'
import { Outlet } from 'react-router'
import { AdminDashboardNav } from '../../components/AdminDashboardNav/AdminDashboardNav'
import { AdminDashboardTopNav } from '../../components/AdminDashboardTopNav/AdminDashboardTopNav'

export const AdminDashboardLayout: React.FC = () => {
  return (
    <div className={styles.layout}>
      <AdminDashboardNav />
      <div className={styles.page}>
        <AdminDashboardTopNav />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
