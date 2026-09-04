import type { RootState } from '@/store'
import { renderWithProviders, screen } from '@/test'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'

const TestConsumer = () => {
  const authStatus = useSelector((state: RootState) => state.auth.status)
  const location = useLocation()

  return <div>{`${authStatus}:${location.pathname}`}</div>
}

describe('renderWithProviders', () => {
  it('provides preloaded Redux state and a memory router', () => {
    const { store } = renderWithProviders(<TestConsumer />, {
      initialEntries: ['/institutions'],
      preloadedState: {
        auth: { status: 'authenticated' },
      },
    })

    expect(screen.getByText('authenticated:/institutions')).toBeInTheDocument()
    expect(store.getState().auth.status).toBe('authenticated')
    expect(store.getState().user.currentUser).toBeNull()
  })
})
