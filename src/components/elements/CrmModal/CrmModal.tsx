import styles from '@/components/elements/CrmModal/CrmModal.module.scss'
import { CrmModalHeader, type CrmModalHeaderProps } from '@/components/elements/CrmModal/CrmModalHeader/CrmModalHeader'
import { useCallback, type ReactNode } from 'react'

interface CrmModalProps extends CrmModalHeaderProps {
  children: ReactNode
  showCloseButton?: boolean
  className?: string
  defaultWidth?: string
  onClose: () => void
  canClose: () => boolean
}

export const CrmModal: React.FC<CrmModalProps> = ({ defaultWidth, ...props }) => {
  const { canClose } = props
  const handleClose = useCallback(() => {
    props.onClose?.()
  }, [props])

  const handleClickAwayOrClose = useCallback(() => {
    if (canClose && !canClose()) return

    handleClose?.()
  }, [handleClose, canClose])
  return (
    <div className={styles.wrapper} style={{ width: `${defaultWidth}` }}>
      <div className={styles.splash} onClick={handleClickAwayOrClose}>
        <div className={styles.container} onClick={(event) => event.stopPropagation()}>
          <CrmModalHeader
            title={props.title}
            subtitle={props.subtitle}
            showCloseButton={props.showCloseButton}
            onClose={handleClickAwayOrClose}
          />
          {props.children}
        </div>
      </div>
    </div>
  )
}
