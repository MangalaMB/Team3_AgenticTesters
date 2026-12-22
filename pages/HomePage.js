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
   
    this.dashboardHeading = page.getByText('Dashboard');
    // Chart.js renders the bar chart inside a <canvas> element
    this.userBarChart = page.locator('canvas[ng-reflect-chart-type="bar"]');

    // this.userCountNote = page.getByText('2');
    this.userCountNoteText = page.getByText('2User');
    //this.userCountNote = page.locator('div').filter({ hasText: '2User' }).nth(5);

  // Replace the hardcoded '188Programs' and .nth(5) with a dynamic regex:
this.programCountNoteText = page.locator('div').filter({ hasText: /^\s*\d+\s*Programs\s*$/i }).last();


    this.staffCountNoteText = page.locator('div').filter({ hasText: /^\s*\d+\s*Staff\s*$/ }).last();

    this.batchCountNoteText = page.locator('div').filter({ hasText: /^\d+\s*Batches$/ }).last();

    this.staffTable = page.locator('table').filter({ hasText: 'Staff' });

    // this.staffTableHeader = page.getByText('Staff Data#First NameLast');

 
    // Matches the Logout button in the top-right navigation bar
    this.logoutBtn = page.getByRole('button', { name: 'Logout' });
    
  }

  async logout() {
    if (await this.logoutBtn.isVisible()) {
      await this.logoutBtn.click();
    }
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

  async isBarChartVisible() {
    await this.userBarChart.waitFor({ state: 'visible' });
    return await this.userBarChart.isVisible();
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

  async verifyUserCountNote() {

     await this.userCountNoteText.waitFor({ state: 'visible' });

  }

  async verifyProgramCountNote() {
    await this.programCountNoteText.waitFor({ state: 'visible' });
  }

   async verifyStaffCountNote() {
    await this.staffCountNoteText.waitFor({ state: 'visible' });
    const text = await this.staffCountNoteText.textContent();
    expect(text).toMatch(/^\s*\d+\s*Staff\s*$/);
  }

  async verifyBatchCountNote() {
    await this.batchCountNoteText.waitFor({ state: 'visible' });
    const text = await this.batchCountNoteText.textContent();
    expect(text).toMatch(/^\d+\s*Batches$/);
  }

  async verifyStaffTablePresence() {
    
    // await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.staffTable.waitFor({ state: 'visible' });
    return await this.staffTable.isVisible();
  }
}
  
