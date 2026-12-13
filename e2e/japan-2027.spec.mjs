import { test, expect } from "@playwright/test";

test("the hub opens the 2027 Japan draft with a complete food-first schedule and visa sheet", async ({ page }) => {
  await page.goto("/trip-planner/");
  const draftCard = page.getByRole("link", { name: /Japan 2027/ });
  await expect(draftCard).toContainText("Draft");
  await draftCard.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Japan 2027");

  const arrivals = page.getByRole("region", { name: "Getting to Haneda" });
  await expect(arrivals.getByRole("article")).toHaveCount(3);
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
  await expect(page.getByText("Shrine to confirm", { exact: true })).toHaveCount(14);
  await expect(page.getByRole("heading", { name: "Hakone" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tokyo Disneyland" })).toBeVisible();

  const sheet = page.getByRole("link", { name: "Download visa itinerary (.xlsx)" });
  const response = await page.request.get(new URL(await sheet.getAttribute("href"), page.url()).href);
  expect(response.ok()).toBe(true);
  const workbook = (await response.body()).toString("utf8");
  expect(workbook).toContain("Travel Itinerary");
  expect(workbook).toContain("March 25, 2027");
  expect(workbook).toContain("April 10, 2027");
  expect(workbook).toContain("Depart Japan via Haneda Airport.");
});

test("travel meal cards cover positioning and returns, and arrival outcomes fit on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/trip-planner/japan-2027-trip-planner.html");
  const arrivals = page.getByRole("region", { name: "Getting to Haneda" });
  await expect(arrivals.getByRole("article")).toHaveCount(3);
  for (const option of await arrivals.getByRole("article").all()) {
    for (const label of ["Travel time", "After landing"]) {
      const bounds = await option.getByText(label, { exact: true }).boundingBox();
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(390);
    }
  }
  const feeds = page.getByRole("region", { name: "Flight-day meals" });
  await expect(feeds.getByRole("article")).toHaveCount(10);
  for (const card of await feeds.getByRole("article").all()) {
    for (const label of ["Breakfast", "Lunch", "Snack", "Dinner"]) {
      await expect(card.getByRole("row", { name: new RegExp(label) })).toContainText(/walk in|in flight|no reservation/i);
    }
  }
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the 2027 calendar lists the spring Japan trip and opens the draft", async ({ page }) => {
  await page.goto("/trip-planner/calendar.html");
  await page.getByRole("link", { name: /Japan 2027/ }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Japan 2027");
});
