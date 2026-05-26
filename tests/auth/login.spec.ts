import { test, expect } from "@playwright/test";

test.describe("Страница логин тесты", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/logout", {
      waitUntil: "domcontentloaded",
    });

    await page.goto("https://practice.expandtesting.com/login", {
      waitUntil: "domcontentloaded",
    });
  });

  test("Успешный вход", async ({ page }) => {
    await page.getByLabel("Username").fill("practice");

    await page.getByLabel("Password").fill("SuperSecretPassword!");

    await page
      .getByRole("button", {
        name: "Login",
      })
      .click();

    await expect(page).toHaveURL(/secure/);
  });

  test("Вход с невалидным логином и валидным паролем", async ({ page }) => {
    await page.getByLabel("Username").fill("testestest");

    await page.getByLabel("Password").fill("SuperSecretPassword!");

    await page
      .getByRole("button", {
        name: "Login",
      })
      .click();

    await expect(page.locator("#flash")).toContainText(
      "Your username is invalid!",
    );
  });

  test("Вход с валидным логином и невалидным паролем", async ({ page }) => {
    await page.getByLabel("Username").fill("practice");

    await page.getByLabel("Password").fill("SuperSecretPassword!!");

    await page
      .getByRole("button", {
        name: "Login",
      })
      .click();

    await expect(page.locator("#flash")).toContainText(
      "Your password is invalid!",
    );
  });

  test("Вход с пустыми полями логина и пароля", async ({ page }) => {
    await page
      .getByRole("button", {
        name: "Login",
      })
      .click();

    await expect(page.locator("#flash")).toContainText(
      "Your username is invalid!",
    );
  });
});
