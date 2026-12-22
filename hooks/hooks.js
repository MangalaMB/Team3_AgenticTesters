import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';

const { BeforeStep, AfterStep, AfterAll } = createBdd(test);

// After every step
AfterStep(async ({ logger, $step }) => {
    logger.info(`Step Completed: ${$step.title}`);
});


