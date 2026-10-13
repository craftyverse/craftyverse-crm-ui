import { CrmBaseInput } from '@/components/controls/CrmInput/CrmBaseInput'
import { CrmIcon } from '@/components/elements/CrmIcon'
import { useState } from 'react'

type CrmPasswordInputType = 'password'

type CrmPasswordInputProps = Omit<React.ComponentProps<typeof CrmBaseInput>, 'type' | 'endAdornment'> & {
  /** Selects the browser semantics and virtual keyboard appropriate for the value. */
  type?: CrmPasswordInputType
}

/**
 * Password-entry wrapper around `CrmBaseInput`.
 *
 * Provides password-oriented defaults while retaining the shared label, error,
 * event, layout, and start-adornment behavior from the base component.
 */
export const CrmPasswordInput: React.FC<CrmPasswordInputProps> = ({
  type = 'password',
  value,
  onChange,
  disabled,
  readOnly,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false)

  const handleVisibility = () => {
    setIsPasswordVisible((prev) => !prev)
  }

  const renderTogglePasswordVisibility = () => {
    if (disabled || readOnly) {
      return null
    }

    return (
      <button
        type='button'
        aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
        onClick={handleVisibility}
      >
        <CrmIcon name={isPasswordVisible ? 'eye-off' : 'eye'} />
      </button>
    )
  }
  return (
    <CrmBaseInput
      {...props}
      type={isPasswordVisible ? 'text' : type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      readOnly={readOnly}
      endAdornment={renderTogglePasswordVisibility()}
    />
  )
}
