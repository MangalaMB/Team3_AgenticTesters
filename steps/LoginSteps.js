import { createBdd } from 'playwright-bdd';
import { expect } from ‘@playwright/test’;
import { test } from “../fixtures/fixtures.js”;

const { Given, When, Then } = createBdd();


Given('Admin is on login Page', async ({}) => {
  // Step: Given Admin is on login Page
  // From: features/Login/Login.feature:128:5
});

When('Admin clicks login in button after entering  a valid credential', async ({}) => {
  // Step: When Admin clicks login in button after entering  a valid credential
  // From: features/Login/Login.feature:129:5
});

Then('Admin should land on home page', async ({}) => {
  // Step: Then Admin should land on home page
  // From: features/Login/Login.feature:130:5
});