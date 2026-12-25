import { useMemo } from 'react'

export function useGuestName(fallback = 'Tamu Undangan') {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const raw = params.get('to')?.replace(/\+/g, ' ').trim()
    if (!raw) return fallback
    return raw.slice(0, 80)
  }, [fallback])
}
