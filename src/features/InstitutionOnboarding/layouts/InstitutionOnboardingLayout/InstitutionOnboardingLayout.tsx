import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import { CrmBreadcrumb } from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb'
import {
  InstitutionOnboardingProgress,
  type InstitutionOnboardingStep,
} from '@/features/InstitutionOnboarding/components'
import { matchPath, Outlet, useLocation } from 'react-router'
import styles from './InstitutionOnboardingLayout.module.scss'

interface InstitutionOnboardingContent {
  activeStep: InstitutionOnboardingStep
  title: string
  description: string
}

const contentByPath: Record<string, InstitutionOnboardingContent> = {
  '/institution-onboarding/details': {
    activeStep: 'basic-details',
    title: 'Create Institution',
    description:
      "Start by creating your institution's profile. You'll define the academic structure in the next step, while advanced configurations like integrations and team permissions can be managed from the dashboard once setup is complete.",
  },
  '/institution-onboarding/faculties/:institutionId': {
    activeStep: 'create-faculties',
    title: 'Create Faculties',
    description:
      "Faculties are the highest level of your academic structure. You'll organise courses, year groups and subjects within these in the next step.",
  },
  '/institution-onboarding/review': {
    activeStep: 'review',
    title: 'Review Institution',
    description: 'Verify your institution details and academic structure before finalising setup.',
  },
}

export const InstitutionOnboardingLayout: React.FC = () => {
  const { pathname } = useLocation()
  const matchedPath = Object.keys(contentByPath).find((path) => matchPath(path, pathname))
  const { activeStep, title, description } = contentByPath[matchedPath ?? '/institution-onboarding/details']
  return (
    <div className={styles.container}>
      <div className={styles.breadcrumbs}>
        <CrmBreadcrumb
          items={[
            {
              label: 'Dashboard',
              to: '/dashboard',
            },
            {
              label: 'Institutions',
              to: '/institutions',
            },
            {
              label: 'Create Institution',
              current: true,
            },
          ]}
        />
        <CrmButton
          type={'button'}
          buttonColor={'secondary'}
          buttonSize={'small'}
          variant='filled'
          width='76px'
          className={styles.exitButton}
        >
          <CrmIcon name='x' color='var(--color-greyscale-800)' size={'small'} />
          <span>Exit</span>
        </CrmButton>
      </div>

      <div className={styles.onboardingContent}>
        <InstitutionOnboardingProgress activeStep={activeStep} />
        <main className={styles.outlet}>
          <div className={styles.pageTitleContainer}>
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
