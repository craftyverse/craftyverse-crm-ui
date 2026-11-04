import type { Meta, StoryObj } from '@storybook/react-vite'
import { Provider } from 'react-redux'
import { fn } from 'storybook/test'

import { CrmDocumentUploader } from '@/components/elements/CrmDocumentUploader'
import { createAppStore } from '@/store'

const meta = {
  title: 'Components/Elements/CrmDocumentUploader',
  component: CrmDocumentUploader,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Browse or drop a file to upload it. The returned document URL is shown on the file row and passed to onUploaded.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Provider store={createAppStore()}>
        <div style={{ width: '480px', maxWidth: '100%' }}>
          <Story />
        </div>
      </Provider>
    ),
  ],
  argTypes: {
    accept: { control: 'object' },
    maxSize: { control: { type: 'number', min: 0 }, description: 'Maximum file size in bytes.' },
    maxFiles: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Maximum file count when multiple is enabled. Zero means no limit.',
    },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    layout: { control: 'radio', options: ['compact', 'stacked'] },
    label: { control: 'text' },
    subLabel: { control: 'text' },
    hint: { control: 'text' },
    className: { control: false },
    bucketName: { control: 'text' },
    userEmail: { control: 'text' },
    folderPath: { control: 'text' },
    onUploaded: { control: false },
    onReject: { control: false },
    onAddLink: { control: false },
  },
  args: {
    multiple: false,
    disabled: false,
    bucketName: 'example-assets',
    userEmail: 'ada@example.com',
    folderPath: 'logos',
    onUploaded: fn(),
    onReject: fn(),
  },
} satisfies Meta<typeof CrmDocumentUploader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Stacked: Story = {
  args: {
    layout: 'stacked',
    label: 'Drag & drop your logo',
    subLabel: 'PNG or SVG · Transparent background preferred · Max 2MB',
  },
}

export const DocumentsWithLinks: Story = {
  args: {
    subLabel: 'PDF, PPTX and DOCX · Add links separately',
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    onAddLink: fn(),
  },
}

export const PdfOnly: Story = {
  args: {
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 5 * 1024 * 1024,
    hint: 'PDF only, up to 5 MB.',
  },
}

export const MultipleDocuments: Story = {
  args: {
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: true,
    maxFiles: 3,
    maxSize: 10 * 1024 * 1024,
    label: 'Drop documents here, or browse',
    hint: 'Select up to 3 PDF or Word documents, up to 10 MB each.',
  },
}

export const ImageUpload: Story = {
  args: {
    accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] },
    maxSize: 2 * 1024 * 1024,
    label: 'Drop an institution logo here, or browse',
    hint: 'PNG or JPEG, up to 2 MB.',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    hint: 'Document selection is currently unavailable.',
  },
}
