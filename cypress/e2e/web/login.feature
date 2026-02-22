Feature: Login
  As a registered user
  I want to access my account
  So that I can use the site features

  Background:
    Given I am on the login page

  Scenario: Successful login
    When I fill in valid user credentials
    And I click the login button
    Then I should be redirected away from the login page

  Scenario: Login with invalid credentials
    When I fill in invalid user credentials
    And I click the login button
    Then I should see an "invalid credentials" message
