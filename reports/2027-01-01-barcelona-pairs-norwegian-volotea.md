# Flight coverage audit — 2027-01-01-barcelona-pairs-norwegian-volotea

Completed 0 origin windows and 76 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 374 dated qualifying fare observations, 162 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| BCN | AGP | 42 | €43.55 |
| BCN | AHO | 32 | €27.99 |
| BCN | BER | 3 | €49.99 |
| BCN | BGY | 57 | €27.99 |
| BCN | BHX | 18 | €34.99 |
| BCN | BLQ | 51 | €25.99 |
| BCN | BRS | 16 | €40.99 |
| BCN | BTS | 3 | €49.99 |
| BCN | BUD | 4 | €57.99 |
| BCN | BVA | 33 | €27.99 |
| BCN | CGN | 14 | €35.99 |
| BCN | DUB | 2 | €52.99 |
| BCN | EDI | 8 | €49.99 |
| BCN | EMA | 20 | €33.99 |
| BCN | FAO | 7 | €44.99 |
| BCN | FCO | 52 | €34.99 |
| BCN | FEZ | 7 | €40.99 |
| BCN | GDN | 2 | €45.99 |
| BCN | HHN | 4 | €40.99 |
| BCN | IBZ | 61 | €39.91 |
| BCN | LIS | 2 | €58.99 |
| BCN | LPL | 17 | €31.99 |
| BCN | LTN | 22 | €32.99 |
| BCN | LUX | 10 | €47.99 |
| BCN | MAH | 59 | €34.25 |
| BCN | MAN | 13 | €35.99 |
| BCN | MLA | 21 | €31.28 |
| BCN | MXP | 57 | €25.99 |
| BCN | NAP | 46 | €27.99 |
| BCN | NCL | 17 | €40.99 |
| BCN | NDR | 14 | €35.99 |
| BCN | OPO | 4 | €51.99 |
| BCN | OUD | 7 | €42.99 |
| BCN | OZZ | 3 | €45.99 |

## Example complete routes

- R6143 · 2027-07-01 – 2027-07-05 · €114.97 · VIE → Bergamo / Milan → Barcelona → BUD
  - 2027-07-01 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-03 BGY → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-05 BCN → BUD €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6144 · 2027-07-04 – 2027-07-11 · €119.97 · VIE → Barcelona → Rome (Fiumicino) → VIE
  - 2027-07-04 VIE → BCN €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
  - 2027-07-07 BCN → FCO €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6145 · 2027-07-01 – 2027-07-05 · €121.97 · BTS → Milan (Malpensa) → Barcelona → BUD
  - 2027-07-01 BTS → MXP €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-03 BGY → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-05 BCN → BUD €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6146 · 2027-07-01 – 2027-07-11 · €122.96 · VIE → Bergamo / Milan → Barcelona → Rome (Fiumicino) → VIE
  - 2027-07-01 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-03 BGY → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 BCN → FCO €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6147 · 2027-07-06 – 2027-07-19 · €123.96 · BTS → Milan (Malpensa) → Barcelona → Rome (Fiumicino) → BTS
  - 2027-07-06 BTS → MXP €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 BGY → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-15 BCN → FCO €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-19 CIA → BTS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6148 · 2027-07-04 – 2027-07-08 · €123.97 · VIE → Barcelona → Rome (Fiumicino) → BTS
  - 2027-07-04 VIE → BCN €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
  - 2027-07-06 BCN → FCO €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-08 CIA → BTS €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6149 · 2027-07-06 – 2027-07-16 · €125.96 · BTS → Milan (Malpensa) → Barcelona → Rome (Fiumicino) → VIE
  - 2027-07-06 BTS → MXP €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 BGY → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 BCN → FCO €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 FCO → VIE €36.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6150 · 2027-07-01 – 2027-07-08 · €126.96 · VIE → Bergamo / Milan → Barcelona → Rome (Fiumicino) → BTS
  - 2027-07-01 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-03 BGY → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 BCN → FCO €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-08 CIA → BTS €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6151 · 2027-07-10 – 2027-07-21 · €126.96 · VIE → Venice → Barcelona → Rome (Fiumicino) → BTS
  - 2027-07-10 VIE → VCE €24.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/VCE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 VCE → BCN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/BCN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-18 BCN → FCO €45.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-21 CIA → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6152 · 2027-07-08 – 2027-07-14 · €129.97 · BTS → Barcelona → Rome (Fiumicino) → BTS
  - 2027-07-08 BTS → BCN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
  - 2027-07-11 BCN → FCO €43.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 CIA → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6153 · 2027-07-10 – 2027-07-16 · €132.97 · BTS → Barcelona → Rome (Fiumicino) → VIE
  - 2027-07-10 BTS → BCN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-13 BCN → FCO €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 FCO → VIE €36.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6154 · 2027-07-08 – 2027-07-14 · €133.97 · BTS → Barcelona → Rome (Fiumicino) → BUD
  - 2027-07-08 BTS → BCN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
  - 2027-07-11 BCN → FCO €43.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 CIA → BUD €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other source checks
- Norwegian OSL → BUD: official_source_blocked; July and August requested through indexed calendar service, unavailable; direct July request returned 403 human verification. Stopped, did not bypass. No fare conclusion. ([source](https://www.norwegian.com/en/low-fare-calendar/OsloGardermoen-Budapest?CurrencyCode=EUR&D_Month=202707&IncludeTransit=False&TripType=2))
- Volotea VIE → NTE: official_month_page_no_price; Official month-specific page specifies 2027, but no price/date populated. Not a completed calendar or proof no flights. ([source](https://www.volotea.com/en/flight-offers/nantes/departure-vienna/july/))
- Volotea VIE → NTE: official_month_page_no_price; Official month-specific page specifies 2027, but no price/date populated. Not a completed calendar or proof no flights. ([source](https://www.volotea.com/en/flight-offers/nantes/departure-vienna/august/))
- Transavia CPH → EIN: official_schedule_disruption; Official runway closure February 1–July 18 2027; alternative airports Weeze/Maastricht per airline announcement, not presumed equivalent endpoints. Summer campaign from EUR49 lacks specific dates. ([source](https://www.transavia.com/airports/en-nl/eindhoven-airport))
- Transavia CPH → EIN: comparison_sample_above_cap; August 23 direct GBP68 (about EUR81.63); only a cached sample, not all dates. ([source](https://www.skyscanner.net/routes/cph/ein/copenhagen-to-eindhoven.html))
- Volotea NTE → VIE: comparison_sample; August 20 GBP81 indirect; not eligible. No direct cheap July/Aug sample in this result. ([source](https://www.skyscanner.net/routes/nte/vie/nantes-to-vienna.html))
- Wizz / Norwegian BUD → OSL: comparison_stale_or_conflicting; Search snippet August 27 Wizz EUR42 but opened index older and inconsistent dates; not admitted. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/bud/osl/boedapest-naar-oslo-gardermoen.html))
- Norwegian OSL → VIE: comparison_dated_direct_sample; 2027-08-16: GBP45 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/oslo/31821199/oslo-to-schwechat.html))
- Norwegian OSL → PRG: comparison_dated_direct_sample; 2027-08-21: GBP46 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/osl/prg/oslo-gardermoen-to-prague.html))
- Norwegian OSL → VCE: comparison_dated_direct_sample; 2027-08-04: GBP49 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/oslo/vce/oslo-to-venice-marco-polo.html))
- Vueling BCN → NTE: comparison_dated_direct_sample; 2027-07-07: GBP20 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/bcn/nte/barcelona-to-nantes.html))
- Volotea BCN → NTE: comparison_dated_direct_sample; 2027-08-02: GBP34 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/bcn/nte/barcelona-to-nantes.html))
- Vueling NTE → BCN: comparison_dated_direct_sample; 2027-07-20: GBP33 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/nte/29814027/nantes-to-sant-boi-de-llobregat.html))
- Volotea NTE → PSA: comparison_dated_direct_sample; 2027-08-06: GBP31 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/nte/psa/nantes-to-pisa-international.html))
- Transavia ORY → DUB: comparison_dated_direct_sample; 2027-08-20: GBP44 direct published per passenger; cached, not checkout. ([source](https://www.skyscanner.net/routes/ory/dub/paris-orly-to-dublin.html))

## Independently advertised fare candidates
- OSL → VIE · 2027-08-16 · EUR estimate 54.02 · Cached Skyscanner direct one-way per passenger GBP45; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/oslo/31821199/oslo-to-schwechat.html))
- OSL → PRG · 2027-08-21 · EUR estimate 55.22 · Cached Skyscanner direct one-way per passenger GBP46; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/osl/prg/oslo-gardermoen-to-prague.html))
- OSL → VCE · 2027-08-04 · EUR estimate 58.82 · Cached Skyscanner direct one-way per passenger GBP49; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/oslo/vce/oslo-to-venice-marco-polo.html))
- BCN → NTE · 2027-07-07 · EUR estimate 24.01 · Cached Skyscanner direct one-way per passenger GBP20; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/bcn/nte/barcelona-to-nantes.html))
- BCN → NTE · 2027-08-02 · EUR estimate 40.82 · Cached Skyscanner direct one-way per passenger GBP34; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/bcn/nte/barcelona-to-nantes.html))
- NTE → BCN · 2027-07-20 · EUR estimate 39.62 · Cached Skyscanner direct one-way per passenger GBP33; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/nte/29814027/nantes-to-sant-boi-de-llobregat.html))
- NTE → PSA · 2027-08-06 · EUR estimate 37.21 · Cached Skyscanner direct one-way per passenger GBP31; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/nte/psa/nantes-to-pisa-international.html))
- ORY → DUB · 2027-08-20 · EUR estimate 52.82 · Cached Skyscanner direct one-way per passenger GBP44; taxes included, converted at 2026-12-31 ECB GBP/EUR 0.833; not exact checkout or full calendar, no verified flight times. ([source](https://www.skyscanner.net/routes/ory/dub/paris-orly-to-dublin.html))

Queue: 221 airport codes; 4619 open origin windows and 3018 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
