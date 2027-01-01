# BackpackMaxxin 🎒

[Interactive route explorer](https://persie0.github.io/backbackmaxxin/) · [Complete route report](reports/Backpack_routes_July_August_2027.md) · [Historical CSV](reports/Backpack_routes_July_August_2027.csv)

A dated flight-graph catalogue for low-cost sightseeing trips in July and August 2027, not a package or beach holiday.

## Research snapshot — 1 January 2027 (comprehensive refresh)

- **4,672 route variants**, 1,379 city sequences; 3,200 new variants.
- 2,794 historical/route-specific flight records; **8,105 newly observed dated fares below €60** in the separate current-check snapshot.
- 1,195/1,290 existing dated fares repriced; 0 no current price returned, 95 unverified.
- New routes each flight strictly below €60; prior cheap historic observations retained. Site defaults to currently checked prices; use the individual-flight budget filter for €30 or €40.
- [Comprehensive refresh](reports/2027-01-01-comprehensive-refresh.md) · [Current fare CSV](reports/2027-01-01-current-fares.csv) · [New route CSV](reports/2027-01-01-new-routes.csv) · [Earlier Jan 1 refresh](reports/2027-01-01-refresh.md)

## City-dot explorer

The **Städtekarte** tab shows one clickable dot for every catalogued metro city at its representative airport. Select a dot (or the keyboard-accessible city dropdown) to list inbound, outbound or both directions with the same date, price, airline and price-verification filters. Grey markers remain visible when no flights match; multiple airports of one city are grouped. With “Nur Städte, die Teil einer kompletten Reise sind” enabled (default), the selected start airport(s) and all trip filters limit city markers and result cards to whole catalogued journeys visiting that city. Cards, calendars, totals, details and CSV show the full itinerary from its actual home departure to an allowed home arrival, even when reaching the selected city requires another stop. Direction filters identify matching arrival/departure legs within that same journey. Uncheck the option to see individual connections instead: the Heimatflughafen filter then restricts markers and fare lists to direct connections with Vienna, Bratislava, Budapest, or combinations. In individual mode “Beide Richtungen vorhanden” requires both directional fare records, not a confirmed date-matched itinerary. Route and flight-network maps still work independently.

## Flug + Bahn and additional airlines (1 January)

- **228 rail price records** (192 directional tariff corridors and 36 dated OUIGO calendar/departure offers), 85 train-connected cities.
- 1,800 flight–train itinerary examples and 500 rail-only examples. The site marks train price floors and planned travel dates as **Richtpreis**, not a promised timetable or quote.
- 51 Norwegian and 51 Volotea dated regular fares; 61 Vueling cached date-specific advertisements (no live itinerary confirmation). 900 additional flight-loop variants include these carriers. easyJet two-person per-person fare display was not accepted as a one-adult fare.
- Filter by Flug/Bahn/Kombination, airline, rail operator, date, current or indicative price status and origin / destination. City dots and home-city filters include stations, and map rail segments are schematic.
- [Expansion report](reports/2027-01-01-rail-airline-expansion.md) · [Rail connection CSV](reports/2027-01-01-rail-connections.csv) · [Airline price CSV](reports/2027-01-01-other-airlines.csv) · [New route CSV](reports/2027-01-01-rail-and-carrier-routes.csv).

City coordinates: GeoNames (CC BY 4.0) and representative airports from OurAirports. Station names in each leg; no claim that map points are actual platforms. Ground transfers between airports and railway stations are extra.

## Constraints

Home cities Vienna (VIE), Bratislava (BTS) or Budapest (BUD), with any additional journey to/from Budapest separately arranged. Flights are nonstop, one adult, entire trip in July/August 2027. Stay 2–3 nights per distinct sightseeing city, up to 4 in larger cities. Exclude Amsterdam, Brussels/Charleroi, Stockholm. Prioritize routes under €30/leg; new route cap strictly below €60. Costs are fare snapshots, not bookings; optional bags, ground transport, food and hotels are not included. Time and price must be reconfirmed before buying.

## Data

- [Flights](data/flights.json) — actual dated observations, regular-price evidence, departure/arrival when retained, sources and booking links, including unclosed branches.
- [Routes](data/routes.json) — complete date-connected routes referencing stable flight-record IDs, timing caveats, nights, airport changes and flight price.
- [Airports](data/airports.json) — airport map coordinates; straight map lines are illustrative rather than actual aircraft tracks.
- [Summary](data/summary.json) — research method, prices conflicting between snapshots, original Wizz fare-finder minima, source links.
- [Data maintenance](data/README.md) — schema / validation and update guidance.

Sources: [Ryanair Fare Finder](https://www.ryanair.com/at/de/fare-finder), [Wizz Fare Finder](https://www.wizzair.com/en-gb/flights/fare-finder), [Ryanair baggage policy](https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy), [Wizz baggage allowance](https://ssr-weu2.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance), and date-specific booking pages linked in the data. The graph is broad but bounded; a missing result does not prove a flight cannot be booked. Do not book a calendar-only itinerary without confirming all dates and times first.

## Laufende Vollständigkeitsprüfung

[Missing-city audit (1 January 2027)](reports/2027-01-01-missing-cities-audit.md) · [Coverage ledger](data/coverage-audit.json) · [Rail and ferry country coverage summary](reports/2027-01-01-ground-coverage-summary.md)

Die Prüfung läuft in Batches weiter: alle erreichbaren Flughäfen, beide Richtungen, Juli/August, zusätzliche Fluggesellschaften und unabhängige Preisquellen. Ein fehlender Treffer ist kein Nachweis, dass eine Verbindung nicht existiert. Routen über Edinburgh und weitere neue Ziele sind jetzt erfasst; lokale Währungen und veröffentlichte Richtpreise bleiben separat gekennzeichnet.

- [Glasgow / Prestwick audit, 1 Jan 2027](reports/2027-01-01-glasgow-coverage.md): both airports, both directions, 76 monthly Ryanair calendars and 44 origin windows. The coverage ledger includes a resumable airport/month/source queue; `tools/scan_ryanair_audit.py` reads pending Ryanair tasks in bounded batches.

- [Dublin, Kraków and Warsaw-Modlin audit](reports/2027-01-01-dublin-krakow-modlin.md): all 66 Ryanair three-day windows, including full pagination for Dublin, 1,254 new dated fares; Wizz Vienna source and Glasgow reverse-direction checks. New audit data is appended in immutable shards.

### Static site performance

GitHub Pages builds a versioned `data/startup-v1.json` from the exact published audit data. It contains every resolved journey, its original IDs, exact prices, times, booking links and route legs, plus the full catalogue's city/airport frequency basis and filter metadata. The complete individual-flight/rail/ferry catalogue is generated separately with a content-addressed filename and matching snapshot token. It is fetched only when opening **Einzelverbindungen & Netz** or disabling **Nur Städte, die Teil einer kompletten Reise sind**. The first request never silently presents a partial network as complete. A failed or outdated network snapshot can be retried; complete routes remain available independently.

Raw evidence, audit batches and reports remain authoritative and unchanged. For local testing, run `node tools/build-startup.mjs` before starting your static web server; without generated files the site falls back to the original raw-data loader. Run `npm test` for full/compact model, route/filter, city representative, and individual record parity checks. Generated JSON projections are intentionally not committed.
