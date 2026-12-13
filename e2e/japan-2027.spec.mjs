import { test, expect } from "@playwright/test";

test("the hub opens the 2027 Japan draft with a complete food-first schedule and visa sheet", async ({ page }) => {
  await page.goto("/trip-planner/");
  await page.getByRole("link", { name: /Japan 2027/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Japan 2027");

  const arrivals = page.getByRole("region", { name: "Getting to Haneda" });
  await expect(arrivals.getByRole("row")).toHaveCount(4);
  await expect(arrivals).toContainText("25 minutes apart");
  await expect(arrivals).toContainText("separately");
  await expect(arrivals).toContainText("PR422");

  const days = page.getByRole("region", { name: "Day-by-day plan" }).getByRole("article");
  await expect(days).toHaveCount(17);
  await expect(days.first()).toContainText("Mar 25");
  await expect(days.last()).toContainText("Apr 10");
  for (const day of await days.all()) {
    await expect(day.getByRole("row")).toHaveCount(5);
    for (const meal of ["Breakfast", "Lunch", "Snack", "Dinner"]) {
      const row = day.getByRole("row", { name: new RegExp(meal) });
      expect(await row.getByRole("cell").last().innerText()).toMatch(/\S/);
    }
  }
  await expect(page.getByText("Shrine to confirm", { exact: true })).toHaveCount(15);
  await expect(page.getByRole("heading", { name: "Hakone" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tokyo Disneyland" })).toBeVisible();

  const sheet = page.getByRole("link", { name: "Download visa itinerary (.xlsx)" });
  const response = await page.request.get(new URL(await sheet.getAttribute("href"), page.url()).href);
  expect(response.ok()).toBe(true);
  const workbook = (await response.body()).toString("utf8");
  expect(workbook).toContain("Travel Itinerary");
  expect(workbook).toContain("March 25, 2027");
  expect(workbook).toContain("April 10, 2027");
});

test("the 2027 calendar lists the spring Japan trip and opens the draft", async ({ page }) => {
  await page.goto("/trip-planner/calendar.html");
  await page.getByRole("link", { name: /Japan 2027/ }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Japan 2027");
});
