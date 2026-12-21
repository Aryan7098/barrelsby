'use strict';

// Kept as plain JavaScript on purpose: TypeScript compiling to CommonJS (as tsc and ts-jest do here)
// rewrites `import()` into `require()`, which cannot load ES-module-only packages such as yargs 18.
exports.importEsm = specifier => import(specifier);
