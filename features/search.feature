Feature: Search

  Scenario: Search valid item
    Given user is on search page
    When user searches for a valid item
    Then results should be displayed
