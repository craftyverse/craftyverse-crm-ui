import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcher/InstitutionSwitcher.module.scss'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding.api'
import { skipToken } from '@reduxjs/toolkit/query'

interface InstitutionSwitcherProps {
  institutionId: string
}

export const InstitutionSwitcher: React.FC<InstitutionSwitcherProps> = ({ institutionId }) => {
  const { currentData: institution } = useRetrieveInstitutionQuery(institutionId ? { institutionId } : skipToken)
  return (
    <div className={styles.container}>
      <div className={styles.InsitutionIconContainer}></div>
      {institution?.name}
    </div>
  )
}
