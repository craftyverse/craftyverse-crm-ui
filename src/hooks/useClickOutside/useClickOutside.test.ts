import { useClickOutside } from '@/hooks/useClickOutside/useClickOutside'
import { createEvent, fireEvent, renderHook } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

const createElementRef = () => ({ current: document.createElement('div') })

describe('useClickOutside', () => {
  it('calls the callback with the outside pointer event by default', () => {
    const ref = createElementRef()
    const onClickOutside = vi.fn()
    renderHook(() => useClickOutside(ref, onClickOutside))
    const event = createEvent.pointerDown(document.body)

    fireEvent(document.body, event)

    expect(onClickOutside).toHaveBeenCalledExactlyOnceWith(event)
  })

  it('ignores the referenced element and its descendants', () => {
    const ref = createElementRef()
    const child = document.createElement('span')
    ref.current.append(child)
    const onClickOutside = vi.fn()
    renderHook(() => useClickOutside(ref, onClickOutside))

    // Dispatch through document so the listener receives these inside targets.
    document.body.append(ref.current)
    try {
      fireEvent.pointerDown(ref.current)
      fireEvent.pointerDown(child)
      expect(onClickOutside).not.toHaveBeenCalled()
    } finally {
      ref.current.remove()
    }
  })

  it('only listens while enabled', () => {
    const ref = createElementRef()
    const onClickOutside = vi.fn()
    const { rerender } = renderHook(({ enabled }) => useClickOutside(ref, onClickOutside, enabled), {
      initialProps: { enabled: false },
    })

    fireEvent.pointerDown(document.body)
    expect(onClickOutside).not.toHaveBeenCalled()

    rerender({ enabled: true })
    fireEvent.pointerDown(document.body)
    expect(onClickOutside).toHaveBeenCalledOnce()

    rerender({ enabled: false })
    fireEvent.pointerDown(document.body)
    expect(onClickOutside).toHaveBeenCalledOnce()
  })

  it('uses the latest callback after rerendering', () => {
    const ref = createElementRef()
    const previousCallback = vi.fn()
    const nextCallback = vi.fn()
    const { rerender } = renderHook(({ callback }) => useClickOutside(ref, callback), {
      initialProps: { callback: previousCallback },
    })

    rerender({ callback: nextCallback })
    fireEvent.pointerDown(document.body)

    expect(previousCallback).not.toHaveBeenCalled()
    expect(nextCallback).toHaveBeenCalledOnce()
  })

  it('removes the listener on unmount', () => {
    const ref = createElementRef()
    const onClickOutside = vi.fn()
    const { unmount } = renderHook(() => useClickOutside(ref, onClickOutside))

    unmount()
    fireEvent.pointerDown(document.body)

    expect(onClickOutside).not.toHaveBeenCalled()
  })

  it('ignores events when the ref has no element', () => {
    const ref = createRef<HTMLDivElement>()
    const onClickOutside = vi.fn()
    renderHook(() => useClickOutside(ref, onClickOutside))

    fireEvent.pointerDown(document.body)

    expect(onClickOutside).not.toHaveBeenCalled()
  })

  it('ignores event targets that are not DOM nodes', () => {
    const ref = createElementRef()
    const onClickOutside = vi.fn()
    renderHook(() => useClickOutside(ref, onClickOutside))
    const event = createEvent.pointerDown(document)
    Object.defineProperty(event, 'target', { value: window })

    fireEvent(document, event)

    expect(onClickOutside).not.toHaveBeenCalled()
  })
})
