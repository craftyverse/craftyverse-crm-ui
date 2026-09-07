import { useCreateInstituttionMutation } from '@/store/api/institution.api'
import { useNavigate } from 'react-router'
import { CreateInstitutionForm, type CreateInstitutionFormValues } from './CreateInstitutionForm'

export const CreateInstitutionPage: React.FC = () => {
  const navigate = useNavigate()
  const [createInstituttion] = useCreateInstituttionMutation()

  const handleSubmit = async (values: CreateInstitutionFormValues) => {
    await createInstituttion(values).unwrap()
    navigate('/institution-onboarding/faculty')
  }
  return (
    <div>
      <CreateInstitutionForm onSubmit={handleSubmit} />
    </div>
  )
}
