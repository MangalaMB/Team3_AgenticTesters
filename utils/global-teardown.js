import { chromium, firefox, webkit } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

async function globalTeardown() {
  for (const browserType of [chromium, firefox, webkit]) {
    const browser = await browserType.launch();
    const page = await browser.newPage();

    try {
      await page.goto(process.env.BASE_URL);

      const logoutButton = page.getByRole("button", { name: "Logout" });

      if (await logoutButton.isVisible()) {
        await logoutButton.click();
      }
    } finally {
      await browser.close();
    }
  }
}

export default globalTeardown;