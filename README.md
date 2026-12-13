# trip-planner

A static Astro trip-planning site. [Open the trip hub](https://dbeihl.github.io/trip-planner/) to choose a destination. Full planners combine a budget ledger and a day-by-day itinerary over one shared state, with PDF, Excel, and text exports. Draft review pages show proposed trips without an adjustable budget ledger.

The [Japan 2027 draft](https://dbeihl.github.io/trip-planner/japan-2027-trip-planner.html) compares arrival and Tokyo hotel options and organizes each day around one area, with meal choices and backups. It also offers a downloadable visa itinerary. Both full planners and drafts appear on the hub and trip calendar.

The Japan 2027 draft, visa workbook, and hub and calendar entries omit travelers' first names, flight numbers, flight times, and the US departure airport. Travel-day meals use cues relative to departure and landing. Its calendar group is "Two travelers."

**Status:** this repo is now the canonical home of the live Japan trip (`src/data/japan.js`) as well as the workbench for generalizing the engine to other destinations. The design lives in [`GENERALIZATION-PLAN.md`](GENERALIZATION-PLAN.md); the work is tracked in Issues.

## Why this repo exists

The Japan planner started in a separate, private repo (`japan-travel`), archived 2026-08-07 after its Osaka restructure merged there (`japan-travel`#12). This repo is now canonical for that live trip: Davao → Osaka → Tokyo, Kyoto and Nara as day trips out of Osaka, Oct 24 to Nov 8 2026. It is also where the **engine is generalized** to other destinations; `src/data/japan.js` isn't a frozen reference dataset, and the validator, tests, and e2e are the regression gates going forward.

## Files

| File                      | Role                                                                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/scripts/engine.js`   | The shared full-planner engine (cost ledger, itinerary view, exports), reading each trip's data from `src/data/<trip>.js` via `src/pages/<trip>-trip-planner.astro`. |
| `GENERALIZATION-PLAN.md`  | The design/plan: architecture, the `TripData` schema, phased build, open decisions.                                                             |

## Running

Use Node.js 22, as pinned in `.nvmrc`. Install dependencies with `npm ci`, then run `npx astro dev` and open `http://localhost:4321/trip-planner/`. To preview the static build, run `npx astro build`, then `npx astro preview`, and open `http://localhost:4321/trip-planner/`. Exports work offline once the planner has loaded.

## The one architectural move

Full planners separate the trip-agnostic engine in `src/scripts/engine.js` from trip data in `src/data/<trip>.js`, rendered through `src/layouts/Planner.astro`. Draft data lives in `src/data/drafts/` and is rendered by dedicated review pages. `GENERALIZATION-PLAN.md` records the original phased design.
