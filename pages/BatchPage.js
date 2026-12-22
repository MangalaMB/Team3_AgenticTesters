export class BatchPage {
  constructor(page) {
    this.page = page;
    this.batchButton = page.getByRole("button", { name: "Batch", exact: true });
    this.manageBatch = page.getByText("Manage Batch", { exact: true });
    this.addNewBatch = page.getByRole("menuitem", { name: "Add New Batch" });
    this.closeAddNewBatchForm = page.getByRole("button", { name: "Cancel" });
    this.groupDeleteIcon = page.locator(".p-button-danger").first();
    this.paginationControl = page.locator(".p-paginator");
    this.batchTable = page.locator("table[role='grid']");
    this.editIcons = page.getByRole('button').nth(5);
    //page.locator("p-button-rounded p-button-success p-button p-component p-button-icon-only").first();
    //this.batchTable.locator("tbody tr").first().locator("button").nth(0);
    this.deleteIcons = page.getByRole('button').nth(6);
    //this.batchTable.locator("tbody tr").first().locator("button").nth(1);
    this.rowCheckboxes = page.locator("table tbody .p-checkbox").first();
    //this.batchTable.locator("tbody tr").first().locator("input[type='checkbox']");
    this.rowCheckboxContainers = this.batchTable.locator("tbody tr .p-checkbox");
    this.headerCheckbox = this.batchTable.locator("thead tr .p-checkbox");
    this.dataTableHeaders = page.locator("table thead th");
    this.programNameSortIcon = page.getByRole("columnheader", { name: /Program Name/ }).locator("i");
    this.batchDescriptionSortIcon = page.getByRole("columnheader", { name: /Batch Description/ }).locator("i");
    this.batchStatusSortIcon = page.getByRole("columnheader", { name: /Batch Status/ }).locator("i");
    this.numberOfClassesSortIcon = page.getByRole("columnheader", { name: /No Of Classes|No of Classes/ }).locator("i");
    this.batchNameSortIcon = page.getByRole("columnheader", { name: /Batch Name/ }).locator("i");

    this.batchDetailsDialog = page.getByRole("dialog", { name: "Batch Details" });
    this.programNameDropdown = this.batchDetailsDialog.getByRole("searchbox", { name: "Select or type a program" });
    this.programNameDropdownButton = this.batchDetailsDialog.locator('.p-autocomplete-dropdown');
    this.batchNamePrefix = this.batchDetailsDialog.locator("input").nth(1);
    this.batchNameSuffix = this.batchDetailsDialog.getByRole('textbox', { name: 'Batch Name *' });
    this.batchNameReadOnly = this.batchDetailsDialog.locator("#batchName").nth(1);
    this.descriptionField = this.batchDetailsDialog.getByRole("textbox", { name: "Description" });
    this.statusRadioButtons = page.getByText('Status : * Active Inactive');
    this.activeStatusRadioButton = page.locator('.p-radiobutton-box').first();
    this.inactiveStatusRadioButton = this.batchDetailsDialog.getByRole("radio", { name: "Inactive" });
    this.numberOfClassesField = this.batchDetailsDialog.getByRole("spinbutton", { name: "Number of Classes *" });
    this.saveButton = this.batchDetailsDialog.getByRole("button", { name: "Save" });
    this.cancelButton = this.batchDetailsDialog.getByRole("button", { name: "Cancel" });
    this.closeButton = this.batchDetailsDialog.locator("button").first();
    this.successMessage = page.locator(".p-toast-message, [role='alert']").filter({ hasText: /success|created|updated|deleted/i }).first();
    this.batchNameSuffixErrorMessage = this.batchDetailsDialog.locator("//*[@id='text-danger']").first();  
    this.numberOfClassesErrorMessage = this.batchDetailsDialog.getByText('Number of classes is required.');
    this.searchInput = page.getByRole('textbox', { name: 'Search...' });
    //page.getByRole("searchbox", { name: "Search" });
    //id - filterGlobal

    this.deleteConfirmationPopup = page.locator("div").filter({ hasText: /^Confirm$/ });
    this.yesDeleteButton = page.getByRole("button", { name: 'Yes' });
    this.noDeleteButton = page.getByRole('button', { name: 'No' });
    this.closeDeleteConfirmationButton = this.deleteConfirmationPopup.locator("button").first();

    this.nextPageLink = page.getByRole('button').filter({ hasText: /^$/ }).nth(2);
    this.previousPageLink = page.getByRole('button').filter({ hasText: /^$/ }).nth(1);
    this.firstPageLink = page.getByRole('button', { name: '1' });
    this.secondPageLink = page.getByRole('button', { name: '2' });
    this.lastPageLink = page.getByRole('button').filter({ hasText: /^$/ }).nth(3);
        // Search & Sort
    this.tableRows = this.batchTable.locator("tbody tr");

  }

  async clickBatch() {
    await this.batchButton.click();
  }

  async clickAddNewBatch() {
    await this.batchButton.click();
    await this.addNewBatch.click();
  }

  getAddNewBatchSubMenu() {
    return this.addNewBatch;
  }

  getAddNewBatchCloseButton() {
    return this.closeAddNewBatchForm;
  }

  getManageBatchHeading() {
    return this.manageBatch;
  }

  getGroupDeleteIcon() {
    return this.groupDeleteIcon;
  }

  getPaginationControls() {
    return this.paginationControl;
  }

  getEditIcons() {
    return this.editIcons;
  }

  getDeleteIcons() {
    return this.deleteIcons;
  }

  getDataTableHeaders() {
    return this.dataTableHeaders;
  }

  getCheckboxes() {
    return this.rowCheckboxes;
  }

  getHeaderCheckbox() {
    return this.headerCheckbox;
  }

  getProgramNameSortIcon() {
    return this.programNameSortIcon;
  }

  getBatchDescriptionSortIcon() {
    return this.batchDescriptionSortIcon;
  }

  getBatchStatusSortIcon() {
    return this.batchStatusSortIcon;
  }

  getNumberOfClassesSortIcon() {
    return this.numberOfClassesSortIcon;
  }

  getBatchNameSortIcon() {
    return this.batchNameSortIcon;
  }

  getBatchDetailsDialog() {
    return this.batchDetailsDialog;
  }

  getNumberOfClassesField() {
    return this.numberOfClassesField;
  }

  getDescriptionField() {
    return this.descriptionField;
  }

  getProgramNameDropdown() {
    return this.programNameDropdown;
  }

  getStatusRadioButtons() {
    return this.statusRadioButtons;
  }

  getActiveStatusRadioButton() {
    return this.activeStatusRadioButton;
  }

  getInactiveStatusRadioButton() {
    return this.inactiveStatusRadioButton;
  }

  async clickActiveStatusRadioButton() {
    await this.activeStatusRadioButton.click();
  }

  async clickInactiveStatusRadioButton() {
    await this.inactiveStatusRadioButton.click();
  }

  async selectProgramNameFromDropdown(programName) {
    await this.programNameDropdown.click();
    await this.programNameDropdownButton.click();
    const exactOption = this.page.getByRole("option", { name: programName, exact: true });
    if (await exactOption.count()) {
      await exactOption.click();
      return;
    }
    const firstOption = this.page.getByRole("option").first();
    await firstOption.waitFor({ state: "visible" });
    await firstOption.click();
  }

  async getSelectedProgramName() {
    return (await this.programNameDropdown.inputValue()).trim();
  }

  getBatchNamePrefix() {
    return this.batchNamePrefix;
  }

  getBatchNameField() {
    return this.batchNameSuffix;
  }
  

  getBatchNameReadOnly() {
    return this.batchNameReadOnly;
  }

  async enterBatchNameSuffix(value) {
    await this.batchNameSuffix.fill(value);
  }

  getBatchNameSuffixErrorMessage() {
    return this.batchNameSuffixErrorMessage;
  }

  async enterNumberOfClasses(value) {
    await this.numberOfClassesField.fill(value);
  }

  getNumberOfClassesErrorMessage() {
    return this.numberOfClassesErrorMessage;
  }

  async clickSaveButton() {
    await this.saveButton.click();
  }

  async clickCancelButton() {
    await this.cancelButton.click();
  }

  async clickCloseIcon() {
    await this.closeButton.click();
  }

  getSuccessMessage() {
    return this.successMessage;
  }

  async clickEditIcon() {
    await this.editIcons.click();
  }

  async clickDeleteIcon() {
    await this.deleteIcons.click();
  }

  getDeleteConfirmationPopup() {
    return this.deleteConfirmationPopup;
  }

  async clickYesButtonOnDeleteConfirmation() {
    await this.yesDeleteButton.click();
  }

  async clickNoButtonOnDeleteConfirmation() {
    await this.noDeleteButton.click();
  }

  async clickCloseIconOnDeleteConfirmation() {
    await this.closeDeleteConfirmationButton.click();
  }

  async selectMultipleBatches() {
    const checkboxes = this.rowCheckboxContainers.locator("input[type='checkbox']");
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
  }

  async clickGroupDeleteIcon() {
    await this.groupDeleteIcon.click();
  }

  getNextPageLink() {
    return this.nextPageLink;
  }

  getPreviousPageLink() {
    return this.previousPageLink;
  }

  getFirstPageLink() {
    return this.firstPageLink;
  }

  getSecondPageLink() {
    return this.secondPageLink;
  }

  getLastPageLink() {
    return this.lastPageLink;
  }

  async clickNextPage() {
    await this.nextPageLink.click();
  }

  async clickPreviousPage() {
    await this.previousPageLink.click();
  }

  async clickFirstPage() {
    await this.firstPageLink.click();
  }

  async clickLastPage() {
    await this.lastPageLink.click();
  }

  async searchBatchByName(batchName) {
    await this.searchInput.fill(batchName);
  } 

  //batch search bar and batch sort 
  
  getTableRows() {
    return this.tableRows;
  }

  async getColumnValues(columnNumber) {
    const cells = this.tableRows.locator("td:nth-child(" + columnNumber + ")");
    const texts = await cells.allInnerTexts();

    const values = [];
    for (const text of texts) {
      values.push(text.trim());
    }
    return values;
  }

  }

