const SELECTORS = {
  productsLink:        'a[href="/products"]',
  searchInput:         '#search_product',
  searchButton:        '#submit_search',
  productName:         '.productinfo p',
  addToCart:           '.add-to-cart',
  modal:               '.modal-content',
  modalMessage:        '.modal-body p',
  continueShoppingBtn: '.btn-success.close-modal.btn-block',
  cartProductName:     '.cart_description h4 a',
  cartPrice:           '.cart_price p',
}

class CartPage {
  navigateToProducts() {
    cy.visit('https://www.automationexercise.com')
    cy.get(SELECTORS.productsLink).first().click()
  }

  searchProduct(name) {
    cy.get(SELECTORS.searchInput).clear().type(name)
    cy.get(SELECTORS.searchButton).click()
  }

  addProductToCartByName(name) {
    cy.contains(SELECTORS.productName, name)
      .closest('.productinfo')
      .within(() => {
        cy.get(SELECTORS.addToCart).click({ force: true })
      })
    cy.get(SELECTORS.modal).should('be.visible')
    cy.get(SELECTORS.modalMessage)
      .should('be.visible')
      .and('contain.text', 'Your product has been added to cart.')
    cy.get(SELECTORS.continueShoppingBtn).click()
  }

  goToCart() {
    cy.visit('https://www.automationexercise.com/view_cart')
  }

  assertProductInCartWithPrice(name, price) {
    cy.contains(SELECTORS.cartProductName, name)
      .should('be.visible')
      .parents('tr').first()
      .within(() => {
        cy.get(SELECTORS.cartPrice)
          .should('be.visible')
          .and('contain.text', price)
      })
  }
}

export const cartPage = new CartPage()
