Feature: Login Page - UI Verification

@Login @TC001
 Scenario: Successful login with valid credentials
    Given Admin is on login Page
    When Admin clicks login in button after entering  a valid credential
    Then Admin should land on home page 

# @Login @TC01
# Scenario: Login page is displayed successfully
#     Given Admin is on the browser
#     When Admin enters the Valid LMS app URL
#     Then Admin should land on the login page

# @Login @TC02
# Scenario: Access app with invalid URL
#     Given:Admin is on the browser
#     When:Admin enters the Invalid LMS app URL
#     Then:Admin should receive application error

# @Login @TC03
# Scenario: Broken link verification
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:HTTP response >= 400. Then the link is broken

# @Login @TC04
# Scenario: Application title is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see  LMS - Learning Management System

# @Login @TC05
# Scenario: Application Logo is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see Application Logo

# @Login @TC06
# Scenario: Company name is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see company name below the app name

# @Login @TC07
# Scenario: Login instruction message is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see "Please login to LMS application"

# @Login @TC08
# Scenario: Input field is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see two text field

# @Login @TC09
# Scenario: Role Dropdown is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see one dropdown

# @Login @TC10
# Scenario: Text presence on the first field
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see "User" in the first text field

# @Login @TC11
# Scenario: Text presence on the second field
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should  see "Password" in the second text field

# @Login @TC12
# Scenario: Asterisk is displayed for user field
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see asterisk mark(*) symbol next to text for user field

# @Login @TC13
# Scenario: Asterisk is displayed for password field
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see asterisk mark symbol next to password text

# @Login @TC14
# Scenario: Placeholder presence in dropdown 
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see "select the role " placeholder in dropdown

# @Login @TC15
# Scenario: Dropdown options to select role
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see "Admin", "staff" ,"student" options in dropdown

# @Login @TC16
# Scenario: Alignment of the login form
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see login form on the centre of the page

# @Login @TC17
# Scenario: Input field label alignment
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Username , Password labels and select the role should be left-aligned above their respective input fields

# @Login @TC18
# Scenario: Login button is displayed
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see login button 

# @Login @TC19
# Scenario: User field Placeholder text colour
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see user text in gray color

# @Login @TC20
# Scenario: Password field Placeholder text colour
#     Given:Admin is on the browser
#     When:Admin enters the Valid LMS app URL
#     Then:Admin should see password text in gray color

# feature:Login Page - Functional Verification
# Background: Admin enters the Valid LMS app URL    

# # @Login @TC21
# #  Scenario: Successful login with valid credentials
# #     Given Admin is on login Page
# #     When Admin clicks login in button after entering  a valid credential
# #     Then Admin should land on home page 



# @Login @TC22
# Scenario: Login with spl charac in user name
#     Given:Admin is on login Page
#     When:Admin clicks login in button after entering special character in username
#     Then:Admin should see Error message "Invalid username and password Please try again"

# @Login @TC23
# Scenario: Login attempt with empty username
#     Given:Admin is on login Page
#     When:Admin has entered only the password and selected a role
#     Then:Admin should see Error message "Please enter your user name"

# @Login @TC24
# Scenario: Login attempt with empty password
#     Given:Admin is on login Page
#     When:Admin has entered only the username and selected a role
#     Then:Admin should see Error message "Please enter your password " 

# @Login @TC25
# Scenario: Login attempt with wrong password
#     Given:Admin is on login Page
#     When:Admin clicks login in button after entering valid username , role and wrong password
#     Then:Admin should see Error message "Invalid username and password Please try again"

# @Login @TC26
# Scenario: Login attempt without selecting any role
#     Given:Admin is on login Page
#     When:Admin has entered a valid username and password without selecting a role
#     Then:Admin should see Error Messge "Please select your role" 

# @Login @TC27
# Scenario: Login Attempt with invalid role
#     Given:Admin is on login Page
#     When:Admin clicks login in button after selecting a invalid role and entering valid username ,password
#     Then:Admin should see Error Messge "Please select correct role" 

# @Login @TC28
# Scenario: Login Attempt using Keyboard
#     Given:Admin is on login Page
#     When:Admin clicks login in button after entering  a valid credential through keyboard
#     Then:Admin should land on home page

# @Login @TC29
# Scenario: Login Attempt using Mouse
#     Given:Admin is on login Page
#     When:Admin clicks login in button after entering  a valid credential through mouse
#     Then:Admin should land on home page 
