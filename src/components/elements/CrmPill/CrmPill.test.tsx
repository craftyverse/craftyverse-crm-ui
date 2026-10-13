import { CrmPill } from '@/components/elements/CrmPill/CrmPill'
import styles from '@/components/elements/CrmPill/CrmPill.module.scss'
import { render, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmPill', () => {
  it.each(['neutral', 'alert'] as const)('renders a %s pill', (type) => {
    render(<CrmPill title='University' type={type} />)
    const pill = screen.getByText('University').parentElement
    expect(pill).toHaveClass(styles.container)
    if (type === 'alert') expect(pill).toHaveClass(styles.alert)
    else expect(pill).not.toHaveClass(styles.alert)
  })
})
