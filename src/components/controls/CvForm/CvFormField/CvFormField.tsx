import { CvNumberInput, CvPasswordInput, CvTextInput } from '@/components/controls/CvInput'
import React from 'react'
import { type FieldPath, type FieldValues, type UseControllerProps, useController } from 'react-hook-form'

type FormManagedInputProps = 'name' | 'value' | 'defaultValue' | 'onChange' | 'onBlur' | 'ref' | 'errorMsg'

type SharedFormFieldProps<TValues extends FieldValues, TName extends FieldPath<TValues>> = Pick<
  UseControllerProps<TValues, TName>,
  'name' | 'rules' | 'disabled' | 'control'
> & {
  fullWidth?: boolean
}

type TextInputProps = Omit<React.ComponentProps<typeof CvTextInput>, FormManagedInputProps>
type PasswordInputProps = Omit<React.ComponentProps<typeof CvPasswordInput>, FormManagedInputProps | 'type'>
type NumberInputProps = Omit<React.ComponentProps<typeof CvNumberInput>, FormManagedInputProps | 'type'>

type CvFormFieldProps<TValues extends FieldValues, TName extends FieldPath<TValues>> = SharedFormFieldProps<
  TValues,
  TName
> &
  (
    | {
        variant: 'text'
        inputProps?: TextInputProps
      }
    | {
        variant: 'password'
        inputProps?: PasswordInputProps
      }
    | {
        variant: 'number'
        inputProps?: NumberInputProps
      }
  )

export const CvFormField = <TValues extends FieldValues, TName extends FieldPath<TValues>>({
  name,
  rules,
  control,
  disabled,
  fullWidth,
  ...props
}: CvFormFieldProps<TValues, TName>) => {
  const controller = useController<TValues, TName>({
    name,
    rules,
    control,
    disabled,
  })

  const sharedProps = {
    name: controller.field.name,
    ref: controller.field.ref,
    value: controller.field.value,
    disabled: controller.field.disabled || disabled,
    onBlur: controller.field.onBlur,
    errorMsg: controller.fieldState.error?.message,
  }

  switch (props.variant) {
    case 'text':
      return (
        <CvTextInput
          {...props.inputProps}
          width={fullWidth ? '100%' : props.inputProps?.width}
          {...sharedProps}
          value={controller.field.value ?? ''}
          onChange={controller.field.onChange}
          onClear={() => controller.field.onChange('')}
        />
      )
    case 'password':
      return (
        <CvPasswordInput
          {...props.inputProps}
          width={fullWidth ? '100%' : props.inputProps?.width}
          {...sharedProps}
          value={controller.field.value ?? ''}
          onChange={controller.field.onChange}
        />
      )

    case 'number':
      return (
        <CvNumberInput
          {...props.inputProps}
          fullWidth={fullWidth}
          {...sharedProps}
          value={controller.field.value ?? ''}
          onChange={(event) => {
            const value = event.target.value
            controller.field.onChange(value === '' ? null : Number(value))
          }}
        />
      )
  }
}
