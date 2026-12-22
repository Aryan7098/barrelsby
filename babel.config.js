// Used by Jest (babel-jest) to transform ESM-only dependencies such as yargs into CommonJS.
module.exports = {
  sourceType: 'unambiguous',
  plugins: ['babel-plugin-transform-import-meta', '@babel/plugin-transform-modules-commonjs'],
};
