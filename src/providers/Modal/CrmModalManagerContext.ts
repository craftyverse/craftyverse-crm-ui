import { createContext, type ReactNode } from 'react'

export interface CrmModalContextProps {
  activeModal: ReactNode | null
  setActiveModal: (modal: ReactNode | null) => void
  closeModal: () => void
}

export const CrmModalManagerContext = createContext<CrmModalContextProps | undefined>(undefined)
