# Flight coverage audit — 2027-01-02-ryanair-batch54-katowice-kutaisi-leeds-lubeck-larnaca

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 187 dated qualifying fare observations, 176 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| KTW | AAR | 2 | €27.99 |
| KTW | ATH | 1 | €57.99 |
| KTW | BGY | 4 | €38.99 |
| KTW | BRI | 3 | €56.99 |
| KTW | CTA | 1 | €47.99 |
| KTW | DBV | 1 | €34.99 |
| KTW | MLA | 3 | €47.99 |
| KTW | NAP | 1 | €59.99 |
| KTW | PFO | 1 | €57.99 |
| KTW | PUY | 3 | €42.99 |
| KTW | REG | 2 | €54.99 |
| KTW | SUF | 2 | €56.99 |
| KTW | TIA | 4 | €39.99 |
| KTW | TPS | 1 | €56.99 |
| KTW | TRF | 1 | €34.99 |
| KTW | TSF | 3 | €33.99 |
| KTW | VAR | 4 | €30.99 |
| KTW | ZAD | 3 | €37.99 |
| LBA | AGP | 5 | €45.99 |
| LBA | ALC | 15 | €35.99 |
| LBA | BRI | 3 | €55.99 |
| LBA | BTS | 1 | €57.99 |
| LBA | DUB | 22 | €24.99 |
| LBA | FAO | 4 | €43.99 |
| LBA | GDN | 3 | €45.99 |
| LBA | GRO | 13 | €29.99 |
| LBA | IBZ | 9 | €36.99 |
| LBA | LIG | 7 | €39.99 |
| LBA | OPO | 1 | €56.99 |
| LBA | PGF | 3 | €41.99 |
| LBA | PMI | 12 | €33.99 |
| LBA | POZ | 1 | €52.87 |
| LBA | REU | 9 | €43.99 |
| LBA | RIX | 2 | €38.99 |
| LBA | TFS | 2 | €57.99 |
| LBA | TIA | 1 | €53.99 |
| LBA | WAW | 3 | €44.99 |
| LBA | WRO | 5 | €38.99 |
| LBA | ZAD | 8 | €38.99 |
| LBC | AGP | 5 | €42.99 |
| LBC | PMI | 4 | €52.99 |
| LBC | STN | 9 | €37.99 |

## Example complete routes

- R10121 · 2027-07-03 – 2027-07-12 · €131.96 · BTS → Leeds → Alicante → Milan (Malpensa) → BUD
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 LBA → ALC €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 ALC → MXP €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ALC&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-12 MXP → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10122 · 2027-07-03 – 2027-07-12 · €135.96 · BTS → Leeds → Alicante → Milan (Malpensa) → VIE
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 LBA → ALC €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 ALC → MXP €28.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ALC&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-12 BGY → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10123 · 2027-07-03 – 2027-07-13 · €145.96 · BTS → Leeds → Alicante → Milan (Malpensa) → BTS
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 LBA → ALC €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-10 ALC → MXP €43.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ALC&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-13 MXP → BTS €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10124 · 2027-07-03 – 2027-07-13 · €147.49 · BTS → Leeds → Palma de Mallorca → Bergamo / Milan → BTS
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 LBA → PMI €51.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 PMI → BGY €29.52 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/PMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-13 MXP → BTS €29.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10125 · 2027-07-03 – 2027-07-12 · €148.02 · BTS → Leeds → Ibiza → Bergamo / Milan → BUD
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-05 LBA → IBZ €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 IBZ → BGY €38.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-12 MXP → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10126 · 2027-07-10 – 2027-07-14 · €148.21 · BTS → Leeds → Zadar → BTS
  - 2027-07-10 BTS → LBA €56.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-12 LBA → ZAD €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-14 ZAD → BTS €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=ZAD&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-14&currency=EUR&language=en&limit=100))

- R10127 · 2027-07-04 – 2027-07-11 · €148.28 · BUD → Gdańsk → Leeds → Zadar → BUD
  - 2027-07-04 BUD → GDN €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/GDN/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 GDN → LBA €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=GDN&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 LBA → ZAD €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-11 ZAD → BUD €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/ZAD/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10128 · 2027-07-03 – 2027-07-12 · €148.49 · BTS → Leeds → Palma de Mallorca → Bergamo / Milan → BUD
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 LBA → PMI €51.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 PMI → BGY €29.52 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/PMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-12 MXP → BUD €30.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10129 · 2027-07-03 – 2027-07-11 · €149.96 · BTS → Leeds → Palma de Mallorca → Rome (Fiumicino) → VIE
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 LBA → PMI €51.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 PMI → FCO €33.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/PMI/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10130 · 2027-07-03 – 2027-07-12 · €152.02 · BTS → Leeds → Ibiza → Bergamo / Milan → VIE
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-05 LBA → IBZ €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 IBZ → BGY €38.05 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-12 BGY → VIE €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10131 · 2027-07-10 – 2027-07-15 · €152.21 · BTS → Leeds → Bari → BUD
  - 2027-07-10 BTS → LBA €56.23 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=100))
  - 2027-07-13 LBA → BRI €55.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-15 BRI → BUD €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BRI/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R10132 · 2027-07-03 – 2027-07-11 · €152.42 · BTS → Leeds → Ibiza → Rome (Fiumicino) → VIE
  - 2027-07-03 BTS → LBA €35.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-05 LBA → IBZ €42.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=LBA&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-07 IBZ → FCO €45.45 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=IBZ&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))
  - 2027-07-11 FCO → VIE €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other source checks
- Ryanair LNZ → BRI: advertised_dated_direct; GBP 46; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/lnz/bri/linz-to-bari.html))
- Ryanair STN → SZG: independent_comparison_official_preserved; GBP 34; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/lond/szg/london-to-salzburg.html))
- Wizz Air DEB → LTN: proxy_source_only; GBP 22; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms. Operating brand Wizz Air UK. Source path uses a nearby destination/city proxy; no exact physical airport inference. ([source](https://www.skyscanner.net/routes/deb/32834008/debrecen-to-luton.html))
- Ryanair KSC → STN: independent_comparison_official_preserved; GBP 23; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/ksc/stn/kosice-to-london-stansted.html))
- Wizz Air DEB → IST: independent_comparison_official_preserved; GBP 44; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/deb/ist/debrecen-to-istanbul.html))
- Wizz Air DEB → IST: independent_comparison_official_preserved; GBP 35; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/deb/ista/debrecen-to-istanbul.html))
- Wizz Air KSC → FCO: independent_comparison_official_preserved; GBP 26; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms. Operating brand Wizz Air Malta. Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/ksc/fco/kosice-to-rome-fiumicino.html))
- Ryanair KSC → STN: independent_comparison_official_preserved; GBP 24; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/ksc/lond/kosice-to-london.html))
- Wizz Air KSC → BCN: independent_comparison_official_preserved; GBP 38; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/ksc/bcn/kosice-to-barcelona.html))
- Ryanair STN → OSR: independent_comparison_official_preserved; GBP 46; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/lond/osr/london-to-ostrava.html))
- Wizz Air LTN → KSC: independent_comparison_official_preserved; GBP 31; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms. Operating brand Wizz Air UK. Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/lond/ksc/london-to-kosice.html))
- Ryanair LBC → STN: advertised_dated_direct; GBP 34; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/lbc/stn/hamburg-lubeck-to-london-stansted.html))
- Ryanair PAD → AGP: advertised_dated_direct; GBP 36; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/pad/agp/paderborn-to-malaga.html))
- Ryanair FKB → PMI: independent_comparison_official_preserved; GBP 33; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/fkb/pmi/karlsruhe-baden-baden-to-palma-majorca.html))
- Ryanair FKB → GRO: independent_comparison_official_preserved; GBP 40; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/fkb/gro/karlsruhe-baden-baden-to-girona.html))
- Ryanair FKB → TIA: independent_comparison_official_preserved; GBP 28; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/fkb/tia/karlsruhe-baden-baden-to-tirana.html))
- Wizz Air DTM → LTN: independent_comparison_official_preserved; GBP 22; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms. Operating brand Wizz Air UK. Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/dtm/ltn/dortmund-to-london-luton.html))
- Wizz Air DTM → WRO: independent_comparison_official_preserved; GBP 30; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/dtm/wro/dortmund-to-wroclaw-nicolaus-copernicus.html))
- Wizz Air DTM → WRO: independent_comparison_official_preserved; GBP 30; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/dtm/wro/dortmund-to-wroclaw-nicolaus-copernicus.html))
- Ryanair FKB → ZAG: independent_comparison_official_preserved; GBP 23; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/fkb/zag/karlsruhe-baden-baden-to-zagreb.html))
- Wizz Air FKB → SKP: independent_comparison_official_preserved; GBP 33; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/fkb/skp/karlsruhe-baden-baden-to-skopje.html))
- Ryanair LNZ → BRI: advertised_dated_direct; GBP 30; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/lnz/bri/linz-to-bari.html))
- Ryanair STN → LNZ: independent_comparison_official_preserved; GBP 35; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/lond/lnz/london-to-linz.html))
- Ryanair OSR → STN: advertised_dated_direct; GBP 40; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/osr/lond/ostrava-to-london.html))
- Ryanair BRQ → STN: independent_comparison_official_preserved; GBP 34; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/brq/lond/brno-turany-to-london.html))
- Wizz Air FMM → SOF: proxy_source_only; GBP 19; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Source path uses a nearby destination/city proxy; no exact physical airport inference. ([source](https://www.skyscanner.net/routes/fmm/33386012/memmingen-allgau-to-bansko.html))
- Wizz Air FMM → SKP: independent_comparison_official_preserved; GBP 21; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/fmm/skp/memmingen-allgau-to-skopje.html))
- Ryanair FMO → AGP: proxy_source_only; GBP 42; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Source path uses a nearby destination/city proxy; no exact physical airport inference. ([source](https://www.skyscanner.net/routes/fmo/29478374/munster-osnabruck-to-marbella.html))
- Wizz Air FDH → SJJ: advertised_dated_direct; GBP 39; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/fdh/sjj/friedrichshafen-to-sarajevo-international.html))
- Ryanair FMO → PMI: proxy_source_only; GBP 27; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Source path uses a nearby destination/city proxy; no exact physical airport inference. ([source](https://www.skyscanner.net/routes/fmo/29480887/munster-osnabruck-to-playa-de-palma.html))
- Wizz Air SKP → FDH: independent_comparison_official_preserved; GBP 27; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  Existing official calendar or selected-price/time evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/skp/fdh/skopje-to-friedrichshafen.html))
- Eurowings PMI → FMO: no_qualifying_exact_date; Official dated calendar only Jan/Feb shown; July €64.99 August €104.99 monthly minimum; not qualifying. ([source](https://www.eurowings.com/en/booking/offers/flights-from/ES/PMI/to/DE/FMO.html))
- Eurowings FMO → *: no_qualifying_exact_date; Official regional airport minima mostly >=€60 for Austrian cities except VIE. FMO origin €54.99 summary not qualifying without destination. ([source](https://www.eurowings.com/en/booking/offers/low-cost-flights/2027-8.html))
- Eurowings LEJ → PMI: no_qualifying_exact_date; July Aug not exact under-cap fares in viewed evidence; no import. ([source](https://www.eurowings.com/en/booking/offers/flights-from/DE/LEJ/to/ES/PMI.html))

## Independently advertised fare candidates
- LNZ → BRI · 2027-08-08 · EUR estimate 55.22 · GBP 46; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/lnz/bri/linz-to-bari.html))
- LBC → STN · 2027-08-29 · EUR estimate 40.82 · GBP 34; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/lbc/stn/hamburg-lubeck-to-london-stansted.html))
- PAD → AGP · 2027-08-23 · EUR estimate 43.22 · GBP 36; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/pad/agp/paderborn-to-malaga.html))
- LNZ → BRI · 2027-07-08 · EUR estimate 36.01 · GBP 30; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/lnz/bri/linz-to-bari.html))
- OSR → STN · 2027-07-14 · EUR estimate 48.02 · GBP 40; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/osr/lond/ostrava-to-london.html))
- FDH → SJJ · 2027-08-29 · EUR estimate 46.82 · GBP 39; converted at ECB 0.833 GBP/EUR, 2026-12-31. recent advertised independent direct one-way per passenger; not selected availability; Ryanair or Wizz Air: 40×30×20 cm free personal item; reconfirm fare terms.  ([source](https://www.skyscanner.net/routes/fdh/sjj/friedrichshafen-to-sarajevo-international.html))

Queue: 301 airport codes; 3359 open origin windows and 6768 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
