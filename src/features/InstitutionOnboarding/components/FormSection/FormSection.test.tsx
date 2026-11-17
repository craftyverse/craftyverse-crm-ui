import { FormSection } from '@/features/InstitutionOnboarding/components'
import styles from '@/features/InstitutionOnboarding/components/FormSection/FormSection.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { describe, expect, it } from 'vitest'

describe('FormSection', () => {
  it.each([true, false])('supports centered content: %s', (isSectionCentered) => {
    renderWithProviders(
      <FormSection icon='network' title='Faculties' isSectionCentered={isSectionCentered}>
        <span>Section contents</span>
      </FormSection>,
    )

    const content = screen.getByText('Section contents').parentElement
    expect(content).toHaveClass(styles.content)
    if (isSectionCentered) {
      expect(content).toHaveClass(styles.sectionCentered)
    } else {
      expect(content).not.toHaveClass(styles.sectionCentered)
    }
  })

  it('renders its icon, title, and contents in the section layout', async () => {
    const { container } = renderWithProviders(
      <FormSection icon='building' title='Basic Information'>
        <span>Section contents</span>
      </FormSection>,
    )

    expect(screen.getByText('Basic Information').closest('section')).toHaveClass(styles.container)
    expect(screen.getByText('Section contents')).toBeInTheDocument()
    expect(container.querySelector(`.${styles.header}`)).toBeInTheDocument()
    await waitFor(() => expect(container.querySelector(`.${styles.icon} svg`)).toHaveAttribute('width', '20'))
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
