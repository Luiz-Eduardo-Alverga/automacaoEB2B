class ProductsPage {
    visitStore(storeId) {
      cy.visit(`/${storeId}`);
    }
  
    goToCategory(categoryId) {
      cy.get(`#category-${categoryId}`, { timeout: 20000 }).should('exist');
    }
  
    findProductCardByName(productName) {
      
      return cy.contains(productName, { timeout: 20000 })
        .should('be.visible')
        .scrollIntoView()
        .then(($el) => {
          const card = $el.closest('[data-cy=product-card], .product-card, .shadow, .rounded, div');
          return cy.wrap(card);
        });
    }
  
    addProductByName(productName) {
      this.findProductCardByName(productName).within(() => {
        cy.contains('Adicionar')
          .should('be.visible')
          .and('not.be.disabled')
          .click();
      });
    }
  }
  
  export default new ProductsPage();
  