import { CrmButton, CrmIcon } from '@/components'
import type { SubjectLayoutContext } from '@/features/Subject/layout/SubjectLayout/SubjectLayout'
import { useOutletContext } from 'react-router'
import styles from './SubjectOverviewPage.module.scss'
import { SubjectOfferingCreator } from './components/SubjectOfferingCreator/SubjectOfferingCreator'
import {
  SubjectOnboardingSteps,
  type SubjectOnboardingStep,
} from './components/SubjectOnboardingStep/SubjectOnboardingStep'
import { SubjectSharedResourcesUploader } from './components/SubjectSharedResourceUploader/SubjectSharedResourcesUploader'

export const SubjectOverviewPage = () => {
  const { subjectCode } = useOutletContext<SubjectLayoutContext>()
  const onboardingSteps: SubjectOnboardingStep[] = [
    {
      id: 'createUnit',
      step: 1,
      title: 'Create unit',
      description: 'Name, code and faculty are set.',
      done: true,
    },
    {
      id: 'createFirstOffering',
      step: 2,
      title: 'Create first offering',
      description: 'Pick a semester, campus and coordinator.',
      cta: (
        <CrmButton
          className={styles.onboardingStepCta}
          type={'button'}
          buttonColor={'secondary'}
          variant='outlined'
          buttonSize={'medium'}
          onClick={() => {
            console.log('TBI')
          }}
        >
          <CrmIcon name={'plus'} size={'medium'} color={'var(--color-greyscale-400)'} />
          Add offering
        </CrmButton>
      ),
    },
    {
      id: 'uploadUnitOutline',
      step: 3,
      title: 'Upload unit outline',
      description: "We'll extract learning outcomes automatically.",
      cta: (
        <CrmButton
          className={styles.onboardingStepCta}
          type={'button'}
          buttonColor={'primary'}
          variant='filled'
          buttonSize={'medium'}
          onClick={() => {
            console.log('TBI')
          }}
        >
          <CrmIcon name={'share'} size={'medium'} color={'var(--color-greyscale-0)'} />
          Upload outline
        </CrmButton>
      ),
      recomended: true,
    },
    {
      id: 'inviteTeachingTeam',
      step: 4,
      title: 'Invite teaching team',
      description: 'Add coordinators, tutors and lecturers to collaborate.',
      cta: (
        <CrmButton
          className={styles.onboardingStepCta}
          type={'button'}
          buttonColor={'secondary'}
          variant='outlined'
          buttonSize={'medium'}
          onClick={() => {
            console.log('TBI')
          }}
        >
          <CrmIcon name={'users'} size={'medium'} color={'var(--color-greyscale-900)'} />
          Invite people
        </CrmButton>
      ),
    },
  ]

  return (
    <div className={styles.pageWrapper}>
      <SubjectOnboardingSteps steps={onboardingSteps} subjectCode={subjectCode} />
      <SubjectOfferingCreator />
      <SubjectSharedResourcesUploader />
    </div>
  )
}
