/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
module.exports = {
  maxWorkers: 4,
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    '^.+\\.m?js$': 'babel-jest',
  },
  // yargs 18 and several of its dependencies are ESM-only; transform them to CommonJS.
  transformIgnorePatterns: [
    '/node_modules/(?!(yargs|yargs-parser|cliui|y18n|escalade|string-width|strip-ansi|ansi-regex|ansi-styles|wrap-ansi|emoji-regex|get-east-asian-width)/)',
  ],
  rootDir: './',
  testMatch: ["<rootDir>/src/**/*.test.ts"],
  collectCoverage: true,
  collectCoverageFrom: [
      "src/**/*.ts",
      "!src/**/*.d.ts"
  ],
  coverageReporters: [
      "json",
      "text-summary",
      "html",
  ]
};