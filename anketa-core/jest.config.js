module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: { '^.+\\.tsx?$': 'ts-jest', '^.+\\.jsx?$': 'babel-jest' },
  transformIgnorePatterns: ['<rootDir>/node_modules/(?!(remark))/'],
  testRegex: 'src/.*\\.(test|spec)?\\.(js|ts|tsx)$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  modulePathIgnorePatterns: ['dist/', 'node_modules'],
  coveragePathIgnorePatterns: ['dist/'],
  collectCoverage: true,
  verbose: true
}
