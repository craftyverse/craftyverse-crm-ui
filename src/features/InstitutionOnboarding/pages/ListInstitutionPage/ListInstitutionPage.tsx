import { CrmButton } from '@/components/controls'
import { CrmCircularProgress, CrmIcon } from '@/components/elements'
import { CrmCard } from '@/components/elements/CrmCard/CrmCard'
import styles from '@/features/InstitutionOnboarding/pages/ListInstitutionPage/ListInstitutionPage.module.scss'
import { useListInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { capitalise } from '@/utils/capitalise/capitalise'
import { useNavigate } from 'react-router'

const institutionStatusMapper = (status: string | undefined) => {
  switch (status) {
    case 'pending_review':
      return 'pending review'
    case 'faculty_setup_required':
      return 'setup faculty'
    default:
      return status ?? ''
  }
}

const AddInstitutionCard: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <div className={styles.addInstitutionCardContainer} onClick={onClick}>
      <div className={styles.addInstitutionCardIconWrapper}>
        <CrmIcon name={'plus'} size={'xxxlarge'} color={'var(--color-primary-400)'} />
      </div>
      <div className={styles.addInstitutionCardContents}>
        <p>Add Institution</p>
        <span>Connect a new educational partner to your network.</span>
      </div>
    </div>
  )
}

export const ListInstitutionPage = () => {
  const navigate = useNavigate()
  const { data: response, isLoading, isError } = useListInstitutionQuery({})

  const handleCreateInstitution = () => {
    navigate('/institution-onboarding/details')
  }

  const handleCardClick = (institutionId: string) => {
    navigate(`/institution/${encodeURIComponent(institutionId)}`)
  }

  if (isLoading) return <CrmCircularProgress />

  // TODO: If no data render empty page
  if (!response || isError) return <span>No data returned</span>

  return (
    <>
      <div className={styles.headingContainer}>
        <div className={styles.headingContent}>
          <div className={styles.headingIcon}>
            <CrmIcon name='landmark' color='var(--color-primary-400)' />
          </div>
          <div>
            <p className={styles.headerTitle}>Our partner Network</p>
            <p className={styles.headerSubtitle}>
              Select an institution to manage its academic structure and settings.
            </p>
          </div>
        </div>
        <CrmButton
          type={'button'}
          buttonColor={'primary'}
          buttonSize={'large'}
          variant='filled'
          onClick={handleCreateInstitution}
          className={styles.addInstitutionBtn}
        >
          <CrmIcon name={'plus'} size={'medium'} color='var(--color-greyscale-0)' />
          Add Institution
        </CrmButton>
      </div>
      <div className={styles.contents}>
        {response?.data.map((institution) => {
          return (
            <CrmCard
              logo={institution.logoAssetId}
              key={institution.id}
              location={{ city: institution.location.city, state: institution.location.state }}
              facultyCount={institution.facultyCount}
              name={institution.name}
              type={institution.type}
              onCardClick={() => {
                if (institution.status === 'faculty_setup_required') {
                  navigate(`/institution/faculties/${encodeURIComponent(institution.id)}`)
                } else {
                  handleCardClick(institution.id)
                }
              }}
              status={capitalise(institutionStatusMapper(institution.status))}
              ctaLabel={institution.status === 'faculty_setup_required' ? 'Continue setup' : undefined}
            />
          )
        })}
        <AddInstitutionCard onClick={handleCreateInstitution} />
      </div>
    </>
  )
}
