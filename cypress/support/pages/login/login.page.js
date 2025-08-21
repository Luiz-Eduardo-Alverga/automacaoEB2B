class LoginPage {

    visit() {
        cy.visit('/5f5c3a65-5db2-498c-abde-28a46ae75a65')
    }

    openModalToLogin () {
        cy.get('.bg-red-600').contains("Aceitar e Continuar").click()

        cy.get('.inline-flex > .flex').click()
    
        cy.get('.text-left').click()
    }

    typeEmailAndPassword() {
        cy.get('#email').type("luiz.alverga154@outlook.com")

        cy.get('#password').type("1234")
    }

    clickToLogin() {
        cy.wait(1000)
        cy.get('.bg-black').contains('Entrar').click()
        
        cy.contains('Usuário logado com sucesso', { timeout: 10000 })
        .should('be.visible')
    }

    doLogin() {
      this.visit()
      this.openModalToLogin()
      this.typeEmailAndPassword()
      this.clickToLogin()
    }
}

export default new LoginPage();