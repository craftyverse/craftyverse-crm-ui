import { CrmCircularProgress } from '@/components/elements/CrmCircularProgress'
import styles from './CrmPageLoading.module.scss'

export const CrmPageLoading = () => (
  <div className={styles.container}>
    <CrmCircularProgress />
  </div>
)
