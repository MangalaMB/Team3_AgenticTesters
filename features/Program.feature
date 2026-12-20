@ProgramModule
Feature: Program Module

  Background:
  Given Admin is on login Page
  When Admin clicks login button after entering  a valid credential
  Then Admin should land on home page

  @NavigationProgram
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

  @MultipleDeleteButton
  Scenario: Verify Multiple Delete button is disabled by default
    When Admin clicks Program on the navigation bar
    Then Admin should see the Multiple Delete button disabled at the top left

  @Searchbox
  Scenario: Verify Search box is displayed
    When Admin clicks Program on the navigation bar
    Then Admin should see Search bar

  @SearchPlaceholder
  Scenario: Verify Search placeholder presence
    When Admin clicks Program on the navigation bar
    Then Admin should see "Search..." placeholder text

  @ProgramTable
  Scenario: Verify column headers in Manage Program table
    When Admin clicks Program on the navigation bar
    Then Admin should see the following column headers on Manage Program page
      | Program Name        |
      | Program Description |
      | Program Status      |
      | Edit / Delete       |

  @CheckboxDefaultState
  Scenario: Verify checkbox default state in the Program page header
    When Admin clicks Program on the navigation bar
    Then Admin should see the checkbox beside Program Name column header in an unchecked state

  @CheckboxDefaultStateAllRows
  Scenario: VVerify all row checkboxes are unchecked by default
    When Admin clicks Program on the navigation bar
    Then Admin should see check box default state as unchecked on the left side in all rows against program name

  @SortIconPresence
  Scenario: Verify Sort icon presence
    When Admin clicks Program on the navigation bar
    Then Admin should see sort icons beside all column headers except Edit and Delete

  @EditAndDeleteIcons
  Scenario: Verify edit and delete icon presence
    When Admin clicks Program on the navigation bar
    Then Admin should see the Edit and Delete icons on each row of the data table

  @PaginationControls
  Scenario: Verify pagination controls are displayed
    When Admin clicks Program on the navigation bar
    Then Admin should see the pagination information and controls below the table

  @FooterMessage
  Scenario: Verify footer message is displayed
    When Admin clicks Program on the navigation bar
    Then Admin should see the footer message showing the total number of programs

  Rule: Add New Program validations

    Background:
      Given Admin navigates to program page after logged in
      When Admin clicks on Add New Program under the Program menu bar

    @ProgramDetailsDialog
    Scenario: Verify Program Details dialog
      Then Admin should see Program Details dialog

    @DialogTitle
    Scenario: Verify Program Details dialog title
      Then Admin should see the title "Program Details"

    @MandatoryFields
    Scenario: Verify mandatory fields indicator
      Then Admin should see red asterisks beside Name and Status fields

    @NameField
    Scenario: Verify Name field is displayed
      Then Admin should see the Name text box

    @DescriptionField
    Scenario: Verify Description field is displayed
      Then Admin should see the Description text box

    @StatusRadioButtons
    Scenario: Verify Status radio buttons
      Then Admin should see Active and Inactive radio buttons

    @SaveCancelButtons
    Scenario: Verify Save and Cancel buttons are displayed
      Then Admin should see Save and Cancel buttons
    @EmptyFormSubmission
    Scenario: Verify validation messages when submitting an empty form
      When Admin clicks the Save button without entering mandatory fields
      Then Admin should see the message <field> is required for each mandatory field

    @CancelButton
    Scenario: Verify Cancel button functionality
      When Admin clicks the Cancel button
      Then Admin should see the Program Details form disappear

    @CloseButton
    Scenario: Verify Close button functionality
      When Admin clicks the Close button
      Then Admin should see the Program Details form disappear after clicking the Close button
      

    @ValidProgramCreation
    Scenario: Verify creation of a program with valid details
      When Admin enter valid details for mandatory fields and Click on save button
      Then Admin should see the message "SuccessfulProgram Created Successfully"

    @NumericProgramName
    Scenario: Verify validation for a numeric Program Name
      When Admin enters a numeric value in the Name field
      Then Admin should see the validation message "This field should start with an alphabet, no special char other than a hyphen and have min 4 char"




#     @AddProgram
#   Scenario: Verify added Program is created
#     Given Admin is on Program page
#     When Admin searches with newly created “Program Name”
#     Then Admin should see the Records of the newly created Program details

# @EditIcon
#   Scenario: Edit icon functionality
#     Given Admin is on Program page
#     When Admin clicks on Edit option for particular program
#     Then Admin should see Program Details dialog

# @EditProgram
#   Scenario: Admin is on Program details dialog box
#     Given Admin is on Program details dialog box
#     When Admin clicks save button after editing the program name
#     Then Admin should see “Successful Program Updated” message

# @EditDescription
#   Scenario: Admin is on Program details dialog box
#     Given Admin is on Program details dialog box
#     When Admin clicks save button after editing the description
#     Then Admin should see “Successful Program Updated” message

# @EditStatus
#   Scenario: Admin is on Program details dialog box
#     Given Admin is on Program details dialog box
#     When Admin clicks save button after changing the status of the program
#     Then Admin should see “Successful Program Updated” message

# @VerifyEdit
#   Scenario: Admin is on Program details dialog box
#     Given Admin is on Program page
#     When Admin searches with newly updated “Program Name”
#     Then Admin verifies that the details are correctly updated