#!/usr/bin/env node

/**
 * create-vtex-app
 *
 * Scaffolds a new VTEX app from one of the templates in ./templates.
 * Zero dependencies: uses only Node built-ins so it runs anywhere Node does.
 *
 * Usage:
 *   node create-vtex-app.js
 *   ./create-vtex-app.js            (after chmod +x)
 *
 * Optional flags (skip the matching prompt):
 *   --template <name>   --vendor <vendor>   --name <app-name>
 *   --title <title>     --description <text> --dir <target-dir>
 *   --yes               accept all defaults without prompting
 */

const fs = require('fs')
const path = require('path')
const readline = require('readline')
const { execSync } = require('child_process')

const TEMPLATES_DIR = path.join(__dirname, 'templates')

const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
}

const c = (color, text) => `${colors[color]}${text}${colors.reset}`

// --- arg parsing -----------------------------------------------------------

function parseArgs(argv) {
  const args = {}

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i]

    if (token === '--yes' || token === '-y') {
      args.yes = true
      continue
    }

    if (token.startsWith('--')) {
      const key = token.slice(2)
      const next = argv[i + 1]

      if (next && !next.startsWith('--')) {
        args[key] = next
        i++
      } else {
        args[key] = true
      }
    }
  }

  return args
}

// --- string helpers --------------------------------------------------------

function toKebabCase(value) {
  return value
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function toPascalCase(value) {
  return toKebabCase(value)
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

function isValidAppName(value) {
  return /^[a-z][a-z0-9-]*$/.test(value)
}

// --- prompting -------------------------------------------------------------

function createPrompter({ autoAccept = false } = {}) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  const ask = (question) =>
    new Promise((resolve) => rl.question(question, resolve))

  return {
    async prompt(label, { defaultValue, validate, preset } = {}) {
      if (preset !== undefined && preset !== true) {
        return String(preset)
      }

      // In --yes mode, accept the default without prompting.
      if (autoAccept) {
        const value = defaultValue || ''
        const error = validate ? validate(value) : null

        if (error) {
          throw new Error(`${label}: ${error} (no value provided with --yes)`)
        }

        return value
      }

      while (true) {
        const hint = defaultValue ? c('dim', ` (${defaultValue})`) : ''
        const answer = (await ask(`${c('cyan', '?')} ${label}${hint}: `)).trim()
        const value = answer || defaultValue || ''

        if (validate) {
          const error = validate(value)

          if (error) {
            console.log(`  ${c('red', '✗')} ${error}`)
            continue
          }
        }

        return value
      }
    },
    async confirm(label, { defaultYes = true, preset } = {}) {
      if (preset !== undefined) {
        return Boolean(preset)
      }

      if (autoAccept) {
        return defaultYes
      }

      const hint = defaultYes ? '(Y/n)' : '(y/N)'
      const answer = (
        await ask(`${c('cyan', '?')} ${label} ${c('dim', hint)}: `)
      )
        .trim()
        .toLowerCase()

      if (!answer) {
        return defaultYes
      }

      return answer === 'y' || answer === 'yes'
    },
    close() {
      rl.close()
    },
  }
}

// --- template discovery ----------------------------------------------------

function listTemplates() {
  if (!fs.existsSync(TEMPLATES_DIR)) {
    return []
  }

  return fs
    .readdirSync(TEMPLATES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
}

// --- scaffolding -----------------------------------------------------------

function applyTokens(value, tokens) {
  return value.replace(/\{\{(\w+)\}\}/g, (match, key) =>
    key in tokens ? tokens[key] : match
  )
}

// npm drops `.gitignore` from published packages, so templates store it as
// `gitignore` (no dot) and we restore the dot on copy. Same trick CRA/Vite use.
const DOTFILE_RENAMES = {
  gitignore: '.gitignore',
  npmignore: '.npmignore',
}

function copyTemplate(srcDir, destDir, tokens) {
  fs.mkdirSync(destDir, { recursive: true })

  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name)
    const tokenized = applyTokens(entry.name, tokens)
    const destName = DOTFILE_RENAMES[tokenized] || tokenized
    const destPath = path.join(destDir, destName)

    if (entry.isDirectory()) {
      copyTemplate(srcPath, destPath, tokens)
    } else {
      const raw = fs.readFileSync(srcPath, 'utf8')
      fs.writeFileSync(destPath, applyTokens(raw, tokens))
    }
  }
}

// --- dependency install ----------------------------------------------------

function detectPackageManager() {
  try {
    execSync('yarn --version', { stdio: 'ignore' })
    return 'yarn'
  } catch (_) {
    return 'npm'
  }
}

function installDeps(pm, cwd, label) {
  console.log(`\n${c('dim', `Installing ${label} dependencies (${pm})...`)}`)
  execSync(`${pm} install`, { cwd, stdio: 'inherit' })
}

// --- main ------------------------------------------------------------------

async function main() {
  const args = parseArgs(process.argv.slice(2))

  console.log(c('bold', '\n🛠  create-vtex-app\n'))

  const templates = listTemplates()

  if (templates.length === 0) {
    console.log(c('red', `No templates found in ${TEMPLATES_DIR}`))
    process.exit(1)
  }

  const prompter = createPrompter({ autoAccept: Boolean(args.yes) })

  try {
    // Template selection
    let template = args.template

    if (!template) {
      if (templates.length === 1) {
        template = templates[0]
        console.log(`${c('cyan', '?')} Template: ${c('green', template)}`)
      } else {
        console.log('Available templates:')
        templates.forEach((name, i) =>
          console.log(`  ${c('yellow', String(i + 1))}. ${name}`)
        )
        const choice = await prompter.prompt('Choose a template (number)', {
          defaultValue: '1',
          validate: (v) => {
            const n = Number(v)
            return n >= 1 && n <= templates.length
              ? null
              : `Enter a number between 1 and ${templates.length}`
          },
        })
        template = templates[Number(choice) - 1]
      }
    }

    if (!templates.includes(template)) {
      console.log(c('red', `Template "${template}" does not exist.`))
      process.exit(1)
    }

    // App metadata
    const vendor = await prompter.prompt('Vendor (VTEX account)', {
      preset: args.vendor,
      validate: (v) => (v ? null : 'Vendor is required'),
    })

    const appName = await prompter.prompt(
      'App name (kebab-case - example: app-name)',
      {
        preset: args.name,
        defaultValue: args.yes ? 'my-vtex-app' : undefined,
        validate: (v) => {
          if (!v) return 'App name is required'
          if (!isValidAppName(v)) {
            return 'Use lowercase letters, numbers and dashes (must start with a letter)'
          }
          return null
        },
      }
    )

    // Derived automatically from the app name; not prompted.
    const componentName = toPascalCase(appName)

    const title = await prompter.prompt('Title', {
      preset: args.title,
      defaultValue: componentName,
    })

    const description = await prompter.prompt('Description', {
      preset: args.description,
      defaultValue: `${title} VTEX app`,
    })

    const defaultDir = appName
    const targetDir = await prompter.prompt('Target directory', {
      preset: args.dir,
      defaultValue: defaultDir,
    })

    const destPath = path.resolve(process.cwd(), targetDir)

    if (fs.existsSync(destPath) && fs.readdirSync(destPath).length > 0) {
      console.log(
        c('red', `\n✗ Directory "${destPath}" already exists and is not empty.`)
      )
      process.exit(1)
    }

    const tokens = {
      VENDOR: vendor,
      APP_NAME: appName,
      COMPONENT_NAME: componentName,
      APP_TITLE: title,
      APP_DESCRIPTION: description,
    }

    console.log(`\n${c('dim', 'Creating project...')}`)
    copyTemplate(path.join(TEMPLATES_DIR, template), destPath, tokens)

    console.log(`\n${c('green', '✔ Done!')} Created ${c('bold', appName)} at ${c('cyan', destPath)}`)

    // Builder folders with their own package.json (e.g. react/, node/).
    const builders = ['node', 'react'].filter((builder) =>
      fs.existsSync(path.join(destPath, builder, 'package.json'))
    )

    const buildersLabel = builders.length ? ` + ${builders.join(', ')}` : ''

    // Optionally install dependencies (root + each builder).
    const installPreset =
      args.install === true
        ? true
        : args['no-install'] === true
        ? false
        : args.yes
        ? false
        : undefined

    const wantsInstall = await prompter.confirm(
      `Install dependencies now (root${buildersLabel})?`,
      { defaultYes: true, preset: installPreset }
    )

    if (wantsInstall) {
      const pm = detectPackageManager()
      installDeps(pm, destPath, 'root')
      for (const builder of builders) {
        installDeps(pm, path.join(destPath, builder), builder)
      }
      console.log(`\n${c('green', '✔ Dependencies installed.')}`)
    }

    console.log('\nNext steps:')
    console.log(c('dim', `  cd ${targetDir}`))
    if (!wantsInstall) {
      console.log(c('dim', '  yarn install            # root'))
      for (const builder of builders) {
        console.log(c('dim', `  cd ${builder} && yarn install`))
      }
    }
    const testBuilder = builders[0] || 'react'
    console.log(
      c('dim', `  cd ${testBuilder} && yarn test   # run the unit tests`)
    )
    console.log(c('dim', '  vtex link               # link the app to your workspace'))
    console.log('')
  } finally {
    prompter.close()
  }
}

main().catch((error) => {
  console.error(c('red', `\n✗ ${error.message}`))
  process.exit(1)
})
