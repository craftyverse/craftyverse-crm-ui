import type { Meta, StoryObj } from '@storybook/react-vite'
import { useForm } from 'react-hook-form'
import { expect, fn, userEvent, within } from 'storybook/test'

import { CrmFormField } from '@/components/controls/CrmForm/CrmFormField/CrmFormField'
import { CrmModal } from '@/components/elements/CrmModal/CrmModal'

const InstitutionNameField = () => {
  const { control } = useForm({
    defaultValues: { institutionName: 'Craftyverse Academy' },
    mode: 'onBlur',
  })

  return (
    <div style={{ marginTop: 'var(--spacing-24)' }}>
      <CrmFormField
        name='institutionName'
        control={control}
        variant='text'
        fullWidth
        rules={{ required: 'Enter an institution name.' }}
        inputProps={{ label: 'Institution name', placeholder: 'Enter institution name' }}
      />
    </div>
  )
}

const meta = {
  title: 'Components/Elements/CrmModal',
  component: CrmModal,
  parameters: {
    layout: 'centered',
    backgrounds: {
      options: {
        greyscale50: { name: 'Greyscale 50', value: 'var(--color-greyscale-50)' },
      },
    },
    docs: {
      description: {
        component:
          'CrmModal renders a styled wrapper with a title header, an optional close button, and children below the header. Clicking the close button or splash area calls onClose only when canClose returns true; the callback does not hide the modal. Other header options and className are not yet applied by the implementation.',
      },
    },
  },
  globals: {
    backgrounds: { value: 'greyscale50' },
  },
  tags: ['autodocs'],
  argTypes: {
    children: { control: false },
    showCloseButton: { control: 'boolean' },
    className: { control: false },
    headerIcon: { control: false },
    headerCta: { control: false },
    title: { control: 'text' },
    subtitle: { control: false },
    isModalCentered: { control: false },
    onClose: { control: false },
    canClose: { control: false },
    defaultWidth: { control: 'text' },
  },
  args: {
    title: 'Review institution details',
    children: null,
    onClose: fn(),
    canClose: fn(() => true),
  },
} satisfies Meta<typeof CrmModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithFormField: Story = {
  args: {
    title: 'Edit institution details',
    subtitle: 'Define the high-level academic division.',
    showCloseButton: true,
    defaultWidth: '400px',
    children: <InstitutionNameField />,
  },
}

export const CloseClick: Story = {
  args: {
    showCloseButton: true,
    onClose: fn(),
    defaultWidth: '400px',
  },
  play: async ({ canvasElement, args }) => {
    args.onClose.mockClear()
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Close modal' }))
    await expect(args.onClose).toHaveBeenCalledTimes(1)
  },
}

export const ClosingPrevented: Story = {
  args: {
    showCloseButton: true,

    onClose: fn(),
    canClose: fn(() => false),
  },
  parameters: {
    docs: {
      description: {
        story: 'canClose returns false, preventing the close button and splash area from calling onClose.',
      },
    },
  },
  play: async ({ canvasElement, args }) => {
    args.onClose.mockClear()
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Close modal' }))
    await expect(args.onClose).not.toHaveBeenCalled()
  },
}
