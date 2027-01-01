# Rumänien: Bahn & Fähren, Juli/August 2027

Stand: 1. Januar 2027. **189 neue Bahnhofspunkte, 1.840 gerichtete Bahnverbindungen (14 veröffentlichte Preisindikationen, 1.826 ohne Einzelpreis)**. Datiertes Community-GTFS vom 25. Dezember 2026 (offizielle Informatică Feroviară-Daten, konvertiert durch Jonah Brüchert, OSM). Geprüft: 4.547 tatsächlich benachbarte Bahnverbindungen, 2.177 ursprüngliche bzw. 2.987 nach Erweiterung direkt verbundene Haupt-/Ausflugsbahnhofs-Paare und 1.628 Quellenbahnhöfe. Die Karte enthält eine landesweite touristisch kuratierte Auswahl (1.700 direkte Stadtpaare plus 130 zusätzliche echte Nebenstrecken-/Ausflugsabschnitte; Tarif- und sonstige Belege gesondert). 

1.830 Verbindungen haben eine exakte GTFS-Diensttage-Bitmaske. Sie bezieht sich auf den **Zuglauf-Starttag**, nicht zwingend auf den Einstiegstag an Zwischenstationen nach Mitternacht. Repräsentative Abfahrts-/Ankunftsbeispiele und ggf. Tagesoffset separat; keine automatisch zugeordneten Buchungszeiten oder Tagespreise. Die reproduzierbare Extraktion steht in `tools/extract_romania_gtfs.py` (Option `--extended` für die erweiterte Auswahl). Ingenieurarbeiten/Fahrplanwechsel bleiben zu prüfen.

## Veröffentlichtes Preisniveau (Erwachsene)

- Bukarest Nord ↔ Flughafen Henri Coandă: RON 7 (~€1,31), Kauf beim Schaffner RON 14; Flughafenbahnhof als lokaler Transfer getrennt vom Stadtziel. 
- Oravița ↔ Anina: RON 39,50 (~€7,38), Sitzplatz inklusive, historische Gebirgsbahn mit belegtem Sommerfahrplan; keine Übernachtungsrunde aus dem Tagesausflug konstruiert.
- MÁV beworbene **Richtungs-Einstiegspreise ab Budapest**: Arad €14,30, Timișoara/Satu Mare €17,40, Cluj-Napoca €23,60, Sibiu €28,80, Brașov €31,40, Miercurea Ciuc €32,10, Bukarest €36,30. Ggf. Umstieg; individuelle Sommerfahrt, Kontingent, Gegenrichtung und genauer Tarif offen.
- Bukarest ↔ Chișinău: CFR SMART Prietenia €31 im Vierbett-Schlafabteil, begrenztes Kontingent; Sommertermin separat prüfen, Nachtzug nicht als Tagesverbindung.
- CFR 2027 Tariftabellen für Regio/Interregio/Intercity sind in der JSON-Recherche dokumentiert; Zuschläge/Sitzreservierung RON 5 bzw. 7 beachten. Kein aus GTFS-Entfernung geschätzter Einzelfahrpreis. EZB 31.12.2026: EUR 1 = RON 5,349.

## Sehenswerte kleinere Stationen und Ausflüge

Sinaia, Bușteni, Predeal, Sighișoara, Rupea, Mediaș, Sibiu, Alba Iulia, Oravița–Anina, Arad, Băile Herculane, Orșova, Târgu Jiu, Piatra Neamț, Bicaz, Gura Humorului, Vatra Dornei, Vișeu de Jos, Sighetu Marmației, Constanța, Eforie, Mangalia, Tulcea Oraș und viele weitere. Alle 20 TopTravelList-Ziele geprüft: 17 direkt mit Bahn erreichbar, Viscri, Rimetea und Hunedoara benötigen Straßenanschluss. 27 Referenzeinträge in der Recherche. 

Mocănița Maramureș Vișeu de Sus–Paltin RON 136 (~€25,43) ist ein Rückfahr-/Tagesausflug (separater Straßenweg ab nationalem Bahnhof Vișeu de Jos), nicht ein halbierter Einzelfahrpreis. Donaudelta ab Tulcea Oraș mit lokalem Transfer zum Hafen; 17 Fährkandidaten (u. a. Tulcea–Sulina) dokumentiert, **keine aktivierte Fährverbindung** ohne bestätigten Sommerbetrieb/Preis. Navrom-Delta 2026-Preise historisch; Ruse-Brücke/Bulgarien Streckenvariante gesondert abklären. Ungheni Bahnhof (ID 936) liegt in Moldau, nicht Rumänien.

Keine neu automatisch erzeugte komplette VIE/BTS/BUD-Rundreise auf unbestätigten Zugtickets. Alle Preisangaben und Verbindungen sind als undatierte Indikationen/Recherchebelege erkennbar.

## Quellen

- [Offizielle rumänische Datenorganisation](https://data.gov.ro/organization/sc-informatica-feroviara-sa), [Community-GTFS](https://jbb.ghsq.de/gtfs/ro-railway.gtfs.zip) (datiertes Material), [Mersul Trenurilor offizieller Fahrplan](https://mersultrenurilor.infofer.ro/), [TopTravelList](https://github.com/Persie0/TopTravelList/tree/main/countries/RO).
- [CFR Oravița–Anina](https://www.cfrcalatori.ro/en/single-tariff-rate-section-route-oravita-anina/), [CFR Flughafenbahn](https://www.cfrcalatori.ro/en/bucuresti-nord-railway-station-henri-coanda-airport/), [Regio Tarif 13.12.2026](https://www.cfrcalatori.ro/wp-content/uploads/2026/12/Transport-fares-Regio-trains-13.12.2026.pdf), [Sitzplatzreservierung](https://www.cfrcalatori.ro/wp-content/uploads/2026/12/Seat-reservation-ticket-tariffs-13.12.2026.pdf).
- [MÁV Ausland](https://www.mavcsoport.hu/mav-szemelyszallitas/nemzetkozi-utazas), [Mocănița](https://mocanita-maramures.com/en/timetable-and-tickets), [Navrom Delta](https://www.navromdelta.ro/en/schedule-prices/), [EZB Umrechnung](https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2026/12/20261231.pdf). Individuelle Quellen und Tarifdetails in JSON/Map.
