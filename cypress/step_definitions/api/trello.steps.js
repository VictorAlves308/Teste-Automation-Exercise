import { When, Then } from '@badeball/cypress-cucumber-preprocessor'

When('I send a GET request to the Trello action endpoint', () => {
  cy.request('GET', 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a').as('response')
})

Then('the response status code should be 200', function () {
  cy.get('@response').its('status').should('eq', 200)
})

Then('I should print and validate the {string} field is not empty', function (field) {
  cy.get('@response').then((response) => {
    const value = field
      .split('.')
      .reduce((obj, key) => obj?.[key], response.body)

    cy.log(`${field}: ${value}`)

    expect(value).to.be.a('string').and.not.be.empty
  })
})