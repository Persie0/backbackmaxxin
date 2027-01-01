# Belgien: Bahn & Fähren, Juli/August 2027

Stand 1. Januar 2027. Belgien wird zusätzlich zum aktuellen Flugnetz als Bahn- und Fähr-Transitland recherchiert. **Brüssel bleibt ausgeschlossen als Übernachtungs- und Sightseeing-Ziel** (bereits besucht). Die Karte erhält 576 neue Stations-/Hafenpunkte und 1.823 gerichtete Verbindungen, davon 31 mit veröffentlichten Preisindikationen und 1.792 ohne Einzelpreis. Die 87 landschaftlichen/kulturellen Katalogeinträge (18 Städte und 69 Sehenswürdigkeiten) bleiben als Recherche-Referenz einschließlich Brüssel-Transitmarkierung erhalten; die Koordinaten zeigen Sehenswürdigkeiten, nicht automatisch Bahnhof oder Eingang.

## Tatsächliches Streckennetz

- SNCB/NMBS offizieller GTFS-Datensatz vom 31.12.2026 (bis 30.09.2027), geprüft anhand Juli-/August-Servicekalender und Ausnahmen: alle 1.554 gerichteten benachbarten Bahnverbindungen plus 200 ausgewählte direkte wichtige Bahnverbindungen (898 direkte Hauptbahnhofspaare in der vollständigen Extraktion). Die 556 tatsächlichen Bahn-Haltestellen des Datensatzes sind Grundlage der Recherche.
- Sehenswerte Stationen u. a. Brügge, Gent, Antwerpen, Leuven, Mechelen, Lier, Diest, Hasselt, Tongeren, Namur, Dinant, Yvoir, Huy, Liège, Spa, Coo, Trois-Ponts, Vielsalm, Durbuy via Barvaux, Rochefort via Jemelle, Bouillon via Libramont/Bus, Tournai, Mons, Ath, Oudenaarde, Ostende, Knokke, Blankenberge, De Panne. Orte ohne direkten Bahnanschluss benötigen einen separaten Fuß-/Busweg.
- Internationale Korridore Antwerpen–Breda–Rotterdam, Liège–Maastricht, Aachen, Luxemburg, Lille und Paris: einige Betreiberverbindungen nicht im Sommer-GTFS als konkrete Fahrt nachweisbar; solche Kandidaten bleiben ausdrücklich offen.
- Flughafen Charleroi hat keinen Bahnhof; TEC A1 nach Charleroi-Central separat. Flughafen Brüssel-Zaventem hat Bahnhof; 2026-Zuschlag €7,10, Sommer 2027 noch nicht verifiziert. Brüssel-Midi als reiner Umstiegspunkt.

## Preise und Fährverbindungen

- [NS International Antwerpen–Breda](https://www.nsinternational.com/en/train/antwerp-breda) ab €6, Antwerpen–Rotterdam ab €15, jeweilige Gegenrichtung ebenfalls beworben. [Eurostar Antwerpen–Paris](https://www.eurostar.com/be-nl/trein/antwerpen-parijs) ab €35; Brüssel–Paris ab €29 und Brüssel–London ab £39 (~€46,82), nur Transit. Kontingent, genaue Sommerabfahrt, Preise und Grenzformalitäten prüfen; kein ausgewählter Juli-/August-Checkout.
- SNCB Inlandstarife ändern sich zum 1. Februar 2027 (+4,06%); keine alten Einzelpreise als Sommerpreis ausgegeben. Train+ ab €6/Monat für Erwachsene (26–64), €4 für junge/ältere Reisende; unter Bedingungen maximal €15 bzw. €6,50 pro Fahrt, kein eigener Einzelfahrschein. Flughafen-/Auslandszuschläge separat.
- 19 MDK-Fährstellen: beide Ufer mit behördlichen Hafenkoordinaten, 18 explizit kostenlose gerichtete Verbindungen, 20 ohne bestätigten Einzelpreis. Beispiele Nieuwpoort, Ostende, Langerbrugge, Terdonk, Bazel–Hemiksem, Kruibeke–Hoboken, Sint-Anna–Steenplein, Mariekerke und Sint-Amands. Wetter/Öffnungszeiten prüfen; keine Übernachtungsziele aus zwei Ufern konstruieren.
- DeWaterbus: aktuelle veröffentlichte Einzelfahrt €5 für Antwerpen Steenplein–Kruibeke/Hemiksem (sechs gerichtete Verbindungen). €2 ist Rückfahrtprodukt; öffentliche kostenlose MDK-Fähre und kostenpflichtiger Wasserbus sind getrennt. 
- Kusttram De Panne–Knokke: €3 für 60-Minuten-Einzelticket, €9 Tageskarte bzw. €18 drei Tage; als separate Straßenbahn-Ausflugsoption statt Fernbahn/-fähre. Museumsbahn Mariembourg–Treignes €19 Rückfahrt, kein halbierter fiktiver Einzelfahrpreis, konkreten Sommerbetrieb prüfen.

Keine automatisch erzeugte VIE/BTS/BUD-Rundreise auf unbestätigten belgischen Sommerpreisen. Die vollständige Quellenextraktion ist mit `tools/extract_belgium_gtfs.py` reproduzierbar.

## Quellen

- [SNCB offizieller GTFS-Feed](https://opendata-discovery-gtfs-static.api.production.belgianmobility.io/api/gtfs/feed/nmbssncb/static); datierter Recherche-Snapshot, kein Live-Fahrplan.
- [SNCB Tarifänderung Februar 2027](https://press.sncb.be/adaptation-des-tarifs-au-1er-fevrier-2027); [internationale Regionalzüge](https://www.b-europe.com/EN/Trains/Regional-Trains).
- [Agentschap MDK Fährdienste](https://www.agentschapmdk.be/nl/veerdiensten), [DeWaterbus Tarife](https://jobs.dewaterbus.be/wp-content/uploads/2026/09/DEWATERBUS_nieuwe_tarieven_202610.pdf), [De Lijn Tarife](https://www.delijn.be/en/content/vervoerbewijzen/tarieven/), [Three Valleys Steam Railway](https://cfv3v.eu/en/access-to-the-3-valleys-steam-railway/).
- [TopTravelList Belgien](https://github.com/Persie0/TopTravelList/tree/main/countries/BE); weitere Bahn-/Fährstationen und Einzelfallquellen im Datenbestand.
