import ProductsPage from '../../support/pages/products/products.page';

describe('Detalhes do produto', () => {
  beforeEach(() => {
    cy.fixture('cart').as('product');
    cy.loginSession();
    cy.aliasNetworkCartFlow();

    cy.get('@product').then(({ tenantId }) => {
      ProductsPage.visitStore(tenantId);
    });
    cy.waitCartFlowReady();
  });

  
  it('Deve acessar os detalhes do produto', () => {
    cy.get('@product').then(({ categoryId, productName, productId }) => {
          ProductsPage.goToCategory(categoryId);
          ProductsPage.goToProductDetailsByName(productName, productId)
    });
  })
});
