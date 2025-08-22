class ProductsPage {
    visitStore(tenantId) {
      cy.visit(`/${tenantId}`);
    }
  
    goToCategory(categoryId) {
      cy.get(`#category-${categoryId}`, { timeout: 20000 }).should('exist');
    }

    goToCategoryPage( categoryId, tenantId) {
      
      cy.intercept(
        'GET',
        `**/${tenantId}/category/${categoryId}**`
      ).as('getCategoryPage');
    
      cy.get(`#category-${categoryId}`, { timeout: 20000 })
        .find('a')
        .contains('Ver tudo')
        .should('be.visible')
        .click();
    
      // Aguarda e valida a resposta
      cy.wait('@getCategoryPage')
        .its('response.statusCode')
        .should('eq', 200);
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

    goToProductDetailsByName(productName, productId) {
      
      cy.intercept('GET', `/api/products/${productId}`).as('getProductDetails');

      this.findProductCardByName(productName).within(() => {
        cy.get('a.block')
          .should('be.visible')
          .click(); 
      });

     
      cy.wait('@getProductDetails')
        .its('response.statusCode')
        .should('eq', 200);
    }

    adjustQuantityByName(productName, addTimes = 1, removeTimes = 1) {
      this.findProductCardByName(productName).within(() => {
        
        cy.get('input[type="number"]').as('qty');
  
        
        cy.get('@qty').parent().find('button').first().as('decBtn'); 
        cy.get('@qty').parent().find('button').last().as('incBtn');  
  
        
        cy.get('@qty').invoke('val').then((v) => {
          const initial = parseInt(v, 10) || 0;
  
          
          for (let i = 0; i < addTimes; i++) {
            cy.get('@incBtn').should('not.be.disabled').click();
          }
  
          const afterAdd = initial + addTimes;
          cy.get('@qty').should('have.value', String(afterAdd));
  
          
          for (let i = 0; i < removeTimes; i++) {
            cy.get('@decBtn').should('not.be.disabled').click();
          }
  
          const afterRemove = afterAdd - removeTimes;
          cy.get('@qty').should('have.value', String(afterRemove));
        });
      });
    }
  }
  
  export default new ProductsPage();
  