import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmFormField } from '@/components/controls/CrmForm/CrmFormField/CrmFormField'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { CrmTextareaInput } from '@/components/controls/CrmTextareaInput/CrmTextareaInput'

const meta = {
  title: 'Components/Controls/CrmTextareaInput',
  component: CrmTextareaInput,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Textarea with native field props, accessible validation errors, and React Hook Form support through CrmFormField.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div
        style={{
          display: 'grid',
          minHeight: '100vh',
          padding: '24px',
          boxSizing: 'border-box',
          placeItems: 'center',
          backgroundColor: '#fff',
        }}
      >
        <div style={{ width: '480px', maxWidth: '100%' }}>
          <Story />
        </div>
      </div>
    ),
  ],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    errorMsg: { control: 'text' },
  },
  args: {
    label: 'Description',
    placeholder: 'Enter a description',
    disabled: false,
  },
} satisfies Meta<typeof CrmTextareaInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = { args: { disabled: true } }

export const WithError: Story = { args: { errorMsg: 'Please enter a description' } }

export const WithReactHookForm: Story = {
  render: function FormStory(args) {
    const { control, handleSubmit } = useForm({ defaultValues: { description: '' } })
    const [submitted, setSubmitted] = useState<string | null>(null)

    return (
      <form noValidate onSubmit={handleSubmit(({ description }) => setSubmitted(description))}>
        <CrmFormField
          variant='textarea'
          name='description'
          control={control}
          fullWidth
          disabled={args.disabled}
          rules={{ required: 'Please enter a description' }}
          inputProps={{ label: args.label, placeholder: args.placeholder }}
        />
        <button type='submit'>Save</button>
        {submitted !== null && <pre aria-live='polite'>{submitted}</pre>}
      </form>
    )
  },
}
