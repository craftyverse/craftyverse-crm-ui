import { LoginPaper } from '@/features/auth/pages/LoginPage/components/LoginPaper'
import type { LoginFormValues } from '@/features/auth/pages/LoginPage/components/LoginPaper/LoginPaper'
import { useLoginMutation } from '@/store/api/auth.api'
import React from 'react'
import { useNavigate } from 'react-router'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [login] = useLoginMutation()

  const handleSubmit = async (values: LoginFormValues): Promise<void> => {
    await login(values).unwrap()
    navigate('/overview')
  }

  return <LoginPaper onSubmit={handleSubmit} />
}
