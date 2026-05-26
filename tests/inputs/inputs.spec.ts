import { test, expect } from "@playwright/test";

test.describe("Страница инпутов тесты", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/inputs", {
      waitUntil: "domcontentloaded",
    });
  });

  test("Заполнение всех полей и проверка Output", async ({ page }) => {
    await page.locator("#input-text").fill("Тест");
    await page.locator("#input-number").fill("123");
    await page.locator("#input-password").fill("Тест пасс");
    await page.locator("#input-date").fill("2026-05-26");

    await page.locator("#btn-display-inputs").click();

    await expect(page.locator("#output-text")).toContainText("Тест");
    await expect(page.locator("#output-number")).toContainText("123");
    await expect(page.locator("#output-password")).toContainText("Тест пасс");
    await expect(page.locator("#output-date")).toContainText("2026-05-26");
  });

  test("Очистка всех полей после заполнения", async ({ page }) => {
    const textInput = page.locator("#input-text");
    const numberInput = page.locator("#input-number");
    const passwordInput = page.locator("#input-password");
    const dateInput = page.locator("#input-date");

    await textInput.fill("Тест");
    await numberInput.fill("123");
    await passwordInput.fill("Тест пасс");
    await dateInput.fill("2026-05-26");

    await textInput.clear();
    await numberInput.clear();
    await passwordInput.clear();
    await dateInput.clear();

    await expect(textInput).toHaveValue("");
    await expect(numberInput).toHaveValue("");
    await expect(passwordInput).toHaveValue("");
    await expect(dateInput).toHaveValue("");
  });
});

test.describe("Forgot Password - валидация email", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/forgot-password", {
      waitUntil: "domcontentloaded",
    });
  });

  test("Пустой email", async ({ page }) => {
    await page
      .getByRole("button", {
        name: "Retrieve password",
      })
      .click();

    await expect(page.locator(".invalid-feedback")).toContainText(
      "Please enter a valid email address.",
    );
  });

  test("Email без символа @", async ({ page }) => {
    const emailInput = page.locator("#email");

    await emailInput.fill("testmail.com");

    await page
      .getByRole("button", {
        name: "Retrieve password",
      })
      .click();

    await expect(emailInput).toHaveValue("testmail.com");

    await expect(page.locator(".invalid-feedback")).toContainText(
      "Please enter a valid email address.",
    );
  });

  test("Email без домена", async ({ page }) => {
    const emailInput = page.locator("#email");

    await emailInput.fill("test@");

    await page
      .getByRole("button", {
        name: "Retrieve password",
      })
      .click();

    await expect(emailInput).toHaveValue("test@");

    await expect(page.locator(".invalid-feedback")).toContainText(
      "Please enter a valid email address.",
    );
  });

  test("Валидный email", async ({ page }) => {
    const emailInput = page.locator("#email");

    await emailInput.fill("test@example.com");

    await page
      .getByRole("button", {
        name: "Retrieve password",
      })
      .click();

    await expect(page.locator("#confirmation-alert")).toContainText(
      "An e-mail has been sent to you which explains how to reset your password.",
    );
  });
});
