import { CrmStatusDot } from '@/components/elements/CrmStatusDot'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Elements/CrmStatusDot',
  component: CrmStatusDot,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    status: { control: 'select', options: ['active', 'error', 'warning', 'inProgress'] },
    size: { control: { type: 'number', min: 1 } },
    color: { control: 'color' },
    ariaLabel: { control: 'text' },
  },
  args: { size: 8, ariaLabel: 'Status' },
} satisfies Meta<typeof CrmStatusDot>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Active: Story = { args: { status: 'active', ariaLabel: 'Active' } }
export const Error: Story = { args: { status: 'error', ariaLabel: 'Error' } }
export const Warning: Story = { args: { status: 'warning', ariaLabel: 'Warning' } }
export const InProgress: Story = { args: { status: 'inProgress', ariaLabel: 'In progress' } }
export const Published: Story = {
  args: { status: 'active', ariaLabel: 'Published' },
}
export const Processing: Story = {
  args: { status: 'inProgress', ariaLabel: 'Processing' },
}
export const WithLabel: Story = {
  args: { status: 'error', ariaLabel: undefined },
  render: (args) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-8)' }}>
      <CrmStatusDot {...args} />
      Needs review
    </span>
  ),
}
