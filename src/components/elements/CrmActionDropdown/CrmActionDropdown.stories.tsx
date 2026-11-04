import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

import { CrmActionDropdown } from '@/components/elements/CrmActionDropdown'

const meta = {
  title: 'Components/Elements/CrmActionDropdown',
  component: CrmActionDropdown,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays contextual actions and closes when the user clicks outside the dropdown.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    align: {
      control: 'radio',
      options: ['start', 'end'],
    },
    disabled: { control: 'boolean' },
    bordered: { control: 'boolean' },
  },
  args: {
    align: 'start',
    disabled: false,
    bordered: false,
    items: [
      {
        id: 'edit',
        label: 'Edit faculty',
        icon: 'pencil',
        variant: 'default',
        onSelect: fn(),
      },
      {
        id: 'delete',
        label: 'Delete faculty',
        icon: 'trash',
        variant: 'danger',
        onSelect: fn(),
      },
    ],
  },
} satisfies Meta<typeof CrmActionDropdown>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Bordered: Story = {
  args: {
    bordered: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
