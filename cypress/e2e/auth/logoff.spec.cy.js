import ProductsPage from '../../support/pages/products/products.page';
import LogoffPage from '../../support/pages/auth/logoff.page';

describe('Logoff', () => {
  beforeEach(() => {
    cy.fixture('cart').as('cart');
    cy.loginSession();
    cy.aliasNetworkCartFlow();

    cy.get('@cart').then(({ tenantId }) => {
      ProductsPage.visitStore(tenantId);
    });
  });

  it('Deve fazer logoff do ecommerce', () => {
    LogoffPage.logout();
    
  });
});
