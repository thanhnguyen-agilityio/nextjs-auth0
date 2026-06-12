import reactLibraryConfig from '@tooling/jest-config/react-library';

export default {
  ...reactLibraryConfig,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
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
  collectCoverageFrom: [
    'src/components/**/*.tsx',
    '!src/components/**/__tests__/**',
    '!src/components/**/index.ts',
  ],
};
