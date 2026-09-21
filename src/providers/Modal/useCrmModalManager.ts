import { CrmModalManagerContext, type CrmModalContextProps } from '@/providers/Modal/CrmModalManagerContext'
import { useContext } from 'react'

export const useCrmModalManager = (): CrmModalContextProps => {
  const context = useContext(CrmModalManagerContext)
  if (!context) {
    throw new Error('useCrmModalManager must be used within a CrmModalManagerProvider')
  }
  return context
}

/** For components that work with or without the provider (e.g. drawer + optional stacked modal). */
export const useOptionalPxModalManager = (): CrmModalContextProps | undefined => {
  return useContext(CrmModalManagerContext)
}
