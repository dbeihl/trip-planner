import { days } from "../data/drafts/japan-2027.js";
import { buildXlsx } from "../scripts/xlsx.js";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC", year: "numeric", month: "long", day: "numeric",
});

export function GET() {
  const cell = (v, s) => ({ v, s });
  const lastDate = days.at(-1).date;
  const rows = [
    [],
    [null, null, null, cell("(Year)      (Month)      (Day)", 5)],
    [],
    [cell("Travel Itinerary", 2)],
    [],
    [cell("The travel itinerary of the visa applicant(s) is as follows:")],
    [],
    ["Date", "Activity Plan", "Contact", "Accommodation"].map((label) => cell(label, 4)),
    ...days.map((day) => [
      cell(dateFormat.format(new Date(day.date)), 3),
      cell(day.visaActivity || `Sightseeing in ${day.area}, Tokyo.`, 3),
      cell("", 3),
      cell(day.date === lastDate ? "Departure" : "", 3),
    ]),
  ];
  const workbook = buildXlsx([
    { name: "Visa Itinerary", rows, cols: [20, 64, 25, 30], merges: ["A4:D4"] },
  ]);
  return new Response(workbook, {
    headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  });
}
