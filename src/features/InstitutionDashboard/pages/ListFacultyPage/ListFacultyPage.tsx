import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import { FacultyTile } from '@/features/InstitutionDashboard/pages/ListFacultyPage/components/FacultyTile/FacultyTile'
import styles from '@/features/InstitutionDashboard/pages/ListFacultyPage/ListFacltyPage.module.scss'
import {
  CreateFacultyModal,
  type CreateFacultyFormValues,
} from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/CreateFacultyModal/CreateFacultyModal'
import type { IconName } from '@/IconName'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import type { RootState } from '@/store'
import { useListFacultyQuery } from '@/store/api/faculty/faculty.api'
import { useCreateFacultyMutation } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router'

export const ListFacultyPage = () => {
  const { institutionId } = useParams()
  const currentUserId = useSelector((state: RootState) => state.user?.id)
  const { setActiveModal } = useCrmModalManager()
  const [createFaculty] = useCreateFacultyMutation()

  const { data: facultyList, refetch } = useListFacultyQuery({ institutionId: institutionId || '' })

  const handleCreateFaculty = () => {
    if (!institutionId || !currentUserId) return

    const handleSubmit = async (values: CreateFacultyFormValues) => {
      await createFaculty({ ...values, institutionId, createdById: currentUserId }).unwrap()
      await refetch()
    }

    setActiveModal(<CreateFacultyModal onSubmit={handleSubmit} />)
  }
  return (
    <>
      <div className={styles.headingContainer}>
        <div className={styles.headingContent}>
          <div className={styles.headingIcon}>
            <CrmIcon name='layers' color='var(--color-primary-400)' />
          </div>
          <div>
            <p className={styles.headerTitle}>Our Faculties</p>
            <p className={styles.headerSubtitle}>Manage your institution’s faculties and academic structure.</p>
          </div>
        </div>
        <CrmButton
          type='button'
          buttonColor='primary'
          buttonSize='large'
          variant='filled'
          className={styles.addFacultyBtn}
          onClick={handleCreateFaculty}
          disabled={!institutionId || !currentUserId}
        >
          <CrmIcon name='plus' size='medium' color='var(--color-greyscale-0)' />
          Add Faculty
        </CrmButton>
      </div>
      <div className={styles.container}>
        {facultyList?.map((faculty) => (
          <FacultyTile
            key={faculty.id}
            header={{
              icon: faculty.iconKey as IconName,
              iconColor: faculty.colorKey,
              status: faculty.status,
            }}
            contents={{
              id: faculty.id,
              title: faculty.name,
              description: faculty.description,
              unitCount: faculty.subjectCount,
              resourceCount: faculty.resourceCount,
            }}
          />
        ))}
      </div>
    </>
  )
}
