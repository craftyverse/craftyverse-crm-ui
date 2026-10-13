import { CrmButton, CrmSmartForm } from '@/components/controls'
import { CrmErrorMessage } from '@/components/elements'
import {
  BasicInformationSection,
  DigitalIdentitySection,
  InstitutionOnboardingLocationSection,
} from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components'
import styles from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/CreateInstitutionOnboardingForm/CreateInstitutionOnboardingForm.module.scss'
import { UploadLogoSection } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/UploadLogoSection/UploadLogoSection'
import type { CommonTypes } from '@craftyverse/types'
import { useForm } from 'react-hook-form'

export type CreateInstitutionOnboardingFormValues = {
  name: string
  type: CommonTypes.InstitutionType
  location: CommonTypes.LocationRequest
  website?: string
  domain?: string
  logoAssetId?: string
  brandImageAssetId?: string
  primaryBrandColor?: string
  secondaryBrandColor?: string
  status: CommonTypes.InstitutionStatus
}

interface CreateInstitutionOnboardingFormProps {
  onSubmit: (values: CreateInstitutionOnboardingFormValues) => Promise<void>
  errorMsg?: string
}

export const CreateInstitutionOnboardingForm: React.FC<CreateInstitutionOnboardingFormProps> = ({
  onSubmit,
  errorMsg,
}) => {
  const methods = useForm<CreateInstitutionOnboardingFormValues>({
    defaultValues: {
      name: '',
      type: 'school',
      location: {
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        country: '',
        timezone: '',
      },
      website: '',
      domain: '',
      logoAssetId: '',
      brandImageAssetId: '',
      primaryBrandColor: '',
      secondaryBrandColor: '',
      status: 'faculty_setup_required',
    },
  })

  const submitErrorMessage = errorMsg || methods.formState.errors.root?.submit?.message

  return (
    <CrmSmartForm<CreateInstitutionOnboardingFormValues, void>
      methods={methods}
      submitRequest={onSubmit}
      className={styles.formContainer}
    >
      <BasicInformationSection control={methods.control} />
      <InstitutionOnboardingLocationSection control={methods.control} />
      <DigitalIdentitySection control={methods.control} />
      <UploadLogoSection onUploaded={(url) => methods.setValue('logoAssetId', url, { shouldDirty: true })} />
      {/* TODO: Branding section: to  */}
      <div className={styles.submitActions}>
        <CrmButton
          type='submit'
          buttonColor='primary'
          buttonSize='large'
          variant='filled'
          fullWidth
          isLoading={methods.formState.isSubmitting}
        >
          Create Institution
        </CrmButton>
      </div>
      {submitErrorMessage && (
        <CrmErrorMessage id='create-institution-submit-error'>{submitErrorMessage}</CrmErrorMessage>
      )}
    </CrmSmartForm>
  )
}
