import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;

    // Header & Title Locators
    this.toolbar = page.locator('mat-toolbar');
    this.lmsTitle = this.toolbar.locator('span').first();

    // Navigation Bar Locators (Home, Program, Batch, Logout)
    this.navBarItems = this.toolbar.locator('button');
    this.homeNavLink = this.toolbar.getByRole('button', { name: 'Home' });
    this.programNavLink = this.toolbar.getByRole('button', { name: 'Program' });
    this.batchNavLink = this.toolbar.getByRole('button', { name: 'Batch' });
    this.logoutNavLink = this.toolbar.getByRole('button', { name: 'Logout' });
    this.navBarItems = page.locator('mat-toolbar button, mat-toolbar a, nav button, nav a');
    this.firstNavItem = this.navBarItems.first();
    this.secondNavItem = this.navBarItems.nth(1); 
    this.thirdNavItem = this.navBarItems.nth(2);  
    this.fourthNavItem = this.navBarItems.nth(3);

    this.welcomeMessage = this.page.getByText('Welcome sdet.test@gmail.com');
    this.welcomeMessageRole = this.page.getByText('Admin');

  }

  // --- Title Methods ---

  async getRawTitleText() {
    await this.lmsTitle.waitFor({ state: 'visible' });
    return await this.lmsTitle.textContent();
  }

  async verifyTitleTopLeftAlignment() {
    await this.lmsTitle.waitFor({ state: 'visible' });
    const box = await this.lmsTitle.boundingBox();

    expect(box).not.toBeNull();
    expect(box.x).toBeLessThan(125);
    expect(box.y).toBeLessThan(70);
  }

  // --- Navigation Bar Methods ---

  async verifyNavBarTopRightAlignment() {
    await this.navBarItems.first().waitFor({ state: 'visible' });
    const box = await this.navBarItems.first().boundingBox();
    const viewport = this.page.viewportSize();

    expect(box).not.toBeNull();
    expect(box.x).toBeGreaterThan(viewport.width / 2);
    expect(box.y).toBeLessThan(70);
  }

  async getAllNavBarTexts() {
    await this.navBarItems.first().waitFor({ state: 'visible' });
    const texts = await this.navBarItems.allInnerTexts();
    return texts.map((text) => text.trim());
  }

  async verifyWelcomeMessage() {
    await this.welcomeMessage.waitFor({ state: 'visible' });
    await this.welcomeMessageRole.waitFor({ state: 'visible' });
  }

  // --- Navigation Actions ---

  async clickHome() {
    await this.homeNavLink.click();
  }

  async clickProgram() {
    await this.programNavLink.click();
  }

  async clickBatch() {
    await this.batchNavLink.click();
  }

  async clickLogout() {
    await this.logoutNavLink.click();
  }
}

