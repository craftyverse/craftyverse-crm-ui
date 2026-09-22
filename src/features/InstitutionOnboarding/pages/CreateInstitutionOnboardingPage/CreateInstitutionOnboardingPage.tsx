import { useCreateInstitutionMutation } from '@/store/api/institution-onboarding.api'
import { useNavigate } from 'react-router'
import {
  CreateInstitutionOnboardingForm,
  type CreateInstitutionOnboardingFormValues,
} from './CreateInstitutionOnboardingForm'

export const CreateInstitutionOnboardingPage: React.FC = () => {
  const navigate = useNavigate()
  const [createInstitutionOnboarding] = useCreateInstitutionMutation()

  const handleSubmit = async (values: CreateInstitutionOnboardingFormValues) => {
    const createdInstitutionOnboarding = await createInstitutionOnboarding(values).unwrap()
    navigate(`/institution-onboarding/faculties/${encodeURIComponent(createdInstitutionOnboarding.id)}`)
  }
  return (
    <div>
      <CreateInstitutionOnboardingForm onSubmit={handleSubmit} />
    </div>
  )
}
