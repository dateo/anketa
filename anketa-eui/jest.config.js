module.exports = {
    transform: { '^.+\\.ts?$': 'ts-jest' },
    testEnvironment: 'node',
    testRegex: 'src/.*\\.(test|spec)?\\.(js|ts|tsx)$',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    modulePathIgnorePatterns: [ "dist/"],
    coveragePathIgnorePatterns : [ "dist/"],
    collectCoverage: true,
    verbose: true,
};