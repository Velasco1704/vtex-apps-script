import { formatGreeting } from '../utils/format'

describe('formatGreeting', () => {
  it('should greet a given name', () => {
    expect(formatGreeting('Daniel')).toBe('Hello, Daniel!')
  })

  it('should trim surrounding spaces', () => {
    expect(formatGreeting('  Daniel  ')).toBe('Hello, Daniel!')
  })

  it('should return a default greeting for an empty string', () => {
    expect(formatGreeting('')).toBe('Hello!')
  })

  it('should return a default greeting for whitespace only', () => {
    expect(formatGreeting('   ')).toBe('Hello!')
  })
})
