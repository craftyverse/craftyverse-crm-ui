import { CrmTextInput } from '@/components/controls/CrmInput'
import { CrmIcon } from '@/components/elements'
import { useDebounceValue } from '@/hooks/useDebounceValue/useDebounceValue'
import { useEffect } from 'react'

/** Shared text-input props with internally managed search value and adornment. */
type CrmSearchInputProps = Omit<
  React.ComponentProps<typeof CrmTextInput>,
  'type' | 'value' | 'onChange' | 'onClear' | 'startAdornment'
> & {
  /**
   * Receives the initial value on mount and subsequent values after debounce.
   * Also runs when the callback reference changes; use a stable callback when
   * triggering requests. Values are passed through without trimming.
   */
  onSearch: (value: string) => void
  /** Starting value, read on mount. Later prop changes do not reset the input. @default '' */
  initialValue?: string
  /** Milliseconds to wait after the latest value change before searching. @default 400 */
  debounceMs?: number
}

/**
 * Search input with a leading search icon and debounced search notifications.
 *
 * Manages its own value so typing updates immediately. Clearing the input also
 * uses the debounce delay before notifying `onSearch`. Inherits label,
 * placeholder, validation, and disabled behavior from `CrmTextInput`.
 *
 * The consuming view handles fetching, results, and loading indicators.
 */
export const CrmSearchInput: React.FC<CrmSearchInputProps> = ({
  onSearch,
  initialValue = '',
  debounceMs = 400,
  ...props
}) => {
  const { searchQuery, setSearchQuery, debouncedSearchQuery } = useDebounceValue({
    initValue: initialValue,
    delay: debounceMs,
  })

  useEffect(() => {
    onSearch(debouncedSearchQuery)
  }, [debouncedSearchQuery, onSearch])

  return (
    <CrmTextInput
      {...props}
      type='search'
      value={searchQuery}
      startAdornment={<CrmIcon name='search' size={'medium'} />}
      onChange={(event) => setSearchQuery(event.target.value)}
      onClear={() => setSearchQuery('')}
    />
  )
}
