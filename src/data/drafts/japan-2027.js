const palInternational = "https://www.philippineairlines.com/content/dam/palportal/migration/feature/timetable/261112-International-W26-as-of-Nov-12-2026.pdf#page=4";
const palDomestic = "https://www.philippineairlines.com/content/dam/palportal/migration/feature/timetable/261112-Domestic-W29-as-of-Nov-12-2026.pdf#page=2";

export const arrivals = {
  options: [
    {
      title: "A · Fly separately",
      cost: "$1,130–$1,920",
      routing: "Mar 24 · David: DL2005 IND 07:05 → MSP 07:55, then DL121 MSP 12:05 → HND 14:35 Mar 25. Mar 25 · Suzanne: PR2822 DVO 02:55 → MNL 04:40, then PR422 MNL 09:05 → HND 14:10.",
      time: "David 18h 30m · Suzanne 10h 15m, including connections.",
      immigration: "Scheduled to land 25 minutes apart. Plan to clear immigration separately and meet in the public arrivals hall after baggage and customs. Reconfirm terminals and share a meeting point before leaving.",
      breakdown: "IND–HND $900–$1,500 + DVO–HND $230–$420.",
    },
    {
      title: "B · Meet in Manila",
      cost: "$1,290–$2,330",
      routing: "David leaves IND around Mar 23 and reaches MNL by Mar 24. Suzanne flies PR2822 from DVO at 02:55 Mar 25. Both board PR422 at 09:05 and land HND 14:10.",
      time: "David about 38–52h with the Manila buffer · Suzanne 10h 15m. Shared flight 4h 05m.",
      immigration: "You reach the Haneda immigration hall together. Join the visitor queue together if directed. Officers may process each traveler separately. David also clears Philippine entry the day before.",
      breakdown: "IND–MNL $850–$1,450 + one MNL–HND seat $150–$320 + DVO–HND $230–$420 + Manila hotel $60–$140.",
    },
    {
      title: "C · Start together in Davao",
      cost: "$1,460–$2,610",
      routing: "David leaves IND around Mar 22–23 and aims to reach DVO by Mar 24. Both fly PR2822 DVO 02:55 → MNL 04:40 and PR422 MNL 09:05 → HND 14:10 on Mar 25.",
      time: "David about 45–62h with the Davao buffer · Suzanne 10h 15m. Both share the full DVO–HND routing.",
      immigration: "You travel together from Davao, including Philippine departure formalities in Manila. At Haneda, ask to approach together and follow the officers’ directions. David clears Philippine entry while positioning.",
      breakdown: "IND–DVO $950–$1,650 + two DVO–HND seats $460–$840 + Davao hotel $50–$120.",
    },
  ],
  notes: [
    "USD estimates for two adults, economy, inbound only. Include a positioning hotel where shown. Add return tickets, bags, Philippine travel tax if applicable, airport transfers and meals separately. Compare against round-trip or multi-city booking totals before ticketing.",
    "PAL advertised $478 round-trip DVO–HND for Feb 26–Mar 3, 2027 when checked Dec 13, 2026. That fare anchors the range but applies to a different trip. Exact March 25 fares and positioning flights still need quotes.",
    "PAL’s winter timetable lists the 02:55 DVO flight as PR2822 (listed as PR282 in the notes). It gives PR422 at 09:05–14:10. Treat the listed Delta legs as preferred and verify both before purchase. All clock times are local.",
    "In Manila, check baggage through to HND where available, confirm the domestic-to-international terminal transfer and pick a meeting point near the departure gate for B. In B or C, price David’s repositioning and PAL legs with enough buffer for separate tickets. For an overnight in the Philippines, confirm current entry and onward-ticket requirements.",
  ],
  sources: [
    ["PAL international timetable", palInternational],
    ["PAL domestic timetable", palDomestic],
    ["PAL Davao–Tokyo fares", "https://flights.philippineairlines.com/en/flights-from-davao-city-to-tokyo"],
    ["Delta flight search", "https://www.delta.com/flight-search/book-a-flight"],
    ["Philippine entry guidance", "https://philippineembassy-dc.org/visa/"],
  ],
};

export const lodging = {
  stay: "Both options cover 16 nights in Tokyo, March 25 to April 10, 2027. No hotel has been chosen or booked. Hakone is a day trip on April 8.",
  rates: "Rates seen December 13, 2026, for 2 adults in 1 room, room only. Rates may change. Totals include consumption tax and exclude Tokyo accommodation tax.",
  base: "The day-by-day plan uses Kamata as its base. If you choose Takanawa, start from Sengakuji Station instead.",
  options: [
    {
      id: "apa-kamata",
      name: "APA Hotel Keikyu Kamata-Ekimae",
      room: "Queen Room · 160 cm bed · 18 m²",
      total: "JPY 391,140",
      plan: "The cheapest plan charges the card at booking.",
      freeCancellationUntil: "March 24, 2027",
      station: "Keikyu Kamata Station (west exit), 3-minute walk",
      haneda: "8 minutes on a direct Keikyu train",
      sources: [
        ["Room and rates on Rakuten Travel", "https://hotel.travel.rakuten.co.jp/hotelinfo/plan/182382"],
        ["APA directions", "https://www3.apahotel.com/es/hotel/syutoken/tokyo/keikyukamata-ekimae/pamphlet/"],
      ],
    },
    {
      id: "tokyu-takanawa",
      name: "Tokyu Stay Takanawa",
      room: "Comfort Double · 160 cm bed · 18 m² · in-room washer-dryer",
      total: "JPY 522,040",
      plan: "Weekly plan",
      freeCancellationUntil: "March 22, 2027",
      station: "Sengakuji Station (exit A2), 1-minute walk. Takanawa Gateway Station, 5-minute walk.",
      haneda: "About 25 minutes on a direct Keikyu train from Sengakuji",
      sources: [
        ["Tokyu Stay room details", "https://www.tokyustay.co.jp/hotel/TN/room/"],
        ["Tokyu Stay rates", "https://reservation.tokyustay.co.jp/ja?areaId=239&hotelCode=76e72ffb6b831366ae0d1d251e5e53b2"],
        ["Tokyu Stay directions", "https://www.tokyustay.co.jp/en/hotel/takanawa-shinagawa-tokyo/#access"],
      ],
    },
  ],
  mapRecord722: "https://map.apahotel.com/map/722",
};

export const visa = {
  timing: "For a Philippine passport and a March 25, 2027 arrival, the Embassy’s three-month window opens December 25, 2026. Aim for a January 2027 appointment at the Japan Visa Application Centre in Davao, ideally by January 29. That target leaves about eight weeks for processing and any follow-up. The Embassy says tourist processing can take several weeks.",
  duration: "This draft spans 16 nights. Ask JVAC about a 30-day stay when filing, and make sure the permitted stay covers April 10 before committing to the return date. A 15-day stay would require an earlier departure.",
  draft: "The Japan MOFA-style sheet lists all 17 Japan dates. Add the confirmed flights, accommodation and contact details privately before filing with the current tourist-visa checklist. Keep all passport details and booking references in your private copy.",
  sources: [
    ["Embassy of Japan visa guidance", "https://www.ph.emb-japan.go.jp/itpr_en/00_000035.html"],
    ["Embassy FAQ on periods of stay", "https://www.ph.emb-japan.go.jp/itpr_ja/00_001000.html"],
    ["Tourist visa checklist", "https://www.ph.emb-japan.go.jp/files/100508281.pdf"],
    ["Book a JVAC appointment", "https://visa.vfsglobal.com/phl/en/jpn/book-an-appointment"],
  ],
};

export const season = {
  notes: "Tokyo’s usual cherry blossom window falls in late March and early April. Go early for hanami at Sumida Park, Chidorigafuchi or the Meguro River. Spring break overlaps the trip’s first half. Expect longer park, attraction and lunch lines and budget for higher hotel rates. Bloom timing shifts with the weather.",
  disney: "The draft puts Tokyo Disneyland on Tuesday, April 6. Disney lists 09:00–21:00 and ¥10,900 per adult, or ¥21,800 for two. April 9 is ¥8,900 per adult if you swap Shinagawa and Disney. Tickets are date- and park-specific and normally go on sale two months ahead at 14:00 JST. Check February 6 for April 6 tickets. Use the Disney app for food queues during spring break.",
  sources: [
    ["GO TOKYO cherry blossom guide", "https://www.gotokyo.org/en/story/guide/the-japanese-cherry-blossom-trees/index.html"],
    ["Disney April 2027 park calendar", "https://www.tokyodisneyresort.jp/en/tdl/monthly/calendar/202704/"],
    ["Disney ticket release rules", "https://plan.tokyodisneyresort.jp/guide-ticket.html?lang=en"],
    ["Tokyo Disneyland restaurant directory", "https://www.tokyodisneyresort.jp/en/tdl/restaurant/list/"],
  ],
};

export const travelFood = [
  "Pick the cards for your routing. Clock times are local, and meal times for unbooked legs and cabin service are planning estimates. Moving the departure date moves its meal card too.",
  "Set a three-hour timer after each meal or snack. While awake, eat the planned meal or use a packed backup when the timer goes off. Carry one shelf-stable serving per four hours of travel plus one spare. Restock on connections and follow security and destination food rules.",
];

const walkIn = "Walk in";
const reserve = "Reserve ahead";
const packed = "Packed snack or shelf-stable meal · anytime";
const meal = (name, hours, backup, booking = walkIn) => ({ name, hours, backup, booking });
const mealsAt = ["09:00", "12:00", "15:00", "18:30"];

function day(date, area, anchors, meals, options = {}) {
  return { date, area, anchors, meals, times: mealsAt, confirmShrine: true, ...options };
}

const inFlight = "In flight, timing estimated";
const indyBreakfast = meal("Starbucks at Indianapolis airport", "Target before 06:00 EDT", packed);
const manilaMeal = meal("Jollibee in Manila T1 departures", "24 hours", packed);
const davaoMeal = meal("Jollibee Lanang, Davao", "Confirm branch hours before leaving", packed);
const cabinMeal = (name) => meal(name, inFlight, packed, "No reservation for standard service");
const carryOnSnack = meal("Packed crackers and trail mix", "Anytime, including in flight", "Pack a second sealed snack · anytime", "No reservation");

export const travelDays = [
  {
    date: "2027-03-22", title: "David · Start positioning to Davao (C)",
    note: "Use this card if the US departure is on March 22. Move meals around the first flight and buy the lunch backup before boarding if the connection is short.",
    times: ["06:00 EDT", "09:30 EDT", "13:00 EDT equivalent", "16:30 EDT equivalent"],
    meals: [indyBreakfast, meal("Connection-airport deli sandwich", "Allow time before boarding, estimate", packed), carryOnSnack, cabinMeal("First long-haul meal or connection-airport rice bowl")],
  },
  {
    date: "2027-03-23", title: "David · US to the Philippines (B or C)",
    note: "Option B starts here. For C, follow the same intervals if already in flight. Use elapsed time over the Date Line, then reset to Philippine time after landing.",
    times: ["Start of waking travel", "+3 hours", "+6 hours", "+9 hours"],
    meals: [cabinMeal("Onboard breakfast or Indianapolis airport Starbucks before boarding"), cabinMeal("Onboard lunch or a connection-airport deli sandwich"), carryOnSnack, cabinMeal("Long-haul dinner tray")],
  },
  {
    date: "2027-03-24", title: "David · Indianapolis and Minneapolis (A)",
    note: "Breakfast at IND and lunch at MSP are before DL121. Use the packed snack three hours after lunch if the first tray runs late. Repeat every three waking hours until the pre-arrival meal.",
    times: ["05:45 EDT", "08:30 CDT", "11:30 CDT", "14:30 CDT equivalent"],
    meals: [indyBreakfast, meal("MSP T1 Angel Food Bakery sandwich", "04:40–21:00 Wednesday", "MSP T1 fresh-food vending · 24 hours"), carryOnSnack, cabinMeal("Delta DL121 meal tray")],
  },
  {
    date: "2027-03-24", title: "David · Manila or Davao buffer (B or C)",
    note: "For B use the Manila choices. For C use the Davao choices or your packed meal during the domestic hop. If still airborne at a slot, use cabin service or the packed backup.",
    times: ["08:00 PHT", "11:30 PHT", "15:00 PHT", "18:30 PHT"],
    meals: [cabinMeal("Pre-arrival breakfast or hotel breakfast after landing"), meal("Jollibee Manila T1 or Davao Lanang", "MNL 24 hours, DVO branch hours to verify", packed), carryOnSnack, meal("Positioning hotel dinner near Manila airport or in Davao", "17:30–21:00 estimate", "Jollibee Manila T1 · 24 hours, or packed dinner in Davao")],
  },
  {
    date: "2027-03-24", title: "Suzanne · Davao before the early departure",
    note: "David joins this plan in C after reaching Davao. Eat a packed meal around 22:30 PHT before DVO check-in if awake. Keep another snack for 02:00 and one for the terminal transfer in Manila.",
    times: ["09:00 PHT", "12:00 PHT", "15:30 PHT", "19:00 PHT"],
    meals: [davaoMeal, meal("SM Lanang food hall lunch", "11:00–20:00 planning window", packed), meal("SM Lanang bakery pastry", "11:00–20:00 planning window", packed), davaoMeal],
  },
  {
    date: "2027-03-25", title: "David · Delta arrival at Haneda (A)",
    note: "Use Japan time for these slots. If cabin service comes earlier, move the next packed snack forward too. Eat at the gate, in the terminal or before transfer when the queue disrupts a slot.",
    times: ["08:30 JST", "12:00 JST", "15:00 JST", "18:30 JST"],
    meals: [cabinMeal("Delta DL121 pre-arrival breakfast or packed oats"), carryOnSnack, meal("Air Lawson in Haneda T3’s entrance plaza", "24 hours", packed), meal("Nihao Honten in Kamata", "17:00–22:00 planning window", "Kamata Station food hall bento · through 20:00 estimate")],
  },
  {
    date: "2027-03-25", title: "Suzanne and David on B/C · PAL arrival at Haneda",
    note: "Suzanne starts with PR2822 from Davao, joined by David in C. In B, David meets her at Manila. Eat around 02:00 PHT before the Davao flight if awake and use another packed snack by 05:30 PHT during the Manila transfer.",
    times: ["08:00 PHT", "11:30 PHT", "15:00 JST", "18:30 JST"],
    meals: [manilaMeal, cabinMeal("PR422 meal tray"), meal("Air Lawson in Haneda T3’s entrance plaza", "24 hours", packed), meal("Nihao Honten in Kamata", "17:00–22:00 planning window", "Kamata Station food hall bento · through 20:00 estimate")],
  },
  {
    date: "2027-04-10", title: "David · Haneda to Indianapolis",
    note: "Routing and departure time are open. Use an MSP food stop if connecting there. After lunch, repeat the three-hour timer through boarding, flight meals and the connection even when the local calendar repeats.",
    times: ["09:00 JST", "12:00 JST", "+3 hours", "+6 hours"],
    meals: [meal("Yoshinoya at Haneda T3 before security", "24 hours", "Air Lawson Haneda T3 · 24 hours"), meal("Haneda T3 Sky Kitchen lunch", "24 hours at select counters", packed), carryOnSnack, cabinMeal("First onboard dinner, or MSP T1 food court if already landed")],
  },
  {
    date: "2027-04-10", title: "Suzanne · Haneda to Manila",
    note: "These slots assume an afternoon departure and evening Manila arrival. Eat the onboard meal or a packed snack by 17:30 JST, then eat again by 22:30 PHT if connecting straight to Davao. Shift the slots around the confirmed flight.",
    times: ["09:00 JST", "12:00 JST", "15:00 JST", "19:30 PHT"],
    meals: [meal("Yoshinoya at Haneda T3 before security", "24 hours", "Air Lawson Haneda T3 · 24 hours"), meal("Haneda T3 Sky Kitchen lunch", "24 hours at select counters", packed), meal("Café & Books at Haneda T3 or a packed boarding snack", "07:30–21:30 for the café", packed), manilaMeal],
  },
  {
    date: "2027-04-11", title: "Suzanne · Manila to Davao if the connection lands next day",
    note: "For an overnight connection, have a packed bite around 01:30 PHT if awake and the previous snack was around 22:30. If you fly home April 10, use the same meal choices that evening.",
    times: ["08:00 PHT", "11:30 PHT", "15:00 PHT", "18:30 PHT"],
    meals: [davaoMeal, meal("SM Lanang food hall lunch", "11:00–20:00 planning window", packed), meal("SM Lanang bakery pastry", "11:00–20:00 planning window", packed), davaoMeal],
  },
];

export const days = [
  day("2027-03-25", "Arrival and Kamata", ["Meet after Haneda arrivals, then check in", "Gyoza dinner near Kamata Station if energy allows"], [
    meal("Manila gate café or Delta pre-arrival meal", "Around 08:00 PHT on PAL, carrier service on Delta", packed),
    meal("PR422 onboard meal or a packed lunch on Delta", "Aim for 11:30 PHT on PAL or 12:00 JST on Delta", packed),
    meal("Air Lawson in Haneda T3’s entrance plaza", "24 hours", packed),
    meal("Nihao Honten gyoza, Kamata", "17:00–22:00 planning window", "Kamata Station food hall bento · through 20:00"),
  ], {
    times: ["08:00 PHT / in flight", "11:30 PHT / 12:00 JST", "15:00 JST", "18:30 JST"],
    confirmShrine: false,
    visaActivity: "Arrive in Japan at Haneda Airport. Travel to Tokyo accommodation.",
  }),
  day("2027-03-26", "Shinjuku", ["Shinjuku Gyoen for spring blossoms", "Tokyo Metropolitan Government Building observatory"], [
    meal("Sarabeth’s Lumine Shinjuku", "09:00–22:00", "Shinjuku Station bakery · 08:00–19:00 estimate"),
    meal("Fūunji tsukemen", "11:00–15:00", "Shinjuku Takashimaya food hall bento · 10:30–19:30 estimate"),
    meal("Brooklyn Parlor Shinjuku", "11:30–21:00 planning window", "Isetan Shinjuku confectionery counters · 10:00–20:00"),
    meal("Tsunahachi Sōhonten tempura", "11:00–21:00 planning window", "Lumine 1 Shinjuku restaurant floors · until 21:00 estimate", "Walk in early"),
  ]),
  day("2027-03-27", "Asakusa", ["Sumida Park riverside hanami", "Nakamise and the Sensō-ji precinct"], [
    meal("February Cafe toast set", "08:15–16:30 (last order)", "Asakusa Station bakery · 08:00–19:00 estimate"),
    meal("Namiki Yabusoba", "11:00–18:00 planning window", "Asakusa EKIMISE food hall · 10:00–19:30 estimate"),
    meal("Kameju dorayaki", "10:00–19:00 planning window", "Asakusa Silk Pudding · through 18:00 estimate"),
    meal("Asakusa Mugitoro set menu", "17:00–22:30", "Asakusa EKIMISE bento · until 19:30 estimate", reserve),
  ]),
  day("2027-03-28", "Ueno", ["Ueno Park hanami before the crowds", "One Tokyo National Museum gallery"], [
    meal("Andersen at ecute Ueno", "08:00–20:00 planning window", "Ueno Station NewDays · 07:00–21:00 estimate"),
    meal("Inshotei lunch in Ueno Park", "11:00–15:00 planning window", "ecute Ueno bento counters · 10:00–20:00 estimate", reserve),
    meal("Ueno Park Starbucks", "08:00–20:00", "Usagiya dorayaki · 09:00–18:00 estimate"),
    meal("Izu-ei Honten eel", "11:00–20:00 planning window", "Ueno Marui dining floors · through 20:00 estimate", "Reservation advised"),
  ]),
  day("2027-03-29", "Kudanshita", ["Chidorigafuchi moat hanami", "Kitanomaru Park or the Science Museum"], [
    meal("Excelsior Caffé Kudanshita", "06:45–22:00 weekdays", "Kudanshita Station convenience shop · 07:00–21:00 estimate"),
    meal("Royal Host Kudanshita lunch set", "11:00–15:00 lunch window", "Kudanshita Station convenience shop bento · 07:00–21:00 estimate"),
    meal("Chidorigafuchi picnic with a packed bakery sweet", "Buy at Excelsior before noon", "Excelsior Caffé Kudanshita · 06:45–22:00"),
    meal("Kudanshita Sushimasa", "17:30–22:00 weekdays, last order 21:00", "Royal Host Kudanshita dinner · through 21:00 estimate", reserve),
  ]),
  day("2027-03-30", "Kiyosumi-Shirakawa", ["Kiyosumi Gardens", "Fukagawa Edo Museum"], [
    meal("Blue Bottle Coffee flagship waffles", "08:00–19:00", "iki ESPRESSO · 08:00–18:00 estimate"),
    meal("Fukagawa Kamasho clam rice", "11:00–15:00 Tuesday", "iki ESPRESSO brunch · 08:00–18:00 estimate"),
    meal("iki ESPRESSO cake", "08:00–18:00 planning window", "Blue Bottle flagship pastry · 08:00–19:00"),
    meal("Fukagawajuku Honten clam rice", "17:00–21:00 weekdays", "FamilyMart near Kiyosumi-Shirakawa Station · 24 hours estimate"),
  ]),
  day("2027-03-31", "Nakameguro", ["Meguro River east-bank cherry blossom walk", "Small shops around Nakameguro Kōkashita"], [
    meal("Onibus Coffee Nakameguro and a pastry", "09:00–18:00", "Nakameguro Station bakery · 08:00–19:00 estimate"),
    meal("Soup Stock Tokyo Nakameguro", "10:00–21:00, last order 20:30", "Nakameguro Kōkashita lunch counters · 11:30–14:00 estimate"),
    meal("Starbucks Reserve Roastery Tokyo", "08:00–21:00 planning window", "Onibus Coffee · 09:00–17:00 estimate"),
    meal("Nakameguro Grill", "17:30–21:30 planning window", "Nakameguro Kōkashita counters · through 21:00 estimate", "Reservation advised"),
  ]),
  day("2027-04-01", "Kichijoji", ["Inokashira Park lakeside hanami", "Sunroad and Harmonica Yokocho"], [
    meal("Boulangerie Bistro EPEE bakery", "09:30–18:00 planning window", "atre Kichijoji station bakery · 08:00–19:00 estimate"),
    meal("Satou Kichijoji menchi-katsu", "10:30–19:00 planning window", "atre Kichijoji bento counters · 10:00–20:00 estimate"),
    meal("Hattifnatt Kichijoji", "12:00–17:00 planning window", "EPEE bakery sweets · through 18:00 estimate"),
    meal("Iseya Sohonten yakitori", "12:00–21:00 planning window", "Kichijoji Daiyagai restaurant row · through 21:00 estimate"),
  ], { times: ["09:45", "12:30", "15:30", "18:30"] }),
  day("2027-04-02", "Yanaka", ["Yanaka Cemetery’s cherry tree lanes", "Yanaka Ginza and Yūyake Dandan"], [
    meal("Kayaba Coffee in Yanaka", "09:00–17:00 planning window", "NewDays at Nippori Station · 07:00–21:00 estimate"),
    meal("Kikumi Sembei and Suzuki Niku’s Yanaka Ginza croquettes", "11:00–17:00 planning window", "Nippori Station bento counters · 10:00–20:00 estimate"),
    meal("Yanaka Shippoya doughnuts", "10:00–18:00 planning window", "Yanaka Coffee Yanaka branch · 10:00–18:00 estimate"),
    meal("Yakiniku Yanaka Tansei", "17:00–23:00, last order 22:00", "Nippori Station bento counters · through 20:00 estimate", "Reservation advised"),
  ]),
  day("2027-04-03", "Ginza", ["Kabukiza Gallery and roof garden", "Ginza design shops and depachika"], [
    meal("Tricolore Ginza Honten", "09:00–18:00 planning window", "Veloce in Higashi-Ginza · 08:00–20:00 estimate"),
    meal("Ginza Kagari Honten chicken ramen", "11:00–15:00 planning window", "Ginza Mitsukoshi food hall · 10:00–20:00"),
    meal("Ginza Kimuraya anpan", "10:00–20:00 planning window", "Matsuya Ginza sweets counters · 11:00–20:00 estimate"),
    meal("Ginza Bairin tonkatsu", "11:30–20:00 planning window", "Ginza Mitsukoshi bento counters · until 20:00"),
  ]),
  day("2027-04-04", "Kagurazaka", ["Kakurenbo Yokocho and Hyogo Yokocho lanes", "Canal walk near Iidabashi"], [
    meal("Doutor Iidabashi Kagurazaka", "08:00–20:00 Sunday", "Iidabashi Station convenience shop · 07:00–21:00 estimate"),
    meal("Kagurazaka Saryo main shop", "11:30–18:00 planning window", "Canal Cafe waterside counter · around 11:30–17:00 estimate"),
    meal("Baikatei wagashi", "10:00–18:00 planning window", "Kagurazaka Saryo sweets · through 18:00 estimate"),
    meal("Canal Cafe Restaurant Side", "Dinner from 17:00 Sunday", "Iidabashi Ramla restaurants · through 20:00 estimate", "Reservation advised"),
  ]),
  day("2027-04-05", "Odaiba", ["Odaiba Marine Park waterfront and cherry trees", "Symbol Promenade Park and the DiverCity plaza"], [
    meal("Eggs ’n Things Odaiba", "09:00–22:00", "Aqua City Odaiba Starbucks · 09:00–20:00 estimate"),
    meal("Tokyo Gourmet Stadium food court at DiverCity", "11:00–21:00 weekday food court", "Aqua City restaurant floors · 11:00–20:00 estimate"),
    meal("Gong cha at DiverCity", "11:00–20:00 planning window", "DiverCity food court dessert counters · 11:00–21:00"),
    meal("DiverCity restaurant floors for a set dinner", "11:00–22:00 weekday restaurant zone", "Tokyo Gourmet Stadium · through 21:00"),
  ], {
    sources: [
      ["Odaiba hanami route", "https://www.tokyo-odaiba.net/en/course/hanami/"],
      ["Eggs ’n Things Odaiba", "https://www.eggsnthingsjapan.com/odaiba/"],
      ["DiverCity hours", "https://mitsui-shopping-park.com/en/divercity-tokyo/hour/index.html"],
    ],
  }),
  day("2027-04-06", "Tokyo Disneyland", ["Enchanted Tale of Beauty and the Beast if available", "One show or a leisurely circuit of the park"], [
    meal("Sweetheart Cafe pastries in World Bazaar", "09:30–19:00 estimate", "Refreshment Corner · 09:30–19:00 estimate"),
    meal("Hungry Bear Restaurant curry", "10:30–19:00 estimate", "Grandma Sara’s Kitchen · 11:00–19:00 estimate, mobile order available", "Mobile order available"),
    meal("Ice Cream Cones in World Bazaar", "11:00–18:00 estimate", "Sweetheart Cafe pastry · 09:30–19:00 estimate"),
    meal("Eastside Cafe pasta", "11:00–20:00 estimate", "Plazma Ray’s Diner · 11:00–20:00 estimate, mobile order available", "Priority Seating advised"),
  ], {
    times: ["09:30", "11:30", "15:00", "18:30"],
    confirmShrine: false,
    note: "Confirm restaurant hours in the Disney app after entering. Have a breakfast snack before queuing at the entrance if you are up early.",
    visaActivity: "Visit Tokyo Disneyland in Urayasu, Chiba.",
  }),
  day("2027-04-07", "Shimokitazawa", ["BONUS TRACK bookshops and courtyards", "Vintage shops and the reload pedestrian stretch"], [
    meal("SIDEWALK COFFEE ROASTERS at reload", "08:00–18:00 planning window", "Shimokitazawa Station bakery · 08:00–19:00 estimate"),
    meal("Rojiura Curry SAMURAI. Shimokitazawa", "11:30–15:00 lunch window", "BONUS TRACK food shops · 12:00–18:00 estimate"),
    meal("Shiro-Hige’s Cream Puff Factory, Shimokitazawa", "11:00–18:00 planning window", "SIDEWALK COFFEE ROASTERS · through 18:00 estimate"),
    meal("Chopsticks at Mikan Shimokita", "17:00–21:00 planning window", "Mikan Shimokita restaurant counters · through 21:00 estimate"),
  ]),
  day("2027-04-08", "Hakone", ["Hakone-Yumoto and the Hayakawa riverside", "Open-Air Museum in Ninotaira, with time to return for dinner"], [
    meal("Hakone Cafe bakery at Hakone-Yumoto Station", "10:00–17:00 on weekdays", "Packed breakfast on the train · anytime"),
    meal("Bella Foresta at the Hakone Open-Air Museum", "11:00–15:30 weekdays", "Ninotaira packed bento · pick up at Hakone-Yumoto before leaving"),
    meal("Cha no Chimoto sweets back in Hakone-Yumoto", "10:00–16:30 on weekdays", "Hakone Cafe pudding · until 17:00"),
    meal("Kinosuke grilled fish in Hakone-Yumoto", "17:30–22:00 on Thursday, last order 21:30", "7-Eleven Hakone-Yumoto Ekimae bento · 24 hours", "Reservation advised"),
  ], {
    times: ["10:00", "12:30", "15:30", "18:30"],
    note: "Eat a packed breakfast by 08:00 if leaving early. Confirm the last train back to Tokyo before dinner.",
    visaActivity: "Visit Hakone-Yumoto and the Hakone Open-Air Museum in Hakone, Kanagawa.",
    sources: [
      ["Hakone Cafe", "https://www.hakonenavi.jp/spot/1254"],
      ["Bella Foresta", "https://www.hakone-oam.or.jp/en/restaurantsandshops/bellaforesta"],
      ["Cha no Chimoto", "https://www.hakonenavi.jp/spot/1280"],
      ["Kinosuke", "https://kinosuke.co.jp/index-en.html"],
      ["7-Eleven Hakone-Yumoto Ekimae hours", "https://location.sevenbank.co.jp/sevenbank/spot/detail?code=0000009757"],
    ],
  }),
  day("2027-04-09", "Shinagawa", ["Walk the old Tōkaidō in Kita-Shinagawa", "Shinagawa Intercity plaza and an early pack-up"], [
    meal("PAUL at ecute Shinagawa", "08:00–22:00 weekdays", "Shinagawa Station NewDays · 05:50–23:30"),
    meal("Shinagawa Intercity lunch floors", "11:30–14:00 planning window", "ecute Shinagawa bento counters · 10:00–20:00 estimate"),
    meal("Deandeluca Shinagawa café", "08:00–20:00 planning window", "Shinagawa Station bakery sweets · through 19:00 estimate"),
    meal("Tsubame Grill Shinagawa Ekimae", "11:30–21:00 planning window", "ecute Shinagawa bento counters · through 20:00 estimate"),
  ]),
  day("2027-04-10", "Haneda departure", ["Check in for the international flights", "T3 observation deck before security if time allows"], [
    meal("Yoshinoya at Haneda T3, before security", "24 hours", "Air Lawson in Haneda T3’s entrance plaza · 24 hours"),
    meal("Haneda T3 Tokyo Sky Kitchen, after security", "24 hours at select counters", "Haneda T3 airside convenience shop · check airport hours"),
    meal("Café & Books at Haneda T3, after security", "07:30–21:30", packed),
    meal("Onboard dinner or Haneda T3 Sky Kitchen", "Carrier service or 24 hours at select counters", packed),
  ], {
    confirmShrine: false,
    note: "Return flights and terminals are open. Allow about three hours at the airport and shift the meal times around check-in.",
    visaActivity: "Depart Japan via Haneda Airport.",
  }),
];

export default {
  meta: {
    dates: { arrive: days[0].date, depart: days.at(-1).date, nights: 16 },
    hub: {
      order: 1.1,
      emoji: "🌸",
      title: "Japan 2027",
      meta: "Draft · Mar 25 to Apr 10 · Tokyo · Hakone · Tokyo Disneyland",
      go: "Japan 2027",
      blurb: "Compare three arrivals at Haneda, then explore one area a day with meals and backups already penciled in.",
    },
  },
};
