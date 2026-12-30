import { test, expect } from '@playwright/test';

test('abre e valida uma nova aba', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const novaAbaPromise = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const novaAba = await novaAbaPromise;

  await expect(novaAba.locator('h3')).toHaveText('New Window');
  expect(context.pages()).toHaveLength(2);

  await novaAba.close();
  await expect(page.locator('h3')).toHaveText('Opening a new window');
});
