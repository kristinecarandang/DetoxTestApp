module.exports = {
  apps: {
    'ios.debug': {
      type: 'ios.app',
      binaryPath: 'ios/build/Build/Products/Release-iphonesimulator/DetoxTestApp.app',
      build: 'xcodebuild -workspace ios/DetoxTestApp.xcworkspace -scheme DetoxTestApp -configuration Release -sdk iphonesimulator -destination generic/platform=iOS\\ Simulator -derivedDataPath ios/build'
    },
    'ios.release': {
      type: 'ios.app',
      binaryPath: 'ios/build/Build/Products/Release-iphonesimulator/DetoxTestApp.app',
      build: 'xcodebuild -workspace ios/DetoxTestApp.xcworkspace -scheme DetoxTestApp -configuration Release -sdk iphonesimulator -destination generic/platform=iOS\\ Simulator -derivedDataPath ios/build'
    },
  },
  devices: {
    simulator: {
      type: 'ios.simulator',
      device: {
        type: 'iPhone 15',
      },
    },
  },
  configurations: {
    'ios.sim.debug': {
      app: 'ios.debug',
      device: 'simulator',
    },
    'ios.sim.release': {
      app: 'ios.release',
      device: 'simulator',
    },
  },
  testRunner: {
    args: {
      '$0': 'jest', // <-- Make sure this key is here!
      config: 'e2e/jest.config.js',
    },
  },
};
