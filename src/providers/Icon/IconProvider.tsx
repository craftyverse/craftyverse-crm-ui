import type { ReactNode } from 'react'
import { useEffect, useMemo, useState } from 'react'

import type { IconName } from '@/IconName'
import { IconContext, type IconMap } from '@/providers/Icon/IconContext'

type IconProviderProps = {
  children: ReactNode
}

function parseSprite(spriteSource: string) {
  const document = new DOMParser().parseFromString(spriteSource, 'image/svg+xml')
  const symbols = Array.from(document.querySelectorAll('symbol'))

  return symbols.reduce<IconMap>((iconMap, symbol) => {
    const iconName = symbol.id as IconName

    if (iconName) {
      iconMap[iconName] = symbol.outerHTML
    }

    return iconMap
  }, {})
}

export function IconProvider({ children }: IconProviderProps) {
  const [icons, setIcons] = useState<IconMap>({})
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let isActive = true

    window
      .fetch('/static/sprite.svg')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load SVG sprite: ${response.status}`)
        }

        return response.text()
      })
      .then((spriteSource) => {
        if (isActive) {
          setIcons(parseSprite(spriteSource))
          setIsLoaded(true)
        }
      })
      .catch((error: unknown) => {
        console.warn(error)

        if (isActive) {
          setIsLoaded(true)
        }
      })

    return () => {
      isActive = false
    }
  }, [])

  const value = useMemo(() => ({ icons, isLoaded }), [icons, isLoaded])

  return <IconContext value={value}>{children}</IconContext>
}
