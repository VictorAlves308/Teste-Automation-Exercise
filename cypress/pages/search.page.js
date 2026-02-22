const SELECTORS = {
  productsLink:  'a[href="/products"]',
  searchInput:   '#search_product',
  searchButton:  '#submit_search',
  productName:   '.productinfo p',
  productPrice:  '.productinfo h2',
}

class SearchPage {
  navigateToProducts() {
    cy.visit('https://www.automationexercise.com')
    cy.get(SELECTORS.productsLink).first().click()
  }

  searchAndSubmit(product) {
    cy.get(SELECTORS.searchInput).clear().type(product)
    cy.get(SELECTORS.searchButton).click()
  }

  validateNoResults() {
    cy.contains(/searched products/i).should('be.visible')
    cy.get(SELECTORS.productName).should('have.length', 0)
  }

  validateProductWithPrice(product, price) {
    cy.contains(SELECTORS.productName, product)
      .closest('.productinfo')
      .within(() => {
        cy.get('h2')
          .should('be.visible')
          .and('not.be.empty')
          .and('contain.text', price)
      })
  }
}

export const searchPage = new SearchPage()
