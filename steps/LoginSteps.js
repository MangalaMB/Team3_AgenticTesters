import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures.js";

const { Given, When, Then } = createBdd(test);

Given("Admin is on login Page", async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
});

When(
  "Admin clicks login button after entering  a valid credential",
  async ({ loginPage, excelReader }) => {
    const credentials = excelReader.getExcelData("Login", "validCredentials");
    await loginPage.enterCredentials(
      credentials.Username,
      credentials.Password,credentials.Role
    );
  },
);

Then("Admin should land on home page", async ({ page }) => {
  await expect(page).toHaveURL(
    "https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/",
  );
     // Save Admin authentication state
    await page.context().storageState({
        path: "storageState/admin.json"
    });
});
