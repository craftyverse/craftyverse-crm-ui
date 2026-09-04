import { CrmButton } from '@/components/controls'
import React from 'react'
import { useNavigate } from 'react-router'

export const ListInstitutionPage = () => {
  const navigate = useNavigate()

  const handleCreateInstitution = () => {
    navigate('/institution-onboarding/details')
  }
  return (
    <CrmButton
      type={'button'}
      buttonColor={'primary'}
      buttonSize={'large'}
      variant='filled'
      onClick={handleCreateInstitution}
    >
      Create Institution
    </CrmButton>
  )
}
