import { Routes } from './utils/routes';
import LoginPage from './pages/login/login.page';

// --- Sessão de login
Cypress.Commands.add('loginSession', () => {
  cy.session(
    'usuario-logado',
    () => {
      LoginPage.doLogin(); // mantém seu fluxo existente
      cy.window().then((win) => {
        const token = win.localStorage.getItem('@Vendas360App:token');
        expect(token, 'auth token').to.be.a('string').and.not.be.empty;
      });
    },
    { cacheAcrossSpecs: true }
  );
});

// --- Intercepts de carrinho/produtos
Cypress.Commands.add('aliasNetworkCartFlow', () => {
  cy.intercept('GET', Routes.cart('EmOrcamento')).as('getCart');
  cy.intercept('POST', Routes.addItem).as('addItem');
  cy.intercept('GET', Routes.products).as('getProducts');
});

Cypress.Commands.add('waitCartFlowReady', () => {
  cy.wait('@getProducts').its('response.statusCode').should('eq', 200);
  cy.wait('@getCart').its('response.statusCode').should('eq', 200);
});

// --- Intercepts de favoritos (validação por requisição real)
Cypress.Commands.add('aliasFavoritesApi', () => {
  cy.intercept('POST', Routes.favoritesAdd).as('favAdd');
  cy.intercept('DELETE', Routes.favoritesRemove).as('favRemove');
});

// --- Helpers de auth + IDs
Cypress.Commands.add('getAuth', () => {
  return cy.window().then((win) => {
    const token = win.localStorage.getItem('@Vendas360App:token');
    const raw = win.localStorage.getItem('@Vendas360App:customer_data');
    const customer = raw ? JSON.parse(raw) : null;
    const customerId = customer?.id || customer?._id || customer?.customerId;
    expect(token, 'auth token').to.be.a('string').and.not.be.empty;
    expect(customerId, 'customerId').to.be.a('string').and.not.be.empty;
    return { token, customerId };
  });
});

Cypress.Commands.add('getProductIdByName', (productName) => {
  return cy.contains('a', productName, { timeout: 20000 })
    .invoke('attr', 'href')
    .then((href) => {
      const match = href?.match(/product\/([^/?#]+)/i);
      expect(match && match[1], `productId para "${productName}"`).to.be.a('string').and.not.be.empty;
      return match[1];
    });
});


