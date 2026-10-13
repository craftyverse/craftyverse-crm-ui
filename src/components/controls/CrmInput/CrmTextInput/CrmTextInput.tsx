import { CrmBaseInput } from '@/components/controls/CrmInput/CrmBaseInput'
import { CrmIcon } from '@/components/elements/CrmIcon'
import { type ReactNode } from 'react'

/** HTML input types intended for text-based values. */
type CrmTextInputType = 'text' | 'email' | 'search' | 'url' | 'tel'

/**
 * Inherits the shared base-input API while reserving the input type and end
 * adornment for text-input-specific behavior.
 */
type CrmTextInputProps = Omit<React.ComponentProps<typeof CrmBaseInput>, 'type' | 'endAdornment'> & {
  /** Selects the browser semantics and virtual keyboard appropriate for the value. */
  type?: CrmTextInputType

  /** Enables a control for clearing the current value. */
  clearable?: boolean

  /** Callback for clearing the value in inputs */
  onClear?: () => void
}

/**
 * Text-entry wrapper around `CrmBaseInput`.
 *
 * Provides text-oriented defaults while retaining the shared label, error,
 * event, layout, and start-adornment behavior from the base component.
 */
export const CrmTextInput: React.FC<CrmTextInputProps> = ({
  type = 'text',
  clearable = true,
  value,
  onChange,
  onClear,
  disabled,
  readOnly,
  ...props
}) => {
  const hasValue = value != null && String(value).length > 0

  const handleClear = () => {
    onClear?.()
  }

  const renderClearButton = (): ReactNode | null => {
    if (clearable && hasValue && !disabled && !readOnly) {
      return (
        <button type='button' onClick={handleClear}>
          <CrmIcon name='x' />
        </button>
      )
    } else {
      return null
    }
  }

  return (
    <CrmBaseInput
      {...props}
      type={type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      readOnly={readOnly}
      endAdornment={renderClearButton()}
    />
  )
}
