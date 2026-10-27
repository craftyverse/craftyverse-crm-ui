import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmProfile } from '@/components/elements/CrmProfile'

const meta = {
  title: 'Components/Elements/CrmProfile',
  component: CrmProfile,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    firstName: 'Tony',
    lastName: 'Li',
    role: 'platform-admin',
  },
} satisfies Meta<typeof CrmProfile>

export default meta
type Story = StoryObj<typeof meta>

export const WithoutProfilePicture: Story = {}

export const Student: Story = {
  args: {
    firstName: 'Sam',
    lastName: 'Lee',
    role: 'student',
  },
}

export const Teacher: Story = {
  args: {
    firstName: 'Ada',
    lastName: 'Lovelace',
    role: 'teacher',
  },
}

export const WithoutInformation: Story = {
  args: {
    firstName: undefined,
    lastName: undefined,
    role: undefined,
  },
}

export const Small: Story = {
  args: { size: 'small' },
}

export const SmallWithoutInformation: Story = {
  args: {
    size: 'small',
    firstName: undefined,
    lastName: undefined,
    role: undefined,
  },
}
