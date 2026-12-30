import { test, expect } from '@playwright/test';

const URL = 'https://demo.playwright.dev/api-mocking';

test.describe('Interceptação de requisições', () => {
  test('substitui a resposta da API por um mock', async ({ page }) => {
    await page.route('*/**/api/v1/fruits', (route) =>
      route.fulfill({ json: [{ name: 'Jabuticaba', id: 1 }] }),
    );

    await page.goto(URL);
    await expect(page.getByText('Jabuticaba')).toBeVisible();
  });

  test('modifica a resposta real da API', async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async (route) => {
      const resposta = await route.fetch();
      const frutas = await resposta.json();
      frutas.push({ name: 'Cupuaçu', id: 999 });
      await route.fulfill({ response: resposta, json: frutas });
    });

    await page.goto(URL);
    await expect(page.getByText('Cupuaçu')).toBeVisible();
    await expect(page.getByText('Strawberry')).toBeVisible();
  });

  test('bloqueia imagens para acelerar o carregamento', async ({ page }) => {
    await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

    await page.goto('https://www.saucedemo.com/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
