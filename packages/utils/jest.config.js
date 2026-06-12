import nodeConfig from '@tooling/jest-config/node';

export default {
  ...nodeConfig,
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.test.json',
        useESM: true,
        diagnostics: false,
      },
    ],
  },
  collectCoverageFrom: ['src/**/*.ts', '!src/index.ts', '!src/__tests__/**'],
};
