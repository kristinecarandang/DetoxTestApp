describe('First E2E Test', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  afterAll(async () => {
    await device.sendUserInteraction({type: 'shake'});
  });

  it('should show welcome screen with screenshot', async () => {
    await expect(element(by.text('Welcome to React Native!'))).toBeVisible();
    await device.takeScreenshot('welcome-screen');
  });

  it('should capture full welcome screen', async () => {
    await device.takeScreenshot('full-welcome-view');
  });

  it('should find a button', async () => {
    await expect(element(by.text('React Native'))).toBeVisible();
    await device.takeScreenshot('react-native-button');
  });
});
