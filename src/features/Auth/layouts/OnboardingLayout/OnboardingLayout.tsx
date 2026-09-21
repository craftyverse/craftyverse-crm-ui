import styles from '@/features/Auth/layouts/OnboardingLayout/OnboardingLayout.module.scss'
import { Outlet } from 'react-router'

export const OnboardingLayout: React.FC = () => {
  return (
    <div className={styles.onboardingContainer}>
      <Outlet />
    </div>
  )
}
