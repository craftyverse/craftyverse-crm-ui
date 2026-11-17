import { CrmActionDropdown } from '@/components/elements/CrmActionDropdown'
import styles from '@/components/elements/CrmActionDropdown/CrmActionDropdown.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

type ActionItems = ComponentProps<typeof CrmActionDropdown>['items']

const createItems = () => {
  const onEdit = vi.fn()
  const onDelete = vi.fn()
  const onArchive = vi.fn()
  const items: ActionItems = [
    {
      id: 'edit',
      label: 'Edit faculty',
      icon: 'pencil',
      variant: 'default',
      onSelect: onEdit,
    },
    {
      id: 'delete',
      label: 'Delete faculty',
      icon: 'trash',
      variant: 'danger',
      onSelect: onDelete,
    },
    {
      id: 'archive',
      label: 'Archive faculty',
      variant: 'default',
      onSelect: onArchive,
    },
  ]

  return { items, onEdit, onDelete, onArchive }
}

const getTrigger = (container: HTMLElement) => {
  const trigger = container.querySelector(`.${styles.iconWrapper} > svg`)

  if (!(trigger instanceof SVGElement)) throw new Error('Action dropdown trigger was not rendered')

  return trigger
}

describe('CrmActionDropdown', () => {
  it('renders closed and uses end alignment by default', () => {
    const { items } = createItems()
    const { container } = renderWithProviders(<CrmActionDropdown items={items} />)

    expect(container.querySelector(`.${styles.componentWrapper}`)).toHaveAttribute('data-align', 'end')
    expect(container.querySelector(`.${styles.iconWrapper}`)).toHaveAttribute('data-open', 'false')
    expect(screen.queryByText('Edit faculty')).not.toBeInTheDocument()
  })

  it('opens and closes from the trigger while rendering every item style', async () => {
    const { items } = createItems()
    const { container } = renderWithProviders(<CrmActionDropdown align='start' items={items} />)
    const trigger = getTrigger(container)

    expect(container.querySelector(`.${styles.componentWrapper}`)).toHaveAttribute('data-align', 'start')

    fireEvent.click(trigger)

    expect(container.querySelector(`.${styles.iconWrapper}`)).toHaveAttribute('data-open', 'true')
    const editItem = screen.getByText('Edit faculty').parentElement
    const deleteItem = screen.getByText('Delete faculty').parentElement
    const archiveItem = screen.getByText('Archive faculty').parentElement

    expect(editItem).toHaveClass(styles.itemWrapper)
    expect(editItem).not.toHaveClass(styles.danger)
    await waitFor(() => expect(editItem?.querySelector('svg')).toHaveAttribute('stroke', 'var(--color-greyscale-900)'))
    expect(deleteItem).toHaveClass(styles.itemWrapper, styles.danger)
    await waitFor(() => expect(deleteItem?.querySelector('svg')).toHaveAttribute('stroke', 'var(--color-danger-600)'))
    expect(archiveItem?.querySelector('svg')).not.toBeInTheDocument()

    fireEvent.click(trigger)

    expect(screen.queryByText('Edit faculty')).not.toBeInTheDocument()
    expect(container.querySelector(`.${styles.iconWrapper}`)).toHaveAttribute('data-open', 'false')
  })

  it('runs the callback belonging to the selected item', () => {
    const { items, onEdit, onDelete, onArchive } = createItems()
    const { container } = renderWithProviders(<CrmActionDropdown items={items} />)

    fireEvent.click(getTrigger(container))
    fireEvent.click(screen.getByText('Delete faculty'))

    expect(onDelete).toHaveBeenCalledOnce()
    expect(onEdit).not.toHaveBeenCalled()
    expect(onArchive).not.toHaveBeenCalled()
  })

  it('stays open for an inside pointer event and closes for an outside pointer event', async () => {
    const { items } = createItems()
    const { container } = renderWithProviders(<CrmActionDropdown items={items} />)

    fireEvent.click(getTrigger(container))
    fireEvent.pointerDown(screen.getByText('Edit faculty'))
    expect(screen.getByText('Edit faculty')).toBeInTheDocument()

    fireEvent.pointerDown(document.body)

    await waitFor(() => expect(screen.queryByText('Edit faculty')).not.toBeInTheDocument())
    expect(container.querySelector(`.${styles.iconWrapper}`)).toHaveAttribute('data-open', 'false')
  })

  it('does not open when the dropdown is disabled', () => {
    const { items } = createItems()
    const { container } = renderWithProviders(<CrmActionDropdown disabled items={items} />)

    fireEvent.click(getTrigger(container))

    expect(screen.queryByText('Edit faculty')).not.toBeInTheDocument()
    expect(container.querySelector(`.${styles.iconWrapper}`)).toHaveAttribute('data-open', 'false')
  })
})
