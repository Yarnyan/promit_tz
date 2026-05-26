import { test, expect } from "@playwright/test";

test.describe("Нажатие клавиш страница тесты", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
          }
        },
        true,
      );
    });

    await page.goto("https://practice.expandtesting.com/key-presses", {
      waitUntil: "domcontentloaded",
    });
    await page.locator("#target").click();
  });

  async function pressAndCheck(page, key: string, expected: string) {
    const result = page.locator("#result");

    await page.keyboard.press(key);

    await expect(result).toHaveText("You entered: " + expected, {
      timeout: 5000,
    });
  }

  test("Escape (Esc)", async ({ page }) => {
    await pressAndCheck(page, "Escape", "ESCAPE");
  });

  test("Control (Ctrl)", async ({ page }) => {
    await pressAndCheck(page, "Control", "CONTROL");
  });

  test("Enter", async ({ page }) => {
    await pressAndCheck(page, "Enter", "ENTER");
  });

  test("Backspace", async ({ page }) => {
    await pressAndCheck(page, "Backspace", "BACK_SPACE");
  });

  test("Tab", async ({ page }) => {
    await pressAndCheck(page, "Tab", "TAB");
  });

  test("Shift", async ({ page }) => {
    await pressAndCheck(page, "Shift", "SHIFT");
  });

  test("Alt", async ({ page }) => {
    await pressAndCheck(page, "Alt", "ALT");
  });
});
