import { CrmIcon } from '@/components'
import { CrmStatusModal } from '@/components/elements/CrmStatusModal'
import {
  SubjectCreateForm,
  type SubjectCreateFormValues,
} from '@/features/Subject/pages/SubjectCreatePage/components/SubjectCreateForm'
import { SubjectFacultySwitcher } from '@/features/Subject/pages/SubjectCreatePage/components/SubjectFacultySwitcher'
import styles from '@/features/Subject/pages/SubjectCreatePage/SubjectCreatePage.module.scss'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import { useRetrieveFacultyQuery } from '@/store/api/faculty/faculty.api'
import { useRetrieveInstitutionQuery } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { useCreateSubjectMutation } from '@/store/api/subject/subject.api'
import { skipToken } from '@reduxjs/toolkit/query'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router'

export const SubjectCreatePage = () => {
  const { setActiveModal, closeModal } = useCrmModalManager()
  const navigate = useNavigate()
  const methods = useForm<SubjectCreateFormValues>({
    defaultValues: {
      name: '',
      code: '',
      description: '',
    },
  })
  const { facultyId } = useParams()
  const facultyQuery = useRetrieveFacultyQuery(facultyId ? { facultyId } : skipToken)
  const { currentData: faculty } = facultyQuery
  const institutionId = faculty?.institutionId

  const institutionQuery = useRetrieveInstitutionQuery(institutionId ? { institutionId } : skipToken)
  const { currentData: institution } = institutionQuery
  const values = useWatch({ control: methods.control })

  const [createSubject] = useCreateSubjectMutation()

  const handleBackClick = () => {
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

  const subjectCreateSubmit = (values: SubjectCreateFormValues) => {
    if (!facultyId || !institutionId) {
      throw new Error('Faculty and institution are required')
    }

    const params = new URLSearchParams({
      facultyId,
    })

    navigate(`/${institutionId}/faculty/units?${params.toString()}`)

    return createSubject({
      ...values,
      owningFacultyId: facultyId,
      institutionId: institutionId,
      type: institution?.type ?? 'university',
      status: 'draft',
    }).unwrap()
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.backCta} onClick={handleBackClick}>
          <CrmIcon name='arrow-left' color='var(--color-greyscale-500)' size={'medium'} />
          <span>Back to Units</span>
        </div>
        <div className={styles.headingContent}>
          <span className={styles.headingTitle}>Create Unit</span>
          <span className={styles.headingSubtitle}>Setup an academic unit and its teaching details</span>
        </div>
        <SubjectFacultySwitcher currentFacultyName={faculty?.name} institutionName={institution?.name || ''} />
        <SubjectCreateForm methods={methods} onSubmit={subjectCreateSubmit} />
      </div>
    </div>
  )
}
