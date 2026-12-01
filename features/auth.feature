Feature: Authentication
  As a shopper
  I want to log in and out of Swag Labs
  So that I can use my account

  Scenario: Standard user can log in
    Given I am on the login page
    When I log in with the standard user
    Then I see the Products page
    And I see the product list

  Scenario: Locked out user is rejected
    Given I am on the login page
    When I log in with the locked out user
    Then I see the error "Epic sadface: Sorry, this user has been locked out."
    And I am still on the login page

  Scenario: Wrong password is rejected
    Given I am on the login page
    When I log in with the standard user and a wrong password
    Then I see the error "Epic sadface: Username and password do not match any user in this service"

  Scenario: Username is required
    Given I am on the login page
    When I log in with an empty username and a correct password
    Then I see the error "Epic sadface: Username is required"

  Scenario: Password is required
    Given I am on the login page
    When I log in with a correct username and an empty password
    Then I see the error "Epic sadface: Password is required"

  Scenario: User can log out
    Given I am logged in as the standard user
    When I open the menu
    And I click Logout
    Then I see the login page again
    And I do not see the product list
