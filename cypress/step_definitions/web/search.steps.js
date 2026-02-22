import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { searchPage } from '../../pages/search.page'

Given('I navigate to the products page', () => {
  searchPage.navigateToProducts()
})

When('I search and submit {string}', (product) => {
  searchPage.searchAndSubmit(product)
})

Then('the product {string} should appear in the listing with price {string}', (product, price) => {
  searchPage.validateProductWithPrice(product, price)
})

Then('no products should be displayed', () => {
  searchPage.validateNoResults()
})
