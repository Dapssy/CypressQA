///<reference types="cypress" />
import LoginPage from '../pages/Loginpages'
import { getCredentials } from '../pages/TestCredentials'

describe('Coffee Shop Login', () => {
  let loginPage

  beforeEach(() => {
    loginPage = new LoginPage()
  })

  it('logs in with valid credentials', () => {
    getCredentials().then(({ email, password }) => {
      loginPage.login(email, password)
      cy.contains('Log out').should('be.visible')
    })
  })

  it('shows an error for an invalid password.', () => {
    getCredentials().then(({ email, password }) => {
      loginPage.login(email, `${password}-invalid`)
      cy.contains('Invalid email or password').should('be.visible')
    })
  })
})