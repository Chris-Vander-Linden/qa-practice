const { test, expect } = require('@playwright/test');

test('sorts the displayed rows by score in both directions', async ({ page }) => {
  await page.goto('/');

  const button = page.getByRole('button', { name: 'Sort by score' });
  const cells = page.locator('#score-rows td');

  await button.click();
  await expect(cells).toHaveText(['Cal', '1', 'Ada', '2', 'Beth', '10']);

  await button.click();
  await expect(cells).toHaveText(['Beth', '10', 'Ada', '2', 'Cal', '1']);
});
