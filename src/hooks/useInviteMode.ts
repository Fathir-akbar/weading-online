import { useMemo } from 'react'

/** ?bb=ud → "Kami Mengundang", selain itu → "Kami Meminta Doa". */
export function useInviteMode() {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('bb') === 'ud' ? 'invite' : 'pray'
  }, [])
}
