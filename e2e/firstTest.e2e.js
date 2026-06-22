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

  it('should show welcome screen', async () => {
    await expect(element(by.text('Welcome to React Native!'))).toBeVisible();
  });

  it('should find a button', async () => {
    await expect(element(by.text('React Native'))).toBeVisible();
  });
});
