# Playwright Avançado

Projeto de estudo com recursos avançados do Playwright em TypeScript, aplicados em sites públicos de demonstração.

![Relatório de execução](docs/relatorio.png)

## O que o projeto cobre

| Arquivo | Recurso |
|---|---|
| `01-intercepcao.spec.ts` | Interceptação de requisições: mock, alteração de resposta e bloqueio de imagens |
| `02-geolocalizacao-clock.spec.ts` | Geolocalização simulada e controle de data/hora com `clock` |
| `03-evaluate-init-script.spec.ts` | `evaluate`, `addInitScript` e alteração de DOM |
| `04-arquivos.spec.ts` | Upload e download de arquivos |
| `05-abas.spec.ts` | Trabalho com novas abas |
| `06-pom-fixtures-data-driven.spec.ts` | Page Object Model, fixtures e testes guiados por massa de dados (JSON) |
| `07-storage-state-matcher.spec.ts` | Sessão salva (`storageState`), cookies e matcher customizado |
| `08-aria-snapshot.spec.ts` | Validação da estrutura acessível com `toMatchAriaSnapshot` |

## Estrutura

```
pages/       Page Objects (Login e Produtos)
fixtures/    Fixtures que entregam as páginas prontas para o teste
matchers/    Matcher customizado (toTerPrecosValidos)
data/        Massa de dados para o login
tests/       Specs e o setup de autenticação
docs/        Imagem do relatório de execução
```

## Tecnologias

- Node.js 20+
- Google Chrome instalado
- Playwright Test
- TypeScript

## Como instalar e executar

```bash
npm install
npm test
```

Outros comandos:

```bash
npm run test:headed   # executa com o navegador visível
npm run report        # abre o relatório HTML
```

Os testes usam o Chrome já instalado na máquina. Para usar o Chromium do Playwright:

```bash
npx playwright install chromium
PW_CHANNEL=chromium npm test
```

No PowerShell:

```powershell
npx playwright install chromium
$env:PW_CHANNEL='chromium'; npm test
```

## Sites usados nos testes

Os testes dependem de internet e destes sites estarem no ar:

- https://www.saucedemo.com
- https://demo.playwright.dev
- https://the-internet.herokuapp.com
