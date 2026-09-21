import { CrmNumberInput, CrmPasswordInput, CrmTextInput } from '@/components/controls/CrmInput'
import { CrmTextareaInput } from '@/components/controls/CrmTextareaInput/CrmTextareaInput'
import { type FieldPath, type FieldValues, type UseControllerProps, useController } from 'react-hook-form'

type FormManagedInputProps = 'name' | 'value' | 'defaultValue' | 'onChange' | 'onBlur' | 'ref' | 'errorMsg' | 'required'

type SharedFormFieldProps<TValues extends FieldValues, TName extends FieldPath<TValues>> = Pick<
  UseControllerProps<TValues, TName>,
  'name' | 'rules' | 'disabled' | 'control'
> & {
  fullWidth?: boolean
}

type TextareaInputProps = Omit<React.ComponentProps<typeof CrmTextareaInput>, FormManagedInputProps>

type TextInputProps = Omit<React.ComponentProps<typeof CrmTextInput>, FormManagedInputProps>
type PasswordInputProps = Omit<React.ComponentProps<typeof CrmPasswordInput>, FormManagedInputProps | 'type'>
type NumberInputProps = Omit<React.ComponentProps<typeof CrmNumberInput>, FormManagedInputProps | 'type'>

type CrmFormFieldProps<TValues extends FieldValues, TName extends FieldPath<TValues>> = SharedFormFieldProps<
  TValues,
  TName
> &
  (
    | {
        variant: 'textarea'
        inputProps?: TextareaInputProps
      }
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

export const CrmFormField = <TValues extends FieldValues, TName extends FieldPath<TValues>>({
  name,
  rules,
  control,
  disabled,
  fullWidth,
  ...props
}: CrmFormFieldProps<TValues, TName>) => {
  const controller = useController<TValues, TName>({
    name,
    rules,
    control,
    disabled,
  })

  const requiredRule = rules?.required
  const isRequired =
    requiredRule === true ||
    typeof requiredRule === 'string' ||
    (typeof requiredRule === 'object' && requiredRule.value === true)

  const sharedProps = {
    name: controller.field.name,
    ref: controller.field.ref,
    value: controller.field.value,
    disabled: controller.field.disabled || disabled,
    onBlur: controller.field.onBlur,
    errorMsg: controller.fieldState.error?.message,
    required: isRequired,
  }

  switch (props.variant) {
    case 'textarea':
      return (
        <CrmTextareaInput
          {...props.inputProps}
          width={fullWidth ? '100%' : props.inputProps?.width}
          {...sharedProps}
          value={controller.field.value ?? ''}
          onChange={controller.field.onChange}
        />
      )
    case 'text':
      return (
        <CrmTextInput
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
        <CrmPasswordInput
          {...props.inputProps}
          width={fullWidth ? '100%' : props.inputProps?.width}
          {...sharedProps}
          value={controller.field.value ?? ''}
          onChange={controller.field.onChange}
        />
      )

    case 'number':
      return (
        <CrmNumberInput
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
