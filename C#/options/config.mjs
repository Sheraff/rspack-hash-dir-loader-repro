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
        use: [
          {
            // this loader's path contains `C#/`
            loader: path.join(import.meta.dirname, 'loader.cjs'),
            options: { greeting: 'hello' },
          },
        ],
      },
    ],
  },
}
