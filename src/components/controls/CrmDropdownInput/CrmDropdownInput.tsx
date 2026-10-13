import styles from '@/components/controls/CrmDropdownInput/CrmDropdownInput.module.scss'
import { CrmErrorMessage } from '@/components/elements/CrmErrorMessage'
import { CrmIcon } from '@/components/elements/CrmIcon'
import type { IconName } from '@/IconName'
import clsx from 'clsx'
import { AnimatePresence, motion, useReducedMotion, type Transition, type Variants } from 'framer-motion'
import { useId, useState, type ReactNode } from 'react'

export type DropdownInputOption<T = string | number> = {
  label: string
  value: T
  icon?: IconName
}

interface CrmDropdownInputProps {
  icon?: IconName
  label?: string
  options: DropdownInputOption[]
  value: string | number | string[] | unknown
  disabled?: boolean
  fullWidth?: boolean
  placeholder?: string
  isRequired?: boolean
  errorMsg?: ReactNode
  onChange?: (value: string | number) => void
  onBlur?: () => void
  onOpen?: () => void
}

const dropdownOptionsVariants: Variants = {
  closed: { opacity: 0, scaleY: 0.98, y: -4 },
  open: { opacity: 1, scaleY: 1, y: 0 },
}

const dropdownOptionsTransition: Transition = {
  duration: 0.15,
  ease: 'easeIn',
}

const dropdownChevronTransition: Transition = {
  duration: 0.2,
  ease: 'easeInOut',
}

const CrmDropdownOptionsContainer: React.FC<{
  options: DropdownInputOption[]
  onSelect: (option: DropdownInputOption) => void
}> = ({ options, onSelect }) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      animate='open'
      className={styles.drowpdownOptionsContainer}
      exit='closed'
      initial='closed'
      transition={shouldReduceMotion ? { duration: 0 } : dropdownOptionsTransition}
      variants={dropdownOptionsVariants}
    >
      {options.map((option) => (
        <motion.div
          className={styles.optionContianer}
          key={String(option.value)}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
          onClick={() => onSelect(option)}
        >
          {option.label}
        </motion.div>
      ))}
    </motion.div>
  )
}

export const CrmDropdownInput: React.FC<CrmDropdownInputProps> = ({
  label,
  value,
  options,
  fullWidth,
  placeholder,
  onChange,
  onBlur,
  isRequired,
  errorMsg,
  disabled,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const shouldReduceMotion = useReducedMotion()
  const selectedOption = options.find((option) => option.value === value)
  const errorMessageId = `${useId()}-error`

  const handleOpenOptions = () => {
    setIsOpen((prev) => !prev)
  }

  const handleSelect = (option: DropdownInputOption) => {
    onChange?.(option.value)
    setIsOpen(false)
  }
  return (
    <div className={clsx(styles.wrapper, { [styles.fullwidth]: fullWidth })}>
      <div className={styles.dropdownInputContainer}>
        <span>
          {label} {isRequired && <span className={styles.requiredMarker}>*</span>}
        </span>
        <button
          aria-describedby={errorMsg ? errorMessageId : undefined}
          aria-invalid={Boolean(errorMsg)}
          className={styles.container}
          disabled={disabled}
          type='button'
          onBlur={onBlur}
          onClick={handleOpenOptions}
        >
          <div className={styles.dropdownValueContainer}>
            <span
              className={clsx({
                [styles.dropdownPlaceholder]: !selectedOption,
              })}
            >
              {selectedOption?.label ?? placeholder}
            </span>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              className={styles.dropdownChevron}
              transition={shouldReduceMotion ? { duration: 0 } : dropdownChevronTransition}
            >
              <CrmIcon name='chevron-down' color='var(--color-greyscale-500)' />
            </motion.div>
          </div>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && <CrmDropdownOptionsContainer options={options} onSelect={handleSelect} />}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {errorMsg && <CrmErrorMessage id={errorMessageId}>{errorMsg}</CrmErrorMessage>}
      </AnimatePresence>
    </div>
  )
}
