import { CrmActionDropdown, CrmBadge, CrmIcon } from '@/components'
import { CrmAvatar } from '@/components/elements/CrmAvatar/CrmAvatar'
import { CrmProgressBar } from '@/components/elements/CrmProgressBar/CrmProgressBar'
import styles from '@/features/Units/components/UnitSummaryCard/UnitSummaryCard.module.scss'
import { formatUpdatedAgo } from '@/utils/formatUpdatedAgo/formatUpdatedAgo'
import { useNavigate } from 'react-router'

interface UnitSummaryCardProps {
  id: string
  code: string
  facultyName?: string
  name: string
  lecturer?: {
    avatar?: string
    name?: string
  }
  offering?: string
  description?: string
  summary: {
    totalResources: number
    totalCollections: number
    totalLectures: number
    totalTutorials: number
    totalAssessments: number
    totalGuides: number
  }
  updatedAt: string
}

export const UnitSummaryCard: React.FC<UnitSummaryCardProps> = (props) => {
  const navigate = useNavigate()
  return (
    <div className={styles.cardWrapper}>
      <section className={styles.heading}>
        <div className={styles.headingText}>
          <CrmBadge label={props.code} variant={'dark'} />
          <span>{props.name}</span>
        </div>
        <CrmActionDropdown
          items={[
            {
              id: 'view-details',
              label: 'View Details',
              icon: 'eye',
              variant: 'default',
              disabled: false,
              onSelect: () => {
                navigate(`/unit/${encodeURIComponent(props.id)}`)
              },
            },
          ]}
        />
      </section>
      <section className={styles.descriptionContainer}>
        <div className={styles.unitOfferingInfoContainer}>
          <div className={styles.lecturerProfile}>
            <CrmAvatar size='small' />
            <span>{props.lecturer ? props.lecturer.name : 'Lectuer (TBA)'}</span>
          </div>
        </div>
        <p className={styles.descriptionText}>{props.description}</p>
      </section>
      <hr className={styles.divider} />
      <section className={styles.resourceInfoContainer}>
        <div className={styles.totalResourcesWrapper}>
          <div className={styles.countsContainer}>
            <span className={styles.totalCount}>{props.summary.totalResources}</span>
            <span className={styles.totalText}>Resources</span>
          </div>
          <div className={styles.countsContainer}>
            <span className={styles.totalCount}>{props.summary.totalCollections}</span>
            <span className={styles.totalText}>Collections</span>
          </div>
        </div>
        <div className={styles.supportingInfoWrapper}>
          <div>
            <span>{props.summary.totalLectures} </span>
            <span>Lectures</span>
          </div>{' '}
          &middot;
          <div>
            <span>{props.summary.totalTutorials} </span>
            <span>Tutorials</span>
          </div>
          &middot;
          <div>
            <span>{props.summary.totalAssessments} </span>
            <span>Assessments</span>
          </div>
        </div>

        <CrmProgressBar
          max={props.summary.totalResources}
          value={0}
          leftAdornment={<span className={styles.leftAdornment}>No resources yet</span>}
          wrapperClassName={styles.resourceProgressBar}
        />
      </section>
      <hr className={styles.divider} />
      <section className={styles.footerContainer}>
        <span className={styles.updatedAgo}>{formatUpdatedAgo(props.updatedAt)}</span>
        <div className={styles.viewUnitCta} onClick={() => navigate(`/unit/${encodeURIComponent(props.id)}`)}>
          <span>View Unit</span>
          <CrmIcon name='arrow-right' size='small' />
        </div>
      </section>
    </div>
  )
}
