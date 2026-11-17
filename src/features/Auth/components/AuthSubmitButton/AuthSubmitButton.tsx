import { CrmButton } from '@/components/controls'
import styles from '@/features/Auth/components/AuthSubmitButton/AuthSubmitButton.module.scss'
import { ArrowRight } from 'lucide-react'
import { type ReactNode } from 'react'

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
      <ArrowRight size={20} color='var(--color-greyscale-0)' />
    </CrmButton>
  )
}
