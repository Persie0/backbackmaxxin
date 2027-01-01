# Flight coverage audit — 2027-01-01-ryanair-batch9-bgy

Completed 0 origin windows and 76 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 290 dated qualifying fare observations, 161 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| BGY | AAR | 5 | €33.99 |
| BGY | ACE | 1 | €42.99 |
| BGY | AGA | 1 | €27.99 |
| BGY | AGP | 29 | €29.99 |
| BGY | AHO | 15 | €27.49 |
| BGY | ALC | 31 | €26.45 |
| BGY | AOK | 3 | €53.99 |
| BGY | ATH | 8 | €34.99 |
| BGY | BCN | 56 | €27.99 |
| BGY | BDS | 23 | €28.00 |
| BGY | BER | 20 | €37.47 |
| BGY | BHX | 12 | €34.99 |
| BGY | BIQ | 6 | €40.17 |
| BGY | BRI | 26 | €30.99 |
| BGY | BRQ | 10 | €32.99 |
| BGY | BRS | 9 | €36.99 |
| BGY | BUD | 54 | €27.99 |
| BGY | BVA | 58 | €25.99 |
| BGY | CAG | 16 | €27.49 |
| BGY | CDT | 8 | €30.99 |
| BGY | CFU | 35 | €29.99 |
| BGY | CGN | 45 | €27.99 |
| BGY | CHQ | 1 | €59.69 |
| BGY | CLJ | 26 | €35.99 |
| BGY | CPH | 18 | €30.99 |
| BGY | CRV | 15 | €28.00 |
| BGY | CTA | 17 | €28.00 |
| BGY | DBV | 14 | €24.99 |
| BGY | DUB | 3 | €44.39 |
| BGY | EFL | 12 | €33.99 |
| BGY | EIN | 13 | €37.99 |
| BGY | EMA | 3 | €27.99 |
| BGY | FAO | 8 | €35.99 |
| BGY | FEZ | 2 | €54.99 |
| BGY | FUE | 1 | €57.99 |
| BGY | GDN | 15 | €40.85 |

## Example complete routes

- R6303 · 2027-08-15 – 2027-08-22 · €123.37 · BTS → Milan (Malpensa) → Gdańsk → BUD
  - 2027-08-15 BTS → MXP €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-19 BGY → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-22 GDN → BUD €34.39 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6304 · 2027-08-15 – 2027-08-22 · €126.37 · VIE → Bergamo / Milan → Gdańsk → BUD
  - 2027-08-15 VIE → BGY €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-08-15&outboundDepartureDateTo=2027-08-17&currency=EUR&language=en&limit=100))
  - 2027-08-19 BGY → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-22 GDN → BUD €34.39 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6305 · 2027-08-18 – 2027-08-24 · €128.97 · BTS → Milan (Malpensa) → Copenhagen → BUD
  - 2027-08-18 BTS → MXP €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-22 BGY → CPH €45.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/CPH/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-24 CPH → BUD €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CPH/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6306 · 2027-08-25 – 2027-08-31 · €134.21 · VIE → Bergamo / Milan → Barcelona → VIE
  - 2027-08-25 VIE → BGY €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 BGY → BCN €32.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 BCN → VIE €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

- R6307 · 2027-08-18 – 2027-08-24 · €134.97 · VIE → Bergamo / Milan → Copenhagen → BUD
  - 2027-08-18 VIE → BGY €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-22 BGY → CPH €45.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/CPH/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-24 CPH → BUD €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CPH/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6308 · 2027-08-21 – 2027-08-31 · €135.76 · BTS → Milan (Malpensa) → Bari → Rome (Fiumicino) → BUD
  - 2027-08-21 BTS → MXP €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-23 BGY → BRI €31.89 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BRI/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-26 BRI → FCO €31.89 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BRI/FCO/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 CIA → BUD €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6309 · 2027-08-25 – 2027-08-31 · €137.09 · VIE → Bergamo / Milan → Barcelona → BTS
  - 2027-08-25 VIE → BGY €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 BGY → BCN €32.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 BCN → BTS €56.87 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

- R6310 · 2027-08-25 – 2027-08-31 · €138.21 · VIE → Bergamo / Milan → Barcelona → BUD
  - 2027-08-25 VIE → BGY €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 BGY → BCN €32.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 BCN → BUD €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

- R6311 · 2027-07-06 – 2027-07-14 · €138.97 · BTS → Milan (Malpensa) → Bari → BUD
  - 2027-07-06 BTS → MXP €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 BGY → BRI €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BRI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 BRI → BUD €59.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BRI/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6312 · 2027-08-24 – 2027-08-31 · €140.21 · BTS → Milan (Malpensa) → Barcelona → VIE
  - 2027-08-24 BTS → MXP €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 BGY → BCN €32.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 BCN → VIE €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

- R6313 · 2027-08-24 – 2027-08-31 · €143.09 · BTS → Milan (Malpensa) → Barcelona → BTS
  - 2027-08-24 BTS → MXP €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 BGY → BCN €32.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 BCN → BTS €56.87 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

- R6314 · 2027-08-24 – 2027-08-31 · €144.21 · BTS → Milan (Malpensa) → Barcelona → BUD
  - 2027-08-24 BTS → MXP €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 BGY → BCN €32.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 BCN → BUD €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

Queue: 231 airport codes; 4707 open origin windows and 3594 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
