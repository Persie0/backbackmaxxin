# BackpackMaxxin 🎒

[Interactive route explorer](https://persie0.github.io/backbackmaxxin/) · [Complete route report](reports/Backpack_routes_July_August_2027.md) · [Sortable CSV](reports/Backpack_routes_July_August_2027.csv)

A dated flight-graph catalogue for low-cost sightseeing trips in July and August 2027, not a package or beach holiday.

## Research snapshot — 1 January 2027

- **1,300 dated fare observations**; 1,408 stored flight records including distinct observations referenced by earlier itineraries.
- **1,472 multi-city route variants** across 238 distinct city sequences; 706 with all flight times retained, 766 requiring calendar/time details to be confirmed.
- 509 end in Budapest (314 fully timed); the others return to Bratislava or Vienna.
- Every recorded route leg at most €40, only Wizz Air regular non-club or Ryanair group base fares.
- 102 actual airport locations from [OurAirports public-domain data](https://ourairports.com/data/).
- [1 January fare refresh](reports/2027-01-01-refresh.md) and [29 December refresh](reports/2026-12-29-refresh.md) document new and repriced routes; older prices remain historical observations, not current quotes.

## Constraints

Depart from Vienna (VIE) or Bratislava (BTS); final flight may also arrive in Budapest (BUD), with separately arranged ground transport home. Flights are nonstop, one adult, entire trip in July/August 2027. Stay 2–3 nights per distinct sightseeing city, up to 4 in larger cities. Exclude Amsterdam, Brussels/Charleroi, Stockholm. Prioritize routes under €30/leg; cap €40. Costs are fare snapshots, not bookings; optional bags, ground transport, food and hotels are not included. Time and price must be reconfirmed before buying.

## Data

- [Flights](data/flights.json) — actual dated observations, regular-price evidence, departure/arrival when retained, sources and booking links, including unclosed branches.
- [Routes](data/routes.json) — complete date-connected routes referencing stable flight-record IDs, timing caveats, nights, airport changes and flight price.
- [Airports](data/airports.json) — airport map coordinates; straight map lines are illustrative rather than actual aircraft tracks.
- [Summary](data/summary.json) — research method, prices conflicting between snapshots, original Wizz fare-finder minima, source links.
- [Data maintenance](data/README.md) — schema / validation and update guidance.

Sources: [Ryanair Fare Finder](https://www.ryanair.com/at/de/fare-finder), [Wizz Fare Finder](https://www.wizzair.com/en-gb/flights/fare-finder), [Ryanair baggage policy](https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy), [Wizz baggage allowance](https://ssr-weu2.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance), and date-specific booking pages linked in the data. The graph is broad but bounded; a missing result does not prove a flight cannot be booked. Do not book a calendar-only itinerary without confirming all dates and times first.
