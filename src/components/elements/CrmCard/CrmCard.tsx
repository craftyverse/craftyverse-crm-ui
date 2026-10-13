import { CrmButton } from '@/components/controls/CrmButton'
import { CrmBadge } from '@/components/elements/CrmBadge'
import styles from '@/components/elements/CrmCard/CrmCard.module.scss'
import { CrmIcon } from '@/components/elements/CrmIcon'

type CrmCardLocation = {
  city: string
  state: string
}

interface CrmCardProps {
  cardCoverImage?: string
  location: CrmCardLocation
  facultyCount: number
  name: string
  type: string
  description?: string
  defaultWidth?: string
  onCardClick?: () => void
  status: string
  ctaLabel?: string
  logo?: string
}
export const CrmCard: React.FC<CrmCardProps> = ({
  cardCoverImage,
  location,
  facultyCount,
  name,
  type,
  description,
  defaultWidth,
  onCardClick,
  status,
  ctaLabel,
  logo,
}) => {
  return (
    <div className={styles.container} style={{ width: `${defaultWidth}` }}>
      <div className={styles.header}>
        <div className={styles.coverImageContainer}>
          {cardCoverImage ? (
            <img src={cardCoverImage} />
          ) : (
            <div className={styles.coverImagePlaceholder}>
              <div className={styles.coverBadgeContainer}>
                <CrmBadge icon={'landmark'} label={type} />
              </div>
              <div className={styles.coverIconContainer}>
                {logo ? (
                  <img className={styles.logo} src={logo} alt={`${name} logo`} />
                ) : (
                  <CrmIcon name='graduation-cap' size={'xxlarge'} color='var(--color-primary-400)' />
                )}
              </div>
            </div>
          )}
        </div>
        <div className={styles.cardContents}>
          <div className={styles.locationContents}>
            <span>
              {location.city}, {location.state}
            </span>
            <div className={styles.facultyInfoContainer}>
              <CrmIcon name={'folder-open'} size={'small'} color='var(--color-greyscale-500)' />
              <span>{facultyCount} faculties</span>
            </div>
          </div>
          <p className={styles.institutionName}>{name}</p>
          <p className={styles.institutionDescripiton}>{description}</p>
          <div className={styles.footer}>
            <CrmButton
              type='button'
              buttonColor='primary'
              variant='tertiary'
              buttonSize={'small'}
              className={styles.viewInstitutionBtn}
              alignment='left'
              onClick={onCardClick}
            >
              {!ctaLabel ? (
                <>
                  <span>View Institution</span>
                  <CrmIcon name='arrow-right' color={'var(--color-primary-400)'} />
                </>
              ) : (
                <>
                  <span>{ctaLabel}</span>
                  <CrmIcon name='arrow-right' color={'var(--color-primary-400)'} />
                </>
              )}
            </CrmButton>
            <span className={styles.status}>{status}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
