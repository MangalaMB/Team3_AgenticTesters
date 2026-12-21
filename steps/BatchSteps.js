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









































































































































































































































































































Given('Admin is on the batch page', async ({ batchPage }) => {
  await expect(batchPage.page).toHaveURL(/batch/);
});

When('Admin enters the batch name in the search box', async ({}) => {
  // Step: When Admin enters the batch name in the search box
  // From: features/Batch.feature:81:6
});

Then('Admin should see the filtered batch details based on the batch name in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the batch name in the data table
  // From: features/Batch.feature:82:6
});

When('Admin enters the batch description in the search box', async ({}) => {
  // Step: When Admin enters the batch description in the search box
  // From: features/Batch.feature:86:7
});

Then('Admin should see the filtered batch details based on the batch description in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the batch description in the data table
  // From: features/Batch.feature:87:7
});

When('Admin enters the program name in the search box', async ({}) => {
  // Step: When Admin enters the program name in the search box
  // From: features/Batch.feature:91:8
});

Then('Admin should see the filtered batch details based on the program name in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the program name in the data table
  // From: features/Batch.feature:92:8
});

When('Admin enters the number of classes in the search box', async ({}) => {
  // Step: When Admin enters the number of classes in the search box
  // From: features/Batch.feature:96:9
});

Then('Admin should see the filtered batch details based on the number of classes in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the number of classes in the data table
  // From: features/Batch.feature:97:9
});

When('Admin enters a non-existing batch name', async ({}) => {
  // Step: When Admin enters a non-existing batch name
  // From: features/Batch.feature:101:9
});
Then('Admin should see no results displayed', async ({}) => {
  // Step: Then Admin should see no results displayed
  // From: features/Batch.feature:102:9
});

When('Admin enters the batch status in the search text box', async ({}) => {
  // Step: When Admin enters the batch status in the search text box
  // From: features/Batch.feature:106:9
});

Then('Admin should see the filtered batches by batch status in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batches by batch status in the data table
  // From: features/Batch.feature:107:9
});

When('Admin clicks on Arrow next to batch name', async ({}) => {
  // Step: When Admin clicks on Arrow next to batch name
  // From: features/Batch.feature:113:9
});

Then('Admin should See the batch details sorted by batch Name in Ascending order', async ({}) => {
  // Step: Then Admin should See the batch details sorted by batch Name in Ascending order
  // From: features/Batch.feature:114:9
});

Given('Admin is in Batch page where Batch names are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in Batch page where Batch names are sorted in ascending order
  // From: features/Batch.feature:117:9
});

Then('Admin should See the batch Name is sorted in Descending order', async ({}) => {
  // Step: Then Admin should See the batch Name is sorted in Descending order
  // From: features/Batch.feature:119:9
});

When('Admin clicks on Arrow next to batch description', async ({}) => {
  // Step: When Admin clicks on Arrow next to batch description
  // From: features/Batch.feature:123:9
});

Then('Admin should See the batch Description is sorted in Ascending order', async ({}) => {
  // Step: Then Admin should See the batch Description is sorted in Ascending order
  // From: features/Batch.feature:124:9
});

Given('Admin is in Batch page where Batch descriptions are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in Batch page where Batch descriptions are sorted in ascending order
  // From: features/Batch.feature:127:9
});
Then('Admin  should See the batch Description is sorted in Descending order', async ({}) => {
  // Step: Then Admin  should See the batch Description is sorted in Descending order
  // From: features/Batch.feature:129:9
});

When('Admin clicks on Arrow next to Number of classes', async ({}) => {
  // Step: When Admin clicks on Arrow next to Number of classes
  // From: features/Batch.feature:133:9
});

Then('Admin should see the batch details sorted by number of classes in ascending order', async ({}) => {
  // Step: Then Admin should see the batch details sorted by number of classes in ascending order
  // From: features/Batch.feature:134:9
});

Given('Admin is in batch page where number of classes are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in batch page where number of classes are sorted in ascending order
  // From: features/Batch.feature:137:9
});

Then('Admin should see the batch details sorted by number of classes in descending order', async ({}) => {
  // Step: Then Admin should see the batch details sorted by number of classes in descending order
  // From: features/Batch.feature:139:9
});

When('Admin clicks on Arrow next to batch status', async ({}) => {
  // Step: When Admin clicks on Arrow next to batch status
  // From: features/Batch.feature:143:9
});

Then('Admin should see the batch status sorted in Ascending order', async ({}) => {
  // Step: Then Admin should see the batch status sorted in Ascending order
  // From: features/Batch.feature:144:9
});

Given('Admin is in batch page where batch status are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in batch page where batch status are sorted in ascending order
  // From: features/Batch.feature:147:9
});

Then('Admin should see the batch status sorted in Descending order', async ({}) => {
  // Step: Then Admin should see the batch status sorted in Descending order
  // From: features/Batch.feature:149:9
});
