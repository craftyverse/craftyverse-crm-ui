import { CrmDropdownInput } from '@/components/controls/CrmDropdownInput/CrmDropdownInput'
import type { ComponentProps } from 'react'
import { type FieldPath, type FieldValues, type UseControllerProps, useController } from 'react-hook-form'

type FormManagedDropdownProps = 'value' | 'onChange' | 'onBlur' | 'disabled'

export type CrmFormDropdownInputProps<TValues extends FieldValues, TName extends FieldPath<TValues>> = Pick<
  UseControllerProps<TValues, TName>,
  'control' | 'name' | 'rules' | 'disabled'
> &
  Omit<ComponentProps<typeof CrmDropdownInput>, FormManagedDropdownProps>

export const CrmFormDropdownInput = <TValues extends FieldValues, TName extends FieldPath<TValues>>({
  control,
  name,
  rules,
  disabled,
  ...dropdownProps
}: CrmFormDropdownInputProps<TValues, TName>) => {
  const { field, fieldState } = useController<TValues, TName>({
    control,
    name,
    rules,
    disabled,
  })

  return (
    <CrmDropdownInput
      {...dropdownProps}
      disabled={field.disabled}
      errorMsg={fieldState.error?.message}
      value={field.value}
      onBlur={field.onBlur}
      onChange={field.onChange}
    />
  )
}
