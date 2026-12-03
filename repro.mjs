// node repro.mjs rspack|webpack
// Builds C#/src/index.js with one rule on value.js per case and prints OK or the first error.
import fs from 'node:fs'
import path from 'node:path'

const bundlerName = process.argv[2] ?? 'rspack'
const bundler = bundlerName === 'webpack' ? (await import('webpack')).default : (await import('@rspack/core')).rspack

const project = path.resolve('C#') // the `#` is the trigger
const optionsLoader = path.join(project, 'options-loader.cjs')
const importModuleLoader = path.resolve('loaders/import-module-loader.cjs')

const cases = {
  'loader under C#/, no options': { loader: optionsLoader },
  'loader under C#/, options { a: 1 }': { loader: optionsLoader, options: { a: 1 } },
  "loader under C#/, options 'a=1'": { loader: optionsLoader, options: 'a=1' },
  "importModule('!!' + this.resourcePath)": { loader: importModuleLoader, options: { field: 'resourcePath' } },
  "importModule('!!' + this.resource)": { loader: importModuleLoader, options: { field: 'resource' } },
}

function build(use) {
  const compiler = bundler({
    mode: 'development', devtool: false, context: project, entry: './src/index.js',
    output: { path: path.resolve('dist') },
    module: { rules: [{ test: /value\.js$/, use: [use] }] },
  })
  return new Promise((resolve) => compiler.run((error, stats) => compiler.close(() => resolve(error ?? stats))))
}

const ZWSP = String.fromCharCode(0x200b) // Rspack's escape for a literal `#`, printed visibly below
const visible = (text) => JSON.stringify(text.trim()).replaceAll(ZWSP, '\\u200b')

// The options options-loader.cjs saw, read back from the output.
const optionsSeen = () => fs.readFileSync('dist/main.js', 'utf8').match(/const options = (\{.*?\})/)?.[1] ?? ''

function firstError(result) {
  if (result instanceof Error) return result.message
  if (!result.hasErrors()) return null
  return result.toJson({ all: false, errors: true }).errors[0].message.split('\n').find((line) => line.trim())
}

console.log(bundlerName, (await import(bundlerName === 'webpack' ? 'webpack/package.json' : '@rspack/core/package.json', { with: { type: 'json' } })).default.version)
for (const [name, use] of Object.entries(cases)) {
  const error = firstError(await build(use))
  console.log(`  ${name.padEnd(42)} ${error ? `ERROR ${visible(error)}` : `OK ${optionsSeen()}`}`)
}
