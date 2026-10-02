import { CrmIcon } from '@/components/elements'
import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcher/InstitutionSwitcher.module.scss'
import { InstitutionSwitcherDropdown } from '@/features/InstitutionDashboard/components/InstitutionSwitcherDropdown/InstitutionSwitcherDropdown'
import { useClickOutside } from '@/hooks/useClickOutside/useClickOutside'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { capitalise } from '@/utils/capitalise/capitalise'
import { skipToken } from '@reduxjs/toolkit/query'
import { AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'

interface InstitutionSwitcherProps {
  institutionId: string
}

export const InstitutionSwitcher: React.FC<InstitutionSwitcherProps> = ({ institutionId }) => {
  const [isOpened, setIsOpened] = useState<boolean>(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useClickOutside(wrapperRef, () => setIsOpened(false), isOpened)

  const handleClick = () => {
    setIsOpened((prev) => !prev)
  }

  const { currentData: institution } = useRetrieveInstitutionQuery(institutionId ? { institutionId } : skipToken)
  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <div className={styles.container} onClick={handleClick}>
        <img src={institution?.logoAssetId} alt={`${institution?.name} logo`} className={styles.logo} />
        <div className={styles.institutionSwitcherInfo}>
          <span className={styles.institutionName}>{institution?.name}</span>
          <div className={styles.institutionSwitcherLocation}>
            <span>{capitalise(institution?.type || '')}</span>
            <span aria-hidden='true'>·</span>
            <span>
              {institution?.location.city}, {institution?.location.state}
            </span>
          </div>
        </div>
        <CrmIcon name='chevron-up' color='var(--color-greyscale-600)' className={styles.chevron} data-open={isOpened} />
      </div>
      <AnimatePresence>
        {isOpened && (
          <InstitutionSwitcherDropdown
            fields={{
              id: institution?.id,
              logo: institution?.logoAssetId,
              name: institution?.name,
              type: institution?.type,
              city: institution?.location.city,
              state: institution?.location.state,
              status: institution?.status,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
