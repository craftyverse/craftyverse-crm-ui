import { CrmButton } from '@/components'
import { CrmModal } from '@/components/elements/CrmModal'
import styles from '@/components/elements/CrmStatusModal/CrmStatusModal.module.scss'
import { useCrmModalManager } from '@/providers/Modal/useCrmModalManager'
import clsx from 'clsx'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
import type { ReactNode } from 'react'

type CrmStatusModalVariant = 'success' | 'warning' | 'alert'

type CrmStatusModalCta = {
  label: string
  onClick: () => void
}

interface CrmStatusModalProps {
  variant: CrmStatusModalVariant
  icon: IconName
  title: string
  description?: string
  primaryCta: CrmStatusModalCta
  secondaryCta?: CrmStatusModalCta
  canClose: boolean
  children?: ReactNode
}

const selectIconColor = (variant: CrmStatusModalVariant) => {
  switch (variant) {
    case 'alert':
      return 'var(--color-danger-600)'
    case 'warning':
      return 'var(--color-warning-600)'
    case 'success':
      return 'var(--color-success-600)'
    default:
      return undefined
  }
}

export const CrmStatusModal: React.FC<CrmStatusModalProps> = (props) => {
  const { closeModal } = useCrmModalManager()
  return (
    <CrmModal
      defaultWidth='480px'
      onClose={closeModal}
      showCloseButton
      canClose={() => props.canClose}
      className={styles.wrapper}
    >
      <div
        className={clsx(styles.iconWrapper, {
          [styles.alertWrapper]: props.variant === 'alert',
          [styles.warningWrapper]: props.variant === 'warning',
          [styles.successWrapper]: props.variant === 'success',
        })}
      >
        <DynamicIcon size={20} name={props.icon} color={selectIconColor(props.variant)} className={styles.statusIcon} />
      </div>
      <div className={styles.titleInfoContainer}>
        <span className={styles.title}>{props.title}</span>
        <span className={styles.description}>{props.description}</span>
      </div>
      {props?.children}

      <div className={styles.ctaArray}>
        {props.variant !== 'success' && props.secondaryCta && (
          <CrmButton
            fullWidth
            type={'button'}
            variant='outlinedDark'
            buttonColor={'tertiary'}
            buttonSize={'large'}
            onClick={props.secondaryCta?.onClick}
          >
            {props.secondaryCta?.label}
          </CrmButton>
        )}

        <CrmButton
          fullWidth
          type={'button'}
          variant='filled'
          buttonColor={props.variant}
          buttonSize={'large'}
          onClick={props.primaryCta.onClick}
        >
          {props.primaryCta.label}
        </CrmButton>
      </div>
    </CrmModal>
  )
}
