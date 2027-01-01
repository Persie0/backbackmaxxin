# Glasgow and Prestwick — 1 January 2027, batch 2

All 44 Ryanair origin windows, 76 directed pair-month calendars (19 physical airport pairs × 2 directions × 2 months) succeeded. 371 dated direct fares below €60 across 27 ordered routes; 283 new eligible dates, 110 new closed itineraries, 1009 dated prices at or above €60. 976 calendar cells with no price (not all sold out).

| Airport | To | Dated fares under €60 | Minimum |
|---|---|---:|---:|
| AGP | PIK | 3 | €37.99 |
| ALC | GLA | 1 | €49.99 |
| ALC | PIK | 1 | €51.99 |
| BCN | PIK | 7 | €39.99 |
| DUB | GLA | 62 | €27.99 |
| GLA | AGP | 15 | €29.99 |
| GLA | ALC | 3 | €40.99 |
| GLA | DUB | 61 | €27.99 |
| GLA | KRK | 3 | €43.99 |
| GLA | STN | 56 | €31.24 |
| GLA | WMI | 2 | €52.99 |
| GLA | WRO | 3 | €43.99 |
| MLA | GLA | 1 | €57.99 |
| PIK | ACE | 5 | €51.99 |
| PIK | AGP | 21 | €38.99 |
| PIK | ALC | 21 | €30.99 |
| PIK | BCN | 5 | €33.99 |
| PIK | FAO | 8 | €45.99 |
| PIK | PMI | 9 | €39.99 |
| PIK | PSA | 1 | €58.99 |
| PIK | RMU | 11 | €37.99 |
| PIK | TFS | 6 | €53.99 |
| PMI | PIK | 10 | €30.99 |
| RMU | PIK | 2 | €55.99 |
| STN | GLA | 51 | €31.24 |
| WMI | GLA | 2 | €48.99 |
| WRO | GLA | 1 | €56.99 |

## Example complete routes (all dated flights; transfers/lodging extra)

- R5818 · 2027-07-31 – 2027-08-09 · €163.65 · BTS → London (Stansted) → Glasgow → Dublin → VIE
  - 2027-07-31 BTS → STN €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-03 STN → GLA €31.24 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-06 GLA → DUB €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/DUB/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-09 DUB → VIE €47.43 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5819 · 2027-08-24 – 2027-08-31 · €165.84 · VIE → Dublin → Glasgow → Warsaw (Modlin) → BTS
  - 2027-08-24 VIE → DUB €56.87 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-08-22&outboundDepartureDateTo=2027-08-24&currency=EUR&language=en&limit=100))
  - 2027-08-26 DUB → GLA €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 GLA → WMI €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/WMI/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-30 WMI → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5820 · 2027-08-05 – 2027-08-18 · €167.21 · BTS → London (Stansted) → Glasgow → Warsaw (Modlin) → BTS
  - 2027-08-05 BTS → STN €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-03&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
  - 2027-08-10 STN → GLA €31.24 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-14 GLA → WMI €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/WMI/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-18 WMI → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5821 · 2027-07-27 – 2027-08-09 · €169.45 · BTS → Warsaw (Modlin) → London (Stansted) → Glasgow → Dublin → VIE
  - 2027-07-27 BTS → WMI €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-29 WMI → STN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=WMI&outboundDepartureDateFrom=2027-07-29&outboundDepartureDateTo=2027-07-31&currency=EUR&language=en&limit=100))
  - 2027-08-01 STN → GLA €36.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GLA → DUB €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/DUB/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-09 DUB → VIE €47.43 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5822 · 2027-08-05 – 2027-08-17 · €171.09 · BTS → London (Stansted) → Glasgow → Dublin → VIE
  - 2027-08-05 BTS → STN €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-03&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
  - 2027-08-10 STN → GLA €31.24 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-14 GLA → DUB €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/DUB/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-17 DUB → VIE €56.87 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5823 · 2027-08-05 – 2027-08-16 · €172.88 · BTS → London (Stansted) → Glasgow → Barcelona → Milan (Malpensa) → BUD
  - 2027-08-05 BTS → STN €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-03&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
  - 2027-08-08 STN → GLA €36.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-10 PIK → BCN €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/PIK/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-13 BCN → MXP €25.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-16 MXP → BUD €26.86 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5824 · 2027-08-24 – 2027-08-31 · €173.84 · VIE → Dublin → Glasgow → Warsaw (Modlin) → BUD
  - 2027-08-24 VIE → DUB €56.87 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-08-22&outboundDepartureDateTo=2027-08-24&currency=EUR&language=en&limit=100))
  - 2027-08-26 DUB → GLA €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-28 GLA → WMI €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/WMI/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-31 WMI → BUD €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5825 · 2027-07-26 – 2027-08-09 · €174.45 · BTS → Milan (Malpensa) → London (Stansted) → Glasgow → Dublin → VIE
  - 2027-07-26 BTS → MXP €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-28 MXP → STN €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-01 STN → GLA €36.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GLA → DUB €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/DUB/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-09 DUB → VIE €47.43 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5826 · 2027-07-05 – 2027-07-13 · €176.32 · BTS → Warsaw (Modlin) → Glasgow → London (Stansted) → VIE
  - 2027-07-05 BTS → WMI €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 WMI → GLA €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/GLA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 GLA → STN €36.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 STN → VIE €59.29 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R5827 · 2027-08-05 – 2027-08-16 · €179.01 · BTS → London (Stansted) → Glasgow → Barcelona → Milan (Malpensa) → BTS
  - 2027-08-05 BTS → STN €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-03&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
  - 2027-08-08 STN → GLA €36.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-10 PIK → BCN €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/PIK/BCN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-13 BCN → MXP €25.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BCN/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-16 MXP → BTS €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5828 · 2027-07-25 – 2027-08-09 · €179.45 · VIE → Bergamo / Milan → London (Stansted) → Glasgow → Dublin → VIE
  - 2027-07-25 VIE → BGY €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-28 MXP → STN €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-01 STN → GLA €36.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/STN/GLA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GLA → DUB €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/DUB/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-09 DUB → VIE €47.43 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DUB/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R5829 · 2027-07-06 – 2027-07-16 · €179.95 · BTS → Warsaw (Modlin) → Glasgow → Málaga → Milan (Malpensa) → VIE
  - 2027-07-06 BTS → WMI €24.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-10 WMI → GLA €48.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/GLA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 GLA → AGP €50.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GLA/AGP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 AGP → MXP €24.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AGP/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 BGY → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other sources and limitations
- [Glasgow Airport route map](https://www.glasgowairport.com/destinations/destination-map/) and [FlightConnections GLA](https://www.flightconnections.com/flights-from-glasgow-gla): numerous further easyJet/Jet2 and other routes require individual summer fare checks.
- [Prestwick](https://www.glasgowprestwick.com/destinations/) / [FlightConnections PIK](https://www.flightconnections.com/flights-from-glasgow-prestwick-pik): all 11 listed Ryanair pairs checked, 10 returned July/August operations; Turin not found in tested dates.
- [easyJet Belfast calendar](https://www.easyjet.com/en/cheap-flights/glasgow/belfast-intl) has July £26.25 and August £22.25 but per-person rates based on 2 travellers. One-adult main booking form date was disabled; not counted. [Berlin](https://www.easyjet.com/en/cheap-flights/glasgow/berlin-brandenburg) July £77.48/August £52.48 likewise two travellers and above cap.
- [Skyscanner Glasgow–Krakow](https://www.skyscanner.net/routes/glas/krk/glasgow-to-krakow.html), [Prestwick–Pisa](https://www.skyscanner.com/routes/pik/psa/glasgow-prestwick-to-pisa-international.html) and [Prestwick–Warsaw](https://www.skyscanner.net/routes/pik/wars/glasgow-prestwick-to-warsaw.html) checked sample offers; no complete independent one-adult summer calendar.
- Wizz Air official fare-finder inaccessible through search; historical airport announcements are not current summer flight proof. Further carrier and comparison work remains.

Coverage ledger now seeds 193 airport codes, 4135 remaining Ryanair three-day windows and 1412 currently identified directed pair-month checks; expand as new destinations are returned. This is not a completion claim.
