import { CrmBadge } from '@/components/elements/CrmBadge'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Elements/CrmBadge',
  component: CrmBadge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    variant: { control: 'select', options: ['light', 'dark'] },
    label: { control: 'text' },
    compact: { control: 'boolean' },
  },
  args: { label: 'COMP101', variant: 'light' },
} satisfies Meta<typeof CrmBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {}
export const Dark: Story = { args: { variant: 'dark' } }
export const WithIcon: Story = { args: { icon: 'book' } }
export const DarkWithIcon: Story = { args: { variant: 'dark', icon: 'book' } }
export const Compact: Story = { args: { compact: true, label: '24' } }
export const CompactDark: Story = { args: { compact: true, variant: 'dark', label: '24' } }
export const CompactWithIcon: Story = { args: { compact: true, icon: 'book' } }
