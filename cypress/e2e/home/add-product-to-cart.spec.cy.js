import ProductsPage from '../../support/pages/products/products.page';

describe('Adicionar produto no carrinho', () => {
  beforeEach(() => {

    cy.fixture('cart').as('cart');

    cy.loginSession();
    cy.aliasNetworkCartFlow();

    cy.get('@cart').then(({ tenantId }) => {
      ProductsPage.visitStore(tenantId);
    });

    cy.waitCartFlowReady();
  });

  it('Deve adicionar um produto no carrinho', () => {
    cy.get('@cart').then(({ categoryId, productName }) => {
      ProductsPage.goToCategory(categoryId);
      ProductsPage.addProductByName(productName);
    });

    cy.wait('@addItem')
      .its('response.statusCode')
      .should('be.oneOf', [200, 201]);
  });
});
