<!-- pur-system/docs/projekt-stand.md -->

# Projekt-Stand: Pur-System

Stand: 28.11.2026. Dieses Dokument fasst den aktuell umgesetzten, geprüften und veröffentlichten Stand zusammen. Das
langfristige Zielbild steht im [Projektplan](./projekt-plan.md), fachliche und technische Details in den dort verlinkten
Hauptquellen.

## Projektbasis und Auslieferungsvarianten

- Pur-System ist eine Angular-Anwendung mit Standalone Components, Angular Material, SCSS, Vitest und Prettier.
- Die vier Produktionsvarianten Pur Master, Pur Office, Pur Filiale und Pur Mitarbeiter besitzen getrennte Builds,
  Hosting-Ziele, Manifeste, Produktkennungen und Icon-Sätze.
- Alle Varianten sind als installierbare PWAs mit Angular Service Worker konfiguriert. Master, Office, Filiale und Mitarbeiter
  wurden erstmals am 26.09.2026 auf ihre jeweiligen Firebase-Hosting-Sites veröffentlicht.
- Die Anwendungsversion wird zentral gepflegt und in der Sidebar angezeigt. Der dokumentierte Stand ist `1.0.6`.
- Build-, Hosting- und Service-Worker-Konfigurationen stehen in der
  [PWA-Konfigurationsmatrix](./matrizen/pwa-konfigurationen.md).

## App-Shell, Navigation und Arbeitskontext

- Die App-Shell besteht aus Toolbar, Sidebar und einem globalen Bannerbereich. Login und Initialisierungsfehler verwenden
  reduzierte beziehungsweise fachlich begrenzte Varianten.
- Navigationen sind je Auth-Rolle zentral als `flat` oder `nested` konfiguriert. Sichtbare und
  erreichbare Bereiche aus Rolle und `erlaubteFachmodule` abgeleitet; Datenrechte bleiben grundsätzlich davon getrennt.
- Die Navigation enthält Dashboard, Personal, Stammdaten, Einstellungen und System. Unter Stammdaten ist Mitarbeiter erreichbar.
  Unter Personal stehen Dienstplan und
  rollenabhängig Dienstplanung; Schichtmodelle stehen für Master und Office unter Einstellungen. Mitarbeiter erreichen den
  Dienstplan weiterhin direkt. Die Seiten Anmelden und Stundenzettel sind geplant. Der Systembereich bleibt aktiven Mastern
  vorbehalten.
- Auth-, Bereichs- und Rollenguards steuern die clientseitige Navigation. Firestore Rules und geschützte Functions setzen die
  verbindlichen Datenrechte unabhängig davon durch.
- Der globale Arbeitskontext aus Unternehmer, Firma und konkreten Filialen wird zentral gehalten. Abhängige Auswahlen werden
  zurückgesetzt, eindeutige Werte automatisch übernommen und mehrere erlaubte Filialen als echte Mehrfachauswahl dargestellt.
- Sichtbarkeit und Bedienbarkeit der Kontextselektoren richten sich nach Rolle und App-Bereich. Die verbindliche Konfiguration
  steht in der [Kontextselektor-Matrix](./matrizen/kontextselektor.md).
- Toolbar und App-Shell stellen Theme, Farbschema, Routentitel, globale Hinweise, Netzwerkstatus, Updatehinweise und zentral
  registrierte Aktivität dar.

## Anmeldung, Profile und Berechtigungen

- Firebase Authentication stellt die Identität bereit; das Profil unter `benutzerprofil/{uid}` enthält Rolle, Aktivstatus,
  Fachmodulfreigaben und Datenzuordnung.
- Die wählbaren Master-Fachmodule sind lokal angepasst und geprüft, aber noch nicht als veröffentlicht bestätigt. Dashboard und System bleiben
  für Master unabhängig davon erreichbar. Office und Filiale erhalten mit Personalplanung Dienstplan, Mitarbeiter und
  Einstellungen. Mitarbeiter erhalten damit ausschließlich die Dienstplanansicht. Bestehende Profile ohne
  Fachmodulfeld können auch mit leerer Auswahl gespeichert werden.
- Die Zusammenfassung von Technikerkasse unter Gerätedaten ist lokal ergänzt. Bestehende Technikerkassenfreigaben werden beim
  Laden Gerätedaten zugeordnet; die Gerätefunktionen sind noch nicht umgesetzt. Die angepassten Functions wurden am 30.11.2026
  veröffentlicht; die App-Version mit der Zuordnung ist noch nicht veröffentlicht.
- Das Login verwendet je Produktionsvariante das passende Rollensuffix. Der technische Anmeldename folgt dem vereinbarten
  Format und wird intern mit `@pur-system.invalid` als Firebase-Adresse verwendet.
- Eine öffentliche Selbstregistrierung gibt es nicht. Ein aktiver Master legt Benutzer über eine geschützte Callable Function
  mit Anfangspasswort an. Auth-Konten werden erst nach erfolgreicher Profilspeicherung aktiviert.
- Benutzerprofile können durch Master bearbeitet, neu zugeordnet und – mit Ausnahme von Masterkonten – über geschützte
  Functions gelöscht werden. Sicherheitskritische Zuordnungen werden nicht über allgemeine Clientupdates verändert.
- Angemeldete Benutzer können ihr Passwort nach erneuter Authentifizierung über die eigenständige Passwortseite ändern.
- Das eigene Profil wird während der Sitzung beobachtet. Deaktivierung setzt fachliche Sitzungsdaten zurück und zeigt einen
  nicht ausblendbaren Hinweis; sie meldet das Konto nicht automatisch ab.
- Die Rollen `master`, `office`, `filiale` und `mitarbeiter` sowie die Benutzer-Mitarbeiter-Verknüpfung sind vollständig im
  Profilmodell, in Functions, Stores, UI und Rules abgebildet.
- Die stabile Struktur steht in den [Systemgrundlagen](./system-grundlagen.md). Verbindliche Pfad- und CRUD-Rechte stehen in der
  [Berechtigungsmatrix](./matrizen/berechtigungen.md).

## Sitzungsinitialisierung, Datenladen und Cache

- `AppSitzungsInitService` koordiniert Authentifizierung, Profilbeobachtung, zwingende Stammdatenladung, Wiederholung und
  Fehlerzustand.
- `AppDatenInitService` bildet aus Rolle, Zugriffszuordnung und persönlicher Mitarbeiterverknüpfung den Ladeplan. Fachliche
  Stores und Services laden und halten die Daten.
- Master lädt die vollständige Unternehmenshierarchie, Profile und Mitarbeiter. Office lädt nur den erlaubten Bereich. Filiale
  hält den operativen Kontext auf der eigenen Filiale, lädt aber die obersten Filialstammdokumente der eigenen Firma als
  getrennte read-only Übersicht. Mitarbeiter lädt die eigene Firma, den verknüpften Mitarbeiter und die aus dessen `filialIds`
  abgeleiteten Filialen.
- Abmeldung, Benutzerwechsel und relevante Profiländerungen verwerfen den bisherigen Sitzungskontext. Verspätete Ergebnisse
  werden nicht in einen neuen Kontext übernommen.
- Pur Filiale verwendet persistenten Firestore-Cache, Profilstrategie `networkFirst` und Stammdatenstrategie `cacheFirst`. Die
  firmenweite Filialübersicht verwendet abweichend `networkFirst`, damit Online-Starts den vollständigen Bestand aktualisieren
  und Offline-Starts auf den vorhandenen Cache zurückfallen. Master, Office, Mitarbeiter und Entwicklungsumgebung arbeiten mit
  flüchtigem Cache und `networkOnly`.
- Offline-Schreibvorgänge und spätere Synchronisation sind nicht umgesetzt. Verbindliche Strategien und Ladeumfänge stehen in
  der [Cache-Matrix](./matrizen/cache-strategien.md) und [Datenladematrix](./matrizen/datenladen.md).

## Struktur- und Benutzerverwaltung

- Der Systembereich enthält getrennte Pages für Strukturanlage, Strukturverwaltung, Benutzeranlage, Benutzerverwaltung und
  Datenmigration.
- Master können Unternehmer, Firmen und Filialen anlegen sowie Firmen- und Filialstammdaten bearbeiten. Office, Filiale und
  Mitarbeiter lesen diese Stammdaten nur im erlaubten Bereich.
- Die rekursive Löschung eines Strukturzweigs ist über Service, Store und eine geschützte Function umgesetzt. Vorhandene
  Benutzer- oder Mitarbeiterreferenzen verhindern das Löschen. Eine sichtbare Löschaktion ist noch nicht angebunden.
- Benutzeranlage und -bearbeitung validieren Rolle, Bereiche und vollständige Datenzuordnung. Filialkonten bleiben auf genau
  einen Unternehmer, eine Firma und eine Filiale begrenzt; Master benötigen keine Zuordnung.
- Profildaten, Datenzuordnung und Kontolöschung verwenden getrennte Aktionen und Dialoge. Schreibvorgänge sperren den gesamten
  betroffenen Formular- und Aktionskontext.

## Datenmigration

- Die einmalige Migration übernimmt einen ausgewählten Legacy-Kunden in der Reihenfolge Unternehmer, Firmen, Filialen und
  Mitarbeiter.
- Dauerhafte Quell-Ziel-Zuordnungen unter `systemMigrationen` machen die Migration wiederholbar. Bereits vorhandene Ziel-IDs
  werden erneut verwendet; manuell ergänzte Zieldaten bleiben erhalten.
- Mitarbeiter aus mehreren Legacy-Filialen bleiben zunächst getrennt und können anschließend kontrolliert zusammengeführt
  werden. Wiederholungen überschreiben einen manuell zusammengeführten Zielmitarbeiter nicht.
- Validierungs- und technische Fehler, Quellen-, Ziel- und Restzahlen sowie der Bereichsstatus werden nachvollziehbar
  gespeichert und in der Migrationsseite angezeigt.
- Am 04.10.2026 wurde eine vollständige Kundenmigration mit realen Daten einschließlich 15 Legacy-Mitarbeitern erfolgreich
  ausgeführt, verglichen und wiederholt.
- Die vollständigen Transformations- und Wiederholungsregeln stehen in der
  [Datenmigrationsmatrix](./matrizen/datenmigration.md).

## Fachliche Mitarbeiter und persönliche Zugänge

- Mitarbeiter werden firmenbezogen mit Stammdaten, Aktivstatus, mindestens einer betrieblichen Rolle und mindestens einer
  Filialzuordnung verwaltet.
- `filialkasse` setzt immer auch `servicekraft` voraus. Formulare, Mapper, Migration, Store und Service normalisieren diese
  Rollenabhängigkeit einheitlich.
- Master, Office und Filiale besitzen die laut Berechtigungsmatrix erlaubten Lese-, Anlage- und Aktualisierungsrechte.
  Filialkonten begrenzen ihre tatsächliche Abfrage und Bearbeitung auf die eigene Filiale.
- Filialkonten können bei der Mitarbeiteranlage und -bearbeitung alle aktiven Filialen der eigenen Firma als Einsatzfilialen
  auswählen. Die eigene Filiale bleibt verpflichtend und nicht abwählbar; bestehende nicht angebotene Zuordnungen bleiben bei
  einer Bearbeitung erhalten.
- Mitarbeiter können angelegt, bearbeitet, deaktiviert, reaktiviert und durch Master kontrolliert zusammengeführt werden. Eine
  eigenständige Löschaktion wird nicht angeboten.
- Verknüpfte Mitarbeiter sind vor Zusammenführung und Löschung geschützt. `benutzerUid` und `firmaMitarbeiterId` bilden die
  serverseitig atomar gepflegte Gegenreferenz zu einem persönlichen Mitarbeiterzugang.
- Mitarbeiterzugänge erhalten ihre App-Bereiche durch Master und lesen die zugeordnete Firmenstruktur sowie veröffentlichte
  Dienstpläne ihrer fachlichen `filialIds`. Sie besitzen keine fachlichen Mitarbeiter-Schreibrechte.
- Die betriebliche Rolle `dienstplaner` ist im Mitarbeiterdatenmodell und in der Verwaltung enthalten. Der dafür benötigte
  betriebliche Sitzungszustand der Filial-App ist noch nicht umgesetzt. Filialkonten können die veröffentlichte
  Dienstplanansicht lesen, aber weder die Planungsseite noch die Schichtmodellverwaltung öffnen.
- Mitarbeiterlisten, Cards, Anlage-, Bearbeitungs- und Zusammenführungsdialoge sowie filialbezogene Filterung sind umgesetzt.

## Filialeinstellungen und Öffnungszeiten

- Einstellungen werden je Filiale unter `einstellung` gespeichert. Das Dokument `allgemein` enthält das Bundesland; das
  Dokument `oeffnungszeiten` enthält Standardöffnung und Wochentagsmodi.
- Neue Einstellungen verwenden `06:00–01:00 Uhr` als Standardöffnungszeit und setzen alle sieben Wochentage auf `standard`.
  Wochentage können `standard`, `abweichend` oder `geschlossen` sein.
- Eine abweichende Wochenöffnungszeit wird über eine Stiftaktion in einem eigenen Dialog bearbeitet und erst mit dem
  Hauptformular gespeichert. Die Wochentagszeile bricht ihren Öffnungszeitbereich bei höchstens `500px` gemeinsam um.
- Gesetzliche Feiertage, Heiligabend, Silvester, Volkstrauertag, Totensonntag und benutzerdefinierte jährliche Sondertage sind
  modelliert. Volkstrauertag und Totensonntag werden für Nordrhein-Westfalen jährlich relativ zum ersten Advent berechnet und
  mit `13:00–01:00 Uhr` beziehungsweise `18:00–01:00 Uhr` vorbelegt. Feiertagskatalog und Datumsauflösung arbeiten ohne externe
  Laufzeitabhängigkeit.
- Neue NRW-Einstellungen initialisieren gesetzliche Feiertage grundsätzlich mit `Wie Sonntag`, Karfreitag geschlossen und
  Allerheiligen mit `18:00–01:00 Uhr`. Heiligabend und Silvester verwenden den Standardbeginn bis `16:00 Uhr`; vorhandene
  individuelle Einstellungen bleiben beim Abgleich erhalten.
- Die Auflösung verwendet
  `benutzerdefinierter jährlicher Sondertag → systemdefinierter Sondertag → wirksame Wochenöffnung`. Kollisionen derselben
  Herkunft und ungültige Zeitfolgen werden vor dem Speichern beziehungsweise der
  Monatsplananlage fachlich validiert.
- Ein zusätzlicher Schließzeitraum und die Kompatibilitätsbehandlung alter Öffnungszeitendokumente sind vollständig entfernt.
- Service und Store laden, validieren und speichern vollständige Filialbestände. Rohdaten, validierter Bestand sowie Lade-,
  Schreib- und Fehlerzustände bleiben je Filiale getrennt.
- Oberfläche und technische Verantwortlichkeiten stehen in
  [Einstellungen](./architektur/components/einstellungen.md) und den zugehörigen Service- und Store-Dokumenten. Das fachliche
  Zielbild steht in der [Öffnungszeiten-Matrix](./matrizen/oeffnungszeiten.md).

## Dienst- und Schichtplanung

- Die versionierte, filialbezogene Monatsplanung mit Entwurf, Veröffentlichung und Archivierung ist umgesetzt.
- Das Schichtmodell ist das einzige Modell. Das frühere Schicht-Rastermodell und das Feld `planungsart` sind aus
  Anwendung, Firestore Rules und Tests entfernt.
- Die früheren Rasterdaten wurden ohne Migration kontrolliert aus Firestore gelöscht.
- Das Schichtmodell besitzt unabhängige Wochentags- und Sonntagsvorlagen sowie konkrete Tagesschichten als
  Monatsmomentaufnahme.
- In jeder Schichtmodellvorlage werden der Beginn der ersten und das Ende der letzten Schicht aus der wirksamen Tagesöffnung
  abgeleitet. Vorbereitungs- und Nachbereitungsminuten werden einmal am Schichtmodell gespeichert und gelten für alle Vorlagen.
  Bei der Monatsplananlage übernimmt die erste konkrete Tagesschicht die Vorbereitung und die letzte die Nachbereitung; eine
  einzelne Schicht übernimmt beide Werte.
- Beim Hinzufügen einer Modellschicht werden alle inneren Grenzen der betroffenen Vorlage auf dem 15-Minuten-Raster möglichst
  gleichmäßig über die vollständige Öffnung neu verteilt. Die Grenzen bleiben anschließend unabhängig bearbeitbar; Lücken und
  Überlappungen bleiben zulässig.
- Das Schichtmodell erzeugt beim initialen Monatsaufbau eine eigene Schichtstruktur je Kalendertag. Neben der allgemeinen
  Wochentags- und Sonntagsvorlage enthält es eigene Vorlagen für regelmäßig abweichend geöffnete Wochentage und für abweichend
  geöffnete Sondertage. Die Monatsplananlage benötigt keine zusätzliche freie Tageskonfiguration mehr.
- Nach späteren Änderungen der Öffnungszeiten werden unvollständige oder zeitlich nicht mehr passende Modelle in der Übersicht
  als anpassungsbedürftig gekennzeichnet und für neue Monatspläne zurückgewiesen. Bereits angelegte Monatspläne bleiben als
  Momentaufnahme unverändert.
- Nach der Rastermodell-Entfernung und der Umbenennung auf das einheitliche Schichtmodell wurden am 13.11.2026 die vollständige
  Unit-Test-Suite mit 944 Tests, alle 63 Firestore-Emulator-Tests, die vier Produktionsbuilds sowie die manuelle Prüfung vom
  Benutzer als erfolgreich bestätigt.
- Die anschließend umgesetzte direkte Modellliste, die gleichmäßige Neuverteilung aller Schichtgrenzen beim Hinzufügen, die
  abweichenden Modellvorlagen und die direkte Seitenbearbeitung wurden mit der vollständigen Suite aus 973 Unit-Tests sowie den
  Produktionsbuilds für Master, Office und Filiale sowie manuell auf Desktop und einem kleinen Touch-Viewport erfolgreich
  geprüft.
- Die Schichtmodellverwaltung wurde anschließend aus dem Bearbeitungsdialog direkt auf die routbare Modellseite verlagert.
  Pro Filiale wählt ein `mat-select` das unmittelbar darunter bearbeitete Modell; Neuanlage, Speicherung und Verwerfen erfolgen
  im Seitenformular. Modellwechsel, interne Navigation sowie Browser-Neuladen oder -Schließen berücksichtigen ungespeicherte
  Änderungen. Strikte Templateprüfung, Testbestand und stabile Formularverfolgung sind mit dem erfolgreichen Abschlussstand
  abgeglichen.
- Todo 26.4 hat Vorbereitungs- und Nachbereitungsminuten aus den Vorlagenschichten in das Schichtmodell-Dokument verlagert. Die
  konkreten Tagesschichten übernehmen die Modellwerte bei der Monatsplananlage als unveränderliche Momentaufnahme. Die alten
  Schichtmodelle wurden zuvor gelöscht; eine Migration oder Kompatibilitätslogik wurde nicht umgesetzt. Die abschließenden
  automatisierten Builds und Tests sowie die manuelle Prüfung der neu angelegten Modelle stehen noch aus.
- Beim Anlegen eines Monatsplans werden Schichtmodell, Kalendertage, wirksame Öffnungen und konkrete datumsgebundene
  Tagesschichten als unveränderliche Momentaufnahme gespeichert.
- Mitarbeiter können per Drag-and-drop eingeplant, verschoben und entfernt werden. Mehrfachbelegung, Pausen und
  filialübergreifende Zeitkonflikte werden fachlich geprüft.
- Die Monatsdarstellung des Schichtmodells ordnet konkrete Tagesschichten in einem verbindlichen 15-Minuten-Raster auf einer
  gemeinsamen Zeitachse mit exakten Öffnungsgrenzen an. Die sichtbaren Tagesschichtflächen bilden ausschließlich ihre Kernzeit
  ab; Vor- und Nachbereitung erscheinen als Zusatzangabe. Mitarbeiterschichten und ihre Lohnzeit verwenden die vollständige
  tatsächliche Arbeitszeit aus Kerndauer, Vorbereitung und Nachbereitung. Geschlossene Außenbereiche werden als eigene Karten
  dargestellt, offene Lücken bleiben frei und zeitliche Überschneidungen verwenden getrennte Spuren. Tagesköpfe zeigen
  gesetzliche Feiertage und aktive Sondertage mit ihrer Bezeichnung.
- Der firmenweite Belegungsindex wird live angezeigt und vor jedem Schreibzugriff innerhalb einer Firestore-Transaktion erneut
  geprüft. Veraltete Revisionen und parallele Konflikte brechen den Vorgang nachvollziehbar ab.
- Ein leerer Erstentwurf kann gelöscht und neu angelegt werden. Veröffentlichungen archivieren einen vorherigen Stand und
  halten Belegungsindex und Versionen konsistent.
- Die veröffentlichte Mitarbeiteransicht ist als lesende Grundlage vorhanden. Ihre abschließende fachliche Ausgestaltung bleibt
  im offenen Todo 29 geplant.
- Filialkonten bleiben bis zur Umsetzung des betrieblichen `dienstplaner`-Sitzungszustands in der Oberfläche rein lesend.
  Mitarbeiterzugänge lesen ausschließlich veröffentlichte Stände ihrer zugeordneten Filialen.
- Das vollständige Zielbild steht im
  [Fachkonzept Dienst- und Schichtplanung](./fachkonzepte/dienst-und-schichtplanung.md). Technische Details stehen in den
  [Schichtplan-Components](./architektur/components/schichtplan.md) sowie den zugehörigen Service- und Store-Dokumenten.

## Netzwerk, Updates und PWA-Betrieb

- Ein zentraler Netzwerkstatus prüft Erreichbarkeit und stellt Offline- sowie Wieder-online-Zustände in der App-Shell dar.
- Onlinepflichtige Aktionen werden vor dem technischen Zugriff verständlich abgewiesen, wenn keine Verbindung besteht.
- Der Angular Service Worker erkennt neue Anwendungsversionen und bietet eine kontrollierte Aktualisierung an.
- HTML und SPA-Routen werden ohne langfristigen Browsercache ausgeliefert; gehashte Ressourcen dürfen dauerhaft gecacht werden.
- Pur Filiale wurde mit persistentem Cache und Offline-Neustart geprüft. Die App-Shell aller vier Varianten ist offlinefähig;
  fachliche Offline-Schreibvorgänge bleiben ausgeschlossen.

## Rules, Functions und Deployment

- Firestore Rules verwenden die Berechtigungsmatrix als verbindliche Quelle. Sie prüfen aktives Profil, Rolle, hierarchischen
  Zugriff, Pfad und CRUD-Recht sowie ausschließlich die ausdrücklich dokumentierten sicherheitskritischen Ausnahmen.
- Benutzerprofile sind clientseitig nur lesbar. Kontoanlage, Profiländerungen, Datenneuzuordnung, Kontolöschung und rekursive
  Strukturlöschung laufen über geschützte Functions.
- Aktive Master besitzen die in der Matrix aufgeführten Rechte. Office und Filiale bleiben auf ihre zugeordneten Datenbereiche
  begrenzt; Mitarbeiterzugänge besitzen ausschließlich die vorgesehenen Leserechte.
- Legacy-Konten ohne Pur-System-Profil behalten ausschließlich den dokumentierten Zugriff auf `purCustomers` und `purUser`.
- Die Rules für Rollen, Zugriffs-Map, Mitarbeiterzugänge, Filialeinstellungen und die aktuelle Unternehmensstruktur sind laut
  Benutzer produktiv veröffentlicht. Die zugehörigen Functions einschließlich sicherer Kontoaktivierung sind deployed.
- Die aktuellen Firestore Rules und die Hostings aller vier PWA-Varianten wurden nach der Schichtmodell-Bereinigung am
  13.11.2026 erfolgreich veröffentlicht.
- Die Rules für den read-only Zugriff von Filialkonten auf alle obersten Filialstammdokumente der eigenen Firma wurden am
  15.11.2026 nach erfolgreichem Emulator-Test produktiv veröffentlicht. Untercollections fremder Filialen bleiben gesperrt.
- Die Functions und Firestore Rules für die Fachmodulfreigaben wurden am 28.11.2026 in `pur-system` veröffentlicht. Ob die
  seitdem lokal geänderte App-Version veröffentlicht wurde, ist nicht bestätigt. Die spätere Änderung zur Fachmodulauswahl für
  Master erfordert die entsprechenden aktualisierten Functions und die App-Version.
- Ein Git-Push führt kein Firebase-Deployment aus. Hosting, Rules und Functions werden getrennt und kontrolliert veröffentlicht.

## Bestätigter Prüfstand

Am 28.11.2026 wurden für die Fachmodulumstellung 990 Frontend-, 89 Functions- und 63 Rules-Tests sowie alle vier Builds vom
Benutzer als erfolgreich gemeldet. Der Benutzer bestätigte die vereinbarte manuelle Rollenprüfung und nach der Änderung des
Dialog-Templates einen erneuten erfolgreichen Master-Build.

Für die spätere Änderung der Master-Fachmodule und den Umbau der Navigation zu Personal meldete der Benutzer erfolgreiche
Tests und Builds. Für die anschließende Umbenennung zu Stammdaten und die Iconänderungen liegt noch keine Prüfbestätigung vor.

Am 15.11.2026 wurden nach der firmenweiten Filialübersicht für Filialkonten folgende Prüfungen und Veröffentlichungen vom
Benutzer bestätigt:

- `npm test` mit 962 von 962 Frontend-Tests erfolgreich
- `npm run test:rules` mit 63 von 63 Firestore-Emulator-Tests erfolgreich
- Produktionsbuilds für Master, Office und Filiale erfolgreich
- Firestore Rules erfolgreich veröffentlicht
- Online-/Offline-Prüfung der Filialübersicht sowie der verpflichtenden und zusätzlichen Einsatzfilialen in der
  Mitarbeiteranlage und -bearbeitung erfolgreich

Am 14.11.2026 wurden nach den Anpassungen an Mitarbeiterformularen, Mitarbeiterkarten und Farbkennzeichnungen folgende
Prüfungen vom Benutzer bestätigt:

- `npm test` erfolgreich
- Produktionsbuilds für Master, Office, Filiale und Mitarbeiter erfolgreich
- manuelle Prüfung der Mitarbeiterverwaltung und Farbkennzeichnungen erfolgreich

Am 13.11.2026 wurden folgende aktuelle Prüfungen und Veröffentlichungen vom Benutzer bestätigt:

- `npm test` mit 944 von 944 Frontend-Tests erfolgreich
- `npm run test:rules` mit 63 von 63 Firestore-Emulator-Tests erfolgreich
- Produktionsbuilds für Master, Office, Filiale und Mitarbeiter erfolgreich
- Firestore Rules und Hostings aller vier PWA-Varianten erfolgreich veröffentlicht
- manuelle Prüfung der Schichtmodell-Bereinigung erfolgreich

Der umfassende, ausdrücklich auf den 23.10.2026 datierte Prüfstand umfasst:

- 1046 von 1046 Frontend-Tests
- 88 Functions-Tests
- 63 Firestore-Emulator-Tests
- erfolgreiche Produktionsbuilds für Master, Office, Filiale und Mitarbeiter
- manuelle Rollen-, Navigations-, Formular-, Cache-, PWA- und reale Kontoprüfungen

Dieser umfassende Prüfstand ist ein datierter Nachweis und keine Behauptung, dass nachfolgende Änderungen erneut mit der
vollständigen Suite geprüft wurden. Aktuelle Einzelprüfungen werden deshalb getrennt darüber dokumentiert.

## Offene Arbeit und Historie

- Konkrete nächste Arbeit steht in den [offenen Todos](./todo_naechste.md).
- Bewusst zurückgestellte Arbeit steht in den [späteren Todos](./todo_spaeter.md).
- Abgeschlossene Umsetzungsschritte und abgelöste Zwischenstände bleiben in den
  [erledigten Todos](./todo_erledigt.md) erhalten.
