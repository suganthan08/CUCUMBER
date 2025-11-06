import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";

let loginPage: LoginPage;

Given("user is on the login page", async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.navigateTo("https://www.saucedemo.com/");
  await this.page.waitForLoadState("networkidle");
});

When("user enters valid credentials", async function () {
  await loginPage.login("standard_user", "secret_sauce");
});

Then("user should be redirected to home page", async function () {
  await this.page.waitForURL("**/inventory.html");
  expect(this.page.url()).toContain("inventory.html");
});
