Feature: Cart

  Scenario Outline: Add product to cart and validate it in cart
    Given I am logged in
    When I search for "<product>"
    And I add "<product>" to the cart
    Then the cart should contain "<product>" with price "<price>"

    Examples:
      | product          | price    |
      | Fancy Green Top  | Rs. 700  |
      | Men Tshirt       | Rs. 400  |
      | Sleeveless Dress | Rs. 1000 |
