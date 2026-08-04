import { CvBaseInput } from '@/components/controls/CvInput/CvBaseInput'
import styles from '@/components/controls/CvInput/CvNumberInput/CvNumberInput.module.scss'
import React from 'react'

type CvNumberInputType = 'number'

/**
 * Reuses the base input API while preventing consumers from changing the
 * number semantics or adding an end adornment to this compact control.
 */
type CvNumberInputProps = Omit<React.ComponentProps<typeof CvBaseInput>, 'type' | 'endAdornment'> & {
  /** Selects the browser semantics and virtual keyboard appropriate for the value. */
  type?: CvNumberInputType
  /** Expands the compact numeric field to fill its parent container. */
  fullWidth?: boolean
}

/**
 * A compact numeric input with centered, bold text and hidden browser spin buttons.
 *
 * The value remains controlled by the consumer through `value` and `onChange`.
 */
export const CvNumberInput: React.FC<CvNumberInputProps> = ({
  type = 'number',
  value,
  onChange,
  disabled,
  readOnly,
  fullWidth,
  ...props
}) => {
  return (
    <CvBaseInput
      {...props}
      // Scope the number-specific presentation rules to the native input.
      className={styles.input}
      type={type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      readOnly={readOnly}
      // Keep the entire base-input wrapper compact, not just the native input.
      width={fullWidth ? '100%' : 56}
      placeholder=''
    />
  )
}
