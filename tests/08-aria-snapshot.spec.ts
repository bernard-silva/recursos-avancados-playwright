import { test, expect } from '@playwright/test';

test('estrutura acessível da tela de login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await expect(page.locator('form')).toMatchAriaSnapshot(`
    - textbox "Username"
    - textbox "Password"
    - button "Login"
  `);
});
