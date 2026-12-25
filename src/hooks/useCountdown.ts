import { useEffect, useState } from 'react'

export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function diff(target: number): Countdown {
  const total = target - Date.now()
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
    isPast: false,
  }
}

export function useCountdown(isoDate: string): Countdown {
  const target = new Date(isoDate).getTime()
  const [value, setValue] = useState(() => diff(target))

  useEffect(() => {
    setValue(diff(target))
    const id = setInterval(() => setValue(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return value
}
