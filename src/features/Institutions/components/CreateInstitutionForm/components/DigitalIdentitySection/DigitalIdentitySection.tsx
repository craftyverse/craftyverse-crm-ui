import { CrmFormField } from '@/components/controls'
import { CrmPill } from '@/components/elements/CrmPill/CrmPill'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/DigitalIdentitySection/DigitalIdentitySection.module.scss'
import type { Control } from 'react-hook-form'
import type { CreateInstitutionFormValues } from '../../CreateInstitutionForm'
import { FormSection } from '../FormSection/FormSection'

interface DigitalIdentitySectionProps {
  control: Control<CreateInstitutionFormValues>
}

export const DigitalIdentitySection: React.FC<DigitalIdentitySectionProps> = ({ control }) => {
  return (
    <FormSection
      icon='global'
      title='Digital Identity'
      subtitle='Website URL and email domain for SSO and staff invitations.'
      badge={<CrmPill title='Optional' type='neutral' />}
      defaultExpanded
      collapsible
    >
      <div className={styles.container}>
        <CrmFormField
          control={control}
          fullWidth
          name='website'
          inputProps={{
            label: 'Website',
            placeholder: 'https://youruniversity.edu.au',
            variant: 'filled',
          }}
          variant='text'
        />
        <CrmFormField
          control={control}
          fullWidth
          name='domain'
          inputProps={{
            label: 'Institution Email Domain',
            placeholder: 'youruniversity.edu.au',
            variant: 'filled',
          }}
          variant='text'
        />
      </div>
    </FormSection>
  )
}
