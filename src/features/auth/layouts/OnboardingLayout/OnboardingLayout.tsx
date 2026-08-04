import styles from '@/features/auth/layouts/OnboardingLayout/OnboardingLayout.module.scss'
import React from 'react'
import { Outlet } from 'react-router'

export const OnboardingLayout: React.FC = () => {
  return (
    <div className={styles.onboardingContainer}>
      <Outlet />
    </div>
  )
}
