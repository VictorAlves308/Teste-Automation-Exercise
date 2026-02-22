import { When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { checkoutPage } from '../../pages/checkout.page'

When('I proceed to checkout', () => {
  checkoutPage.proceedToCheckout()
})

Then('I should see the address details', () => {
  checkoutPage.assertAddressDetails()
})

When('I proceed to payment', () => {
  checkoutPage.proceedToPayment()
})

When('I fill in the payment details', () => {
  checkoutPage.fillPaymentDetails()
})

When('I submit the payment', () => {
  checkoutPage.submitPayment()
})

Then('my order should be confirmed', () => {
  checkoutPage.assertOrderConfirmation()
})
