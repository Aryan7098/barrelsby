/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
module.exports = {
  maxWorkers: 4,
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'mjs', 'cjs', 'json', 'node'],
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    '^.+\\.m?js$': 'babel-jest',
  },
  // yargs (v18+) and several of its dependencies are published as ESM only.
  transformIgnorePatterns: [
    '/node_modules/(?!(yargs|yargs-parser|cliui|string-width|strip-ansi|ansi-regex|ansi-styles|wrap-ansi|emoji-regex|get-east-asian-width|y18n|escalade|get-caller-file)/)',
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