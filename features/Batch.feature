Feature: Manage Batch Page Navigation with UI Validation

  As an Admin
  I want to navigate to the Manage Batch page
  So that I can view and manage batches in the LMS Portal

  # Background:
  #   Given Batch-Admin is logged in to the LMS Portal

# @Navigation1
#   Scenario: Batch Page Navigation
#     Given Batch-Admin is on the home page after login
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should be in the Manage Batch page

#  @Navigation2
#   Scenario: Verify Batch Sub-menu
#     Given Batch-Admin is on the home page after login
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the sub-menu "Add New Batch"

# @ManageBatch3
#   Scenario: Batch page heading is displayed
#     Given Batch-Admin is on the home page after login
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the "Manage Batch" Heading

# @UIValidation4
#   Scenario: Verify Disabled Delete Icon
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the disabled "Delete" icon under the header

# @UIValidation5
#   Scenario: Pagination controls are displayed
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see pagination controls below the data table

# @UIValidation6
#   Scenario: Edit icon is displayed
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see an edit icon in each row of the batch table

#  @ManageBatch7
#   Scenario: Delete icon is displayed
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the delete icon in each row

#   @ManageBatch8
#   Scenario: Checkbox is displayed
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the checkbox in each row

#   @ManageBatch9
#   Scenario: Datatable headers are displayed
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the datatable headers "Batch Name", "Batch Description", "Batch Status", "No Of Classes", "Program Name", "Edit / Delete"

#   @ManageBatch10
#   Scenario: Header checkbox is displayed
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the checkbox in the datatable header row

#   @ManageBatch11
#   Scenario: Sort icon presence
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the sort icon next to all Datatable headers








    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    # //feature: Manage Batch search bar
    Background
       Given Admin navigates to the Manage Batch page
    @BatchSearchBar @TC1
    Scenario: Search by Batch name
     Given Admin is on the batch page
     When Admin enters the batch name in the search box
     Then Admin should see the filtered batch details based on the batch name in the data table
    
    @BatchSearchBar @TC2
     Scenario: Search by Batch description
     Given Admin is on the batch page
      When Admin enters the batch description in the search box
      Then Admin should see the filtered batch details based on the batch description in the data table
    
    @BatchSearchBar @TC3
      Scenario: Search by program name
       Given Admin is on the batch page
       When Admin enters the program name in the search box
       Then Admin should see the filtered batch details based on the program name in the data table
       
    @BatchSearchBar @TC4
      Scenario: Search by number of classes
        Given Admin is on the batch page
        When Admin enters the number of classes in the search box
        Then Admin should see the filtered batch details based on the number of classes in the data table
      
    @BatchSearchBar @TC5
      Scenario: Search by Non-existing batch name
        Given Admin is on the batch page
        When Admin enters a non-existing batch name
        Then Admin should see no results displayed

    @BatchSearchBar @TC6
      Scenario: Search by batch status
        Given Admin is on the batch page
        When Admin enters the batch status in the search text box
        Then Admin should see the filtered batches by batch status in the data table

        # //feature: Manage Batch Sorting
    @BatchSorting @TC7
       Scenario: Sorting of batch name in Ascending order
        Given Admin is on the batch page
        When Admin clicks on Arrow next to batch name
        Then Admin should See the batch details sorted by batch Name in Ascending order

    @BatchSorting @TC8
       Scenario: Sorting of batch  name in Descending order
        Given Admin is in Batch page where Batch names are sorted in ascending order
        When Admin clicks on Arrow next to batch name
        Then Admin should See the batch Name is sorted in Descending order
      
    @BatchSorting @TC9
       Scenario: Sorting of batch description in Ascending order
        Given Admin is on the batch page
        When Admin clicks on Arrow next to batch description
        Then Admin should See the batch Description is sorted in Ascending order

    @BatchSorting @TC10
       Scenario: Sorting of batch description in Descending order
        Given Admin is in Batch page where Batch descriptions are sorted in ascending order
        When Admin clicks on Arrow next to batch description
        Then Admin  should See the batch Description is sorted in Descending order
       
       @BatchSorting @TC11
       Scenario: Sorting of Number of classes in Ascending Order
        Given Admin is on the batch page
        When Admin clicks on Arrow next to Number of classes
        Then Admin should see the batch details sorted by number of classes in ascending order
       
       @BatchSorting @TC12
       Scenario: Sorting of Number of classes in Descending Order
        Given Admin is in batch page where number of classes are sorted in ascending order
        When Admin clicks on Arrow next to Number of classes
        Then Admin should see the batch details sorted by number of classes in descending order 

       @BatchSorting @TC13
       Scenario: Sorting of batch status in Ascending order
        Given Admin is on the batch page
        When Admin clicks on Arrow next to batch status
        Then Admin should see the batch status sorted in Ascending order
       
       @BatchSorting @TC14
       Scenario: Sorting of batch status in Descending order
        Given Admin is in batch page where batch status are sorted in ascending order
        When  Admin clicks on Arrow next to batch status
        Then Admin should see the batch status sorted in Descending order 

 


