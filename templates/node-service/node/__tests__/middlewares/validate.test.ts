/* eslint-disable jest/no-mocks-import */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { validate } from '../../middlewares/validate'
import { mockContext } from '../../__mocks__/context.mock'

describe('validate REST middleware', () => {
  it('should call next when the code param is numeric', async () => {
    const ctx = {
      ...mockContext,
      vtex: { ...mockContext.vtex, route: { params: { code: '200' } } },
    } as any

    const next = jest.fn()

    await validate(ctx, next)

    expect(next).toHaveBeenCalled()
  })

  it('should respond 400 and not call next when the code is not a number', async () => {
    const ctx = {
      ...mockContext,
      vtex: { ...mockContext.vtex, route: { params: { code: 'abc' } } },
    } as any

    const next = jest.fn()

    await validate(ctx, next)

    expect(ctx.status).toBe(400)
    expect(ctx.body).toEqual({
      error: 'The "code" route param must be a number',
    })
    expect(next).not.toHaveBeenCalled()
  })
})
