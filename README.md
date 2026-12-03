# Rspack: project path containing `#`

Rspack 2.3.6. The project lives under `C#/`; the `#` is the trigger.

```sh
npm install
npm run repro    # Rspack
npm run webpack  # webpack 5.113.0, same cases
```

Each case builds `C#/src/index.js` with one rule on `value.js` and prints `OK <options the loader saw>` or the first error.

- Cases 2–3: a rule `loader` under `C#/` with `options` (object or string) can't be resolved.
- Case 5: a loader that passes `this.resource` back into a request (here `importModule`) can't resolve it.

```
rspack 2.3.6
  loader under C#/, no options               OK {}
  loader under C#/, options { a: 1 }         ERROR "× Can't resolve loader '<repo>/C??ruleSet[1].rules[0].use[0]#/options-loader.cjs' in '<repo>/C#'"
  loader under C#/, options 'a=1'            ERROR "× Can't resolve loader '<repo>/C?a=1#/options-loader.cjs' in '<repo>/C#'"
  importModule('!!' + this.resourcePath)     OK
  importModule('!!' + this.resource)         ERROR "× Module not found: Can't resolve '<repo>/C\u200b#/src/value.js' in '<repo>/C#/src'"
webpack 5.113.0
  loader under C#/, no options               OK {}
  loader under C#/, options { a: 1 }         OK {"a":1}
  loader under C#/, options 'a=1'            OK {"a":"1"}
  importModule('!!' + this.resourcePath)     OK
  importModule('!!' + this.resource)         OK
```

Upstream issue: https://github.com/web-infra-dev/rspack/issues/17066
