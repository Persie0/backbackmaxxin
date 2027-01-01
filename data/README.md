# Maintaining the route graph

The site reads these JSON files from the same directory. Current data is a normalization of the initial full research snapshot; no route, dated fare or conflicting-price observation was intentionally discarded.

- `flights.json` contains `{updated, flights:[...]}`. Each flight record has a stable observation ID `f-` followed by a digest of origin, destination, observed dates/times, price, airline, flight number, evidence status and source/booking URL. The same flight may have multiple observed prices or evidence records. Preserve the actual old observations; distinguish future current checks by checked time/status and don't claim an old fare is still available.
- `routes.json` contains `{updated,routes:[...]}`. Each route references ordered flight IDs via `legs`; route ID is a hash of the ordered leg IDs. `catalog_id` is the earlier human-readable report ID. `start_airport`, `final_airport`, `flight_count`, `nights_by_city`, `airport_changes`, flags `some_times_unconfirmed` and verification notes supplied. Never silently treat a fare-calendar day with unverified arrival as a confirmed timing.
- `airports.json` maps each IATA code to actual airport name, municipality, country ISO2, latitude/longitude and source. City grouping in the flight rows may group secondary airports with the main marketed city. A route that changes airports within a city requires its own ground transfer. Source: [OurAirports](https://ourairports.com/data/), public domain.
- `summary.json` includes the constraints, source links, checked coverage, Wizz minima and the previously recorded conflicting fare observations. Reports are historical snapshots, update them or give them a dated filename when refreshing data.

Validation: verify every leg ID resolves; dates inside the allowed window, valid chronological stays and no repeat sightseeing city; cost sum matches flight prices; new route price strictly below €60, no excluded cities, departure VIE/BTS and final VIE/BTS/BUD. Preserve evidence classifications; no calendar-only route should be represented as fully timed. Never book on the user's behalf from this dataset alone. BUD ground transport is extra.

For new dates/branches, the regular-price Wizz/Ryanair fare sources are in summary and flight records. Keep results dated and source-linked. Use a moderate query rate; respect site access controls and rates. Do not edit the UI during routine refreshes. The GitHub Actions workflow validates and deploys changes to the site.

## Current-price snapshot

`fare-checks.json` maps carrier group, origin, destination and departure date to a current check. Priced records include observation timing/source; missing/unavailable dates are labeled, not treated as sold out or proof the flight does not exist. Historical `flights.json` and `routes.json` are retained; the site overlays fresh prices and recalculates totals and stays. New routes use only observed fares strictly below €60.

## Rail and other carriers

`rail.json`: `stations` are city centres/representative airports with source and coordinate type, not exact station coordinates; `connections` are published undated corridors or observed dated train departures/calendar minima; `legs` are planned itinerary rail legs with explicit `planned_date` and indicative price; `routes` references historical flight IDs plus rail connection/leg IDs. Never mark planned rail days as confirmed dated availability. `fare-checks.json` schema 2 also supports `advertised` cached airline fare candidates and an optional explicit booking URL in array slot 7 (0-based). Keep unknown times null. Rail price floors and durations may come from different services. Do not copy one-way prices to the reverse unless source explicitly supports it.

## Append-only coverage batches

`audit-index.json` lists immutable schema-1 files under `audit-batches/`. The webpage and tests merge every listed batch with the historical base. Each batch contains `flights`, `routes`, new `airports`, and `fare_checks` (local `sources`, airport metadata, and compact check rows). The loader remaps source indexes and applies only explicit date checks; a later batch does not drop older observations. Price-check dates are kept per batch. Do not edit historical base JSON or overwrite an already-published batch during routine research; use a new unique filename.

`coverage-audit.json` is a separate task ledger. Run `tools/scan_ryanair_audit.py --kind inventory --limit 66 --origin CODE --output /tmp/scan.jsonl` or use `--kind pairs`. Respect blocking/rate limits. Import actual raw results with `tools/import_ryanair_audit.py --input /tmp/scan.jsonl --airports-csv airports.csv --slug UNIQUE_BATCH --date YYYY-MM-DD` (the airport CSV is the public OurAirports download). Optional `--source-checks` adds structured evidence of other source checks. Origin-window minima are not full dated pair calendars. When a response has a non-null nextPage, leave that task partial until pagination is resolved; `limit=200` returned a complete Dublin inventory in the January 1 test. A source's absence of results is not universal unavailability.
