# Comprehensive fare refresh — 1 January 2027

Existing distinct dated fares: **1290**; **1195** repriced, **0** no current price returned, **95** not verified. Pair calendars: 464/478 existing pair-months successfully queried.
Compared to the last stored dated price: 194 lower, 184 higher and 817 unchanged (timing can differ).
New date-specific fares below €60: **8105**. New closed route variants: **3200**, including new stop cities: ATH, CAG, CGN, EIN, KSC, KTW, LONDON, MAD, MAN, NRN, OLB, ORK, OSLO, PARIS, PSA, SUF, TPS. Bounded graph search generated 16196 candidate routes; selected up to 3,200 variants for practical browsing. Not exhaustive.

All prices are observed regular fare snapshots; no booking or reserved seats. Warsaw reverse Wizz calendars returned PLN, not EUR; [local-currency observations](2027-01-01-wizz-local-currency.csv) are retained separately, excluded from current EUR totals. Wizz calendar arrival times can be open; exact flight/arrival must be verified before buying. Prior lists are historical, not current prices. The site defaults to newly checked prices, with historic/unverified and missing-price filters. Ground transfers, accommodation and meals extra. Remote-airport examples: Paris Beauvais, Warsaw Modlin, Oslo Torp, Düsseldorf Weeze and Milan Bergamo can take substantial extra time and money. UK travel requirements depend on passport/ETA; BUD return ground travel separate. Late arrivals and departures need accommodation and transfer planning.

## New cities and cheapest example loops

- ATH: R1952 2027-08-06 – 2027-08-13, BTS → ATH → Bergamo / Milan → BUD **€133.97**
- CAG: R1901 2027-08-06 – 2027-08-11, VIE → Cagliari → Rome (Ciampino) → BTS **€128.97** (times open)
- CGN: R1990 2027-07-27 – 2027-08-03, VIE → Cologne → Bergamo / Milan → BUD **€137.97**
- EIN: R2046 2027-07-28 – 2027-08-03, BTS → Eindhoven → Bergamo / Milan → BUD **€143.45**
- KSC: R1478 2027-07-07 – 2027-07-14, BTS → Košice → Rome (Fiumicino) → BTS **€82.97** (times open)
- KTW: R1867 2027-07-09 – 2027-07-16, VIE → Bergamo / Milan → Katowice → Treviso / Venice → VIE **€125.96**
- LONDON: R2103 2027-08-05 – 2027-08-13, BTS → London (Stansted) → Bergamo / Milan → BUD **€146.97**
- MAD: R1988 2027-07-21 – 2027-07-30, BTS → Milan (Malpensa) → Madrid → Venice → VIE **€137.96**
- MAN: R4213 2027-07-06 – 2027-07-23, VIE → Kraków → Oslo (Torp) → Manchester → Cork → Liverpool → Bergamo / Milan → VIE **€246.83**
- NRN: R2022 2027-07-01 – 2027-07-08, VIE → Milan (Malpensa) → Dusseldorf → Dubrovnik → VIE **€140.96**
- OLB: R2017 2027-08-10 – 2027-08-17, VIE → Olbia (SS) → Bologna → VIE **€140.78**
- ORK: R4213 2027-07-06 – 2027-07-23, VIE → Kraków → Oslo (Torp) → Manchester → Cork → Liverpool → Bergamo / Milan → VIE **€246.83**
- OSLO: R1981 2027-08-18 – 2027-08-24, BTS → Oslo → Kraków → VIE **€136.97** (times open)
- PARIS: R1705 2027-08-23 – 2027-08-30, BTS → Milan (Malpensa) → Paris (Beauvais) → BUD **€114.94**
- PSA: R1737 2027-08-17 – 2027-08-22, BTS → Pisa → Palermo → BTS **€117.57** (times open)
- SUF: R1889 2027-08-14 – 2027-08-19, BTS → Pisa → Lamezia Terme → BTS **€127.57** (times open)
- TPS: R2000 2027-08-12 – 2027-08-18, BTS → Trapani → Rome (Fiumicino) → BTS **€138.97** (times open)

## Cheapest fully timed new routes

### R1477 · 2027-07-07–2027-07-13 · €82.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → BTS
- 2027-07-07 BTS 10:10 → WMI 11:25 (2027-07-07), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-09 WMI 17:25 → MXP 19:30 (2027-07-09), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-13 MXP 21:40 → BTS 23:10 (2027-07-13), €29.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=MXP&destinationIata=BTS))

### R1486 · 2027-07-19–2027-07-23 · €83.97
BTS → Milan (Malpensa) → Zadar → BUD
- 2027-07-19 BTS 15:45 → MXP 17:20 (2027-07-19), €31.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-19&isReturn=false&originIata=BTS&destinationIata=MXP))
- 2027-07-21 BGY 17:00 → ZAD 18:10 (2027-07-21), €22.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/ZAD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-21&isReturn=false&originIata=BGY&destinationIata=ZAD))
- 2027-07-23 ZAD 07:35 → BUD 08:45 (2027-07-23), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/ZAD/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-23&isReturn=false&originIata=ZAD&destinationIata=BUD))

### R1487 · 2027-07-07–2027-07-12 · €83.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → BUD
- 2027-07-07 BTS 10:10 → WMI 11:25 (2027-07-07), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-09 WMI 17:25 → MXP 19:30 (2027-07-09), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-12 MXP 08:20 → BUD 10:00 (2027-07-12), €30.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-12&isReturn=false&originIata=MXP&destinationIata=BUD))

### R1492 · 2027-07-16–2027-07-23 · €84.97
BTS → Milan (Malpensa) → Zadar → BUD
- 2027-07-16 BTS 23:30 → MXP 01:05 (2027-07-17), €32.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-16&isReturn=false&originIata=BTS&destinationIata=MXP))
- 2027-07-21 BGY 17:00 → ZAD 18:10 (2027-07-21), €22.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/ZAD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-21&isReturn=false&originIata=BGY&destinationIata=ZAD))
- 2027-07-23 ZAD 07:35 → BUD 08:45 (2027-07-23), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/ZAD/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-23&isReturn=false&originIata=ZAD&destinationIata=BUD))

### R1493 · 2027-07-04–2027-07-08 · €84.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 14:10 → MXP 16:15 (2027-07-06), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-08 BGY 05:45 → VIE 07:10 (2027-07-08), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1494 · 2027-07-04–2027-07-09 · €84.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 14:10 → MXP 16:15 (2027-07-06), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-09 BGY 08:55 → VIE 10:20 (2027-07-09), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1495 · 2027-07-04–2027-07-09 · €84.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 14:10 → MXP 16:15 (2027-07-06), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-09 MXP 09:45 → VIE 11:15 (2027-07-09), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1496 · 2027-07-06–2027-07-12 · €84.97
BTS → Warsaw (Modlin) → Bergamo / Milan → BUD
- 2027-07-06 BTS 09:15 → WMI 10:30 (2027-07-06), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-08 WMI 21:55 → BGY 23:55 (2027-07-08), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-12 MXP 08:20 → BUD 10:00 (2027-07-12), €30.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-12&isReturn=false&originIata=MXP&destinationIata=BUD))

### R1500 · 2027-07-04–2027-07-09 · €85.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 22:15 → BGY 00:15 (2027-07-07), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-09 BGY 08:55 → VIE 10:20 (2027-07-09), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1501 · 2027-07-04–2027-07-09 · €85.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 22:15 → BGY 00:15 (2027-07-07), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-09 MXP 09:45 → VIE 11:15 (2027-07-09), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1502 · 2027-07-18–2027-07-23 · €85.97
VIE → Bergamo / Milan → Zadar → BUD
- 2027-07-18 VIE 06:10 → BGY 07:35 (2027-07-18), €33.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-18&isReturn=false&originIata=VIE&destinationIata=BGY))
- 2027-07-21 BGY 17:00 → ZAD 18:10 (2027-07-21), €22.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/ZAD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-21&isReturn=false&originIata=BGY&destinationIata=ZAD))
- 2027-07-23 ZAD 07:35 → BUD 08:45 (2027-07-23), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/ZAD/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-23&isReturn=false&originIata=ZAD&destinationIata=BUD))

### R1503 · 2027-07-01–2027-07-07 · €85.97
VIE → Milan (Malpensa) → Dubrovnik → VIE
- 2027-07-01 VIE 13:25 → MXP 14:55 (2027-07-01), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-01&isReturn=false&originIata=VIE&destinationIata=MXP))
- 2027-07-04 BGY 16:15 → DBV 17:45 (2027-07-04), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/DBV/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BGY&destinationIata=DBV))
- 2027-07-07 DBV 10:25 → VIE 11:50 (2027-07-07), €31.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DBV/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=DBV&destinationIata=VIE))

### R1524 · 2027-07-07–2027-07-12 · €87.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-07 BTS 10:10 → WMI 11:25 (2027-07-07), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-09 WMI 17:25 → MXP 19:30 (2027-07-09), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-12 BGY 07:55 → VIE 09:20 (2027-07-12), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-12&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1525 · 2027-07-07–2027-07-13 · €87.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-07 BTS 10:10 → WMI 11:25 (2027-07-07), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-09 WMI 17:25 → MXP 19:30 (2027-07-09), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-13 BGY 08:45 → VIE 10:10 (2027-07-13), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1536 · 2027-07-05–2027-07-13 · €88.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-05 BTS 22:05 → WMI 23:20 (2027-07-05), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-05&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-09 WMI 17:25 → MXP 19:30 (2027-07-09), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-13 MXP 13:55 → VIE 15:25 (2027-07-13), €35.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1537 · 2027-07-06–2027-07-12 · €88.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-06 BTS 09:15 → WMI 10:30 (2027-07-06), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-08 WMI 21:55 → BGY 23:55 (2027-07-08), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-12 BGY 07:55 → VIE 09:20 (2027-07-12), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-12&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1538 · 2027-07-06–2027-07-10 · €88.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-06 BTS 09:15 → WMI 10:30 (2027-07-06), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-08 WMI 21:55 → BGY 23:55 (2027-07-08), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-10 MXP 06:15 → VIE 07:45 (2027-07-10), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-10&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1539 · 2027-07-07–2027-07-13 · €88.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-07 BTS 10:10 → WMI 11:25 (2027-07-07), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-09 WMI 17:25 → MXP 19:30 (2027-07-09), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-09&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-13 MXP 13:55 → VIE 15:25 (2027-07-13), €35.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1570 · 2027-07-01–2027-07-08 · €90.47
VIE → Milan (Malpensa) → Naples → VIE
- 2027-07-01 VIE 13:25 → MXP 14:55 (2027-07-01), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/VIE/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-01&isReturn=false&originIata=VIE&destinationIata=MXP))
- 2027-07-05 MXP 20:30 → NAP 22:00 (2027-07-05), €27.49 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/NAP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-05&isReturn=false&originIata=MXP&destinationIata=NAP))
- 2027-07-08 NAP 21:15 → VIE 23:00 (2027-07-08), €33.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/NAP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=NAP&destinationIata=VIE))

### R1574 · 2027-07-04–2027-07-08 · €90.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 14:10 → MXP 16:15 (2027-07-06), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-08 MXP 11:30 → VIE 13:00 (2027-07-08), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1575 · 2027-07-04–2027-07-10 · €90.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 14:10 → MXP 16:15 (2027-07-06), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-10 MXP 06:15 → VIE 07:45 (2027-07-10), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-10&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1576 · 2027-07-08–2027-07-14 · €90.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-08 BTS 06:25 → WMI 07:40 (2027-07-08), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-10 WMI 18:55 → MXP 21:00 (2027-07-10), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-10&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-14 BGY 07:55 → VIE 09:20 (2027-07-14), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-14&isReturn=false&originIata=BGY&destinationIata=VIE))

### R1577 · 2027-07-13–2027-07-21 · €90.97
BTS → Warsaw (Modlin) → Bergamo / Milan → BTS
- 2027-07-13 BTS 09:15 → WMI 10:30 (2027-07-13), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-17 WMI 19:55 → BGY 21:55 (2027-07-17), €29.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-17&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-21 MXP 05:45 → BTS 07:15 (2027-07-21), €32.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/BTS/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-21&isReturn=false&originIata=MXP&destinationIata=BTS))

### R1585 · 2027-07-13–2027-07-19 · €91.29
BTS → Warsaw (Modlin) → Bergamo / Milan → BUD
- 2027-07-13 BTS 09:15 → WMI 10:30 (2027-07-13), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-17 WMI 19:55 → BGY 21:55 (2027-07-17), €29.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-17&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-19 BGY 06:15 → BUD 07:50 (2027-07-19), €33.31 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/BUD/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-19&isReturn=false&originIata=BGY&destinationIata=BUD))

### R1586 · 2027-07-06–2027-07-13 · €91.97
BTS → Milan (Malpensa) → Dubrovnik → VIE
- 2027-07-06 BTS 23:35 → MXP 01:10 (2027-07-07), €22.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=BTS&destinationIata=MXP))
- 2027-07-11 BGY 16:15 → DBV 17:45 (2027-07-11), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/DBV/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-11&isReturn=false&originIata=BGY&destinationIata=DBV))
- 2027-07-13 DBV 21:30 → VIE 22:55 (2027-07-13), €43.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/DBV/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=DBV&destinationIata=VIE))

### R1587 · 2027-07-04–2027-07-10 · €91.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-04 BTS 13:20 → WMI 14:35 (2027-07-04), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-04&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-06 WMI 22:15 → BGY 00:15 (2027-07-07), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-10 MXP 06:15 → VIE 07:45 (2027-07-10), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-10&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1588 · 2027-07-05–2027-07-10 · €91.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-05 BTS 22:05 → WMI 23:20 (2027-07-05), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-05&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-07 WMI 22:50 → BGY 00:50 (2027-07-08), €28.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-07&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-10 MXP 06:15 → VIE 07:45 (2027-07-10), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-10&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1589 · 2027-07-08–2027-07-13 · €91.97
BTS → Warsaw (Modlin) → Milan (Malpensa) → VIE
- 2027-07-08 BTS 06:25 → WMI 07:40 (2027-07-08), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-10 WMI 18:55 → MXP 21:00 (2027-07-10), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/MXP/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-10&isReturn=false&originIata=WMI&destinationIata=MXP))
- 2027-07-13 MXP 13:55 → VIE 15:25 (2027-07-13), €35.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/MXP/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=MXP&destinationIata=VIE))

### R1617 · 2027-07-06–2027-07-11 · €92.97
BTS → Warsaw (Modlin) → Rome (Ciampino) → VIE
- 2027-07-06 BTS 09:15 → WMI 10:30 (2027-07-06), €24.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-06&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-08 WMI 06:20 → CIA 08:35 (2027-07-08), €39.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/CIA/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-08&isReturn=false&originIata=WMI&destinationIata=CIA))
- 2027-07-11 FCO 09:00 → VIE 10:45 (2027-07-11), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/FCO/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-11&isReturn=false&originIata=FCO&destinationIata=VIE))

### R1618 · 2027-07-13–2027-07-21 · €92.97
BTS → Warsaw (Modlin) → Bergamo / Milan → VIE
- 2027-07-13 BTS 09:15 → WMI 10:30 (2027-07-13), €27.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BTS/WMI/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-13&isReturn=false&originIata=BTS&destinationIata=WMI))
- 2027-07-17 WMI 19:55 → BGY 21:55 (2027-07-17), €29.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/WMI/BGY/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-17&isReturn=false&originIata=WMI&destinationIata=BGY))
- 2027-07-21 BGY 16:00 → VIE 17:25 (2027-07-21), €34.99 ([fare](https://www.ryanair.com/api/farfnd/v4/oneWayFares/BGY/VIE/cheapestPerDay?outboundMonthOfDate=2027-07-01&currency=EUR); [booking](https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=2027-07-21&isReturn=false&originIata=BGY&destinationIata=VIE))

