/* eslint-disable jest/no-mocks-import */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { status } from '../../middlewares/status'
import { mockContext } from '../../__mocks__/context.mock'

describe('status REST middleware', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should set the response body from the client and call next', async () => {
    mockContext.clients.status.getStatus.mockResolvedValueOnce('200 OK')

    const ctx = {
      ...mockContext,
      vtex: { ...mockContext.vtex, route: { params: { code: '200' } } },
    } as any

    const next = jest.fn()

    await status(ctx, next)

    expect(ctx.status).toBe(200)
    expect(ctx.body).toEqual({ code: 200, description: '200 OK' })
    expect(mockContext.clients.status.getStatus).toHaveBeenCalledWith(200)
    expect(next).toHaveBeenCalled()
  })
})
