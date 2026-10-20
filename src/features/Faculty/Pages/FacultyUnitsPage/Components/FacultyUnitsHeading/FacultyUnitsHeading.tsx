import { CrmButton, CrmIcon, CrmStatusBadge, type CrmStatusBadgeType } from '@/components'
import styles from '@/features/Faculty/Pages/FacultyUnitsPage/Components/FacultyUnitsHeading/FacultyUnitsHeading.module.scss'
import type { IconName } from '@/IconName'
import type { CrmType } from '@craftyverse/types'
import { useNavigate } from 'react-router'

interface FacultyUnitsHeadingProps {
  facultyId: string
  icon?: IconName
  iconColor?: string
  name?: string
  institutionName?: string
  description?: string
  status?: string
  summary?: CrmType.faculty.RetrieveFacultySumaryReply
}

export const FacultyUnitsHeading: React.FC<FacultyUnitsHeadingProps> = (props) => {
  const navigate = useNavigate()
  const handleClick = () => {
    navigate(`/unit/create/${encodeURIComponent(props.facultyId)}`)
  }

  return (
    <div className={styles.container}>
      <div className={styles.infoContainer}>
        <div className={styles.iconBackground}>
          <CrmIcon name={props.icon || 'layers'} color={props.iconColor || 'var(--color-primary-400)'} />
        </div>

        <div className={styles.infoText}>
          <div>
            <span className={styles.facultyName}>{props.name}</span>
            <CrmStatusBadge
              status={props.status || 'draft'}
              type={(props.status || 'draft') as CrmStatusBadgeType}
              isActive={false}
            />
          </div>

          <span>
            {props.institutionName}&ensp;·&ensp;{props.description}
          </span>
        </div>
      </div>

      <div className={styles.ctaWrapper}>
        <CrmButton
          type={'button'}
          variant='filled'
          buttonColor={'primary'}
          buttonSize={'small'}
          className={styles.ctaBtn}
          onClick={handleClick}
        >
          <CrmIcon name={'plus'} size={'small'} color={'var(--color-greyscale-0)'} />
          Create Unit
        </CrmButton>
      </div>
    </div>
  )
}
