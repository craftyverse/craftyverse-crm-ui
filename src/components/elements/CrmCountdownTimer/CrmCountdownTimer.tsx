import React, { useEffect, useRef, useState } from 'react'

interface CrmCountdownTimerProps {
  durationMs: number
  autoStart: boolean
  onComplete?: () => void
  className?: string
}

const formatRemainingTime = (ms: number) => {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export const CrmCountdownTimer: React.FC<CrmCountdownTimerProps> = ({
  durationMs,
  autoStart,
  onComplete,
  className,
}) => {
  const [currentTime, setCurrentTime] = useState<number>(() => Date.now())
  const [endAt, setEndAt] = useState<number | undefined>(() => (autoStart ? Date.now() + durationMs : undefined))
  const [hasCompleted, setHasCompleted] = useState(false)

  const hasCompletedRef = useRef(false)

  const remainingMs = hasCompleted ? 0 : endAt === undefined ? durationMs : Math.max(0, endAt - currentTime)

  useEffect(() => {
    if (endAt === undefined) {
      return
    }

    const intervalId = window.setInterval(() => {
      const nextNow = Date.now()

      setCurrentTime(nextNow)

      if (nextNow >= endAt) {
        setEndAt(undefined)

        if (!hasCompletedRef.current) {
          hasCompletedRef.current = true
          setHasCompleted(true)
          onComplete?.()
        }
      }
    }, 250)

    return () => window.clearInterval(intervalId)
  }, [endAt, onComplete])

  return <span className={className}>{formatRemainingTime(remainingMs)}</span>
}
