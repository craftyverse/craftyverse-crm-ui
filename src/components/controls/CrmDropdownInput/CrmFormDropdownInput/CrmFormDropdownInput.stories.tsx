import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  CrmFormDropdownInput,
  type CrmFormDropdownInputProps,
} from '@/components/controls/CrmDropdownInput/CrmFormDropdownInput/CrmFormDropdownInput'
import { useForm, useWatch } from 'react-hook-form'

const institutionOptions = [
  { label: 'University', value: 'university' },
  { label: 'TAFE', value: 'tafe' },
  { label: 'Registered training organisation', value: 'rto' },
]

type FormValues = {
  institutionType: string
}

type FormDropdownStoryProps = Omit<
  CrmFormDropdownInputProps<FormValues, 'institutionType'>,
  'control' | 'name'
> & {
  initialValue: string
}

const FormDropdownStory = ({ initialValue, ...props }: FormDropdownStoryProps) => {
  const { control } = useForm<FormValues>({
    defaultValues: {
      institutionType: initialValue,
    },
  })
  const selectedValue = useWatch({ control, name: 'institutionType' })

  return (
    <div style={{ display: 'grid', gap: '16px', width: props.fullWidth ? '100%' : undefined }}>
      <CrmFormDropdownInput {...props} control={control} name='institutionType' />
      <output style={{ color: 'var(--color-greyscale-500)', fontSize: '14px' }}>
        Form value: {selectedValue || '(empty)'}
      </output>
    </div>
  )
}

const meta = {
  title: 'Components/Controls/CrmFormDropdownInput',
  component: FormDropdownStory,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    initialValue: '',
    label: 'Institution type',
    options: institutionOptions,
    placeholder: 'Select an institution type',
  },
} satisfies Meta<typeof FormDropdownStory>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Preselected: Story = {
  args: {
    initialValue: 'university',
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
