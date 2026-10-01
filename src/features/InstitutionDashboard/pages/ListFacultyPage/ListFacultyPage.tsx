import styles from '@/features/InstitutionDashboard/pages/ListFacultyPage/ListFacltyPage.module.scss'
import type { IconName } from '@/IconName'
import { useListFacultyQuery } from '@/store/api/faculty/faculty.api'
import { useParams } from 'react-router'
import { FacultyTile } from './components/FacultyTile/FacultyTile'

export const ListFacultyPage = () => {
  const { institutionId } = useParams()

  const { data: facultyList } = useListFacultyQuery({ institutionId: institutionId || '' })
  return (
    <div className={styles.container}>
      {facultyList?.map((faculty) => (
        <FacultyTile
          header={{
            icon: faculty.iconKey as IconName,
            iconColor: faculty.colorKey,
            status: faculty.status,
          }}
          contents={{
            title: '',
            description: undefined,
            unitCount: '',
            resourceCount: '',
          }}
        />
      ))}
    </div>
  )
}
