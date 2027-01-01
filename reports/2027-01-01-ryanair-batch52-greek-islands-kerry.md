# Flight coverage audit — 2027-01-01-ryanair-batch52-greek-islands-kerry

Completed 76 origin windows and 0 directed pair-months; 0 incomplete pagination windows; 0 blocked requests. 168 dated qualifying fare observations, 145 previously absent fare keys, 80 new complete routes. 0 new physical airport records.

New airports: none

| Origin | Destination | priced dates/observations under €60 | minimum |
|---|---|---:|---:|
| JSI | BGY | 10 | €36.99 |
| JSI | BRI | 7 | €46.99 |
| JSI | FCO | 7 | €38.99 |
| JSI | OTP | 2 | €53.99 |
| JSI | PSA | 5 | €49.99 |
| JTR | ATH | 22 | €40.67 |
| JTR | BGY | 7 | €45.99 |
| JTR | BRI | 5 | €49.99 |
| JTR | FCO | 12 | €47.99 |
| JTR | MXP | 3 | €41.99 |
| JTR | NAP | 5 | €36.99 |
| JTR | VIE | 2 | €52.99 |
| KGS | BGY | 13 | €30.99 |
| KGS | BLQ | 3 | €50.99 |
| KGS | BRI | 9 | €42.99 |
| KGS | FCO | 3 | €52.99 |
| KGS | MXP | 11 | €27.99 |
| KGS | PSA | 6 | €39.99 |
| KGS | VIE | 2 | €57.99 |
| KGS | ZAG | 3 | €53.99 |
| KIR | DUB | 8 | €28.99 |
| KIR | HHN | 2 | €54.99 |
| KIR | LTN | 8 | €27.99 |
| KIR | MAN | 6 | €27.99 |
| KIR | STN | 7 | €27.99 |

## Example complete routes

- R9961 · 2027-07-03 – 2027-07-08 · €141.97 · BUD → Rome (Ciampino) → Santorini → VIE
  - 2027-07-03 BUD → CIA €39.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BUD/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 FCO → JTR €48.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 JTR → VIE €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=JTR&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))

- R9962 · 2027-07-04 – 2027-07-08 · €142.90 · BTS → Rome (Ciampino) → Santorini → VIE
  - 2027-07-04 BTS → CIA €40.92 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 FCO → JTR €48.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 JTR → VIE €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=JTR&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))

- R9963 · 2027-07-16 – 2027-07-26 · €144.96 · BTS → Bari → Kos → Milan (Malpensa) → BTS
  - 2027-07-16 BTS → BRI €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=100))
  - 2027-07-19 BRI → KGS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BRI&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-21 KGS → MXP €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-26 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9964 · 2027-07-02 – 2027-07-09 · €144.97 · BUD → Milan (Malpensa) → Kos → VIE
  - 2027-07-02 BUD → MXP €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-01&outboundDepartureDateTo=2027-07-03&currency=EUR&language=en&limit=100))
  - 2027-07-06 BGY → KGS €51.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-09 KGS → VIE €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))

- R9965 · 2027-07-16 – 2027-07-24 · €146.96 · BTS → Bari → Kos → Milan (Malpensa) → VIE
  - 2027-07-16 BTS → BRI €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=100))
  - 2027-07-19 BRI → KGS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BRI&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-21 KGS → MXP €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-24 BGY → VIE €40.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9966 · 2027-07-02 – 2027-07-08 · €149.77 · VIE → Rome (Fiumicino) → Santorini → VIE
  - 2027-07-02 VIE → FCO €47.79 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/FCO/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 FCO → JTR €48.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=FCO&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-08 JTR → VIE €52.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=JTR&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))

- R9967 · 2027-08-05 – 2027-08-10 · €152.48 · BTS → Skiathos → Bergamo / Milan → BTS
  - 2027-08-05 BTS → JSI €56.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-08-04&outboundDepartureDateTo=2027-08-06&currency=EUR&language=en&limit=100))
  - 2027-08-07 JSI → BGY €56.50 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=JSI&outboundDepartureDateFrom=2027-08-07&outboundDepartureDateTo=2027-08-09&currency=EUR&language=en&limit=200))
  - 2027-08-10 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-08-01&currency=EUR))

- R9968 · 2027-07-16 – 2027-07-25 · €152.91 · BTS → Bari → Kos → Milan (Malpensa) → BUD
  - 2027-07-16 BTS → BRI €37.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BTS&outboundDepartureDateFrom=2027-07-16&outboundDepartureDateTo=2027-07-18&currency=EUR&language=en&limit=100))
  - 2027-07-19 BRI → KGS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BRI&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-21 KGS → MXP €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-25 MXP → BUD €46.94 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9969 · 2027-07-02 – 2027-07-09 · €156.71 · BTS → Milan (Malpensa) → Kos → VIE
  - 2027-07-02 BTS → MXP €46.73 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-06 BGY → KGS €51.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BGY&outboundDepartureDateFrom=2027-07-04&outboundDepartureDateTo=2027-07-06&currency=EUR&language=en&limit=200))
  - 2027-07-09 KGS → VIE €57.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=200))

- R9970 · 2027-07-09 – 2027-07-17 · €156.96 · BUD → Bari → Kos → Milan (Malpensa) → VIE
  - 2027-07-09 BUD → BRI €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
  - 2027-07-12 BRI → KGS €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BRI&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-14 KGS → MXP €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-17 BGY → VIE €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9971 · 2027-07-16 – 2027-07-26 · €157.05 · VIE → Bari → Kos → Milan (Malpensa) → BTS
  - 2027-07-16 VIE → BRI €50.08 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BRI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))
  - 2027-07-19 BRI → KGS €34.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BRI&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-21 KGS → MXP €32.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-19&outboundDepartureDateTo=2027-07-21&currency=EUR&language=en&limit=200))
  - 2027-07-26 MXP → BTS €38.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

- R9972 · 2027-07-09 – 2027-07-19 · €157.28 · BUD → Bari → Kos → Milan (Malpensa) → BUD
  - 2027-07-09 BUD → BRI €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BUD&outboundDepartureDateFrom=2027-07-07&outboundDepartureDateTo=2027-07-09&currency=EUR&language=en&limit=100))
  - 2027-07-12 BRI → KGS €47.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=BRI&outboundDepartureDateFrom=2027-07-10&outboundDepartureDateTo=2027-07-12&currency=EUR&language=en&limit=200))
  - 2027-07-14 KGS → MXP €27.99 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode=KGS&outboundDepartureDateFrom=2027-07-13&outboundDepartureDateTo=2027-07-15&currency=EUR&language=en&limit=200))
  - 2027-07-19 BGY → BUD €33.31 ([fare source](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR))

## Other source checks
- Wizz Air AES → GDN: independent_comparison_official_preserved; GBP 49; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/aes/gdn/aalesund-vigra-to-gdansk.html))
- Wizz Air AES → GDN: independent_comparison_official_preserved; GBP 22; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/aes/gdn/aalesund-vigra-to-gdansk.html))
- Wizz Air SVG → GDN: independent_comparison_official_preserved; GBP 23; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/svg/gdn/stavanger-to-gdansk.html))
- Wizz Air HAU → GDN: independent_comparison_official_preserved; GBP 28; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/hau/gdn/haugesund-to-gdansk.html))
- Wizz Air GDN → HAU: independent_comparison_official_preserved; EUR 52. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/gdn/hau/gdansk-naar-haugesund.html))
- Wizz Air GDN → SVG: independent_comparison_official_preserved; EUR 40. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/gdn/svg/gdansk-naar-stavanger.html))
- Wizz Air GDN → SVG: independent_comparison_official_preserved; EUR 39. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/gdn/svg/gdansk-naar-stavanger.html))
- Wizz Air TKU → GDN: independent_comparison_official_preserved; EUR 56. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/tku/gdn/turku-naar-gdansk.html))
- Wizz Air TKU → GDN: independent_comparison_official_preserved; EUR 20. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/tku/gdn/turku-naar-gdansk.html))
- Wizz Air BGO → GDN: independent_comparison_official_preserved; EUR 42. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/bgo/gdn/bergen-naar-gdansk.html))
- Wizz Air BGO → GDN: independent_comparison_official_preserved; EUR 22. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/bgo/gdn/bergen-naar-gdansk.html))
- Wizz Air BLL → GDN: independent_comparison_official_preserved; EUR 16. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg.  Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/bll/gdn/billund-naar-gdansk.html))
- Wizz Air PLQ → OSL: independent_comparison_official_preserved; GBP 17; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg. Palanga–Oslo direct service corroborated by Lithuanian Airports; OSL Gardermoen direct route, not TRF. Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/plq/oslo/palanga-international-to-oslo.html))
- Wizz Air PLQ → OSL: independent_comparison_official_preserved; GBP 21; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg. Palanga–Oslo direct service corroborated by Lithuanian Airports; OSL Gardermoen direct route, not TRF. Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/plq/oslo/palanga-international-to-oslo.html))
- Wizz Air OSL → PLQ: independent_comparison_official_preserved; GBP 16; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg. Palanga–Oslo direct service corroborated by Lithuanian Airports; OSL Gardermoen direct route, not TRF. Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/osl/plq/oslo-gardermoen-to-palanga-international.html))
- Wizz Air OSL → PLQ: independent_comparison_official_preserved; GBP 25; converted at ECB 0.833 GBP/EUR, 2026-12-31. Market one-way direct price per passenger; not selected checkout. 40×30×20 cm free cabin backpack up to 10 kg. Palanga–Oslo direct service corroborated by Lithuanian Airports; OSL Gardermoen direct route, not TRF. Existing official regular one-adult calendar evidence retained; independent price archived here only. ([source](https://www.skyscanner.net/routes/osl/plq/oslo-gardermoen-to-palanga-international.html))
- Norwegian TRD → RIX: advertised_dated_direct; EUR 49. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm underseat bag up to 10 kg.  ([source](https://www.skyscanner.net/be/nl-nl/eur/vluchten-van/trd/goedkope-vluchten-van-trondheim-luchthaven.html))
- Norwegian TRD → ALC: advertised_dated_direct; EUR 53. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm underseat bag up to 10 kg.  ([source](https://www.skyscanner.net/be/nl-nl/eur/vluchten-van/trd/goedkope-vluchten-van-trondheim-luchthaven.html))
- Finnair HEL → OUL: bag_limited_source_only; 2027-07-30 GBP 48; Superlight free small bag 40×30×15 cm; larger cabin bag not included without upgrade or status; actual air service confirmed for Helsinki–Tampere, no summer selected checkout. ([source](https://www.skyscanner.net/routes/hel/oul/helsinki-vantaa-to-oulu.html))
- Finnair OUL → HEL: bag_limited_source_only; 2027-08-03 EUR 58; Superlight free small bag 40×30×15 cm; larger cabin bag not included without upgrade or status; actual air service confirmed for Helsinki–Tampere, no summer selected checkout. ([source](https://www.skyscanner.net/be/nl-nl/eur/routes/oul/hel/oulu-naar-helsinki-vantaa.html))
- Finnair HEL → TMP: bag_limited_source_only; 2027-08-21 GBP 42; Superlight free small bag 40×30×15 cm; larger cabin bag not included without upgrade or status; actual air service confirmed for Helsinki–Tampere, no summer selected checkout. ([source](https://www.skyscanner.net/routes/hel/tmp/helsinki-vantaa-to-tampere.html))
- Airport LPX → *: no_scheduled_commercial_service; No scheduled flights; festival charter possibilities not confirmed, no fare imported. ([source](https://liepaja-airport.lv/en/services/services/scheduled-flights/))

## Independently advertised fare candidates
- TRD → RIX · 2027-07-30 · EUR estimate 49.00 · EUR 49. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm underseat bag up to 10 kg.  ([source](https://www.skyscanner.net/be/nl-nl/eur/vluchten-van/trd/goedkope-vluchten-van-trondheim-luchthaven.html))
- TRD → ALC · 2027-08-07 · EUR estimate 53.00 · EUR 53. General market one adult economy, per passenger; not selected checkout. 40×30×20 cm underseat bag up to 10 kg.  ([source](https://www.skyscanner.net/be/nl-nl/eur/vluchten-van/trd/goedkope-vluchten-van-trondheim-luchthaven.html))

Queue: 301 airport codes; 3511 open origin windows and 6680 identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure.
