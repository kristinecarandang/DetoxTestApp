module.exports = {
  testEnvironment: 'detox/runners/jest/testEnvironment',
  globalSetup: 'detox/runners/jest/globalSetup',
  globalTeardown: 'detox/runners/jest/globalTeardown',
  reporters: ['detox/runners/jest/reporter'],
  testTimeout: 120000,
  verbose: true,
  // Since we removed rootDir, Jest naturally knows <rootDir> means the e2e folder
  testMatch: ['<rootDir>/**/*.e2e.js'], 
  setupFilesAfterEnv: ['<rootDir>/setup.js'] // Make sure e2e/setup.js exists!
};