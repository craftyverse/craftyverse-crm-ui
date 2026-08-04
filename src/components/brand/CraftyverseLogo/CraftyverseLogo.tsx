import type { CSSProperties } from 'react'
import { Link } from 'react-router'

import logoSvg from '../../../../extras/logo/craftyverse-logo.svg?raw'

type LogoColor = 'brand' | 'dark' | 'light'

export type CraftyverseLogoProps = {
  height?: string
  color?: LogoColor
  fillColourOverride?: string
  backgroundFillOverride?: string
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
const croppedViewBox = '72.27 25.78 269.24 107.20'

const ColorMap = {
  brand: 'var(--color-primary-400)',
  dark: 'var(--color-greyscale-900)',
  light: 'var(--color-greyscale-50)',
} satisfies Record<LogoColor, string>

function getHeight({ height, small, medium, large }: CraftyverseLogoProps) {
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

function normalizeRootAttributes(svg: string) {
  return svg.replace(/^<svg\b([^>]*)>/, (_match, attributes: string) => {
    const normalizedAttributes = attributes
      .replace(/\swidth="[^"]*"/, '')
      .replace(/\sheight="[^"]*"/, '')
      .replace(/\sviewBox="[^"]*"/, ` viewBox="${croppedViewBox}"`)
      .replace(/\szoomAndPan="[^"]*"/, '')
      .replace(/\spreserveAspectRatio="[^"]*"/, '')
      .replace(/\sversion="[^"]*"/, '')
      .replace(/\sxmlns:xlink="[^"]*"/, '')

    return `<svg${normalizedAttributes} aria-hidden="true" focusable="false" style="display:block;width:auto;height:100%;">`
  })
}

const logoMarkup = normalizeRootAttributes(logoSvg).replaceAll('#f48771', 'currentColor')

export function CraftyverseLogo({
  height,
  color,
  fillColourOverride,
  backgroundFillOverride,
  small,
  medium,
  large,
  title,
  className,
  style,
  href,
  onClick,
}: CraftyverseLogoProps) {
  const accessibleTitle = title ?? 'Craftyverse'
  const fillColour = fillColourOverride || ColorMap[color || 'brand']
  const wrapperStyle: CSSProperties = {
    backgroundColor: backgroundFillOverride ?? 'transparent',
    color: fillColour,
    display: 'inline-block',
    height: getHeight({ height, small, medium, large }),
    lineHeight: 0,
    ...style,
  }

  const logoContent = (
    <span
      aria-label={accessibleTitle}
      className={href ? undefined : className}
      dangerouslySetInnerHTML={{ __html: logoMarkup }}
      onClick={href ? undefined : onClick}
      role='img'
      style={wrapperStyle}
    />
  )

  if (href) {
    return (
      <Link className={className} onClick={onClick} to={href}>
        {logoContent}
      </Link>
    )
  }

  return logoContent
}
