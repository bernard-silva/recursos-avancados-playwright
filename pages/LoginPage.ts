import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly usuario: Locator;
  readonly senha: Locator;
  readonly botaoEntrar: Locator;
  readonly mensagemErro: Locator;

  constructor(private readonly page: Page) {
    this.usuario = page.getByPlaceholder('Username');
    this.senha = page.getByPlaceholder('Password');
    this.botaoEntrar = page.getByRole('button', { name: 'Login' });
    this.mensagemErro = page.locator('[data-test="error"]');
  }

  async abrir() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async entrar(usuario: string, senha: string) {
    await this.usuario.fill(usuario);
    await this.senha.fill(senha);
    await this.botaoEntrar.click();
  }
}
