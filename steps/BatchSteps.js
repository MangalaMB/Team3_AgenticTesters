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

Then ('Admin should see the disabled "Delete" icon under the header', async ({ batchPage }) => {
  await expect(batchPage.getGroupDeleteIcon()).toBeDisabled();
});

Then('Admin should see pagination controls below the data table', async ({ batchPage }) => {
  await expect(batchPage.getPaginationControls()).toBeVisible();
});

Then('Admin should see an edit icon in each row of the batch table', async ({ batchPage }) => {
  await expect(batchPage.getEditIcons()).toBeVisible();
});

Then('Admin should see the delete icon in each row', async ({ batchPage }) => {
  const deleteIcons = await batchPage.getDeleteIcons();
  await expect(deleteIcons).toBeVisible();
});

Then ('Admin should see the checkbox in each row', async ({ batchPage }) => {
  const checkboxes = await batchPage.getCheckboxes();
  await expect(checkboxes).toBeVisible();
});

Then(
  "Admin should see the datatable headers {string}, {string}, {string}, {string}, {string}, {string}",
  async (
    { batchPage },
    batchName,
    batchDescription,
    batchStatus,
    numberOfClasses,
    programName,
    editDelete,
  ) => {
    const expectedHeaders = [
      batchName,
      batchDescription,
      batchStatus,
      numberOfClasses,
      programName,
      editDelete,
    ];

    for (const header of expectedHeaders) {
      await expect(
        batchPage.getDataTableHeaders().filter({ hasText: header }),
      ).toBeVisible();
    }
  },
);

Then ('Admin should see the checkbox in the datatable header row', async ({ batchPage }) => {
  const headerCheckbox = await batchPage.getHeaderCheckbox();
  await expect(headerCheckbox).toBeVisible();
});

Then ('Admin should see the sort icon next to all Datatable headers', async ({ batchPage }) => {
  await expect(batchPage.getBatchNameSortIcon()).toBeVisible();
  await expect(batchPage.getBatchDescriptionSortIcon()).toBeVisible();
  await expect(batchPage.getBatchStatusSortIcon()).toBeVisible();
  await expect(batchPage.getNumberOfClassesSortIcon()).toBeVisible();
  await expect(batchPage.getProgramNameSortIcon()).toBeVisible();
} );