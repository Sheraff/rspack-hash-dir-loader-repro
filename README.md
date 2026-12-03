# Rspack: project path containing `#`

The project lives under `C#/`. Rspack 2.3.6, webpack 5.113.0 for comparison.

```sh
npm install
```

## 1. A rule loader with `options` can't be resolved

`C#/options/config.mjs` uses a loader from the same `C#/` folder, with `options`.

```sh
npm run options          # Rspack: Can't resolve loader '.../C??ruleSet[1].rules[0].use[0]#/options/loader.cjs'
npm run options:webpack  # webpack: builds
```

Without `options`, Rspack builds too.

## 2. A request built from `this.resource` can't be resolved

`resource-loader.cjs` calls `this.importModule('!!' + this.resource)`, as `CssExtractRspackPlugin` does.

```sh
npm run resource          # Rspack: Module not found: Can't resolve '.../C\u200b#/resource/src/value.js'
npm run resource:webpack  # webpack: builds
```

Upstream issue: https://github.com/web-infra-dev/rspack/issues/17066
