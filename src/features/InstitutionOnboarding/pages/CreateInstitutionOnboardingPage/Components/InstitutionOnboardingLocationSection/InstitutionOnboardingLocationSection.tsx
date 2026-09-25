import { CrmFormField } from '@/components/controls'
import { CrmFormDropdownInput } from '@/components/controls/CrmDropdownInput/CrmFormDropdownInput/CrmFormDropdownInput'
import { FormSection } from '@/features/InstitutionOnboarding/components'
import type { CreateInstitutionOnboardingFormValues } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/CreateInstitutionOnboardingForm/CreateInstitutionOnboardingForm'
import styles from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/InstitutionOnboardingLocationSection/InstitutionOnboardingLocationSection.module.scss'
import type { Control } from 'react-hook-form'

interface InstitutionOnboardingLocationSectionProps {
  control: Control<CreateInstitutionOnboardingFormValues>
}

const countryOptions = [{ label: 'Australia', value: 'australia' }]
const stateOptions = [
  { label: 'New South Wales', value: 'NSW' },
  { label: 'Victoria', value: 'VIC' },
  { label: 'South Australia', value: 'SA' },
  { label: 'Western Australia', value: 'WA' },
  { label: 'Northern Territory', value: 'NT' },
  { label: 'Queensland', value: 'QLD' },
  { label: 'Tasmania', value: 'TAS' },
]
const timezoneOptions = [
  {
    label: '(UTC+08:00) Perth — AWST',
    value: 'Australia/Perth',
  },
  {
    label: '(UTC+09:30) Darwin — ACST',
    value: 'Australia/Darwin',
  },
  {
    label: '(UTC+09:30) Adelaide — ACST/ACDT',
    value: 'Australia/Adelaide',
  },
  {
    label: '(UTC+10:00) Brisbane — AEST',
    value: 'Australia/Brisbane',
  },
  {
    label: '(UTC+10:00) Sydney — AEST/AEDT',
    value: 'Australia/Sydney',
  },
  {
    label: '(UTC+10:00) Melbourne — AEST/AEDT',
    value: 'Australia/Melbourne',
  },
  {
    label: '(UTC+10:00) Hobart — AEST/AEDT',
    value: 'Australia/Hobart',
  },
]

export const InstitutionOnboardingLocationSection: React.FC<InstitutionOnboardingLocationSectionProps> = ({
  control,
}) => {
  return (
    <FormSection icon='map-pin' title='Location' defaultExpanded>
      <div className={styles.locationContainer}>
        <CrmFormDropdownInput
          control={control}
          fullWidth
          isRequired
          label='Country'
          name='location.country'
          options={countryOptions}
          placeholder='Your country'
          rules={{ required: 'Please select your country' }}
        />
        <CrmFormDropdownInput
          control={control}
          fullWidth
          isRequired
          label='State / Province'
          name='location.state'
          options={stateOptions}
          placeholder='Your state'
          rules={{ required: 'Please select a state' }}
        />
        <CrmFormField
          control={control}
          fullWidth
          inputProps={{
            label: 'City',
            placeholder: 'Your city',
            variant: 'filled',
          }}
          name='location.city'
          rules={{ required: 'Please enter your city' }}
          variant='text'
        />
      </div>
      <CrmFormDropdownInput
        control={control}
        fullWidth
        isRequired
        label='Timezone'
        name='location.timezone'
        options={timezoneOptions}
        placeholder='Your timezone'
        rules={{ required: 'Please select your timezone' }}
      />
    </FormSection>
  )
}
