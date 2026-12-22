Feature: Home Page

  Background:
    Given Admin gives the valid LMS portal URL

  @TileLMSTC01
  Scenario: Title of the LMS
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see LMS -Learning management system as title

  @TileAlignment
  Scenario: Alignment of the LMS title
    When Admin clicks login in button after entering  a valid credential
    Then LMS title should be on the top left corner of page

 @TileLMSspell
  Scenario: Navigation bar text spelling
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see correct spelling in navigation bar text  
    
@TileLMSspellnSpace
  Scenario: LMS title - spelling and space
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see correct spelling and space in LMS title

@TileNavigationAlignment
  Scenario: Navigation bar Alignment
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see the navigation bar text on the top right side

@BarHome
  Scenario: Navigation bar order - 1st home
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see home in the 1st place

@BarProgram
  Scenario: Navigation bar order - 2nd Program
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see program in the 2nd place

@BarBatch
  Scenario: Navigation bar order  - 3rd  batch
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see batch in the 3rd place

@BarLogout
  Scenario: Navigation bar order  - 4th  logout
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see logout in the 4th place

@Welcomemsg
  Scenario: Welcome Message is displayed 
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see welcome message with user name and role

@BarChartDisplay
  Scenario: Bar chart is displayed 
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see bar chart for Active and inactive user

@UserCount
  Scenario: User count card presence
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see user count Note count includes Active and inactive    

@ProgramCount
  Scenario: Program count card presence
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see program count Note count includes Active and inactive

@StaffCount
  Scenario: Staff count card presence
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see Staff count   

@BatchCount
  Scenario: Batch count card presence
    When Admin clicks login in button after entering  a valid credential
    Then Admin should see Batch count

# @StaffTable
#   Scenario: Staff Table Presence
#     When Admin clicks login in button after entering  a valid credential
#     Then Admin should see the Staff Data table