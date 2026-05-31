# {{APP_TITLE}}

{{APP_DESCRIPTION}}

A VTEX IO **node service** exposing both a REST route and a GraphQL API.

## Structure

```
graphql/
└── schema.graphql            # GraphQL types, Query and Mutation
node/
├── index.ts                  # Service: clients + graphql resolvers + REST routes
├── service.json              # REST routes config
├── clients/                  # outbound clients (REST)
│   ├── index.ts
│   └── status.ts             # ExternalClient example
├── resolvers/
│   ├── queries/status.ts     # GraphQL query (uses a client)
│   └── mutations/echo.ts     # GraphQL mutation (uses a util)
├── middlewares/              # REST route handlers
│   ├── status.ts
│   └── validate.ts
├── utils/format.ts           # pure util
├── __mocks__/context.mock.ts # fake Context for tests
└── __tests__/                # resolver / middleware / util tests
```

## Setup

```bash
cd node
yarn install
```

## Testing

Unit tests run with [`@vtex/test-tools`](https://github.com/vtex/test-tools) (Jest).

```bash
cd node
yarn test
yarn test --coverage
```

Conventions:

- **Resolvers and middlewares** receive the VTEX `Context`. Tests import the
  shared `mockContext` from `node/__mocks__/context.mock.ts`, where every client
  method is a `jest.fn()` — no network calls.
- Use `mockContext.clients.<client>.<method>.mockResolvedValueOnce(...)` to set
  responses, then assert on the resolver return value or on `ctx.status`/`ctx.body`.
- **Utils** are tested as pure functions.

## Linking

```bash
vtex login {{VENDOR}}
vtex use <workspace>
vtex link
```
