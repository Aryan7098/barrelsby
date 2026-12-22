// Used by Jest (babel-jest) to transform ESM-only dependencies such as yargs into CommonJS.
module.exports = {
  sourceType: 'unambiguous',
  plugins: [
    // 'ES6' mode emits a top-level `import { pathToFileURL } from 'url'` instead of an inline
    // `require('url')`, which would clash with modules (e.g. yargs-parser) that declare
    // `const require = createRequire(import.meta.url)`.
    ['babel-plugin-transform-import-meta', { module: 'ES6' }],
    '@babel/plugin-transform-modules-commonjs',
  ],
};
