import { useMemo } from 'react'

import { formatGreeting } from '../utils'

export function useGreeting(name: string) {
  return useMemo(() => formatGreeting(name), [name])
}
