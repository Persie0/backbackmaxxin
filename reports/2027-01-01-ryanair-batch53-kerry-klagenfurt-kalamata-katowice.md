# Flight coverage audit — 2027-01-01-ryanair-batch53-kerry-klagenfurt-kalamata-katowice

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 254 dated qualifying fare observations, 227 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| DBV | NTE | 11 | €33.91 |
| KIR | ALC | 4 | €39.99 |
| KIR | DUB | 14 | €28.99 |
| KIR | FAO | 1 | €55.99 |
| KIR | LTN | 11 | €34.99 |
| KIR | MAN | 9 | €32.99 |
| KIR | STN | 7 | €27.99 |
| KLU | PMI | 7 | €38.99 |
| KTW | AAR | 11 | €40.99 |
| KTW | AHO | 1 | €54.99 |
| KTW | ATH | 5 | €53.99 |
| KTW | BGY | 18 | €22.99 |
| KTW | BRI | 13 | €33.99 |
| KTW | CTA | 7 | €37.99 |
| KTW | DBV | 7 | €35.99 |
| KTW | FCO | 9 | €27.99 |
| KTW | MAN | 4 | €38.99 |
| KTW | MLA | 11 | €51.99 |
| KTW | NAP | 6 | €37.99 |
| KTW | PUY | 14 | €34.99 |
| KTW | REG | 4 | €40.99 |
| KTW | STN | 13 | €24.99 |
| KTW | SUF | 5 | €48.99 |
| KTW | TIA | 4 | €37.99 |
| KTW | TPS | 3 | €36.99 |
| KTW | TRF | 10 | €34.99 |
| KTW | TSF | 15 | €27.99 |
| KTW | VAR | 7 | €35.99 |
| KTW | ZAD | 13 | €27.99 |
| NTE | DBV | 10 | €37.00 |

## Example complete routes

- R10041 · 2027-07-10 – 2027-07-21 · €126.96 · VIE → Bergamo / Milan → Katowice → Rome (Fiumicino) → BTS
  - 2027-07-10 VIE → BGY €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 BGY → KTW €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-18 KTW → FCO €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-21 CIA → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10042 · 2027-07-11 – 2027-07-21 · €127.96 · BTS → Milan (Malpensa) → Katowice → Rome (Fiumicino) → BTS
  - 2027-07-11 BTS → MXP €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-14 BGY → KTW €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-18 KTW → FCO €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-21 CIA → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10043 · 2027-07-12 – 2027-07-21 · €129.96 · BUD → Milan (Malpensa) → Katowice → Rome (Fiumicino) → BTS
  - 2027-07-12 BUD → MXP €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-14 BGY → KTW €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-18 KTW → FCO €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=200))
  - 2027-07-21 CIA → BTS €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10044 · 2027-07-01 – 2027-07-09 · €130.63 · VIE → Bergamo / Milan → Katowice → Treviso / Venice → VIE
  - 2027-07-01 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-05 BGY → KTW €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-07 KTW → TSF €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-09 VCE → VIE €41.66 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10045 · 2027-07-03 – 2027-07-13 · €132.96 · BUD → Rome (Ciampino) → Katowice → Bergamo / Milan → BTS
  - 2027-07-03 BUD → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → KTW €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-10 KTW → BGY €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-13 MXP → BTS €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10046 · 2027-07-04 – 2027-07-13 · €133.89 · BTS → Rome (Ciampino) → Katowice → Bergamo / Milan → BTS
  - 2027-07-04 BTS → CIA €40.92 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → KTW €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-10 KTW → BGY €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-13 MXP → BTS €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10047 · 2027-07-03 – 2027-07-12 · €133.96 · BUD → Rome (Ciampino) → Katowice → Bergamo / Milan → BUD
  - 2027-07-03 BUD → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → KTW €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-10 KTW → BGY €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-12 MXP → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10048 · 2027-07-04 – 2027-07-12 · €134.89 · BTS → Rome (Ciampino) → Katowice → Bergamo / Milan → BUD
  - 2027-07-04 BTS → CIA €40.92 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → KTW €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-10 KTW → BGY €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-12 MXP → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10049 · 2027-07-06 – 2027-07-16 · €134.96 · VIE → Pula → Katowice → Treviso / Venice → VIE
  - 2027-07-06 VIE → PUY €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=VIE&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=100))
  - 2027-07-09 PUY → KTW €36.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=PUY&outboundDepartureDateFrom=2027-07-08&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
  - 2027-07-12 KTW → TSF €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/KTW/TSF/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 VCE → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10050 · 2027-07-02 – 2027-07-09 · €136.63 · BUD → Milan (Malpensa) → Katowice → Treviso / Venice → VIE
  - 2027-07-02 BUD → MXP €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-05 BGY → KTW €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-07 KTW → TSF €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-09 VCE → VIE €41.66 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10051 · 2027-07-06 – 2027-07-16 · €137.06 · BTS → Milan (Malpensa) → Katowice → Treviso / Venice → VIE
  - 2027-07-06 BTS → MXP €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-10 BGY → KTW €56.09 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/KTW/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 KTW → TSF €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/KTW/TSF/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 VCE → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VCE/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10052 · 2027-07-03 – 2027-07-12 · €137.96 · BUD → Rome (Ciampino) → Katowice → Bergamo / Milan → VIE
  - 2027-07-03 BUD → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 FCO → KTW €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-10 KTW → BGY €22.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KTW&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-12 BGY → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other source checks
- Volotea DBV → NTE: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- Volotea DBV → NTE: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- Volotea NTE → DBV: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- Volotea NTE → DBV: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- Air Serbia INI → LJU: undated_floor_excluded; Generic €46 from price, no dated July/August selected fare. ([source](https://www.airserbia.com/en/flights-from-nis-to-ljubljana))

## Official live calendar / selected availability
21 dated direct one-adult live prices; 21 timed selected-date observation(s); distinct from cached advertised fares. Booking not guaranteed.
- DBV → NTE · 2027-07-01 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-08 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-06 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-13 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-20 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-15 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-22 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-07-29 · EUR 46.25 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-08-03 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-08-05 · EUR 46.25 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- DBV → NTE · 2027-08-31 · EUR 46.26 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/dubrovnik/to-nantes/))
- NTE → DBV · 2027-07-01 · EUR 40.08 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-07-06 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-07-15 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-07-27 · EUR 56.53 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-08-12 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-08-19 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-08-26 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-08-17 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-08-24 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))
- NTE → DBV · 2027-08-31 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/nantes/dubrovnik/))

Queue: 301 airport codes; 3435 open origin windows and 6718 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
