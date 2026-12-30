import { test, expect } from '../fixtures/test';
import usuarios from '../data/usuarios.json';

test.describe('Login com POM, fixtures e massa de dados', () => {
  for (const massa of usuarios) {
    test(`login com ${massa.cenario}`, async ({ loginPage, produtosPage, page }) => {
      await loginPage.abrir();
      await loginPage.entrar(massa.usuario, massa.senha);

      if (massa.esperado === 'sucesso') {
        await expect(page).toHaveURL(/inventory/);
        await expect(produtosPage.titulo).toHaveText('Products');
      } else {
        await expect(loginPage.mensagemErro).toContainText(massa.esperado);
      }
    });
  }
});
