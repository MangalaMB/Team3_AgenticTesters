export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole("textbox", { name: "User" });
    this.password = page.getByRole("textbox", { name: "Password" });
    this.roleDropdown = page.locator(".mat-select-arrow-wrapper");
    this.roleOption = page.getByText("Admin");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }
  async navigateToLoginPage() {
    await this.page.goto("/login");
  }
  async enterCredentials(username, password ,role) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.roleDropdown.click();
    await this.page.getByText(role, { exact: true }).click();
    await this.loginButton.click();
  }
}
