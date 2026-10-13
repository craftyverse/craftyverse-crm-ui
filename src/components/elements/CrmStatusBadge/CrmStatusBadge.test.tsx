import { CrmStatusBadge, type CrmStatusBadgeType } from '@/components/elements/CrmStatusBadge/CrmStatusBadge'
import styles from '@/components/elements/CrmStatusBadge/CrmStatusBadge.module.scss'
import { render, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmStatusBadge', () => {
  it.each<[CrmStatusBadgeType, string]>([
    ['active', 'success'],
    ['approved', 'success'],
    ['draft', 'draft'],
    ['pending_review', 'draft'],
    ['faculty_setup_required', 'draft'],
    ['cancelled', 'cancelled'],
    ['rejected', 'cancelled'],
  ])('renders %s with the correct label and color', (status, tone) => {
    render(<CrmStatusBadge status={status} type={status} isActive={false} />)
    const badge = screen.getByText(status.replaceAll('_', ' ').toUpperCase())
    expect(badge).toHaveClass(styles.container, styles[tone])
    for (const other of ['success', 'draft', 'cancelled'].filter((value) => value !== tone)) {
      expect(badge).not.toHaveClass(styles[other])
    }
    expect(screen.queryByLabelText('Active institution')).not.toBeInTheDocument()
  })

  it('shows the active marker independently of the status and supports a custom label', () => {
    const { rerender } = render(<CrmStatusBadge status='Current institution' type='approved' isActive />)
    expect(screen.getByText('CURRENT INSTITUTION')).toBeInTheDocument()
    expect(screen.getByLabelText('Active institution')).toBeInTheDocument()
    rerender(<CrmStatusBadge status='' type='draft' isActive={false} />)
    expect(screen.queryByLabelText('Active institution')).not.toBeInTheDocument()
    expect(screen.queryByText('CURRENT INSTITUTION')).not.toBeInTheDocument()
  })
})
