Feature: Trello Action API

  Scenario: Validate list name from Trello action
    When I send a GET request to the Trello action endpoint
    Then the response status code should be 200
    And I should print and validate the "data.list.name" field is not empty