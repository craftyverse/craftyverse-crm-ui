import type { CSSProperties, MouseEventHandler, SVGProps } from 'react'

import type { IconName } from '@/IconName'
import { useIcons } from '@/providers'

export type IconSize = 'xxsmall' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | 'xxxlarge' | number

type CrmIconProps = Omit<SVGProps<SVGSVGElement>, 'onClick'> & {
  name: IconName
  size?: IconSize
  centered?: boolean
  onClick?: MouseEventHandler<HTMLDivElement>
  'data-testid'?: string
}

const SizeMap = {
  xxsmall: 10,
  xsmall: 12,
  small: 16,
  medium: 20,
  large: 24,
  xlarge: 28,
  xxlarge: 32,
  xxxlarge: 36,
} satisfies Record<Exclude<IconSize, number>, number>

function getPixelSize(size: IconSize | undefined) {
  if (typeof size === 'number') {
    return size
  }

  if (size) {
    return SizeMap[size]
  }

  return undefined
}

function getViewBox(symbolSource: string) {
  return symbolSource.match(/\sviewBox="([^"]+)"/)?.[1]
}

function getSymbolAttributes(symbolSource: string) {
  const symbolTag = symbolSource.match(/^<symbol\b([^>]*)>/i)?.[1] ?? ''
  const attributes = [...symbolTag.matchAll(/([\w:-]+)="([^"]*)"/g)]

  return attributes.reduce<Record<string, string>>((result, [, attributeName, attributeValue]) => {
    if (attributeName && attributeValue && attributeName !== 'id' && attributeName !== 'viewBox') {
      result[attributeName] = attributeValue
    }

    return result
  }, {})
}

function getSymbolInnerHtml(symbolSource: string, shouldUseCurrentColor: boolean) {
  const innerHtml = symbolSource.replace(/^<symbol\b[^>]*>/i, '').replace(/<\/symbol>$/i, '')

  if (!shouldUseCurrentColor) {
    return innerHtml
  }

  return innerHtml.replace(/\s(fill|stroke)="(?!none\b)[^"]*"/gi, ' $1="currentColor"')
}

function getSizeFromViewBox(viewBox: string | undefined) {
  const [, , width, height] = viewBox?.split(/\s+/).map(Number) ?? []

  if (Number.isFinite(width) && Number.isFinite(height)) {
    return { width, height }
  }

  return { width: SizeMap.medium, height: SizeMap.medium }
}

export function CrmIcon({
  name,
  size,
  centered = false,
  onClick,
  style,
  'data-testid': dataTestId,
  ...svgProps
}: CrmIconProps) {
  const { icons, isLoaded } = useIcons()

  if (!isLoaded) {
    return null
  }

  const symbolSource = icons[name]

  if (!symbolSource) {
    console.warn(`Icon "${name}" was not found in the SVG sprite.`)
    return null
  }

  const symbolAttributes = getSymbolAttributes(symbolSource)
  const viewBox = getViewBox(symbolSource)
  const explicitSize = getPixelSize(size)
  const viewBoxSize = getSizeFromViewBox(viewBox)
  const width = explicitSize ?? viewBoxSize.width
  const height = explicitSize ?? viewBoxSize.height
  const shouldUseCurrentColor = Boolean(style?.color || svgProps.color || svgProps.fill || svgProps.stroke)
  const svg = (
    <svg
      aria-hidden='true'
      focusable='false'
      {...symbolAttributes}
      {...svgProps}
      data-testid={onClick ? undefined : dataTestId}
      height={height}
      style={{ display: 'block', flexShrink: 0, ...style }}
      viewBox={viewBox}
      width={width}
      dangerouslySetInnerHTML={{ __html: getSymbolInnerHtml(symbolSource, shouldUseCurrentColor) }}
    />
  )

  if (onClick || centered) {
    const wrapperStyle: CSSProperties = {
      alignItems: centered ? 'center' : undefined,
      display: 'inline-flex',
      justifyContent: centered ? 'center' : undefined,
      lineHeight: 0,
    }

    return (
      <div data-testid={dataTestId} onClick={onClick} style={wrapperStyle}>
        {svg}
      </div>
    )
  }

  return svg
}
