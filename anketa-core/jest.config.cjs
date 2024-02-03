module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  transform: { 
    '^src/(.*?/)*.+\\.(j|t)sx?$': 'ts-jest',
    '^node_modules/remark/.+\\.tsx?$': 'ts-jest',
    '^node_modules/unified/.+\\.tsx?$': 'ts-jest'
  },
  transformIgnorePatterns: [
    '^node_modules/(?!remark/.*)',
    '^node_modules/(?!unified/.*)'
  ],
  testRegex: 'src/.*\\.(test|spec)?\\.(js|ts|tsx)$',
  moduleDirectories: ['node_modules', '<rootDir>'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  modulePathIgnorePatterns: ['dist/', 'node_modules'],
  coveragePathIgnorePatterns: ['dist/'],
  collectCoverage: true,
  verbose: true,
  setupFilesAfterEnv: [
    "<rootDir>/src/test/setup-test.ts"
  ]
}

