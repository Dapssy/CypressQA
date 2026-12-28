class LoginPage {
  visit() {
    cy.visit('https://www.qavicola.com/cypress/login')
  }

  fillEmail(email) {
    cy.get('[name="login-email"], [name="login-emails"]')
      .first()
      .should('be.visible')
      .type(email)
  }

  fillPassword(password) {
    cy.get('#login-password')
      .should('be.visible')
      .type(password)
  }

  submit() {
    cy.get('#login-submit')
      .should('be.visible')
      .click()
  }

  login(email, password) {
    this.visit()
    this.fillEmail(email)
    this.fillPassword(password)
    this.submit()
  }
}

export default LoginPage
