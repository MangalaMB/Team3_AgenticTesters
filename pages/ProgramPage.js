export class ProgramPage {
  constructor(page) {
    this.page = page;
    this.programButton = page.getByRole("button", { name: "Program" });
    this.manageProgram = page.getByText('Manage Program');
    this.addNewProgram = page.getByRole("menuitem", { name: "Add New Program" });

  }
    async clickProgram() {
    await this.programButton.click();
  }


}