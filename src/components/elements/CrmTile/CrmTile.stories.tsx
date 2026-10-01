import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

import { CrmTile } from '@/components/elements/CrmTile/CrmTile'

const meta = {
  title: 'Components/Elements/CrmTile',
  component: CrmTile,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'CrmTile is a flexible content container with dedicated header, body, and footer slots.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '360px', maxWidth: 'calc(100vw - 32px)' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    header: { control: false },
    body: { control: false },
    footer: { control: false },
    onActionClick: { control: false },
    onClick: { control: false },
  },
  args: {
    header: <h3 style={{ margin: 0 }}>Craftyverse Academy</h3>,
    body: (
      <p style={{ margin: 'var(--spacing-12) 0', color: 'var(--color-greyscale-600)' }}>
        A specialist institution focused on applied digital learning.
      </p>
    ),
    footer: <span style={{ color: 'var(--color-greyscale-500)', fontSize: '0.875rem' }}>12 faculties</span>,
    onActionClick: fn(),
    onClick: fn(),
  },
} satisfies Meta<typeof CrmTile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Compact: Story = {
  args: {
    header: <strong>Faculty setup</strong>,
    body: <p style={{ margin: 'var(--spacing-8) 0' }}>Add the faculties offered by your institution.</p>,
    footer: <small>Setup required</small>,
  },
}
