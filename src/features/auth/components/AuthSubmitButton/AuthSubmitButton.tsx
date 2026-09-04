import { CrmButton } from '@/components/controls'
import { CrmIcon } from '@/components/elements'
import styles from '@/features/auth/components/AuthSubmitButton/AuthSubmitButton.module.scss'
import React, { type ReactNode } from 'react'

interface AuthSubmitButtonProps {
  children?: ReactNode
  isLoading: boolean
}

export const AuthSubmitButton: React.FC<AuthSubmitButtonProps> = ({ children = 'Continue', isLoading }) => {
  return (
    <CrmButton
      className={styles.submitCta}
      type={'submit'}
      variant='filled'
      buttonColor={'primary'}
      buttonSize={'large'}
      isLoading={isLoading}
      fullWidth
    >
      <span>{children}</span>
      <CrmIcon name='arrow-right' size='medium' color='var(--color-greyscale-0)' />
    </CrmButton>
  )
}
