import { CrmCircularProgress } from '@/components/elements/CrmCircularProgress'
import styles from '@/components/elements/CrmPageLoading/CrmPageLoading.module.scss'

export const CrmPageLoading = () => (
  <div className={styles.container}>
    <CrmCircularProgress />
  </div>
)
