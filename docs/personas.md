# Personas

Two of the people the planner is built for, as they appear in the repo's own data. The Playwright journeys in `e2e/journeys/` cite these. Facts here come from `src/data/` and `src/pages/calendar.astro`; update this file if those change.

## David

- Flies from Indianapolis. Most trips label his US flight group `From the USA — David (IND)`, with `traveler: "David"`.
- Japan: his group is `From the USA — David (IND → Davao, home from Haneda)`. See the [Japan flight data](../src/data/japan.js) for his itinerary.
- Philippines: flies in from the US through Manila to Coron, and flies home out of Davao at the end. That last leg is his alone.
- Trip membership is defined by `TRIP_GROUP` in [`src/pages/calendar.astro`](../src/pages/calendar.astro).

## Suzanne

- Lives in Davao. On the Philippines trip her flight group is `From the Philippines — Suzanne (DVO)` with `traveler: "Suzanne"`, a domestic hop up to Coron to meet David.
- Japan: her flight group is `From the Philippines — Suzanne (already in Davao)` with `traveler: "Suzanne"`. See the [Japan flight data](../src/data/japan.js) for her itinerary.
- The Philippines trip ends with a week in Malita at her family's place; she stays there when David flies home.
- Same trip groups as David.

## What "their view" means in this app

There are no logins or private itineraries in the static site. Full planners show each person's flight routing on the Plan tab (one block per traveler) and a shared day-by-day itinerary. For draft review pages, see [README.md](../README.md). The year calendar colors trips by traveler group. The journeys test those views.

## Shared views

- `calendar.html`: the "David & Suzanne" group and its trips, plus the "Everyone" trips, linked to each planner.
- Full planners' Itinerary tabs and draft review pages, which both see.
