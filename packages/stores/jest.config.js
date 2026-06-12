import reactLibraryConfig from '@tooling/jest-config/react-library';

export default {
  ...reactLibraryConfig,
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
