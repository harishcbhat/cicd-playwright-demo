import { test, expect } from "@playwright/test";
  
  test("@smoke app is up", async ({ page, request }) => {
    expect((await request.get("/health")).ok()).toBeTruthy();
    await page.goto("/");
    await expect(page.getByTestId("title")).toBeVisible();
  });