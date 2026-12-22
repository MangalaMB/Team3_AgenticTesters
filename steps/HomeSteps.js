// import { createBdd } from "playwright-bdd";
// import { expect } from "@playwright/test";
// import { test } from "../fixtures/fixtures.js";

// const { Given, When, Then } = createBdd(test);

// Given('Admin gives the valid LMS portal URL', async ({loginPage}) => {
// await loginPage.navigateToLoginPage();
// });

// When('Admin clicks login in button after entering  a valid credential', 
//   async ({ loginPage, excelReader }) => {
//     const credentials = excelReader.getExcelData("Login", "validCredentials");
//     await loginPage.enterCredentials(
//       credentials.Username,
//       credentials.Password,credentials.Role
//     );
// });

// Then('Admin should see LMS -Learning management system as title', async ({homePage}) => {
//      await expect(homePage.lmsTitle).toBeVisible();
// });

// Then('LMS title should be on the top left corner of page', async ({homePage}) => {
  
//   const box = await homePage.lmsTitle.boundingBox();

//   expect(box.x).toBeLessThan(125);
//   expect(box.y).toBeLessThan(70);

// });

// Then('Admin should see correct spelling in navigation bar text', async ({homePage}) => {
//   await expect(homePage.lmsTitle).toHaveText('LMS - Learning Management System');
// });

// Then('Admin should see correct spelling and space in LMS title', async ({homePage}) => {
  
//   await expect(homePage.lmsTitle).toHaveText(/^ LMS - Learning Management System $/);

// });


// Then('Admin should see the navigation bar text on the top right side', async ({homePage}) => {
//   const box = await homePage.lmsTitle.boundingBox();

//   expect(box.x).toBeLessThan(530);
//   expect(box.y).toBeLessThan(20);


// });


/**************
**************/

import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures.js";

const { Given, When, Then } = createBdd(test);

Given('Admin gives the valid LMS portal URL', async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
});

When('Admin clicks login in button after entering  a valid credential', 
  async ({ loginPage, excelReader }) => {
    const credentials = excelReader.getExcelData("Login", "validCredentials");
    await loginPage.enterCredentials(
      credentials.Username,
      credentials.Password,
      credentials.Role
    );
});

// @TileLMS
Then('Admin should see LMS -Learning management system as title', async ({ homePage }) => {
  await expect(homePage.lmsTitle).toBeVisible();
});

// @TileAlignment
Then('LMS title should be on the top left corner of page', async ({ homePage }) => {
  await homePage.verifyTitleTopLeftAlignment();
});

// @TileLMSspell
Then('Admin should see correct spelling in navigation bar text', async ({ homePage }) => {
  const actualNavTexts = await homePage.getAllNavBarTexts();
  expect(actualNavTexts).toEqual(['Home', 'Program', 'Batch', 'Logout']);
});

// @TileLMSspellnSpace
Then('Admin should see correct spelling and space in LMS title', async ({ homePage }) => {
  const rawTitle = await homePage.getRawTitleText();
  expect(rawTitle.trim()).toBe('LMS - Learning Management System');
});

// @TileNavigationAlignment
Then('Admin should see the navigation bar text on the top right side', async ({ homePage }) => {
  await homePage.verifyNavBarTopRightAlignment();
});

// @TileHomeFirst

Then('Admin should see home in the 1st place', async ({ homePage }) => {
  // Verify the 1st navigation item is visible and its text is 'Home'
  await expect(homePage.firstNavItem).toBeVisible();
  await expect(homePage.firstNavItem).toHaveText('Home');

  // Optional: Verify the full left-to-right order of all 4 navigation items
  await expect(homePage.navBarItems).toHaveText(['Home', 'Program', 'Batch', 'Logout']);
});

Then('Admin should see program in the 2nd place', async ({ homePage }) => {
  // Verify the 2nd navigation item is visible and its text is 'Program'
  await expect(homePage.secondNavItem).toBeVisible();
  await expect(homePage.secondNavItem).toHaveText('Program');

  // Optional: Verify the full left-to-right order of all 4 navigation items
  await expect(homePage.navBarItems).toHaveText(['Home', 'Program', 'Batch', 'Logout']);
});

Then('Admin should see batch in the 3rd place', async ({ homePage }) => {
  // Verify the 3rd navigation item is visible and its text is 'Batch'
  await expect(homePage.thirdNavItem).toBeVisible();
  await expect(homePage.thirdNavItem).toHaveText('Batch');

  // Optional: Verify the full left-to-right order of all 4 navigation items
  await expect(homePage.navBarItems).toHaveText(['Home', 'Program', 'Batch', 'Logout']);
});

Then('Admin should see logout in the 4th place', async ({ homePage }) => {
  // Verify the 4th navigation item is visible and its text is 'Logout'
  await expect(homePage.fourthNavItem).toBeVisible();
  await expect(homePage.fourthNavItem).toHaveText('Logout');

  // Optional: Verify the full left-to-right order of all 4 navigation items
  await expect(homePage.navBarItems).toHaveText(['Home', 'Program', 'Batch', 'Logout']);
});
  
Then('Admin should see welcome message with user name and role', async ({ homePage }) => {
  await homePage.verifyWelcomeMessage();
});

//testcase passed but not fully verified for Active and inactive user(screenshot needed for bug))
Then('Admin should see bar chart for Active and inactive user', async ({ homePage }) => {
  await expect(homePage.dashboardHeading).toBeVisible();
  await expect(homePage.userBarChart).toBeVisible();
  await expect(homePage.userBarChart).toHaveAttribute('ng-reflect-chart-type', 'bar');
  
});

Then('Admin should see user count Note count includes Active and inactive', async ({ homePage }) => {
  await homePage.verifyUserCountNote();
});

Then('Admin should see program count Note count includes Active and inactive', async ({ homePage }) => {
  await homePage.verifyProgramCountNote();
});

Then('Admin should see Staff count', async ({ homePage }) => {
  await homePage.verifyStaffCountNote();
});

Then('Admin should see Batch count', async ({ homePage }) => {
  await homePage.verifyBatchCountNote();
});

Then('Admin should see the Staff Data table', async ({ homePage }) => {
  
  await homePage.verifyStaffTablePresence();
});

