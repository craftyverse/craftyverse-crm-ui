import { CrmFormField, CrmSmartForm } from '@/components/controls'
import { CrmErrorMessage } from '@/components/elements'
import { AuthSubmitButton } from '@/features/auth/components/AuthSubmitButton'
import { OnboardingPaper } from '@/features/auth/components/OnboardingPaper'
import { OnboardingPaperHeading } from '@/features/auth/components/OnboardingPaperHeading'
import styles from '@/features/auth/pages/LoginPage/components/LoginPaper/LoginPaper.module.scss'
import React from 'react'
import { useForm, type RegisterOptions } from 'react-hook-form'

export type LoginFormValues = {
  email: string
  password: string
}

interface LoginPaperProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
  errorMsg?: string
}

const loginRules = {
  email: {
    pattern: {
      message: 'Enter a valid email address',
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    required: 'Enter an email address',
  },
  password: {
    minLength: {
      message: 'Password must be at least 12 characters',
      value: 12,
    },
    required: 'Enter a password',
    validate: {
      hasLowercase: (value) => /[a-z]/.test(value) || 'Password must include a lowercase letter',
      hasNumber: (value) => /\d/.test(value) || 'Password must include a number',
      hasSpecial: (value) => /[^A-Za-z0-9]/.test(value) || 'Password must include a special character',
      hasUppercase: (value) => /[A-Z]/.test(value) || 'Password must include an uppercase letter',
    },
  },
} satisfies Partial<Record<keyof LoginFormValues, RegisterOptions<LoginFormValues>>>

const loginStatusMessages = {
  unknown: 'Unable to login! Please check your email or password',
}

export const LoginPaper: React.FC<LoginPaperProps> = ({ onSubmit, errorMsg }) => {
  const methods = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  })
  const submitErrorMessage = errorMsg || methods.formState.errors.root?.submit?.message

  return (
    <OnboardingPaper
      heading={
        <OnboardingPaperHeading
          description='Please enter your details to sign in to your account.'
          icon='email-primary'
          title='Welcome back'
        />
      }
    >
      <CrmSmartForm<LoginFormValues, void>
        methods={methods}
        statusMessages={loginStatusMessages}
        submitRequest={onSubmit}
      >
        <CrmFormField
          control={methods.control}
          name={'email'}
          variant='text'
          rules={loginRules.email}
          inputProps={{
            label: 'Email address',
            placeholder: 'ada@example.com',
            variant: 'filled',
          }}
        />
        <CrmFormField
          control={methods.control}
          fullWidth
          name={'password'}
          variant='password'
          rules={loginRules.password}
          inputProps={{
            label: 'Password',
            placeholder: 'Enter your password',
            variant: 'filled',
          }}
        />
        <div className={styles.submitButton}>
          <AuthSubmitButton isLoading={methods.formState.isSubmitting}>Login</AuthSubmitButton>
          {submitErrorMessage && <CrmErrorMessage id='login-submit-error'>{submitErrorMessage}</CrmErrorMessage>}
        </div>
      </CrmSmartForm>
    </OnboardingPaper>
  )
}
