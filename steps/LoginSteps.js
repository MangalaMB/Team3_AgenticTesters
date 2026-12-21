import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures.js";

const { Given, When, Then } = createBdd(test);

Given("Admin is on login Page", async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
});

When(
  "Admin clicks login button after entering  a valid credential",
  async ({ loginPage, excelReader }) => {
    const credentials = excelReader.getExcelData("Login", "validCredentials");
    await loginPage.enterCredentials(
      credentials.Username,
      credentials.Password,credentials.Role
    );
  },
);

Then("Admin should land on home page", async ({ page }) => {
  await expect(page).toHaveURL(
    "https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/",
  );
});

Given('Admin is on the browser', async ({page}) => {
  
});

When('Admin enters the Valid LMS app URL', async ({loginPage}) => {
  await loginPage.navigateToLoginPage();
});

Then('Admin should land on the login page', async ({loginPage}) => {
  await loginPage.verifyLoginPage();
});

//login tc02
// Given('Admin is on the browser', async ({ page }) => {
//   expect(page).toBeDefined();
// });
 When('Admin enters the Invalid LMS app URL', async ({loginPage}) => {
  await loginPage.navigateToInvalidUrl(process.env.INVALID_URL);
});

 Then('Admin should receive application error', async ({page}) => {
  await expect(page).toHaveTitle(/No such app|Application Error|404/i);// expect(response.status()).toBe(404);
  
});

//tc03
Then('HTTP response >= {int}. Then the link is broken', async ({}, arg) => {
  // Step: Then HTTP response >= 400. Then the link is broken
  // From: features/Login.feature:25:5
});

//tc04 no seperate locator for application title as its a image 
Then('Admin should see  LMS - Learning Management System', async ({loginPage}) => {
  await expect(loginPage.applicationTitle).toBeVisible();
});

//tc05
Then('Admin should see Application Logo', async ({loginPage}) => {
  await expect(loginPage.applicationLogo).toBeVisible();
});

//tc06 No seperate locator for companyName as its an whole image thats includes logo,title and company name so i used getByRole('img') to locate it
Then('Admin should see company name below the app name', async ({loginPage}) => {
  await expect(loginPage.companyName).toBeVisible();
});

//tc07
Then('Admin should see Please login to LMS application', async ({loginPage}) => {
  await expect(loginPage.page.getByText('Please login to LMS application')).toBeVisible();
});

//tc08
Then('Admin should see two text field', async ({loginPage}) => {
  await expect(loginPage.textFields).toHaveCount(2);
});

//tc09
Then('Admin should see one dropdown', async ({loginPage}) => {
  await expect(loginPage.roleDropdown).toBeVisible();
});

//tc10
Then('Admin should see {string} in the first text field', async ({loginPage}, arg) => {
  await expect(loginPage.username).toHaveAccessibleName(arg);
});

//tc11
Then('Admin should see {string} in the second text field', async ({loginPage}, arg) => {
  await expect(loginPage.password).toHaveAccessibleName(arg);
});

//tc12
Then('Admin should see asterisk mark\\(*) symbol next to text for user field', async ({loginPage}) => {
  await expect(loginPage.asteriskForUserField).toBeVisible();
  await expect(loginPage.asteriskForUserField).toContainText('*');
});

//tc13
Then('Admin should see asterisk mark symbol next to password text', async ({loginPage}) => {
  await expect(loginPage.asteriskForPasswordField).toBeVisible();
  await expect(loginPage.asteriskForPasswordField).toContainText('*');
});

//tc14
Then('Admin should see {string} placeholder in dropdown', async ({loginPage}, arg) => {
  await expect(loginPage.roleSelect).toContainText(arg);
});

//tc15
Then('Admin should see {string}, {string} ,{string} options in dropdown', async ({loginPage}, arg, arg1, arg2) => {
  await loginPage.openRoleDropdown();
  await expect(loginPage.roleOptions).toHaveText([arg, arg1, arg2]);
}); // From: features/Login.feature:96:5

//tc16
Then('Admin should see login form on the centre of the page', async ({loginPage}) => {
  const offset = await loginPage.getFormHorizontalOffset();
  expect(offset).toBeLessThan(10); 
  // From: features/Login.feature:102:5
});

//tc17 have to fix this step 
Then('Username , Password labels and select the role should be left-aligned above their respective input fields', async ({loginPage}) => {
  expect(await loginPage.isLabelLeftAlignedAbove(loginPage.userLabel, loginPage.username)).toBe(true);
  expect(await loginPage.isLabelLeftAlignedAbove(loginPage.passwordLabel, loginPage.password)).toBe(true);
  expect(await loginPage.isLabelLeftAlignedAbove(loginPage.roleLabel, loginPage.roleSelect)).toBe(true);
}); // From: features/Login.feature:108:5


//tc18
Then('Admin should see login button', async ({loginPage}) => {
  await expect(loginPage.loginButton).toBeVisible();
  // Step: Then Admin should see login button
  // From: features/Login.feature:114:5
});

//tc19
Then('Admin should see user text in gray color', async ({loginPage}) => {
 await expect(loginPage.userLabel).toHaveCSS('color', 'rgba(0, 0, 0, 0.54)');
});
  //await expect(loginPage.userLabel).toHaveCSS('color', 'gray');
  // From: features/Login.feature:120:5

//tc20
Then('Admin should see password text in gray color', async ({ loginPage }) => {
  await expect(loginPage.passwordLabel).toHaveCSS('color', 'rgba(0, 0, 0, 0.54)');
}); // From: features/Login.feature:125:5

//tc22
When('Admin clicks login button after entering special character in username', async ({loginPage}) => {
  await loginPage.enterCredentials('!@#$%^&*()', 'validPassword', 'Admin');
});

Then('Admin should see Error message Invalid username and password Please try again', async ({loginPage}) => {
  await expect(loginPage.errorMessage('Invalid username and password')).toBeVisible();
});

//tc23
When('Admin has entered only the password and selected a role', async ({ loginPage, excelReader }) => {
  const credentials = excelReader.getExcelData("Login", "validCredentials");
  await loginPage.enterCredentials('', credentials.Password, credentials.Role);
}); // From: features/Login.feature:145:5

Then('Admin should see Error message Please enter your user name', async ({loginPage}) => {
  await expect(loginPage.errorMessage('Please enter your user name')).toBeVisible();
});// From: features/Login.feature:146:5

//tc24
When('Admin has entered only the username and selected a role', async ({ loginPage, excelReader }) => {
  const credentials = excelReader.getExcelData("Login", "validCredentials");
  await loginPage.enterCredentials(credentials.Username, '', credentials.Role);
}); // From: features/Login.feature:151:5

Then('Admin should see Error message Please enter your password', async ({loginPage}) => {
  await expect(loginPage.errorMessage('Please enter your password')).toBeVisible();
  // From: features/Login.feature:152:5
});

//tc25
When('Admin clicks login button after entering valid username , role and wrong password', async ({ loginPage, excelReader }) => {
  const credentials = excelReader.getExcelData("Login", "validCredentials");
  await loginPage.enterCredentials(credentials.Username, 'WrongPass123', credentials.Role);
}); // From: features/Login.feature:157:5

//tc26
When('Admin has entered a valid username and password without selecting a role', async ({ loginPage, excelReader }) => {
  const credentials = excelReader.getExcelData("Login", "validCredentials");
  await loginPage.enterCredentials(credentials.Username, credentials.Password, '');
}); // From: features/Login.feature:163:5

Then('Admin should see Error Message Please select your role', async ({ loginPage }) => {
  await expect(loginPage.errorMessage('Please select your role')).toBeVisible(); //getByText('Select the roleSelect the role * Please select your Role')
}); // From: features/Login.feature:164:5

//tc27
When('Admin clicks login in button after selecting a invalid role and entering valid username ,password', async ({ loginPage, excelReader }) => {
  const credentials = excelReader.getExcelData("Login", "validCredentials");
  await loginPage.enterCredentials(credentials.Username, credentials.Password, 'Student');
});

Then('Admin should see Error Message Please select correct role', async ({ loginPage }) => {
  await expect(loginPage.errorMessage('Please select correct role')).toBeVisible();
});

// When('Admin clicks login in button after entering  a valid credential through keyboard', async ({loginPage, excelReader}) => {
//   const credentials = excelReader.getExcelData("Login", "validCredentials");
//   await loginPage.loginWithKeyboard(credentials.Username, credentials.Password, credentials.Role);
// });

// When('Admin clicks login in button after entering  a valid credential through mouse', async ({loginPage, excelReader}) => {
//   const credentials = excelReader.getExcelData("Login", "validCredentials");
//   await loginPage.loginWithMouse(credentials.Username, credentials.Password, credentials.Role);
// });
// Then('Admin should land on homePage', async ({loginPage}) => {
//   await expect(loginPage.page).toHaveURL('https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/');
// });


