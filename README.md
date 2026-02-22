# Teste Automation Exercise — Automação de Testes

Projeto de automação de testes end-to-end e de API construído com **Cypress** e **Cucumber (BDD)**, utilizando JavaScript. Os testes cobrem fluxos críticos do site [Automation Exercise](https://www.automationexercise.com) e validação de endpoint da API do Trello.

---

## Tecnologias

| Tecnologia | Versão |
|---|---|
| Node.js | 18+ (recomendado) |
| Cypress | ^14.5.4 |
| @badeball/cypress-cucumber-preprocessor | ^23.0.0 |
| @bahmutov/cypress-esbuild-preprocessor | ^2.2.8 |

---

## Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── web/                  # Cenários BDD de interface web
│   │   ├── login.feature
│   │   ├── search.feature
│   │   ├── cart.feature
│   │   └── checkout.feature
│   └── api/                  # Cenários BDD de API
│       └── trello.feature
│
├── pages/                    # Page Objects (seletores e ações por página)
│   ├── login.page.js
│   ├── search.page.js
│   ├── cart.page.js
│   └── checkout.page.js
│
├── step_definitions/         # Implementação dos steps Gherkin
│   ├── web/
│   │   ├── login.steps.js
│   │   ├── search.steps.js
│   │   ├── cart.steps.js
│   │   └── checkout.steps.js
│   └── api/
│       └── trello.steps.js
│
├── fixtures/                 # Dados de teste estáticos
│   └── users.json
│
└── support/
    ├── e2e.js                # Configurações globais (ex: uncaught:exception)
    └── commands.js           # Comandos customizados do Cypress
```

---

## Instalação

Requisito: **Node.js 18 ou superior**.

```bash
npm install
```

---

## Como Executar os Testes

### Modo interativo (interface gráfica)

```bash
npm run cy:open
```

Selecione **E2E Testing**, escolha o navegador e clique no arquivo `.feature` desejado.

### Modo headless (linha de comando)

```bash
npm run cy:run
```

### Executar um arquivo específico

```bash
npx cypress run --spec "cypress/e2e/web/cart.feature"
npx cypress run --spec "cypress/e2e/api/trello.feature"
```

---

## Cobertura de Testes

### Web — [automationexercise.com](https://www.automationexercise.com)

| Feature | Cenários |
|---|---|
| Login | Login com credenciais válidas · Login com credenciais inválidas |
| Search | Busca por produto com validação de nome e preço · Busca sem resultados |
| Cart | Adicionar produto ao carrinho e validar nome e preço unitário (3 produtos) |
| Checkout | Fluxo completo: adicionar produtos → validar carrinho → checkout → endereço → pagamento → confirmação do pedido |

### API — Trello

| Feature | Cenários |
|---|---|
| Trello Action API | GET na action endpoint · Validação do status 200 · Validação do campo `data.list.name` não vazio |

---

## Decisões de Design

### Page Object Model
Centraliza seletores e ações por página, evitando duplicação nos steps e facilitando manutenção quando a interface muda.

### BDD com Cucumber
Os cenários em Gherkin servem como documentação viva do comportamento esperado, legível tanto por desenvolvedores quanto por stakeholders não técnicos.

### Por que o valor total do carrinho não é validado
A conta de teste utilizada é compartilhada. Isso significa que outros testes ou execuções anteriores podem ter deixado itens no carrinho, tornando o valor total imprevisível. Por isso, apenas a **presença do produto** e o **preço unitário** de cada item são validados — informações que independem do estado acumulado do carrinho.

---

## Observações

- **Site sob teste:** [https://www.automationexercise.com](https://www.automationexercise.com)
- **Conta de teste:** definida em `cypress/fixtures/users.json` (`validUser`)
- **Exceções da aplicação:** o site contém scripts de anúncios de terceiros que lançam erros de runtime; o handler `Cypress.on('uncaught:exception', () => false)` em `support/e2e.js` impede que esses erros externos falhem os testes
