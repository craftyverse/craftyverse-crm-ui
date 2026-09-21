import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmCard } from '@/components/elements/CrmCard/CrmCard'

const meta = {
  title: 'Components/Elements/CrmCard',
  component: CrmCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    cardCoverImage: { control: 'text' },
    facultyCount: { control: 'number' },
    name: { control: 'text' },
    type: { control: 'text' },
    description: { control: 'text' },
    defaultWidth: { control: 'text' },
    status: { control: 'text' },
  },
  args: {
    name: 'Craftyverse Academy',
    type: 'university',
    description: 'A specialist institution focused on applied digital learning.',
    location: {
      city: 'Sydney',
      state: 'Australia',
    },
    facultyCount: 12,
    defaultWidth: '360px',
    status: 'Active',
  },
} satisfies Meta<typeof CrmCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithCoverImage: Story = {
  args: {
    cardCoverImage: 'https://placehold.co/640x240',
    status: 'Active',
  },
}

export const WithBadge: Story = {
  args: {
    status: 'Active',
  },
}
