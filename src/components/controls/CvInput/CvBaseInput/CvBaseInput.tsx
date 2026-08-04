import styles from '@/components/controls/CvInput/CvBaseInput/CvBaseInput.module.scss'
import { CvErrorMessage } from '@/components/elements'
import clsx from 'clsx'
import { AnimatePresence } from 'framer-motion'
import React, { useId, type CSSProperties, type ReactNode } from 'react'

interface CvBaseInputProps extends Omit<React.ComponentPropsWithRef<'input'>, 'type' | 'height' | 'width'> {
  type: 'text' | 'email' | 'password' | 'number' | 'search' | 'url' | 'tel'
  variant?: 'outlined' | 'filled'
  label?: string
  secondaryLabel?: string
  borderRadius?: string
  height?: string
  width?: CSSProperties['width']
  errorMsg?: ReactNode
  showClearIcon?: boolean
  startAdornment?: ReactNode
  endAdornment?: ReactNode
}

export const CvBaseInput: React.FC<CvBaseInputProps> = ({
  label,
  type,
  placeholder,
  startAdornment,
  endAdornment,
  errorMsg,
  borderRadius,
  height,
  width,
  variant = 'outlined',
  onBlur,
  onChange,
  onClick,
  onFocus,
  ...inputProps
}) => {
  const inputId = useId()
  const errorMessageId = `${inputId}-error`

  return (
    <div className={styles.container} style={{ width }}>
      <label htmlFor={inputId}>
        <span>{label}</span>
      </label>
      <div
        className={clsx(styles.inputContainer, { [styles.filled]: variant === 'filled' })}
        style={{ borderRadius, height }}
      >
        {startAdornment}
        <input
          {...inputProps}
          aria-describedby={errorMsg ? errorMessageId : undefined}
          aria-invalid={Boolean(errorMsg)}
          id={inputProps.id ?? inputId}
          onBlur={onBlur}
          onChange={onChange}
          onClick={onClick}
          onFocus={onFocus}
          placeholder={placeholder}
          type={type}
        />
        {endAdornment}
      </div>
      <AnimatePresence initial={false}>
        {errorMsg && <CvErrorMessage id={errorMessageId}>{errorMsg}</CvErrorMessage>}
      </AnimatePresence>
    </div>
  )
}
