# Missing cities audit — 1 January 2027

Checked all 66 Ryanair three-day home-origin windows (July and August, VIE/BTS/BUD), including destinations above the price cap. Wizz BTS/BUD July and August destination minima checked; Vienna still outstanding. Edinburgh: 40 directed Ryanair route-months and Norwegian dated calendars. Other searches targeted northern and southern gaps. No claim of complete network coverage.

Added/updated 899 dated fare observations (717 official EUR, 182 advertised/converted), 41 airport records, 42 new city codes, 245 flight and 650 mixed/train example routes, 21 directional rail fares.

New cities: ABZ, BAYONNE, BGO, BIQ, BLL, BNX, BOJ, CCF, CHQ, CWL, DTM, EAS, EDI, ERH, ESB, FAO, FEZ, GHV, GOA, GRO, GRX, IST, JMK, JTR, KGS, KLX, LCG, LCJ, LEI, LRH, NCL, NTE, OVD, PFO, PUY, PVK, QSR, RBA, SCQ, SDR, TGM, VGO

[Coverage ledger](../data/coverage-audit.json) records exact checked windows, sources and outstanding tasks.

Wizz HUF converted using [ECB reference rate 364.45 HUF/EUR, 31 Dec 2026](https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2026/12/20261231.pdf); displayed as indicative advertised price, not EUR checkout. Vueling dated cached adverts are not checkout proof. Rail floors are not exact July/August fares.

## Edinburgh and other new routes

### EDI · R5693 · €171.96
2027-08-21 – 2027-08-31 · BTS → Milan (Malpensa) → Edinburgh → Copenhagen → BUD
- 2027-08-21 BTS → MXP €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
- 2027-08-24 BGY → EDI €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/EDI/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
- 2027-08-29 EDI → CPH €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/EDI/CPH/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
- 2027-08-31 CPH → BUD €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CPH/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

### BNX · R5697 · €172.96
2027-07-01 – 2027-07-08 · VIE → Banja Luka → Karlsruhe / Baden-Baden → Zadar → VIE
- 2027-07-01 VIE → BNX €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
- 2027-07-03 BNX → FKB €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BNX&outboundDepartureDateFrom=2027-07-03&outboundDepartureDateTo=2027-07-04&currency=EUR&language=en&limit=100))
- 2027-07-06 FKB → ZAD €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FKB&outboundDepartureDateFrom=2027-07-05&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
- 2027-07-08 ZAD → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ZAD&outboundDepartureDateFrom=2027-07-08&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))

### PUY · R5709 · €174.96
2027-07-06 – 2027-07-12 · VIE → Pula → Poznań → Bergamo / Milan → BUD
- 2027-07-06 VIE → PUY €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
- 2027-07-08 PUY → POZ €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=PUY&outboundDepartureDateFrom=2027-07-08&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
- 2027-07-10 POZ → BGY €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=POZ&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-11&currency=EUR&language=en&limit=100))
- 2027-07-12 BGY → BUD €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

### AHO · R5589 · €119.47
2027-08-03 – 2027-08-10 · BTS → Alghero → Milan (Malpensa) → BTS
- 2027-08-03 BTS → AHO €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=100))
- 2027-08-05 AHO → MXP €27.49 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AHO&outboundDepartureDateFrom=2027-08-05&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
- 2027-08-10 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

### JSI · R5628 · €152.89
2027-08-03 – 2027-08-07 · BTS → Skiathos → Bergamo / Milan → BUD
- 2027-08-03 BTS → JSI €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=100))
- 2027-08-05 JSI → BGY €47.91 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=JSI&outboundDepartureDateFrom=2027-08-05&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
- 2027-08-07 BGY → BUD €51.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

## Next batches
- Glasgow GLA/PIK inbound and outbound, multiple carriers and independent fare sources.
- Expand origin inventory and directed fare calendars for each newly reachable airport.
- Continue until every accessible source/direction/date task is checked; distinguish blocked sources from negative results.
