export class ProgramPage {
  constructor(page) {
    this.page = page;

    this.programButton = page.getByRole("button", { name: "Program" });
    this.manageProgram = page.getByText("Manage Program", { exact: true });
    this.addNewProgram = page.getByRole("menuitem", {
      name: "Add New Program",
    });

    this.searchBox = page.getByRole("textbox", { name: "Search..." });
    this.tableHeaders = page.locator(".p-datatable-thead th:not(:first-child)");
    this.checkbox = page.getByRole("checkbox").nth(1);
    this.rowCheckboxes = page.locator(
      'tbody p-tablecheckbox div[role="checkbox"]',
    );
    this.sortIcons = page.locator("p-sorticon .p-sortable-column-icon");
    this.editIcons = page.locator("#editProgram");
    this.deleteIcons = page.locator("#deleteProgram");
    this.tableRows = page.locator("tbody tr");

    this.multipleDeleteButton = page
      .locator("mat-card-title")
      .getByRole("button");

    this.paginationInfo = page.getByText(/Showing \d+ to \d+ of \d+ entries/);
    this.footerMessage = page.getByText(/In total there are \d+ programs/);

    // Program Details dialog
    this.programDetailsDialog = page.getByRole("dialog", {
      name: "Program Details",
    });

    this.programDetailsTitle =
      this.programDetailsDialog.getByText("Program Details");

    this.nameTextBox = this.programDetailsDialog.getByRole("textbox").nth(0);

    this.descriptionTextBox = this.programDetailsDialog
      .getByRole("textbox")
      .nth(1);

    this.activeRadioButton = this.programDetailsDialog
      .locator(".p-radiobutton-box")
      .first();

    this.inactiveRadioButton = this.programDetailsDialog.locator(
      "div:nth-child(3) > #category > .p-radiobutton > .p-radiobutton-box",
    );

    this.cancelButton = this.programDetailsDialog.getByRole("button", {
      name: "Cancel",
    });

    this.saveButton = this.programDetailsDialog.getByRole("button", {
      name: "Save",
    });

    this.closeButton = this.programDetailsDialog
      .getByRole("button")
      .filter({ hasText: /^$/ });

    // Validation messages
    this.emptyFormSubmissionMessage = page.getByText(
      "Program name is required.",
    );
    this.statusRequiredMessage = page.getByText("Status is required.");
    this.successAlertMessage = page.getByRole("alert");
    this.numberNameErrormessage = page.getByText("Enter 4–25 characters,");

    this.mandatoryAsterisks = page.getByText("*");
    this.programDetailDialog = page.getByText("Program Details");
    this.programUpdatedAlert = page
      .getByRole("alert")
      .filter({ hasText: "Program Updated" });
    this.deleteConfirmationMessage = page.getByText(
      "Are you sure you want to delete",
      { exact: false },
    );

    this.deleteYesButton = page.getByRole("button", { name: "Yes" });
    this.deleteNoButton = page.getByRole("button", { name: "No" });

    this.deleteSuccessMessage = page
      .getByRole("alert")
      .filter({ hasText: "Program Deleted" });
    this.deleteConfirmationCloseButton = page
      .locator("div")
      .filter({
        has: page.getByText("Are you sure you want to delete", {
          exact: false,
        }),
      })
      .getByRole("button")
      .first();
    this.multipleDeleteButton = this.page
      .locator("mat-card-title")
      .getByRole("button");
    this.rowCheckboxes = this.page.locator(
      'tbody p-tablecheckbox div[role="checkbox"]',
    );
  }

  async navigateToProgramPage() {
    await this.programButton.click();

    await this.manageProgram.waitFor({
      state: "visible",
    });
  }
  async enterProgramDetails(programName) {
    const randomLetters = Math.random()
      .toString(36)
      .replace(/[^a-z]/g, "")
      .substring(0, 3);

    const uniqueProgramName = `${programName}${randomLetters}`;

    await this.nameTextBox.fill(uniqueProgramName);
    await this.activeRadioButton.click();

    return uniqueProgramName;
  }
  async enterNumericProgramName(programName) {
    await this.nameTextBox.fill(programName);
    await this.activeRadioButton.click();

    return programName;
  }
  async createProgram(excelReader) {
    const programDetails = excelReader.getExcelData(
      "Program",
      "ValidProgramCreation",
    );

    await this.programDetailsDialog.waitFor({ state: "visible" });

    await this.enterProgramDetails(programDetails.Name);
    await this.saveButton.click();

    await this.programDetailsDialog.waitFor({ state: "hidden" });
  }

  async createProgramVerify(excelReader) {
    const programDetails = excelReader.getExcelData(
      "Program",
      "ValidProgramCreation",
    );

    await this.addNewProgram.click();
    await this.programDetailsDialog.waitFor({ state: "visible" });

    this.createdProgramName = await this.enterProgramDetails(
      programDetails.Name,
    );

    await this.saveButton.click();
    await this.programDetailsDialog.waitFor({ state: "hidden" });
  }
  async clickEditIconForProgram(programName) {
    const programRow = this.tableRows.filter({
      has: this.page.getByRole("gridcell", {
        name: programName,
        exact: true,
      }),
    });

    await programRow.locator("#editProgram").click();
  }
  async createProgramAndOpenEdit(excelReader) {
    const programData = excelReader.getExcelData(
      "Program",
      "ValidProgramCreation",
    );

    await this.addNewProgram.click();
    await this.programDetailsDialog.waitFor({ state: "visible" });

    this.createdProgramName = await this.enterProgramDetails(programData.Name);

    await this.saveButton.click();
    await this.programDetailsDialog.waitFor({ state: "hidden" });

    await this.searchBox.fill(this.createdProgramName);

    const programRow = this.tableRows.filter({
      has: this.page.getByRole("gridcell", {
        name: this.createdProgramName,
        exact: true,
      }),
    });

    await programRow.waitFor({ state: "visible" });

    await programRow.locator("#editProgram").click();
  }

  async editProgramNameAndSave(excelReader) {
    const editData = excelReader.getExcelData("Program", "EditProgram");

    const randomSuffix = Math.random()
      .toString(36)
      .replace(/[^a-z]/g, "")
      .substring(0, 4);

    this.updatedProgramName = `${editData.Name}${randomSuffix}`;

    await this.nameTextBox.fill(this.updatedProgramName);
    await this.saveButton.click();

    await this.programDetailsDialog.waitFor({ state: "hidden" });
  }

  async editProgramDescriptionAndSave(excelReader) {
    const editData = excelReader.getExcelData("Program", "EditProgram");

    await this.programDetailsDialog.waitFor({ state: "visible" });
    await this.descriptionTextBox.fill(editData.Description);
    await this.saveButton.click();
  }
  async editProgramStatusAndSave(excelReader) {
    const editData = excelReader.getExcelData("Program", "EditProgram");

    await this.programDetailsDialog.waitFor({ state: "visible" });

    if (editData.Status === "Active") {
      await this.activeRadioButton.click();
    } else if (editData.Status === "Inactive") {
      await this.inactiveRadioButton.click();
    } else {
      throw new Error(`Invalid Program Status: ${editData.Status}`);
    }

    await this.saveButton.click();
  }
  async searchUpdatedProgram() {
    await this.searchBox.fill(this.updatedProgramName);

    const updatedProgramRow = this.tableRows.filter({
      has: this.page.getByRole("gridcell", {
        name: this.updatedProgramName,
        exact: true,
      }),
    });

    return updatedProgramRow;
  }

  async clickDeleteForCreatedProgram() {
    const programRow = this.tableRows.filter({
      has: this.page.getByRole("gridcell", {
        name: this.createdProgramName,
        exact: true,
      }),
    });

    await programRow.locator("#deleteProgram").click();
  }

  async clickDeleteConfirmationButton(buttonName) {
    if (buttonName === "Yes") {
      await this.deleteYesButton.click();
    } else if (buttonName === "No") {
      await this.deleteNoButton.click();
    } else if (buttonName === "X") {
      await this.deleteConfirmationCloseButton.click();
    } else {
      throw new Error(`Invalid confirmation button:`);
    }
  }
  async selectMultiplePrograms() {
    await this.page.keyboard.press("Escape");

    await this.rowCheckboxes.nth(0).click();
    await this.rowCheckboxes.nth(1).click();
  }
  async searchDeletedProgram() {
  await this.searchBox.fill(this.createdProgramName);
}
}
