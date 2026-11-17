import { CrmDocumentUploader } from '@/components'
import {
  SubjectSection,
  SubjectSectionHeader,
} from '@/features/Subject/components/SubjectSectionHeader/SubjectSectionHeader'
import styles from '@/features/Subject/pages/SubjectOverviewPage/components/SubjectSharedResourceUploader/SubjectSharedResourcesUploader.module.scss'
import type { RootState } from '@/store'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router'

export const SubjectSharedResourcesUploader = () => {
  const { subjectId } = useParams<{ subjectId: string }>()
  const userEmail = useSelector((state: RootState) => state.user?.email ?? '')

  return (
    <SubjectSection>
      <SubjectSectionHeader>
        <span>Shared resources</span>
      </SubjectSectionHeader>
      <div className={styles.contents}>
        <CrmDocumentUploader
          icon='share'
          layout='compact'
          subLabel='Syllabus, lecture slides and reading lists shared across every offering. PDF, PPTX, DOCX or links.'
          accept={{
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
          }}
          multiple
          bucketName={import.meta.env.VITE_DOCUMENT_UPLOAD_BUCKET_NAME ?? ''}
          userEmail={userEmail}
          folderPath={`subjects/${subjectId}/shared-resources`}
          disabled={!subjectId}
          onUploaded={(url) => {
            console.log('url', url)
          }}
          showDocumentRow={false}
        />
      </div>
    </SubjectSection>
  )
}
