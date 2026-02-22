Feature: Product Search
  As a visitor
  I want to search for products by name
  So that I can find specific items and verify their prices

  Background:
    Given I navigate to the products page

  Scenario Outline: Search for a product and validate its price
    When I search and submit "<product>"
    Then the product "<product>" should appear in the listing with price "<price>"

    Examples:
      | product          | price    |
      | Fancy Green Top  | Rs. 700  |
      | Men Tshirt       | Rs. 400  |
      | Sleeveless Dress | Rs. 1000 |

  Scenario: Search with no results should show no products
    When I search and submit "xyzproductnotfound123"
    Then no products should be displayed
