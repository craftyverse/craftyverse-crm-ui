import { formatUpdatedAgo } from '@/utils/formatUpdatedAgo/formatUpdatedAgo'
import { describe, expect, it, vi } from 'vitest'

const now = Date.parse('2026-10-27T12:00:00Z')
const minute = 60_000
const day = 24 * 60 * minute

describe('formatUpdatedAgo', () => {
  it.each([
    [0, 'Updated just now'],
    [minute - 1, 'Updated just now'],
    [minute, 'Updated 1 minute ago'],
    [5 * minute, 'Updated 5 minutes ago'],
    [60 * minute, 'Updated 1 hour ago'],
    [125 * minute, 'Updated 2 hours ago'],
    [day, 'Updated 1 day ago'],
    [3 * day, 'Updated 3 days ago'],
    [7 * day, 'Updated 1 week ago'],
    [29 * day, 'Updated 4 weeks ago'],
    [30 * day, 'Updated 1 month ago'],
    [90 * day, 'Updated 3 months ago'],
    [-day, 'Updated just now'],
  ])('formats an elapsed duration of %s milliseconds', (elapsed, expected) => {
    expect(formatUpdatedAgo(now - elapsed, now)).toBe(expected)
  })

  it('accepts ISO strings and Date objects', () => {
    const date = new Date(now - day)
    expect(formatUpdatedAgo(date.toISOString(), now)).toBe('Updated 1 day ago')
    expect(formatUpdatedAgo(date, now)).toBe('Updated 1 day ago')
  })

  it('uses the current time by default', () => {
    const clock = vi.spyOn(Date, 'now').mockReturnValue(now)
    try {
      expect(formatUpdatedAgo(now - minute)).toBe('Updated 1 minute ago')
    } finally {
      clock.mockRestore()
    }
  })

  it.each(['invalid', '', new Date(Number.NaN), Number.NaN])('handles invalid timestamp %s', (value) => {
    expect(formatUpdatedAgo(value, now)).toBe('Update time unavailable')
  })
})
