import path from 'node:path'

export default {
  mode: 'development',
  context: import.meta.dirname,
  entry: './src/index.js',
  output: { path: path.join(import.meta.dirname, 'dist') },
  module: {
    rules: [
      {
        test: /value\.js$/,
        // this loader lives outside `C#/`, so the loader path itself is fine
        use: [path.resolve(import.meta.dirname, '../../resource-loader.cjs')],
      },
    ],
  },
}
