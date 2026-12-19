export class BatchPage {
  constructor(page) {
    this.page = page;
    this.batchButton = page.getByRole("button", { name: "Batch" });
    this.manageBatch = page.getByText('Manage Batch');
    this.addNewBatch = page.getByRole("menuitem", { name: "Add New Batch" });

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
}