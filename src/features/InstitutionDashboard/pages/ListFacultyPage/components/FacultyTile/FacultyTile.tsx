import { CrmIcon } from '@/components/elements'
import { CrmStatusBadge, type CrmStatusBadgeType } from '@/components/elements/CrmStatusBadge/CrmStatusBadge'
import { CrmTile } from '@/components/elements/CrmTile/CrmTile'
import styles from '@/features/InstitutionDashboard/pages/ListFacultyPage/components/FacultyTile/FacultyTile.module.scss'
import type { IconName } from '@/IconName'
import type { CSSProperties } from 'react'

type FacultyTileHeaderProps = {
  icon: IconName
  iconColor?: string
  status: string
}

type FacultyTileContentProps = {
  title: string
  description?: string
  unitCount: string
  resourceCount: string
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
        <CrmIcon name={icon} color={iconColor} />
      </div>
      <div className={styles.actionsContainer}>
        <CrmStatusBadge status={status} type={status as CrmStatusBadgeType} isActive={false} />
      </div>
    </div>
  )
}

export const FacultyTile: React.FC<FacultyTileProps> = ({ header, contents }) => {
  return (
    <CrmTile
      header={<FacultyTileHeading icon={header.icon} iconColor={header.iconColor} status={header.status} />}
      footer={<>hiii</>}
    >
      {contents.title}
    </CrmTile>
  )
}
