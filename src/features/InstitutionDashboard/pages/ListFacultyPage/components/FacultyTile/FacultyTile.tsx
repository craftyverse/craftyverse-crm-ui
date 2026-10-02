import { CrmIcon } from '@/components/elements'
import { CrmActionDropdown } from '@/components/elements/CrmActionDropdown/CrmActionDropdown'
import { CrmStatusBadge, type CrmStatusBadgeType } from '@/components/elements/CrmStatusBadge/CrmStatusBadge'
import { CrmTile } from '@/components/elements/CrmTile/CrmTile'
import styles from '@/features/InstitutionDashboard/pages/ListFacultyPage/components/FacultyTile/FacultyTile.module.scss'
import type { IconName } from '@/IconName'
import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router'

type FacultyTileHeaderProps = {
  icon: IconName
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
        {icon || iconColor ? (
          <CrmIcon name={icon} color={iconColor} />
        ) : (
          <CrmIcon name={'layers'} color='var(--color-primary-400)' />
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

  return (
    <div className={styles.footerContainer} onClick={() => navigate(`/units/${encodeURIComponent(facultyId)}`)}>
      <span>View Units</span>
      <CrmIcon name='arrow-right' color='var(--color-primary-400)' />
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
            <span className={styles.stat}>{contents.unitCount}</span>
          </div>
        </div>
      </div>
    </CrmTile>
  )
}
