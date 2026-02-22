const SELECTORS = {
  proceedToCheckout:   '.btn.btn-default.check_out',
  deliveryAddress:     '#address_delivery',
  billingAddress:      '#address_invoice',
  paymentLink:         'a[href="/payment"]',
  nameOnCard:          'input[data-qa="name-on-card"]',
  cardNumber:          'input[data-qa="card-number"]',
  cvc:                 'input[data-qa="cvc"]',
  expiryMonth:         'input[data-qa="expiry-month"]',
  expiryYear:          'input[data-qa="expiry-year"]',
  payButton:           'button[data-qa="pay-button"]',
}

class CheckoutPage {
  proceedToCheckout() {
    cy.get(SELECTORS.proceedToCheckout).click()
  }

  assertAddressDetails() {
    cy.contains('Address Details').should('be.visible')
    cy.contains('Your delivery address').should('be.visible')
    cy.contains('Your billing address').should('be.visible')

    const addressLines = ['teste teste', 'teste teste teste', 'India', 'teste']

    cy.get(SELECTORS.deliveryAddress).within(() => {
      addressLines.forEach(line => cy.contains(line).should('exist'))
    })

    cy.get(SELECTORS.billingAddress).within(() => {
      addressLines.forEach(line => cy.contains(line).should('exist'))
    })
  }

  proceedToPayment() {
    cy.get(SELECTORS.paymentLink).click()
  }

  fillPaymentDetails() {
    cy.get(SELECTORS.nameOnCard).should('be.visible').type('Test User')
    cy.get(SELECTORS.cardNumber).should('be.visible').type('4111111111111111')
    cy.get(SELECTORS.cvc).should('be.visible').type('123')
    cy.get(SELECTORS.expiryMonth).should('be.visible').type('12')
    cy.get(SELECTORS.expiryYear).should('be.visible').type('2027')
  }

  submitPayment() {
    cy.get(SELECTORS.payButton).click()
  }

  assertOrderConfirmation() {
    cy.contains('Download Invoice').should('be.visible')
    cy.contains('Order Placed!').should('be.visible')
    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible')
  }
}

export const checkoutPage = new CheckoutPage()
