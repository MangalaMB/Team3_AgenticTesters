import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures.js";

const { Given, When, Then } = createBdd(test);

let uniqueProgramName;
When("Admin clicks Program on the navigation bar", async ({ programPage }) => {
  await programPage.navigateToProgramPage();
});

Then("Admin should be navigated to Program page", async ({ page }) => {
  await expect(page).toHaveURL(/program/);
});

Then(
  "Admin should see Add New Program submenu in the menu bar",
  async ({ programPage }) => {
    await expect(programPage.addNewProgram).toBeVisible();
  },
);
Then(
  "Admin should see the heading {string}",
  async ({ programPage }, heading) => {
    await expect(programPage.manageProgram).toHaveText(heading);
  },
);

Then(
  "Admin should see the Manage Program heading aligned to the left",
  async ({ programPage }) => {
    const box = await programPage.manageProgram.boundingBox();

    expect(box.x).toBeLessThan(300);
    expect(box.y).toBeLessThan(120);
  },
);

Then(
  "Admin should see the Multiple Delete button disabled at the top left",
  async ({ programPage }) => {
    await expect(programPage.multipleDeleteButton).toBeDisabled();
  },
);
Then("Admin should see Search bar", async ({ programPage }) => {
  await expect(programPage.searchBox).toBeVisible();
});
Then(
  "Admin should see {string} placeholder text",
  async ({ programPage }, placeholder) => {
    await expect(programPage.searchBox).toHaveAttribute(
      "placeholder",
      placeholder,
    );
  },
);
Then(
  "Admin should see the following column headers on Manage Program page",
  async ({ programPage }, dataTable) => {
    const expectedHeaders = dataTable.raw().flat();

    const actualHeaders = await programPage.tableHeaders.allTextContents();

    expect(actualHeaders.map((header) => header.trim())).toEqual(
      expectedHeaders,
    );
  },
);
Then(
  "Admin should see the checkbox beside Program Name column header in an unchecked state",
  async ({ programPage }) => {
    await expect(programPage.checkbox).not.toBeChecked();
  },
);
Then(
  "Admin should see check box default state as unchecked on the left side in all rows against program name",
  async ({ programPage }) => {
    const checkboxes = await programPage.rowCheckboxes.all();

    for (const checkbox of checkboxes) {
      await expect(checkbox).toHaveAttribute("aria-checked", "false");
    }
  },
);

Then(
  "Admin should see sort icons beside all column headers except Edit and Delete",
  async ({ programPage }) => {
    const headers = await programPage.tableHeaders.all();

    for (const header of headers) {
      const headerText = (await header.innerText()).trim();

      if (headerText.includes("Edit") || headerText.includes("Delete")) {
        await expect(header.locator("p-sorticon")).toHaveCount(0);
      } else {
        await expect(header.locator("p-sorticon")).toBeVisible();
      }
    }
  },
);
Then(
  "Admin should see the Edit and Delete icons on each row of the data table",
  async ({ programPage }) => {
    const rowCount = await programPage.tableRows.count();

    for (let i = 0; i < rowCount; i++) {
      await expect(programPage.editIcons.nth(i)).toBeVisible();
      await expect(programPage.deleteIcons.nth(i)).toBeVisible();
    }
  },
);
Then(
  "Admin should see the pagination information and controls below the table",
  async ({ programPage }) => {
    await expect(programPage.paginationInfo).toBeVisible();
    await expect(programPage.footerMessage).toBeVisible();
  },
);

Then(
  "Admin should see the footer message showing the total number of programs",
  async ({ programPage }) => {
    await expect(programPage.footerMessage).toBeVisible();
  },
);
Given(
  "Admin navigates to program page after logged in",
  async ({ programPage }) => {
    await programPage.navigateToProgramPage();
  },
);

When(
  "Admin clicks on Add New Program under the Program menu bar",
  async ({ programPage }) => {
    await programPage.addNewProgram.click();
  },
);

Then("Admin should see Program Details dialog", async ({ programPage }) => {
  await expect(programPage.programDetailsTitle).toBeVisible();
});

Then("Admin should see the title {string}", async ({ programPage }, title) => {
  await expect(programPage.programDetailsTitle).toHaveText(title);
});

Then(
  "Admin should see red asterisks beside Name and Status fields",
  async ({ programPage }) => {
    await expect(programPage.mandatoryAsterisks).toHaveCount(2);

    for (const asterisk of await programPage.mandatoryAsterisks.all()) {
      await expect(asterisk).toBeVisible();
    }
  },
);
Then("Admin should see the Name text box", async ({ programPage }) => {
  await expect(programPage.nameTextBox).toBeVisible();
});
Then("Admin should see the Description text box", async ({ programPage }) => {
  await expect(programPage.descriptionTextBox).toBeVisible();
});

Then(
  "Admin should see Active and Inactive radio buttons",
  async ({ programPage }) => {
    await expect(programPage.activeRadioButton).toBeVisible();
    await expect(programPage.inactiveRadioButton).toBeVisible();
  },
);
Then("Admin should see Save and Cancel buttons", async ({ programPage }) => {
  await expect(programPage.saveButton).toBeVisible();
  await expect(programPage.cancelButton).toBeVisible();
});
When(
  "Admin clicks the Save button without entering mandatory fields",
  async ({ programPage, excelReader }) => {
    excelReader.getExcelData("Program", "EmptyFormSubmission");
    await programPage.saveButton.click();
  },
);

Then(
  "Admin should see the message <field> is required for each mandatory field",
  async ({ programPage }) => {
    await expect(programPage.emptyFormSubmissionMessage).toBeVisible();
    await expect(programPage.statusRequiredMessage).toBeVisible();
  },
);

When("Admin clicks the Cancel button", async ({ programPage }) => {
  await programPage.cancelButton.click();
});

Then(
  "Admin should see the Program Details form disappear",
  async ({ programPage }) => {
    await expect(programPage.programDetailsTitle).not.toBeVisible();
  },
);
When("Admin clicks the Close button", async ({ programPage }) => {
  await programPage.closeButton.click();
});

Then(
  "Admin should see the Program Details form disappear after clicking the Close button",
  async ({ programPage }) => {
    await expect(programPage.programDetailsTitle).not.toBeVisible();
  },
);

When(
  "Admin enter valid details for mandatory fields and Click on save button",
  async ({ programPage, excelReader }) => {
    await programPage.createProgram(excelReader);
  },
);

Then("Admin should see the message {string}", async ({ programPage }, arg) => {
  await expect(programPage.successAlertMessage).toContainText(arg);
});
When(
  "Admin enters a numeric value in the Name field",
  async ({ programPage, excelReader }) => {
    const programDetails = excelReader.getExcelData(
      "Program",
      "NumericProgramName",
    );
    await programPage.enterNumericProgramName(programDetails.Name);
    await programPage.saveButton.click();
  },
);

Then(
  "Admin should see the validation message {string}",
  async ({ programPage }, arg) => {
    await expect(programPage.numberNameErrormessage).toHaveText(arg);
  },
);

When(
  "Admin creates and searches for a new Program",
  async ({ programPage, excelReader }) => {
    await programPage.createProgramVerify(excelReader);

    await programPage.searchBox.fill(programPage.createdProgramName);
  },
);

Then(
  "Admin should see the Records of the newly created Program details",
  async ({ programPage }) => {
    const programRow = programPage.tableRows.filter({
      has: programPage.page.getByRole("gridcell", {
        name: programPage.createdProgramName,
        exact: true,
      }),
    });

    await expect(programRow).toHaveCount(1);
    await expect(programRow).toBeVisible();
  },
);

When(
  "Admin clicks on Edit option for particular program",
  async ({ programPage }) => {
    const programRow = programPage.tableRows.filter({
      has: programPage.page.getByRole("gridcell", {
        name: programPage.createdProgramName,
        exact: true,
      }),
    });

    await programRow.locator("#editProgram").click();
  },
);

Then("Admin should see EditProgram Details dialog", async ({ programPage }) => {
  await expect(programPage.programDetailsDialog).toBeVisible();
});
Given(
  "Admin is on Program details dialog box",
  async ({ programPage, excelReader }) => {
    await programPage.createProgramAndOpenEdit(excelReader);

    await expect(programPage.programDetailsDialog).toBeVisible();
  },
);

When(
  "Admin clicks save button after editing the program name",
  async ({ programPage, excelReader }) => {
    await programPage.editProgramNameAndSave(excelReader);
  },
);

Then(
  "Admin should see “Successful Program Updated” message",
  async ({ programPage }) => {
    await expect(programPage.programUpdatedAlert).toBeVisible();
    await expect(programPage.programUpdatedAlert).toContainText(
      "Program Updated",
    );
  },
);
When(
  "Admin searches with the newly updated Program Name",
  async ({ programPage }) => {
    await programPage.searchBox.fill(programPage.updatedProgramName);
  },
);

Then(
  "Admin should verify that the Program details are correctly updated",
  async ({ programPage }) => {
    const updatedProgram = programPage.page.getByRole("gridcell", {
      name: programPage.updatedProgramName,
      exact: true,
    });

    await expect(updatedProgram).toBeVisible();
  },
);

When(
  "Admin clicks save button after editing the description",
  async ({ programPage, excelReader }) => {
    await programPage.editProgramDescriptionAndSave(excelReader);
  },
);

Then(
  "Admin should see Successful {string} message",
  async ({ programPage }, message) => {
    await expect(programPage.programUpdatedAlert).toContainText(message);
  },
);

When(
  "Admin clicks save button after changing the status of the program",
  async ({ programPage, excelReader }) => {
    await programPage.editProgramStatusAndSave(excelReader);
  },
);
When(
  "Admin searches with newly updated Program Name",
  async ({ programPage }) => {
    await programPage.searchUpdatedProgram();
  },
);

Then(
  "Admin verifies that the details are correctly updated",
  async ({ programPage }) => {
    const updatedProgramRow = await programPage.searchUpdatedProgram();

    await expect(
      updatedProgramRow.getByRole("gridcell", {
        name: programPage.updatedProgramName,
        exact: true,
      }),
    ).toBeVisible();
  },
);
When('Admin clicks on delete icon for the newly created Program', async ({ programPage }) => {
  await programPage.clickDeleteForCreatedProgram();
});

Then('Admin should see the Confirm deletion dialog box', async ({ programPage }) => {
await expect(programPage.deleteConfirmationMessage).toBeVisible();
    await expect(programPage.deleteYesButton).toBeVisible();
    await expect(programPage.deleteNoButton).toBeVisible();
  },
);
When('Admin clicks on {string} button', async ({ programPage }, buttonName) => {
    await programPage.clickDeleteConfirmationButton(buttonName);

});

Then('Admin should see {string} message', async ({ programPage }, message) => {
    await expect(programPage.deleteSuccessMessage).toContainText(message);

});

When('Admin searches for the deleted Program name', async ({ programPage }) => {
  await programPage.searchDeletedProgram();
});

Then('Admin should see zero results', async ({ programPage }) => {
   const deletedProgramRow = programPage.tableRows.filter({
    has: programPage.page.getByRole('gridcell', {
      name: programPage.createdProgramName,
      exact: true,
    }),
  });

  await expect(deletedProgramRow).toHaveCount(0);
});
Given('Admin creates and opens the delete confirmation dialog for a Program', async ({ programPage, excelReader }) => {
   await programPage.createProgramVerify(excelReader);
    await programPage.searchBox.fill(programPage.createdProgramName);
    await programPage.clickDeleteForCreatedProgram();
});

Then('Admin should see the Confirmation form disappear', async ({ programPage }) => {
  await expect(programPage.deleteConfirmationMessage).toBeHidden();
    await expect(programPage.deleteYesButton).toBeHidden();
    await expect(programPage.deleteNoButton).toBeHidden();
});
Then('Admin should see the Confirm Deletion form disappear', async ({ programPage }) => {
       await expect(programPage.deleteConfirmationMessage).toBeHidden();

  }
);
When('Admin selects more than one program using the checkboxes', async ({ programPage }) => {
  await programPage.selectMultiplePrograms();
});

Then('Admin should see the Multiple Delete button enabled', async ({ programPage }) => {
  await expect(programPage.multipleDeleteButton).toBeEnabled();
});