import { test, expect } from "@playwright/test";

test.describe("Автозаполнение страница тесты", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/autocomplete", {
      waitUntil: "domcontentloaded",
    });
  });

  test("Поиск и выбор страны Canada", async ({ page }) => {
    const input = page.locator("#country");

    await input.fill("Can");

    const list = page.locator("#countryautocomplete-list");
    await expect(list).toBeVisible();

    const option = list.locator("div", {
      has: page.locator("input[value='Canada']"),
    });

    await option.click();

    await expect(input).toHaveValue("Canada");
  });
});
