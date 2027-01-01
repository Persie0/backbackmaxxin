# Bulgarien: Bahn & Fähren, Juli/August 2027

Stand: 1. Januar 2027. **496 neue Stationspunkte, 2.562 gerichtete Bahnverbindungen (17 veröffentlichte Einzelfahrpreis-Indikationen, 2.545 ohne Einzelfahrpreis)**. Datiertes Community-GTFS der BDZ (aus nationalen Fahrplandaten): 1.337 benachbarte und 1.357 direkte Haupt-/Ausflugsbahnhofs-Paare, 2.562 eindeutige Richtungsverbindungen nach Zusammenführung, 499 Quellenbahnhöfe. 18 Städte und 48 Sehenswürdigkeiten gesondert dokumentiert. Die 5 Städte ohne bestätigten gleichnamigen Bahnhof (u.a. Belogradchik, Balchik, Melnik, Nessebar und Sozopol) erhalten keine erfundene Bahnverbindung. 

Alle 2.562 Verbindungen bewahren die GTFS-Diensttage als 62-Bit-Maske ab 1. Juli 2027. Diese belegt den **Zuglauf-Starttag**, nicht zwingend den Einstiegstag an späteren Zwischenstationen nach Mitternacht. Repräsentative Abfahrt/Ankunft und ggf. Tagesoffset separat, keine garantierte einzelne Sommerfahrt oder Preis/Abfahrtszeit. Golenți Bahnhof ist in Rumänien, Kapıkule in der Türkei. Datensatzomfang reproduzierbar mit `tools/extract_bulgaria_gtfs.py`.

## Bahnpreise und Tarifgrenzen

- Die 17 belegten gerichteten örtlichen BDZ-Einzelfahrten der Tabelle 1 kosten regulär €0,82 in der 2. Klasse unter Tarifbedingungen, z.B. Sofia–Bankya, Plovdiv–Filipovo, Burgas–Vladimir Pavlov, Pleven–Pleven Zapad, Dobrich–Dobrich Sever. Nur tatsächlich im Quellenfahrplan passende Richtung eingetragen; sieben weitere Tarifrichtungen fehlen im Sommer-GTFS und bleiben Kandidaten. Schnellzug-Saisonzuschlag +10% vom 15. Juni bis 30. September gemäß einschlägiger Tarifbedingung; konkrete Fahrkarte und ggf. Reservierung prüfen.
- Offizielle Standard-/Kalender-Distanztarife (45 Bänder je Tabelle) dokumentiert, aber **nicht** aus Luftlinien-/GTFS-Längen fiktiv auf Einzelverbindungen übertragen.
- Sofia→Bukarest €30,60, Ruse→Bukarest €14,20, Varna→Bukarest €24, jeweils bei direktem Zug +€1,25 Reservierung. Verlinkter internationaler Fahrplan nur bis 18. März 2027; Arbeiten an der Donaubrücke können die Fahrt betreffen. Nur Kandidaten, keine Juli/August-Aktivierung.
- Sofia↔İstanbul Halkalı €36,40 inkl. günstigster obligatorischer Liege (Grundtarif €26,40 + €10); publizierter Fahrplan nur bis März, Bauarbeiten/Sommerbetrieb prüfen. Nachtzüge nicht zu Tagesfahrt umdeuten.
- Sofia Region Tageskarte €6,24 (nur Tage/Zugarten/Geltungsbereich laut Tarif: Di–Do ab 08:30–03:00 Folgetag); kein Preis pro einzelner Kante. Insgesamt 40 Tages-/Rückfahrprodukte separat dokumentiert.

## Sehenswerte Stationen und Ausflüge

Sofia, Plovdiv, Varna, Burgas, Ruse, Veliko Tarnovo, Gorna Oryahovitsa, Tryavna, Dryanovo/Bacho Kiro, Koprivshtitsa, Karlovo, Kazanlak, Yambol, Shumen, Dobrich, Vidin, Oreshets (Straßenweg zur Belogradchik-Festung), Kyustendil, Sandanski, Blagoevgrad und Rhodopen-Schmalspurbahn Septemvri–Dobrinishte über Velingrad, Avramovo, Yakoruda, Razlog und Bansko. Wetterbedingte Sperrmeldung Tsvetino–Avramovo vom 1. Januar 2027 ist keine Juli-Prognose; aktuelle Bahnfahrten und touristische Anreise prüfen. Sofia Flughafen per Metro, **nicht** als Fernbahnhof.

## Fährkandidaten (nicht aktiviert)

- Svishtov–Zimnicea €5 derzeit wegen niedrigem Donaupegel ausdrücklich eingestellt; Wiederaufnahme und Sommertarif prüfen.
- Oryahovo–Bechet €3 sekundär berichtet; Fußpassagierbedingungen, zusätzliche Gebühren und aktuelle Abfahrten nicht offiziell bestätigt.
- Nikopol–Turnu Măgurele älterer Tarif historisch; Nessebar–Sozopol von Tourismusverzeichnis, kein konkreter 2027-Betrieb nachgewiesen.
- St. Anastasia Island von Burgas €9,50 **Rückfahrt** mit Inselaufenthalt, kein halbierter fiktiver Einzelpreis.

18 unbestätigte/ausgeschlossene Tarif- oder Streckenkandidaten in der JSON-Recherche. Keine Fährverbindung aktiviert und keine neue vollständige VIE/BTS/BUD-Rundreise auf unbestätigten Sommerpreisen erzeugt.

## Quellen

- [BDZ nationaler Datenkatalog](https://sipbg.gov.bg/bgnap/portal/bg/catalog/710c84db-9f73-46b2-9731-d0df793a6133), [Community-GTFS](https://jbb.ghsq.de/gtfs/bg-bdz.gtfs.zip) (datiertes Material), [BDZ Fahrplanauskunft](https://razpisanie.bdz.bg/en).
- [BDZ Tarif EUR](https://p.bdz.bg/www/t/a/tarifno-izvestie-samo-eur-pdf-5658.pdf), [Tarifbedingungen](https://p.bdz.bg/www/t/a/tarifa-kor-kiem-16122026-pdf-5660.pdf), [BDZ Sofia–Bukarest](https://www.bdz.bg/en/a/sofia-bucuresti-sofia), [Rhodope narrow gauge](https://www.bdz.bg/bg/c/rodopska-tesnolineika), [St. Anastasia Island](https://tickets.gotoburgas.com/en/n1451-anastasiaisland).
- [TopTravelList Bulgarien](https://github.com/Persie0/TopTravelList/tree/main/countries/BG); zusätzliche Sehenswürdigkeiten und genaue Stations-/Tarifquellen in JSON/Map.
