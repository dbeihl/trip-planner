// Smoke test of built planner pages — the DOM wiring the unit tests
// deliberately avoid. Guards the failure the engine's NaN banner exists for:
// a data gap or renamed element that freezes or corrupts the grand total.
// Two pages cover distinct data shapes: Japan (routeDetail rendering, plus a
// role-less side-trip leg) and Yellowstone (generic legs, fly/drive + rental).
import { test, expect } from "@playwright/test";

const MONEY = /^\$[\d,]+$/; // "$8,412" — and never "$NaN"

for (const slug of ["japan", "yellowstone"]) {
  test(`${slug}: renders a finite total, rescales with party size, itinerary fills`, async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", (e) => pageErrors.push(String(e)));

    await page.goto(`/trip-planner/${slug}-trip-planner.html`);

    // budget tab: a real dollar total, no NaN banner
    const total = page.locator("#grandTotal");
    await expect(total).toHaveText(MONEY);
    await expect(page.locator("#recalcNanBanner")).toHaveCount(0);
    await expect(page.locator("#breakdown .breakdown-row").first()).toBeVisible();

    // meta.minRating drives the hotel-tier floor per trip; the markup default
    // (8.0) must still stand for trips that don't set one, so lowering Japan's
    // floor never moves another trip's default total.
    await expect(page.locator("#minRating")).toHaveValue(
      slug === "japan" ? "7.0" : "8.0",
    );

    // The floor must be applied before the first recalc(), not just displayed:
    // set it later and the control reads 7.0 while applyRatingFilter() has
    // already hidden the sub-8.0 tiers, so they stay invisible on first paint.
    // Asserted here, on the Plan tab — after the itinerary tab opens, the whole
    // Plan pane is hidden and every tier reads as invisible regardless.
    if (slug === "japan") {
      await expect(
        page
          .locator("#osakaTiers label.tier")
          .filter({ hasText: "Doyanen" })
          .first(),
      ).toBeVisible();
    }

    // Pin Japan's default total. A leg cost or hotel rate edited without
    // updating the figures quoted in the PR/README goes unnoticed otherwise —
    // this fails loudly instead. Update deliberately when the trip changes.
    if (slug === "japan") {
      await expect(total).toHaveText("$5,275");
      await expect(page.locator("#tokyoTiers")).toContainText("Tokyu Stay Shibuya");
      await expect(page.locator("#tokyoTiers")).toContainText("Not priced");
      await expect(page.locator("body")).toContainText("Nozomi 80");
      await expect(page.locator("#osakaActivities")).toContainText("Private tour, booked (Klook)");
      await expect(page.locator("#osakaActivities")).toContainText("Booked");
    }

    // party size drives recalc(): 2 → 4 travelers must change the total
    // (lodging doubles at minimum) and keep it a number
    const before = await total.textContent();
    await page.fill("#travelerCount", "4");
    await expect(total).not.toHaveText(before);
    await expect(total).toHaveText(MONEY);
    await expect(page.locator("#recalcNanBanner")).toHaveCount(0);

    // itinerary tab renders day rows from the same state
    await page.click('[data-tab="itin"]');
    await expect(page.locator("#itinRail .drow").first()).toBeVisible();
    if (slug === "japan") {
      const rail = page.locator("#itinRail");
      await expect(rail).toContainText("Tokyu Stay Shibuya");
      await expect(rail).toContainText("Nozomi 80");
      await expect(rail).toContainText("Katsuo-ji");
      await expect(rail).toContainText("Grand Front");
      await expect(rail).toContainText("Tokyo PC");
      await expect(rail).toContainText("Tokyo Radio Department Store");
      await expect(rail).not.toContainText("Harry Potter");
      await expect(rail).toContainText("Shibuya Sky");
      await expect(rail).toContainText("10:00 AM");
      await expect(rail).not.toContainText("still to book");
      await expect(rail).toContainText("Keikyu");
      await expect(rail).toContainText("Shinagawa");
      await expect(rail).toContainText("Meiji Jingu");
      await expect(rail).not.toContainText("Cat Street");
      await expect(rail).toContainText("Ginza");
      await expect(rail).toContainText("Private tour, booked (Klook)");
      await expect(rail).not.toContainText("Shitenno-ji");
      await expect(rail).not.toContainText("Shinsekai");
    }

    expect(pageErrors).toEqual([]);
  });
}
