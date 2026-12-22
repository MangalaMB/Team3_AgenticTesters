import { expect } from "@playwright/test";
export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole("textbox", { name: "User" });
    this.password = page.getByRole("textbox", { name: "Password" });
    this.roleDropdown = page.locator(".mat-select-arrow-wrapper");
    this.roleOption = page.getByText("Admin");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.applicationTitle = page.getByRole('img');//application title is an image element, so i used getByRole('img') to locate it
    this.applicationLogo = page.getByRole('img');
    this.companyName = page.getByRole('img'); //company name is an image element, so i used getByRole('img') to locate it
    this.loginInstructionMessage = page.getByText('Please login to LMS');
    this.textFields = page.getByRole('textbox');
    //this.roleDropdown = page.locator('.mat-select-arrow-wrapper');
    this.textPresenceOnFirstField = page.getByRole('textbox', { name: 'User' });
    this.textPresenceOnSecondField = page.getByRole('textbox', { name: 'Password' });
    this.asteriskForUserField = page.locator('label[for="username"]').locator('.mat-form-field-required-marker');
    this.asteriskForPasswordField = page.locator('label[for="password"]').locator('.mat-form-field-required-marker');
    this.roleSelect = page.getByLabel('select the role *');
    this.roleOptions = page.getByRole('option');
    this.loginForm = page.locator('form');
    this.userLabel = page.locator('label[for="username"]');
    this.passwordLabel = page.locator('label[for="password"]');
    this.roleLabel = page.locator('label').filter({ hasText: 'Select the role' });
    //this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginWithSpecialCharUsername = page.getByText('Invalid username and password');
    this.loginAttemptWithEmptyUsername = page.getByText('Please enter your user name');
    this.loginAttemptWithEmptyPassword = page.getByText('Please enter your password');
    this.loginAttemptWithoutRole = page.getByText('Please select your Role');
    this.loginAttemptWithInvalidRole = page.getByText('Please select correct role');
    
  }

  async navigateToLoginPage() {
    await this.page.goto("/login");
  }
  // //async enterCredentials(username, password ,role) {
  //   await this.username.fill(username);
  //   await this.password.fill(password);
  //   await this.roleDropdown.click();
  //   await this.page.getByText(role, { exact: true }).click();
  //   await this.loginButton.click();
  // }

  async enterCredentials(username, password, role) {
  await this.username.fill(username);
  await this.password.fill(password);
  if (role) {
    await this.roleDropdown.click();
    await this.page.getByText(role, { exact: true }).click();
  }
  await this.loginButton.click();
}
  async verifyLoginPage() {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async navigateToInvalidUrl(url) {
  return await this.page.goto(url);
}
  async openRoleDropdown() {
    await this.roleDropdown.click();
  }
  async getFormHorizontalOffset() {
    const box = await this.loginForm.boundingBox();
    const viewport = this.page.viewportSize();
    const formCentre = box.x + (box.width / 2);
    const pageCentre = viewport.width / 2;
    let difference = formCentre - pageCentre;
    if (difference < 0) {
      difference = difference * -1;
    }
    return difference;
  }

async loginWithKeyboard(username, password, role) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.roleDropdown.click();
    await this.page.getByText(role, { exact: true }).click();
    await this.loginButton.press("Enter");
  }

  async loginWithMouse(username, password, role) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.roleDropdown.click();
    await this.page.getByText(role, { exact: true }).click();
    await this.loginButton.click();
  }
}


