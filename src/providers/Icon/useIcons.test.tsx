import { useIcons } from '@/providers/Icon/useIcons'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('useIcons', () => {
  it('throws when used outside IconProvider', () => {
    const Orphan = () => {
      useIcons()
      return null
    }

    expect(() => render(<Orphan />)).toThrow('useIcons must be used within IconProvider')
  })
})
