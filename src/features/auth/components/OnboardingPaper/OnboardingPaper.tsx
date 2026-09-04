import { CraftyverseLogo } from '@/components/brand'
import styles from '@/features/auth/components/OnboardingPaper/OnboardingPaper.module.scss'
import clsx from 'clsx'
import React, { type ReactNode } from 'react'

interface OnboardingPaperProps {
  topCta?: ReactNode
  heading?: ReactNode
  children: ReactNode
  footer?: ReactNode
  className?: string
  mode?: 'center'
}

export const OnboardingPaper: React.FC<OnboardingPaperProps> = ({
  topCta,
  heading,
  children,
  footer,
  className,
  mode,
}) => {
  return (
    <div className={clsx(styles.wrapper)}>
      <CraftyverseLogo className={styles.logo} large />
      <div className={clsx(styles.container, mode === 'center' && styles.center)}>
        {topCta && <div>{topCta}</div>}
        {heading && <div>{heading}</div>}
        <div className={clsx(styles.contents, className)}>{children}</div>

        {footer && <div>{footer}</div>}
      </div>
    </div>
  )
}
