describe('My Test', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  it('should work', async () => {
    await expect(element(by.text('Welcome'))).toBeVisible();
  });
});