import { CrmActionDropdown, CrmStatusBadge, CrmTile, type CrmStatusBadgeType } from '@/components/elements'
import styles from '@/features/InstitutionDashboard/pages/ListFacultyPage/components/FacultyTile/FacultyTile.module.scss'
import { ArrowRight, Layers } from 'lucide-react'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
import type { CSSProperties } from 'react'
import { useNavigate, useParams } from 'react-router'

type FacultyTileHeaderProps = {
  icon?: IconName
  iconColor?: string
  status: string
}

type FacultyTileContentProps = {
  id: string
  title: string
  description?: string
  unitCount: number
  resourceCount: number
}

interface FacultyTileProps {
  header: FacultyTileHeaderProps
  contents: FacultyTileContentProps
}

const FacultyTileHeading: React.FC<FacultyTileHeaderProps> = ({ icon, iconColor, status }) => {
  const iconWrapperStyle = {
    '--icon-color': iconColor,
  } as CSSProperties

  return (
    <div className={styles.headingContainer}>
      <div className={styles.headingIconWrapper} style={iconWrapperStyle}>
        {icon ? (
          <DynamicIcon size={20} name={icon} color={iconColor} />
        ) : (
          <Layers size={20} color='var(--color-primary-400)' />
        )}
      </div>
      <div className={styles.actionsContainer}>
        <CrmStatusBadge status={status} type={status as CrmStatusBadgeType} isActive={false} />
        <CrmActionDropdown
          items={[
            {
              id: 'view-details',
              label: 'View Details',
              icon: 'eye',
              variant: 'default',
              disabled: false,
              onSelect: () => {
                console.log('clicked')
              },
            },
            {
              id: 'edit',
              label: 'Edit Faculty',
              icon: 'pencil',
              variant: 'default',
              disabled: false,
              onSelect: () => {
                console.log('clicked')
              },
            },
            {
              id: 'delete',
              label: 'Delete Faculty',
              icon: 'trash',
              variant: 'danger',
              disabled: false,
              onSelect: () => {
                console.log('clicked')
              },
            },
          ]}
          align={'end'}
        />
      </div>
    </div>
  )
}

const FacultyTileFooter: React.FC<{ facultyId: string }> = ({ facultyId }) => {
  const navigate = useNavigate()
  const { institutionId } = useParams<{ institutionId: string }>()
  return (
    <div
      className={styles.footerContainer}
      role='button'
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          event.currentTarget.click()
        }
      }}
      onClick={() => {
        if (!institutionId) return
        const facultyIdQuery = new URLSearchParams({ facultyId })
        navigate(`/${encodeURIComponent(institutionId)}/faculty/units?${facultyIdQuery}`)
      }}
    >
      <span>View Units</span>
      <ArrowRight size={20} color='var(--color-primary-400)' />
    </div>
  )
}

export const FacultyTile: React.FC<FacultyTileProps> = ({ header, contents }) => {
  return (
    <CrmTile
      header={<FacultyTileHeading icon={header.icon} iconColor={header.iconColor} status={header.status} />}
      footer={<FacultyTileFooter facultyId={contents.id} />}
    >
      <div className={styles.contents}>
        <>
          <p>{contents.title}</p>
          <span>{contents.description}</span>
        </>
        <hr />
        <div className={styles.facultyStats}>
          <div className={styles.facultyStat}>
            <span>UNITS</span>
            <span className={styles.stat}>{contents.unitCount}</span>
          </div>
          <div className={styles.facultyStat}>
            <span>RESOURCES</span>
            <span className={styles.stat}>{contents.resourceCount}</span>
          </div>
        </div>
      </div>
    </CrmTile>
  )
}
