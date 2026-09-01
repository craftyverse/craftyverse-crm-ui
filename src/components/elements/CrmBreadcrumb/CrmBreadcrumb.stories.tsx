import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmBreadcrumb } from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb'

const meta = {
  title: 'Components/Elements/CrmBreadcrumb',
  component: CrmBreadcrumb,
  parameters: {
    layout: 'centered',
    router: {
      initialEntries: ['/institutions/123'],
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CrmBreadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: [
      {
        label: 'Dashboard',
        to: '/dashboard',
      },
      {
        label: 'Institutions',
        to: '/institutions',
      },
      {
        label: 'Institution details',
        current: true,
      },
    ],
  },
}

export const SingleItem: Story = {
  args: {
    items: [
      {
        label: 'Dashboard',
        current: true,
      },
    ],
  },
}

export const Empty: Story = {
  args: {
    items: [],
  },
}
