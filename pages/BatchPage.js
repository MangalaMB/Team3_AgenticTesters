export class BatchPage {
  constructor(page) {
    this.page = page;
    this.batchButton = page.getByText("Batch", { exact: true }).first();
    this.manageBatch = page.getByText("Manage Batch", { exact: true });
    this.addNewBatch = page.getByText("Add New Batch", { exact: true });
    this.closeAddNewBatchForm = page.getByRole("button", { name: "Cancel" });
    this.groupDeleteIcon = page.locator(".p-button-danger").first();
    this.paginationControl = page.locator(".p-paginator");
    this.batchTable = page.locator("table");
    this.editIcons = page.getByRole('button').nth(5);
    this.deleteIcons = page.getByRole('button').nth(6);
    this.rowCheckboxes = page.locator("table tbody .p-checkbox").first();
    this.headerCheckbox = page.locator("table thead .p-checkbox");
    this.dataTableHeaders = page.locator("table thead th");
    this.batchNameSortIcon = page.getByRole('columnheader', { name: 'Batch Name ' }).locator('i');
    this.batchDescriptionSortIcon = page.getByRole('columnheader', { name: 'Batch Description ' }).locator('i');
    this.batchStatusSortIcon = page.getByRole('columnheader', { name: 'Batch Status ' }).locator('i');
    this.numberOfClassesSortIcon = page.getByRole('columnheader', { name: 'No of Classes ' }).locator('i');
    this.programNameSortIcon = page.getByRole('columnheader', { name: 'Program Name ' }).locator('i');



    this.batchDetailsDialog = page.locator(".p-dialog");
  }

   async clickBatch() {
    await this.batchButton.click();
  }

  getAddNewBatchSubMenu() {
    return this.addNewBatch;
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

  getBatchNameSortIcon() {
    return this.batchNameSortIcon;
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

  getProgramNameSortIcon() {
    return this.programNameSortIcon;
  }

  getBatchDetailsDialog() {
    return this.batchDetailsDialog;
  }
}