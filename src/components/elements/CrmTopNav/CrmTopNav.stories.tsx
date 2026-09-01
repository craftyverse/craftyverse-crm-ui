import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmTopNav } from '@/components/elements/CrmTopNav/CrmTopNav'

const meta = {
  title: 'Components/Elements/CrmTopNav',
  component: CrmTopNav,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CrmTopNav>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Hi, Tony',
    subtitle: 'Here is what happened while you were away!',
    messageCount: 3,
    notificationCount: 5,
    user: {
      id: 'user-1',
      email: 'tony.li@example.com',
      firstName: 'Tony',
      lastName: 'Li',
      status: 'verified',
      createdAt: '2026-08-26T00:00:00.000Z',
      updatedAt: '2026-08-26T00:00:00.000Z',
      role: 'platform-admin',
    },
  },
}
