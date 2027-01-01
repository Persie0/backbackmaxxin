# Schweiz: Bahn & Fähren, Juli/August 2027

Stand: 1. Januar 2027. Die Kartenansicht enthält **607 neue Bahnhof-/Hafenpunkte und 2.249 gerichtete Verbindungen (120 mit veröffentlichten Preisindikationen, 2.129 ohne Preis)**. Grundlage ist der offizielle landesweite GTFS-Fahrplan vom 19. Dezember 2026 (veröffentlicht am 21. Dezember); die zugrunde liegende Auswertung umfasst 5.172 benachbarte Bahnverbindungen, 4.498 direkte Verbindungen ausgewählter Haupt-/Ausflugsbahnhöfe, 663 benachbarte und 2.459 direkte Schiffsverbindungen sowie 2.302 Haltestellen. Für die Karte wurde das Netz touristisch kuratiert: vier kürzeste tatsächlich beobachtete Direktverbindungen je ausgewähltem Bahnhof, belegte Gegenrichtungen, Schweizer Grenzverbindungen und Schiffe; keine ausländischen Binnenverbindungen ohne direkten Bezug zur Schweiz. Die 68 katalogisierten Städte/Sehenswürdigkeiten enthalten zusätzlich den nächstgelegenen belegten Bahnhof/Hafen und Luftlinienentfernung (nicht Gehstrecke).

## Günstige Einzelfahrten (Erwachsene, 2. Klasse)

- Zürich Flughafen–Zürich: CHF 7,40 (~€8,04); Genève Aéroport–Genève: CHF 3 (~€3,26). Basel EuroAirport hat keinen eigenen Bahnhof.
- Interlaken Ost–Lauterbrunnen CHF 8,20 (~€8,90); Interlaken Ost–Grindelwald CHF 12,40 (~€13,47). Jungfraubahnen Sommer-Tarif 2027 (teilweise Umstieg); Mürren–Grütschalp Bahnstrecke separat von der Seilbahn.
- Luzern–Interlaken Ost CHF 36 (~€39,09); Luzern–Engelberg CHF 18,80 (~€20,41), Zentralbahn Standardticket; optionale Sitzplatzreservierungen extra.
- GoldenPass/MOB: Montreux–Gstaad CHF 29 (~€31,49), Montreux–Zweisimmen CHF 36 (~€39,09), Panoramareservierung optional ggf. zusätzlich.
- Horgen–Meilen CHF 2,50 (~€2,71) Fußpassagier; Corsier–Bellevue CHF 3 (~€3,26) Wochentage. Bodensee/Untersee: Lindau–Rorschach €19,20, Kreuzlingen–Konstanz CHF 7,20 (~€7,82), weitere offizielle Tarifpaare mit Sommerfahrplan; bestätigte aktuelle Einzelpreise, nicht ein 2027-Checkout.
- Internationale beworbene Einstiegspreise: Zürich→Wien CHF 43 (~€46,69), München CHF 37 (~€40,18), Mailand CHF 38 (~€41,26); Basel/Genf→Paris ab CHF 28 (~€30,41). Kontingent, konkrete Sommerfahrt und Preis offen.

## Ausflüge und Passangebote

- **SBB Spartageskarte ab CHF 52 (~€56,47) ohne Halbtax**, limitiertes Kontingent, gilt im GA-Geltungsbereich. Einmal pro Reisetag zählen, nicht je Kante. Z. B. Luzern–Vitznau per Schiff, Rigi Kulm und Arth-Goldau per Zahnradbahn; tatsächliche Gültigkeit/Sommerdatum prüfen. Der CHF 29 Tarif setzt Halbtax voraus. Jungfraujoch ist kein pauschal günstiges Reiseziel.
- CGN Lausanne–Évian CHF 46 und Lausanne–Thonon CHF 64 sind **Rückfahrtprodukte**, keine daraus abgeleiteten Einzelfahrpreise. Romanshorn–Friedrichshafen aktuell €14 bzw. CHF 12,80 Einzelfahrt, Tagesrückfahrt €24 bzw. CHF 23 separat; Fahrplan 2027 bestätigt, genauer Sommercheckout offen.
- Kleine und landschaftliche Ziele: Rheinfall (Neuhausen/Dachsen; Fußweg separat), Stein am Rhein, Gruyères/Broc, Lauterbrunnen/Wengen/Grindelwald, Blonay, Gstaad, Kandersteg, Mürren, Alp Grüm/Ospizio Bernina, Poschiavo, Zermatt/Gornergrat, Andermatt, Rigi, Bellinzona, Locarno, Lugano und viele weitere. Seilbahnen, Busse und Ersatzverkehr sind keine Bahn-/Fährverbindungen.

Keine automatisch konstruierte neue vollständige VIE/BTS/BUD-Rundreise war mit den vorhandenen datierten Fluganschlüssen kompatibel. Tarif- und Fahrplandaten bleiben als Indikationen und Netzkandidaten getrennt von gebuchten/verifizierten Einzelabfahrten. Die vollständige Extraktion ist mit `tools/extract_swiss_gtfs.py` aus dem offiziellen ZIP reproduzierbar.

## Quellen

- [Open Data Mobilität Schweiz (SKI/SBB), Fahrplan 2027](https://data.opentransportdata.swiss/en/dataset/timetable-2027-gtfs2020), [Nutzungsbedingungen](https://opentransportdata.swiss/en/terms-of-use/) — datierter Recherche-Snapshot, kein aktueller GTFS-Dienst. Laufende Aktualisierung nach Quellfrequenz wäre für eine Live-Datenbank nötig.
- [Jungfraubahnen Fahrpreise 2027](https://dam.media.jungfrau.ch/image/upload/v1796629497/Jungfraubahnen_Fahrpreise_Preisliste_2027.pdf), [SBB Spartageskarte](https://www.sbb.ch/en/offers/saver-day-pass), [CGN](https://www.cgn.ch/en/horaires-billets), [Bodensee Schiffe Fahrplan 2027](https://www.bodensee-schiffe.ch/wp-content/uploads/2026/11/VSU_Fahrplan-2027-Web.pdf), [Zürichsee-Fähre](https://www.faehre.ch/en/shop/tickets/pedestrian).
- [EZB Umrechnung 31.12.2026](https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2026/12/20261231.pdf): EUR 1 = CHF 0,9209. In der Karte stehen konkrete Quellen an den Verbindungen.
