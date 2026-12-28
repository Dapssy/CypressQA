/// <reference types="cypress" />

import LoginPage from '../pages/Loginpages'
import OrderPage from '../pages/OrderPage'
import { getCredentials } from '../pages/TestCredentials'

describe('Coffee Shop Order', () => {
  it('places an Americano order', () => {
    const loginPage = new LoginPage()
    const orderPage = new OrderPage()

    getCredentials().then(({ email, password }) => {
      loginPage.login(email, password)
      cy.contains('Log out').should('be.visible')

      orderPage.selectCoffee('americano')
      orderPage.selectSize('large')
      orderPage.setQuantity(3)
      orderPage.fillAddress('123 Main St, Anytown, USA')
      orderPage.submit()

      cy.contains('Order placed successfully').should('be.visible')
    })
  })
})