import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import { FormSection } from '@/features/InstitutionOnboarding/components'
import styles from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/CreateFacultySection/CreateFacultySection.module.scss'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import { useCreateFacultyMutation } from '@/store/api/institution.api'
import { CreateFacultyModal, type CreateFacultyFormValues } from '../CreateFacultyModal/CreateFacultyModal'

interface CreateFacultySectionProps {
  institutionId: string
  createdByUserId: string
}

const CreateFacultyEmptyState: React.FC<CreateFacultySectionProps> = ({ institutionId, createdByUserId }) => {
  const { setActiveModal } = useCrmModalManager()
  const [createFaculty] = useCreateFacultyMutation()
  const handleSubmit = async (values: CreateFacultyFormValues) => {
    await createFaculty({
      ...values,
      institutionId,
      createdById: createdByUserId,
    }).unwrap()
  }
  const handleClick = () => {
    setActiveModal(<CreateFacultyModal onSubmit={handleSubmit} />)
  }
  return (
    <div className={styles.contents}>
      <div className={styles.iconWrapper}>
        <CrmIcon name='folder-open' color='var(--color-greyscale-600)' />
      </div>
      <span>No Faculties yet</span>
      <p>Create your first faculty to organise your academic structure.</p>
      <CrmButton
        type={'button'}
        buttonColor={'primary'}
        buttonSize={'medium'}
        variant='filled'
        className={styles.addFacultyBtn}
        onClick={handleClick}
      >
        <CrmIcon name='plus' color='var(--color-greyscale-0)' /> Add Faculty
      </CrmButton>
    </div>
  )
}

export const CreateFacultySection: React.FC<CreateFacultySectionProps> = ({ institutionId, createdByUserId }) => {
  return (
    <FormSection defaultExpanded icon='network' title='Faculties' isSectionCentered>
      <CreateFacultyEmptyState institutionId={institutionId} createdByUserId={createdByUserId} />
    </FormSection>
  )
}
