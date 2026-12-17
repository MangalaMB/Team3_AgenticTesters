Feature: Program Module

  Background:
    Given Admin is logged in to LMS Portal

  @Navigation
  Scenario: Program page navigation
    When Admin clicks Program on the navigation bar
    Then Admin should be navigated to Program page

  @ProgramSubMenu
  Scenario: Admin verifies Program submenu is displayed
    When Admin clicks Program on the navigation bar
    Then Admin should see Add New Program submenu in the menu bar

  @ManageProgramHeading
  Scenario: Admin verifies Manage Program heading
    When Admin clicks Program on the navigation bar
    Then Admin should see the heading "Manage Program"

  @ManageProgramAlignment
  Scenario: Admin verifies Manage Program heading alignment
    When Admin clicks Program on the navigation bar
    Then Admin should see the Manage Program heading aligned to the left
