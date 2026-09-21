import { CrmModalManagerContext } from '@/providers/Modal/CrmModalManagerContext'
import { AnimatePresence } from 'framer-motion'
import { useCallback, useState, type ReactNode } from 'react'

export const CrmModalManagerProvider: React.FC<{
  children: ReactNode
}> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<ReactNode | null>(null)

  const closeModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  return (
    <CrmModalManagerContext.Provider value={{ activeModal, setActiveModal, closeModal }}>
      {children}
      <AnimatePresence>{activeModal}</AnimatePresence>
    </CrmModalManagerContext.Provider>
  )
}
