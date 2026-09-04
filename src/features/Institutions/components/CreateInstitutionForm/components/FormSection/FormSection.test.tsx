import { FormSection } from '@/features/Institutions/components/CreateInstitutionForm/components/FormSection/FormSection'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/FormSection/FormSection.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { describe, expect, it } from 'vitest'

describe('FormSection', () => {
  it('renders its icon, title, and contents in the section layout', () => {
    const { container } = renderWithProviders(
      <FormSection icon='building' title='Basic Information'>
        <span>Section contents</span>
      </FormSection>,
    )

    expect(screen.getByText('Basic Information').closest('section')).toHaveClass(styles.container)
    expect(screen.getByText('Section contents')).toBeInTheDocument()
    expect(container.querySelector(`.${styles.header}`)).toBeInTheDocument()
    expect(container.querySelector(`.${styles.icon} svg`)).toHaveAttribute('width', '20')
    expect(container.querySelector(`.${styles.content}`)).toContainElement(screen.getByText('Section contents'))
  })

  it('toggles the contents of a collapsible section', async () => {
    const { container } = renderWithProviders(
      <FormSection collapsible defaultExpanded icon='building' title='Basic Information'>
        <span>Section contents</span>
      </FormSection>,
    )

    expect(screen.getByText('Section contents')).toBeInTheDocument()
    const header = container.querySelector(`.${styles.header}`)
    const chevron = document.querySelector(`.${styles.toggleIcon}`)
    expect(header).toHaveClass(styles.headerExpanded)
    expect(chevron).toHaveClass(styles.toggleIconExpanded)

    fireEvent.click(screen.getByText('Basic Information'))
    expect(header).not.toHaveClass(styles.headerExpanded)
    expect(chevron).not.toHaveClass(styles.toggleIconExpanded)
    await waitFor(() => expect(screen.queryByText('Section contents')).not.toBeInTheDocument())

    fireEvent.click(screen.getByText('Basic Information'))
    expect(await screen.findByText('Section contents')).toBeInTheDocument()
    expect(header).toHaveClass(styles.headerExpanded)
    expect(chevron).toHaveClass(styles.toggleIconExpanded)
  })
})
