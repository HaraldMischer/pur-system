<!-- pur-system/docs/projekt-plan.md -->

# Projekt-Plan: Pur-System

## Produktidee

Pur-System ist eine Angular-Anwendung zur Darstellung und Bearbeitung von Organisationsdaten sowie zur kontrollierten
Verwaltung von Benutzerzugängen. Es wird als vier getrennte Progressive Web Apps für Master, Office, Filiale und Mitarbeiter
bereitgestellt.

## Fachmodule

Pur-System soll langfristig sechs fachliche Module abdecken. Fachmodule beschreiben den Geschäftszweck der Anwendung und sind
von technischen App-Bereichen der Navigation getrennt.

1. **Personalplanung:** Dienst- und Schichtpläne erstellen und veröffentlichen sowie Urlaub planen.
2. **Zeiterfassung:** Mitarbeiter anmelden, tatsächliche Arbeitszeiten und Krankheitstage erfassen sowie Arbeitszeitkonten
   und Auswertungen unterstützen.
3. **Filialkasse:** Aufsicht und Wechselkasse einer Spielhalle.
4. **Gerätedaten:** Geldspielgeräte erfassen und verwalten, mit Geräten kommunizieren und laufende Gerätedaten sowie kassierte
   Geldbeträge erfassen und auswerten. Die Technikerkasse ist ein Funktionsbereich dieses Fachmoduls.
5. **Sozialkonzept:** digitale Erfassung und Dokumentation der Aufgaben aus dem Sozialkonzept.
6. **OASIS-Spielersperre:** langfristige Unterstützung der Abläufe rund um Spielersperren. Datenschutz-, Rollen- und
   Prozessanforderungen werden vor der Umsetzung verbindlich festgelegt.

Das Fachmodul Gerätedaten ist auswählbar; seine Funktionen sind noch nicht umgesetzt.

Abwesenheiten wie Urlaub und Krankheit werden gemeinsam genutzt: Die Personalplanung berücksichtigt bekannte Abwesenheiten
bei der Planung; die Zeiterfassung berücksichtigt tatsächliche Abwesenheiten für Arbeitszeitkonten und Auswertungen. Die
konkreten Antrags-, Genehmigungs- und Erfassungsrechte werden später festgelegt.

### Begriffs- und Berechtigungshierarchie

Die folgenden Ebenen werden fachlich und technisch getrennt verwendet:

1. **Fachmodul:** oberste Produkt- und Berechtigungsebene, beispielsweise Personalplanung oder Zeiterfassung.
2. **Funktionsbereich:** fachlich zusammengehörige Funktion innerhalb eines oder mehrerer Fachmodule, beispielsweise
   Schichtplanung, Mitarbeiterverwaltung oder Filialeinstellungen.
3. **Navigationsgruppe:** sichtbare Gruppierung von Funktionen in der App-Shell, beispielsweise Personal, Stammdaten
   oder Einstellungen.
4. **Menüeintrag beziehungsweise App-Funktion:** konkrete erreichbare Funktion, beispielsweise Schichtplan,
   Mitarbeiterliste oder Öffnungszeiten.

Fachmodule werden bei der Benutzeranlage und -bearbeitung für jede Rolle einzeln freigegeben. Aus den freigegebenen Fachmodulen
und der Benutzerrolle ergeben sich die benötigten Funktionsbereiche, Navigationsgruppen und Menüeinträge. Dashboard und System
bleiben für aktive Master unabhängig von der Fachmodulauswahl erreichbar.

Für Office- und Filialkonten schaltet das Fachmodul Personalplanung die Navigationsgruppen Personal,
Stammdaten und Einstellungen mit den benötigten Funktionen frei. Für Mitarbeiter unter Stammdaten ist zusätzlich eine
passende Datenzuordnung erforderlich. Benötigen mehrere freigegebene Fachmodule dieselbe
Navigationsgruppe, bleibt sie sichtbar, solange mindestens eines dieser Module freigegeben ist.

Mitarbeiter erhalten mit Personalplanung ausschließlich die Dienstplanansicht. Filialkonten können den Dienstplan vorerst
nicht bearbeiten; dafür ist später ein betrieblicher Sitzungszustand mit der Rolle `dienstplaner` vorgesehen. Die bisher
vorgesehenen sechs Fachmodulfreigaben sind ohne Zusatz auswählbar; noch nicht umgesetzte Module erzeugen keine leeren
Navigationsgruppen.
`erlaubteFachmodule` ersetzt die bisherige Profilauswahl `erlaubteBereiche`. Auch ein bestehendes Profil ohne Fachmodulfeld
kann mit bewusst leerer Auswahl gespeichert werden.

Ein Fachmodul, Funktionsbereich oder Menüeintrag verleiht selbst keine Datenrechte. Diese ergeben sich weiterhin ausschließlich
aus aktivem Benutzerprofil, Auth-Rolle, Datenzuordnung, Firestore-Pfad und erlaubter CRUD-Aktion laut Berechtigungsmatrix.

## Zielrichtung

- Fachliche App-Bereiche lesen Daten aus Firestore und schreiben ausschließlich ausdrücklich freigegebene Daten.
- Der Systembereich bündelt administrative Vorgänge des Masters. Sicherheitskritische Auth-Vorgänge laufen über geschützte
  Firebase Cloud Functions.
- Fachliche Bereiche, UI, Zustand und Datenzugriff bleiben klar getrennt.
- Sichtbare Funktionen und verbindliche Datenrechte werden unabhängig voneinander gesteuert.
- Alle vier Auslieferungsvarianten bleiben getrennt installierbar und rollenbezogen konfiguriert.

## Architektur

Firestore ist die fachliche Datenquelle. Direkte Clientzugriffe werden durch Firestore Rules abgesichert. Functions mit Firebase
Admin SDK prüfen ihre Sicherheitsgrenzen selbstständig, weil sie die Rules technisch umgehen. Fachliche Datenformen, Referenzen
und Zustandswechsel werden im TypeScript-Code und dessen Tests validiert.

Die Anwendung folgt diesen Schichten:

- Components und Pages verantworten Darstellung, Interaktion und Benutzerkommunikation.
- Stores halten App-State sowie Lade-, Schreib- und Fehlerzustände.
- Fachliche Services kapseln Domänen-Mapping und fachlich benannte Datenoperationen.
- Technische Core- und Firebase-Services kapseln gemeinsame Infrastruktur und unmittelbare Firebase-Zugriffe.
- Firestore-Pfade werden zentral erzeugt und nicht verteilt in fachlichen Services zusammengesetzt.

Der Sitzungsstart lädt zuerst Authentifizierung und Benutzerprofil und anschließend die für Rolle und Zuordnung benötigten
Stammdaten. Guards steuern die clientseitige Navigation; verbindliche Datenrechte bleiben unabhängig davon Aufgabe der Rules
und geschützten Functions. Bereits vollständig geladene Daten desselben Sitzungs- und Fachkontexts werden nicht unnötig erneut
geladen.

Die verbindlichen Verantwortlichkeiten und Ladeumfänge stehen in der
[Datenladematrix](./matrizen/datenladen.md). Konkrete Components, Stores und Services werden unter
[`docs/architektur`](./architektur) dokumentiert.

## PWA- und Offline-Zielbild

Pur-System wird in vier technischen Varianten ausgeliefert:

- **Pur Master:** zentrale System-, Struktur- und Benutzerverwaltung
- **Pur Office:** Arbeit in freigegebenen Firmen und Filialen
- **Pur Filiale:** Arbeit innerhalb einer eindeutig zugeordneten Filiale
- **Pur Mitarbeiter:** persönliche mobile Anwendung eines verknüpften Mitarbeiters

Jede Variante besitzt eine eigene Produktkennung, Hosting-Konfiguration und installierbare App-Shell. Das Login ergänzt den
eingegebenen Namensbestandteil um das zur Variante gehörende Rollensuffix. Die Auslieferungsvariante gewährt selbst keine
Datenrechte; maßgeblich bleibt das geladene Benutzerprofil.

Der Angular Service Worker stellt Anwendungscode und statische Ressourcen offline bereit. Pur Filiale darf ausdrücklich
freigegebene Lesedaten persistent zwischenspeichern. Lokal gespeicherte Daten sind keine Berechtigungsquelle. Schreibvorgänge
bleiben onlinepflichtig, solange kein konkreter Offline-Ablauf mit Synchronisation und Konfliktbehandlung freigegeben wurde.

Neue Anwendungsversionen werden kontrolliert erkannt und übernommen. Netzwerkstatus und onlinepflichtige Funktionen werden in
der App-Shell verständlich dargestellt.

Builds, Hosting und Service Worker stehen in der [PWA-Konfigurationsmatrix](./matrizen/pwa-konfigurationen.md). Cache-Arten,
Lesestrategien und Betriebsarten stehen in der [Cache- und Betriebsartenmatrix](./matrizen/cache-strategien.md).

## Identität, Rollen und Berechtigungen

Firebase Authentication stellt die Identität über die `uid` fest. Das Profil unter `benutzerprofil/{uid}` bestimmt Rolle,
Aktivstatus, sichtbare App-Bereiche und Datenzugriffe. Der technische Anmeldename bleibt nach der Anlage unveränderlich und
gewährt unabhängig von seinem Rollensuffix keine Berechtigung.

Der sichtbare Anmeldename folgt dem Format `<normalisierter-name>-<rolle>`; Firebase Auth verwendet intern die technische
Adresse `<anmeldename>@pur-system.invalid`. Der Master vergibt ein Anfangspasswort mit mindestens acht Zeichen. Angemeldete
Benutzer können ihr Passwort nach erneuter Authentifizierung ändern; Passwörter werden nicht in Firestore gespeichert.

Eine öffentliche Selbstregistrierung ist nicht vorgesehen. Ein Master legt Benutzer über eine geschützte Callable Function an.
Sie prüft die Berechtigung, erstellt das Auth-Konto zunächst deaktiviert, speichert das validierte Profil und aktiviert das
Konto erst nach erfolgreichem Abschluss. Unvollständige Konten und Verknüpfungen werden kontrolliert bereinigt oder für eine
manuelle Prüfung gesperrt erhalten.

Die vier Auth-Rollen besitzen folgende grundsätzliche Bedeutung:

| Rolle         | Zielkontext                                                         |
| ------------- | ------------------------------------------------------------------- |
| `master`      | systemweite Struktur- und Benutzerverwaltung ohne Zugriffszuordnung |
| `office`      | ausgewählte Firmen und ausdrücklich freigegebene Filialen           |
| `filiale`     | genau ein Unternehmer, eine Firma und eine Filiale                  |
| `mitarbeiter` | genau ein Unternehmer, eine Firma und ein verknüpfter Mitarbeiter   |

`erlaubteFachmodule` steuert zusammen mit der Rolle Navigation und erreichbare App-Funktionen. Datenrechte ergeben sich aus aktivem Profil, Auth-Rolle,
fachlicher Zuordnung, Pfad und CRUD-Aktion. Filialeinstellungen bilden die dokumentierte Ausnahme, bei der Office- und
Filialkonten zusätzlich das Fachmodul `personalplanung` benötigen.

Die App speichert fachliche Zuordnungen und keine fertigen Firestore-Pfade. Firestore Rules prüfen ausschließlich die in der
Berechtigungsmatrix beschriebenen Sicherheitsgrenzen. Fachliche Felder und Zustandswechsel bleiben im TypeScript-Code, sofern
die Matrix keine sicherheitskritische Ausnahme festlegt. Nicht ausdrücklich erlaubte Zugriffe bleiben gesperrt.

Unternehmer, Firmen, Filialen und Benutzerprofile werden nicht direkt vom Client gelöscht. Geschützte Functions prüfen
Referenzen und Berechtigungen und führen die serverseitigen Lösch- oder Kontovorgänge aus.

Die stabile Rollen-, Identitäts- und Verknüpfungsstruktur steht in den
[Systemgrundlagen](./system-grundlagen.md). Pfade, CRUD-Rechte und Ausnahmen stehen verbindlich in der
[Berechtigungsmatrix](./matrizen/berechtigungen.md).

## Unternehmensstruktur und Arbeitskontext

Die reguläre Unternehmensstruktur ist hierarchisch aufgebaut:

```text
unternehmer/{unternehmerId}
└── firma/{firmaId}
    ├── filiale/{filialId}
    └── mitarbeiter/{mitarbeiterId}
```

Neue und migrierte Strukturdaten werden gleich behandelt. Legacy-Daten und ihre Übergangszuordnungen bleiben vom regulären
Berechtigungsmodell getrennt und begründen keine neuen Rechte.

Der globale Arbeitskontext folgt der Reihenfolge `Unternehmer → Firma → Filiale`. Eine übergeordnete Auswahl begrenzt die
untergeordneten Einträge. Eindeutige Werte werden automatisch ausgewählt; mehrere fachlich erlaubte Filialen können gemeinsam
verwendet werden. Einen künstlichen Eintrag „Alle Filialen“ gibt es nicht.

Der Arbeitskontext bleibt von der hierarchischen Zuweisung von Benutzerrechten getrennt. Ebenso verändern fachliche Filter wie
eine Mitarbeiterauswahl nicht den globalen Kontext. Sichtbarkeit und Bedienbarkeit der Kontextselektoren richten sich nach
Rolle und App-Bereich.

Ein Filialkonto bleibt operativ genau seiner im Profil zugeordneten Filiale zugeordnet, lädt jedoch die obersten
Filialstammdokumente aller Filialen der eigenen Firma als read-only Firmenübersicht. Daraus entsteht kein Zugriff auf
Untercollections oder operative Daten fremder Filialen.

Die verbindlichen Selektormodi stehen in der [Kontextselektor-Matrix](./matrizen/kontextselektor.md). Rollenabhängige
Ladeumfänge und Verantwortlichkeiten stehen in der [Datenladematrix](./matrizen/datenladen.md).

## Fachliche Mitarbeiter und persönliche Zugänge

Ein fachlicher Mitarbeiter gehört genau zu einer Firma und mindestens einer ihrer Filialen. Vorname, Nachname und mindestens
eine betriebliche Rolle sind verpflichtend. Stammdaten, Beschäftigungsstatus, Filialzuordnungen und betriebliche Rollen werden
am Mitarbeiterdatensatz gespeichert. Betriebliche Rollen beschreiben Aufgaben im Betrieb und gewähren keine Auth- oder
Firestore-Rechte.

Master, Office und Filiale verwalten Mitarbeiter ausschließlich im laut Berechtigungsmatrix erlaubten Datenraum. Filialkonten
begrenzen ihre Mitarbeiterabfragen und Änderungen auf die eigene Filiale. Verknüpfte Mitarbeiter dürfen weder gelöscht noch
mit einem anderen Datensatz zusammengeführt werden.

Bei der Mitarbeiteranlage durch ein Filialkonto bleibt die eigene Filiale verpflichtend. Weitere aktive Filialen derselben
Firma können anhand der firmenweiten Filialübersicht als vorgesehene Einsatzfilialen zugeordnet werden. Bereits vorhandene
fremde Filialzuordnungen bleiben für Filialkonten unveränderlich.

Ein Mitarbeiter kann optional einen persönlichen Firebase-Auth-Zugang erhalten. Benutzerprofil und Mitarbeiterdatensatz werden
serverseitig eindeutig und atomar miteinander verknüpft. Der Zugang bleibt vom betrieblichen Filialkonto getrennt und erhält in
der ersten Ausbaustufe ausschließlich persönliche Leserechte. Seine erlaubten Filialen werden aus dem verknüpften
Mitarbeiterdatensatz abgeleitet.

Ein späterer betrieblicher Mitarbeiter-Login innerhalb der Filial-App erhält ein eigenes Sicherheits- und Sitzungsmodell. Erst
dieser Zustand kann `dienstplaner` als zusätzliche clientseitige Bedienvoraussetzung für Planungsaktionen auswerten; die Rolle
erweitert keine serverseitigen Datenrechte.

Die verbindliche Benutzer-Mitarbeiter-Trennung steht in den [Systemgrundlagen](./system-grundlagen.md). Rollen- und CRUD-Rechte
stehen in der [Berechtigungsmatrix](./matrizen/berechtigungen.md).

## Projektstruktur und Navigation

Direkt routbare Pages, wiederverwendbare Components, App-Shell, Commons, Guards, Services und Stores bleiben entsprechend ihrer
technischen Verantwortung getrennt. Die verbindlichen Ablage- und Benennungsregeln stehen in [`AGENTS.md`](../AGENTS.md).

Die App-Shell stellt Toolbar, Sidebar, Versionsinformation, Netzwerkstatus und globale Hinweise bereit. Navigation und
Ausweichrouten werden zentral aus Rolle und `erlaubteFachmodule` gebildet. Nicht navigierbare Gruppen und direkt routbare Pages
bleiben technisch getrennt.

Die folgenden Navigationsgruppen strukturieren die vorhandenen und geplanten Funktionen:

1. **Dashboard:** rollenabhängiger Einstieg und späterer Überblick
2. **Personal:** Dienstplan und Dienstplanung sowie perspektivisch die Zeiterfassung
3. **Stammdaten:** Verwaltung fachlicher Mitarbeiter
4. **Einstellungen:** filialbezogene Konfiguration einschließlich Öffnungszeiten und Schichtmodelle
5. **System:** Struktur- und Benutzerverwaltung für Master

Für die Sidebar ist folgende Struktur vorgesehen:

```text
Personal
├── Dienstplan
├── Dienstplanung
└── Zeiterfassung
    ├── Anmelden
    └── Stundenzettel
Stammdaten
└── Mitarbeiter
Einstellungen
├── Öffnungszeiten
└── Schichtmodelle
```

Die Fachmodule Personalplanung und Zeiterfassung sind unabhängig voneinander zuweisbar und bündeln ihre erreichbaren Seiten in
der Navigationsgruppe Personal. Die Gruppe erscheint, sobald mindestens eine zugehörige Seite für die Rolle und Freigabe
sichtbar ist. Master und Office erreichen mit Personalplanung Dienstplan, Dienstplanung und Schichtmodelle. Filialkonten und
Mitarbeiter erhalten beim Dienstplan vorerst nur die Ansicht; für Mitarbeiter und Einstellungen gelten die bestehenden
Rollenrechte. Die Gruppen Stammdaten und Einstellungen können auch von weiteren Fachmodulen benötigt werden. In der
Mitarbeiter-App wird der Dienstplan derzeit direkt und ohne Navigationsgruppe angezeigt.

Der Dienstplan zeigt den veröffentlichten Plan; die Dienstplanung umfasst dessen Erstellung, Bearbeitung und Veröffentlichung.
Die Zeiterfassung und der betriebliche Mitarbeiterlogin sind noch nicht umgesetzt. Die Seiten „Anmelden“ und „Stundenzettel“
werden im erkennbaren Kontext der Zeiterfassung angeboten. Der betriebliche Login ist von der Anmeldung des Filialkontos getrennt.

Beim Öffnen des Filialterminals meldet sich der erste Firmenmitarbeiter betrieblich an und übernimmt in der Regel die Rolle
`filialkasse`. Weitere Mitarbeiter melden sich für ihren Einsatz über „Anmelden“ an und wählen eine betriebliche Rolle; ihre
Arbeitszeit wird dem jeweiligen Einsatz zugeordnet. Pro Filiale kann gleichzeitig nur ein Mitarbeiter mit der Rolle
`filialkasse` angemeldet sein; andere betriebliche Rollen können mehrfach besetzt werden. Zeiterfassung benötigt ebenfalls die
Gruppe Stammdaten mit Mitarbeiter; deren genauer Funktionsumfang und Rollenfreigaben sind noch festzulegen.

Welche betrieblichen Rollen bei der Anmeldung wählbar sind und wie die Filialkasse übergeben wird, bleibt offen. Für die
Auth-Rollen sind die geplanten Freigaben der Zeiterfassungsseiten in der [Navigationsmatrix](./matrizen/navigation.md)
festgehalten.

Routenguards bilden die verbindliche clientseitige Navigationskontrolle. Firestore Rules und geschützte Functions setzen die
verbindlichen Datenrechte unabhängig von sichtbarer Navigation durch.

## Dienst- und Schichtplanung

Die Dienstplanung ist eine filialbezogene, versionierte Monatsplanung. Berechtigte Planer bearbeiten Entwürfe; veröffentlichte
Stände bleiben als nachvollziehbare Version erhalten. Mitarbeiterzugänge lesen ausschließlich veröffentlichte Pläne ihrer
fachlich zugeordneten Filialen.

Das Schichtmodell ist das einzige Modell der Dienstplanung. Eine zusätzliche Planungsart oder ein Planungsart-Kennzeichen wird
nicht gespeichert. Modelle liegen unter `schichtmodell`; Monatspläne speichern ihre
konkreten, datumsgebundenen Tagesschichten als unveränderliche Momentaufnahme.

Filialeinstellungen bestimmen Standardöffnungszeiten, abweichende Wochentage, geschlossene Tage sowie gesetzliche Feiertage
und jährliche Sondertage. Gesetzliche Feiertage können unabhängig vom tatsächlichen Wochentag die allgemeine Standardöffnung,
dynamisch die wirksame Sonntagsöffnung, eine eigene abweichende Öffnung oder eine Schließung verwenden. Benutzerdefinierte
jährliche Sondertage überschreiben systemdefinierte Sondertage. Für jeden Kalendertag wird die wirksame Öffnungsregel
aufgelöst und bei der Monatsplananlage zusammen mit seinen unabhängigen Kalendereigenschaften als Momentaufnahme gespeichert.

Das Schichtmodell enthält eine allgemeine Wochentagsvorlage für Montag bis Samstag, eine davon unabhängige Sonntagsvorlage und
zusätzliche Vorlagen für jede aktuell geöffnete Regel mit `Abweichend`. Abweichende Wochentagsvorlagen werden über den
Wochentag, Vorlagen für gesetzliche Feiertage und jährlich wiederkehrende Sondertage über deren stabile Sondertag-ID
zugeordnet. Anzahl, Identität und innere Grenzen ihrer Schichten dürfen sich unterscheiden. Der Beginn der ersten und das Ende
der letzten Schicht werden nicht fest gespeichert.

Die Schichtmodellverwaltung erfolgt direkt auf der routbaren Schichtmodellseite. Das zu bearbeitende Modell wird im Seitenkopf
über ein `mat-select` gewählt; die allgemeine Wochentagsvorlage, die Sonntagsvorlage und alle aktuell erforderlichen
abweichenden Tagesvorlagen erscheinen vollständig im darunterliegenden Seitenformular. Neuanlage und Bearbeitung benötigen
keinen nachgelagerten Modelldialog. Änderungen werden weiterhin erst durch eine bewusste Speicheraktion übernommen.
Modellwechsel, Neuanlage und Navigation dürfen ungespeicherte Änderungen nicht unbemerkt verwerfen.

Beim initialen Erstellen eines Monatsplans erhält jeder Kalendertag eine eigene Tagesstruktur, deren Außengrenzen aus seiner
wirksamen Öffnung abgeleitet werden. `Standard` verwendet die allgemeine Wochentags- oder Sonntagsvorlage, `Wie Sonntag` die
Sonntagsvorlage, `Abweichend` die zugeordnete zusätzliche Modellvorlage und `Geschlossen` keine Tagesschichten. Eine freie
Tageskonfiguration während der Monatsplananlage ist nicht erforderlich. Das Modell wird vor der Anlage auf Vollständigkeit und
zeitliche Gültigkeit gegenüber den aktuellen Öffnungen geprüft.

Die aufgelösten Grenzen jeder Kernschicht des Schichtmodells müssen innerhalb der wirksamen Öffnung liegen. Vorbereitungs- und
Nachbereitungsminuten werden einmal für das gesamte Schichtmodell festgelegt und gelten identisch für alle Modellvorlagen.
Bei der Monatsplananlage übernimmt die erste konkrete Tagesschicht die Vorbereitungsminuten und die letzte die
Nachbereitungsminuten; bei einer Schicht gelten beide Werte. Ausschließlich konfigurierte Randzeiten dürfen über die
Öffnungsgrenzen hinausreichen. Monatsplan,
Kalender-Momentaufnahme und alle Tagesschichten werden erst nach vollständiger Tageskonfiguration atomar angelegt. Spätere
Änderungen am Modell oder an den Öffnungszeiten verändern bestehende Monatspläne nicht. Neue oder zeitlich geänderte
Abweichungen machen ein betroffenes Modell für neue Monatspläne so lange anpassungsbedürftig, bis die fehlende oder ungültige
Vorlage bearbeitet wurde.

Schichten eines Mitarbeiters werden filialübergreifend auf zeitliche Konflikte geprüft. Pausen werden aus den gemeinsamen
Arbeitsblöcken eines Tages berechnet und in der Planungsmomentaufnahme erhalten. Veröffentlichungen, parallele Änderungen und
Belegungsindizes werden so verarbeitet, dass veraltete oder widersprüchliche Schreibzugriffe erkennbar scheitern.

Öffnungszeiten erzeugen keine Mitarbeiterschichten automatisch. Kalendermerkmale bleiben unabhängig von Öffnung und
Tagesstruktur erhalten, damit spätere Zeiterfassung sowie Nacht-, Sonntags- und Feiertagsauswertungen auf der gespeicherten
aufbauen können.

Das vollständige fachliche und architektonische Zielbild steht im
[Fachkonzept Dienst- und Schichtplanung](./fachkonzepte/dienst-und-schichtplanung.md). Gesetzliche und betriebliche
Öffnungsgrenzen stehen in der [Öffnungszeiten-Matrix](./matrizen/oeffnungszeiten.md). Verbindliche Datenrechte stehen in der
[Berechtigungsmatrix](./matrizen/berechtigungen.md).

## Weiterführende Dokumente

- [Globale Projektregeln](./projekt-regeln.md)
- [Aktueller Projektstand](./projekt-stand.md)
- [Offene Todos](./todo_naechste.md)
- [Spätere Todos](./todo_spaeter.md)
- [Erledigte Todos](./todo_erledigt.md)
