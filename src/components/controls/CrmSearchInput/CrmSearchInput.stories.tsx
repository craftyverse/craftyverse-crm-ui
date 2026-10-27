import { CrmSearchInput } from '@/components/controls/CrmSearchInput/CrmSearchInput'
import { CrmCircularProgress } from '@/components/elements/CrmCircularProgress'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCallback, useEffect, useRef, useState, type ComponentProps } from 'react'
import { fn } from 'storybook/test'

const sampleUnits = [
  { code: 'MATH101', name: 'Mathematics Fundamentals' },
  { code: 'MATH201', name: 'Applied Mathematics' },
  { code: 'COMP101', name: 'Introduction to Programming' },
  { code: 'COMP202', name: 'Data Structures' },
  { code: 'PHYS101', name: 'Physics Fundamentals' },
]

const SearchWithResults = ({ onSearch, ...args }: ComponentProps<typeof CrmSearchInput>) => {
  const [results, setResults] = useState(sampleUnits)
  const [isLoading, setIsLoading] = useState(false)
  const requestTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(requestTimer.current), [])

  const handleSearch = useCallback(
    (value: string) => {
      onSearch(value)
      clearTimeout(requestTimer.current)
      setIsLoading(true)
      requestTimer.current = setTimeout(() => {
        const query = value.trim().toLowerCase()
        setResults(sampleUnits.filter((unit) => `${unit.code} ${unit.name}`.toLowerCase().includes(query)))
        setIsLoading(false)
      }, 800)
    },
    [onSearch],
  )

  return (
    <div>
      <CrmSearchInput {...args} onSearch={handleSearch} />
      <p>Try “math”, “COMP”, or “physics”. Results load after you pause typing.</p>
      <div role='status'>
        {isLoading && <CrmCircularProgress size={24} ariaLabel='Searching units' />}
        {isLoading ? 'Searching units…' : results.length === 0 ? 'No units found.' : `${results.length} units found.`}
      </div>
      {!isLoading && (
        <ul aria-label='Matching units'>
          {results.map((unit) => (
            <li key={unit.code}>
              {unit.code} — {unit.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const meta = {
  title: 'Components/Controls/CrmSearchInput',
  component: CrmSearchInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '400px', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    initialValue: {
      control: 'text',
      description: 'Starting search text. Changing this control resets the story input.',
    },
    debounceMs: { control: { type: 'number', min: 0, step: 100 } },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    onSearch: {
      control: false,
      description: 'Called on mount and when the debounced search term changes. See the Actions panel.',
    },
  },
  args: {
    initialValue: '',
    debounceMs: 400,
    onSearch: fn(),
    label: 'Search units',
    placeholder: 'Search by name or code',
    disabled: false,
  },
  render: (args) => <CrmSearchInput key={args.initialValue} {...args} />,
} satisfies Meta<typeof CrmSearchInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithValue: Story = {
  args: { initialValue: 'Mathematics' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledWithValue: Story = {
  args: { disabled: true, initialValue: 'Mathematics' },
}

export const LongerDebounce: Story = {
  args: { debounceMs: 1000 },
}

export const WithSearchResults: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Shows circular progress in the results area during an 800 ms simulated API request after debounce. Filters local sample units by name or code; an empty search shows all units.',
      },
    },
  },
  render: (args) => <SearchWithResults key={args.initialValue} {...args} />,
}
