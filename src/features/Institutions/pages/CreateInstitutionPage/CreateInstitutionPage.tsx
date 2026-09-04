import {
  CreateInstitutionForm,
  type CreateInstitutionFormValues,
} from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm'
import styles from '@/features/Institutions/pages/CreateInstitutionPage/CreateInstitutionPage.module.scss'
import { useCreateInstituttionMutation } from '@/store/api/institution.api'
import React from 'react'
import { useNavigate } from 'react-router'

export const CreateInstitutionPage: React.FC = () => {
  const navigate = useNavigate()
  const [createInstituttion] = useCreateInstituttionMutation()

  const handleSubmit = async (values: CreateInstitutionFormValues) => {
    await createInstituttion(values).unwrap()
    navigate('/institution-onboarding/faculty')
  }
  return (
    <div>
      <div className={styles.pageTitleContianer}>
        <h4>Create Institution</h4>
        <p>
          Start by creating your institution's profile. You'll define the academic structure in the next step, while
          advanced configurations like integrations and team permissions can be managed from the dashboard once setup is
          complete.
        </p>
      </div>
      <CreateInstitutionForm onSubmit={handleSubmit} />
    </div>
  )
}
