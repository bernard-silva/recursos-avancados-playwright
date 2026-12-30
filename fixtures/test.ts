import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProdutosPage } from '../pages/ProdutosPage';

type Paginas = {
  loginPage: LoginPage;
  produtosPage: ProdutosPage;
};

// Fixtures entregam as páginas prontas para cada teste
export const test = base.extend<Paginas>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  produtosPage: async ({ page }, use) => {
    await use(new ProdutosPage(page));
  },
});

export { expect } from '../matchers/matchers';
