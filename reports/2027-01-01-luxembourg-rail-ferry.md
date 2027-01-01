# Luxemburg: Bahn & Fähren, Juli/August 2027

Stand: 1. Januar 2027. **79 neue Stations-/Hafenpunkte, 1.363 gerichtete Verbindungen, davon 1.085 echte kostenlose Bahnverbindungen, vier veröffentlichte positive Einzelpreisindikationen und 274 ohne Einzelpreis.** 48 Städte/Sehenswürdigkeiten (mit Stationsnähe als Luftlinienentfernung, nicht Gehstrecke) dokumentiert. Die Karte nutzt 1.359 direkte Bahnpaare aus 954 tatsächlichen Zugläufen des offiziellen GTFS-Abzugs vom 23. Dezember 2026, darunter 183 benachbarte Paare. 

**Wichtig: Dieser GTFS-Abzug endet am 2. Juli 2027.** Nur 1. und 2. Juli sind als tatsächliche Diensttage belegbar; späterer Sommerbetrieb ist weder widerlegt noch bestätigt. Die exakten beobachteten Zuglauf-Starttage bleiben als 62-Bit-Maske erhalten (nur Bits 0/1 belegt), nicht als Buchungsdatum oder sichere Abfahrtszeit. Der publizierte kostenlose Bahntarif ist eine allgemeine Fahrpreisregel, kein Beweis späterer konkreter Verbindungen. Keine automatisch erzeugte VIE/BTS/BUD-Rundreise auf fehlenden Sommerdaten. Reproduzierbar mit `tools/extract_luxembourg_gtfs.py` und dem datierten GTFS-ZIP.

## Kostenlose Bahn und grenzüberschreitende Tickets

- In Luxemburg sind Bus, Straßenbahn und Bahn in der **2. Klasse kostenlos**, grundsätzlich auch für Besucher. Inkludiert sind ausdrücklich tariflich eingeschlossene Grenzbahnhöfe Athus, Audun-le-Tiche, Volmerange-les-Mines. 1. Klasse und grenzüberschreitende Abschnitte außerhalb der dafür freigegebenen Bahnhöfe benötigen ein Ticket. 1.085 gerichtete Direktverbindungen mit €0 sind keine fehlenden Preise.
- Luxemburg→Metz ab €10 (publizierter SNCF-Einzelfahrpreis, konkreter Sommertermin offen); Luxemburg→Paris ab €39 (CFL TGV-Kontingent, 2. Klasse, Gare de l’Est). Keine Gegenrichtung ohne entsprechende Preisquelle behauptet.
- Trier Tagesrückfahrt ab €6,80 und Metz/Lorraine Tagesrückfahrt €17,80: Rückfahrtprodukte, nicht als halbe fiktive Einzelfahrkarte in den Graph übernommen.
- Flughafen Luxemburg LUX hat keinen Fernbahnhof: kostenlose direkte Tram und Busse 16/29 zum Bahnhof/Innenstadt, getrennte lokale Verbindung.

## Kleine Ziele, Bahnstrecken und Fähre

Luxemburg-Stadt (Altstadt, Pfaffenthal, Kirchberg), Clervaux, Troisvierges, Wiltz, Kautenbach, Ettelbruck, Diekirch, Mersch, Goebelsmühle, Colmar-Berg, Esch-sur-Alzette, Belval, Pétange, Differdange, Rumelange, Bettembourg, Wasserbillig und Grenzorte. Vianden, Echternach/Müllerthal, Beaufort, Larochette, Esch-sur-Sûre, Remich, Schengen und Mondorf benötigen Bus/Tram/Wanderung als lokale Anreise, keinen erfundenen Bahnhof.

Wasserbillig ↔ Oberbillig Fähre Sankta Maria II: **€1 je Einzelfahrt als Fußpassagier**, offizieller kommunaler Tarif (beide Richtungen). Wetter/Wartung und aktueller Sommerfahrplan prüfen; lokaler Mosel-Übergang, keine Übernachtungsrunde. Ober-Sûre Stausee Solarboot ist ein Ausflug, keine nachgewiesene Punkt-zu-Punkt-Fähre.

## Quellen

- [Offizieller GTFS-Katalog Luxembourg](https://data.public.lu/en/datasets/horaires-et-arrets-des-transport-publics-gtfs/), [GTFS 23.12.2026–02.07.2027](https://download.data.public.lu/resources/horaires-et-arrets-des-transport-publics-gtfs/20261224-060736/gtfs-20261223-20270702.zip), [CFL Fahrplanblätter](https://www.cfl.lu/en-gb/timetable/sheets).
- [Mobilitéit kostenloser ÖV](https://www.mobiliteit.lu/en/fares-and-practical-information/free-public-transport-and-fares/), [grenzüberschreitende Tickets](https://www.mobiliteit.lu/en/fares-and-practical-information/cross-border-tickets/), [Metz SNCF](https://www.sncf-connect.com/fr-lu/train/trajet/luxembourg/metz), [CFL Paris](https://groupe.cfl.lu/de-de/news/detail/paris-magique-en-tgv).
- [Gemeinde Oberbillig Fähre](https://www.oberbillig.de/seite/253451/f%C3%A4hre.html), [LUX Flughafen ÖV](https://www.lux-airport.lu/parking-transport/bus/), [TopTravelList](https://github.com/Persie0/TopTravelList/tree/main/countries/LU). Individuelle Quellen und genaue örtliche Details in JSON/Map.
