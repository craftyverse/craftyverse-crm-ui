import { CrmButton, CrmFormField, CrmSmartForm } from '@/components'
import { CrmStatusModal } from '@/components/elements/CrmStatusModal'
import styles from '@/features/Subject/pages/SubjectCreatePage/components/SubjectCreateForm/SubjectCreateForm.module.scss'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import type { CrmType } from '@craftyverse/types'
import { useWatch, type UseFormReturn } from 'react-hook-form'
import { useNavigate } from 'react-router'

export type SubjectCreateFormValues = {
  name: string
  code: string
  description: string
}

const SubjectCreateRules = {
  name: {
    required: 'Please enter a unit name',
  },
  code: {
    required: 'Please enter a unit code',
  },
}

interface SubjectCreateFormProps {
  methods: UseFormReturn<SubjectCreateFormValues>
  onSubmit: (values: SubjectCreateFormValues) => Promise<CrmType.subject.CreateSubjectReply>
  errorMsg?: string
}

export const SubjectCreateForm: React.FC<SubjectCreateFormProps> = ({ methods, onSubmit }) => {
  const { setActiveModal, closeModal } = useCrmModalManager()
  const navigate = useNavigate()
  const values = useWatch({ control: methods.control })

  const handleCancelClick = () => {
    if (Object.values(values).some((value) => value?.trim())) {
      setActiveModal(
        <CrmStatusModal
          variant='warning'
          icon={'log-out'}
          title={'Leave without saving?'}
          description={`You haven't finished creating this unit. If you leave now, everything you've entered will be lost.`}
          primaryCta={{
            label: 'Discard & leave',
            onClick: () => {
              closeModal()
              navigate(-1)
            },
          }}
          canClose={true}
          secondaryCta={{
            label: 'Keep editing',
            onClick: () => closeModal(),
          }}
        />,
      )
    } else {
      navigate(-1)
    }
  }
  return (
    <CrmSmartForm<SubjectCreateFormValues, CrmType.subject.CreateSubjectReply>
      methods={methods}
      submitRequest={onSubmit}
      className={styles.formContainer}
    >
      <div className={styles.subjectBasicInfo}>
        <CrmFormField
          control={methods.control}
          name={'code'}
          variant='text'
          rules={SubjectCreateRules.code}
          inputProps={{ label: 'Unit code', variant: 'filled', placeholder: 'e.g. COMP1001' }}
        />
        <CrmFormField
          control={methods.control}
          name={'name'}
          variant='text'
          rules={SubjectCreateRules.name}
          inputProps={{ label: 'Unit name', variant: 'filled', placeholder: 'e.g. Introduction to Computer Science' }}
        />
      </div>
      <CrmFormField
        variant='textarea'
        name={'description'}
        control={methods.control}
        inputProps={{ label: 'Description', placeholder: 'Briefly describe what this unit covers…' }}
      />
      <div className={styles.ctaContainer}>
        <CrmButton
          type='button'
          buttonColor={'tertiary'}
          variant='outlinedDark'
          buttonSize={'large'}
          onClick={handleCancelClick}
        >
          Cancel
        </CrmButton>
        <CrmButton type='submit' buttonColor={'primary'} variant='filled' buttonSize={'large'}>
          Create Unit
        </CrmButton>
      </div>
    </CrmSmartForm>
  )
}
