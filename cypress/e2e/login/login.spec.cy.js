import LoginPage from "../../support/pages/login/login.page"

describe('Login com credenciais válidas', () => {
  it('Deve logar com credenciais válidas', () => {
  
    LoginPage.visit()

    LoginPage.openModalToLogin()

    LoginPage.typeEmailAndPassword()

    LoginPage.clickToLogin()
    
  })
})