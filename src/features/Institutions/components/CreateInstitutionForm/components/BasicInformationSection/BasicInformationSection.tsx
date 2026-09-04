import { CrmFormField } from '@/components/controls'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/BasicInformationSection/BasicInformationSection.module.scss'
import { FormSection } from '@/features/Institutions/components/CreateInstitutionForm/components/FormSection/FormSection'
import { InstitutionTypeSelector } from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionTypeSelector/InstitutionTypeSelector'
import type { CreateInstitutionFormValues } from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm'
import type { IconName } from '@/IconName'
import type { CommonTypes } from '@craftyverse/types'
import { type Control, useController } from 'react-hook-form'

interface BasicInformationSectionProps {
  control: Control<CreateInstitutionFormValues>
}

type InstitutionTypeOption = {
  value: CommonTypes.InstitutionType
  icon: IconName
  title: string
  subtitle: string
}

const institutionTypeOptions = [
  {
    value: 'school',
    icon: 'school',
    title: 'School',
    subtitle: 'Primary & Secondary',
  },
  {
    value: 'university',
    icon: 'landmark',
    title: 'University',
    subtitle: 'Higher Education',
  },
  {
    value: 'vocational',
    icon: 'graduation-cap',
    title: 'TAFE',
    subtitle: 'Vocational & Training',
  },
  {
    value: 'corporate',
    icon: 'presentation',
    title: 'Corporate',
    subtitle: 'Corporate Training',
  },
] satisfies readonly InstitutionTypeOption[]

export const BasicInformationSection: React.FC<BasicInformationSectionProps> = ({ control }) => {
  const institutionType = useController({
    control,
    name: 'type',
    rules: { required: 'Please select your institution type' },
  })

  return (
    <FormSection defaultExpanded icon='building' title='Basic Information'>
      <CrmFormField
        control={control}
        fullWidth
        inputProps={{
          label: 'Institution Name',
          placeholder: 'e.g. University of Sydney',
          variant: 'filled',
        }}
        name='name'
        rules={{ required: 'Please enter your institution name' }}
        variant='text'
      />
      <div className={styles.typeSelectorWrapper}>
        <span>
          Institution Type <span className={styles.requiredMarker}>*</span>
        </span>
        <div className={styles.typeSelectorContainer}>
          {institutionTypeOptions.map(({ value, ...option }) => (
            <InstitutionTypeSelector
              key={value}
              {...option}
              isSelected={institutionType.field.value === value}
              onSelect={() => institutionType.field.onChange(value)}
            />
          ))}
        </div>
      </div>
    </FormSection>
  )
}
