import { useIcons } from '@/providers/Icon/useIcons'
import { IconProvider } from '@/providers/Icon/IconProvider'
import { renderWithProviders, screen, waitFor } from '@/test'
import { afterEach, describe, expect, it, vi } from 'vitest'

const IconConsumer = () => {
  const { icons, isLoaded } = useIcons()

  if (!isLoaded) {
    return <div>loading</div>
  }

  return <div>{icons.x ? 'has-x' : 'missing-x'}</div>
}

describe('IconProvider', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('parses symbols from the sprite and exposes them to consumers', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () =>
          '<svg><symbol id="x" viewBox="0 0 24 24"><path d="M0 0" /></symbol><symbol id=""><path d="M1 1" /></symbol></svg>',
      }),
    )

    renderWithProviders(
      <IconProvider>
        <IconConsumer />
      </IconProvider>,
    )

    expect(screen.getByText('loading')).toBeInTheDocument()

    await waitFor(() => expect(screen.getByText('has-x')).toBeInTheDocument())
  })

  it('still finishes loading when the sprite request is not ok', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    )

    renderWithProviders(
      <IconProvider>
        <IconConsumer />
      </IconProvider>,
    )

    await waitFor(() => expect(screen.getByText('missing-x')).toBeInTheDocument())
  })

  it('still finishes loading when the sprite request fails', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')))

    renderWithProviders(
      <IconProvider>
        <IconConsumer />
      </IconProvider>,
    )

    await waitFor(() => expect(screen.getByText('missing-x')).toBeInTheDocument())
  })

  it('ignores a sprite response after unmount', async () => {
    let resolveFetch: (value: { ok: boolean; text: () => Promise<string> }) => void = () => undefined
    vi.stubGlobal(
      'fetch',
      vi.fn().mockReturnValue(
        new Promise((resolve) => {
          resolveFetch = resolve
        }),
      ),
    )

    const { unmount } = renderWithProviders(
      <IconProvider>
        <IconConsumer />
      </IconProvider>,
    )

    unmount()
    resolveFetch({
      ok: true,
      text: async () => '<svg><symbol id="x" viewBox="0 0 24 24"><path d="M0 0" /></symbol></svg>',
    })

    await Promise.resolve()
  })

  it('ignores a sprite failure after unmount', async () => {
    let rejectFetch: (reason?: unknown) => void = () => undefined
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    vi.stubGlobal(
      'fetch',
      vi.fn().mockReturnValue(
        new Promise((_resolve, reject) => {
          rejectFetch = reject
        }),
      ),
    )

    const { unmount } = renderWithProviders(
      <IconProvider>
        <IconConsumer />
      </IconProvider>,
    )

    unmount()
    rejectFetch(new Error('network'))

    await Promise.resolve()
  })
})
