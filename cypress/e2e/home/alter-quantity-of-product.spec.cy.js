import ProductsPage from '../../support/pages/products/products.page';

describe('Alterar quantidade do produto', () => {
  beforeEach(() => {

    cy.fixture('cart').as('cart');

    cy.loginSession();
    cy.aliasNetworkCartFlow();

    cy.get('@cart').then(({ tenantId }) => {
      ProductsPage.visitStore(tenantId);
    });

    cy.waitCartFlowReady();
  });

  it('Deve aumentar e diminuir a quantidade do produto no carrosel', () => {
    cy.get('@cart').then(({ categoryId, productName }) => {
      ProductsPage.goToCategory(categoryId);
      ProductsPage.adjustQuantityByName(productName, 3, 2);
    });
    
  });
});
