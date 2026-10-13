import styles from '@/components/controls/CrmInput/CrmBaseInput/CrmBaseInput.module.scss'
import { CrmErrorMessage } from '@/components/elements/CrmErrorMessage'
import clsx from 'clsx'
import { AnimatePresence } from 'framer-motion'
import { useId, type CSSProperties, type ReactNode } from 'react'

interface CrmBaseInputProps extends Omit<React.ComponentPropsWithRef<'input'>, 'type' | 'height' | 'width'> {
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

export const CrmBaseInput: React.FC<CrmBaseInputProps> = ({
  label,
  type,
  placeholder,
  startAdornment,
  endAdornment,
  errorMsg,
  borderRadius,
  height,
  width,
  required,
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
      <div className={styles.labelContainer}>
        <label htmlFor={inputId}>
          <span>{label}</span>
        </label>
        {required && label && (
          <span aria-hidden='true' className={styles.requiredMarker}>
            *
          </span>
        )}
      </div>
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
          required={required}
          type={type}
        />
        {endAdornment}
      </div>
      <AnimatePresence initial={false}>
        {errorMsg && <CrmErrorMessage id={errorMessageId}>{errorMsg}</CrmErrorMessage>}
      </AnimatePresence>
    </div>
  )
}
