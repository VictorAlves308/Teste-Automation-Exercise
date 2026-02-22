import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { cartPage } from '../../pages/cart.page'
import { loginPage } from '../../pages/login.page'

Given('I am logged in', () => {
  loginPage.visit()
  cy.fixture('users').then((users) => {
    loginPage.fillEmail(users.validUser.email)
    loginPage.fillPassword(users.validUser.password)
  })
  loginPage.clickLogin()
  cy.url().should('not.include', '/login')
})

When('I search for {string}', (product) => {
  cartPage.navigateToProducts()
  cartPage.searchProduct(product)
})

When('I add {string} to the cart', (product) => {
  cartPage.addProductToCartByName(product)
  cartPage.goToCart()
})

Then('the cart should contain {string} with price {string}', (product, price) => {
  cartPage.assertProductInCartWithPrice(product, price)
})
