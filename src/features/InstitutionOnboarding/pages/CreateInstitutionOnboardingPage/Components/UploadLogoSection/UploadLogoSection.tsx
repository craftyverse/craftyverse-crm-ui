import { CrmDocumentUploader } from '@/components/elements'
import { CrmPill } from '@/components/elements/CrmPill/CrmPill'
import { FormSection } from '@/features/InstitutionOnboarding/components'
import styles from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/UploadLogoSection/UploadLogoSection.module.scss'
import type { RootState } from '@/store'
import { useSelector } from 'react-redux'

export const UploadLogoSection: React.FC<{ onUploaded: (url: string) => void }> = ({ onUploaded }) => {
  const userEmail = useSelector((state: RootState) => state.user.currentUser?.email ?? '')

  return (
    <FormSection
      icon='photo'
      title='Media'
      badge={<CrmPill title='Optional' type='neutral' />}
      defaultExpanded
      collapsible
    >
      <div className={styles.contentWrapper}>
        <CrmDocumentUploader
          label='Drag & drop your logo'
          subLabel='PNG or SVG · Transparent background preferred · Max 2MB'
          accept={{ 'image/png': ['.png'], 'image/svg+xml': ['.svg'], 'image/jpg': ['.jpg'] }}
          maxSize={2 * 1024 * 1024}
          userEmail={userEmail}
          folderPath='logos'
          bucketName={import.meta.env.VITE_DOCUMENT_UPLOAD_BUCKET_NAME ?? ''}
          disabled={!userEmail}
          onUploaded={onUploaded}
        />
      </div>
    </FormSection>
  )
}
