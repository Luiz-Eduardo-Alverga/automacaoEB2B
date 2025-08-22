import ProductsPage from '../../support/pages/products/products.page';

describe('Página da categorias', () => {
  beforeEach(() => {
    cy.fixture('cart').as('product');
    cy.loginSession();
    cy.aliasNetworkCartFlow();

    cy.get('@product').then(({ tenantId }) => {
      ProductsPage.visitStore(tenantId);
    });
    cy.waitCartFlowReady();
  });

  
  it('Deve acessar a página de categorias', () => {
    cy.get('@product').then(({ categoryId, tenantId }) => {
          ProductsPage.goToCategoryPage(categoryId, tenantId)
    });
  })
});
