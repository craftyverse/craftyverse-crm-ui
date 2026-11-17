import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmDropdownInput } from '@/components/controls/CrmDropdownInput'
import { iconNames as IconNames } from 'lucide-react/dynamic'

const institutionOptions = [
  { label: 'University', value: 'university' },
  { label: 'TAFE', value: 'tafe' },
  { label: 'Registered training organisation', value: 'rto' },
]

const meta = {
  title: 'Components/Controls/CrmDropdownInput',
  component: CrmDropdownInput,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div
        style={{
          display: 'grid',
          width: '100%',
          minHeight: '100vh',
          placeItems: 'center',
          backgroundColor: 'var(--color-greyscale-0)',
        }}
      >
        <Story />
      </div>
    ),
  ],
  argTypes: {
    icon: {
      control: 'select',
      options: IconNames,
    },
  },
  args: {
    label: 'Institution type',
    options: institutionOptions,
    placeholder: 'Select an institution type',
    value: 'university',
  },
} satisfies Meta<typeof CrmDropdownInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithIcon: Story = {
  args: {
    icon: 'building',
  },
}

export const Empty: Story = {
  args: {
    value: '',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '480px' }}>
        <Story />
      </div>
    ),
  ],
}

export const OptionsWithIcons: Story = {
  args: {
    options: [
      { icon: 'graduation-cap', label: 'University', value: 'university' },
      { icon: 'school', label: 'TAFE', value: 'tafe' },
      { icon: 'book', label: 'Registered training organisation', value: 'rto' },
    ],
  },
}
