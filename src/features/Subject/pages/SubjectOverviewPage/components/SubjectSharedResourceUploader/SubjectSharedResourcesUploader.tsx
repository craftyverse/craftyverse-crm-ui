import { CrmDocumentUploader, CrmIcon } from '@/components'
import {
  SubjectSection,
  SubjectSectionHeader,
} from '@/features/Subject/components/SubjectSectionHeader/SubjectSectionHeader'
import styles from '@/features/Subject/pages/SubjectOverviewPage/components/SubjectSharedResourceUploader/SubjectSharedResourcesUploader.module.scss'
import type { RootState } from '@/store'
import { useSelector } from 'react-redux'

export const SubjectSharedResourcesUploader = () => {
  const userEmail = useSelector((state: RootState) => state.user?.email ?? '')

  return (
    <SubjectSection>
      <SubjectSectionHeader>
        <span>Current and upcoming offerings</span>
      </SubjectSectionHeader>
    </SubjectSection>
  )
}
