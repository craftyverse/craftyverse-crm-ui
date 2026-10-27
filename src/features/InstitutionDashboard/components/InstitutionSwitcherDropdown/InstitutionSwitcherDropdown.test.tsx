import { InstitutionSwitcherDropdown } from '@/features/InstitutionDashboard/components/InstitutionSwitcherDropdown/InstitutionSwitcherDropdown'
import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcherDropdown/InstitutionSwitcherDropdown.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor, within } from '@/test'
import { useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { listQuery, reducedMotion } = vi.hoisted(() => ({ listQuery: vi.fn(), reducedMotion: vi.fn() }))
vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
  useListInstitutionQuery: listQuery,
}))
vi.mock('framer-motion', async (importOriginal) => ({
  ...(await importOriginal<typeof import('framer-motion')>()),
  useReducedMotion: reducedMotion,
}))

const current = {
  id: 'current',
  name: 'Sydney University',
  logo: '/sydney.svg',
  type: 'university',
  city: 'Sydney',
  state: 'NSW',
  status: 'active' as const,
}
const other = {
  id: 'campus/north ?#',
  name: 'Melbourne School',
  type: 'school',
  location: { city: 'Melbourne', state: 'VIC' },
  status: 'pending_review',
  facultyCount: 2,
}
const CurrentPath = () => <output aria-label='Current path'>{useLocation().pathname}</output>
const renderDropdown = (fields = current) =>
  renderWithProviders(
    <>
      <InstitutionSwitcherDropdown fields={fields} />
      <CurrentPath />
    </>,
  )

describe('InstitutionSwitcherDropdown', () => {
  beforeEach(() => {
    reducedMotion.mockReset().mockReturnValue(false)
    listQuery.mockReset().mockReturnValue({
      data: { data: [{ ...current, location: { city: current.city, state: current.state } }, other] },
    })
  })

  it('shows the current institution once, requests four institutions and excludes it from switch options', () => {
    const { container } = renderDropdown()
    expect(listQuery).toHaveBeenCalledWith({ pageSize: 4 })
    expect(screen.getAllByText(current.name)).toHaveLength(1)
    const activeSection = within(container.querySelector(`.${styles.activeInstitutionSection}`)! as HTMLElement)
    expect(activeSection.getByRole('img', { name: '' })).toHaveAttribute('src', current.logo)
    expect(activeSection.getByText('University')).toBeInTheDocument()
    expect(activeSection.getByText('Sydney, NSW')).toBeInTheDocument()
    expect(activeSection.getByLabelText('Active institution')).toBeInTheDocument()
    const options = within(container.querySelector(`.${styles.institutionListSection}`)! as HTMLElement)
    expect(options.queryByText(current.name)).not.toBeInTheDocument()
    expect(options.getByText(other.name)).toBeInTheDocument()
    expect(options.getByText('PENDING REVIEW')).toBeInTheDocument()
    expect(options.queryByLabelText('Active institution')).not.toBeInTheDocument()
  })

  it('switches to the clicked institution with its ID safely encoded', () => {
    renderDropdown()
    fireEvent.click(screen.getByText(other.name))
    expect(screen.getByLabelText('Current path').textContent).toBe(`/${encodeURIComponent(other.id)}`)
  })

  it.each([
    ['Create Institution', '/institution-onboarding/details'],
    ['Manage Institutions', '/institutions'],
  ])('navigates from the %s card', (label, path) => {
    renderDropdown()
    fireEvent.click(screen.getByText(label))
    expect(screen.getByLabelText('Current path').textContent).toBe(path)
  })

  it.each([{ isLoading: true }, { isError: true }, { data: { data: [] } }])(
    'keeps the actions available without selectable institutions: %j',
    (result) => {
      listQuery.mockReturnValue(result)
      const { container } = renderWithProviders(<InstitutionSwitcherDropdown fields={{}} />)
      expect(screen.getByText('Unknown')).toBeInTheDocument()
      expect(screen.queryByLabelText('Active institution')).not.toBeInTheDocument()
      expect(screen.getByText('Create Institution')).toBeInTheDocument()
      expect(screen.getByText('Manage Institutions')).toBeInTheDocument()
      expect(container.querySelector(`.${styles.institutionListSection}`)?.children).toHaveLength(1)
    },
  )

  it.each([false, true])('opens with reduced motion set to %s', async (reduce) => {
    reducedMotion.mockReturnValue(reduce)
    const { container } = renderDropdown()
    await waitFor(() =>
      expect(container.querySelector(`.${styles.dropdown}`)).toHaveStyle({ opacity: '1', pointerEvents: 'auto' }),
    )
  })
})
