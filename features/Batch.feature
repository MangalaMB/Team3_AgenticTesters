Feature: Manage Batch Page Navigation with UI Validation

  As an Admin
  I want to navigate to the Manage Batch page
  So that I can view and manage batches in the LMS Portal

  # Background:
  #   Given Batch-Admin is logged in to the LMS Portal

# @Navigation1
#   Scenario: Batch Page Navigation
#     Given Batch-Admin is on the home page
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should be in the Manage Batch page

#  @Navigation2
#   Scenario: Verify Batch Sub-menu
#     Given Batch-Admin is on the home page
#     When Admin clicks "Batch" on the navigation bar
#     Then Admin should see the sub-menu "Add New Batch"

# @ManageBatch3
#   Scenario: Batch page heading is displayed
#     Given Batch-Admin is on the home page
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

  @AddNewBatch12
  Scenario: Add New Batch dialog is display
    When Admin clicks on "Add New batch" under the "Batch" menu bar
    Then Admin should see the Batch details dialog box

  @AddNewBatch13
  Scenario: Batch name field is displayed
    Given Batch-Admin is on the home page
    When Admin clicks on "Add New batch" under the "Batch" menu bar
    Then Admin should see the batch name field

  @AddNewBatch14
  Scenario: Number of Classes field is displayed
    Given Batch-Admin is on the home page
    When Admin clicks on "Add New batch" under the "Batch" menu bar
    Then Admin should see the number of classes field

  @AddNewBatch15
  Scenario: Description field is displayed
    Given Batch-Admin is on the home page
    When Admin clicks on "Add New batch" under the "Batch" menu bar
    Then Admin should see the description field

  @AddNewBatch16
  Scenario: Program Name dropdown is displayed
    Given Batch-Admin is on the home page
    When Admin clicks on "Add New batch" under the "Batch" menu bar
    Then Admin should see the program status field with dropdown

  @AddNewBatch17
  Scenario: Status radio buttons are displayed
    Given Batch-Admin is on the home page
    When Admin clicks on "Add New batch" under the "Batch" menu bar
    Then Admin should see the status radio button

  @AddNewBatch18
  Scenario: Program name appears as batch prefix
    Given Admin is on Batch Details dialog box
    When Admin selects Program name present in the dropdown
    Then Admin should see selected Program name in the batch name prefix box

  @AddNewBatch19
  Scenario: Batch name suffix accepts only numbers
    Given Admin is on Batch Details dialog box
    When Admin enters alphabets in batch name suffix box
    Then Admin should get error message below the text box of respective field

  @AddNewBatch20
  Scenario: Batch name Prefix cannot be edited
    Given Admin is on Batch Details dialog box
    When Admin enters alphabets in batch name suffix box
    Then Admin should see empty text box

  @AddNewBatch21
  Scenario: Add new batch only with mandatory fields
    Given Admin is on Batch Details dialog box
    When Admin enters the data only to the mandatory fields and clicks save button
    Then Admin should get a successful message

  @AddNewBatch22
  Scenario: Add new batch with leaving space in mandatory field
    Given Admin is on Batch Details dialog box
    When Admin leaves blank one of the mandatory fields
    Then Admin should get a error message on the respective mandatory field

  @AddNewBatch23
  Scenario: Cancel Button functionality
    Given Admin is on Batch Details dialog box
    When Admin enters the valid data to all the mandatory fields and click cancel button
    Then Admin should see the batch details popup closes without creating any batch

  @AddNewBatch24
  Scenario: Close icon functionality
    Given Admin is on Batch Details dialog box
    When Admin clicks on the close icon
    Then batch details pop up closes

  @EditBatch25
  Scenario: Edit icon functionality
    Given Batch-Admin is on the home page
    When Admin clicks the edit icon
    Then Admin should see the Batch details dialog box

  @EditBatch26
  Scenario: Batch Name value disabled
    Given Batch-Admin is on the home page
    When Admin clicks the edit icon
    Then Admin should see batch name value field is disabled for editing

  @EditBatch27
  Scenario: Validate editing description and No. of classes fields with invalid data in the pop up
    Given Admin is on Batch Details dialog box
    When Admin Updates any fields with invalid data and click save button
    Then Admin should get a error message under the respective field

  @EditBatch28
  Scenario: Successful Batch Update
    Given Admin clicks "Batch" on the navigation bar
    When Admin clicks save button after updating with valid data
    Then Admin should get a successful message for editing the batch

  @EditBatch29
  Scenario: Cancel Button Functionality
    Given Admin is on Batch Details dialog box
    When Admin clicks cancel button after updating with valid data
    Then Admin should see the batch details popup closes without editing the batch

  @DeleteBatch30
  Scenario: Display Delete Confirmation
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks the delete Icon on any row
    Then Admin should see the confirm alert box with yes and no button

  @DeleteBatch31
  Scenario: Delete batch Successfully
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks yes button after clicking delete icon
    Then Admin should see the successful message and the batch should be deleted

  @DeleteBatch32
  Scenario: Cancel batch deletion
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks no button after clicking delete icon
    Then Admin should see the alert box closed and the batch is not deleted

  @DeleteBatch33
  Scenario: Close icon functionality on batch confrimation popup page
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks on the close icon on delete confirmation
    Then Admin should see the alert box closed

  @DeleteMultiple34
  Scenario: Select multiple batch
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks on the delete button on the left top of the batch page
    Then Admin should see the Multiple delete box enabled under manage batch

  @DeleteMultiple35
  Scenario: Delete Multiple Batches
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks on the delete button on the left top of the batch page
    Then Admin lands on Confirmation form

  @Pagination36
  Scenario: Next Page Navigation
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks the next page option ">"
    Then Admin should see the Next enabled link

  @Pagination37
  Scenario: Last Page Navigation
    Given Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page
    When Admin clicks the last page option ">>"
    Then Admin should see the last page link with next page link disabled on the table

  @Pagination38
  Scenario: Previous Page Navigation
    Given Admin is on the batch table on any page except the first page
    When Admin clicks the previous page option "<"
    Then Admin should see the previous page on the table

  @Pagination39
  Scenario: First Page Navigation
    Given Admin is on any page except the first page of batch table
    When Admin clicks the first page option "<<"
    Then Admin should see the very first page on the data table

  @Pagination40
  Scenario: Previous page arrow disabled on first page
    Given Admin is on the batch page with multiple pages of batch record
    When Admin clicks first page link on the data table
    Then Admin should see the Previous arrow "<" disabled








    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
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

 


