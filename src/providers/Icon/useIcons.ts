import { useContext } from 'react'

import { IconContext } from '@/providers/Icon/IconContext'

export function useIcons() {
  const context = useContext(IconContext)

  if (!context) {
    throw new Error('useIcons must be used within IconProvider')
  }

  return context
}
