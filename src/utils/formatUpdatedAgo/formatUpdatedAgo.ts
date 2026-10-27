const minute = 60_000
const hour = 60 * minute
const day = 24 * hour

/** Formats elapsed time using whole units; months are approximated as 30 days. */
export function formatUpdatedAgo(updatedAt: string | number | Date, now: number = Date.now()): string {
  let updatedDate: Date
  if (updatedAt instanceof Date) {
    updatedDate = updatedAt
  } else {
    updatedDate = new Date(updatedAt)
  }

  const updatedTime = updatedDate.getTime()
  if (!Number.isFinite(updatedTime) || !Number.isFinite(now)) {
    return 'Update time unavailable'
  }

  const elapsedMilliseconds = now - updatedTime
  if (elapsedMilliseconds < minute) {
    return 'Updated just now'
  }

  const minutesAgo = Math.floor(elapsedMilliseconds / minute)
  const hoursAgo = Math.floor(elapsedMilliseconds / hour)
  const daysAgo = Math.floor(elapsedMilliseconds / day)
  const weeksAgo = Math.floor(daysAgo / 7)
  const monthsAgo = Math.floor(daysAgo / 30)

  if (monthsAgo >= 1) {
    return formatTimeAgo(monthsAgo, 'month')
  }
  if (weeksAgo >= 1) {
    return formatTimeAgo(weeksAgo, 'week')
  }
  if (daysAgo >= 1) {
    return formatTimeAgo(daysAgo, 'day')
  }
  if (hoursAgo >= 1) {
    return formatTimeAgo(hoursAgo, 'hour')
  }

  return formatTimeAgo(minutesAgo, 'minute')
}

function formatTimeAgo(count: number, unit: string): string {
  if (count === 1) {
    return `Updated 1 ${unit} ago`
  }

  return `Updated ${count} ${unit}s ago`
}
