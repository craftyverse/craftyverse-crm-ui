import { LoginPaper } from '@/features/Auth/pages/LoginPage/components/LoginPaper'
import type { LoginFormValues } from '@/features/Auth/pages/LoginPage/components/LoginPaper/LoginPaper'
import { useLoginMutation } from '@/store/api/auth/auth.api'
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
