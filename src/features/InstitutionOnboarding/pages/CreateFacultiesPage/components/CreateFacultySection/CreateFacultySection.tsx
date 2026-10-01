import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import { FormSection } from '@/features/InstitutionOnboarding/components'
import {
  CreateFacultyModal,
  type CreateFacultyFormValues,
} from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/CreateFacultyModal/CreateFacultyModal'
import styles from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/CreateFacultySection/CreateFacultySection.module.scss'
import { FacultyRow } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import { useCreateFacultyMutation } from '@/store/api/institution-onboarding/institution-onboarding.api'
import type { CrmType } from '@craftyverse/types'

interface CreateFacultySectionProps {
  institutionId: string
  createdByUserId: string
  faculties?: CrmType.institutionOnboarding.ListFacultyReply['data']
}

const CreateFacultyEmptyState: React.FC<{ onAdd: () => void }> = ({ onAdd }) => {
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
        onClick={onAdd}
      >
        <CrmIcon name='plus' color='var(--color-greyscale-0)' /> Add Faculty
      </CrmButton>
    </div>
  )
}

export const CreateFacultySection: React.FC<CreateFacultySectionProps> = ({
  institutionId,
  createdByUserId,
  faculties,
}) => {
  const { setActiveModal } = useCrmModalManager()
  const [createFaculty] = useCreateFacultyMutation()
  const handleSubmit = async (values: CreateFacultyFormValues) => {
    await createFaculty({
      ...values,
      institutionId,
      createdById: createdByUserId,
    }).unwrap()
  }
  const handleOpenModal = (faculty?: CrmType.institutionOnboarding.ListFacultyItem) => {
    setActiveModal(<CreateFacultyModal faculty={faculty} onSubmit={handleSubmit} />)
  }
  return (
    <FormSection defaultExpanded icon='network' title='Faculties' isSectionCentered>
      <div className={styles.wrapper}>
        {faculties && faculties.length > 0 ? (
          <>
            {faculties.map((faculty) => (
              <FacultyRow
                key={faculty.code}
                onEdit={() => handleOpenModal(faculty)}
                icon={'school'}
                name={faculty.name}
                code={faculty.code}
                description={faculty.description || 'No description'}
              />
            ))}
            <div className={styles.emptyFacultyRow} onClick={() => handleOpenModal()}>
              <CrmIcon name={'plus'} size={'medium'} color='var(--color-greyscale-600)' />
              <span>Add Faculty</span>
            </div>
          </>
        ) : (
          <CreateFacultyEmptyState onAdd={handleOpenModal} />
        )}
      </div>
    </FormSection>
  )
}
