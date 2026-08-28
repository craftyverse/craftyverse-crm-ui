import React from 'react'

interface CrmBreadcrumbProps {
  label: string
  href?: string
  onClick?: (e: React.MouseEvent) => void
  current?: boolean
}

export const CrmBreadcrumb: React.FC<CrmBreadcrumbProps> = () => {}
