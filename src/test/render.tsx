import { createAppStore, type AppPreloadedState, type AppStore } from '@/store'
import { TestIconProvider } from '@/test/icons'
import { render, type RenderOptions } from '@testing-library/react'
import type { PropsWithChildren, ReactElement, ReactNode } from 'react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'

type RenderWithProvidersOptions = Omit<RenderOptions, 'wrapper'> & {
  initialEntries?: string[]
  preloadedState?: AppPreloadedState
  store?: AppStore
  withRouter?: boolean
}

export const renderWithProviders = (
  ui: ReactElement,
  {
    initialEntries = ['/'],
    preloadedState,
    store = createAppStore(preloadedState),
    withRouter = true,
    ...renderOptions
  }: RenderWithProvidersOptions = {},
) => {
  const Wrapper = ({ children }: PropsWithChildren) => {
    const modalContent = <CrmModalManagerProvider>{children}</CrmModalManagerProvider>
    const content: ReactNode = withRouter ? (
      <MemoryRouter initialEntries={initialEntries}>{modalContent}</MemoryRouter>
    ) : (
      modalContent
    )

    return (
      <Provider store={store}>
        <TestIconProvider>{content}</TestIconProvider>
      </Provider>
    )
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  }
}
import { CrmModalManagerProvider } from '@/providers/Modal/CrmModalManagerProvider'
