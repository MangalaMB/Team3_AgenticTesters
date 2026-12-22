import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';

const { BeforeStep, AfterStep, AfterAll } = createBdd(test);

// After every step
AfterStep(async ({ logger, $step }) => {
    logger.info(`Step Completed: ${$step.title}`);
});

//  Runs once after all scenarios in the worker complete/
AfterAll(async ({ browser }) => {
    const context = browser.contexts()[0] || await browser.newContext();
    const page = context.pages()[0] || await context.newPage();

    const logoutBtn = page.getByRole('button', { name: 'Logout' });
    if (await logoutBtn.isVisible()) {
        await logoutBtn.click();
    } 
});
