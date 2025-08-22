import ProductsPage from '../../support/pages/products/products.page';
import FavoritesPage from '../../support/pages/products/favorites.page';

describe('Favoritos: adicionar e remover', () => {
  beforeEach(() => {
    cy.fixture('cart').as('fav');
    cy.loginSession();
    cy.aliasNetworkCartFlow();
    cy.aliasFavoritesApi(); 

    cy.get('@fav').then(({ tenantId }) => {
      ProductsPage.visitStore(tenantId);
    });
    cy.waitCartFlowReady();
  });

  it('Deve adicionar um produto aos favoritos', () => {
    cy.get('@fav').then(({ categoryId, productName }) => {
      ProductsPage.goToCategory(categoryId);
  
      cy.getProductIdByName(productName).then(() => {
        FavoritesPage.toggle(productName);
      });
    });
  });

  it('Deve remover um produto dos favoritos', () => {
    cy.get('@fav').then(({ categoryId, productName }) => {
      ProductsPage.goToCategory(categoryId);
  
      cy.getProductIdByName(productName).then(() => {
        FavoritesPage.toggle(productName);  
      });
    });
  });
  
});
