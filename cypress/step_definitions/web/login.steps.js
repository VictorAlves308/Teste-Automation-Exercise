import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor'
import { loginPage } from '../../pages/login.page'

Before(() => {
  cy.fixture('users').as('users')
})

Given('I am on the login page', () => {
  loginPage.visit()
})

When('I fill in valid user credentials', function () {
  loginPage.fillEmail(this.users.validUser.email)
  loginPage.fillPassword(this.users.validUser.password)
})

When('I fill in invalid user credentials', function () {
  loginPage.fillEmail(this.users.invalidUser.email)
  loginPage.fillPassword(this.users.invalidUser.password)
})

When('I click the login button', () => {
  loginPage.clickLogin()
})

Then('I should be redirected away from the login page', () => {
  cy.url().should('not.include', '/login')
  cy.contains('Logged in as teste').should('be.visible')
})

Then('I should see an "invalid credentials" message', () => {
  cy.get('.login-form p')
    .should('be.visible')
    .and('contain.text', 'Your email or password is incorrect!')
})
