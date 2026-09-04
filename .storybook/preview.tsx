import type { Preview } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'

import { IconProvider } from '@/providers'
import '@/styles/global.scss'

const preview: Preview = {
  decorators: [
    (Story, context) => (
      <MemoryRouter initialEntries={context.parameters.router?.initialEntries ?? ['/']}>
        <IconProvider>
          <Story />
        </IconProvider>
      </MemoryRouter>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
