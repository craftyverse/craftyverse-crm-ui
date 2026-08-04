import { LoginPaper } from '@/features/auth/pages/LoginPage/components/LoginPaper'
import { studydeskApiHttpClient } from '@/lib/http'
import type { StudyDeskTypes } from '@craftyverse/types'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import type { LoginFormValues } from './components/LoginPaper/LoginPaper'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [responseError, setResponseError] = useState<string>('')

  const handleSubmit = async (values: LoginFormValues): Promise<void> => {
    const response = await studydeskApiHttpClient.post<
      StudyDeskTypes.auth.LoginRequest,
      StudyDeskTypes.auth.LoginReply
    >('auth/login', values)

    if (!response) {
      setResponseError('Please check your email or password')
    }

    navigate('/dashboard')
  }

  return <LoginPaper onSubmit={handleSubmit} errorMsg={responseError} />
}
