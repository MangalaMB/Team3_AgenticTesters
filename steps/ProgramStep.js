import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures.js";

const { Given, When, Then } = createBdd(test);

Given('Admin is logged in to LMS Portal', async ({ loginPage,excelReader}) => {
    await loginPage.navigateToLoginPage();
      const credentials = excelReader.getExcelData("Login", "validCredentials");
    await loginPage.enterCredentials(
      credentials.Username,
      credentials.Password,credentials.Role
    );
  },
);


When('Admin clicks Program on the navigation bar', async ({ programPage }) => {
 await programPage.clickProgram();

});

Then('Admin should be navigated to Program page', async ({ page }) => {
   await expect(page).toHaveURL(/program/);
});

Then('Admin should see Add New Program submenu in the menu bar', async ({ programPage }) => {
  await expect(programPage.addNewProgram).toBeVisible();
});
Then('Admin should see the heading {string}', async ({ programPage }, heading) => {
await expect(programPage.manageProgram).toHaveText(heading);
});

Then('Admin should see the Manage Program heading aligned to the left', async ({ programPage }) => {
  await expect(programPage.manageProgram).toHaveCSS("text-align", "left");

});