import { CrmButton, CrmModal } from '@/components'
import {
  SubjectSection,
  SubjectSectionHeader,
} from '@/features/Subject/components/SubjectSectionHeader/SubjectSectionHeader'
import styles from '@/features/Subject/pages/SubjectOverviewPage/components/SubjectOfferingCreator/SubjectOfferingCreator.module.scss'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import uploadOfferingIllustration from '@extras/illustrations/upload-offering-illustration.svg'
import clsx from 'clsx'
import { Plus } from 'lucide-react'

export const SubjectOfferingCreator = () => {
  const { setActiveModal, closeModal } = useCrmModalManager()

  const handleOpenOfferingModal = () => {
    setActiveModal(
      <CrmModal onClose={closeModal} showCloseButton canClose={() => true}>
        Not yet implemented
      </CrmModal>,
    )
  }
  return (
    <SubjectSection>
      <SubjectSectionHeader>
        <span>Current and upcoming offerings</span>
      </SubjectSectionHeader>
      <div className={styles.contentContainer}>
        <img src={uploadOfferingIllustration} alt='upload-offering-illustration' />
        <div className={styles.contents}>
          <span className={clsx(styles.contentText, styles.bold)}>No offerings yet</span>
          <span className={clsx(styles.contentText, styles.desctiption)}>
            An offering is a run of this unit in a specific semester and campus. Create one to start adding students and
            dates.
          </span>
          <CrmButton
            type={'button'}
            buttonColor={'primary'}
            variant='filled'
            buttonSize={'medium'}
            onClick={handleOpenOfferingModal}
          >
            <Plus size={20} color='var(--color-greyscale-0)' />
            <span>Create Offering</span>
          </CrmButton>
        </div>
      </div>
    </SubjectSection>
  )
}
