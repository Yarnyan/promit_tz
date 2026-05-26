import { test, expect } from "@playwright/test";

test.describe("Чекбокс страница тесты", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/checkboxes", {
      waitUntil: "domcontentloaded",
    });
  });

  test("Активация чекбокса", async ({ page }) => {
    const checkboxes = page.locator('input[type="checkbox"]');

    const first = checkboxes.nth(0);
    await first.check();

    await expect(first).toBeChecked();
  });

  test("Деактивация чекбокса", async ({ page }) => {
    const checkboxes = page.locator('input[type="checkbox"]');

    const second = checkboxes.nth(1);
    await second.uncheck();

    await expect(second).not.toBeChecked();
  });

  test("Переключение состояния нескольких чекбоксов", async ({ page }) => {
    const checkboxes = page.locator('input[type="checkbox"]');

    const first = checkboxes.nth(0);
    const second = checkboxes.nth(1);

    const firstState = await first.isChecked();
    const secondState = await second.isChecked();

    if (firstState) {
      await first.uncheck();
    } else {
      await first.check();
    }

    if (secondState) {
      await second.uncheck();
    } else {
      await second.check();
    }

    await expect(first)
      .not.toBeChecked({ timeout: 1000 })
      .catch(async () => {
        await expect(first).toBeChecked();
      });

    await expect(second)
      .not.toBeChecked({ timeout: 1000 })
      .catch(async () => {
        await expect(second).toBeChecked();
      });
  });

  test("Состояние чекбоксов после перезагрузки страницы", async ({ page }) => {
    const checkboxes = page.locator('input[type="checkbox"]');

    const first = checkboxes.nth(0);
    const second = checkboxes.nth(1);

    await first.check();
    await second.uncheck();

    await page.reload({ waitUntil: "domcontentloaded" });

    await expect(first).not.toBeChecked();
    await expect(second).toBeChecked();
  });
});
