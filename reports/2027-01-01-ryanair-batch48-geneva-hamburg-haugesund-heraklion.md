# Flight coverage audit — 2027-01-01-ryanair-batch48-geneva-hamburg-haugesund-heraklion

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 48 dated qualifying fare observations, 48 previously absent fare keys, 32 new complete routes. 1 new physical airport records.

New airports: JER

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| HAM | GDN | 18 | €30.99 |
| HAM | PMI | 4 | €36.99 |
| HAM | STN | 8 | €36.99 |
| HER | BGY | 4 | €43.76 |
| HER | CTA | 1 | €42.99 |
| HER | MXP | 6 | €37.99 |
| HER | SKG | 7 | €41.99 |

## Example complete routes

- R9849 · 2027-07-22 – 2027-08-03 · €185.18 · BTS → London (Stansted) → Hamburg → Gdańsk → BUD
  - 2027-07-22 BTS → STN €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-27 STN → HAM €59.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=200))
  - 2027-07-31 HAM → GDN €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-07-31&outboundDepartureDateTo=2027-07-31&currency=EUR&language=en&limit=200))
  - 2027-08-03 GDN → BUD €34.39 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9850 · 2027-07-24 – 2027-08-03 · €186.18 · BUD → London (Stansted) → Hamburg → Gdańsk → BUD
  - 2027-07-24 BUD → STN €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-22&outboundDepartureDateTo=2027-07-24&currency=EUR&language=en&limit=100))
  - 2027-07-27 STN → HAM €59.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=200))
  - 2027-07-31 HAM → GDN €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-07-31&outboundDepartureDateTo=2027-07-31&currency=EUR&language=en&limit=200))
  - 2027-08-03 GDN → BUD €34.39 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9851 · 2027-07-22 – 2027-08-03 · €191.78 · BTS → London (Stansted) → Hamburg → Gdańsk → BTS
  - 2027-07-22 BTS → STN €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-27 STN → HAM €59.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=200))
  - 2027-07-31 HAM → GDN €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-07-31&outboundDepartureDateTo=2027-07-31&currency=EUR&language=en&limit=200))
  - 2027-08-03 GDN → BTS €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=GDN&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))

- R9852 · 2027-07-27 – 2027-08-04 · €192.71 · BUD → ATH → Heraklion → Milan (Malpensa) → BUD
  - 2027-07-27 BUD → ATH €48.11 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=100))
  - 2027-07-30 ATH → HER €51.62 ([fare source](https://en.aegeanair.com/flight-deals/low-fare-calendar/?dep=ATH&arr=HER&type=O))
  - 2027-08-02 HER → MXP €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HER&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))
  - 2027-08-04 BGY → BUD €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9853 · 2027-07-24 – 2027-08-03 · €192.78 · BUD → London (Stansted) → Hamburg → Gdańsk → BTS
  - 2027-07-24 BUD → STN €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-22&outboundDepartureDateTo=2027-07-24&currency=EUR&language=en&limit=100))
  - 2027-07-27 STN → HAM €59.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=200))
  - 2027-07-31 HAM → GDN €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-07-31&outboundDepartureDateTo=2027-07-31&currency=EUR&language=en&limit=200))
  - 2027-08-03 GDN → BTS €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=GDN&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))

- R9854 · 2027-07-27 – 2027-08-04 · €199.71 · BUD → ATH → Heraklion → Milan (Malpensa) → BTS
  - 2027-07-27 BUD → ATH €48.11 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=100))
  - 2027-07-30 ATH → HER €51.62 ([fare source](https://en.aegeanair.com/flight-deals/low-fare-calendar/?dep=ATH&arr=HER&type=O))
  - 2027-08-02 HER → MXP €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HER&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))
  - 2027-08-04 MXP → BTS €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9855 · 2027-07-27 – 2027-08-06 · €199.71 · BUD → ATH → Heraklion → Milan (Malpensa) → VIE
  - 2027-07-27 BUD → ATH €48.11 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-25&outboundDepartureDateTo=2027-07-27&currency=EUR&language=en&limit=100))
  - 2027-07-30 ATH → HER €51.62 ([fare source](https://en.aegeanair.com/flight-deals/low-fare-calendar/?dep=ATH&arr=HER&type=O))
  - 2027-08-02 HER → MXP €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HER&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))
  - 2027-08-06 MXP → VIE €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9856 · 2027-07-06 – 2027-07-20 · €203.55 · BUD → Gdańsk → Hamburg → London (Stansted) → Turin → BUD
  - 2027-07-06 BUD → GDN €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/GDN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-09 GDN → HAM €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/HAM/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 HAM → STN €44.59 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-16 STN → TRN €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-20 TRN → BUD €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/TRN/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9857 · 2027-07-06 – 2027-07-20 · €209.55 · BTS → Gdańsk → Hamburg → London (Stansted) → Turin → BUD
  - 2027-07-06 BTS → GDN €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
  - 2027-07-09 GDN → HAM €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/HAM/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 HAM → STN €44.59 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-16 STN → TRN €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-20 TRN → BUD €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/TRN/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9858 · 2027-07-29 – 2027-08-10 · €212.83 · BUD → Gdańsk → Hamburg → London (Stansted) → Bergamo / Milan → BTS
  - 2027-07-29 BUD → GDN €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/GDN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-01 GDN → HAM €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=GDN&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))
  - 2027-08-05 HAM → STN €41.55 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-08-04&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=200))
  - 2027-08-07 STN → BGY €58.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-08-07&outboundDepartureDateTo=2027-08-09&currency=EUR&language=en&limit=200))
  - 2027-08-10 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9859 · 2027-07-29 – 2027-08-13 · €212.83 · BUD → Gdańsk → Hamburg → London (Stansted) → Milan (Malpensa) → BUD
  - 2027-07-29 BUD → GDN €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/GDN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-01 GDN → HAM €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=GDN&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))
  - 2027-08-05 HAM → STN €41.55 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-08-04&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=200))
  - 2027-08-09 STN → MXP €54.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-08-07&outboundDepartureDateTo=2027-08-09&currency=EUR&language=en&limit=200))
  - 2027-08-13 BGY → BUD €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-13&outboundDepartureDateTo=2027-08-15&currency=EUR&language=en&limit=100))

- R9860 · 2027-07-29 – 2027-08-11 · €215.93 · BUD → Gdańsk → Hamburg → London (Stansted) → Milan (Malpensa) → VIE
  - 2027-07-29 BUD → GDN €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/GDN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-08-01 GDN → HAM €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=GDN&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=200))
  - 2027-08-05 HAM → STN €41.55 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=HAM&outboundDepartureDateFrom=2027-08-04&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=200))
  - 2027-08-09 STN → MXP €54.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-08-07&outboundDepartureDateTo=2027-08-09&currency=EUR&language=en&limit=200))
  - 2027-08-11 BGY → VIE €46.09 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-10&outboundDepartureDateTo=2027-08-12&currency=EUR&language=en&limit=200))

## Other source checks
- easyJet BFS → CDG: advertised_date; GBP 35; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bfs/pari/belfast-international-to-paris.html))
- easyJet BFS → CDG: advertised_date; GBP 35; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/belf/pari/belfast-to-paris.html))
- easyJet BRS → NCE: advertised_date; GBP 38; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/brs/nce/bristol-to-nice.html))
- easyJet JER → ORY: advertised_date; GBP 43; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/ory/jersey-to-paris-orly.html))
- easyJet BRS → CDG: advertised_date; EUR 40. General market one adult economy, per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/brs/cdg/bristol-internationaal-naar-parijs-charles-de-gaulle.html))
- easyJet BRS → CDG: advertised_date; EUR 52. General market one adult economy, per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/brs/cdg/bristol-internationaal-naar-parijs-charles-de-gaulle.html))
- easyJet NCE → BRS: advertised_date; EUR 48. General market one adult economy, per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/nce/brs/nice-naar-bristol-internationaal.html))
- easyJet NCE → BFS: advertised_date; GBP 41; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/nce/bfs/nice-to-belfast-international.html))
- easyJet JER → BFS: advertised_date; GBP 24; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/belf/jersey-to-belfast.html))
- easyJet BFS → JER: advertised_date; GBP 41; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bfs/jer/belfast-international-to-jersey.html))
- easyJet JER → EDI: advertised_date; GBP 32; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/edi/jersey-to-edinburgh.html))
- easyJet EDI → JER: advertised_date; GBP 45; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/edi/jer/edinburgh-to-jersey.html))
- easyJet JER → GLA: advertised_date; GBP 25; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/gla/jersey-to-glasgow-intl.html))
- easyJet LPL → JER: advertised_date; GBP 36; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/lpl/jer/liverpool-to-jersey.html))
- easyJet CDG → BRS: advertised_date; GBP 38; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/pari/brs/paris-to-bristol.html))
- easyJet BIO → BRS: advertised_date; GBP 29; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bio/brs/bilbao-to-bristol.html))
- easyJet FAO → BRS: advertised_date; GBP 33; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/fao/brs/faro-to-bristol.html))
- easyJet BCN → BRS: advertised_date; GBP 22; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; direct advertised, not selected checkout; 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bcn/brs/barcelona-to-bristol.html))
- Vueling BCN → EDI: advertised_date; EUR 50. Official public marketing cache, one-way date, no checkout; direct advertised, not selected checkout; 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-barcelona-a-edimburgo))
- Vueling BCN → BHX: advertised_date; EUR 59. Official public marketing cache, one-way date, no checkout; direct advertised, not selected checkout; 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-barcelona-a-birmingham))
- Vueling BCN → MAN: advertised_date; EUR 45. Official public marketing cache, one-way date, no checkout; direct advertised, not selected checkout; 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-barcelona-a-manchester))
- Vueling MAN → BCN: advertised_date; EUR 51. Official public marketing cache, one-way date, no checkout; direct advertised, not selected checkout; 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-manchester-a-barcelona))
- Aer Lingus DUB → EXT: bag_limited_source_only; 2027-07-07 €53.25; Official one-way fare marketing cache, seen 1–5 hours as indexed today; exact date, not selected checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.aerlingus.com/es-es/vuelos-desde-dubl%C3%ADn-a-exeter))
- Aer Lingus DUB → EXT: bag_limited_source_only; 2027-07-10 €53.25; Official one-way fare marketing cache, seen 1–5 hours as indexed today; exact date, not selected checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.aerlingus.com/es-es/vuelos-desde-dubl%C3%ADn-a-exeter))
- Aer Lingus DUB → EXT: bag_limited_source_only; 2027-07-20 €53.25; Official one-way fare marketing cache, seen 1–5 hours as indexed today; exact date, not selected checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.aerlingus.com/it-it/voli-da-dublino-per-exeter))
- Aer Lingus DUB → EXT: bag_limited_source_only; 2027-07-27 €53.25; Official one-way fare marketing cache, seen 1–5 hours as indexed today; exact date, not selected checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.aerlingus.com/it-it/voli-da-dublino-per-exeter))
- Aer Lingus DUB → EXT: bag_limited_source_only; 2027-08-28 €57; General market one adult one-way direct date, not checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/dub/ext/dublin-naar-exeter.html))
- Aer Lingus DUB → ABZ: bag_limited_source_only; 2027-07-03 €58; General market one adult one-way direct date, not checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/dub/abz/dublin-naar-aberdeen.html))
- Aer Lingus DUB → ABZ: bag_limited_source_only; 2027-08-14 €58; General market one adult one-way direct date, not checkout; Saver fare free small personal item only onboard; 10 kg carry-on may need paid upgrade or free checked hold. Confirm dimensions and price at checkout. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/dub/abz/dublin-naar-aberdeen.html))
- easyJet LPL → CDG: excluded_source_mismatch; Source path does not unambiguously identify both physical airports. Not imported. ([source](https://www.skyscanner.net/routes/zmf/cdg/naples-beverello-harbor-to-paris-charles-de-gaulle.html))
- easyJet BRS → FAO: excluded_source_mismatch; Source path does not unambiguously identify both physical airports. Not imported. ([source](https://www.skyscanner.net/routes/brs/33990355/bristol-to-monte-gordo.html))
- easyJet BIO → BRS: excluded_source_mismatch; Source path does not unambiguously identify both physical airports. Not imported. ([source](https://www.skyscanner.net/routes/bio/32834045/bilbao-to-bath.html))

## Independently advertised fare candidates
- BFS → CDG · 2027-07-12 · EUR estimate 42.02 · GBP 35; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bfs/pari/belfast-international-to-paris.html))
- BFS → CDG · 2027-08-30 · EUR estimate 42.02 · GBP 35; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/belf/pari/belfast-to-paris.html))
- BRS → NCE · 2027-08-27 · EUR estimate 45.62 · GBP 38; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/brs/nce/bristol-to-nice.html))
- JER → ORY · 2027-07-27 · EUR estimate 51.62 · GBP 43; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/ory/jersey-to-paris-orly.html))
- BRS → CDG · 2027-07-10 · EUR estimate 40.00 · EUR 40. General market one adult economy, per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/brs/cdg/bristol-internationaal-naar-parijs-charles-de-gaulle.html))
- BRS → CDG · 2027-08-04 · EUR estimate 52.00 · EUR 52. General market one adult economy, per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/brs/cdg/bristol-internationaal-naar-parijs-charles-de-gaulle.html))
- NCE → BRS · 2027-07-23 · EUR estimate 48.00 · EUR 48. General market one adult economy, per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/nce/brs/nice-naar-bristol-internationaal.html))
- NCE → BFS · 2027-07-01 · EUR estimate 49.22 · GBP 41; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/nce/bfs/nice-to-belfast-international.html))
- JER → BFS · 2027-07-08 · EUR estimate 28.81 · GBP 24; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/belf/jersey-to-belfast.html))
- BFS → JER · 2027-07-15 · EUR estimate 49.22 · GBP 41; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bfs/jer/belfast-international-to-jersey.html))
- JER → EDI · 2027-07-26 · EUR estimate 38.42 · GBP 32; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/edi/jersey-to-edinburgh.html))
- EDI → JER · 2027-07-26 · EUR estimate 54.02 · GBP 45; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/edi/jer/edinburgh-to-jersey.html))
- JER → GLA · 2027-07-06 · EUR estimate 30.01 · GBP 25; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/jer/gla/jersey-to-glasgow-intl.html))
- LPL → JER · 2027-07-06 · EUR estimate 43.22 · GBP 36; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/lpl/jer/liverpool-to-jersey.html))
- CDG → BRS · 2027-07-22 · EUR estimate 45.62 · GBP 38; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/pari/brs/paris-to-bristol.html))
- BIO → BRS · 2027-07-22 · EUR estimate 34.81 · GBP 29; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bio/brs/bilbao-to-bristol.html))
- FAO → BRS · 2027-07-20 · EUR estimate 39.62 · GBP 33; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/fao/brs/faro-to-bristol.html))
- BCN → BRS · 2027-07-28 · EUR estimate 26.41 · GBP 22; converted at ECB 0.833 GBP/EUR, 2026-12-31. General direct one-way per passenger; not selected checkout. 45×36×20 cm free small cabin bag, 15 kg. ([source](https://www.skyscanner.net/routes/bcn/brs/barcelona-to-bristol.html))
- BCN → EDI · 2027-08-25 · EUR estimate 50.00 · EUR 50. Official public marketing cache, one-way date, no checkout; not selected checkout. 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-barcelona-a-edimburgo))
- BCN → BHX · 2027-08-07 · EUR estimate 59.00 · EUR 59. Official public marketing cache, one-way date, no checkout; not selected checkout. 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-barcelona-a-birmingham))
- BCN → MAN · 2027-07-16 · EUR estimate 45.00 · EUR 45. Official public marketing cache, one-way date, no checkout; not selected checkout. 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-barcelona-a-manchester))
- MAN → BCN · 2027-08-07 · EUR estimate 51.00 · EUR 51. Official public marketing cache, one-way date, no checkout; not selected checkout. 40×30×20 cm underseat. ([source](https://www.vueling.com/es/vuelos-baratos-de-manchester-a-barcelona))

Queue: 299 airport codes; 3771 open origin windows and 6524 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
