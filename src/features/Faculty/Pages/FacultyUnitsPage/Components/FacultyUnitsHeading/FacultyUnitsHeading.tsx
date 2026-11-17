import { CrmButton, CrmStatusBadge, type CrmStatusBadgeType } from '@/components'
import styles from '@/features/Faculty/Pages/FacultyUnitsPage/Components/FacultyUnitsHeading/FacultyUnitsHeading.module.scss'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router'

interface FacultyUnitsHeadingProps {
  facultyId: string
  icon?: IconName
  iconColor?: string
  name?: string
  institutionName?: string
  description?: string
  status?: string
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
          <DynamicIcon size={20} name={props.icon || 'layers'} color={props.iconColor || 'var(--color-primary-400)'} />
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

      <CrmButton
        type={'button'}
        variant='filled'
        buttonColor={'primary'}
        buttonSize={'small'}
        className={styles.ctaBtn}
        onClick={handleClick}
      >
        <Plus size={16} color={'var(--color-greyscale-0)'} />
        Create Unit
      </CrmButton>
    </div>
  )
}
