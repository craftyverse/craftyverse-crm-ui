import { CrmIcon } from '@/components/elements'
import { CrmPill } from '@/components/elements/CrmPill/CrmPill'
import { CrmStatusBadge, type CrmStatusBadgeType } from '@/components/elements/CrmStatusBadge/CrmStatusBadge'
import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcherDropdown/InstitutionSwitcherDropdown.module.scss'
import { InstitutionSwitcherRow } from '@/features/InstitutionDashboard/components/InstitutionSwitcherRow/InstitutionSwitcherRow'
import { useListInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { capitalise } from '@/utils/capitalise/capitalise'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { useNavigate } from 'react-router'

interface InstitutionSwitcherDropdownProps {
  fields: {
    id?: string
    logo?: string
    name?: string
    type?: string
    city?: string
    state?: string
    status?: CrmStatusBadgeType
  }
}

const dropdownVariants: Variants = {
  closed: (shouldReduceMotion: boolean) => ({
    opacity: 0,
    y: -4,
    pointerEvents: 'none',
    transition: { duration: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' },
  }),
  opened: (shouldReduceMotion: boolean) => ({
    opacity: 1,
    y: 0,
    pointerEvents: 'auto',
    transition: { duration: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' },
  }),
}

export const InstitutionSwitcherDropdown: React.FC<InstitutionSwitcherDropdownProps> = ({ fields }) => {
  const shouldReduceMotion = useReducedMotion()
  const { data: institutionsList } = useListInstitutionQuery({ pageSize: 4 })
  const navigate = useNavigate()

  const handleInstitutionSwitch = (institutionId: string) => {
    navigate(`/${encodeURIComponent(institutionId)}`)
  }

  const handleCreateInstitution = () => {
    navigate('/institution-onboarding/details')
  }

  const handleManageInstitutions = () => {
    navigate('/institutions')
  }

  return (
    <motion.div
      className={styles.dropdown}
      variants={dropdownVariants}
      custom={Boolean(shouldReduceMotion)}
      initial='closed'
      animate='opened'
      exit='closed'
    >
      <div className={styles.activeInstitutionSection}>
        <span className={styles.heading}>{'current institution'.toUpperCase()}</span>
        <div className={styles.activeInstitution}>
          <img src={fields.logo} className={styles.logo} />
          <div className={styles.activeInstitutionContent}>
            <span>{fields.name}</span>
            <CrmPill title={capitalise(fields?.type || 'unknown')} type={'neutral'} />
            <div className={styles.activeInstitutionLocation}>
              <CrmIcon name='map-pin' size={'small'} color='var(--color-greyscale-600)' />
              <span>
                {fields?.city}, {fields?.state}
              </span>
            </div>
          </div>
          <CrmStatusBadge status={fields.status || ''} type={fields.status ?? 'draft'} isActive={Boolean(fields.id)} />
        </div>
      </div>
      <hr />
      <div className={styles.institutionListSection}>
        <span className={styles.heading}>{'switch institution'.toUpperCase()}</span>

        {institutionsList?.data
          .filter((institution) => institution.id !== fields.id)
          .map((institution) => (
            <InstitutionSwitcherRow
              onClick={() => handleInstitutionSwitch(institution.id)}
              key={institution.id}
              logo={institution.logoAssetId}
              name={institution.name}
              type={institution.type}
              isActive={institution.id === fields.id}
              status={institution.status}
              location={{ state: institution?.location?.state, city: institution.location.city }}
            />
          ))}
      </div>
      <hr />
      <div className={styles.ctaSection}>
        <div className={styles.createInstitutionCta} onClick={handleCreateInstitution}>
          <div className={styles.iconWrapper}>
            <CrmIcon name={'plus'} color='var(--color-greyscale-0)' />
          </div>
          <div className={styles.createInstitutionCtaInfo}>
            <span>Create Institution</span>
            <span className={styles.createInstitutionCtaDescription}>Onboard a new school, university or provider</span>
          </div>
          <CrmIcon name='chevron-right' color='var(--color-greyscale-0)' />
        </div>
        <div className={styles.manageInstitutionsCta} onClick={handleManageInstitutions}>
          <div className={styles.iconWrapper}>
            <CrmIcon name={'landmark'} color='var(--color-greyscale-600)' />
          </div>
          <div className={styles.manageInstitutionsCtaInfo}>
            <span>Manage Institutions</span>
            <span className={styles.manageInstitutionsCtaDescription}>
              View, edit, archive &amp; configure all institutions
            </span>
          </div>
          <CrmIcon name='chevron-right' color='var(--color-greyscale-500)' />
        </div>
      </div>
    </motion.div>
  )
}
