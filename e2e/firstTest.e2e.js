const { device, expect, element, by } = require('detox');


describe('First E2E Test', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  afterAll(async () => {
    //await device.sendUserInteraction({type: 'shake'});
    await device.terminateApp();
  });

  it('should show welcome screen with screenshot', async () => {
    await expect(element(by.text('Welcome to React Native'))).toBeVisible();
    await device.takeScreenshot('welcome-screen');
  });

  it('should capture full welcome screen', async () => {
    await device.takeScreenshot('full-welcome-view');
  });

  it('should find a button', async () => {
    await expect(element(by.text('Hello World'))).toBeVisible();
    await device.takeScreenshot('react-native-button');
  });
});
