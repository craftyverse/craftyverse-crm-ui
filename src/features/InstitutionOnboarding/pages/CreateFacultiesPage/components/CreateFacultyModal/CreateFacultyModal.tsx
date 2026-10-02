import { CrmButton, CrmFormField, CrmSmartForm } from '@/components/controls'
import { CrmModal } from '@/components/elements/CrmModal/CrmModal'
import styles from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/CreateFacultyModal/CreateFacultyModal.module.scss'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import type { CrmType } from '@craftyverse/types'
import { useForm } from 'react-hook-form'

export type CreateFacultyFormValues = {
  name: string
  code: string
  description: string
}

const CreateFacultyRules = {
  name: {
    required: 'Please enter a faculty name',
  },
}

interface CreateFacultyModalProps {
  onSubmit: (values: CreateFacultyFormValues) => Promise<void>
  errorMsg?: string
  faculty?: CrmType.institutionOnboarding.ListFacultyItem
}

export const CreateFacultyModal: React.FC<CreateFacultyModalProps> = ({ onSubmit, faculty }) => {
  const methods = useForm<CreateFacultyFormValues>({
    defaultValues: {
      name: faculty?.name ?? '',
      code: faculty?.code ?? '',
      description: faculty?.description ?? '',
    },
  })
  const { closeModal } = useCrmModalManager()
  return (
    <CrmModal
      onClose={closeModal}
      title='Add new Faculty'
      subtitle='Define the high-level academic division.'
      showCloseButton
      canClose={() => true}
      defaultWidth='660px'
    >
      <CrmSmartForm<CreateFacultyFormValues, void>
        methods={methods}
        submitRequest={onSubmit}
        onSubmitSuccess={closeModal}
      >
        <CrmFormField
          control={methods.control}
          name={'name'}
          variant='text'
          rules={CreateFacultyRules.name}
          inputProps={{ label: 'Faculty Name', placeholder: 'e.g. Faculty of English', variant: 'filled' }}
        />

        <CrmFormField
          control={methods.control}
          name={'code'}
          variant='text'
          inputProps={{ label: 'Faculty Code', placeholder: 'e.g. ENG', variant: 'filled' }}
        />

        <CrmFormField
          control={methods.control}
          name={'description'}
          variant='textarea'
          inputProps={{ label: 'Description', placeholder: 'Briefly describe the focus area...' }}
        />

        <div className={styles.submitBtns}>
          <CrmButton
            type='submit'
            buttonColor={'primary'}
            variant='filled'
            buttonSize={'small'}
            width={'124px'}
            isLoading={methods.formState.isSubmitting}
          >
            Save Faculty
          </CrmButton>
          <CrmButton
            type='button'
            buttonColor={'secondary'}
            variant='filled'
            buttonSize={'small'}
            width={'124px'}
            onClick={closeModal}
          >
            Cancel
          </CrmButton>
        </div>
      </CrmSmartForm>
    </CrmModal>
  )
}
