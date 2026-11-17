import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCallback, useEffect, type ComponentProps } from 'react'
import { fn } from 'storybook/test'

import { CrmButton } from '@/components/controls/CrmButton/CrmButton'
import { CrmStatusModal } from '@/components/elements/CrmStatusModal/CrmStatusModal'
import { iconNames as IconNames } from 'lucide-react/dynamic'
import { CrmModalManagerProvider } from '@/providers/Modal/CrmModalManagerProvider'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'

const StatusModalPreview = ({ args }: { args: ComponentProps<typeof CrmStatusModal> }) => {
  const { setActiveModal, closeModal } = useCrmModalManager()
  const openModal = useCallback(() => {
    setActiveModal(
      <CrmStatusModal
        {...args}
        primaryCta={{
          ...args.primaryCta,
          onClick: () => {
            args.primaryCta.onClick()
            closeModal()
          },
        }}
        secondaryCta={
          args.secondaryCta && {
            ...args.secondaryCta,
            onClick: () => {
              args.secondaryCta?.onClick()
              closeModal()
            },
          }
        }
      />,
    )
  }, [args, closeModal, setActiveModal])

  useEffect(() => {
    openModal()
    return closeModal
  }, [openModal, closeModal])

  return (
    <CrmButton type='button' buttonColor='primary' buttonSize='medium' variant='filled' onClick={openModal}>
      Open status modal
    </CrmButton>
  )
}

const meta = {
  title: 'Components/Elements/CrmStatusModal',
  component: CrmStatusModal,
  render: (args) => (
    <CrmModalManagerProvider>
      <StatusModalPreview args={args} />
    </CrmModalManagerProvider>
  ),
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Renders supplied children inside CrmModal. The close button and backdrop dismiss through the modal manager when canClose is true, without running either CTA. Status, title, description, and CTA props are configured in these stories but are not currently rendered by the component.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['success', 'warning', 'alert'] },
    icon: { control: 'select', options: IconNames },
    title: { control: 'text' },
    description: { control: 'text' },
    canClose: { control: 'boolean' },
    primaryCta: { control: false },
    secondaryCta: { control: false },
    children: { control: false },
  },
  args: {
    variant: 'success',
    icon: 'check',
    title: 'Changes saved',
    description: 'Your changes have been saved successfully.',
    primaryCta: { label: 'Done', onClick: fn() },
    canClose: true,
    children: null,
  },
} satisfies Meta<typeof CrmStatusModal>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {}

export const Warning: Story = {
  args: {
    variant: 'warning',
    icon: 'square-exclamation-point',
    title: 'Discard changes?',
    description: 'Your unsaved changes will be lost.',
    primaryCta: { label: 'Discard changes', onClick: fn() },
    secondaryCta: { label: 'Keep editing', onClick: fn() },
  },
}

export const Error: Story = {
  args: {
    variant: 'alert',
    icon: 'circle-alert',
    title: 'Unable to save changes',
    description: 'Something went wrong. Please try again.',
    primaryCta: { label: 'Try again', onClick: fn() },
    secondaryCta: { label: 'Cancel', onClick: fn() },
  },
}

export const ClosingPrevented: Story = {
  args: {
    canClose: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'With canClose disabled, neither the close button nor the backdrop can dismiss the modal.',
      },
    },
  },
}
