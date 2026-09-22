import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import styles from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/CreateFacultiesPage.module.scss'
import type { RootState } from '@/store'
import { useListFacultyQuery } from '@/store/api/institution-onboarding.api'
import { skipToken } from '@reduxjs/toolkit/query/react'
import { useSelector } from 'react-redux'
import { Navigate, useParams } from 'react-router'
import { CreateFacultySection } from './components/CreateFacultySection/CreateFacultySection'

export const CreateFacultiesPage: React.FC = () => {
  const { institutionId } = useParams<{ institutionId: string }>()
  const currentUserId = useSelector((state: RootState) => state.user.currentUser?.id)
  const { data: response } = useListFacultyQuery(institutionId ? { institutionId } : skipToken)

  if (typeof institutionId !== 'string' || !institutionId.trim()) {
    return <Navigate to='/institution-onboarding/details' replace />
  }

  if (!currentUserId) {
    return <p role='status'>Loading user…</p>
  }

  return (
    <div className={styles.container}>
      <CreateFacultySection
        faculties={response?.data ?? []}
        institutionId={institutionId}
        createdByUserId={currentUserId}
      />
      <CrmButton type='button' buttonColor='primary' buttonSize='large' variant='filled' className={styles.continueBtn}>
        Create Institution <CrmIcon name='arrow-right' color='var(--color-greyscale-0)' />
      </CrmButton>
    </div>
  )
}
