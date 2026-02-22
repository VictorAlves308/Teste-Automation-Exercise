Feature: Checkout

  Scenario: Complete checkout flow with all products
    Given I am logged in
    When I search for "Fancy Green Top"
    And I add "Fancy Green Top" to the cart
    When I search for "Men Tshirt"
    And I add "Men Tshirt" to the cart
    When I search for "Sleeveless Dress"
    And I add "Sleeveless Dress" to the cart
    Then the cart should contain "Fancy Green Top" with price "Rs. 700"
    And the cart should contain "Men Tshirt" with price "Rs. 400"
    And the cart should contain "Sleeveless Dress" with price "Rs. 1000"
    When I proceed to checkout
    Then I should see the address details
    When I proceed to payment
    And I fill in the payment details
    And I submit the payment
    Then my order should be confirmed
