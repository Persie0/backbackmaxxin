# Flight coverage audit — 2027-01-01-ryanair-batch40-faro-rome-volotea

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 585 dated qualifying fare observations, 517 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| BCN | BOD | 9 | €30.83 |
| BOD | BCN | 9 | €37.00 |
| EXT | AGP | 1 | €47.99 |
| EXT | ALC | 5 | €30.99 |
| EXT | FAO | 1 | €56.99 |
| EXT | OPO | 3 | €48.99 |
| EXT | PMI | 9 | €33.99 |
| FAO | ABZ | 1 | €47.99 |
| FAO | BCN | 2 | €36.99 |
| FAO | BGY | 9 | €35.99 |
| FAO | BHX | 3 | €45.99 |
| FAO | BOH | 6 | €48.99 |
| FAO | BRS | 3 | €54.99 |
| FAO | BVA | 10 | €35.99 |
| FAO | CGN | 3 | €48.79 |
| FAO | DUB | 1 | €59.72 |
| FAO | EIN | 1 | €50.96 |
| FAO | EMA | 4 | €43.99 |
| FAO | EXT | 2 | €51.99 |
| FAO | LBA | 3 | €52.99 |
| FAO | LPL | 2 | €46.99 |
| FAO | LTN | 6 | €43.99 |
| FAO | LUX | 5 | €37.99 |
| FAO | MAD | 16 | €35.99 |
| FAO | MAN | 5 | €43.99 |
| FAO | MME | 2 | €52.99 |
| FAO | MRS | 9 | €29.99 |
| FAO | NCL | 2 | €56.99 |
| FAO | NQY | 2 | €49.99 |
| FAO | NRN | 2 | €52.99 |
| FAO | NWI | 7 | €38.99 |
| FAO | OPO | 21 | €31.99 |
| FAO | RAK | 10 | €27.99 |
| FAO | STN | 9 | €32.99 |
| FAO | TLS | 6 | €46.99 |
| FCO | AGP | 10 | €31.99 |
| FCO | ALC | 8 | €33.99 |
| FCO | ATH | 3 | €47.99 |
| FCO | BCN | 20 | €34.99 |
| FCO | BDS | 17 | €34.99 |
| FCO | BER | 2 | €56.01 |
| FCO | BHX | 4 | €43.99 |
| FCO | BOJ | 4 | €40.99 |
| FCO | BRI | 20 | €28.00 |
| FCO | BVA | 12 | €33.99 |
| FCO | CFU | 13 | €38.99 |
| FCO | CPH | 3 | €51.99 |
| FCO | CTA | 19 | €28.00 |
| FCO | DBV | 16 | €29.99 |
| FCO | DUB | 1 | €52.07 |
| FCO | EFL | 9 | €36.99 |
| FCO | EIN | 3 | €45.99 |
| FCO | GDN | 10 | €42.99 |
| FCO | IBZ | 12 | €38.05 |
| FCO | JSI | 5 | €43.99 |
| FCO | JTR | 6 | €48.99 |
| FCO | KTW | 5 | €39.99 |
| FCO | MAD | 13 | €37.99 |
| FCO | MAH | 8 | €40.92 |
| FCO | MLA | 19 | €20.99 |
| FCO | MRS | 15 | €33.99 |
| FCO | PMI | 19 | €28.99 |
| FCO | PMO | 17 | €28.00 |
| FCO | PVK | 3 | €39.99 |
| FCO | RHO | 8 | €45.45 |
| FCO | SKG | 2 | €40.99 |
| FCO | SPU | 6 | €36.99 |
| FCO | SVQ | 3 | €53.55 |
| FCO | TFS | 1 | €49.99 |
| FCO | TLS | 10 | €42.99 |
| FCO | TPS | 14 | €31.99 |
| FCO | VIE | 16 | €27.99 |
| FCO | VLC | 16 | €35.99 |
| FCO | ZAD | 9 | €27.99 |
| FCO | ZAG | 15 | €27.99 |

## Example complete routes

- R9263 · 2027-07-04 – 2027-07-11 · €95.97 · BTS → Warsaw (Modlin) → Rome (Ciampino) → VIE
  - 2027-07-04 BTS → WMI €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 WMI → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9264 · 2027-07-01 – 2027-07-07 · €98.97 · VIE → Kraków → Rome (Ciampino) → VIE
  - 2027-07-01 VIE → KRK €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/KRK/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-04 KRK → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/KRK/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → VIE €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9265 · 2027-07-03 – 2027-07-08 · €102.97 · BUD → Rome (Ciampino) → Zadar → VIE
  - 2027-07-03 BUD → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 FCO → ZAD €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 ZAD → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ZAD&outboundDepartureDateFrom=2027-07-08&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))

- R9266 · 2027-07-04 – 2027-07-08 · €103.90 · BTS → Rome (Ciampino) → Zadar → VIE
  - 2027-07-04 BTS → CIA €40.92 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 FCO → ZAD €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 ZAD → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ZAD&outboundDepartureDateFrom=2027-07-08&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))

- R9267 · 2027-07-09 – 2027-07-16 · €105.15 · VIE → Rome (Fiumicino) → Zadar → BUD
  - 2027-07-09 VIE → FCO €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 FCO → ZAD €40.17 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-16 ZAD → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/ZAD/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9268 · 2027-07-05 – 2027-07-13 · €105.97 · BUD → Kraków → Rome (Ciampino) → VIE
  - 2027-07-05 BUD → KRK €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
  - 2027-07-09 KRK → CIA €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/KRK/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 FCO → VIE €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9269 · 2027-07-01 – 2027-07-07 · €106.97 · BUD → Warsaw (Modlin) → Rome (Ciampino) → VIE
  - 2027-07-01 BUD → WMI €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-04 WMI → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → VIE €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9270 · 2027-07-09 – 2027-07-13 · €109.05 · VIE → Rome (Fiumicino) → Dubrovnik → BUD
  - 2027-07-09 VIE → FCO €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 FCO → DBV €43.07 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-13 DBV → BUD €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DBV/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9271 · 2027-07-15 – 2027-07-22 · €109.97 · BTS → Rome (Ciampino) → Dubrovnik → BUD
  - 2027-07-15 BTS → CIA €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-19 FCO → DBV €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-22 DBV → BUD €46.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DBV/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9272 · 2027-07-01 – 2027-07-06 · €109.97 · BUD → Rome (Ciampino) → Dubrovnik → VIE
  - 2027-07-01 BUD → CIA €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-04 FCO → DBV €43.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-06 DBV → VIE €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DBV/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9273 · 2027-07-10 – 2027-07-16 · €110.15 · BTS → Rome (Ciampino) → Zadar → BUD
  - 2027-07-10 BTS → CIA €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 FCO → ZAD €40.17 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-16 ZAD → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/ZAD/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9274 · 2027-07-02 – 2027-07-08 · €110.77 · VIE → Rome (Fiumicino) → Zadar → VIE
  - 2027-07-02 VIE → FCO €47.79 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 FCO → ZAD €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 ZAD → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ZAD&outboundDepartureDateFrom=2027-07-08&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))

## Other source checks
- Wizz Air EIN → DEB: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 45.99 EUR; 8 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air DEB → EIN: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 55.99 EUR; 2 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air EIN → DEB: no_under_cutoff_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 89.99 EUR; 0 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air EIN → VAR: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 45.99 EUR; 6 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air VAR → EIN: no_under_cutoff_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 149.99 EUR; 0 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air EIN → VAR: no_under_cutoff_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 159.99 EUR; 0 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air EIN → BUD: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 59.99 EUR; 3 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air BUD → EIN: no_under_cutoff_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 69.99 EUR; 0 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air EIN → BUD: no_under_cutoff_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 114.99 EUR; 0 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air DEB → EIN: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 39.99 EUR; 4 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air VAR → EIN: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 59.99 EUR; 1 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Wizz Air BUD → EIN: direct_calendar_observed; Wizz Air standard one adult, reverse calendar labelled, indicative; July flights only Jul19 or later; minimum 55.99 EUR; 5 qualifying calendar observations; airport closure through July 18 respected, arrival/checkout not confirmed. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- Volotea BOD → BCN: official_selected_dates_observed; Nine Monday direct-duration selected solo nonmember fare observations. Long Friday itineraries excluded as possible connecting flights; no flight numbers displayed. ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/july/))
- Volotea BCN → BOD: official_selected_dates_observed; Nine Monday direct-duration selected solo nonmember fare observations. Long Friday itineraries excluded as possible connecting flights; no flight numbers displayed. ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/july/))
- Wizz Air INI → *: all_returned_routes_previously_audited; Three returned direct cards MLH/FMM/DTM; both directions and both months already covered, no duplicate dates imported. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/nis/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))

## Official live calendar / selected availability
18 dated direct one-adult live prices; 18 timed selected-date observation(s); distinct from cached advertised fares. Booking not guaranteed.
- BOD → BCN · 2027-07-05 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/july/))
- BCN → BOD · 2027-07-05 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/july/))
- BOD → BCN · 2027-07-12 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/july/))
- BCN → BOD · 2027-07-12 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/july/))
- BOD → BCN · 2027-07-19 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/july/))
- BCN → BOD · 2027-07-19 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/july/))
- BOD → BCN · 2027-07-26 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/july/))
- BCN → BOD · 2027-07-26 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/july/))
- BOD → BCN · 2027-08-02 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/august/))
- BCN → BOD · 2027-08-02 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/august/))
- BOD → BCN · 2027-08-09 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/august/))
- BCN → BOD · 2027-08-09 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/august/))
- BOD → BCN · 2027-08-16 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/august/))
- BCN → BOD · 2027-08-16 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/august/))
- BOD → BCN · 2027-08-23 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/august/))
- BCN → BOD · 2027-08-23 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/august/))
- BOD → BCN · 2027-08-30 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/bordeaux/barcelona/august/))
- BCN → BOD · 2027-08-30 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/barcelona/bordeaux/august/))

## Independently advertised fare candidates
- EIN → DEB · 2027-08-03 · EUR estimate 55.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-10 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-14 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-17 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-21 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-24 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-28 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → DEB · 2027-08-31 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- DEB → EIN · 2027-08-03 · EUR estimate 55.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- DEB → EIN · 2027-08-31 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → VAR · 2027-08-18 · EUR estimate 55.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → VAR · 2027-08-20 · EUR estimate 49.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → VAR · 2027-08-23 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → VAR · 2027-08-25 · EUR estimate 55.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → VAR · 2027-08-27 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → VAR · 2027-08-30 · EUR estimate 45.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → BUD · 2027-08-18 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → BUD · 2027-08-30 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- EIN → BUD · 2027-08-31 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- DEB → EIN · 2027-07-20 · EUR estimate 39.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- DEB → EIN · 2027-07-24 · EUR estimate 49.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- DEB → EIN · 2027-07-27 · EUR estimate 49.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- DEB → EIN · 2027-07-31 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- VAR → EIN · 2027-07-21 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- BUD → EIN · 2027-07-19 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- BUD → EIN · 2027-07-20 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- BUD → EIN · 2027-07-21 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- BUD → EIN · 2027-07-23 · EUR estimate 55.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))
- BUD → EIN · 2027-07-28 · EUR estimate 59.99 · Wizz Air regular one-way calendar, one adult, indicative fare; arrival/checkout not verified. ([source](https://www.wizzair.com/en-gb/flights/fare-finder/eindhoven/anywhere/0/1/0/1/0/0/2027-07-01/2027-07-31?flexible=2027-07,2027-08))

Queue: 295 airport codes; 4291 open origin windows and 6090 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.

## Audit continuation

- Finished Yerevan (12 remaining windows), Exeter (22), Faro (22), and 20 Rome Fiumicino windows through August 25. Two FCO windows remain. All 76 public Ryanair windows succeeded.
- Wizz Air Eindhoven final three pairs (DEB/VAR/BUD, 12 direction-month cohorts), 29 direct calendar observations; airport runway closure through July 18 respected. BUD→EIN July23 €55.99; DEB→EIN July20 €39.99. Arrival and checkout unconfirmed. Niš returned MLH/FMM/DTM only; all cohorts already checked, so recorded coverage without duplicate data.
- Volotea official selected nonmember one-adult fare-calendar: 18 selected direct-duration fares (nine Monday dates each direction) July5/12/19/26 and August2/9/16/23/30. BOD→BCN €37 10:35–11:50; BCN→BOD €30.83 08:40–10:00. Flight numbers not shown; separate 18 long Friday possible connections excluded, no connecting itinerary substituted. Standard small bag included; checkout not guaranteed.
- 585 exact qualifying dates including 18 Volotea, 517 new fare keys; 29 advertised updates. 80 new exact time-compatible trips from €95.97 and two tentative calendar loops from €139.45. No new airport codes. 295 airports, 4,291 open inventory windows and 6,090 identified pair-months. Batch 39 and North Macedonia Pages deployments verified successful.
