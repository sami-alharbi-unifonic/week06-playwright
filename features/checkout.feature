Feature: Cart and checkout
  As a logged in shopper
  I want to buy a product
  So that I receive my order

  Background:
    Given I am logged in as the standard user
    And I added "Sauce Labs Backpack" to the cart
    And I opened the cart

  Scenario: Cart shows the added product and price
    Then the cart has 1 item
    And the item is "Sauce Labs Backpack" at "$29.99" with quantity 1

  Scenario: Checkout requires all fields
    When I click Checkout
    And I click Continue with all fields empty
    Then I see the error "Error: First Name is required"
    When I enter a first name and click Continue
    Then I see the error "Error: Last Name is required"
    When I enter a last name and click Continue
    Then I see the error "Error: Postal Code is required"

  Scenario: Overview shows the correct order
    When I fill in the checkout form and continue
    Then I see the Checkout: Overview page
    And the item is "Sauce Labs Backpack" at "$29.99"
    And the payment is "SauceCard #31337"
    And the shipping is "Free Pony Express Delivery!"
    And the item total is "$29.99", the tax is "$2.40" and the total is "$32.39"

  Scenario: Purchase completes with a confirmation
    When I fill in the checkout form and continue
    And I click Finish
    Then I see the Checkout: Complete! page
    And I see "Thank you for your order!"
    And the cart is empty
