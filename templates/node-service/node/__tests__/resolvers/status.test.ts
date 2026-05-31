/* eslint-disable jest/no-mocks-import */
import { status } from '../../resolvers/queries/status'
import { mockContext } from '../../__mocks__/context.mock'

describe('status query resolver', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return the code and description from the client', async () => {
    mockContext.clients.status.getStatus.mockResolvedValueOnce('200 OK')

    const result = await status(null, { code: 200 }, mockContext)

    expect(result).toEqual({ code: 200, description: '200 OK' })
    expect(mockContext.clients.status.getStatus).toHaveBeenCalledWith(200)
  })

  it('should throw and log when the client fails', async () => {
    mockContext.clients.status.getStatus.mockRejectedValueOnce(
      new Error('network down')
    )

    await expect(status(null, { code: 500 }, mockContext)).rejects.toThrow(
      'Failed to fetch status'
    )
    expect(mockContext.vtex.logger.error).toHaveBeenCalled()
  })
})
