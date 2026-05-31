# {{APP_TITLE}}

{{APP_DESCRIPTION}}

## Setup

```bash
cd react
yarn install
```

## Testing

Unit tests run with [`@vtex/test-tools`](https://github.com/vtex/test-tools) (Jest + Testing Library under the hood).

```bash
cd react
yarn test            # run all tests
yarn test --watch    # watch mode
yarn test --coverage # coverage report
```

Test layout:

```
react/__tests__/
├── {{COMPONENT_NAME}}.test.tsx   # entry component (the one in interfaces.json)
├── HelloWorld.test.tsx           # child component test
├── useGreeting.test.tsx          # hook test
└── format.test.ts                # util test
```

Conventions:

- Components are tested with `render` from `@vtex/test-tools/react`; query by CSS handle (`container.querySelector('.handle')`) or by text.
- Hooks are tested with `renderHook`, mocking their dependencies (`jest.mock('../utils/...')`).
- Utils are tested as pure functions.
- VTEX apps are mocked under `react/__mocks__` (e.g. `vtex.css-handles`, `vtex.render-runtime`).

## Linking

```bash
vtex login {{VENDOR}}
vtex use <workspace>
vtex link
```
