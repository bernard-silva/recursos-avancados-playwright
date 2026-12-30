import { Page, Locator } from '@playwright/test';

export class ProdutosPage {
  readonly titulo: Locator;
  readonly precos: Locator;
  readonly carrinho: Locator;

  constructor(private readonly page: Page) {
    this.titulo = page.locator('[data-test="title"]');
    this.precos = page.locator('[data-test="inventory-item-price"]');
    this.carrinho = page.locator('[data-test="shopping-cart-badge"]');
  }

  async abrir() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  async adicionarAoCarrinho(nomeProduto: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: nomeProduto })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }
}
