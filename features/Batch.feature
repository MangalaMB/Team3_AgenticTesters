Feature: Manage Batch Page Navigation with UI Validation

  As an Admin
  I want to navigate to the Manage Batch page
  So that I can view and manage batches in the LMS Portal

  Background:
    Given Batch-Admin is logged in to the LMS Portal

@Navigation1
  Scenario: Batch Page Navigation
    Given Batch-Admin is on the home page after login
    When Admin clicks "Batch" on the navigation bar
    Then Admin should be in the Manage Batch page

 @Navigation2
  Scenario: Verify Batch Sub-menu
    Given Batch-Admin is on the home page after login
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the sub-menu "Add New Batch"

@ManageBatch3
  Scenario: Batch page heading is displayed
    Given Batch-Admin is on the home page after login
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the "Manage Batch" Heading

@UIValidation4
  Scenario: Verify Disabled Delete Icon
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the disabled "Delete" icon under the header

@UIValidation5
  Scenario: Pagination controls are displayed
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see pagination controls below the data table

@UIValidation6
  Scenario: Edit icon is displayed
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see an edit icon in each row of the batch table

 @ManageBatch7
  Scenario: Delete icon is displayed
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the delete icon in each row

  @ManageBatch8
  Scenario: Checkbox is displayed
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the checkbox in each row

  @ManageBatch9
  Scenario: Datatable headers are displayed
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the datatable headers "Batch Name", "Batch Description", "Batch Status", "No Of Classes", "Program Name", "Edit / Delete"

  @ManageBatch10
  Scenario: Header checkbox is displayed
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the checkbox in the datatable header row

  @ManageBatch11
  Scenario: Sort icon presence
    When Admin clicks "Batch" on the navigation bar
    Then Admin should see the sort icon next to all Datatable headers
