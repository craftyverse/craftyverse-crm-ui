import styles from '@/components/elements/CrmModal/CrmModal.module.scss'
import { CrmModalHeader, type CrmModalHeaderProps } from '@/components/elements/CrmModal/CrmModalHeader'
import clsx from 'clsx'
import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useId, type ReactNode } from 'react'

interface CrmModalProps extends CrmModalHeaderProps {
  children: ReactNode
  showCloseButton?: boolean
  className?: string
  defaultWidth?: string
  onClose: () => void
  canClose: () => boolean
}

export const CrmModal: React.FC<CrmModalProps> = ({ defaultWidth, ...props }) => {
  const titleId = useId()
  const reduceMotion = useReducedMotion()
  const transition = { duration: reduceMotion ? 0 : 0.2, ease: 'easeInOut' as const }
  const { canClose } = props
  const handleClose = useCallback(() => {
    props.onClose?.()
  }, [props])

  const handleClickAwayOrClose = useCallback(() => {
    if (canClose && !canClose()) return

    handleClose?.()
  }, [handleClose, canClose])
  return (
    <motion.div
      className={styles.wrapper}
      initial='hidden'
      animate='visible'
      exit='hidden'
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
      transition={transition}
    >
      <div className={styles.splash} onClick={handleClickAwayOrClose}>
        <motion.div
          variants={{
            hidden: { scale: reduceMotion ? 1 : 0.96, y: reduceMotion ? 0 : 12 },
            visible: { scale: 1, y: 0 },
          }}
          transition={transition}
          className={clsx(styles.container, props.className)}
          style={{ width: defaultWidth }}
          role='dialog'
          aria-modal='true'
          aria-labelledby={props.title ? titleId : undefined}
          onClick={(event) => event.stopPropagation()}
        >
          <div id={titleId} className={styles.header}>
            <CrmModalHeader
              title={props.title}
              subtitle={props.subtitle}
              showCloseButton={props.showCloseButton}
              onClose={handleClickAwayOrClose}
            />
          </div>
          {props.children}
        </motion.div>
      </div>
    </motion.div>
  )
}
