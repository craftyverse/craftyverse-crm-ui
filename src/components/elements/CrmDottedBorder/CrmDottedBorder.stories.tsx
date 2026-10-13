import type { Meta, StoryObj } from '@storybook/react-vite'

import { CrmDottedBorder } from '@/components/elements/CrmDottedBorder/CrmDottedBorder'
import styles from '@/components/elements/CrmDottedBorder/CrmDottedBorder.module.scss'

const meta = {
  title: 'Components/Elements/CrmDottedBorder',
  component: CrmDottedBorder,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className={styles.preview}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    children: { control: false },
    className: { control: false },
  },
  args: {
    children: <div className={styles.content}>Drop a document here, or browse</div>,
  },
} satisfies Meta<typeof CrmDottedBorder>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WiderGap: Story = {
  args: {
    className: styles.widerGap,
  },
}

export const PrimaryHover: Story = {
  args: {
    className: styles.primaryHover,
  },
}

export const CustomBorder: Story = {
  args: {
    className: styles.dangerBorder,
  },
}
