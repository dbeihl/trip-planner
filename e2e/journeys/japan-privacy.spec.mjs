import { expect, test } from "@playwright/test";

const bookingReference =
  /\b(?:[Cc]onfirmation(?: (?:number|code))?|PNR|[Rr]eference|Expedia itinerary|Klook(?: order| tickets \(order)?|eSIM)\s*[:#]?\s*\(?[A-Z0-9]{6,}\b/g;

test("the built Japan planner and calendar omit private booking references", async ({ request }) => {
  for (const page of ["japan-trip-planner.html", "calendar.html"]) {
    const response = await request.get(`/trip-planner/${page}`);
    expect(response.ok()).toBe(true);
    const count = [...(await response.text()).matchAll(bookingReference)].length;
    expect(count, `${page} exposes private booking references`).toBe(0);
  }
});
