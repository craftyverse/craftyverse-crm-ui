import { CrmFormField, CrmSmartForm } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import styles from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm.module.scss'
import type { IconName } from '@/IconName'
import type { CommonTypes } from '@craftyverse/types'
import clsx from 'clsx'
import React, { type ReactNode } from 'react'
import { useController, useForm, type FieldPath, type FieldValues, type RegisterOptions } from 'react-hook-form'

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
  status?: CommonTypes.InstitutionStatus
}

interface CreateInstitutionFormProps {
  onSubmit: (values: CreateInstitutionFormValues) => Promise<void>
  errorMsg?: string
}

type FormRules<TValues extends FieldValues> = {
  [TName in FieldPath<TValues>]?: RegisterOptions<TValues, TName>
}

const createInstitutionFormRules = {
  name: {
    required: 'Please enter your institution name',
  },
  type: {
    required: 'Please select your institution type',
  },
  'location.city': {
    required: 'Please enter a city',
  },
  'location.state': {
    required: 'Please enter a state',
  },
  'location.country': {
    required: 'Please select a country',
  },
  'location.timezone': {
    required: 'Please select a timezone',
  },
} satisfies FormRules<CreateInstitutionFormValues>

const FormSection: React.FC<{ children: ReactNode; icon: IconName; title: string }> = ({ children, icon, title }) => {
  return (
    <div className={styles.formSectionContainer}>
      <div className={styles.formSectionTitleContainer}>
        <div className={styles.formSectionIconContainer}>
          <CrmIcon name={icon} color='var(--color-primary-400)' size={'medium'} />
        </div>
        <span>{title}</span>
      </div>
      <div className={styles.formSectionContents}>{children}</div>
    </div>
  )
}

type InstitutionTypeOption = {
  value: CommonTypes.InstitutionType
  icon: IconName
  title: string
  subtitle: string
}

const InstitutionTypeSelector: React.FC<{
  icon: IconName
  title: string
  subtitle: string
  isSelected: boolean
  onSelect: () => void
}> = ({ icon, title, subtitle, isSelected, onSelect }) => {
  return (
    <div className={clsx(styles.institutionTypeContainer, { [styles.activeSelector]: isSelected })} onClick={onSelect}>
      <div className={clsx(styles.institutionTypeIcon, { [styles.activeInstitutionTypeIcon]: isSelected })}>
        <CrmIcon name={icon} color='currentColor' />
      </div>
      <span className={clsx(styles.institutionTypeTitle, { [styles.activeInstitutionTypeTitle]: isSelected })}>
        {title}
      </span>
      <span className={styles.institutionTypeSubtitle}>{subtitle}</span>
    </div>
  )
}

export const CreateInstitutionForm: React.FC<CreateInstitutionFormProps> = ({ onSubmit, errorMsg }) => {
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

  const institutionType = useController({
    control: methods.control,
    name: 'type',
    rules: createInstitutionFormRules.type,
  })

  const submitErrorMessage = errorMsg || methods.formState.errors.root?.submit?.message

  return (
    <CrmSmartForm<CreateInstitutionFormValues, void> methods={methods} submitRequest={onSubmit}>
      <FormSection title='Basic Information' icon='building'>
        <CrmFormField
          control={methods.control}
          fullWidth
          name={'name'}
          variant='text'
          rules={createInstitutionFormRules.name}
          inputProps={{
            label: 'Institution Name',
            placeholder: 'e.g. University of Sydney',
            variant: 'filled',
          }}
        />
        <div className={styles.tpyeSelectorWrapper}>
          <span>
            Institution Type <span className={styles.requiredMarker}>*</span>
          </span>
          <div className={styles.typeSelectorContianer}>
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

      <FormSection title='Location' icon='map-pin'>
        placeholder
      </FormSection>
    </CrmSmartForm>
  )
}
