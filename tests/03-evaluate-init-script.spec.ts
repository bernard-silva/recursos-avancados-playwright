import { test, expect } from '@playwright/test';

const URL = 'https://demo.playwright.dev/todomvc';

test.describe('Evaluate, AddInitScript e alteração de DOM', () => {
  test('addInitScript popula o localStorage antes da página carregar', async ({ page }) => {
    await page.addInitScript(() => {
      const tarefas = [
        { title: 'Estudar Playwright', completed: false, id: '1' },
        { title: 'Revisar testes', completed: true, id: '2' },
      ];
      window.localStorage.setItem('react-todos', JSON.stringify(tarefas));
    });

    await page.goto(URL);
    await expect(page.getByTestId('todo-title')).toHaveText(['Estudar Playwright', 'Revisar testes']);
  });

  test('evaluate lê dados direto do navegador', async ({ page }) => {
    await page.goto(URL);
    await page.getByPlaceholder('What needs to be done?').fill('Tarefa via evaluate');
    await page.getByPlaceholder('What needs to be done?').press('Enter');

    const salvas = await page.evaluate(() => JSON.parse(localStorage.getItem('react-todos') || '[]'));
    expect(salvas[0].title).toBe('Tarefa via evaluate');
  });

  test('altera o DOM para simular um cenário', async ({ page }) => {
    await page.goto(URL);
    await page.locator('h1').evaluate((el) => (el.textContent = 'minhas tarefas'));

    await expect(page.locator('h1')).toHaveText('minhas tarefas');
  });
});
