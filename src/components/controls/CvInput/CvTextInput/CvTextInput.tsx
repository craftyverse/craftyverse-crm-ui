import { CvBaseInput } from '@/components/controls/CvInput/CvBaseInput'
import { CvIcon } from '@/components/elements'
import React, { type ReactNode } from 'react'

/** HTML input types intended for text-based values. */
type CvTextInputType = 'text' | 'email' | 'search' | 'url' | 'tel'

/**
 * Inherits the shared base-input API while reserving the input type and end
 * adornment for text-input-specific behavior.
 */
type CvTextInputProps = Omit<React.ComponentProps<typeof CvBaseInput>, 'type' | 'endAdornment'> & {
  /** Selects the browser semantics and virtual keyboard appropriate for the value. */
  type?: CvTextInputType

  /** Enables a control for clearing the current value. */
  clearable?: boolean

  /** Callback for clearing the value in inputs */
  onClear?: () => void
}

/**
 * Text-entry wrapper around `CvBaseInput`.
 *
 * Provides text-oriented defaults while retaining the shared label, error,
 * event, layout, and start-adornment behavior from the base component.
 */
export const CvTextInput: React.FC<CvTextInputProps> = ({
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
          <CvIcon name='x' />
        </button>
      )
    } else {
      return null
    }
  }

  return (
    <CvBaseInput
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
