# Flight coverage audit — 2027-01-01-ryanair-batch49-heraklion-hahn-iasi-ibiza

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 412 dated qualifying fare observations, 328 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| HER | BGY | 1 | €37.99 |
| HER | MXP | 1 | €51.87 |
| HHN | AGA | 1 | €41.99 |
| HHN | AGP | 2 | €48.99 |
| HHN | AHO | 8 | €36.99 |
| HHN | ALC | 1 | €54.99 |
| HHN | BRI | 1 | €58.99 |
| HHN | CAG | 7 | €33.99 |
| HHN | CTA | 7 | €38.99 |
| HHN | FEZ | 1 | €41.99 |
| HHN | IBZ | 6 | €41.99 |
| HHN | NDR | 1 | €59.99 |
| HHN | PMI | 7 | €42.99 |
| HHN | PMO | 1 | €43.99 |
| HHN | PSR | 3 | €39.99 |
| HHN | RAK | 3 | €43.99 |
| HHN | RJK | 11 | €27.99 |
| HHN | SKG | 1 | €43.99 |
| HHN | STN | 22 | €27.99 |
| HHN | SUF | 6 | €39.99 |
| HHN | VLC | 3 | €47.99 |
| HHN | ZAD | 13 | €36.99 |
| IAS | BGY | 15 | €27.99 |
| IAS | BVA | 9 | €28.99 |
| IBZ | AGP | 22 | €33.29 |
| IBZ | ALC | 22 | €28.31 |
| IBZ | BCN | 22 | €24.72 |
| IBZ | BGY | 19 | €27.99 |
| IBZ | BHX | 1 | €59.69 |
| IBZ | BLQ | 4 | €33.17 |
| IBZ | BRI | 2 | €47.99 |
| IBZ | BRS | 6 | €48.99 |
| IBZ | BVA | 12 | €27.99 |
| IBZ | EIN | 2 | €49.99 |
| IBZ | FCO | 13 | €27.99 |
| IBZ | HHN | 8 | €42.99 |
| IBZ | LBA | 12 | €42.99 |
| IBZ | LPL | 6 | €38.99 |
| IBZ | MAD | 21 | €24.96 |
| IBZ | MAN | 2 | €45.99 |
| IBZ | MRS | 11 | €40.99 |
| IBZ | NCL | 1 | €59.99 |
| IBZ | NRN | 3 | €54.99 |
| IBZ | OPO | 1 | €52.99 |
| IBZ | PSA | 3 | €48.99 |
| IBZ | SCQ | 1 | €59.63 |
| IBZ | STN | 11 | €35.99 |
| IBZ | SVQ | 13 | €43.11 |
| IBZ | TLS | 10 | €32.99 |
| IBZ | TRN | 6 | €35.99 |
| IBZ | TSF | 4 | €27.99 |
| IBZ | VLC | 22 | €28.08 |
| JSI | NAP | 10 | €30.83 |
| NAP | JSI | 11 | €33.91 |

## Example complete routes

- R9881 · 2027-07-09 – 2027-07-19 · €130.60 · VIE → Bergamo / Milan → Ibiza → Rome (Fiumicino) → BTS
  - 2027-07-09 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 BGY → IBZ €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-15 IBZ → FCO €38.63 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-19 CIA → BTS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9882 · 2027-07-01 – 2027-07-11 · €133.24 · VIE → Bergamo / Milan → Ibiza → Rome (Fiumicino) → VIE
  - 2027-07-01 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-05 BGY → IBZ €30.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 IBZ → FCO €45.45 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9883 · 2027-07-02 – 2027-07-11 · €139.24 · BUD → Milan (Malpensa) → Ibiza → Rome (Fiumicino) → VIE
  - 2027-07-02 BUD → MXP €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-05 BGY → IBZ €30.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 IBZ → FCO €45.45 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9884 · 2027-07-01 – 2027-07-11 · €140.24 · BTS → Milan (Malpensa) → Ibiza → Rome (Fiumicino) → VIE
  - 2027-07-01 BTS → MXP €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-05 BGY → IBZ €30.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 IBZ → FCO €45.45 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9885 · 2027-07-02 – 2027-07-12 · €143.24 · BUD → Milan (Malpensa) → Ibiza → Rome (Fiumicino) → BTS
  - 2027-07-02 BUD → MXP €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-05 BGY → IBZ €30.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-07 IBZ → FCO €45.45 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-12 CIA → BTS €31.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9886 · 2027-07-09 – 2027-07-19 · €143.60 · BTS → Milan (Malpensa) → Ibiza → Rome (Fiumicino) → BTS
  - 2027-07-09 BTS → MXP €41.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 BGY → IBZ €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-15 IBZ → FCO €38.63 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-19 CIA → BTS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9887 · 2027-07-09 – 2027-07-19 · €146.60 · VIE → Bergamo / Milan → Ibiza → Rome (Fiumicino) → BUD
  - 2027-07-09 VIE → BGY €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 BGY → IBZ €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/IBZ/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-15 IBZ → FCO €38.63 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-19 CIA → BUD €50.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/CIA/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9888 · 2027-07-09 – 2027-07-16 · €148.46 · VIE → Rome (Fiumicino) → Ibiza → Bergamo / Milan → VIE
  - 2027-07-09 VIE → FCO €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 FCO → IBZ €47.01 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-14 IBZ → BGY €37.47 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/IBZ/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-16 BGY → VIE €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9889 · 2027-08-01 – 2027-08-10 · €150.25 · BTS → Rome (Ciampino) → Ibiza → Bergamo / Milan → BTS
  - 2027-08-01 BTS → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-31&outboundDepartureDateTo=2027-08-02&currency=EUR&language=en&limit=100))
  - 2027-08-04 FCO → IBZ €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-08-04&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=200))
  - 2027-08-07 IBZ → BGY €31.28 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-08-07&outboundDepartureDateTo=2027-08-09&currency=EUR&language=en&limit=200))
  - 2027-08-10 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9890 · 2027-08-03 – 2027-08-10 · €150.30 · BTS → Skiathos → Naples → Bergamo / Milan → BTS
  - 2027-08-03 BTS → JSI €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-01&outboundDepartureDateTo=2027-08-03&currency=EUR&language=en&limit=100))
  - 2027-08-05 JSI → NAP €30.83 ([fare source](https://www.volotea.com/en/flight-offers/skiathos/naples/august/))
  - 2027-08-07 NAP → BGY €27.49 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/NAP/BGY/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-10 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9891 · 2027-08-21 – 2027-08-31 · €150.68 · BTS → Milan (Malpensa) → Ibiza → Barcelona → VIE
  - 2027-08-21 BTS → MXP €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-25 BGY → IBZ €30.81 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-08-25&outboundDepartureDateTo=2027-08-27&currency=EUR&language=en&limit=200))
  - 2027-08-27 IBZ → BCN €29.89 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-08-25&outboundDepartureDateTo=2027-08-27&currency=EUR&language=en&limit=200))
  - 2027-08-31 BCN → VIE €53.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BCN&outboundDepartureDateFrom=2027-08-31&outboundDepartureDateTo=2027-08-31&currency=EUR&language=en&limit=200))

- R9892 · 2027-08-01 – 2027-08-10 · €151.25 · BUD → Rome (Ciampino) → Ibiza → Bergamo / Milan → BTS
  - 2027-08-01 BUD → CIA €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))
  - 2027-08-04 FCO → IBZ €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-08-04&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=200))
  - 2027-08-07 IBZ → BGY €31.28 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-08-07&outboundDepartureDateTo=2027-08-09&currency=EUR&language=en&limit=200))
  - 2027-08-10 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

## Other source checks
- Volotea NAP → JSI: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/july/))
- Volotea NAP → JSI: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- Volotea JSI → NAP: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- Volotea JSI → NAP: live_selected_availability; Official selected one-adult direct nonmember exact price/time calendar. Checked whole July/August, qualifying dates imported. ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/august/))

## Official live calendar / selected availability
21 dated direct one-adult live prices; 21 timed selected-date observation(s); distinct from cached advertised fares. Booking not guaranteed.
- NAP → JSI · 2027-07-04 · EUR 41.11 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/july/))
- NAP → JSI · 2027-07-18 · EUR 46.25 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/july/))
- NAP → JSI · 2027-07-22 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/july/))
- NAP → JSI · 2027-07-25 · EUR 46.25 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/july/))
- NAP → JSI · 2027-07-29 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/july/))
- NAP → JSI · 2027-08-01 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- NAP → JSI · 2027-08-15 · EUR 37.00 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- NAP → JSI · 2027-08-19 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- NAP → JSI · 2027-08-22 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- NAP → JSI · 2027-08-26 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- NAP → JSI · 2027-08-29 · EUR 33.91 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/naples/skiathos/august/))
- JSI → NAP · 2027-07-01 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-07-08 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-07-11 · EUR 51.39 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-07-15 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-07-22 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-07-25 · EUR 45.22 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-07-29 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/july/))
- JSI → NAP · 2027-08-01 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/august/))
- JSI → NAP · 2027-08-05 · EUR 30.83 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/august/))
- JSI → NAP · 2027-08-08 · EUR 32.89 · live_selected_availability ([source](https://www.volotea.com/en/flight-offers/skiathos/naples/august/))

Queue: 299 airport codes; 3695 open origin windows and 6632 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
