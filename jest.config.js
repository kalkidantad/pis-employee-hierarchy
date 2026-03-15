// jest.config.js
const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],  // ← Loads jest-dom matchers
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  // Why: this repo also contains a NestJS backend in /backend.
  // Frontend Jest (next/jest) cannot parse Nest decorators, so we exclude it here.
  // Run backend tests with: `cd backend && npm test`
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.next/', '<rootDir>/backend/'],
};

module.exports = createJestConfig(customJestConfig);