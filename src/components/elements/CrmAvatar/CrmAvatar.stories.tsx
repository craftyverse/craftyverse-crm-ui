import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmAvatar } from '@/components/elements/CrmAvatar/CrmAvatar'

const meta = {
  title: 'Components/Elements/CrmAvatar',
  component: CrmAvatar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CrmAvatar>

export default meta
type Story = StoryObj<typeof meta>

export const WithoutInformation: Story = {}

export const Initials: Story = {
  args: { initials: 'AL' },
}

export const WithPicture: Story = {
  args: {
    profileHref: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" fill="#5965d8"/><circle cx="24" cy="18" r="8" fill="white"/><path d="M8 48v-6a16 16 0 0 1 32 0v6" fill="white"/></svg>')}`,
  },
}

export const Small: Story = {
  args: { size: 'small' },
}

export const SmallWithInitials: Story = {
  args: { initials: 'AL', size: 'small' },
}
