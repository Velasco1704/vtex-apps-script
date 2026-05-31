import type { ParamsContext, RecorderState, ServiceContext } from '@vtex/api'
import { method, Service } from '@vtex/api'

import { Clients } from './clients'
import { status as statusResolver } from './resolvers/queries/status'
import { echo } from './resolvers/mutations/echo'
import { status as statusRoute } from './middlewares/status'
import { validate } from './middlewares/validate'

const TIMEOUT_MS = 5 * 1000

declare global {
  // Global Context type so handlers and resolvers don't re-write
  // ServiceContext<Clients> everywhere.
  type Context = ServiceContext<Clients>
}

// A service defines its clients, GraphQL resolvers and REST routes.
export default new Service<Clients, RecorderState, ParamsContext>({
  clients: {
    implementation: Clients,
    options: {
      default: {
        timeout: TIMEOUT_MS,
      },
    },
  },
  graphql: {
    resolvers: {
      Query: {
        status: statusResolver,
      },
      Mutation: {
        echo,
      },
    },
  },
  routes: {
    status: method({
      GET: [validate, statusRoute],
    }),
  },
})
