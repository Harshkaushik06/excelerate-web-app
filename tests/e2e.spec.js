const { test, expect } = require('@playwright/test');

const mockData = {
  count: 2,
  entries: [
    {
      API: 'Cat Facts',
      Description: 'Random cat facts and info',
      Link: 'https://cat-fact.herokuapp.com',
    },
    {
      API: 'Example API',
      Description: 'A sample API entry used for tests',
      Link: 'https://example.com',
    },
  ],
};

test('search displays results (mocked)', async ({ page }) => {
  // Intercept both the direct public API and the local proxy endpoint
  const fulfillMock = (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockData),
    });

  await page.route('https://api.publicapis.org/entries*', fulfillMock);
  await page.route('**/api/entries*', fulfillMock);

  await page.goto('http://127.0.0.1:8000');

  await page.fill('#searchInput', 'cat');
  await page.click('#searchButton');

  const items = page.locator('.results-container .results-item');
  await expect(items).toHaveCount(2);
  await expect(page.locator('.results-container')).toContainText('Cat Facts');
});
