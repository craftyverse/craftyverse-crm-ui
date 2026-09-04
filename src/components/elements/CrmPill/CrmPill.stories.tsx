import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmPill } from '@/components/elements/CrmPill/CrmPill'

const meta = {
  title: 'Components/Elements/CrmPill',
  component: CrmPill,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['neutral'],
    },
  },
  args: {
    title: 'Neutral',
    type: 'neutral',
  },
} satisfies Meta<typeof CrmPill>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LongTitle: Story = {
  args: {
    title: 'Awaiting institution approval',
  },
}
