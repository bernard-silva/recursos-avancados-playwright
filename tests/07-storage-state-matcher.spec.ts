import { test, expect } from '../fixtures/test';

// Reaproveita a sessão salva no auth.setup.ts: entra direto, sem login
test.use({ storageState: '.auth/usuario.json' });

test.describe('Sessão salva, cookies e matcher customizado', () => {
  test('acessa produtos já autenticado', async ({ produtosPage, context }) => {
    await produtosPage.abrir();
    await expect(produtosPage.titulo).toHaveText('Products');

    const cookies = await context.cookies();
    expect(cookies.find((c) => c.name === 'session-username')?.value).toBe('standard_user');
  });

  test('todos os preços estão no formato correto', async ({ produtosPage }) => {
    await produtosPage.abrir();
    await expect(produtosPage.precos).toTerPrecosValidos();
  });

  test('adiciona produto ao carrinho', async ({ produtosPage }) => {
    await produtosPage.abrir();
    await produtosPage.adicionarAoCarrinho('Sauce Labs Backpack');
    await expect(produtosPage.carrinho).toHaveText('1');
  });
});
