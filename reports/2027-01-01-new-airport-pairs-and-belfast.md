# Flight coverage audit — 2027-01-01-new-airport-pairs-and-belfast

Completed 0 origin windows and 76 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 155 dated qualifying fare observations, 106 previously absent fare keys, 45 new complete routes. 1 new physical airport records.

New airports: BHD

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| ABZ | KRK | 2 | €37.99 |
| ACE | BGY | 1 | €55.59 |
| AGA | BGY | 7 | €31.99 |
| AGA | BTS | 3 | €33.99 |
| AGA | FKB | 3 | €43.99 |
| AGA | NRN | 1 | €50.99 |
| AGP | BGY | 23 | €29.99 |
| AGP | BTS | 1 | €45.99 |
| AGP | DUB | 1 | €57.99 |
| AGP | FKB | 1 | €59.99 |
| AGP | NCL | 1 | €59.98 |
| AGP | NRN | 14 | €41.99 |
| AGP | TSF | 3 | €52.99 |
| AHO | BGY | 19 | €32.99 |
| ALC | BGY | 26 | €23.99 |
| ALC | FKB | 2 | €53.99 |
| ALC | NCL | 1 | €47.99 |
| ALC | NRN | 8 | €41.99 |
| BZG | DUB | 1 | €59.99 |
| NQY | DUB | 15 | €38.99 |
| SZZ | KRK | 22 | €40.06 |

## Example complete routes

- R6018 · 2027-07-29 – 2027-08-03 · €150.97 · BTS → Alghero → Bergamo / Milan → BTS
  - 2027-07-29 BTS → AHO €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-28&outboundDepartureDateTo=2027-07-30&currency=EUR&language=en&limit=100))
  - 2027-07-31 AHO → BGY €54.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-03 MXP → BTS €36.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6019 · 2027-07-29 – 2027-08-04 · €156.97 · BTS → Alghero → Bergamo / Milan → BUD
  - 2027-07-29 BTS → AHO €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-28&outboundDepartureDateTo=2027-07-30&currency=EUR&language=en&limit=100))
  - 2027-07-31 AHO → BGY €54.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-04 BGY → BUD €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6020 · 2027-07-29 – 2027-08-03 · €161.97 · BTS → Alghero → Bergamo / Milan → VIE
  - 2027-07-29 BTS → AHO €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-28&outboundDepartureDateTo=2027-07-30&currency=EUR&language=en&limit=100))
  - 2027-07-31 AHO → BGY €54.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-03 MXP → VIE €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6021 · 2027-07-10 – 2027-07-19 · €166.58 · BTS → Barcelona → Alghero → Bergamo / Milan → BUD
  - 2027-07-10 BTS → BCN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 BCN → AHO €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/AHO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 AHO → BGY €47.29 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-19 BGY → BUD €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6022 · 2027-07-06 – 2027-07-16 · €166.96 · BTS → Warsaw (Modlin) → Málaga → Treviso / Venice → VIE
  - 2027-07-06 BTS → WMI €24.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-10 WMI → AGP €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=WMI&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 AGP → TSF €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AGP/TSF/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 VCE → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6023 · 2027-07-10 – 2027-07-18 · €171.26 · BTS → Barcelona → Alghero → Bergamo / Milan → VIE
  - 2027-07-10 BTS → BCN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 BCN → AHO €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/AHO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 AHO → BGY €47.29 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-18 BGY → VIE €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6024 · 2027-07-10 – 2027-07-20 · €171.26 · BTS → Barcelona → Alghero → Bergamo / Milan → BTS
  - 2027-07-10 BTS → BCN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 BCN → AHO €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/AHO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 AHO → BGY €47.29 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-20 MXP → BTS €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6025 · 2027-07-06 – 2027-07-16 · €171.27 · BTS → Milan (Malpensa) → Málaga → Treviso / Venice → VIE
  - 2027-07-06 BTS → MXP €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 BGY → AGP €59.30 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/AGP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 AGP → TSF €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AGP/TSF/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 VCE → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6026 · 2027-07-09 – 2027-07-16 · €177.27 · VIE → Bergamo / Milan → Málaga → Treviso / Venice → VIE
  - 2027-07-09 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 BGY → AGP €59.30 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/AGP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 AGP → TSF €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AGP/TSF/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 VCE → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6027 · 2027-07-08 – 2027-07-16 · €181.96 · VIE → Warsaw (Chopin) → Málaga → Treviso / Venice → VIE
  - 2027-07-08 VIE → WAW €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
  - 2027-07-10 WMI → AGP €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=WMI&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 AGP → TSF €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AGP/TSF/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 VCE → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6028 · 2027-07-04 – 2027-07-12 · €184.05 · VIE → Barcelona → Alghero → Bergamo / Milan → BUD
  - 2027-07-04 VIE → BCN €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
  - 2027-07-06 BCN → AHO €41.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/AHO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-08 AHO → BGY €57.08 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 MXP → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6029 · 2027-07-11 – 2027-07-19 · €185.72 · VIE → Naples → Alghero → Bergamo / Milan → BUD
  - 2027-07-11 VIE → NAP €55.12 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 NAP → AHO €50.00 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=NAP&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=100))
  - 2027-07-16 AHO → BGY €47.29 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AHO/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-19 BGY → BUD €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other source checks
- easyJet GLA → BFS: independent_dated_advertised_candidates; Skyscanner explicitly listed one-way nonstop Jul 28 GBP26, Aug 31 GBP22; companion search pages Jul 1 GBP27 and Jul 29 GBP26. Added converted indicative observations, not live one-adult checkout; airline calendar based on two travellers. ([source](https://www.skyscanner.net/routes/glas/belf/glasgow-to-belfast.html))
- easyJet GLA → BHD: independent_dated_advertised_candidate; Aug 31 GBP27 one-way nonstop published per passenger; airport timetable and airline fare page corroborate direct route. Checkout not verified. ([source](https://www.skyscanner.net/routes/glas/bhd/glasgow-to-belfast-city.html))
- easyJet BFS → GLA: independent_dated_advertised_candidate; Aug 18 GBP27 one-way nonstop published per passenger; final single-adult price not checked. ([source](https://www.skyscanner.net/routes/bfs/glas/belfast-international-to-glasgow.html))
- Aer Lingus GLA → BHD: advertised_route_lead; Official site lists July 2/18 GBP42.15 from-price and Aug 18 GBP52.15 from-price. Airline advert may include connections, so did not add as confirmed nonstop fare. ([source](https://www.aerlingus.com/en-ie/flights-from-glasgow-to-belfast))
- Jet2 GLA → *: route_inventory_sample; Official destination page shows lowest advertised dates across multiple months, August Antalya GBP129, Hurghada GBP175, Bodrum GBP111, Paphos GBP103 above cap; Vienna/Budapest/Prague displayed outside July/August, not full monthly price checks. ([source](https://www.jet2.com/en/destinations/Glasgow-destinations-map))
- all GLA → BFS/BHD: airport_schedule_reviewed; Airport July/August timetable lists EasyJet BFS flights and BHD routes; multiple times on various days. Exact fare instance times not independently matched, therefore no times fabricated. ([source](https://www.glasgowairport.com/destinations/belfast/))

## Independently advertised fare candidates
- GLA → BFS · 2027-07-01 · EUR estimate 32.41 · Skyscanner public cached one-way direct fare £27.00 per passenger; GBP converted at ECB 31 Dec 2026 reference 0.833 GBP/EUR. Exact one-adult checkout, times and final price not verified. ([source](https://www.skyscanner.net/routes/gla/belf/glasgow-intl-to-belfast.html))
- GLA → BFS · 2027-07-28 · EUR estimate 31.21 · Skyscanner public cached one-way direct fare £26.00 per passenger; GBP converted at ECB 31 Dec 2026 reference 0.833 GBP/EUR. Exact one-adult checkout, times and final price not verified. ([source](https://www.skyscanner.net/routes/glas/belf/glasgow-to-belfast.html))
- GLA → BFS · 2027-07-29 · EUR estimate 31.21 · Skyscanner public cached one-way direct fare £26.00 per passenger; GBP converted at ECB 31 Dec 2026 reference 0.833 GBP/EUR. Exact one-adult checkout, times and final price not verified. ([source](https://www.skyscanner.gg/routes/glas/belf/glasgow-to-belfast.html))
- GLA → BFS · 2027-08-31 · EUR estimate 26.41 · Skyscanner public cached one-way direct fare £22.00 per passenger; GBP converted at ECB 31 Dec 2026 reference 0.833 GBP/EUR. Exact one-adult checkout, times and final price not verified. ([source](https://www.skyscanner.net/routes/glas/belf/glasgow-to-belfast.html))
- GLA → BHD · 2027-08-31 · EUR estimate 32.41 · Skyscanner public cached one-way direct fare £27.00 per passenger; GBP converted at ECB 31 Dec 2026 reference 0.833 GBP/EUR. Exact one-adult checkout, times and final price not verified. ([source](https://www.skyscanner.net/routes/glas/bhd/glasgow-to-belfast-city.html))
- BFS → GLA · 2027-08-18 · EUR estimate 32.41 · Skyscanner public cached one-way direct fare £27.00 per passenger; GBP converted at ECB 31 Dec 2026 reference 0.833 GBP/EUR. Exact one-adult checkout, times and final price not verified. ([source](https://www.skyscanner.net/routes/bfs/glas/belfast-international-to-glasgow.html))

Queue: 197 airport codes; 4157 open origin windows and 2102 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
