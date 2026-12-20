export class ProgramPage {
  constructor(page) {
    this.page = page;
    this.programButton = page.getByRole("button", { name: "Program" });
    this.manageProgram = page.getByText("Manage Program");
    this.addNewProgram = page.getByRole("menuitem", {
      name: "Add New Program",
    });
    this.multipleDeleteButton = page
      .locator("mat-card-title")
      .getByRole("button");
    this.searchBox = page.getByRole("textbox", { name: "Search..." });
    this.tableHeaders = page.locator(".p-datatable-thead th:not(:first-child)");
    this.checkbox = page.getByRole("checkbox").nth(1);
    this.rowCheckboxes = page.locator(
      'tbody p-tablecheckbox div[role="checkbox"]',
    );
    this.sortIcons = page.locator("p-sorticon .p-sortable-column-icon");
    this.tableRows = page.locator("tbody tr");
    this.editIcons = page.locator("#editProgram");
    this.deleteIcons = page.locator("#deleteProgram");
    this.paginationInfo = page.getByText(/Showing \d+ to \d+ of \d+ entries/);
    this.footerMessage = page.getByText(/In total there are \d+ programs/);
    this.programDetailsTitle = page.getByText("Program Details");
    this.addNewProgram = page.getByRole("menuitem", {
      name: "Add New Program",
    });
    this.mandatoryAsterisks = page.getByText("*");
    this.nameTextBox = page.getByText("Name*");
    this.descriptionTextBox = page.getByText("Description", { exact: true });

    this.programDetailsDialog = page.getByRole("dialog", {
      name: "Program Details",
    });
    this.activeRadioButton = page.locator(".p-radiobutton-box").first();
    this.inactiveRadioButton = page.locator(
      "div:nth-child(3) > #category > .p-radiobutton > .p-radiobutton-box",
    );

    this.cancelButton = page.getByRole("button", { name: "Cancel" });
    this.closeButton = page
      .getByRole("dialog")
      .getByRole("button")
      .filter({ hasText: /^$/ });
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.emptyFormSubmissionMessage = page.getByText(
      "Program name is required.",
    );
    this.statusRequiredMessage = page.getByText("Status is required.");

    this.successAlertMessage = page.getByRole("alert");
    this.numberNameErrormessage = page.getByText("Enter 4–25 characters,");
  }

  async clickProgram() {
    await this.programButton.click();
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
  async createProgram(excelReader, programPage) {
    const programDetails = excelReader.getExcelData(
      "Program",
      "ValidProgramCreation",
    );
    await programPage.enterProgramDetails(programDetails.Name);
    await programPage.saveButton.click();
  }

  async createProgramVerify(excelReader, programPage) {
    const programDetails = excelReader.getExcelData(
      "Program",
      "ValidProgramCreation",
    );
    const uniqueProgramName = await programPage.enterProgramDetails(
      programDetails.Name,
    );
    await programPage.saveButton.click();
    return uniqueProgramName;
  }
}
