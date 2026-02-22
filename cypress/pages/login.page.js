const SELECTORS = {
  emailInput:    '[data-qa="login-email"]',
  passwordInput: '[data-qa="login-password"]',
  loginButton:   '[data-qa="login-button"]',
}

class LoginPage {
  visit() {
    cy.visit('https://www.automationexercise.com/login')
  }

  fillEmail(email) {
    cy.get(SELECTORS.emailInput).clear().type(email)
  }

  fillPassword(password) {
    cy.get(SELECTORS.passwordInput).clear().type(password)
  }

  clickLogin() {
    cy.get(SELECTORS.loginButton).click()
  }

}

export const loginPage = new LoginPage()
