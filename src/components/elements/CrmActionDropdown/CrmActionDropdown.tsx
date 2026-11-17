import styles from '@/components/elements/CrmActionDropdown/CrmActionDropdown.module.scss'
import { useClickOutside } from '@/hooks/useClickOutside/useClickOutside'
import clsx from 'clsx'
import { EllipsisVertical } from 'lucide-react'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
import { useRef, useState } from 'react'

type CrmActionItem = {
  id: string
  label: string
  icon?: IconName
  variant: 'default' | 'danger'
  disabled?: boolean
  onSelect: () => void
}

interface CrmActionDropdownProps {
  items: CrmActionItem[]
  disabled?: boolean
  bordered?: boolean
  align?: 'start' | 'end'
}

const CrmActionDropdownItem: React.FC<CrmActionItem> = (props) => {
  return (
    <div
      className={clsx(styles.itemWrapper, { [styles.danger]: props.variant === 'danger' })}
      key={props.id}
      onClick={props.onSelect}
    >
      <span>{props.label}</span>
      {props.icon && (
        <DynamicIcon
          size={20}
          name={props.icon}
          color={props.variant === 'default' ? 'var(--color-greyscale-900)' : 'var(--color-danger-600)'}
        />
      )}
    </div>
  )
}

export const CrmActionDropdown: React.FC<CrmActionDropdownProps> = ({
  disabled,
  bordered = false,
  align = 'end',
  items,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useClickOutside(wrapperRef, () => setIsDropdownOpen(false), isDropdownOpen)

  const handleOpenActionDropdown = () => {
    if (disabled) return

    setIsDropdownOpen((isOpen) => !isOpen)
  }

  return (
    <div className={styles.componentWrapper} data-align={align} ref={wrapperRef}>
      <div className={clsx(styles.iconWrapper, { [styles.bordered]: bordered })} data-open={isDropdownOpen}>
        <EllipsisVertical size={20} color='var(--color-greyscale-600)' onClick={handleOpenActionDropdown} />
      </div>
      {isDropdownOpen && (
        <div className={styles.dropdownWrapper}>
          {items.map((item) => (
            <CrmActionDropdownItem key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  )
}
