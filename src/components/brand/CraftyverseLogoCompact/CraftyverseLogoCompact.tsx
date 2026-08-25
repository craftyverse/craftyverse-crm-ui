import compactLogoUrl from '@extras/logo/craftyverse-logo-square.svg'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'

export type CraftyverseLogoCompactProps = {
  height?: string
  small?: boolean
  medium?: boolean
  large?: boolean
  title?: string
  className?: string
  style?: CSSProperties
  href?: string
  onClick?: () => void
}

const smallHeight = '32px'
const mediumHeight = '44px'
const largeHeight = '64px'

function getHeight({ height, small, medium, large }: CraftyverseLogoCompactProps) {
  if (height) {
    return height
  }

  if (small) {
    return smallHeight
  }

  if (large) {
    return largeHeight
  }

  if (medium) {
    return mediumHeight
  }

  return mediumHeight
}

export function CraftyverseLogoCompact({
  height,
  small,
  medium,
  large,
  title,
  className,
  style,
  href,
  onClick,
}: CraftyverseLogoCompactProps) {
  const accessibleTitle = title ?? 'Craftyverse'
  const logoHeight = getHeight({ height, small, medium, large })
  const logo = (
    <img
      alt={accessibleTitle}
      src={compactLogoUrl}
      style={{
        display: 'block',
        height: logoHeight,
        width: logoHeight,
        ...style,
      }}
    />
  )

  if (href) {
    return (
      <Link className={className} onClick={onClick} to={href}>
        {logo}
      </Link>
    )
  }

  return (
    <span className={className} onClick={onClick} role={onClick ? 'button' : undefined}>
      {logo}
    </span>
  )
}
