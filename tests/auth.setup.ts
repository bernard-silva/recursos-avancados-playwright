import { test as setup, expect } from '@playwright/test';

// Faz login uma única vez e salva a sessão (cookies + localStorage)
setup('salvar sessão do usuário padrão', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: '.auth/usuario.json' });
});
