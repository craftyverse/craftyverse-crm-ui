import { useCreateInstitutionMutation } from '@/store/api/institution.api'
import { useNavigate } from 'react-router'
import { CreateInstitutionForm, type CreateInstitutionFormValues } from './CreateInstitutionForm'

export const CreateInstitutionPage: React.FC = () => {
  const navigate = useNavigate()
  const [createInstituttion] = useCreateInstitutionMutation()

  const handleSubmit = async (values: CreateInstitutionFormValues) => {
    const createdInstitution = await createInstituttion(values).unwrap()
    navigate(`/institution-onboarding/faculties/${encodeURIComponent(createdInstitution.id)}`)
  }
  return (
    <div>
      <CreateInstitutionForm onSubmit={handleSubmit} />
    </div>
  )
}
