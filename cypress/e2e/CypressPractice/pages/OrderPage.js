class OrderPage {
  selectCoffee(coffee) {
    cy.get(`[data-cy="coffee-${coffee}"]`)
      .should('be.visible')
      .click()
  }

  selectSize(size) {
    cy.get(`[data-cy="size-${size}"]`)
      .should('be.visible')
      .click()
  }

  setQuantity(quantity) {
    cy.get('#order-quantity')
      .should('be.visible')
      .clear()
      .type(String(quantity))
  }

  fillAddress(address) {
    cy.get('[name="order-address"]')
      .should('be.visible')
      .type(address)
  }

  submit() {
    cy.get('#order-submit')
      .should('be.visible')
      .click()
  }
}

export default OrderPage
