import { test, expect } from '@playwright/test';

test.describe('Geolocalização', () => {
  test.use({
    geolocation: { latitude: -23.5505, longitude: -46.6333 }, // São Paulo
    permissions: ['geolocation'],
  });

  test('retorna a posição simulada', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');

    const posicao = await page.evaluate(
      () =>
        new Promise<{ lat: number; lng: number }>((resolve) =>
          navigator.geolocation.getCurrentPosition((p) =>
            resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
          ),
        ),
    );

    expect(posicao).toEqual({ lat: -23.5505, lng: -46.6333 });
  });
});

test.describe('Clock', () => {
  test('controla a data e o tempo da página', async ({ page }) => {
    await page.clock.install({ time: new Date('2025-12-24T23:59:55') });

    await page.setContent(`
      <p id="relogio"></p>
      <script>
        setInterval(() => {
          document.getElementById('relogio').textContent = new Date().toLocaleString('pt-BR');
        }, 1000);
      </script>
    `);

    await page.clock.runFor(2000);
    await expect(page.locator('#relogio')).toContainText('24/12/2025');

    await page.clock.runFor(10000);
    await expect(page.locator('#relogio')).toContainText('25/12/2025');
  });
});
