import styles from '@/components/controls/CrmForm/CrmBaseForm/CrmBaseForm.module.scss'
import clsx from 'clsx'
import React, { type ReactNode } from 'react'
import {
  type FieldValues,
  type FormState,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form'

type CrmBaseFormMethods<T extends FieldValues> = Pick<UseFormReturn<T>, 'handleSubmit'> & {
  formState: Pick<FormState<T>, 'isSubmitting' | 'isSubmitSuccessful'>
}

export type CrmBaseFormProps<T extends FieldValues> = {
  maxWidth?: string
  children?: ReactNode
  onSubmit?: SubmitHandler<T>
  onError?: SubmitErrorHandler<T>
  methods: CrmBaseFormMethods<T>
  disabled?: boolean
  canSubmit?: boolean
  onEnter?: (event: React.KeyboardEvent<HTMLFormElement>) => void
  disableAfterSubmit?: boolean
  /** When false, omits wrapping `FormProvider` (use when an ancestor already provides it with the same `methods`). */
  wrapWithProvider?: boolean
  className?: string
}

export const CrmBaseForm = <T extends FieldValues>({
  children,
  onSubmit,
  onError,
  methods,
  canSubmit,
  onEnter,
  className,
  disabled,
  disableAfterSubmit,
}: CrmBaseFormProps<T>) => {
  /**
   * Prevents submission when the form is not ready, then delegates validation
   * and the success/error callbacks to react-hook-form.
   */
  const handleFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    if (!canSubmit) {
      event.preventDefault()
      return
    }

    if (onSubmit) {
      methods.handleSubmit(onSubmit, onError)(event)
    }
  }

  /**
   * Runs the optional Enter-key callback while leaving other key presses
   * unchanged.
   */
  const handleKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && onEnter) {
      onEnter(event)
    }
  }

  return (
    <form onSubmit={handleFormSubmit} onKeyDown={handleKeyDown} className={clsx(styles.cvBaseForm, className)}>
      <fieldset
        className={styles.formDisable}
        disabled={
          disabled || methods.formState.isSubmitting || disableAfterSubmit || methods.formState.isSubmitSuccessful
        }
      >
        <div className={styles.contents}>{children}</div>
      </fieldset>
    </form>
  )
}
