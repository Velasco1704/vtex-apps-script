import { echo } from '../../resolvers/mutations/echo'

describe('echo mutation resolver', () => {
  it('should format the provided message', async () => {
    const result = await echo(null, { message: 'hello' })

    expect(result).toEqual({ message: 'Echo: hello' })
  })

  it('should handle an empty message', async () => {
    const result = await echo(null, { message: '   ' })

    expect(result).toEqual({ message: 'Empty message' })
  })
})
