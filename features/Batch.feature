Feature: Manage Batch Page Navigation with UI Validation

  As an Admin
  I want to navigate to the Manage Batch page
  So that I can view and manage batches in the LMS Portal

  Background:
    Given Batch-Admin is logged in to the LMS Portal

@Navigation
  Scenario: Batch Page Navigation
    Given Batch-Admin is on the home page after login
    When Admin clicks "Batch" on the navigation bar
    Then Admin should be in the Manage Batch page

 @Navigation @SubMenu
  Scenario: Verify Batch Sub-menu
    Given Batch-Admin is on the home page after login
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the sub-menu "Add New Batch"

  @ManageBatch @Heading
  Scenario: Batch page heading is displayed
    Given Batch-Admin is on the home page after login
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the "Manage Batch" Heading
