import { CrmBaseInput } from '@/components/controls/CrmInput/CrmBaseInput'
import styles from '@/components/controls/CrmInput/CrmNumberInput/CrmNumberInput.module.scss'
import React from 'react'

type CrmNumberInputType = 'number'

/**
 * Reuses the base input API while preventing consumers from changing the
 * number semantics or adding an end adornment to this compact control.
 */
type CrmNumberInputProps = Omit<React.ComponentProps<typeof CrmBaseInput>, 'type' | 'endAdornment'> & {
  /** Selects the browser semantics and virtual keyboard appropriate for the value. */
  type?: CrmNumberInputType
  /** Expands the compact numeric field to fill its parent container. */
  fullWidth?: boolean
}

/**
 * A compact numeric input with centered, bold text and hidden browser spin buttons.
 *
 * The value remains controlled by the consumer through `value` and `onChange`.
 */
export const CrmNumberInput: React.FC<CrmNumberInputProps> = ({
  type = 'number',
  value,
  onChange,
  disabled,
  readOnly,
  fullWidth,
  ...props
}) => {
  return (
    <CrmBaseInput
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
