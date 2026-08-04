import { CvBaseInput } from '@/components/controls/CvInput/CvBaseInput'
import { CvIcon } from '@/components/elements'
import React, { useState } from 'react'

type CvPasswordInputType = 'password'

type CvPasswordInputProps = Omit<React.ComponentProps<typeof CvBaseInput>, 'type' | 'endAdornment'> & {
  /** Selects the browser semantics and virtual keyboard appropriate for the value. */
  type?: CvPasswordInputType
}

/**
 * Password-entry wrapper around `CvBaseInput`.
 *
 * Provides password-oriented defaults while retaining the shared label, error,
 * event, layout, and start-adornment behavior from the base component.
 */
export const CvPasswordInput: React.FC<CvPasswordInputProps> = ({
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
        <CvIcon name={isPasswordVisible ? 'eye-off' : 'eye'} />
      </button>
    )
  }
  return (
    <CvBaseInput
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
