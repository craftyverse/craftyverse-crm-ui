import { createContext } from 'react'

import type { IconName } from '@/IconName'

export type IconMap = Partial<Record<IconName, string>>

export type IconContextValue = {
  icons: IconMap
  isLoaded: boolean
}

export const IconContext = createContext<IconContextValue | null>(null)
