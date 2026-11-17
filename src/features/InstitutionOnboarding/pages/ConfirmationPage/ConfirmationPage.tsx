import { CrmButton } from '@/components/controls'
import styles from '@/features/InstitutionOnboarding/pages/ConfirmationPage/ConfirmationPage.module.scss'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { capitalise } from '@/utils/capitalise/capitalise'
import { skipToken } from '@reduxjs/toolkit/query/react'
import { Check, Landmark, LayoutGrid, MapPin, School } from 'lucide-react'
import { useNavigate, useParams } from 'react-router'

export const ConfirmationPage = () => {
  const { institutionId } = useParams<{ institutionId: string }>()
  const { data: response } = useRetrieveInstitutionQuery(institutionId ? { institutionId } : skipToken)

  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/institution/${encodeURIComponent(institutionId || '')}`)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.contents}>
        <div className={styles.IconContainer}>
          <Check size={36} color='var(--color-greyscale-0)' />
        </div>
        <>
          <p className={styles.title}>Institution Created</p>
          <p className={styles.description}>
            Your institution is ready. Head to your dashboard to add units, upload resources and invite your team.
          </p>
        </>
        <div className={styles.institutionInfoContainer}>
          <div className={styles.institutionInfoIcon}>
            <Landmark size={20} color='var(--color-greyscale-0)' />
          </div>
          <div className={styles.institutionInfoContent}>
            <p className={styles.institutionName}>{response?.name}</p>
            <div className={styles.institutionInfoWrapper}>
              <div className={styles.institutionInfoCell}>
                <School size={16} color='var(--color-greyscale-600)' />
                <span>{capitalise(response?.type || '')}</span>
              </div>
              <div className={styles.institutionInfoCell}>
                <MapPin size={16} color='var(--color-greyscale-600)' />
                <span>{capitalise(response?.location.city || '')}</span>
              </div>
            </div>
          </div>
        </div>
        <CrmButton
          type={'button'}
          buttonColor={'primary'}
          buttonSize={'large'}
          variant='filled'
          className={styles.confirmBtn}
          onClick={handleClick}
        >
          <LayoutGrid size={20} color='var(--color-greyscale-0)' />
          <span>Go to institution dashboard</span>
        </CrmButton>
      </div>
    </div>
  )
}
