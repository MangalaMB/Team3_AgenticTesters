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

Given("Batch-Admin is on the home page", async ({ page }) => {
  await expect(page).toHaveURL(
    "https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/",
  );
});

When('Admin clicks "Batch" on the navigation bar', async ({ batchPage }) => {
  await batchPage.clickBatch();
});

When('Admin clicks "Batch" on the navigation bar and lands on the Manage Batch page', async ({ batchPage }) => {
  await batchPage.clickBatch();
  await batchPage.getAddNewBatchSubMenu().click();
  await batchPage.getAddNewBatchCloseButton().click();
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
});

When('Admin clicks on "Add New batch" under the "Batch" menu bar', async ({ batchPage }) => {
  await batchPage.clickAddNewBatch();
});

Then('Admin should see the batch name field', async ({ batchPage }) => {
  await expect(batchPage.getBatchNameField()).toBeVisible();
});

Then('Admin should see the number of classes field', async ({ batchPage }) => {
  await expect(batchPage.getNumberOfClassesField()).toBeVisible();
});

Then('Admin should see the description field', async ({ batchPage }) => {
  await expect(batchPage.getDescriptionField()).toBeVisible();
});

Then('Admin should see the program status field with dropdown', async ({ batchPage }) => {
  await expect(batchPage.getProgramNameDropdown()).toBeVisible();
});

Then('Admin should see the status radio button', async ({ batchPage }) => {
  await expect(batchPage.getStatusRadioButtons()).toBeVisible();
});

Given('Admin is on Batch Details dialog box', async ({ batchPage }) => {
  await batchPage.clickAddNewBatch();
  await expect(batchPage.getBatchDetailsDialog()).toBeVisible();
});

When('Admin selects Program name present in the dropdown', async ({ batchPage }) => {
  await batchPage.selectProgramNameFromDropdown("SDETqxi");
});

Then('Admin should see selected Program name in the batch name prefix box', async ({ batchPage }) => {
  const selectedProgramName = await batchPage.getSelectedProgramName();
  const batchNamePrefix = await batchPage.getBatchNamePrefix();
  await expect(batchNamePrefix).toHaveValue(selectedProgramName);
});

When('Admin enters alphabets in batch name suffix box', async ({ batchPage }) => {
  await batchPage.enterBatchNameSuffix("ABC");
});

Then('Admin should get error message below the text box of respective field', async ({ batchPage }) => {
  const errorMessage = await batchPage.getBatchNameSuffixErrorMessage();
  await expect(errorMessage).toHaveText("This field accept only numbers and max 5 count. ");
});

Then('Admin should see empty text box', async ({ batchPage }) => {
  const batchNamePrefix = await batchPage.getBatchNamePrefix();
  await expect(batchNamePrefix).toHaveValue("");
});

When('Admin enters the data only to the mandatory fields and clicks save button', async ({ batchPage }) => {
  await batchPage.selectProgramNameFromDropdown("SDETqxi");
  await batchPage.enterBatchNameSuffix("113");
  await batchPage.clickActiveStatusRadioButton();
  await batchPage.enterNumberOfClasses("5");
  await batchPage.clickSaveButton();
});

Then('Admin should get a successful message', async ({ batchPage }) => {
  //Created successfully and now deleting for next run.  
  await batchPage.searchBatchByName("SDETqxi-113");
  await batchPage.getDeleteIcons().click();
});

When('Admin leaves blank one of the mandatory fields', async ({ batchPage }) => {
  await batchPage.enterBatchNameSuffix("");
  await batchPage.enterNumberOfClasses("10");
});

Then('Admin should get a error message on the respective mandatory field', async ({ batchPage }) => {
  await batchPage.clickSaveButton();
  const errorMessage = await batchPage.getBatchNameSuffixErrorMessage();
  await expect(errorMessage).toHaveText("Batch Name is required.");
});

When('Admin enters the valid data to all the mandatory fields and click cancel button', async ({ batchPage }) => {
  await batchPage.enterBatchNameSuffix("001");
  await batchPage.enterNumberOfClasses("10");
  await batchPage.clickCancelButton();
});

Then('Admin should see the batch details popup closes without creating any batch', async ({ batchPage }) => {
  await expect(batchPage.getBatchDetailsDialog()).toBeHidden();
});

When('Admin clicks on the close icon', async ({ batchPage }) => {
  await batchPage.clickCloseIcon();
});

Then('batch details pop up closes', async ({ batchPage }) => {
  await expect(batchPage.getBatchDetailsDialog()).toBeHidden();
});

When('Admin clicks the edit icon', async ({ batchPage }) => {
  await batchPage.clickBatch();
  await batchPage.getAddNewBatchSubMenu().click();
  await batchPage.getAddNewBatchCloseButton().click();
  await batchPage.clickEditIcon();
});

Then('Admin should see the Batch details dialog box', async ({ batchPage }) => {
  await expect(batchPage.getBatchDetailsDialog()).toBeVisible();
});

Then('Admin should see batch name value field is disabled for editing', async ({ batchPage }) => {
  const batchNameReadOnly = await batchPage.getBatchNameReadOnly();
  await expect(batchNameReadOnly).toBeDisabled();
});

When('Admin Updates any fields with invalid data and click save button', async ({ batchPage }) => {
  //await batchPage.enterNumberOfClasses("invalid");
  await batchPage.clickSaveButton();
});

Then('Admin should get a error message under the respective field', async ({ batchPage }) => {
  const errorMessage = await batchPage.getNumberOfClassesErrorMessage();
  await expect(errorMessage).toHaveText("Number of classes is required.");
});

When('Admin clicks save button after updating with valid data', async ({ batchPage }) => {
  await batchPage.getAddNewBatchSubMenu().click();
  await batchPage.getAddNewBatchCloseButton().click();
  await batchPage.searchBatchByName("SDETqxi");
  await batchPage.clickEditIcon();
  await batchPage.enterNumberOfClasses("13");
  await batchPage.clickSaveButton();
});

Then('Admin should get a successful message for editing the batch', async ({ batchPage }) => {
  await batchPage.searchBatchByName("SDETqxi");
});

When('Admin clicks cancel button after updating with valid data', async ({ batchPage }) => {
  await batchPage.enterNumberOfClasses("20");
  await batchPage.clickCancelButton();
});

Then('Admin should see the batch details popup closes without editing the batch', async ({ batchPage }) => {
  await expect(batchPage.getBatchDetailsDialog()).toBeHidden();
});

When('Admin clicks the delete Icon on any row', async ({ batchPage }) => {
  await batchPage.clickDeleteIcon();
});

Then('Admin should see the confirm alert box with yes and no button', async ({ batchPage }) => {
  await expect(batchPage.getDeleteConfirmationPopup()).toBeVisible();
});

Given('Admin is on the batch confirm popup page', async ({ batchPage }) => {
  await batchPage.clickDeleteIcon();
  await expect(batchPage.getDeleteConfirmationPopup()).toBeVisible();
});

When('Admin clicks yes button after clicking delete icon', async ({ batchPage }) => {
  await batchPage.clickDeleteIcon();
  await expect(batchPage.getDeleteConfirmationPopup()).toBeVisible();
  await batchPage.clickYesButtonOnDeleteConfirmation();
});

Then('Admin should see the successful message and the batch should be deleted', async ({ batchPage }) => {
  await batchPage.searchBatchByName("SDETqxi");
});

When('Admin clicks no button after clicking delete icon', async ({ batchPage }) => {
  await batchPage.clickDeleteIcon();
  await expect(batchPage.getDeleteConfirmationPopup()).toBeVisible();
  await batchPage.clickNoButtonOnDeleteConfirmation();
});

Then('Admin should see the alert box closed and the batch is not deleted', async ({ batchPage }) => {
  await expect(batchPage.getDeleteConfirmationPopup()).toBeHidden();
});

When('Admin clicks on the close icon on delete confirmation', async ({ batchPage }) => {
  await batchPage.clickDeleteIcon();
  await expect(batchPage.getDeleteConfirmationPopup()).toBeVisible();
  await batchPage.clickCloseIconOnDeleteConfirmation();
});

Then('Admin should see the alert box closed', async ({ batchPage }) => {
  await expect(batchPage.getDeleteConfirmationPopup()).toBeHidden();
});

Given('Admin is on batch page', async ({ batchPage }) => {
  await batchPage.clickBatch();
  await expect(batchPage.getManageBatchHeading()).toBeVisible();
});

When('Admin selects more than one batch by clicking on the checkbox', async ({ batchPage }) => {
  await batchPage.selectMultipleBatches();
});

Then('Admin should see the Multiple delete box enabled under manage batch', async ({ batchPage }) => {
  await expect(batchPage.getGroupDeleteIcon()).toBeEnabled();
});

When('Admin clicks on the delete button on the left top of the batch page', async ({ batchPage }) => {
  await batchPage.getCheckboxes().click();
  await batchPage.clickGroupDeleteIcon();
});

Then('Admin lands on Confirmation form', async ({ batchPage }) => {
  await expect(batchPage.getDeleteConfirmationPopup()).toBeVisible();
});

When('Admin clicks the next page option ">"', async ({ batchPage }) => {
  await batchPage.clickNextPage();
});

Then('Admin should see the Next enabled link', async ({ batchPage }) => {
  await expect(batchPage.getNextPageLink()).toBeEnabled();
});


When('Admin clicks the last page option ">>"', async ({ batchPage }) => {
  await batchPage.clickLastPage();
});

Then('Admin should see the last page link with next page link disabled on the table', async ({ batchPage }) => {
  await expect(batchPage.getNextPageLink()).toBeDisabled();
});

Given('Admin is on the batch table on any page except the first page', async ({ batchPage }) => {
  await batchPage.clickBatch();
  await batchPage.getAddNewBatchSubMenu().click();
  await batchPage.getAddNewBatchCloseButton().click();
  await expect(batchPage.getManageBatchHeading()).toBeVisible();
  await expect(batchPage.getPaginationControls()).toBeVisible();
  await batchPage.clickNextPage();
});

When('Admin clicks the previous page option "<"', async ({ batchPage }) => {
  await batchPage.getSecondPageLink().click();
});

Then('Admin should see the previous page on the table', async ({ batchPage }) => {
  await expect(batchPage.getPreviousPageLink()).toBeEnabled();
});

Given('Admin is on the batch page with multiple pages of batch record', async ({ batchPage }) => {
  await batchPage.clickBatch();  
  await batchPage.getAddNewBatchSubMenu().click();
  await batchPage.getAddNewBatchCloseButton().click();
  await expect(batchPage.getManageBatchHeading()).toBeVisible();
  await expect(batchPage.getPaginationControls()).toBeVisible();
  await batchPage.clickNextPage();
});

When('Admin clicks first page link on the data table', async ({ batchPage }) => {
  await batchPage.clickFirstPage();
});

Then('Admin should see the Previous arrow "<" disabled', async ({ batchPage }) => {
  await expect(batchPage.getPreviousPageLink()).toBeDisabled();
});

Given('Admin is on any page except the first page of batch table', async ({ batchPage }) => {
  await batchPage.clickBatch();  
  await batchPage.getAddNewBatchSubMenu().click();
  await batchPage.getAddNewBatchCloseButton().click();
  await expect(batchPage.getManageBatchHeading()).toBeVisible();
  await expect(batchPage.getPaginationControls()).toBeVisible();
  await batchPage.clickNextPage();
});

When('Admin clicks the first page option "<<"', async ({ batchPage }) => {
  await batchPage.clickFirstPage();
});

Then('Admin should see the very first page on the data table', async ({ batchPage }) => {
  await expect(batchPage.getFirstPageLink()).toBeEnabled();
  await expect(batchPage.getPreviousPageLink()).toBeDisabled();
});