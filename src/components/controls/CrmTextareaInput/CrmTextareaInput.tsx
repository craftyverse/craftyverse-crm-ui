import styles from '@/components/controls/CrmTextareaInput/CrmTextareaInput.module.scss'
import { CrmErrorMessage } from '@/components/elements/CrmErrorMessage'
import { useId, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react'

type CrmTextareaInputProps = ComponentPropsWithRef<'textarea'> & {
  label?: string
  errorMsg?: ReactNode
  width?: CSSProperties['width']
}

export const CrmTextareaInput = ({
  label,
  errorMsg,
  width,
  id,
  required,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...textareaProps
}: CrmTextareaInputProps) => {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = `${textareaId}-error`
  const descriptionIds = [describedBy, errorMsg ? errorId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={styles.wrapper} style={{ width }}>
      {label && (
        <label htmlFor={textareaId}>
          {label}
          {required && <span aria-hidden='true'> *</span>}
        </label>
      )}
      <textarea
        {...textareaProps}
        id={textareaId}
        required={required}
        aria-invalid={errorMsg ? true : invalid}
        aria-describedby={descriptionIds}
      />
      {errorMsg && <CrmErrorMessage id={errorId}>{errorMsg}</CrmErrorMessage>}
    </div>
  )
}
