import { expect, test } from "@playwright/test";

test("loads the demo without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Do work in a WebWorker!" })).toBeVisible();
  await expect(page.getByText("Pulsa el botón para comenzar.")).toBeVisible();
  expect(errors).toEqual([]);
});

test("calculates PI in a web worker and renders it inline", async ({ page }) => {
  await page.goto("/");

  const button = page.getByRole("button", { name: "Calculate PI" });
  await button.click();

  await expect(page.locator("output")).toHaveText("3.141572653589808");
  await expect(button).toBeEnabled();
});

test("the calculator works with the keyboard", async ({ page }) => {
  await page.goto("/");

  const button = page.getByRole("button", { name: "Calculate PI" });
  await button.focus();
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator("output")).toHaveText("3.141572653589808");
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );

  expect(hasOverflow).toBe(false);
});
