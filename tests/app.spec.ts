import { test, expect } from "@playwright/test";
  
  test("home page shows title", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("title")).toHaveText("Hello CI/CD");
  });
  
  test("user can add an item", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("item-input").fill("Learn CI/CD");
    await page.getByTestId("add-btn").click();
    await expect(page.getByTestId("list")).toContainText("Learn CI/CD");
  });
  
  test("health endpoint is ok", async ({ request }) => {
    const res = await request.get("/health");
    expect(res.ok()).toBeTruthy();
    expect(await res.json()).toEqual({ status: "ok" });
  });
  
 