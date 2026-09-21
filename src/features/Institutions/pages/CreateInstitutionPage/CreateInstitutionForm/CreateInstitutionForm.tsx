import { CrmButton, CrmSmartForm } from '@/components/controls'
import { CrmErrorMessage } from '@/components/elements'
import type { CommonTypes } from '@craftyverse/types'
import { useForm } from 'react-hook-form'
import { BasicInformationSection, DigitalIdentitySection, InstitutionLocationSection } from '../Components'
import styles from './CreateInstitutionForm.module.scss'

export type CreateInstitutionFormValues = {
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

interface CreateInstitutionFormProps {
  onSubmit: (values: CreateInstitutionFormValues) => Promise<void>
  errorMsg?: string
}

export const CreateInstitutionForm: React.FC<CreateInstitutionFormProps> = ({ onSubmit, errorMsg }) => {
  const methods = useForm<CreateInstitutionFormValues>({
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
      status: 'draft',
    },
  })

  const submitErrorMessage = errorMsg || methods.formState.errors.root?.submit?.message

  return (
    <CrmSmartForm<CreateInstitutionFormValues, void>
      methods={methods}
      submitRequest={onSubmit}
      className={styles.formContainer}
    >
      <BasicInformationSection control={methods.control} />
      <InstitutionLocationSection control={methods.control} />
      <DigitalIdentitySection control={methods.control} />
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
