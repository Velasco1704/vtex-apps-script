import { formatMessage } from '../../utils/format'

describe('formatMessage', () => {
  it('should prefix the message', () => {
    expect(formatMessage('hello')).toBe('Echo: hello')
  })

  it('should trim surrounding spaces', () => {
    expect(formatMessage('  hello  ')).toBe('Echo: hello')
  })

  it('should return a default for an empty string', () => {
    expect(formatMessage('')).toBe('Empty message')
  })

  it('should return a default for whitespace only', () => {
    expect(formatMessage('   ')).toBe('Empty message')
  })
})
