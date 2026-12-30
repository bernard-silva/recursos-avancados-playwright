import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test.describe('Trabalhando com arquivos', () => {
  test('faz upload de um arquivo', async ({ page }, testInfo) => {
    const arquivo = testInfo.outputPath('relatorio.txt');
    fs.writeFileSync(arquivo, 'conteúdo de teste');

    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.locator('#file-upload').setInputFiles(arquivo);
    await page.locator('#file-submit').click();

    await expect(page.locator('#uploaded-files')).toHaveText('relatorio.txt');
  });

  test('faz download de um arquivo', async ({ page }, testInfo) => {
    await page.goto('https://the-internet.herokuapp.com/download');

    const downloadPromise = page.waitForEvent('download');
    await page.locator('#content a').first().click();
    const download = await downloadPromise;

    const destino = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(destino);

    expect(fs.existsSync(destino)).toBeTruthy();
    expect(path.basename(destino)).toBe(download.suggestedFilename());
  });
});
