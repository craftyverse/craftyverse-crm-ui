import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmStatusBadge } from '@/components/elements/CrmStatusBadge/CrmStatusBadge'

const meta = {
  title: 'Components/Elements/CrmStatusBadge',
  component: CrmStatusBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    status: { control: 'text' },
    isActive: { control: 'boolean' },
    type: {
      control: 'select',
      options: ['active', 'approved', 'draft', 'pending_review', 'cancelled', 'rejected', 'faculty_setup_required'],
    },
  },
  args: {
    isActive: false,
    status: 'Approved',
    type: 'approved',
  },
} satisfies Meta<typeof CrmStatusBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Approved: Story = {}

export const Draft: Story = {
  args: {
    status: 'Draft',
    type: 'draft',
  },
}

export const PendingReview: Story = {
  args: {
    status: 'Pending review',
    type: 'pending_review',
  },
}

export const Cancelled: Story = {
  args: {
    status: 'Cancelled',
    type: 'cancelled',
  },
}

export const ActiveInstitution: Story = {
  args: {
    isActive: true,
  },
}
