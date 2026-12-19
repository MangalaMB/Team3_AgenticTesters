import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures.js";

const { Given, When, Then } = createBdd(test);

Given('Batch-Admin is logged in to the LMS Portal', async ({ loginPage,excelReader}) => {
    await loginPage.navigateToLoginPage();
      const credentials = excelReader.getExcelData("Login", "validCredentials");
    await loginPage.enterCredentials(
      credentials.Username,
      credentials.Password,credentials.Role
    );
  },
);

Given("Batch-Admin is on the home page after login", async ({ page }) => {
  await expect(page).toHaveURL(
    "https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/",
  );
});

When('Admin clicks "Batch" on the navigation bar', async ({ batchPage }) => {
  await batchPage.clickBatch();
});

Then("Admin should be in the Manage Batch page", async ({ page }) => {
  await expect(page).toHaveURL(/batch/);
});


Then("Admin should see the sub-menu {string}", async ({ batchPage }, subMenu) => {
  await expect(await batchPage.getAddNewBatchSubMenu()).toContainText(subMenu);
});


Then('Admin should see the "Manage Batch" Heading', async ({ batchPage }) => {
    await expect(batchPage.getManageBatchHeading()).toBeVisible();
});
