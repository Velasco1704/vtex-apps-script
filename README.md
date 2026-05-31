# scripts

Personal toolbox for scaffolding projects. Holds the generator CLI and the
project templates it copies from.

## create-vtex-app

Interactive generator for VTEX apps. Pick a template, answer a few prompts and
it copies the template into a new folder, replacing the placeholders.

### Run with npx (recommended)

Straight from the GitHub repo, no install, no clone:

```bash
npx github:Velasco1704/vtex-apps-script
```

Or, if you publish the package to npm:

```bash
npx create-vtex-app
```

### Run locally

```bash
node create-vtex-app.js
# or, after `chmod +x create-vtex-app.js`
./create-vtex-app.js
```

### Non-interactive

Any prompt can be pre-filled with a flag (works with `npx` too):

```bash
npx github:Velasco1704/vtex-apps-script \
  --template react-app \
  --vendor myvendor \
  --name my-app \
  --title "My App" \
  --description "My VTEX app" \
  --dir ./my-app \
  --install
```

- `--yes` accepts all defaults (and skips installing dependencies).
- `--install` / `--no-install` answers the "install dependencies?" prompt
  up front. When installing, deps are installed in **both** the project root
  and the `react/` builder.

## Templates

```
templates/
├── react-app/      VTEX React app (react builder) with unit-test setup baked in
└── node-service/   VTEX node service (REST + GraphQL) with unit-test setup baked in
```

### react-app

Minimal VTEX React app following the official structure, plus a ready-to-copy
unit-testing setup based on [`@vtex/test-tools`](https://github.com/vtex/test-tools):

- `react/jest.config.js` + `react/jest.setup.js` (suppresses noisy React warnings)
- `react/__mocks__/` mocks for VTEX apps (`vtex.css-handles`, `vtex.render-runtime`)
- Example tests for a component, a hook and a util in `react/__tests__/`

### node-service

Minimal VTEX node service exposing **both REST and GraphQL**, with the testing
setup baked in:

- `node/index.ts` wires clients, GraphQL resolvers and REST routes in one `Service`
- `graphql/schema.graphql` — a `status` query and an `echo` mutation
- REST route `GET /_v/app/status/:code` (`node/service.json` + `node/middlewares/`)
- `node/clients/` — outbound REST client (`ExternalClient`)
- `node/__mocks__/context.mock.ts` — fake `Context` with `jest.fn()` clients
- Example tests for resolvers, middlewares and a util in `node/__tests__/`

The generator installs dependencies in whichever builder folders exist
(`react/` and/or `node/`).

Placeholders replaced by the generator (in file contents **and** file names):

| Token                | Meaning                          |
| -------------------- | -------------------------------- |
| `{{VENDOR}}`         | VTEX account / vendor            |
| `{{APP_NAME}}`       | App name (kebab-case)            |
| `{{COMPONENT_NAME}}` | Main React component (PascalCase)|
| `{{APP_TITLE}}`      | Human-readable title             |
| `{{APP_DESCRIPTION}}`| Short description                |

## Adding a new template

1. Create a folder under `templates/<name>/`.
2. Use the tokens above anywhere you need them — in file contents or in file/dir names.
3. Name any ignore file `gitignore` / `npmignore` (no leading dot). npm strips
   `.gitignore` from published packages, so the generator restores the dot on
   copy. Every other dotfile (`.eslintrc`, `.prettierrc`, …) is safe as-is.
4. That's it. The generator auto-discovers every folder in `templates/`.
