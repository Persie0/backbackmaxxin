# Flight coverage audit — 2027-01-01-ryanair-batch13-denmark-sas

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 124 dated qualifying fare observations, 98 previously absent fare keys, 20 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| AAR | AGP | 3 | €35.99 |
| AAR | BGY | 4 | €33.99 |
| AAR | CFU | 3 | €55.99 |
| AAR | GDN | 18 | €27.99 |
| AAR | KTW | 12 | €27.99 |
| AAR | PMI | 3 | €50.99 |
| AAR | RIX | 13 | €28.99 |
| AAR | STN | 11 | €29.99 |
| ABZ | AGP | 2 | €51.99 |
| ABZ | ALC | 4 | €41.99 |
| ABZ | FAO | 3 | €52.99 |
| ABZ | KRK | 2 | €37.99 |
| ACE | BGY | 1 | €55.59 |
| ACE | BOH | 4 | €44.99 |
| ACE | BRS | 1 | €59.99 |
| ACE | MAD | 5 | €48.90 |
| ACE | MRS | 1 | €49.99 |
| ACE | STN | 3 | €55.99 |
| ACE | SVQ | 7 | €36.90 |
| CPH | RIX | 22 | €54.03 |
| VNO | TRF | 2 | €57.99 |

## Example complete routes

- R6588 · 2027-08-15 – 2027-08-26 · €140.62 · BTS → Milan (Malpensa) → Aarhus → Gdańsk → BUD
  - 2027-08-15 BTS → MXP €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-19 BGY → AAR €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-19&outboundDepartureDateTo=2027-08-21&currency=EUR&language=en&limit=200))
  - 2027-08-22 AAR → GDN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-08-22&outboundDepartureDateTo=2027-08-24&currency=EUR&language=en&limit=200))
  - 2027-08-26 GDN → BUD €41.65 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6589 · 2027-08-15 – 2027-08-26 · €143.62 · VIE → Bergamo / Milan → Aarhus → Gdańsk → BUD
  - 2027-08-15 VIE → BGY €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-08-15&outboundDepartureDateTo=2027-08-17&currency=EUR&language=en&limit=100))
  - 2027-08-19 BGY → AAR €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-19&outboundDepartureDateTo=2027-08-21&currency=EUR&language=en&limit=200))
  - 2027-08-22 AAR → GDN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-08-22&outboundDepartureDateTo=2027-08-24&currency=EUR&language=en&limit=200))
  - 2027-08-26 GDN → BUD €41.65 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6590 · 2027-08-15 – 2027-08-27 · €185.95 · BTS → Milan (Malpensa) → Aarhus → Gdańsk → Copenhagen → BUD
  - 2027-08-15 BTS → MXP €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-19 BGY → AAR €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-19&outboundDepartureDateTo=2027-08-21&currency=EUR&language=en&limit=200))
  - 2027-08-22 AAR → GDN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-08-22&outboundDepartureDateTo=2027-08-24&currency=EUR&language=en&limit=200))
  - 2027-08-24 GDN → CPH €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/CPH/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-27 CPH → BUD €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CPH/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6591 · 2027-08-15 – 2027-08-27 · €188.95 · VIE → Bergamo / Milan → Aarhus → Gdańsk → Copenhagen → BUD
  - 2027-08-15 VIE → BGY €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-08-15&outboundDepartureDateTo=2027-08-17&currency=EUR&language=en&limit=100))
  - 2027-08-19 BGY → AAR €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-19&outboundDepartureDateTo=2027-08-21&currency=EUR&language=en&limit=200))
  - 2027-08-22 AAR → GDN €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-08-22&outboundDepartureDateTo=2027-08-24&currency=EUR&language=en&limit=200))
  - 2027-08-24 GDN → CPH €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/CPH/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-27 CPH → BUD €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CPH/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6592 · 2027-08-03 – 2027-08-11 · €195.66 · BTS → Gdańsk → Aarhus → Bergamo / Milan → BUD
  - 2027-08-03 BTS → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GDN → AAR €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/AAR/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-08 AAR → BGY €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AAR/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-11 BGY → BUD €53.69 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-09&outboundDepartureDateTo=2027-08-11&currency=EUR&language=en&limit=100))

- R6593 · 2027-08-03 – 2027-08-10 · €197.96 · BTS → Gdańsk → Aarhus → Bergamo / Milan → VIE
  - 2027-08-03 BTS → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GDN → AAR €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/AAR/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-08 AAR → BGY €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AAR/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-10 MXP → VIE €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6594 · 2027-07-14 – 2027-07-23 · €200.62 · BUD → London (Stansted) → Aarhus → Gdańsk → BUD
  - 2027-07-14 BUD → STN €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=100))
  - 2027-07-18 STN → AAR €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-20 AAR → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-23 GDN → BUD €41.65 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6595 · 2027-07-15 – 2027-07-23 · €204.62 · BTS → London (Stansted) → Aarhus → Gdańsk → BUD
  - 2027-07-15 BTS → STN €46.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/STN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-18 STN → AAR €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-20 AAR → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-23 GDN → BUD €41.65 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R6596 · 2027-08-03 – 2027-08-15 · €221.95 · BTS → Gdańsk → Aarhus → London (Stansted) → Milan (Malpensa) → BTS
  - 2027-08-03 BTS → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GDN → AAR €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/AAR/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-08 AAR → STN €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AAR/STN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-12 STN → MXP €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-08-10&outboundDepartureDateTo=2027-08-12&currency=EUR&language=en&limit=200))
  - 2027-08-15 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6597 · 2027-08-03 – 2027-08-16 · €228.95 · BTS → Gdańsk → Aarhus → London (Stansted) → Milan (Malpensa) → BUD
  - 2027-08-03 BTS → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-05 GDN → AAR €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/AAR/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-08 AAR → STN €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/AAR/STN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-12 STN → MXP €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-08-10&outboundDepartureDateTo=2027-08-12&currency=EUR&language=en&limit=200))
  - 2027-08-16 BGY → BUD €45.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6598 · 2027-08-10 – 2027-08-21 · €229.81 · BTS → Gdańsk → Aarhus → London (Stansted) → Warsaw (Modlin) → BTS
  - 2027-08-10 BTS → GDN €49.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/GDN/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-13 GDN → AAR €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/AAR/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-17 AAR → STN €36.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-08-16&outboundDepartureDateTo=2027-08-18&currency=EUR&language=en&limit=200))
  - 2027-08-19 STN → WMI €45.85 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-08-19&outboundDepartureDateTo=2027-08-21&currency=EUR&language=en&limit=200))
  - 2027-08-21 WMI → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R6599 · 2027-07-14 – 2027-07-26 · €236.95 · BUD → London (Stansted) → Aarhus → Gdańsk → Bergamo / Milan → BTS
  - 2027-07-14 BUD → STN €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=100))
  - 2027-07-18 STN → AAR €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=STN&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-20 AAR → GDN €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=AAR&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-22 GDN → BGY €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/GDN/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-26 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other source checks
- Wizz Air RIX → None: origin_not_selectable; Wizz Air fare finder airport selector, both Riga and RIX queries yielded 'There is no result for this search.' No Wizz direct airport available to search. Riga tourism board's 2025 report states Wizz Air ended Riga service in June 2025. https://www.liveriga.com/userfiles/files/Rigas%20bildes%20MEDIJIEM/Publiskais_parskats_2025.pdf#page=4 ([source](https://www.wizzair.com/en-gb/flights/fare-finder))
- Wizz Air KUN → LTN: official_calendar_observed; EUR minimum 24.99; 17 advertised dates below €60. Reverse direction explicitly selected when applicable; source airport confirms KUN–LTN sole Wizz route: https://kaunas-airport.lt/en/wizz-air-marks-10-years-of-continuous-operations-in-kaunas/ ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- Wizz Air LTN → KUN: no_below_60_in_observed_official_calendar; EUR minimum 114.99; 0 advertised dates below €60. Reverse direction explicitly selected when applicable; source airport confirms KUN–LTN sole Wizz route: https://kaunas-airport.lt/en/wizz-air-marks-10-years-of-continuous-operations-in-kaunas/ ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- Wizz Air KUN → LTN: no_below_60_in_observed_official_calendar; EUR minimum 69.99; 0 advertised dates below €60. Reverse direction explicitly selected when applicable; source airport confirms KUN–LTN sole Wizz route: https://kaunas-airport.lt/en/wizz-air-marks-10-years-of-continuous-operations-in-kaunas/ ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07,2027-08))
- Wizz Air LTN → KUN: official_calendar_observed; EUR minimum 31.99; 4 advertised dates below €60. Reverse direction explicitly selected when applicable; source airport confirms KUN–LTN sole Wizz route: https://kaunas-airport.lt/en/wizz-air-marks-10-years-of-continuous-operations-in-kaunas/ ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07,2027-08))
- SAS CPH → RIX: live_booking_calendar_below_60; Marketing floors July €55, August €55; route page floors not exact dated. 22 dated calendar fares €54.03; selected flight results required human verification, no times; stopped. ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → VNO: marketing_monthly_floors_above_cap; Marketing floors July €94, August €94; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → HEL: marketing_monthly_floors_above_cap; Marketing floors July €148, August €88; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → VIE: marketing_monthly_floors_above_cap; Marketing floors July €94, August €68; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → SZG: marketing_monthly_floors_above_cap; Marketing floors July €75, August €75; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → PRG: marketing_monthly_floors_above_cap; Marketing floors July €82, August €68; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → BER: marketing_monthly_floors_above_cap; Marketing floors July €85, August €72; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → GDN: marketing_monthly_floors_above_cap; Marketing floors July €115, August €108; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → WAW: marketing_monthly_floors_above_cap; Marketing floors July €95, August €102; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → OSL: marketing_monthly_floors_above_cap; Marketing floors July €93, August €93; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → BGO: marketing_monthly_floors_above_cap; Marketing floors July €120, August €120; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → AAL: marketing_monthly_floors_above_cap; Marketing floors July €80, August €80; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → AAR: marketing_monthly_floors_above_cap; Marketing floors July €107, August €107; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- SAS CPH → TLL: marketing_monthly_floors_above_cap; Marketing floors July €95, August €95; route page floors not exact dated.  ([source](https://www.flysas.com/en/low-fare-calendar))
- Norwegian CPH → BCN: generic_floor_not_summer_date; Generic lowest €39.35, no verified July/August date; prior direct calendar blocked, no bypass. ([source](https://www.norwegian.com/en/low-fare-calendar/Copenhagen-Barcelona))
- Norwegian CPH → ALC: generic_floor_not_summer_date; Generic lowest €40.21, no verified July/August date; prior direct calendar blocked, no bypass. ([source](https://www.norwegian.com/en/low-fare-calendar/Copenhagen-Alicante))
- Norwegian CPH → MLA: generic_floor_not_summer_date; Generic lowest €54.93, no verified July/August date; prior direct calendar blocked, no bypass. ([source](https://www.norwegian.com/en/low-fare-calendar/Copenhagen-Malta))
- Norwegian CPH → BSL: generic_floor_not_summer_date; Generic lowest €39.97, no verified July/August date; prior direct calendar blocked, no bypass. ([source](https://www.norwegian.com/en/low-fare-calendar/Copenhagen-BaselMulhouse))

## Official live calendar / selected availability
22 dated direct one-adult live prices; 0 timed selected-date observation(s); distinct from cached advertised fares. Booking not guaranteed.
- CPH → RIX · 2027-07-26 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-07&origin=CPH&outboundDate=2027-07-26))
- CPH → RIX · 2027-07-27 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-07&origin=CPH&outboundDate=2027-07-27))
- CPH → RIX · 2027-07-28 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-07&origin=CPH&outboundDate=2027-07-28))
- CPH → RIX · 2027-07-29 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-07&origin=CPH&outboundDate=2027-07-29))
- CPH → RIX · 2027-08-02 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-02))
- CPH → RIX · 2027-08-03 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-03))
- CPH → RIX · 2027-08-04 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-04))
- CPH → RIX · 2027-08-05 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-05))
- CPH → RIX · 2027-08-08 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-08))
- CPH → RIX · 2027-08-09 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-09))
- CPH → RIX · 2027-08-10 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-10))
- CPH → RIX · 2027-08-12 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-12))
- CPH → RIX · 2027-08-14 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-14))
- CPH → RIX · 2027-08-15 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-15))
- CPH → RIX · 2027-08-16 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-16))
- CPH → RIX · 2027-08-17 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-17))
- CPH → RIX · 2027-08-19 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-19))
- CPH → RIX · 2027-08-21 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-21))
- CPH → RIX · 2027-08-24 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-24))
- CPH → RIX · 2027-08-26 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-26))
- CPH → RIX · 2027-08-28 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-28))
- CPH → RIX · 2027-08-31 · EUR 54.03 · live_booking_calendar ([source](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH&outboundDate=2027-08-31))

## Independently advertised fare candidates
- KUN → LTN · 2027-07-02 · EUR estimate 49.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-04 · EUR estimate 39.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-05 · EUR estimate 39.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-07 · EUR estimate 29.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-09 · EUR estimate 24.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-11 · EUR estimate 31.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-12 · EUR estimate 31.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-14 · EUR estimate 24.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-16 · EUR estimate 24.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-18 · EUR estimate 39.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-19 · EUR estimate 31.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-21 · EUR estimate 31.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-23 · EUR estimate 39.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-25 · EUR estimate 55.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-26 · EUR estimate 39.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-28 · EUR estimate 39.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- KUN → LTN · 2027-07-30 · EUR estimate 59.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07))
- LTN → KUN · 2027-08-23 · EUR estimate 55.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07,2027-08))
- LTN → KUN · 2027-08-27 · EUR estimate 55.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07,2027-08))
- LTN → KUN · 2027-08-29 · EUR estimate 31.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07,2027-08))
- LTN → KUN · 2027-08-30 · EUR estimate 35.99 · Wizz Air regular one-way calendar EUR indications, 1 adult, not guaranteed checkout price; reverse calendar direction explicit, local departure when single flight shown ([source](https://www.wizzair.com/en-gb/flights/fare-finder/kaunas/anywhere/0/1/0/1/0/0/2027-08-01/2027-08-01?flexible=2027-07,2027-08))

Queue: 232 airport codes; 4501 open origin windows and 3784 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.

## Additional calendar and routing checks

SAS: 22 official direct-only, one-adult CPH→RIX calendar prices at €54.03 (July 26–29, August 2–5, 8–10, 12, 14–17, 19, 21, 24, 26, 28, 31). Exact flight selection required human verification, so departure and arrival fields remain unknown. No verification challenge was bypassed. [SAS low-fare calendar](https://www.flysas.com/en/low-fare-calendar?destination=RIX&month=2027-08&origin=CPH) · [SAS baggage](https://www.flysas.com/en/travel-info/baggage/carry-on): free underseat 40 × 30 × 15 cm.

Wizz Kaunas: 21 advertised dated fares in four directed/month cohorts; July from €24.99. Riga no longer selectable as departure airport, independently corroborated by the 2025 tourism report. 20 timed route variants and 8 tentative calendar loops added; for unknown arrivals reserve 3–4 calendar days and require timed return. As requested, BUD can now also be the initial airport of newly generated exact-flight loops. No new SAS loop found within the current route search constraints; individual fares remain accessible.

