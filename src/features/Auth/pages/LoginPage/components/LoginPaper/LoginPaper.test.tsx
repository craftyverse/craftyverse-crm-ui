import { LoginPaper } from '@/features/Auth/pages/LoginPage/components/LoginPaper/LoginPaper'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { describe, expect, it, vi } from 'vitest'

const validPassword = 'Password1!abc'

const fillLogin = (email: string, password: string) => {
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } })
}

const submitLogin = () => {
  fireEvent.submit(screen.getByRole('button', { name: 'Login' }).closest('form') as HTMLFormElement)
}

describe('LoginPaper', () => {
  it('renders the welcome heading and field labels', () => {
    renderWithProviders(<LoginPaper onSubmit={vi.fn()} />)

    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
    expect(screen.getByText('Please enter your details to sign in to your account.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  it('requires an email and password before submitting', async () => {
    const onSubmit = vi.fn()

    renderWithProviders(<LoginPaper onSubmit={onSubmit} />)
    submitLogin()

    expect(await screen.findByText('Enter an email address')).toBeInTheDocument()
    expect(screen.getByText('Enter a password')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects an invalid email address', async () => {
    const onSubmit = vi.fn()

    renderWithProviders(<LoginPaper onSubmit={onSubmit} />)
    fillLogin('not-an-email', validPassword)
    submitLogin()

    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it.each([
    ['too short', 'Pass1!a', 'Password must be at least 12 characters'],
    ['missing a lowercase letter', 'PASSWORD1!ABC', 'Password must include a lowercase letter'],
    ['missing a number', 'Password!!abc', 'Password must include a number'],
    ['missing a special character', 'Password12ab', 'Password must include a special character'],
    ['missing an uppercase letter', 'password1!abc', 'Password must include an uppercase letter'],
  ])('rejects a password that is %s', async (_name, password, message) => {
    const onSubmit = vi.fn()

    renderWithProviders(<LoginPaper onSubmit={onSubmit} />)
    fillLogin('ada@example.com', password)
    submitLogin()

    expect(await screen.findByText(message)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it.each([
    [401, 'INVALID_PASSWORD', 'Incorrect password'],
    [404, 'USER_NOT_FOUND', 'No user found'],
  ])('displays the CRM API message for status %i', async (status, code, message) => {
    const onSubmit = vi.fn().mockRejectedValue({
      data: { code, message },
      status,
    })

    renderWithProviders(<LoginPaper onSubmit={onSubmit} />)
    fillLogin('ada@example.com', validPassword)
    submitLogin()

    await waitFor(() => expect(screen.getByText(message)).toBeInTheDocument())
    expect(onSubmit).toHaveBeenCalledWith({ email: 'ada@example.com', password: validPassword })
  })

  it('displays the unknown login message for an unmapped failure', async () => {
    const onSubmit = vi.fn().mockRejectedValue({ status: 500, data: { reason: 'boom' } })

    renderWithProviders(<LoginPaper onSubmit={onSubmit} />)
    fillLogin('ada@example.com', validPassword)
    submitLogin()

    expect(await screen.findByText('Unable to login! Please check your email or password')).toBeInTheDocument()
  })
})
