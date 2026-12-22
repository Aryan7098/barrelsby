// Used by babel-jest to transform ESM-only dependencies (yargs 18 and its deps) to CommonJS for Jest.
module.exports = {
  sourceType: 'unambiguous',
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
  plugins: [['babel-plugin-transform-import-meta', { module: 'ES6' }]],
};
