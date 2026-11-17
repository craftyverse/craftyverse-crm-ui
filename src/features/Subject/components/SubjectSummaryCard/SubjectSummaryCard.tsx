import { CrmActionDropdown, CrmBadge } from '@/components'
import { CrmAvatar } from '@/components/elements/CrmAvatar/CrmAvatar'
import { CrmProgressBar } from '@/components/elements/CrmProgressBar/CrmProgressBar'
import styles from '@/features/Subject/components/SubjectSummaryCard/SubjectSummaryCard.module.scss'
import { formatUpdatedAgo } from '@/utils/formatUpdatedAgo/formatUpdatedAgo'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'

interface SubjectSummaryCardProps {
  institutionId: string
  facultyId?: string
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

export const SubjectSummaryCard: React.FC<SubjectSummaryCardProps> = (props) => {
  const navigate = useNavigate()
  const facultyQuery = props.facultyId ? `?${new URLSearchParams({ facultyId: props.facultyId })}` : ''
  const overviewPath = `/${encodeURIComponent(props.institutionId)}/unit/${encodeURIComponent(props.id)}/overview${facultyQuery}`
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
                navigate(overviewPath)
              },
            },
          ]}
        />
      </section>
      <section className={styles.descriptionContainer}>
        <div className={styles.subjectOfferingInfoContainer}>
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
        <div className={styles.subjectViewCta} onClick={() => navigate(overviewPath)}>
          <span>View Unit</span>
          <ArrowRight size={16} />
        </div>
      </section>
    </div>
  )
}
