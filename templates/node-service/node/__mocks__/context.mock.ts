/* eslint-disable @typescript-eslint/no-explicit-any */
// Shared fake Context for unit tests: clients are jest mocks, so resolvers
// and middlewares can run without touching the network.
const mockContextInternal = {
  clients: {
    status: {
      getStatus: jest.fn<Promise<string>, [code: number]>(),
    },
  },
  vtex: {
    logger: {
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
      debug: jest.fn(),
    },
    route: {
      params: {} as Record<string, string>,
    },
  },
  status: 200,
  body: {},
}

export const mockContext = (mockContextInternal as unknown) as Context &
  typeof mockContextInternal
