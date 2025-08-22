// cypress/support/pages/auth/logoff.page.js
class LogoffPage {
    // botão do avatar (abre o dropdown)
    get triggerMenu() {
      return 'button:has(img)';
    }
  
    openUserMenu() {
      cy.get(this.triggerMenu, { timeout: 20000 })
        .should('be.visible')
        .click();
    }
  
    clickLogout() {
      cy.contains('button', /^Sair$/i, { timeout: 20000 })
        .should('be.visible')
        .click();
    }
  
    logout() {
      this.openUserMenu();
      this.clickLogout();

      cy.contains('Olá! Entre ou cadastre-se')
    }
  
    
  }
  
  export default new LogoffPage();
  