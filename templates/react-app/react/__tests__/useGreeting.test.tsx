import { renderHook } from '@vtex/test-tools/react'

import { useGreeting } from '../hooks/useGreeting'
import * as format from '../utils/format'

jest.mock('../utils/format')

describe('useGreeting', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return the formatted greeting', () => {
    ;(format.formatGreeting as jest.Mock).mockReturnValue('Hello, Daniel!')

    const { result } = renderHook(() => useGreeting('Daniel'))

    expect(result.current).toBe('Hello, Daniel!')
    expect(format.formatGreeting).toHaveBeenCalledWith('Daniel')
  })

  it('should memoize the result for the same name', () => {
    ;(format.formatGreeting as jest.Mock).mockReturnValue('Hello, Daniel!')

    const { result, rerender } = renderHook(({ name }) => useGreeting(name), {
      initialProps: { name: 'Daniel' },
    })

    rerender({ name: 'Daniel' })

    expect(result.current).toBe('Hello, Daniel!')
    expect(format.formatGreeting).toHaveBeenCalledTimes(1)
  })
})
