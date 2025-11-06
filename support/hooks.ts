// support/hooks.ts
import { BeforeAll, AfterAll, Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser } from "playwright";

let browser: Browser;

setDefaultTimeout(60 * 1000); // 60 seconds timeout

BeforeAll(async function () {
  console.log("Launching browser...");
  browser = await chromium.launch({ headless: true });
});

Before(async function () {
  this.page = await browser.newPage();
});

After(async function () {
  await this.page.close();
});

AfterAll(async function () {
  console.log("Closing browser...");
  await browser.close();
});
