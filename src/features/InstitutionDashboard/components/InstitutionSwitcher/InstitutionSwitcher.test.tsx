import { InstitutionSwitcher } from '@/features/InstitutionDashboard/components/InstitutionSwitcher/InstitutionSwitcher'
import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcher/InstitutionSwitcher.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { skipToken } from '@reduxjs/toolkit/query'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { retrieveQuery, listQuery } = vi.hoisted(() => ({ retrieveQuery: vi.fn(), listQuery: vi.fn() }))
vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
  useRetrieveInstitutionQuery: retrieveQuery,
  useListInstitutionQuery: listQuery,
}))
const institution = {
  id: 'sydney',
  name: 'Sydney University',
  type: 'university',
  logoAssetId: '/sydney.svg',
  location: { city: 'Sydney', state: 'NSW' },
  status: 'active',
}

describe('InstitutionSwitcher', () => {
  beforeEach(() => {
    retrieveQuery.mockReset().mockReturnValue({ currentData: institution })
    listQuery.mockReset().mockReturnValue({ data: { data: [] } })
  })

  it('loads and displays the selected institution with the dropdown initially closed', () => {
    const { container } = renderWithProviders(<InstitutionSwitcher institutionId='sydney' />)
    expect(retrieveQuery).toHaveBeenCalledWith({ institutionId: 'sydney' })
    expect(screen.getByRole('img', { name: 'Sydney University logo' })).toHaveAttribute('src', '/sydney.svg')
    expect(screen.getByText('University')).toBeInTheDocument()
    expect(screen.getByText('Sydney, NSW')).toBeInTheDocument()
    expect(screen.queryByText('CURRENT INSTITUTION')).not.toBeInTheDocument()
    expect(container.querySelector(`.${styles.chevron}`)).toHaveAttribute('data-open', 'false')
    expect(listQuery).not.toHaveBeenCalled()
  })

  it('toggles the dropdown and closes only for outside pointer events', async () => {
    const { container } = renderWithProviders(<InstitutionSwitcher institutionId='sydney' />)
    const trigger = container.querySelector(`.${styles.container}`)!
    fireEvent.click(trigger)
    expect(screen.getByText('CURRENT INSTITUTION')).toBeInTheDocument()
    expect(screen.getAllByText('Sydney University')).toHaveLength(2)
    expect(container.querySelector(`.${styles.chevron}`)).toHaveAttribute('data-open', 'true')
    fireEvent.pointerDown(screen.getByText('CURRENT INSTITUTION'))
    expect(screen.getByText('CURRENT INSTITUTION')).toBeInTheDocument()
    fireEvent.click(trigger)
    await waitFor(() => expect(screen.queryByText('CURRENT INSTITUTION')).not.toBeInTheDocument())
    fireEvent.click(trigger)
    expect(screen.getByText('CURRENT INSTITUTION')).toBeInTheDocument()
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByText('CURRENT INSTITUTION')).not.toBeInTheDocument())
    expect(container.querySelector(`.${styles.chevron}`)).toHaveAttribute('data-open', 'false')
  })

  it('skips retrieval without an ID and tolerates opening while data is unavailable', () => {
    retrieveQuery.mockReturnValue({})
    const { container } = renderWithProviders(<InstitutionSwitcher institutionId='' />)
    expect(retrieveQuery).toHaveBeenCalledWith(skipToken)
    fireEvent.click(container.querySelector(`.${styles.container}`)!)
    expect(screen.getByText('Unknown')).toBeInTheDocument()
    expect(screen.queryByLabelText('Active institution')).not.toBeInTheDocument()
  })

  it('replaces institution details when the selected ID changes', () => {
    const { rerender } = renderWithProviders(<InstitutionSwitcher institutionId='sydney' />)
    retrieveQuery.mockReturnValue({
      currentData: { ...institution, id: 'melbourne', name: 'Melbourne School', type: '' },
    })
    rerender(<InstitutionSwitcher institutionId='melbourne' />)
    expect(retrieveQuery).toHaveBeenLastCalledWith({ institutionId: 'melbourne' })
    expect(screen.getByText('Melbourne School')).toBeInTheDocument()
    expect(screen.queryByText('Sydney University')).not.toBeInTheDocument()
  })
})
