// step-definitions/searchSteps.ts
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { SearchPage } from "../pages/searchpage";

let searchPage: SearchPage;

Given("user is on search page", async function () {
  searchPage = new SearchPage(this.page);
  await searchPage.navigateTo("https://demoqa.com/books");
});

When("user searches for a valid item", async function () {
  await searchPage.search("Git");
});

Then("results should be displayed", async function () {
  const visible = await searchPage.isResultVisible();
  expect(visible).toBeTruthy();
});
