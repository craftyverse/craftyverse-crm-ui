import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import { CrmBreadcrumb } from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb'
import {
  InstitutionOnboardingProgress,
  type InstitutionOnboardingStep,
} from '@/features/Institutions/components/InstitutionOnboardingProgress/InstitutionOnboardingProgress'
import styles from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout.module.scss'
import React from 'react'
import { Outlet, useLocation } from 'react-router'

const stepByPaths: Record<string, InstitutionOnboardingStep> = {
  '/institution-onboarding/details': 'basic-details',
  '/institution-onboarding/faculties': 'create-faculties',
  '/institution-onboarding/review': 'review',
}

export const InstitutionOnboardingLayout: React.FC = () => {
  const { pathname } = useLocation()
  const activeStep = stepByPaths[pathname] ?? 'basic-details'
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
          <Outlet />
        </main>
      </div>
    </div>
  )
}
