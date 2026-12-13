import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

async function expectMealChoices(card) {
  await expect(card.getByRole("row")).toHaveCount(5);
  for (const meal of ["Breakfast", "Lunch", "Snack", "Dinner"]) {
    const row = card.getByRole("row", { name: new RegExp(`^${meal}\\b`) });
    await expect(row.getByRole("cell").first().locator("strong")).toHaveText(/\S/);
    await expect(row.getByTestId("meal-backup")).toHaveText(/\S/);
  }
}

test("the hub opens the 2027 Japan draft with a complete food-first schedule", async ({ page }) => {
  await page.goto("/trip-planner/");
  const draftCard = page.getByRole("link", { name: /Japan 2027/ });
  await expect(draftCard).toContainText("Draft");
  await draftCard.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Japan 2027");

  const arrivals = page.getByRole("region", { name: "Getting to Haneda" });
  await expect(arrivals.getByRole("article")).toHaveCount(3);
  await expect(arrivals).toContainText("separately");

  const days = page.getByRole("region", { name: "Day-by-day plan" }).getByRole("article");
  await expect(days).toHaveCount(17);
  await expect(days.first()).toContainText("Mar 25");
  await expect(days.last()).toContainText("Apr 10");
  for (const day of await days.all()) {
    await expectMealChoices(day);
  }
  await expect(page.getByText("Shrine to confirm", { exact: true })).toHaveCount(14);
  await expect(page.getByRole("heading", { name: "Hakone" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tokyo Disneyland" })).toBeVisible();
});

test("lodging lists both Tokyo hotels for the full 16-night stay", async ({ page }) => {
  await page.goto("/trip-planner/japan-2027-trip-planner.html");
  await page.getByRole("link", { name: "Lodging", exact: true }).click();

  const lodging = page.getByRole("region", { name: "Tokyo lodging" });
  await expect(lodging).toContainText("March 25 to April 10, 2027");
  await expect(lodging).toContainText("No hotel has been chosen or booked.");
  await expect(lodging.getByRole("article")).toHaveCount(2);

  const apa = lodging.getByRole("article", { name: "APA Hotel Keikyu Kamata-Ekimae" });
  await expect(apa).toContainText("16-night total");
  await expect(apa).toContainText("JPY 391,140");

  const tokyu = lodging.getByRole("article", { name: "Tokyu Stay Takanawa" });
  await expect(tokyu).toContainText("16-night total");
  await expect(tokyu).toContainText("JPY 522,040");

  const mapNote = lodging.getByText(/APA map record 722 points to Hotel Japan Shiga/);
  await expect(mapNote).toBeVisible();
  await expect(mapNote).toContainText("Shiga Kogen, Nagano");
});

test("the Japan 2027 draft publishes routes and meal cues without flight schedules", async ({ page }) => {
  await page.goto("/trip-planner/japan-2027-trip-planner.html");
  const arrivals = page.getByRole("region", { name: "Getting to Haneda" });
  for (const city of ["Davao", "Manila", "Haneda"]) {
    await expect(arrivals).toContainText(city);
  }

  const flightMeals = page.getByRole("region", { name: "Flight-day meals" });
  const days = page.getByRole("region", { name: "Day-by-day plan" }).getByRole("article");
  const flightNumbers = /\b[A-Z]{2}[- ]?\d{2,4}\b/g;
  const clockTimes = /\b(?:[01]?\d|2[0-3]):[0-5]\d\b/g;
  const flightDetails = [arrivals, flightMeals, days.first(), days.last()];
  for (const section of flightDetails) {
    const text = await section.innerText();
    expect(Array.from(text.matchAll(flightNumbers)).length, "published flight numbers").toBe(0);
    expect(Array.from(text.matchAll(clockTimes)).length, "published travel clock times").toBe(0);
  }
  await expect(flightMeals).toContainText("Before departure");
  await expect(flightMeals).toContainText("After landing");
  const lunch = flightMeals
    .getByRole("table", { name: "Meals for Arrival at Haneda from the US (A)" })
    .getByRole("row", { name: /^Lunch\b/ });
  await expect(lunch).toContainText("During the flight");
  await expect(lunch).toContainText("Onboard lunch");
});

test.describe("with service workers disabled", () => {
  test.use({ serviceWorkers: "block" });

  test("the loaded Japan 2027 planner downloads the visa sheet offline", async ({ page, context }) => {
    await page.goto("/trip-planner/japan-2027-trip-planner.html");
    await context.setOffline(true);
    const sheet = page.getByRole("link", { name: "Download visa itinerary (.xlsx)" });
    const [download] = await Promise.all([page.waitForEvent("download"), sheet.click()]);
    expect(new URL(download.url()).protocol).toMatch(/^(data|blob):$/);
    expect(download.suggestedFilename()).toBe("japan-2027-visa.xlsx");
    const workbook = await readFile(await download.path());
    expect(workbook.subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
    const content = workbook.toString("utf8");
    expect(content).toContain("Travel Itinerary");
    expect(content).toContain("March 25, 2027");
    expect(content).toContain("April 10, 2027");
    expect(content).toContain("Depart Japan via Haneda Airport.");
  });
});

test("travel meal cards cover positioning and returns, and arrival outcomes fit on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/trip-planner/japan-2027-trip-planner.html");
  const arrivals = page.getByRole("region", { name: "Getting to Haneda" });
  await expect(arrivals.getByRole("article")).toHaveCount(3);
  for (const option of await arrivals.getByRole("article").all()) {
    for (const label of ["Connections", "After landing"]) {
      const labelText = option.getByText(label, { exact: true });
      await expect(labelText).toBeVisible();
      const bounds = await labelText.boundingBox();
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(390);
    }
  }
  const feeds = page.getByRole("region", { name: "Flight-day meals" });
  await expect(feeds.getByRole("article")).toHaveCount(10);
  for (const card of await feeds.getByRole("article").all()) {
    await expectMealChoices(card);
  }
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the 2027 calendar lists the spring Japan trip and opens the draft", async ({ page }) => {
  await page.goto("/trip-planner/calendar.html");
  const entry = page.getByTestId("calendar-legend-item").filter({ hasText: "Japan 2027" });
  await expect(entry.getByText(/^Two travelers$/i)).toBeVisible();
  const keyGroup = page.locator(".group").filter({ hasText: /^Two travelers$/i });
  await expect(keyGroup).toBeVisible();
  const keyColor = await keyGroup.locator(".swatch").evaluate((swatch) => getComputedStyle(swatch).backgroundColor);
  await expect(entry.locator(".swatch")).toHaveCSS("background-color", keyColor);
  await entry.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Japan 2027");
});
