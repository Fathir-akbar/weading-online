import { useMemo } from 'react'

export function useGuestName(fallback = 'Tamu Undangan') {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const to = params.get('to')?.replace(/\+/g, ' ').trim()
    const bb = params.get('bb')?.replace(/\+/g, ' ').trim()
    // ?bb=ud adalah mode undangan, bukan nama tamu.
    const raw = to || (bb && bb !== 'ud' ? bb : '')
    if (!raw) return fallback
    return raw.slice(0, 80)
  }, [fallback])
}
