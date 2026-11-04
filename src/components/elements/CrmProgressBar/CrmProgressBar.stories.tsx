import { CrmProgressBar } from '@/components/elements/CrmProgressBar/CrmProgressBar'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Elements/CrmProgressBar',
  component: CrmProgressBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(800px, 80vw)' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    value: { control: 'number' },
    max: { control: 'number' },
    trackColor: { control: 'color', description: 'Colour of the unfilled track.' },
    fillColor: { control: 'color', description: 'Colour of the filled portion.' },
    leftAdornment: { control: 'text', description: 'Content above the left side of the progress bar.' },
    rightAdornment: { control: 'text', description: 'Content above the right side of the progress bar.' },
  },
  args: {
    value: 50,
    max: 100,
    leftAdornment: null,
    rightAdornment: null,
  },
} satisfies Meta<typeof CrmProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithAdornments: Story = {
  args: {
    leftAdornment: 'Completed units',
    rightAdornment: '3 of 5',
    value: 3,
    max: 5,
  },
}
export const NearlyComplete: Story = { args: { value: 97 } }
export const Empty: Story = { args: { value: 0 } }
export const Complete: Story = { args: { value: 100 } }
export const CustomMax: Story = { args: { value: 3, max: 5 } }
export const AboveMax: Story = { args: { value: 150 } }
export const BelowZero: Story = { args: { value: -25 } }
export const InvalidMax: Story = { args: { value: 50, max: 0 } }
