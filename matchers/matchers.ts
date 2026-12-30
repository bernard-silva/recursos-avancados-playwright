import { expect as baseExpect, Locator } from '@playwright/test';

// Matcher customizado: valida se todos os preços da lista seguem o formato $0.00
export const expect = baseExpect.extend({
  async toTerPrecosValidos(locator: Locator) {
    const textos = await locator.allTextContents();
    const invalidos = textos.filter((t) => !/^\$\d+\.\d{2}$/.test(t.trim()));
    const pass = textos.length > 0 && invalidos.length === 0;

    return {
      pass,
      name: 'toTerPrecosValidos',
      message: () =>
        pass
          ? 'Esperava encontrar preços fora do formato, mas todos são válidos'
          : `Preços inválidos encontrados: ${JSON.stringify(invalidos)}`,
    };
  },
});
