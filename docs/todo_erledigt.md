<!-- pur-system/docs/todo_erledigt.md -->

# Erledigte Todos

## 1. Done Todo: App-Shell mit Sidebar und Toolbar anlegen

Ziel: Die App erhält eine Angular-Material-App-Shell mit Toolbar und Sidebar. Die Shell wird in `app-sidenav` und `app-toolbar`
unter `src/app/components/app-shell` aufgeteilt. Die Sidebar enthält die Hauptnavigation für Dashboard, Schichtplan und
Mitarbeiter.

Betroffene Dateien:

- src/app/app.ts
- src/app/app.html
- src/app/app.scss
- src/app/app.routes.ts
- src/app/app.spec.ts
- src/app/components/app-shell/app-sidenav/
- src/app/components/app-shell/app-toolbar/
- src/app/pages/dashboard-page/
- src/app/pages/schichtplan-page/
- src/app/pages/mitarbeiter-page/
- docs/projekt-stand.md

Schritte 1: Seiten und Routen

1. [x] `dashboard-page` unter `src/app/pages/dashboard-page` anlegen.
2. [x] `schichtplan-page` unter `src/app/pages/schichtplan-page` anlegen.
3. [x] `mitarbeiter-page` unter `src/app/pages/mitarbeiter-page` anlegen.
4. [x] Routen für `/dashboard`, `/schichtplan` und `/mitarbeiter` per `loadComponent` vorbereiten und `/` auf `/dashboard`
       weiterleiten.
5. [x] Tests für die Platzhalter-Seiten ergänzen.

Schritte 2: App-Shell-Components

1. [x] `app-sidenav` unter `src/app/components/app-shell/app-sidenav` anlegen.
2. [x] `app-toolbar` unter `src/app/components/app-shell/app-toolbar` anlegen.
3. [x] Sidebar-Navigation mit Links für Dashboard, Schichtplan und Mitarbeiter anlegen.
4. [x] Toolbar mit Menübutton und App-Titel anlegen.
5. [x] Tests für Sidebar und Toolbar ergänzen.

Schritte 3: App-Layout

1. [x] `app.ts`, `app.html` und `app.scss` auf ein Material-Sidenav-Layout umbauen.
2. [x] Responsive Verhalten für Desktop und kleinere Bildschirme vorbereiten.
3. [x] App-Test an das neue Layout anpassen.

Schritte 4: Abschluss

1. [x] `projekt-stand.md` nach Umsetzung aktualisieren.
2. [x] `todo_naechste.md` nach Umsetzung abhaken oder in erledigte Todos verschieben.
3. [x] `npm test` erfolgreich ausführen.
4. [x] `npm run build` erfolgreich ausführen.

Erledigt wenn:

- [x] Die App zeigt eine Material-Toolbar und eine Material-Sidebar.
- [x] Die Sidebar liegt in `app-sidenav`.
- [x] Die Toolbar liegt in `app-toolbar`.
- [x] Die Links Dashboard, Schichtplan und Mitarbeiter sind sichtbar.
- [x] Die Navigation funktioniert über Angular Routes.
- [x] Die echten Seiten liegen unter `src/app/pages`.
- [x] `npm test` läuft erfolgreich.
- [x] `npm run build` läuft erfolgreich.

## 2. Done Todo: Firebase-Grundlage einbinden

Ziel: Firebase und Firestore werden technisch in die Angular-App eingebunden. Login, Benutzerprofil und Berechtigungen werden noch
nicht umgesetzt, sondern erst im nächsten Todo vorbereitet.

Betroffene Dateien:

- package.json
- package-lock.json
- src/app/app.config.ts
- src/environments/environment.ts
- src/environments/environment.office-prod.ts
- src/environments/firebase-config.ts
- src/app/commons/tokens/firebase.tokens.ts
- src/app/services/firebase/
- docs/projekt-stand.md

Schritte 1: Dependencies und Konfiguration

1. [x] Firebase/AngularFire Dependencies installieren.
2. [x] Firebase-Konfiguration vorbereiten.
3. [x] Environment-Dateien für Firebase anlegen.
4. [x] Firebase-Konfiguration über `environment.firebase` bereitstellen.

Schritte 2: AngularFire Provider

1. [x] Firebase App Provider in `app.config.ts` einbinden.
2. [x] Auth Provider in `app.config.ts` einbinden.
3. [x] Firestore Provider in `app.config.ts` einbinden.
4. [x] Firestore mit lokalem Cache vorbereiten.

Schritte 3: Firebase-Struktur

1. [x] Tokens für Auth und Firestore anlegen.
2. [x] Firebase-nahe Service-Struktur unter `src/app/services/firebase` vorbereiten.
3. [x] Noch keine Login- oder Registrierungslogik umsetzen.

Schritte 4: Abschluss

1. [x] `projekt-stand.md` nach Umsetzung aktualisieren.
2. [x] `npm test` erfolgreich ausführen.
3. [x] `npm run build` erfolgreich ausführen.

Erledigt wenn:

- [x] Firebase und AngularFire sind installiert.
- [x] Firebase-Konfiguration liegt in den Environment-Dateien.
- [x] Firebase, Auth und Firestore werden in `app.config.ts` bereitgestellt.
- [x] Firebase Tokens sind vorbereitet.
- [x] Firebase-Service-Ordner ist vorbereitet.
- [x] Es gibt noch keine Registrierung in dieser App.
- [x] `npm test` läuft erfolgreich.
- [x] `npm run build` läuft erfolgreich.

## 3. Done Todo: Login und Benutzerberechtigungen vorbereiten

Ziel: Bestehende Firebase-Benutzer können sich anmelden. Registrierung erfolgt nicht in dieser App. Nach erfolgreichem Login wird
das vorhandene Benutzerprofil aus `benutzer/{uid}` gelesen. Das Profil enthält eine Benutzerrolle und steuert erlaubte
App-Bereiche sowie erlaubte Firmen-/Filial-Zugriffe. Die Rolle bleibt zusätzlich am Benutzer gespeichert; die Bereichsfreigaben
richten sich derzeit nach `erlaubteBereiche`.

Betroffene Dateien:

- package.json
- package-lock.json
- src/app/app.routes.ts
- src/app/app.ts
- src/app/guards/auth.guard.ts
- src/app/guards/bereich.guard.ts
- src/app/services/firebase/auth.service.ts
- src/app/services/domain/benutzer.service.ts
- src/app/stores/app/benutzer.store.ts
- src/app/commons/models/app/firebase-error.types.ts
- src/app/commons/models/domain/benutzer.ts
- src/app/commons/models/app/app-bereich.ts
- src/app/commons/utils/errors/firebase-error-message.ts
- src/app/pages/auth/login-page/
- docs/projekt-stand.md

Schritte 1: Auth-Service und Benutzer-State

1. [x] Benutzer-Domainmodell für vorhandene Benutzerprofile anlegen.
2. [x] App-Bereich-Typ für erlaubte Bereiche anlegen.
3. [x] Benutzerrollen `filiale`, `office` und `master` im Benutzerprofil abbilden.
4. [x] AuthService für Login, Logout und Auth-State erstellen.
5. [x] BenutzerService für lesenden Zugriff auf `benutzer/{uid}` erstellen.
6. [x] BenutzerStore mit `benutzerProfil`, `inProgress` und `error` anlegen.
7. [x] Benutzerprofil nach Login aus Firestore unter `benutzer/{uid}` lesen.
8. [x] Keine Registrierung und kein Anlegen von Benutzerprofilen in dieser App umsetzen.

Schritte 2: Login und Routing

1. [x] Loginseite mit E-Mail/Passwort-Formular erstellen.
2. [x] Formularvalidierung ergänzen.
3. [x] Loginseite in den Routes eintragen.
4. [x] AuthGuard für geschützte App-Routen anlegen.
5. [x] BereichGuard für `erlaubteBereiche` anlegen.
6. [x] Nach erfolgreichem Login zum Dashboard weiterleiten.
7. [x] Logout-Möglichkeit in der App-Shell vorbereiten.

Schritte 3: Berechtigungen und Datenzugriff

1. [x] Sidebar-Navigation auf `erlaubteBereiche` einschränken.
2. [x] Routen mit Bereich-Daten versehen, z. B. `data: { bereich: 'mitarbeiter' }`.
3. [x] Datenzugriff später über `zugriffe` mit `firmaId` und `filialIds` einschränken.
4. [x] Firestore Rules für serverseitige Absicherung einplanen.

Schritte 4: Fehler, Tests und Abschluss

1. [x] Firebase-Fehler benutzerfreundlich anzeigen.
2. [x] Tests für Service, Store, Guards und Loginformular ergänzen.
3. [x] `projekt-stand.md` nach Umsetzung aktualisieren.
4. [x] `npm test` erfolgreich ausführen.
5. [x] `npm run build` erfolgreich ausführen.

Erledigt wenn:

- [x] Bestehende Benutzer können sich mit E-Mail und Passwort einloggen.
- [x] Die App legt keine Benutzerprofile an.
- [x] Vorhandenes Benutzerprofil wird aus `benutzer/{uid}` gelesen.
- [x] Sidebar und Routen richten sich nach `erlaubteBereiche`.
- [x] Datenzugriff kann über `zugriffe` mit `firmaId` und `filialIds` eingeschränkt werden.
- [x] App-Routen sind für nicht angemeldete Benutzer geschützt.
- [x] Firebase-Fehler werden benutzerfreundlich angezeigt.
- [x] `npm test` läuft erfolgreich.
- [x] `npm run build` läuft erfolgreich.

## 4. Done Todo: Systemverwaltung

> **Status am 23.09.2026:** Die Systemverwaltungsseite enthält die Bereiche Datenstruktur anlegen, Benutzer anlegen und Benutzer
> verwalten. Die Datenstruktur-Anlage, Benutzeranlage und Bearbeitung bestehender Benutzerprofile sind abgeschlossen, deployed und
> mit realen Daten geprüft.

### 4.1 Datenstruktur anlegen

#### Ziel

Ein Master kann die Hierarchie Unternehmer, Firma und Filiale in einem dreistufigen Material-Stepper auswählen beziehungsweise neu
anlegen. Neu angelegte Einträge werden direkt in Firestore gespeichert, in den jeweiligen Store übernommen und für den nächsten
Schritt ausgewählt.

#### Betroffene Dateien

- src/app/commons/models/domain/adresse.ts
- src/app/commons/models/domain/kontakt.ts
- src/app/commons/models/domain/unternehmer.ts
- src/app/commons/models/domain/firma.ts
- src/app/commons/models/domain/filiale.ts
- src/app/services/domain/unternehmer.service.ts
- src/app/services/domain/firma.service.ts
- src/app/services/domain/filiale.service.ts
- src/app/stores/domain/unternehmer.store.ts
- src/app/stores/domain/firma.store.ts
- src/app/stores/domain/filiale.store.ts
- src/app/pages/systemverwaltung-page/datenstruktur-page/
- firestore.rules
- rules-tests/
- docs/projekt-stand.md

#### Schritt 1: Stepper und UI-Grundlage

- [x] Dreistufigen Material-Stepper für Unternehmer, Firma und Filiale anlegen.
- [x] Auswahl, vorbereitete Neuanlage, Navigation und Validierung darstellen.
- [x] Filialanlage und Hierarchie-Zusammenfassung als UI-Dummy darstellen.
- [x] Responsive horizontale und vertikale Ausrichtung umsetzen.
- [x] Manuelle Sichtprüfung des UI-Dummys abschließen.

#### Schritt 2: Unternehmer auswählen und anlegen

- [x] Gemeinsame Modelle `IAdresse` und `IKontakt` anlegen.
- [x] Unternehmermodell mit `anzeigename`, eingebetteter `IPerson` sowie Anlage-, Dokument-, Eintrags- und Ergebnis-Typen anlegen.
- [x] `UnternehmerService` und `UnternehmerStore` für Laden und Anlegen umsetzen.
- [x] Die nächste Unternehmernummer aus der vollständig geladenen Liste mit `max(nummer) + 1` bestimmen.
- [x] Neue Unternehmer unter `unternehmer/{unternehmerId}` mit automatischer Dokument-ID, `aktiv`, `erstelltAm` und
      `aktualisiertAm` speichern.
- [x] Unternehmerdialog mit Anzeigename, Vorname, Nachname, Adresse sowie optionaler E-Mail-Adresse und Telefonnummer umsetzen.
- [x] Pflichtfelder, E-Mail-Adresse und ausschließlich aus Leerzeichen bestehende Eingaben validieren.
- [x] Vorhandene Unternehmer über ein Select auswählen und den Dialog über `Unternehmer anlegen` öffnen.
- [x] Neu angelegte Unternehmer in die Store-Liste übernehmen und automatisch auswählen.
- [x] Schritt 2 erst nach einer gültigen Unternehmerauswahl freigeben.
- [x] Firestore Rules und Rules-Tests für das Schreibrecht aktiver Master erweitern und deployen.

#### Schritt 3: Firma auswählen und anlegen

- [x] Firmenmodell mit getrenntem `anzeigename` und `firmenname` sowie Anlage-, Dokument-, Eintrags- und Ergebnis-Typen festlegen.
- [x] Firmen des ausgewählten Unternehmers laden und sortiert im Store halten.
- [x] Firma-Service und Firma-Store für Laden und Anlegen umsetzen.
- [x] Dialog zum Anlegen einer Firma unter dem ausgewählten Unternehmer erstellen.
- [x] Neue Firma in die Store-Liste übernehmen und automatisch auswählen.
- [x] Filialschritt erst nach einer gültigen Firmenauswahl freigeben.

#### Schritt 4: Filiale anlegen

- [x] Filialmodell mit getrenntem `anzeigename` und `filialname` sowie Anlage-, Dokument-, Eintrags- und Ergebnis-Typen festlegen.
- [x] Filialen der ausgewählten Firma laden und im Store halten.
- [x] Filiale-Service und Filiale-Store für Laden und Anlegen umsetzen.
- [x] Dialog zum Anlegen einer Filiale unter der ausgewählten Firma erstellen.
- [x] Angelegte Filiale in die Store-Liste übernehmen und in der Zusammenfassung anzeigen.
- [x] Vollständige Hierarchie Unternehmer, Firma und Filiale abschließend bestätigen.

#### Tests und Abschluss

- [x] Dialog-, Service-, Store- und Stepper-Tests für die Unternehmer-Anlage ergänzen.
- [x] `npm test`, `npm run test:rules` und `npm run build` für die Unternehmer-Anlage erfolgreich ausführen.
- [x] Unternehmeranlage manuell gegen Firestore prüfen.
- [x] Service-, Store-, Dialog- und Stepper-Tests für die Firmenanlage ergänzen.
- [x] Service-, Store-, Dialog- und Stepper-Tests für die Filialanlage ergänzen.
- [x] Vollständige Datenstruktur-Anlage manuell gegen Firestore prüfen.
- [x] `projekt-stand.md` um den technischen Stand der Filialanlage aktualisieren.
- [x] `npm test`, `npm run test:rules` und `npm run build` für den Gesamtablauf erfolgreich ausführen.

#### Erledigt, wenn

- [x] Der Stepper stellt die drei Hierarchiestufen verständlich und responsiv dar.
- [x] Ein Unternehmer kann ausgewählt oder neu angelegt werden.
- [x] Eine Firma kann für den ausgewählten Unternehmer ausgewählt oder neu angelegt werden.
- [x] Eine Filiale kann technisch für die ausgewählte Firma angelegt werden.
- [x] Die vollständige Hierarchie wird korrekt in Firestore gespeichert, im UI zusammengefasst und nach einem Anwendungsneustart
      erneut geladen.
- [x] Der reale Gesamtablauf sowie Tests, Rules-Tests und Build sind erfolgreich.

### 4.2 Benutzer anlegen

#### Ziel

Ein serverseitig bestätigter Master kann einen Benutzer mit Anzeigename, automatisch gebildetem Anmeldenamen, Rolle,
Anfangspasswort, erlaubten Bereichen und Datenzugriffen anlegen. Die technische Firebase-Adresse wird dabei automatisch erzeugt.
Die Datenzugriffe folgen der Hierarchie `unternehmer/{unternehmerId}/firma/{firmaId}/filiale/{filialId}`. Eine Selbstregistrierung
bleibt ausgeschlossen und die Sitzung des Masters bleibt erhalten.

#### Betroffene Dateien

- src/app/commons/models/domain/benutzer.ts
- src/app/commons/models/domain/datenzugriff.ts
- src/app/pages/systemverwaltung-page/benutzer-page/datenzugriff-selector/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-anlage/
- src/app/services/domain/benutzer.service.ts
- src/app/stores/app/stammdaten.store.ts
- src/app/services/domain/datenzugriff.service.ts
- src/app/stores/domain/benutzer-verwaltung.store.ts
- functions/src/index.ts
- firestore.rules
- rules-tests/
- docs/projekt-stand.md

#### Schritt 1: Systemverwaltungszugang und Benutzerformular

- [x] Systemverwaltungsroute, Navigation und Client-Guards für berechtigte Master-Benutzer umsetzen.
- [x] Formular mit Zugangsdaten, Bereichs-Checkboxen und Datenzugriff-Auswahl anlegen.
- [x] Anfangspasswort mit mindestens acht Zeichen und Ein-/Ausblendfunktion erfassen, aber nicht in Firestore speichern.
- [x] Formularvalidierung und Schutz vor doppeltem Absenden umsetzen.
- [x] Während der Benutzeranlage das vollständige Formular einschließlich eigenständig verwalteter Unterkomponenten sperren und
      nach Erfolg oder Fehler wieder aktivieren.
- [x] Formular und Absendezustand nach erfolgreicher Anlage zurücksetzen und die Erfolgsmeldung erhalten.
- [x] Passwortänderung unter `/passwort` mit erneuter Authentifizierung und Passwortbestätigung umsetzen.

#### Schritt 2: Rollen und Datenzugriffe

- [x] Wiederverwendbare Material-Selects für Unternehmer, Firmen und Filialen an echte Firebase-Daten anbinden.
- [x] Rollenabhängige Auswahl umsetzen: Filiale genau eine vollständige Zuordnung, Office eine Unternehmerauswahl und mehrere
      Firmen beziehungsweise Filialen, Master ohne Datenzuordnung.
- [x] Abhängige Auswahlen bereinigen und bereits geladene Listen nach vollständigem Pfad zwischenspeichern.
- [x] Lade-, Leer- und Fehlerzustände der Datenlisten getrennt vom Anlagezustand verwalten.
- [x] Im gemeinsamen Auswahlmodell und in den Firestore-Dokumenten durchgehend `anzeigename` verwenden.
- [x] Ausgewählte Zugriffe in Formularvalidierung und Anlage-Payload übernehmen.
- [x] Firmen- und Filialzuordnungen im Backend gegen die Firestore-Hierarchie prüfen.
- [x] Office-Firmenfreigabe festlegen: Firmen und Filialen werden explizit zugeordnet; neue Filialen werden nicht automatisch
      freigegeben.

#### Schritt 3: Konto und Profil sicher anlegen

- [x] Store, Service und Callable Function für die Benutzeranlage umsetzen.
- [x] Anmeldung, aktives Profil und Master-Rolle serverseitig prüfen.
- [x] Auth-Konto und Profil unter `benutzerprofil/{uid}` mit dem Admin SDK sicher anlegen.
- [x] Ohne erfolgreich gespeichertes Profil kein neues Auth-Konto aktivieren und Fehlerfälle kontrolliert bereinigen.
- [x] Vereinfachte Function ohne `zugriffsIndex` deployen; Deployment vom Benutzer bestätigt.
- [x] Vereinfachte Rules ohne `zugriffsIndex` deployen; Deployment vom Benutzer bestätigt.
- [x] Vorhandenes Master-Profil prüfen; eine Datenmigration war nicht erforderlich.

#### Schritt 4: Rechte und realen Gesamtablauf absichern

- [x] Aktive Master für alle benötigten Collections berechtigen.
- [x] Office- und Filialprofile lesend auf zugeordnete Hierarchien samt Untercollections begrenzen.
- [x] Direkten Filial-Lesetest ausführen: eigene Filiale erlaubt, andere Filiale derselben Firma gesperrt.
- [x] Lesen und Schreiben der Altanwendung nach dem Rules-Deployment bestätigen.
- [x] Office-Konten das Aktualisieren zugeordneter Firmen- und Filialdokumente erlauben; Anlegen, Löschen und Schreiben in
      Untercollections weiterhin sperren.
- [x] Filialkonten vorerst ausschließlich lesend auf ihre zugeordnete Hierarchie begrenzen.
- [x] Aktualisierte Firestore Rules mit den Office-Schreibrechten erfolgreich deployen.
- [x] Office-Zugriffe und Unterdokumente mit realen Testkonten prüfen.

#### Tests und Abschluss

- [x] Service-, Store-, Function-, Rules- und Formulartests für die umgesetzte Benutzeranlage ergänzen.
- [x] Fehlerfälle einschließlich fehlgeschlagener Rückabwicklung durch Backend-Tests prüfen und manuelle Nachbearbeitung
      dokumentieren.
- [x] Erfolgreiche Benutzeranlage, Anmeldung, Bereichsfreigabe, Systemverwaltungssperre, Passwortwechsel und erneute Anmeldung vom
      Benutzer bestätigen.
- [x] Den aktuellen Gesamtablauf mit echten Unternehmer-, Firmen- und Filialzuordnungen prüfen.
- [x] Vereinbarte Office- und Filial-Schreibrechte mit Firestore-Emulator-Tests prüfen.
- [x] `projekt-stand.md` nach Abschluss aktualisieren.
- [x] `npm test`, `npm run test:rules` und `npm run build` abschließend erfolgreich ausführen.

#### Erledigt, wenn

- [x] Das Rollenmodell ist vollständig umgesetzt und die vereinbarten Schreibrechte sind abgesichert.
- [x] Der Master kann einen Benutzer mit echten Unternehmer-, Firmen- und Filialzuordnungen anlegen.
- [x] Die Zuordnungen werden vollständig gespeichert und serverseitig geprüft.
- [x] Benutzer können `userRole`, `erlaubteBereiche` und `zugriffe` nicht selbst über den Client verändern.
- [x] Es gibt keine öffentliche Selbstregistrierung.
- [x] Der aktuelle Gesamtablauf ist deployed und mit realen Daten erfolgreich geprüft.

### 4.3 Bestehende Benutzerprofile verwalten

#### Ziel

Ein Master kann vorhandene Profile aus `benutzerprofil` auswählen und deren Anzeigename, Aktivstatus, erlaubte Bereiche und
getrennt davon die Datenzuordnung bearbeiten. Die Benutzerrolle, E-Mail-Adresse und der Firebase-Auth-Status werden nicht
verändert.

#### Betroffene Dateien

- src/app/commons/models/domain/benutzer.ts
- src/app/services/domain/benutzer.service.ts
- src/app/stores/app/stammdaten.store.ts
- src/app/stores/domain/benutzer-verwaltung.store.ts
- src/app/pages/systemverwaltung-page/systemverwaltung-page.ts
- src/app/pages/systemverwaltung-page/systemverwaltung-page.html
- src/app/pages/systemverwaltung-page/systemverwaltung-page.spec.ts
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-bearbeiten-dialog/
- firestore.rules
- rules-tests/
- docs/projekt-stand.md

#### Schritt 1: Datenmodell vorbereiten

- [x] `IBenutzerProfilEintrag` für ein Benutzerprofil mit der Dokument-ID als `uid` ergänzen.
- [x] `IBenutzerProfilAktualisierung` für die direkt bearbeitbaren Profilfelder ergänzen.
- [x] Benutzerrolle, E-Mail-Adresse und Passwort bewusst aus dem Aktualisierungsmodell ausschließen.

#### Schritt 2: Benutzerprofile laden und im Store verwalten

- [x] Alle Benutzerprofile für den Master aus `benutzerprofil` laden und die Dokument-ID als `uid` abbilden.
- [x] Benutzer-Verwaltungs-Store um Profilbestand, Auswahl, Ladezustand und Aktualisierungsstatus erweitern.
- [x] Leere Liste, Ladefehler und erfolgreichen Ladezustand unterscheidbar darstellen.

#### Schritt 3: Benutzerprofil auswählen

- [x] Eigenständigen UI-Dummy unter `systemverwaltung-page/benutzer-page/benutzer-verwaltung` anlegen.
- [x] Leeres Benutzer-Select und deaktivierten Button `Benutzer bearbeiten` ohne produktive Mockdaten vorbereiten.
- [x] Benutzer über ein `mat-select` auswählen und die `uid` als Select-Wert verwenden.
- [x] Anzeigename und E-Mail-Adresse als verständliche Bezeichnung im Benutzer-Select anzeigen.
- [x] Den Bearbeiten-Button erst nach einer gültigen Benutzerauswahl aktivieren.
- [x] Das ausgewählte `IBenutzerProfilEintrag` an den Bearbeitungsdialog übergeben.

#### Schritt 4: Benutzerprofil bearbeiten und speichern

- [x] Bearbeitungsdialog für Anzeigename, Aktivstatus, erlaubte Bereiche und Datenzugriffe anlegen; die bestehende Rolle nur
      lesend anzeigen.
- [x] Den Bereich `systemverwaltung` aus der unveränderlichen Rolle ableiten: für Master fest aktiviert, für Office und Filiale
      fest deaktiviert.
- [x] Den vorhandenen `DatenzugriffSelector` wiederverwenden und rollenabhängige Validierung aus der Benutzeranlage übernehmen.
- [x] Firebase-Service um geschützte Callable-Aufrufe für Profildaten und Datenzuordnungen erweitern.
- [x] Beim Speichern `aktualisiertAm` mit einem Server-Timestamp setzen.
- [x] Aktualisierten Eintrag ohne erneutes Laden in die Store-Liste übernehmen.
- [x] Erfolgs-, Fehler-, Lade- und Speicherzustand in der Oberfläche anzeigen.

#### Schritt 5: Selbstschutz und spätere Auth-Erweiterung

- [x] Verhindern, dass ein Master sich selbst deaktiviert; Rollenänderungen generell nicht zulassen.
- [x] Firestore Rules beziehungsweise Backend-Schutz für erlaubte Profilaktualisierungen gezielt testen.
- [x] Direkte Client-Schreibzugriffe auf Benutzerprofile vollständig sperren und Änderungen ausschließlich über Callable
      Functions ausführen.
- [x] Festlegen, wie angemeldete Benutzer geänderte Bereiche und Zugriffe ohne erneute Anmeldung erhalten: Das aktuell
      bearbeitende Masterprofil wird sofort im lokalen Store aktualisiert; andere bereits angemeldete Konten erhalten UI-Freigaben
      spätestens nach einem Neuladen, während die Rules den neuen Profilstand sofort auswerten.
- [x] E-Mail-Änderungen bleiben einer späteren Cloud Function vorbehalten, die Firebase Auth und Firestore gemeinsam aktualisiert.
- [x] Eine vollständige Kontosperre bleibt einer späteren Cloud Function vorbehalten, die Firebase Auth `disabled` und das
      Profilfeld `aktiv` synchronisiert.

#### Tests und Abschluss

- [x] Service- und Store-Tests für Laden, Aktualisieren und Fehlerfälle ergänzen.
- [x] Dialog- und Seitentests für Auswahl, Validierung, Speichern und Selbstschutz ergänzen.
- [x] Profilbearbeitung mit einem realen Testkonto prüfen.
- [x] `projekt-stand.md` nach Abschluss aktualisieren.
- [x] `npm test`, `npm run test:rules` und `npm run build` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Ein Master kann ein bestehendes Benutzerprofil über das Select auswählen.
- [x] Anzeigename, Aktivstatus, erlaubte Bereiche und Datenzugriffe können sicher aktualisiert werden; die Benutzerrolle bleibt
      unverändert.
- [x] E-Mail-Adresse, Passwort und Firebase-Auth-Status bleiben in dieser Ausbaustufe unverändert.
- [x] Der Master kann sich nicht selbst deaktivieren; Rollen können nicht über die Profilbearbeitung verändert werden.
- [x] Die aktualisierte Store-Liste und Oberfläche zeigen den gespeicherten Stand ohne erneutes Laden.
- [x] Tests, Rules-Tests, Build und manuelle Prüfung sind erfolgreich.

### 4.4 Benutzerkonten neu zuordnen und löschen

#### Ziel

Ein Master kann die Datenzuordnung vorhandener Office-, Filial- und Mitarbeiterkonten vollständig neu auswählen oder das Konto
endgültig löschen. Verwaiste Firmen- oder Mitarbeiterreferenzen verhindern die Neuzuordnung oder Löschung eines
Mitarbeiterkontos nicht.

#### Betroffene Dateien

Änderungen:

- `functions/src/index.ts`
- `functions/src/delete-benutzer.ts`
- `functions/src/delete-benutzer.spec.ts`
- `src/app/commons/models/domain/benutzer.ts`
- `src/app/pages/systemverwaltung-page/benutzer-page/datenzugriff-selector/`
- `src/app/commons/utils/errors/firebase-error-message.ts`
- `src/app/services/firebase/benutzer-verwaltung.service.ts`
- `src/app/stores/app/stammdaten.store.ts`
- `src/app/stores/domain/benutzer-verwaltung.store.ts`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-bearbeiten-dialog/`
- zugehörige Tests und `docs/projekt-stand.md`

Neu hinzuzufügen:

- `functions/src/update-mitarbeiter-zuordnung.ts`
- `functions/src/update-mitarbeiter-zuordnung.spec.ts`
- `functions/src/update-benutzer-profil.ts`
- `functions/src/update-benutzer-profil.spec.ts`
- `functions/src/update-benutzer-datenzuordnung.ts`
- `functions/src/update-benutzer-datenzuordnung.spec.ts`

#### Schritt 1: Vorhandene Zuordnung darstellen

- [x] Unternehmer, Firma und fachlichen Mitarbeiter im Bearbeitungsdialog lesend anzeigen.
- [x] Nicht mehr auflösbare Referenzen mit ihrer gespeicherten ID kenntlich machen.

#### Schritt 2: Mitarbeiterkonto neu zuordnen

- [x] Unternehmer, davon abhängige Firma und aktiven, noch nicht verknüpften Mitarbeiter auswählbar machen.
- [x] Alte Verknüpfung, neue Verknüpfung und Benutzerprofil serverseitig in einer Transaktion aktualisieren.
- [x] Die Aktion ausschließlich für aktive Master und Benutzerprofile der Rolle `mitarbeiter` zulassen.

#### Schritt 3: Office- und Filialkonten neu zuordnen

- [x] Vorhandene Datenzuordnungen zunächst lesend anzeigen und erst über `Zuordnung ändern` zur Bearbeitung freigeben.
- [x] Office-Zuordnungen auf einen Unternehmer sowie mindestens eine vollständige Firmen-/Filialzuordnung begrenzen.
- [x] Filialzuordnungen auf genau einen Unternehmer, eine Firma und eine Filiale begrenzen.
- [x] Die neue Zuordnung durch eine Callable Function serverseitig prüfen und speichern.

#### Schritt 4: Benutzerkonto löschen

- [x] Für Office-, Filial- und Mitarbeiterkonten eine ausdrückliche Sicherheitsabfrage vor der endgültigen Löschung anzeigen.
- [x] Masterkonten von der Löschaktion ausschließen.
- [x] Zuerst das Firebase-Auth-Konto und danach Profil und Mitarbeiterverknüpfung entfernen.
- [x] Das gelöschte Profil unmittelbar aus dem lokalen Profilbestand entfernen.

#### Tests und Abschluss

- [x] Function-, Service-, Store- und Dialogtests für Neuzuordnung, Löschung und Fehlerfälle ergänzen.
- [x] Vollständige Angular-Testsuite, Functions-Tests, Functions-Build und Master-Build erfolgreich ausführen.
- [x] `projekt-stand.md` mit dem neuen Verhalten aktualisieren.

#### Erledigt, wenn

- [x] Jedes Mitarbeiterkonto kann einem beliebigen verfügbaren fachlichen Mitarbeiter neu zugeordnet werden.
- [x] Office- und Filialkonten können innerhalb ihrer Rollenregeln vollständig neu zugeordnet werden.
- [x] Office-, Filial- und Mitarbeiterkonten können vollständig gelöscht werden; Masterkonten nicht.
- [x] Verwaiste Mitarbeiterkonten können neu zugeordnet oder vollständig gelöscht werden.
- [x] Kein Löschablauf erzeugt vorübergehend ein authentifizierbares Konto ohne Pur-System-Profil.
- [x] Oberfläche und lokaler Profilbestand zeigen den bestätigten Serverstand unmittelbar an.

## 5. Done Todo: Verwaltung

### 5.1 Firmen- und Filialdaten bearbeiten

#### Ziel

Ein Office-Benutzer kann die Stammdaten seiner zugeordneten Firmen und Filialen unter `/verwaltung` auswählen und bearbeiten. Ein
Master kann denselben Bereich verwenden, wenn `verwaltung` in seinen erlaubten Bereichen enthalten ist. Filialkonten erhalten
keinen Zugriff auf diesen Verwaltungsbereich. Bestehende Dokumente werden aktualisiert; Firmen, Filialen und Unterdokumente können
hier weder angelegt noch gelöscht werden.

#### Betroffene Dateien

- src/app/commons/models/app/app-bereich.ts
- src/app/commons/models/domain/firma.ts
- src/app/commons/models/domain/filiale.ts
- src/app/commons/constants/firebase.constants.ts
- src/app/commons/tokens/firebase.tokens.ts
- src/app/components/app-shell/app-sidenav/
- src/app/components/app-shell/app-toolbar/
- src/app/guards/
- src/app/pages/verwaltung-page/
- src/app/services/core/loading.service.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/domain/benutzer.service.ts
- src/app/services/domain/unternehmer.service.ts
- src/app/services/domain/firma.service.ts
- src/app/services/domain/filiale.service.ts
- src/app/stores/domain/firma.store.ts
- src/app/stores/domain/filiale.store.ts
- src/app/stores/app/benutzer.store.ts
- src/app/stores/app/stammdaten.store.ts
- src/app/app.routes.ts
- functions/src/create-benutzer.ts
- firestore.rules
- rules-tests/
- docs/projekt-plan.md
- docs/projekt-stand.md

#### Schritt 1: Verwaltungsbereich und Rollenzugriff anlegen

- [x] `verwaltung` zusätzlich zu `systemverwaltung` als eigenen `TAppBereich` aufnehmen.
- [x] Backend-Validierung der erlaubten Bereiche um `verwaltung` erweitern.
- [x] Eigenständige `verwaltung-page` unter `src/app/pages/verwaltung-page` anlegen.
- [x] Route `/verwaltung` mit `authGuard` und `bereichGuard` anlegen, zusätzlich per Guard auf Office und Master beschränken und
      nicht berechtigte Benutzer zum Dashboard umleiten.
- [x] Navigationslink `Verwaltung` anhand von `erlaubteBereiche` in der Sidebar einblenden.
- [x] Filialkonten auch bei einem fehlerhaft gesetzten Bereichsschlüssel vom Verwaltungsbereich ausschließen.

#### Schritt 2: Zugeordnete Firmen und Filialen laden

- [x] Datenzugriffe aus dem angemeldeten Benutzerprofil als Grundlage für die erlaubten Dokumentpfade verwenden.
- [x] Zugeordnete Unternehmer, Firmen und Filialen gezielt über ihre Dokumentpfade laden; keine unbeschränkten Collection-Abfragen
      für Office verwenden.
- [x] Für Master eine Unternehmerauswahl bereitstellen und für Office den einzigen zugeordneten Unternehmer automatisch auswählen;
      Firmen- und Filialauswahl mit abhängigen Material-Selects aufbauen.
- [x] Auswahl beim Wechsel eines übergeordneten Eintrags konsistent zurücksetzen.
- [x] Lade-, Leer- und Fehlerzustände für die zugeordneten Stammdaten darstellen.

#### Schritt 3: Globalen Ladeindikator vereinheitlichen

- [x] Globalen Lade-Service mit Zähler für parallele Ladevorgänge anlegen.
- [x] Eine unbestimmte Progress-Bar am unteren Rand der App-Toolbar anzeigen.
- [x] Aktuelle Firestore-Lesevorgänge für Benutzerprofil, Unternehmer, Firmen und Filialen zentral registrieren.
- [x] Parallele Schreibvorgänge getrennt zählen und Firestore-Anlagen, Firestore-Aktualisierungen sowie die Benutzeranlage zentral
      registrieren.
- [x] Die zugängliche Beschriftung der Progress-Bar zwischen Laden, Speichern und überlappenden Vorgängen unterscheiden.
- [x] Lokale Ladetexte entfernen; lokale Fehler- und Leerzustände erhalten.
- [x] Service-, Toolbar- und Seitentests für den globalen Ladeindikator ergänzen.

#### Schritt 4: Firestore-Anbindung zentral strukturieren

- [x] Collection- und Dokumentpfade für Benutzerprofile, Unternehmer, Firmen und Filialen zentral definieren.
- [x] Technischen `FirestoreDbService` für Collection-Lesen, Dokument-Lesen, Anlegen, Merge-Aktualisieren und Server-Zeitstempel
      anlegen.
- [x] Angular-Injection-Kontext und globale Ladeanzeige innerhalb der technischen Firestore-Schicht kapseln.
- [x] `BenutzerService`, `UnternehmerService`, `FirmaService` und `FilialeService` auf den `FirestoreDbService` umstellen, ohne
      ihre öffentliche API zu ändern.
- [x] Offline-Strategien, Synchronisationsstatus, Migrationen und Batch-Schreibvorgänge bewusst für eine spätere
      Datenmanagement-Entscheidung ausklammern.
- [x] Tests für technische Firestore-Schicht und fachliche Services anpassen und ergänzen.

#### Schritt 5: Stammdaten für die Sitzung initialisieren

- [x] Nach dem Laden des Benutzerprofils einen app-weiten Stammdatenbestand initialisieren.
- [x] Für Master alle Unternehmer, Firmen, Filialen und Benutzerprofile einmalig laden.
- [x] Für Office- und Filialkonten ausschließlich die im Profil freigegebenen Unternehmer-, Firmen- und Filialdokumente laden.
- [x] Verwaltung, Systemverwaltung und Datenzugriffsauswahl aus dem gemeinsamen Sitzungsbestand versorgen.
- [x] Neu angelegte Unternehmer, Firmen, Filialen und Benutzerprofile ohne erneutes Laden in den Sitzungsbestand übernehmen.
- [x] Identische parallele Firestore-Leseaufträge zusammenfassen und den Sitzungsbestand bei Logout oder Benutzerwechsel
      zurücksetzen.
- [x] Service- und Store-Tests für vollständiges Master-Laden, eingeschränktes Office-Laden, Cache-Aktualisierung und Reset
      ergänzen.

#### Schritt 6: Firmendaten bearbeiten

- [x] Aktualisierungsmodell für bearbeitbare Firmendaten festlegen.
- [x] Bearbeitungsdialog für `anzeigename`, `firmenname`, Adresse und Kontaktdaten anlegen.
- [x] Dokument-ID, `nummer`, `aktiv`, `erstelltAm` und Hierarchiepfad nicht als bearbeitbare Felder anbieten.
- [x] `FirmaService` und `VerwaltungStore` um das Aktualisieren einer ausgewählten Firma erweitern.
- [x] Beim Speichern `aktualisiertAm` mit einem Server-Timestamp setzen.
- [x] Aktualisierte Firma ohne erneutes Laden in Verwaltungs- und Stammdatenbestand übernehmen.

#### Schritt 7: Filialdaten bearbeiten

- [x] Aktualisierungsmodell für bearbeitbare Filialdaten festlegen.
- [x] Bearbeitungsdialog für `anzeigename`, `filialname`, Adresse und Kontaktdaten anlegen.
- [x] Dokument-ID, `nummer`, `aktiv`, `erstelltAm` und Hierarchiepfad nicht als bearbeitbare Felder anbieten.
- [x] `FilialeService` und `VerwaltungStore` um das Aktualisieren einer ausgewählten Filiale erweitern.
- [x] Beim Speichern `aktualisiertAm` mit einem Server-Timestamp setzen.
- [x] Aktualisierte Filiale ohne erneutes Laden in Verwaltungs- und Stammdatenbestand übernehmen.

#### Schritt 8: Schreibrechte real prüfen

- [x] Zugeordnete Firma mit einem realen Office-Testkonto erfolgreich aktualisieren.
- [x] Zugeordnete Filiale mit einem realen Office-Testkonto erfolgreich aktualisieren.
- [x] Aktualisierung einer nicht zugeordneten Firma und Filiale ablehnen.
- [x] Anlegen und Löschen von Firmen und Filialen für Office ablehnen.
- [x] Schreiben in Filial-Untercollections für Office weiterhin ablehnen.
- [x] Schreibzugriffe eines Filialkontos weiterhin ablehnen.
- [x] Entscheiden, ob die aktuell vollständige Dokumentaktualisierung später durch feldgenaue Rules eingeschränkt werden soll.

#### Tests und Abschluss

- [x] Guard-, Routen- und Sidebar-Tests für Office, Master und Filiale ergänzen.
- [x] Service- und Store-Tests für das Laden und Aktualisieren von Firmendaten ergänzen.
- [x] Dialog- und Seitentests für Auswahl, Validierung und Speichern von Firmendaten ergänzen.
- [x] Service-, Store-, Dialog- und Seitentests für die Filialdaten-Aktualisierung ergänzen.
- [x] Firestore-Emulator-Tests für erlaubte und verbotene Aktualisierungen erfolgreich ausführen.
- [x] Den Verwaltungsablauf mit einem realen Office-Testkonto prüfen.
- [x] `projekt-plan.md` und `projekt-stand.md` nach Abschluss aktualisieren.
- [x] `npm test`, `npm run test:rules`, Functions-Tests und `npm run build` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Office und Master können den Bereich `/verwaltung` nur mit entsprechender Bereichsfreigabe öffnen.
- [x] Filialkonten können den Verwaltungsbereich nicht öffnen.
- [x] Office sieht ausschließlich die im Benutzerprofil zugeordneten Firmen und Filialen.
- [x] Bearbeitbare Firmen- und Filialdaten können gespeichert und ohne erneutes Laden angezeigt werden.
- [x] Office kann keine nicht zugeordneten Dokumente, Untercollections, Neuanlagen oder Löschungen schreiben.
- [x] Tests, Rules-Tests, Builds und reale manuelle Prüfung sind erfolgreich.

## 6. Done Todo: PWA-Grundlage und technischer Offline-Start

> **Historischer Stand:** Dieses Todo dokumentiert die damalige Trennung zwischen Office-Webanwendung und Filial-PWA. Der
> aktuelle Stand umfasst vier getrennte PWA-Varianten für Master, Office, Filiale und Mitarbeiter und ist in den
> [PWA-Konfigurationen](./matrizen/pwa-konfigurationen.md) beschrieben.

### Ziel

Pur Filiale wird als Progressive Web App installierbar und kann auf unterstützten Desktop- und Mobilgeräten wie eine eigenständige
Anwendung gestartet werden. Die App-Shell und die für den Start erforderlichen statischen Ressourcen stehen nach dem ersten
erfolgreichen Laden auch ohne Netzwerkverbindung zur Verfügung.

Neue Anwendungsversionen werden kontrolliert erkannt und übernommen. Die Oberfläche informiert verständlich über den
Netzwerkzustand, verfügbare Updates und Funktionen, die aktuell eine Verbindung benötigen. Pur Office bleibt davon getrennt als
normale Webanwendung ohne Service Worker nutzbar.

Der Angular Service Worker verwaltet ausschließlich die Anwendungsversion und statische Ressourcen. Fachliche Firestore-Daten
werden durch diesen Schritt weder dauerhaft gespeichert noch für Offline-Schreibvorgänge freigegeben.

### Betroffene Dateien

Änderungen:

- .firebaserc
- package.json
- package-lock.json
- angular.json
- src/index.html
- src/styles.scss
- src/app/app.config.ts
- src/app/app.ts
- src/app/app.html
- src/app/app.spec.ts
- src/app/components/app-shell/app-toolbar/
- src/app/commons/utils/errors/firebase-error-message.ts
- src/app/commons/utils/errors/firebase-error-message.spec.ts
- src/app/services/firebase/auth.service.ts
- src/app/services/firebase/auth.service.spec.ts
- src/app/services/firebase/benutzer-verwaltung.service.ts
- src/app/services/firebase/benutzer-verwaltung.service.spec.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/firebase/firestore-db.service.spec.ts
- src/environments/environment.ts
- src/environments/environment.office-prod.ts
- firebase.json
- docs/projekt-plan.md
- docs/projekt-stand.md

Neu hinzuzufügen:

- ngsw-config.json
- public/manifest.webmanifest
- public/manifests/pur-filiale/manifest.webmanifest
- public/icons/
- public/fonts/
- docs/matrizen/pwa-konfigurationen.md
- src/app/services/core/netzwerk-status.service.ts
- src/app/services/core/pwa-update.service.ts
- src/app/services/core/pwa-update.service.spec.ts
- src/environments/environment.filiale-prod.ts

### Schritt 1: PWA-Grundlage einrichten

- [x] Angular Service Worker als Projekt-Dependency ergänzen und ausschließlich für geeignete Produktions-Builds registrieren.
- [x] Service-Worker-Unterstützung in der Angular-Buildkonfiguration aktivieren.
- [x] `ngsw-config.json` für App-Shell, lazy geladene Anwendungsteile und statische Ressourcen anlegen.
- [x] Getrennte Web-App-Manifeste mit den Produktkennungen Pur Office und Pur Filiale sowie Start-URL, Darstellungsmodus,
      Theme-Farben und geeigneten Icons anlegen.
- [x] Manifest, Theme-Farbe und PWA-Metadaten in `index.html` einbinden.
- [x] Installation und normaler Webbetrieb bei fehlender Service-Worker-Unterstützung voneinander unabhängig halten.

### Schritt 2: App-Shell vollständig offline bereitstellen

- [x] Alle zum Start erforderlichen eigenen Ressourcen durch den Service Worker vorhalten.
- [x] Roboto-Schriften und Material Icons nicht mehr zur Laufzeit von Google laden, sondern als lokale statische Ressourcen
      ausliefern.
- [x] Sicherstellen, dass Loginseite, App-Shell und bereits geladene lazy Routen nach einem erfolgreichen Online-Aufruf ohne
      Netzwerk erneut geöffnet werden können.
- [x] Firebase-, Firestore- und Functions-Anfragen nicht als statische Anwendungsressourcen im Angular Service Worker
      zwischenspeichern.
- [x] Einen verständlichen Zustand anzeigen, wenn die App-Shell verfügbar ist, für die angeforderte Funktion aber eine
      Netzwerkverbindung benötigt wird.

### Schritt 3: Netzwerkzustand darstellen

- [x] Zentralen Service für den initialen Netzwerkzustand sowie `online`- und `offline`-Ereignisse anlegen.
- [x] Den Netzwerkzustand in der App-Shell sichtbar und barrierearm darstellen.
- [x] Netzwerkstatus nur als Hinweis verwenden; fehlgeschlagene Serverzugriffe weiterhin anhand ihres tatsächlichen Ergebnisses
      behandeln.
- [x] Aktionen, die zwingend Firebase Auth, Firestore oder Cloud Functions benötigen, offline verständlich sperren oder
      kontrolliert fehlschlagen lassen.
- [x] Rückkehr der Netzwerkverbindung anzeigen, ohne laufende Formulare oder Navigation ungefragt zurückzusetzen.

### Schritt 4: Anwendungsupdates kontrolliert übernehmen

- [x] Verfügbarkeit und Fehlerzustände des Angular Service Workers über `SwUpdate` behandeln.
- [x] Eine vollständig heruntergeladene neue Anwendungsversion in der App-Shell anzeigen.
- [x] Den Benutzer vor dem Wechsel der Anwendungsversion bestätigen lassen und anschließend die Seite vollständig neu laden.
- [x] Keine laufende Bearbeitung durch einen automatischen Reload unterbrechen.
- [x] Kritische Service-Worker-Fehler und nicht wiederherstellbare Versionszustände verständlich behandeln.
- [x] Auf Browsern ohne Service-Worker-Unterstützung keine Update-Aufrufe ausführen und keine Fehler im normalen Webbetrieb
      erzeugen.

### Schritt 5: Hosting und Auslieferung absichern

- [x] Getrennte Firebase-Hosting-Sites konfigurieren: `pur-office.web.app` für den normalen Web-Build und `pur-filiale.web.app`
      für den PWA-Build.
- [x] Getrennte Hosting-Targets und Deployment-Skripte für Office und Filiale einrichten.
- [x] Lokale und produktive Build-, Hosting- und Service-Worker-Varianten in einer PWA-Konfigurationsmatrix dokumentieren.
- [x] Firebase Hosting so konfigurieren, dass `index.html`, `ngsw.json`, Service Worker und gehashte Ressourcen mit passenden
      Cache-Headern ausgeliefert werden.
- [x] Sicherstellen, dass SPA-Rewrites Manifest-, Icon- und Service-Worker-Dateien nicht verdecken.
- [x] PWA ausschließlich über HTTPS beziehungsweise für lokale Tests über `localhost` prüfen.
- [x] Festlegen und dokumentieren, wie eine fehlerhafte Service-Worker-Version bei Bedarf deaktiviert oder ersetzt wird.

### Tests und Abschluss

- [x] Unit-Tests für Netzwerkstatus, Update-Erkennung, Update-Bestätigung und fehlende Service-Worker-Unterstützung ergänzen.
- [x] Getrennte Produktions-Builds erzeugen und prüfen, dass beide ihr jeweiliges Manifest und nur Pur Filiale `ngsw.json` sowie
      den Service Worker ausliefert; Icons und lokale Schriften sind enthalten.
- [x] Installierbarkeit auf mindestens einem unterstützten Desktop-Browser und einem unterstützten Mobilgerät beziehungsweise
      einer realistischen Mobilgeräte-Simulation prüfen.
- [x] App-Shell nach einem ersten Online-Aufruf bei deaktiviertem Netzwerk neu laden und manuell prüfen.
- [x] Update-Ablauf mit zwei aufeinanderfolgenden Produktions-Builds prüfen.
- [x] Normalen Webbetrieb ohne aktive Service-Worker-Unterstützung prüfen.
- [x] `projekt-stand.md` nach Abschluss aktualisieren.
- [x] `npm test` sowie die getrennten Office- und Filial-Produktionsbuilds erfolgreich ausführen.

### Erledigt, wenn

- [x] Pur Filiale kann auf unterstützten Geräten installiert und eigenständig gestartet werden.
- [x] App-Shell und statische Startressourcen funktionieren nach dem ersten erfolgreichen Laden offline.
- [x] Externe Schrift- und Icon-Anfragen verhindern den Offline-Start nicht.
- [x] Netzwerkzustand und verbindungsabhängige Funktionen werden verständlich dargestellt.
- [x] Eine neue vollständig geladene Anwendungsversion kann nach Benutzerbestätigung sicher übernommen werden.
- [x] Browser ohne Service-Worker- oder Installationsunterstützung können Pur Office weiterhin normal verwenden.
- [x] Tests, Produktions-Build und manuelle PWA-Prüfungen sind erfolgreich.

## 7. Done Todo: Mitarbeiterrolle und mobile Mitarbeiter-App

### 7.1 Rolle und App-Abgrenzung festlegen

#### Ziel

Vor der technischen Umsetzung werden die neue Auth-Rolle `mitarbeiter` und ihre Abgrenzung zu Filiale, Office und Master
verbindlich festgelegt. Ein Mitarbeiter kann auf seinem Handy einen optionalen eigenen Mitarbeiterzugang mit Firebase Auth und die
dafür vorgesehene mobile Mitarbeiter-App verwenden.

Ein Mitarbeiterzugang ist nicht mit dem fachlichen Mitarbeiterdatensatz einer Firma gleichzusetzen. Ein Mitarbeiterdatensatz kann
ohne Mitarbeiterzugang bestehen. Mitarbeiterstammdaten, die spätere optionale Verknüpfung beider Datensätze, Filialzuordnungen,
fachliche Mitarbeiterrollen, Dienstpläne, persönliche Fachaktionen und Push-Benachrichtigungen sind nicht Bestandteil dieses
Todos. Sie werden später fachlich geplant und in eigenen Todos umgesetzt.

#### Betroffene Dateien

Änderungen:

- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/matrizen/pwa-konfigurationen.md

#### Schritt 1: Rolle und Anmeldung festlegen

- [x] Festlegen, dass ein Mitarbeiter optional einen eigenen Mitarbeiterzugang mit Firebase Auth verwenden kann.
- [x] `mitarbeiter` als eigenständige vierte Auth-Rolle neben Filiale, Office und Master festlegen.
- [x] Festlegen, dass Mitarbeiterzugänge ausschließlich durch einen Master angelegt werden.
- [x] Festlegen, dass der Master die `erlaubteBereiche` eines Mitarbeiterzugangs wie bei den bestehenden Rollen zuweist.
- [x] Festlegen, dass Benutzer mit einem Mitarbeiterzugang die bestehenden Abläufe für Anmeldung, Abmeldung und Passwortänderung
      verwenden, der Master Mitarbeiterzugänge deaktiviert und bei einem vergessenen Passwort ein neues vorläufiges Passwort
      vergibt.

#### Schritt 2: Auslieferungsvariante Pur Mitarbeiter und App-Shell festlegen

- [x] `pur-mitarbeiter.web.app` als eigene Auslieferungsvariante für Mitarbeiterzugänge festlegen.
- [x] Die Mitarbeiter-App als installierbare, für Handys optimierte PWA festlegen.
- [x] Eine eigene App-Shell mit dem Titel „Pur Mitarbeiter“ und Navigation anhand der zugewiesenen `erlaubteBereiche` vorsehen.
- [x] Festlegen, dass die Hosting-Variante keine zusätzliche Rollenbeschränkung erzeugt.
- [x] Auch in Pur Mitarbeiter die vorhandenen Auth-, Bereichs- und besonderen Rollenguards verwenden.
- [x] Keine automatische Weiterleitung zwischen den Auslieferungsvarianten verwenden, damit keine Weiterleitungsschleifen
      entstehen.
- [x] Fachliche Mitarbeiterdaten und weitere Funktionen ausdrücklich auf spätere Todos verschieben.

#### Schritt 3: Technische Grenzen dokumentieren

- [x] Festlegen, dass die Auslieferungsvariante nur die App-Oberfläche bestimmt und keine fachlichen Datenrechte gewährt.
- [x] Festlegen, dass `erlaubteBereiche` und die für einzelne administrative Routen erforderlichen Rollen in den Guards geprüft
      werden und Datenzugriffe zusätzlich durch Backend und Firestore Rules abgesichert werden.
- [x] Bis zur späteren Freigabe von Mitarbeiterfunktionen nur Anmeldung, App-Shell und bereits vorhandene, ausdrücklich
      zugewiesene Bereiche bereitstellen.
- [x] Mitarbeiterzugang und fachlichen Mitarbeiterdatensatz als getrennte Konzepte festhalten.
- [x] Die spätere Verknüpfung mit einem Mitarbeiterdatensatz, Filialzuordnung, Dienstplandaten und Push-Benachrichtigungen
      ausdrücklich auf spätere Todos verschieben.

#### Tests und Abschluss

- [x] Rollenentscheidung und App-Abgrenzung im `projekt-plan.md` dokumentieren.
- [x] Prüfen, dass aus Todo 7 keine vorgezogene Entscheidung zu Mitarbeiterdaten, Filialzuordnungen, Dienstplänen oder Push
      hervorgeht.
- [x] Offene fachliche Folgethemen ausdrücklich festhalten und nicht als bereits entschieden darstellen.
- [x] `projekt-stand.md` und `matrizen/pwa-konfigurationen.md` an den entschiedenen Zielstand anpassen.

#### Erledigt, wenn

- [x] Mitarbeiterrolle, persönlicher Firebase-Auth-Zugang und Abgrenzung zu bestehenden Rollen sind festgelegt.
- [x] Mitarbeiterzugang und fachlicher Mitarbeiterdatensatz sind sprachlich und fachlich voneinander abgegrenzt.
- [x] Zweck, Hosting-Adresse und mobile Ausrichtung der Mitarbeiter-App sind beschrieben.
- [x] Die Grenzen zwischen Auslieferungsvariante und Berechtigungsprüfung sind dokumentiert.
- [x] Spätere fachliche Mitarbeiterfunktionen werden durch Todo 7 nicht vorweggenommen.

### 7.2 Benutzerrolle und persönliche Zugänge umsetzen

#### Ziel

Die Rolle `mitarbeiter` und persönliche Mitarbeiterzugänge werden gemäß den in 7.1 getroffenen Entscheidungen durchgängig in
Benutzerprofil, Benutzerverwaltung, Backend und Sicherheitsregeln umgesetzt. Die Rolle erhält noch keine fachlichen
Mitarbeiterdaten oder Funktionen und keine Rechte von Filiale, Office oder Master.

#### Betroffene Dateien

Änderungen:

- src/app/commons/models/app/app-bereich.ts
- src/app/commons/models/domain/benutzer.ts
- src/app/guards/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-anlage/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/
- src/app/services/domain/benutzer.service.ts
- src/app/services/firebase/auth.service.ts
- src/app/services/firebase/benutzer-verwaltung.service.ts
- src/app/stores/app/benutzer.store.ts
- src/app/stores/domain/benutzer-verwaltung.store.ts
- functions/src/
- firestore.rules
- rules-tests/
- docs/projekt-plan.md
- docs/projekt-stand.md

#### Schritt 1: Rolle und persönlichen Zugang abbilden

- [x] Den zwischenzeitlichen Rollenwert `personal` in Benutzerprofil, Formularen, Validierungen, Backend und Rules wieder durch
      `mitarbeiter` ersetzen.
- [x] Persönliche Mitarbeiterzugänge über den bestehenden kontrollierten Benutzeranlage-Ablauf erstellen.
- [x] Profile von Mitarbeiterzugängen zunächst ohne Verknüpfung zu einem fachlichen Mitarbeiterdatensatz oder einer
      Filialzuordnung speichern.
- [x] Rollenwechsel und Bearbeitung vorhandener Profile ohne unzulässige Restberechtigungen behandeln.
- [x] Vor dem Deployment vorhandene Profile mit `userRole: personal` kontrolliert zu `userRole: mitarbeiter` migrieren.

#### Schritt 2: Kontoabläufe absichern

- [x] Anlage, Aktivierung, Deaktivierung und erforderliche Bereinigung persönlicher Konten serverseitig absichern.
- [x] Erstanmeldung und Passwortänderung für Mitarbeiterzugänge in den bestehenden Auth-Ablauf integrieren.
- [x] Selbstregistrierung und die Verwendung gemeinsamer Filial-Zugangsdaten für Mitarbeiterzugänge ausschließen.

#### Tests und Abschluss

- [x] Unit-Tests für Rolle, Bereichsfreigaben, Kontoabläufe und App-Abgrenzung ergänzen.
- [x] Rules-Tests für noch nicht freigegebene fachliche Zugriffe von Mitarbeiterzugängen und deaktivierte Konten ergänzen.
- [x] Mitarbeiterzugangsanlage, Anmeldung, Deaktivierung und abgelehnte Rollenwechsel nach der Migration mit einem realen
      Testkonto prüfen.
- [x] Bestehende Rollen und Altanwendung durch Regressionstests unverändert absichern.
- [x] `projekt-plan.md` und `projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test`, `npm run test:rules` und `npm run test:functions` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Mitarbeiterzugänge verwenden nach Migration und Deployment die Rolle `mitarbeiter`.
- [x] Benutzer mit einem Mitarbeiterzugang können ausschließlich die in ihrem Profil freigegebenen Bereiche öffnen.
- [x] Profile von Mitarbeiterzugängen enthalten noch keine vorgezogene Verknüpfung zu fachlichen Mitarbeiterdatensätzen.
- [x] Noch nicht freigegebene Fachdaten sowie Office-, Filial- und Masterfunktionen bleiben gesperrt.
- [x] Konto- und Rollenänderungen sind nach dem Deployment serverseitig und durch Rules abgesichert.
- [x] Unit-, Backend- und Rules-Tests sowie reale Auth-Prüfungen sind erfolgreich.

### 7.3 Mitarbeiter-Build und Hosting einrichten

#### Ziel

Pur Mitarbeiter erhält innerhalb des bestehenden Angular-Projekts eine eigene, für Handys optimierte und installierbare
PWA-Auslieferungsvariante. Build, Manifest, Service Worker und Hosting bleiben von Pur Office und Pur Filiale getrennt. Die
bereits reservierte Hosting-Site wird erst veröffentlicht, wenn die Rollen- und Zugriffstrennung aus 7.2 sicher abgeschlossen ist.

#### Betroffene Dateien

Änderungen:

- .firebaserc
- angular.json
- firebase.json
- package.json
- src/app/app.config.ts
- docs/projekt-stand.md
- docs/matrizen/pwa-konfigurationen.md

Neu hinzuzufügen:

- public/manifests/pur-mitarbeiter/manifest.webmanifest
- src/environments/environment.mitarbeiter-prod.ts

#### Schritt 1: Build und Manifest konfigurieren

- [x] Eigenen Produktionsbuild unter `dist/pur-mitarbeiter/browser` konfigurieren.
- [x] Eigenes Manifest mit der Produktkennung Pur Mitarbeiter und geeigneten App-Icons ausliefern.
- [x] Eigenes Environment für die Auslieferungsvariante „Pur Mitarbeiter“ ergänzen.
- [x] Service Worker für Installation und Offline-App-Shell aktivieren.
- [x] Geeigneten lokalen Vorschau-Port festlegen und dokumentieren.

#### Schritt 2: Hosting und Skripte einrichten

- [x] Firebase-Hosting-Site `pur-mitarbeiter` im Projekt `pur-system` reservieren.
- [x] Hosting-Target `mitarbeiter` mit der reservierten Site verbinden.
- [x] Cache-Header und SPA-Rewrite für den Mitarbeiter-Build konfigurieren.
- [x] Skripte `build:mitarbeiter`, `pwa:pur-mitarbeiter` und `deploy:pur-mitarbeiter` mit eindeutiger Deployment-Bestätigung
      ergänzen.
- [x] Mitarbeiter-Build und bestehende Office-/Filial-Builds technisch getrennt halten.

#### Tests und Abschluss

- [x] Mitarbeiter-Build auf Manifest, Service Worker, Icons und lokale Schriften prüfen.
- [x] Offline-App-Shell lokal in Desktop- und mobiler Viewport-Größe prüfen.
- [x] PWA auf einem unterstützten Desktop- und einem physischen Mobilgerät installieren und eigenständig starten.
- [x] Office-, Filial- und Mitarbeiter-Builds sowie ihre getrennten Hosting-Ziele gemeinsam prüfen.
- [x] Mitarbeiter-Site erst nach Abschluss von 7.2 deployen und anschließend Hosting-Header sowie Updateverhalten prüfen.
- [x] `projekt-stand.md` und `matrizen/pwa-konfigurationen.md` nach der Umsetzung aktualisieren.
- [x] `npm test` und alle Produktionsbuilds erfolgreich ausführen.

#### Erledigt, wenn

- [x] Pur Mitarbeiter besitzt einen reproduzierbaren eigenen Produktionsbuild.
- [x] Manifest, Service Worker und Ausgabeordner sind von Office und Filiale getrennt.
- [x] Lokale Vorschau und bestätigtes Deployment verwenden ausschließlich den Mitarbeiter-Build.
- [x] Pur Mitarbeiter ist nach sicherem Abschluss von 7.2 unter `pur-mitarbeiter.web.app` installierbar.
- [x] Tests, Builds und manuelle Installationsprüfung sind erfolgreich.

## 8. Done Todo: Vereinfachte Anmeldung mit Anmeldename

### Ziel

Benutzer melden sich mit einem kurzen Anmeldenamen und ihrem Passwort an. Die technische Firebase-E-Mail-Adresse wird intern aus
dem normalisierten Namen, der Benutzerrolle und der gemeinsamen technischen Domain `@pur-system.invalid` gebildet. Beispielsweise
verwendet der sichtbare Anmeldename `harald.mischer-master` intern die Adresse `harald.mischer-master@pur-system.invalid`.

Im Login wird keine Rolle ausgewählt. Der Rollenbestandteil ist ein fester Teil des Anmeldenamens und dient ausschließlich der
eindeutigen technischen Kennung. Maßgeblich für Berechtigungen bleiben die in Firebase gespeicherte Benutzerrolle, der Aktivstatus
und die erlaubten Bereiche. Bestehende Testkonten werden bewusst nicht migriert; ein neuer Master und alle weiteren Zugänge werden
nach dem neuen Modell angelegt.

### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/benutzer.ts
- src/app/commons/utils/errors/firebase-error-message.ts
- src/app/commons/utils/errors/firebase-error-message.spec.ts
- src/app/components/app-shell/app-sidenav/
- src/app/pages/auth/login-page/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-anlage/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/
- src/app/pages/systemverwaltung-page/systemverwaltung-page.spec.ts
- src/app/services/domain/benutzer.service.ts
- src/app/services/firebase/auth.service.ts
- src/app/services/firebase/auth.service.spec.ts
- src/app/services/firebase/benutzer-verwaltung.service.spec.ts
- src/app/stores/app/benutzer.store.ts
- src/app/stores/app/benutzer.store.spec.ts
- src/app/stores/domain/passwort.store.spec.ts
- src/app/stores/domain/benutzer-verwaltung.store.ts
- src/app/stores/domain/benutzer-verwaltung.store.spec.ts
- functions/src/create-benutzer.ts
- functions/src/create-benutzer.spec.ts
- functions/src/index.ts
- docs/projekt-plan.md
- docs/projekt-stand.md

Neu hinzuzufügen:

- src/app/commons/utils/auth/technische-anmeldeadresse.ts
- src/app/commons/utils/auth/technische-anmeldeadresse.spec.ts
- functions/src/technische-anmeldeadresse.ts
- functions/src/technische-anmeldeadresse.spec.ts

### Schritt 1: Anmeldenamen und technische Adresse festlegen

- [x] Einen eigenständigen und unveränderlichen `anmeldename` im Profilmodell festlegen; der davon unabhängige Anzeigename darf
      weiterhin geändert werden.
- [x] Den Anmeldenamen nach dem Format `<normalisierter-name>-<rolle>` bilden, beispielsweise `harald.mischer-master`.
- [x] Den Namen kleinschreiben, Leerzeichen als Punkte normalisieren, vorhandene Punkte und Bindestriche erhalten, andere
      Sonderzeichen entfernen sowie Umlaute und `ß` nach einer eindeutigen Regel umschreiben.
- [x] Für alle Rollen die gemeinsame technische Domain `@pur-system.invalid` verwenden.
- [x] Vollständige Anmeldenamen rollenübergreifend eindeutig halten.
- [x] Sicherstellen, dass der Rollenbestandteil im Anmeldenamen keine Berechtigung gewährt.

### Schritt 2: Benutzeranlage umstellen

- [x] Den Anmeldenamen automatisch und nicht bearbeitbar aus Anzeigename und Benutzerrolle bilden.
- [x] Den vollständigen Anmeldenamen im Anlageformular anzeigen und die technische Firebase-Adresse dort ausblenden.
- [x] Den aus dem Anzeigenamen abgeleiteten Namensbestandteil zusammen mit Anzeigename und Benutzerrolle an die Callable
      Function übergeben, dort erneut normalisieren und Anmeldename sowie technische Adresse verbindlich erzeugen.
- [x] `anmeldename` im Benutzerprofil speichern und `email` ausschließlich als technische Firebase-Auth-Adresse führen.
- [x] Doppelte Anmeldenamen serverseitig ablehnen und verständlich melden.
- [x] Bei der Anlage eines Masterkontos `systemverwaltung` automatisch aktivieren und im Formular gegen Abwahl sperren.

### Schritt 3: Anmeldung und Darstellung umstellen

- [x] Das Loginformular auf Anmeldename und Passwort umstellen und keine Rollenauswahl anzeigen.
- [x] Den eingegebenen vollständigen Anmeldenamen normalisieren und intern `@pur-system.invalid` anhängen.
- [x] Mit der daraus gebildeten technischen Adresse den bestehenden Firebase-Login aufrufen.
- [x] Berechtigungen weiterhin ausschließlich aus dem gespeicherten Benutzerprofil ableiten.
- [x] Bei falschem Anmeldenamen oder Passwort eine gemeinsame neutrale Fehlermeldung anzeigen.
- [x] In Benutzerlisten und Profilkarte den Anmeldenamen statt der technischen Adresse verwenden; die technische Adresse bleibt im
      Bearbeitungsdialog einsehbar.

### Schritt 4: Neue Konten in Betrieb nehmen

- [x] Auf eine Migration der bisherigen Testkonten verzichten.
- [x] Einen neuen Master nach dem neuen Anmeldemodell anlegen und erfolgreich anmelden.
- [x] Alle weiteren Benutzerzugänge nach dem neuen Anmeldemodell neu anlegen.

### Tests und Abschluss

- [x] Unit-Tests für Normalisierung, Rollenbestandteil und technische Adressbildung ergänzen.
- [x] Benutzeranlage, serverseitige Adressbildung und doppelte Anmeldenamen in Frontend und Function testen.
- [x] Anmeldung mit Filial-, Office-, Mitarbeiter- und Master-Anmeldenamen in den vorgesehenen Auslieferungsvarianten manuell
      prüfen.
- [x] Prüfen, dass der Rollenbestandteil des Anmeldenamens keine zusätzlichen Berechtigungen gewährt.
- [x] Anlage, Anmeldung und Passwortänderung mit den neu angelegten Konten prüfen.
- [x] `projekt-plan.md` und `projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test`, `npm run test:functions` und alle Produktionsbuilds erfolgreich ausführen.

### Erledigt, wenn

- [x] Benutzer melden sich mit ihrem vollständigen Anmeldenamen und Passwort statt mit einer sichtbaren E-Mail-Adresse oder einer
      Rollenauswahl an.
- [x] Technische Firebase-Adressen werden nach einer zentral festgelegten und serverseitig geprüften Regel erzeugt.
- [x] Anzeigename und Anmeldename sind getrennt; eine Änderung des Anzeigenamens verändert den Zugang nicht.
- [x] Rollenbestandteil und Auslieferungsvariante verleihen keine Berechtigungen außerhalb des gespeicherten Benutzerprofils.
- [x] Neue Konten werden vollständig nach dem neuen Anmeldemodell angelegt.
- [x] Automatisierte Tests, Produktionsbuilds und reale Anmeldeprüfungen sind erfolgreich.

## 10. Done Todo: Rollenbezogene hierarchische Navigation und Systemverwaltung aufteilen

### 10.1 Rollenbezogene hierarchische App-Shell-Navigation vorbereiten

#### Ziel

Die App-Shell erhält eine zentral konfigurierte, rollenbezogene Navigationsstruktur, die sowohl direkte Links als auch
ausklappbare Gruppen mit Unterpunkten unterstützt. Die sichtbare Navigation ergibt sich aus der `userRole`, den für diese Rolle
grundsätzlich vorgesehenen Navigationseinträgen und den im Benutzerprofil gespeicherten `erlaubteBereiche`. Guards bleiben die
verbindliche Zugriffskontrolle. Eine eigene Component stellt flache Navigationslisten dar, eine zweite Component übernimmt
verschachtelte Navigationen mit ausklappbaren Gruppen.

#### Betroffene Dateien

Änderungen:

- src/app/components/app-shell/app-sidenav/app-sidenav.ts
- src/app/components/app-shell/app-sidenav/app-sidenav.html
- src/app/components/app-shell/app-sidenav/app-sidenav.scss
- src/app/components/app-shell/app-sidenav/app-sidenav.spec.ts
- src/app/guards/guard-navigation.ts
- src/app/guards/guard-navigation.spec.ts

Neu hinzuzufügen:

- src/app/commons/models/app/navigation.ts
- src/app/commons/constants/navigation.constants.ts
- src/app/commons/constants/navigation.constants.spec.ts
- src/app/commons/utils/navigation/rollen-navigation.ts
- src/app/commons/utils/navigation/rollen-navigation.spec.ts
- src/app/components/app-shell/app-sidenav/app-sidenav-flat-navigation/app-sidenav-flat-navigation.ts
- src/app/components/app-shell/app-sidenav/app-sidenav-flat-navigation/app-sidenav-flat-navigation.html
- src/app/components/app-shell/app-sidenav/app-sidenav-flat-navigation/app-sidenav-flat-navigation.scss
- src/app/components/app-shell/app-sidenav/app-sidenav-flat-navigation/app-sidenav-flat-navigation.spec.ts
- src/app/components/app-shell/app-sidenav/app-sidenav-nested-navigation/app-sidenav-nested-navigation.ts
- src/app/components/app-shell/app-sidenav/app-sidenav-nested-navigation/app-sidenav-nested-navigation.html
- src/app/components/app-shell/app-sidenav/app-sidenav-nested-navigation/app-sidenav-nested-navigation.scss
- src/app/components/app-shell/app-sidenav/app-sidenav-nested-navigation/app-sidenav-nested-navigation.spec.ts

#### Schritt 1: Navigationsmodell festlegen

- [x] Ein typsicheres Navigationsmodell für direkte Links und nicht navigierbare Gruppen mit untergeordneten Einträgen anlegen.
- [x] Für jede `userRole` eine eigene Navigationsstruktur und die Darstellung `flat` oder `nested` zentral konfigurieren.
- [x] Gemeinsame Navigationseinträge ohne unnötige Duplizierung wiederverwenden.
- [x] Routen, Labels, Material-Icons und zugehörige `TAppBereich`-Werte ausschließlich in der zentralen Konfiguration pflegen.
- [x] Festlegen, dass die Rolle aus dem geladenen Benutzerprofil maßgeblich bleibt und nicht aus der Auslieferungsvariante
      abgeleitet wird.

#### Schritt 2: Getrennte Darstellungskomponenten umsetzen

- [x] Die bisherige `mat-nav-list` in eine eigenständige Component für flache Navigationen überführen.
- [x] Eine eigenständige Component für verschachtelte Navigationen mit direkten Links und ausklappbaren Gruppen anlegen.
- [x] Beide Components über denselben Input für die bereits rollen- und bereichsbezogen gefilterten Navigationseinträge
      anbinden.
- [x] Beide Components über denselben Output über die Auswahl eines Navigationslinks informieren lassen.
- [x] Gruppen über einen eindeutig beschrifteten Schalter auf- und zuklappbar machen und untergeordnete Routen visuell
      einrücken.
- [x] Gruppen ohne sichtbare Unterpunkte vollständig ausblenden.
- [x] Aktive Unterrouten hervorheben und ihre übergeordnete Gruppe beim direkten Seitenaufruf automatisch öffnen.
- [x] Auf kleinen Bildschirmen die Sidebar erst nach Auswahl eines Links schließen; das Öffnen einer Gruppe schließt sie nicht.

#### Schritt 3: Rollenbezogene Darstellung in der App-Shell auswählen

- [x] In `AppSidenav` anhand der Navigationskonfiguration der aktiven `userRole` zwischen flacher und verschachtelter Component
      wählen.
- [x] Nur Links an die Darstellungskomponente übergeben, die sowohl in der Navigationsstruktur der Rolle als auch in
      `erlaubteBereiche` enthalten sind.
- [x] Benutzerkarte, Produkttitel und das Schließen der Sidebar auf kleinen Bildschirmen weiterhin zentral in `AppSidenav`
      koordinieren.
- [x] Verhindern, dass die beiden Darstellungskomponenten eigene Rollen- oder Berechtigungslogik duplizieren.

#### Schritt 4: Navigation und Ausweichrouten konsistent halten

- [x] Die Ermittlung erreichbarer Start- und Ausweichrouten an dieselbe Rollen- und Bereichslogik anbinden.
- [x] Verhindern, dass ein Navigationseintrag sichtbar wird, dessen Route für die jeweilige Rolle nicht erreichbar ist.
- [x] Die Rollen- und Bereichsprüfung weiterhin durch die vorhandenen Routenguards absichern.

#### Tests und Abschluss

- [x] Die flache Navigation isoliert auf Links, aktiven Zustand und Auswahlereignis testen.
- [x] Die verschachtelte Navigation isoliert auf direkte Links, Gruppen, Unterpunkte und Auswahlereignis testen.
- [x] In `AppSidenav` die Auswahl der richtigen Darstellung für alle vier Rollen sowie erlaubte und nicht erlaubte Bereiche
      testen.
- [x] Auf- und Zuklappen, automatische Öffnung bei aktiver Unterroute, ausgeblendete leere Gruppen und das Verhalten auf kleinen
      Bildschirmen prüfen.
- [x] Guard-Tests für rollenbezogene Start- und Ausweichrouten aktualisieren.
- [x] Navigation mit Tastatur, sichtbarem Fokus und geeigneten zugänglichen Bezeichnungen manuell prüfen.
- [x] `projekt-plan.md` und `projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` und `npm run build` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Jede Benutzerrolle verwendet eine eigene zentral definierte Navigationsstruktur.
- [x] Rollen mit flacher Navigation verwenden die dafür vorgesehene Component.
- [x] Rollen mit direkten Links und ausklappbaren Gruppen verwenden die verschachtelte Navigations-Component.
- [x] `AppSidenav` wählt die Darstellung rollenbezogen aus, ohne Rollen- oder Berechtigungslogik in den
      Darstellungskomponenten zu duplizieren.
- [x] Sichtbare Navigation, erlaubte Bereiche und Routenguards führen nicht zu widersprüchlichen Zugriffsergebnissen.
- [x] Automatisierte Tests und die manuelle Bedienprüfung sind erfolgreich.

### 10.2 Systemverwaltung in zwei Unterseiten aufteilen

#### Ziel

Der bisherige lange Bereich `Systemverwaltung` wird in der Sidebar als ausklappbare Gruppe dargestellt. Die Gruppe enthält die
Unterpunkte `Datenstruktur anlegen` und `Benutzerverwaltung`. Die Benutzerverwaltung bündelt weiterhin die Anlage neuer Benutzer
und die Bearbeitung vorhandener Benutzerprofile. Beide Unterseiten verwenden zunächst gemeinsam den bestehenden
Bereichsschlüssel `systemverwaltung` und bleiben ausschließlich für aktive Master erreichbar.

#### Betroffene Dateien

Änderungen:

- src/app/app.routes.ts
- src/app/app.routes.spec.ts
- src/app/components/app-shell/app-sidenav/app-sidenav.spec.ts
- src/app/commons/constants/navigation.constants.spec.ts
- src/app/commons/constants/navigation.constants.ts
- src/app/guards/guard-navigation.ts
- src/app/guards/guard-navigation.spec.ts
- src/app/pages/systemverwaltung-page/datenstruktur-page/datenstruktur-page.ts
- src/app/pages/systemverwaltung-page/datenstruktur-page/datenstruktur-page.spec.ts

Neu hinzuzufügen:

- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.ts
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.html
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.scss
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.spec.ts

Zu löschen:

- src/app/pages/systemverwaltung-page/systemverwaltung-page.ts
- src/app/pages/systemverwaltung-page/systemverwaltung-page.html
- src/app/pages/systemverwaltung-page/systemverwaltung-page.scss
- src/app/pages/systemverwaltung-page/systemverwaltung-page.spec.ts

#### Schritt 1: Unterrouten festlegen

- [x] `systemverwaltung` als komponentenlosen Elternpfad mit untergeordneten Routen konfigurieren.
- [x] Die Unterroute `/systemverwaltung/datenstruktur` für die bestehende Datenstruktur-Anlage einrichten.
- [x] Die Unterroute `/systemverwaltung/benutzer` für Benutzeranlage und Benutzerverwaltung einrichten.
- [x] `/systemverwaltung` auf `/systemverwaltung/datenstruktur` weiterleiten, damit bestehende Aufrufe ein eindeutiges Ziel haben.
- [x] Beide Unterrouten mit Bereichs- und Masterprüfung schützen und direkte Aufrufe ohne Berechtigung sicher umleiten.

#### Schritt 2: Seiten fachlich trennen

- [x] Die Datenstruktur-Anlage als eigenständigen Seiteninhalt unter ihrer Unterroute darstellen.
- [x] Eine `BenutzerPage` anlegen, die `Benutzer anlegen` und `Benutzer verwalten` in dieser Reihenfolge bündelt.
- [x] Die nicht mehr benötigte `SystemverwaltungPage` einschließlich Template, Styles und Spec entfernen.
- [x] Seitentitel, Toolbar-Titel und Überschriften an die jeweils geöffnete Unterseite anpassen.
- [x] Die bestehende Formular-, Store- und Service-Logik ohne fachliche Verhaltensänderung weiterverwenden.

#### Schritt 3: Systemverwaltung in die hierarchische Navigation aufnehmen

- [x] `Systemverwaltung` in der Master-Navigation als nicht navigierbare, ausklappbare Gruppe konfigurieren.
- [x] `Datenstruktur anlegen` und `Benutzerverwaltung` als untergeordnete Navigationslinks aufnehmen.
- [x] Die Gruppe bei einer aktiven Systemverwaltungs-Unterroute automatisch geöffnet darstellen.
- [x] Für andere Rollen weder die Gruppe noch ihre Unterpunkte anzeigen.

#### Tests und Abschluss

- [x] Routing-Tests für Weiterleitung, direkte Unterrouten und Master-Schutz ergänzen.
- [x] Component-Tests für die getrennten Seiten und die weiterhin eingebundenen Fachkomponenten ergänzen beziehungsweise
      anpassen.
- [x] Sidebar-Tests für Gruppenschalter, Unterpunkte, aktiven Zustand und rollenabhängige Sichtbarkeit ergänzen.
- [x] Beide Unterseiten auf Desktop und einem kleinen Viewport manuell prüfen.
- [x] `projekt-plan.md` und `projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` und `npm run build` erfolgreich ausführen.

#### Erledigt, wenn

- [x] `Systemverwaltung` lässt sich in der Master-Sidebar auf- und zuklappen.
- [x] Datenstruktur-Anlage und Benutzerverwaltung sind über eigene, direkt aufrufbare Unterrouten erreichbar.
- [x] Benutzeranlage und Bearbeitung vorhandener Benutzerprofile bleiben gemeinsam auf der Benutzerverwaltungsseite verfügbar.
- [x] Nicht berechtigte Rollen sehen keine Systemverwaltungsnavigation und können keine der Unterrouten öffnen.
- [x] Automatisierte Tests, Build und manuelle Bedienprüfung sind erfolgreich.

## 11. Pflichtbereiche für Benutzerprofile verbindlich machen

### Ziel

Das Dashboard bleibt für jede Benutzerrolle eine verpflichtende Hauptseite. Die Systemverwaltung gehört ausschließlich zu
Masterprofilen. Beide Pflichtbereiche werden nicht mehr als frei wählbare Checkboxen dargestellt. Frontend, Callable Function und
Firestore Rules setzen dieselbe Regel bei Anlage und Bearbeitung durch.

### Betroffene Dateien

Änderungen:

- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-anlage/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.spec.ts
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-bearbeiten-dialog/
- src/app/services/domain/benutzer.service.ts
- src/app/services/domain/benutzer.service.spec.ts
- src/app/stores/domain/benutzer-verwaltung.store.ts
- src/app/stores/domain/benutzer-verwaltung.store.spec.ts
- functions/src/create-benutzer.ts
- functions/src/create-benutzer.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/projekt-plan.md
- docs/projekt-stand.md

Neu hinzuzufügen:

- src/app/commons/utils/benutzer/erlaubte-bereiche.ts
- src/app/commons/utils/benutzer/erlaubte-bereiche.spec.ts

### Schritt 1: Pflichtbereiche zentral normalisieren

- [x] Die optional wählbaren Bereiche `schichtplan`, `mitarbeiter` und `verwaltung` zentral festlegen.
- [x] `dashboard` für jede Rolle und `systemverwaltung` ausschließlich für Master ergänzen.
- [x] Manipulierte oder doppelte Pflichtbereichswerte aus Eingaben bereinigen.
- [x] Bereits vorhandene Profile beim Laden auf die Pflichtbereichsregel normalisieren.

### Schritt 2: Anlage und Bearbeitung vereinfachen

- [x] In beiden Formularen ausschließlich die optionalen Bereiche als Checkboxen anzeigen.
- [x] Anlage- und Aktualisierungspayloads vor dem Speichern normalisieren.

### Schritt 3: Backend und Rules absichern

- [x] Die Callable Function die Pflichtbereiche unabhängig vom Client verbindlich setzen lassen.
- [x] Leere Auswahlen optionaler Bereiche bei der Anlage zulassen.
- [x] Profilaktualisierungen ohne Dashboard oder mit einer zur Rolle unpassenden Systemverwaltung in den Firestore Rules ablehnen.

### Tests und Abschluss

- [x] Frontend-Tests für optionale Checkboxen und rollenabhängige Pflichtbereiche erfolgreich ausführen.
- [x] Functions-Tests für serverseitige Normalisierung erfolgreich ausführen.
- [x] Firestore-Emulator-Tests für die Pflichtbereichsregeln erfolgreich ausführen.
- [x] Produktionsbuild erfolgreich ausführen.
- [x] Benutzeranlage und Bearbeitungsdialog manuell prüfen.
- [x] Callable Function und Firestore Rules deployen und mit Testkonten prüfen.

### Erledigt, wenn

- [x] Dashboard ist in jedem neu angelegten oder bearbeiteten Benutzerprofil enthalten.
- [x] Systemverwaltung ist genau bei Masterprofilen enthalten.
- [x] Dashboard und Systemverwaltung werden nicht als Checkboxen angezeigt.
- [x] Nur Schichtplan, Mitarbeiter und Verwaltung bleiben frei wählbar.
- [x] Automatisierte Tests und Build sind erfolgreich.
- [x] Die produktive Firebase-Konfiguration ist deployed und mit realen Profilen geprüft.

## 12. Eigenes Benutzerprofil in Echtzeit überwachen und Inaktivstatus global anzeigen

### Ziel

Das Profil des aktuell angemeldeten Benutzers wird während der gesamten Sitzung in Echtzeit überwacht. Wird es deaktiviert, zeigt
die Anwendung global einen nicht ausblendbaren Hinweis an. Das gilt auch, wenn eine dauerhaft angemeldete Anwendung offline neu
gestartet wird: Sobald wieder eine Internetverbindung besteht, wird der aktuelle Profilstatus vom Server übernommen und der Hinweis
gegebenenfalls angezeigt. Eine persistente lokale Firestore-Datenhaltung ist dafür nicht erforderlich und bleibt einer späteren
PWA-Konzeption vorbehalten.

### Betroffene Dateien

Änderungen:

- src/app/app.ts
- src/app/app.html
- src/app/app.scss
- src/app/app.spec.ts
- src/app/commons/tokens/firebase.tokens.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/firebase/firestore-db.service.spec.ts
- src/app/services/domain/benutzer.service.ts
- src/app/services/domain/benutzer.service.spec.ts
- src/app/stores/app/benutzer.store.ts
- src/app/stores/app/benutzer.store.spec.ts
- docs/projekt-plan.md
- docs/projekt-stand.md

Neu hinzuzufügen:

- src/app/commons/models/app/global-banner.types.ts
- src/app/services/core/global-banner.service.ts
- src/app/services/core/global-banner.service.spec.ts
- src/app/components/app-shell/global-banner/global-banner.ts
- src/app/components/app-shell/global-banner/global-banner.html
- src/app/components/app-shell/global-banner/global-banner.scss
- src/app/components/app-shell/global-banner/global-banner.spec.ts

### Schritt 1: Eigenes Profil in Echtzeit beobachten

- [x] Für das Dokument `benutzerprofil/{uid}` einen Echtzeit-Listener über die technische Firestore-Anbindung bereitstellen.
- [x] Profiländerungen über den fachlichen Benutzerservice an den Benutzer-Store weitergeben.
- [x] Den Listener nach wiederhergestellter Anmeldung und bei einem Benutzerwechsel eindeutig starten.
- [x] Den bisherigen Listener bei Abmeldung, Benutzerwechsel und beim Beenden des zugehörigen Kontexts zuverlässig entfernen.

### Schritt 2: Online-, Offline- und Fehlerverhalten festlegen

- [x] Beim Online-Start den aktuellen Profilstatus vom Server übernehmen.
- [x] Beim Offline-Start die bestehende Anmeldung erhalten und auf die nächste verfügbare Serveraktualisierung warten.
- [x] Nach wiederhergestellter Verbindung einen inzwischen geänderten Aktivstatus übernehmen.
- [x] Listenerfehler kontrolliert behandeln, ohne einen aktiven Benutzer allein aufgrund eines Verbindungsfehlers als inaktiv zu
      markieren.
- [x] Die persistente Firestore-Datenhaltung in dieser Aufgabe ausdrücklich nicht aktivieren.

### Schritt 3: Inaktivstatus global anzeigen

- [x] Einen einfachen globalen Banner-Service für genau einen Hinweis mit Art, Text und Quelle bereitstellen.
- [x] Eine nicht ausblendbare App-Shell-Component für die globale Darstellung unterhalb der Toolbar bereitstellen.
- [x] Unterhalb der Toolbar einen globalen, nicht ausblendbaren Banner für ein inaktives eigenes Profil anzeigen.
- [x] Den Text „Dieses Profil ist inaktiv. Bitte wende dich an einen Administrator.“ verwenden.
- [x] Den Banner ausblenden, sobald kein inaktives angemeldetes Profil mehr vorliegt.
- [x] Festlegen und absichern, welche Navigation für ein inaktives, weiterhin authentifiziertes Profil noch möglich ist,
      insbesondere für Login- und Passwortseite.

### Tests und Abschluss

- [x] Service-Tests für Profilaktualisierung, Listenerfehler und das Beenden des Listeners ergänzen.
- [x] Store-Tests für Anmeldung, Benutzerwechsel, Abmeldung, Deaktivierung und erneute Aktivierung ergänzen.
- [x] Service-, Component- und App-Tests für Zustand, Sichtbarkeit, Inhalt und Ausblendung des globalen Banners ergänzen.
- [x] Den Ablauf bei laufender Anwendung sowie nach einem Online- und Offline-Neustart manuell prüfen.
- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] Produktionsbuild erfolgreich ausführen.
- [x] Architektur-, Betriebs- und Umsetzungsstand zur gewählten Lösung aktualisieren.

### Erledigt, wenn

- [x] Eine serverseitige Deaktivierung des eigenen Profils wird bei bestehender Verbindung ohne Neustart sichtbar.
- [x] Nach einem offline gestarteten Anwendungslauf erscheint der Banner bei der nächsten Internetverbindung, wenn das Profil
      inzwischen deaktiviert wurde.
- [x] Abmeldung und Benutzerwechsel hinterlassen keinen Listener des vorherigen Profils.
- [x] Verbindungsfehler führen nicht fälschlich zu einem Inaktivstatus.
- [x] Der globale Banner ist barrierearm, nicht ausblendbar und in allen vereinbarten Anwendungsbereichen sichtbar.
- [x] Automatisierte Tests, Produktionsbuild, manuelle Prüfungen und Dokumentation sind abgeschlossen.

## 13. Mitarbeiterliste mit Anlage und Bearbeitung

#### Ziel

Der Mitarbeiterbereich erhält unter `/mitarbeiter/liste` eine Übersicht der fachlichen Mitarbeiterdatensätze. Eine Card zum
Hinzufügen öffnet den `MitarbeiterAnlegenDialog`; vorhandene Mitarbeiter werden als `MitarbeiterCard` mit kompakten Details und
einer Bearbeitungsaktion dargestellt. Der `MitarbeiterBearbeitenDialog` ermöglicht die Änderung eines vorhandenen Datensatzes.
Eine eigene geroutete Anlage- oder Detailseite ist nicht vorgesehen.

Ein fachlicher Mitarbeiterdatensatz beschreibt eine in einer Firma beziehungsweise Filiale beschäftigte Person. Er bleibt vom
Firebase-Auth-Benutzer mit `userRole: mitarbeiter`, dessen Anmeldung über `auth/login-page` und dem späteren betrieblichen
Mitarbeiter-Login getrennt.

#### Betroffene Dateien

Änderungen:

- src/app/app.routes.ts
- src/app/app.routes.spec.ts
- src/app/commons/constants/firebase.constants.ts
- src/app/commons/constants/navigation.constants.ts
- src/app/commons/constants/navigation.constants.spec.ts
- src/app/commons/models/domain/mitarbeiter.ts
- src/app/commons/utils/navigation/rollen-navigation.ts
- src/app/commons/utils/navigation/rollen-navigation.spec.ts
- src/app/components/app-shell/app-sidenav/app-sidenav.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-page.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-page.html
- src/app/pages/mitarbeiter-page/mitarbeiter-page.scss
- src/app/pages/mitarbeiter-page/mitarbeiter-page.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/projekt-plan.md
- docs/projekt-stand.md

Neu hinzuzufügen:

- src/app/commons/utils/mitarbeiter/mitarbeiter-berechtigung.ts
- src/app/commons/utils/mitarbeiter/mitarbeiter-berechtigung.spec.ts
- src/app/guards/mitarbeiter-verwaltung.guard.ts
- src/app/guards/mitarbeiter-verwaltung.guard.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.html
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.scss
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-card/mitarbeiter-card.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-card/mitarbeiter-card.html
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-card/mitarbeiter-card.scss
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-card/mitarbeiter-card.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.html
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.scss
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.html
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.scss
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.spec.ts
- src/app/services/domain/mitarbeiter.service.ts
- src/app/services/domain/mitarbeiter.service.spec.ts
- src/app/stores/domain/mitarbeiter.store.ts
- src/app/stores/domain/mitarbeiter.store.spec.ts

#### Schritt 1: Fachlichen Mitarbeiterdatensatz und Berechtigungen festlegen

- [x] Pflichtfelder, optionale Stammdaten und Beschäftigungsdaten vor der technischen Umsetzung verbindlich festlegen.
- [x] Festlegen, ob ein Mitarbeiter auf Firmenebene gespeichert und einer oder mehreren Filialen zugeordnet wird.
- [x] Den Firestore-Pfad und die Form der Filialzuordnungen festlegen, ohne den betrieblichen Login vorwegzunehmen.
- [x] Festlegen, welche Benutzerrollen Mitarbeiter lesen, anlegen und bearbeiten dürfen und auf welche Firmen und Filialen ihre
      Aktionen begrenzt sind.
- [x] `mitarbeiter` in `erlaubteBereiche` ausschließlich als grobe Freigabe des Mitarbeiterbereichs festlegen; die Freigabe darf
      nicht automatisch alle untergeordneten Routen und Aktionen erlauben.
- [x] Eine verbindliche Rollenmatrix für Sichtbarkeit, direkten Routenzugriff sowie Lese- und Schreibaktionen je Unterseite
      festlegen.
- [x] Ausschließen, dass `userRole: mitarbeiter` allein durch den gleichnamigen App-Bereich Verwaltungsrechte für fachliche
      Mitarbeiterdatensätze erhält.
- [x] Fachlichen Mitarbeiterdatensatz, betrieblichen Mitarbeiter-Login und persönlichen Firebase-Auth-Zugang eindeutig
      voneinander abgrenzen.

#### Schritt 2: Domänenmodell und Datenzugriff vorbereiten

- [x] Anwendungs-, Anlage-, Aktualisierungs- und Firestore-Typen in `mitarbeiter.ts` gemäß den beschlossenen Feldern ergänzen.
- [x] Den beschlossenen Mitarbeiterpfad zentral in den Firebase-Konstanten abbilden.
- [x] Einen fachlichen Service mit `loadMitarbeiter`, `createMitarbeiter` und `updateMitarbeiter` ergänzen.
- [x] Einen Domain-Store mit `download`, `isLoaded`, `inProgress`, Fehlerzustand sowie Lade- und Schreibmethoden bereitstellen.
- [x] Firestore Rules für die beschlossene Rollen- und Datenzugriffsbegrenzung ergänzen.

#### Schritt 3: Komponentenlosen Elternpfad und Mitarbeiterliste umsetzen

- [x] Die bisherige `MitarbeiterPage` einschließlich Template, Styles und Spec entfernen und `mitarbeiter-page` nur als
      Feature-Ordner verwenden.
- [x] `mitarbeiter` als komponentenlosen Elternpfad mit den vorhandenen Bereichsprüfungen und einem zusätzlichen fachlichen
      Guard konfigurieren.
- [x] `/mitarbeiter` auf `/mitarbeiter/liste` weiterleiten und die geschützte Child-Route mit dem Titel „Mitarbeiter“
      einrichten.
- [x] `Mitarbeiter` für berechtigte Rollen als nicht navigierbare, ausklappbare Sidebar-Gruppe konfigurieren und
      `Mitarbeiterliste` als ersten untergeordneten Link aufnehmen.
- [x] Die Filialnavigation für die Mitarbeitergruppe ausdrücklich von `flat` auf `nested` umstellen; weitere Rollen nur gemäß
      der beschlossenen Rollenmatrix umstellen.
- [x] Die Bereichsfreigabe am Elternpfad und den fachlichen Mitarbeiterverwaltungs-Guard an der Listenroute durchsetzen.
- [x] Erlaubte Mitarbeiter laden und als `MitarbeiterCard` mit den beschlossenen kompakten Angaben darstellen.
- [x] Leere Listen, laufende Ladevorgänge und Ladefehler verständlich darstellen.

#### Schritt 4: Anlage und Bearbeitung in getrennten Dialogen umsetzen

- [x] Eine Card zum Hinzufügen bereitstellen, die den `MitarbeiterAnlegenDialog` öffnet.
- [x] Anlage- und Bearbeitungsdialog als Reactive Forms mit den in Schritt 1 beschlossenen Feldern und verständlichen
      Validierungsmeldungen umsetzen.
- [x] Den fachlichen Mitarbeiterverwaltungszugriff auch vor dem Öffnen und Ausführen der Schreibaktionen prüfen.
- [x] Firmen- und Filialauswahl ausschließlich aus den fachlich erlaubten Datenzugriffen des angemeldeten Benutzers
      bereitstellen.
- [x] Den Bearbeitungsdialog mit dem vollständigen Mitarbeiterdatensatz initialisieren und unveränderliche Identifikationsdaten
      nicht überschreibbar darstellen.
- [x] Während `inProgress` das gesamte betroffene Formular und alle weiteren datenverändernden Aktionen deaktivieren und
      wiederholte Submit-Aufrufe verhindern.
- [x] Nach erfolgreicher Anlage den Anlagendialog schließen und die neue Card ohne vollständiges Neuladen anzeigen.
- [x] Nach erfolgreicher Bearbeitung den Dialog schließen und die vorhandene Card mit den bestätigten Daten aktualisieren.
- [x] Bei einem Fehler die Eingaben erhalten und eine verständliche Fehlermeldung anzeigen.

#### Tests und Abschluss

- [x] Service- und Store-Tests für Laden, Anlage, Bearbeitung, Zustandsübergänge und relevante Fehlerfälle ergänzen.
- [x] Routing- und Guard-Tests für Weiterleitung sowie erlaubte und abgelehnte direkte Aufrufe ergänzen.
- [x] Navigationstests für die ausklappbare Mitarbeitergruppe, den untergeordneten Listenlink und die rollenabhängige
      Sichtbarkeit ergänzen.
- [x] Component-Tests für Liste, Cards, Dialogöffnung, Validierung, laufenden Submit, Erfolg und Fehler ergänzen.
- [x] Firestore-Emulator-Tests für zulässige Lese- und Schreibzugriffe sowie abgelehnte Rollen- oder Datenzugriffe ergänzen.
- [x] Mitarbeiterliste sowie beide Dialoge auf Desktop und einem kleinen Viewport einschließlich Tastaturbedienung und sichtbarem
      Fokus manuell prüfen.
- [x] `projekt-plan.md` und `projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` und `npm run build` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Berechtigte Benutzer sehen unter `/mitarbeiter/liste` ausschließlich Mitarbeiter aus ihrem erlaubten Datenbereich.
- [x] Berechtigte Benutzer können Mitarbeiter über getrennte Dialoge anlegen und bearbeiten.
- [x] Nicht berechtigte Benutzer können die Liste und ihre Schreibaktionen weder über die Navigation noch direkt verwenden.
- [x] Die Mitarbeitergruppe erscheint nur für die gemäß Rollenmatrix berechtigten Rollen und verwendet dort die
      Nested-Navigation.
- [x] Die Bereichsfreigabe `mitarbeiter` allein gewährt keine fachlichen Verwaltungsrechte auf untergeordnete Routen oder
      Aktionen.
- [x] Mitarbeiterdatensatz, persönlicher Firebase-Auth-Zugang und späterer betrieblicher Mitarbeiter-Login bleiben getrennt.
- [x] Lade-, Formular-, Erfolgs- und Fehlerzustände funktionieren nachvollziehbar und barrierearm.
- [x] Automatisierte Tests, Produktionsbuild und manuelle Bedienprüfung sind erfolgreich.

## 15. User-Mitarbeiter mit Firmen-Mitarbeiter verknüpfen

### Ziel

Bei der Anlage eines Firebase-Auth-Benutzers mit `userRole: mitarbeiter` wird ein bereits vorhandener fachlicher Mitarbeiter
eindeutig zugeordnet. Der Master wählt zuerst einen Unternehmer, danach eine Firma und anschließend einen aktiven, noch nicht
verknüpften Mitarbeiter dieser Firma aus.

Unternehmer und Firma werden im Benutzerprofil über genau einen Eintrag in `zugriffe` gespeichert. Die String-ID des fachlichen
Mitarbeiters wird zusätzlich als `firmaMitarbeiterId` gespeichert. Der betriebliche Mitarbeiter-Login aus Todo 14 bleibt von
dieser Verknüpfung getrennt.

#### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/benutzer.ts
- src/app/commons/models/domain/mitarbeiter.ts
- src/app/pages/systemverwaltung-page/benutzer-page/datenzugriff-selector/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-anlage/
- src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.spec.ts
- src/app/services/domain/benutzer.service.ts
- src/app/services/domain/benutzer.service.spec.ts
- src/app/services/firebase/benutzer-verwaltung.service.ts
- src/app/services/firebase/benutzer-verwaltung.service.spec.ts
- src/app/stores/domain/benutzer-verwaltung.store.ts
- src/app/stores/domain/benutzer-verwaltung.store.spec.ts
- functions/src/create-benutzer.ts
- functions/src/create-benutzer.spec.ts
- functions/src/index.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/matrizen/berechtigungen.md
- docs/projekt-plan.md
- docs/projekt-stand.md

### Schritt 1: Verknüpfungsmodell und Eindeutigkeit festlegen

- [x] Für Benutzer mit `userRole: mitarbeiter` genau einen Unternehmer und genau eine Firma in `zugriffe` zulassen.
- [x] Für diese Rolle eine leere Filialliste innerhalb der ausgewählten Firma zulassen, weil die Filialzuordnungen aus dem
      fachlichen Mitarbeiterdatensatz gelesen werden.
- [x] `firmaMitarbeiterId` als optionale String-ID im Benutzerprofil festlegen und ausschließlich für `userRole: mitarbeiter`
      zulassen.
- [x] Die vollständige Mitarbeiterreferenz aus dem einzigen Unternehmer, der einzigen Firma und `firmaMitarbeiterId` bilden.
- [x] Eine serverseitige Strategie festlegen, die auch bei parallelen Aufrufen genau einen User-Mitarbeiter je Firmen-Mitarbeiter
      sicherstellt.
- [x] Festlegen, wie eine Verknüpfung bei fehlgeschlagener Kontoanlage, Kontodeaktivierung oder einer später notwendigen
      Aufhebung konsistent behandelt wird.

### Schritt 2: Reduzierte Mitarbeiterauswahl bereitstellen

- [x] Mitarbeiter der ausgewählten Firma clientseitig direkt aus Firestore laden.
- [x] Die Auswahl im Client auf aktive und noch nicht verknüpfte Mitarbeiter begrenzen.
- [x] In der Auswahl ausschließlich Mitarbeiter-ID und einen aus den Personendaten gebildeten Anzeigenamen verwenden.
- [x] Unternehmer- und Firmenwechsel in der Benutzeranlage eindeutig behandeln und abhängige Auswahlwerte zurücksetzen.

### Schritt 3: Benutzeranlage und Verknüpfung umsetzen

- [x] Bei `userRole: mitarbeiter` Unternehmer-, Firmen- und Mitarbeiterauswahl als Pflichtfelder in die Benutzeranlage aufnehmen.
- [x] Für andere Benutzerrollen keine `firmaMitarbeiterId` annehmen oder speichern.
- [x] Den Mitarbeiter serverseitig erneut auf Firma, Aktivstatus und noch nicht vorhandene Verknüpfung prüfen.
- [x] `zugriffe` für User-Mitarbeiter als genau eine Firma mit leerer Filialliste normalisieren und `firmaMitarbeiterId` separat im
      Benutzerprofil speichern.
- [x] Auth-Benutzer, Benutzerprofil und Eindeutigkeitsverknüpfung so anlegen, dass bei einem Fehler kein halbfertiger Zugang oder
      eine verwaiste Verknüpfung bestehen bleibt.
- [x] Die bisherigen Anlageabläufe für Master, Office und Filiale unverändert erhalten.

### Tests und Abschluss

- [x] Functions-Tests für fremde Firma, inaktiven Mitarbeiter, doppelte Verknüpfung und parallele Anlage ergänzen.
- [x] Service-Tests für die clientseitige Auswahl aktiver, noch nicht verknüpfter Mitarbeiter ergänzen.
- [x] Frontend-Tests für abhängige Auswahlfelder, Rollenwechsel, Pflichtvalidierung, Ladefehler und erfolgreiche Anlage
      ergänzen.
- [x] Rückabwicklungstests für Fehler nach angelegtem Auth-Benutzer oder während der Verknüpfung ergänzen.
- [x] Benutzeranlage mit allen vier Auth-Rollen auf unverändertes beziehungsweise neues Verhalten prüfen.
- [x] Nach Umsetzung der Mitarbeiteranlage aus Todo 13 einen Test-Firmenmitarbeiter anlegen und dessen Verknüpfung mit einem
      realen Testkonto kontrolliert prüfen, ohne einen produktiven Mitarbeiterzugang unbeabsichtigt zu verändern.
- [x] `matrizen/berechtigungen.md`, `projekt-plan.md` und `projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` und `npm run build` erfolgreich ausführen.

### Erledigt, wenn

- [x] Ein aktiver Master kann einen User-Mitarbeiter nur mit einem aktiven, noch nicht verknüpften Mitarbeiter der gewählten
      Firma anlegen.
- [x] Das Benutzerprofil enthält genau einen Unternehmer, genau eine Firma, eine leere Filialliste und die zugehörige
      `firmaMitarbeiterId`.
- [x] Die Mitarbeiter-App kann aus dem eigenen Benutzerprofil den vollständigen Pfad des fachlichen Mitarbeiterdatensatzes
      bestimmen.
- [x] Ein Firmen-Mitarbeiter kann auch bei parallelen Anlageversuchen höchstens einem User-Mitarbeiter zugeordnet werden.
- [x] Die Mitarbeiterauswahl zeigt ausschließlich Mitarbeiter-ID und Anzeigenamen.
- [x] Fehler hinterlassen weder einen halbfertigen Auth-Benutzer noch eine verwaiste oder doppelte Verknüpfung.
- [x] Bestehende Benutzerrollen und ihre Anlageabläufe bleiben funktionsfähig.
- [x] Automatisierte Tests, Produktionsbuild und kontrollierte manuelle Prüfung sind erfolgreich.

## 16. Todo: Benutzerabhängige Firestore-Ladestrategie umsetzen

Die in der [Datenladematrix](./matrizen/datenladen.md) festgelegte Aufgabenteilung wird schrittweise umgesetzt. Der Sitzungsstart
wird aus dem `BenutzerStore` herausgelöst, der Ladeumfang zentral aus Rolle und Zugriffen bestimmt und die Datenquelle abhängig
von der Auslieferungsvariante gemäß der [Cache- und Betriebsartenmatrix](./matrizen/cache-strategien.md) gewählt.

### 16.1 AppSitzungsInitService einführen

#### Ziel

Der `AppSitzungsInitService` bildet den einzigen Einstiegspunkt für den Sitzungsstart. Er initialisiert den `BenutzerStore`,
koordiniert das Laden der zwingenden Stammdaten und stellt einen eindeutigen Initialisierungszustand bereit.

#### Betroffene Dateien

Änderungen:

- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/components/einstellungen/wochenoeffnungszeit-bearbeiten-dialog/wochenoeffnungszeit-bearbeiten-dialog.ts
- src/app/components/einstellungen/wochenoeffnungszeit-bearbeiten-dialog/wochenoeffnungszeit-bearbeiten-dialog.html
- src/app/components/einstellungen/wochenoeffnungszeit-bearbeiten-dialog/wochenoeffnungszeit-bearbeiten-dialog.scss
- src/app/components/einstellungen/wochenoeffnungszeit-bearbeiten-dialog/wochenoeffnungszeit-bearbeiten-dialog.spec.ts
- src/app/app.ts
- src/app/app.spec.ts
- src/app/stores/app/benutzer.store.ts
- src/app/stores/app/benutzer.store.spec.ts

Neu hinzuzufügen:

- src/app/commons/models/app/app-initialisierung.types.ts
- src/app/services/core/app-sitzungs-init.service.ts
- src/app/services/core/app-sitzungs-init.service.spec.ts

#### Schritt 1: Öffentlichen Initialisierungszustand anlegen

- [x] Die Zustände `idle`, `loading`, `ready` und `error` einschließlich eines konkreten Fehlers modellieren.
- [x] Den Initialisierungszustand ausschließlich über den `AppSitzungsInitService` bereitstellen.
- [x] Eine öffentliche Wiederholungsaktion für eine fehlgeschlagene Initialisierung vorsehen.

#### Schritt 2: Sitzungsstart zentralisieren

- [x] In `app.ts` einmalig den `AppSitzungsInitService` statt direkt den `BenutzerStore` starten.
- [x] Den `BenutzerStore` durch den Service initialisieren und dessen Authentifizierungs- und Profilzustand beobachten.
- [x] Das Laden von Stammdaten aus dem `BenutzerStore` entfernen.
- [x] Ohne angemeldeten Benutzer oder aktives Profil den Zustand und die sitzungsbezogenen Daten zurücksetzen.
- [x] Ergebnisse eines veralteten Initialisierungsauftrags nach Abmeldung, Benutzer- oder Kontextwechsel verwerfen.

#### Tests und Abschluss

- [x] Service-Tests für Start, Abmeldung, aktives und inaktives Profil, Fehler und Wiederholung ergänzen.
- [x] Store-Tests an die Trennung von Profilbeobachtung und Stammdateninitialisierung anpassen.
- [x] App-Test auf den einmaligen Start über den `AppSitzungsInitService` umstellen.

#### Erledigt, wenn

- [x] Die App besitzt genau einen Einstiegspunkt für den Sitzungsstart.
- [x] Der `BenutzerStore` beobachtet ausschließlich Authentifizierung und Benutzerprofil.
- [x] Der Initialisierungszustand ist eindeutig und öffentlich auswertbar.
- [x] Veraltete Initialisierungsergebnisse können keinen neuen Sitzungskontext überschreiben.

### 16.2 MitarbeiterStore für mehrere Firmenkontexte erweitern

#### Ziel

Der `MitarbeiterStore` kann die beim Sitzungsstart benötigten Mitarbeiter mehrerer Firmen gleichzeitig halten. Seitenbezogene
Lade- und Schreibabläufe für einen ausgewählten Firmenkontext bleiben weiterhin eindeutig möglich.

#### Betroffene Dateien

Änderungen:

- docs/projekt-stand.md
- docs/todo_naechste.md
- src/app/commons/models/domain/mitarbeiter.ts
- src/app/services/core/app-sitzungs-init.service.ts
- src/app/services/core/app-sitzungs-init.service.spec.ts
- src/app/services/domain/mitarbeiter.service.ts
- src/app/services/domain/mitarbeiter.service.spec.ts
- src/app/stores/domain/mitarbeiter.store.ts
- src/app/stores/domain/mitarbeiter.store.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.html
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-card/mitarbeiter-card.spec.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.ts
- src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.spec.ts

#### Schritt 1: Mehrere Mitarbeiterkontexte abbilden

- [x] Mitarbeiterbestände eindeutig nach Unternehmer, Firma und optionaler Filiale zuordnen.
- [x] Für jeden Eintrag den zum späteren Lesen und Schreiben erforderlichen Unternehmenskontext erhalten.
- [x] Einen vollständig geladenen Kontext von einem geladenen, aber leeren Ergebnis unterscheiden.
- [x] Den gesamten sitzungsbezogenen Mitarbeiterbestand bei Abmeldung oder Benutzerwechsel zurücksetzen.

#### Schritt 2: Laden und bestehende Fachseite anpassen

- [x] Mehrere Firmenkontexte laden, ohne einen zuvor geladenen Bestand zu überschreiben.
- [x] Identische laufende oder bereits vollständig geladene Kontexte nicht erneut laden.
- [x] Veraltete Ladeergebnisse nach einem Kontextwechsel verwerfen.
- [x] Die Mitarbeiterliste weiterhin auf den für die Seite ausgewählten Firmen- und Filialkontext begrenzen.
- [x] Bestehende Anlage-, Bearbeitungs- und Löschvorgänge auf einen eindeutigen Firmenkontext beschränken.

#### Tests und Abschluss

- [x] Store-Tests für mehrere Firmen, Filialfilter, leere Ergebnisse, Fehler und Zurücksetzen ergänzen.
- [x] Bestehende Tests der Mitarbeiterliste und Schreibvorgänge an das neue Zustandsmodell anpassen.

#### Erledigt, wenn

- [x] Mitarbeiter mehrerer Firmen können gleichzeitig im Store gehalten werden.
- [x] Filialkonten sehen im ausgewählten Kontext nur Mitarbeiter mit der eigenen Filial-ID.
- [x] Schreibvorgänge verwenden weiterhin einen eindeutig geladenen Firmenkontext.
- [x] Ein Benutzer- oder Kontextwechsel kann keine fremden oder veralteten Mitarbeiterdaten übernehmen.

### 16.3 AppDatenInitService und Rollenlogik umsetzen

#### Ziel

Der `AppDatenInitService` erzeugt aus dem aktiven Benutzerprofil den vollständigen Ladeplan und beauftragt die fachlichen
Stores mit den für diese Sitzung zwingend benötigten Stammdaten.

#### Betroffene Dateien

Änderungen:

- docs/matrizen/datenladen.md
- docs/projekt-stand.md
- docs/todo_naechste.md
- src/app/commons/utils/errors/firebase-error-message.ts
- src/app/commons/utils/errors/firebase-error-message.spec.ts
- src/app/stores/app/stammdaten.store.ts
- src/app/stores/app/stammdaten.store.spec.ts
- src/app/stores/domain/mitarbeiter.store.ts
- src/app/stores/domain/mitarbeiter.store.spec.ts
- src/app/services/core/app-sitzungs-init.service.ts
- src/app/services/core/app-sitzungs-init.service.spec.ts

Neu hinzuzufügen:

- src/app/services/core/app-daten-init.service.ts
- src/app/services/core/app-daten-init.service.spec.ts

#### Schritt 1: Rollenabhängigen Ladeplan bilden

- [x] Für `master` alle Unternehmer, Firmen, Filialen, Benutzerprofile und Mitarbeiter aller Firmen einplanen.
- [x] Für `office` die zugeordneten Unternehmer, Firmen und Filialen sowie die Mitarbeiter der zugeordneten Firmen einplanen.
- [x] Für `filiale` den zugeordneten Unternehmer, die Firma und die Filiale sowie die Mitarbeiter mit passender `filialIds`
      einplanen.
- [x] Für `mitarbeiter` den zugeordneten Unternehmer und die Firma sowie alle Mitarbeiter dieser Firma einplanen.
- [x] Fehlende oder widersprüchliche Pflichtzuordnungen als Initialisierungsfehler behandeln.

> Spätere Präzisierung: Der Mitarbeiterzugang lädt inzwischen nach dem eigenen Mitarbeiterdatensatz nur die zugeordneten
> Filialen und deren Mitarbeiter mit einer gemeinsamen Abfrage. Der erledigte Punkt dokumentiert den damaligen Umsetzungsstand.

#### Schritt 2: Fachliche Ladevorgänge koordinieren

- [x] Die Rollenlogik aus dem `StammdatenStore` in den `AppDatenInitService` verschieben.
- [x] Hierarchie-, Benutzerprofil- und Mitarbeiterdaten über die zuständigen Stores laden.
- [x] Abhängige Ladevorgänge in fachlich notwendiger Reihenfolge und unabhängige Ladevorgänge parallel ausführen.
- [x] Abschluss oder Fehler des gesamten zwingenden Ladeplans an den `AppSitzungsInitService` zurückgeben.
- [x] Bei Änderungen von `userRole` oder `zugriffe` einen neuen Ladeplan für den geänderten Kontext ausführen.

#### Tests und Abschluss

- [x] Für jede Benutzerrolle den erzeugten Ladeplan und die beauftragten Store-Aufrufe testen.
- [x] Fehler einzelner zwingender Ladevorgänge und Änderungen des Benutzerkontexts testen.
- [x] Sicherstellen, dass Feature-Daten nicht beim Sitzungsstart geladen werden.

#### Erledigt, wenn

- [x] Der benutzerabhängige Ladeumfang wird an genau einer Stelle bestimmt.
- [x] Alle vier Rollen laden ausschließlich die in der Strategie festgelegten Stammdaten.
- [x] Der Initialisierungsstatus wird erst nach Abschluss aller zwingenden Ladevorgänge `ready`.
- [x] Rollen- und Zugriffsänderungen führen zu einem neuen, abgegrenzten Ladeplan.

### 16.4 Guards und Initialisierungsfehlerseite anbinden

#### Ziel

Geschützte Navigation wartet auf die Sitzungsinitialisierung. Ein fehlgeschlagener zwingender Ladevorgang führt auf eine eigene
Fehlerseite, von der aus die Initialisierung wiederholt oder die Firebase-Sitzung beendet werden kann.

#### Betroffene Dateien

Änderungen:

- docs/projekt-stand.md
- docs/todo_naechste.md
- src/app/app.routes.ts
- src/app/app.routes.spec.ts
- src/app/guards/bereich.guard.ts
- src/app/guards/bereich.guard.spec.ts
- src/app/guards/guard-navigation.ts
- src/app/guards/guard-navigation.spec.ts
- src/app/guards/master.guard.ts
- src/app/guards/master.guard.spec.ts
- src/app/guards/mitarbeiter-verwaltung.guard.ts
- src/app/guards/mitarbeiter-verwaltung.guard.spec.ts
- src/app/guards/verwaltung.guard.ts
- src/app/guards/verwaltung.guard.spec.ts

Neu hinzuzufügen:

- src/app/guards/initialisierung.guard.ts
- src/app/guards/initialisierung.guard.spec.ts
- src/app/pages/initialisierungsfehler-page/initialisierungsfehler-page.ts
- src/app/pages/initialisierungsfehler-page/initialisierungsfehler-page.html
- src/app/pages/initialisierungsfehler-page/initialisierungsfehler-page.scss
- src/app/pages/initialisierungsfehler-page/initialisierungsfehler-page.spec.ts

#### Schritt 1: Navigation an den Initialisierungszustand binden

- [x] Authentifizierung, Profilstatus, Initialisierung, Bereichsfreigabe und Rollenprüfung in eindeutiger Reihenfolge auswerten.
- [x] Während `loading` auf den Abschluss warten, ohne parallele Profil- oder Stammdatenabfragen aus Guards zu starten.
- [x] Bei `error` zur Route `/initialisierungsfehler` weiterleiten und die ursprünglich angeforderte URL erhalten.
- [x] Die Fehlerroute nur durch die Firebase-Anmeldung und nicht durch eine erfolgreiche Initialisierung schützen.

#### Schritt 2: Fehlerseite umsetzen

- [x] Den konkreten Initialisierungsfehler verständlich innerhalb der App-Shell anzeigen.
- [x] Eine Wiederholung über den `AppSitzungsInitService` anbieten.
- [x] Nach erfolgreicher Wiederholung die ursprünglich angeforderte Route öffnen.
- [x] Eine Abmeldung als sicheren Ausweg bereitstellen.

#### Tests und Abschluss

- [x] Guard-Tests für `idle`, `loading`, `ready`, `error`, Abmeldung und fehlende Berechtigungen ergänzen.
- [x] Routing- und Seitentests für Wiederholung, Rücknavigation und Abmeldung ergänzen.
- [x] Prüfen, dass Guards und Fehlerseite keine eigenen fachlichen Firestore-Abfragen ausführen.

#### Erledigt, wenn

- [x] Geschützte Fachrouten werden erst nach erfolgreicher Initialisierung geöffnet.
- [x] Initialisierungsfehler erzeugen keine Weiterleitungsschleife.
- [x] Wiederholung und Abmeldung sind von der Fehlerseite aus möglich.
- [x] Die ursprünglich angeforderte Route wird nach erfolgreicher Wiederholung geöffnet.

### 16.5 Cache- und Lesestrategien umsetzen

#### Ziel

Die Auslieferungsvariante legt beim App-Start die Firestore-Cache-Art fest. Der `FirestoreDbService` führt Lesevorgänge nach
einer expliziten Datenquellenstrategie aus, ohne Benutzerrollen oder fachliche Berechtigungen zu kennen.

#### Betroffene Dateien

Änderungen:

- src/app/app.config.ts
- src/app/commons/tokens/firebase.tokens.ts
- src/app/services/core/app-sitzungs-init.service.ts
- src/app/services/core/app-sitzungs-init.service.spec.ts
- src/app/services/core/app-daten-init.service.ts
- src/app/services/core/app-daten-init.service.spec.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/firebase/firestore-db.service.spec.ts
- src/app/services/firebase/benutzer-verwaltung.service.ts
- src/app/services/firebase/benutzer-verwaltung.service.spec.ts
- src/app/services/domain/benutzer.service.ts
- src/app/services/domain/benutzer.service.spec.ts
- src/app/services/domain/unternehmer.service.ts
- src/app/services/domain/unternehmer.service.spec.ts
- src/app/services/domain/firma.service.ts
- src/app/services/domain/firma.service.spec.ts
- src/app/services/domain/filiale.service.ts
- src/app/services/domain/filiale.service.spec.ts
- src/app/services/domain/mitarbeiter.service.ts
- src/app/services/domain/mitarbeiter.service.spec.ts
- src/app/stores/app/benutzer.store.ts
- src/app/stores/app/benutzer.store.spec.ts
- src/app/stores/app/stammdaten.store.ts
- src/app/stores/app/stammdaten.store.spec.ts
- src/app/stores/domain/mitarbeiter.store.ts
- src/app/stores/domain/mitarbeiter.store.spec.ts
- src/environments/environment.ts
- src/environments/environment.office-prod.ts
- src/environments/environment.master-prod.ts
- src/environments/environment.filiale-prod.ts
- src/environments/environment.mitarbeiter-prod.ts
- docs/projekt-stand.md
- docs/matrizen/cache-strategien.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/commons/models/app/firestore-lesestrategie.types.ts
- src/environments/environment.spec.ts

#### Schritt 1: Cache-Art je Auslieferungsvariante konfigurieren

- [x] Die Cache-Art als explizite Environment-Einstellung modellieren.
- [x] Für Pur Filiale `persistentLocalCache` konfigurieren.
- [x] Für Pur Master, Pur Office, Pur Mitarbeiter und Entwicklung `memoryLocalCache` konfigurieren.
- [x] Firestore in `app.config.ts` genau einmal mit der konfigurierten Cache-Art initialisieren.
- [x] Bei Abmeldung oder Benutzerwechsel verhindern, dass ein nachfolgender Benutzer Daten des vorherigen Sitzungskontexts nutzt.

#### Schritt 2: Datenquellenstrategien technisch bereitstellen

- [x] `cacheFirst`, `networkOnly`, `networkFirst` und `cacheOnly` typisieren und im `FirestoreDbService` umsetzen.
- [x] Dokument-, Collection- und Query-Abfragen mit der jeweils angeforderten Strategie ausführen.
- [x] Bei `networkFirst` nur bei einem technischen Serverfehler auf einen vorhandenen Cache-Wert zurückfallen.
- [x] Gleichzeitige identische Leseaufträge nur bei gleichem Pfad, gleicher Query und gleicher Strategie zusammenführen.
- [x] Firestore-Fehler unverändert an den aufrufenden fachlichen Service weitergeben.

#### Schritt 3: Strategien fachlich zuweisen

- [x] Pur Filiale lädt das Benutzerprofil mit `networkFirst` und Stammdaten mit `cacheFirst`.
- [x] Erzwungene Neuladevorgänge verwenden `networkOnly`.
- [x] Die übrigen Auslieferungsvarianten verwenden für Profil und Stammdaten `networkOnly`.
- [x] `cacheOnly` nur für einen ausdrücklich festgelegten Offline-Ablauf verwenden.
- [x] Keine Offline-Schreib- oder Synchronisationslogik in diesem Todo einführen.

#### Tests und Abschluss

- [x] Service-Tests für Treffer und Fehlschlag jeder Lesestrategie ergänzen.
- [x] Die Auswahl der Cache-Art für alle Environment-Dateien prüfen.
- [x] Profil- und Stammdatenzugriffe jeder Auslieferungsvariante mit der erwarteten Strategie testen.
- [x] Benutzertrennung bei Abmeldung und Benutzerwechsel testen.

#### Erledigt, wenn

- [x] Nur Pur Filiale verwendet einen persistenten lokalen Firestore-Cache.
- [x] Jede technische Leseoperation verwendet eine explizite und getestete Datenquellenstrategie.
- [x] Der `FirestoreDbService` enthält keine Rollen- oder Bereichslogik.
- [x] Cache-Daten eines vorherigen Sitzungskontexts werden nicht durch einen nachfolgenden Benutzer übernommen.

### 16.6 Gesamtablauf prüfen und dokumentieren

#### Ziel

Der vollständige Sitzungsstart funktioniert für alle Benutzerrollen und Auslieferungsvarianten. Dokumentation und Todo-Stand
werden erst nach erfolgreicher technischer und manueller Prüfung auf den tatsächlich erreichten Stand gebracht.

#### Betroffene Dateien

Änderungen:

- docs/matrizen/datenladen.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/matrizen/cache-strategien.md
- docs/todo_naechste.md
- docs/todo_erledigt.md
- src/app/services/core/debug-log.service.ts
- src/app/services/core/debug-log.service.spec.ts
- src/environments/environment.ts
- src/environments/environment.office-prod.ts
- src/environments/environment.master-prod.ts
- src/environments/environment.filiale-prod.ts
- src/environments/environment.mitarbeiter-prod.ts

Neu hinzuzufügen:

- src/app/commons/constants/app.constants.ts

#### Schritt 1: Rollen und Zustandsübergänge integriert prüfen

- [x] Den Sitzungsstart für `master`, `office`, `filiale` und `mitarbeiter` mit gültigen Zuordnungen prüfen.
- [x] Inaktives und fehlendes Profil, ungültige Zugriffe, Ladefehler, Wiederholung und Abmeldung prüfen.
- [x] Rollen- und Zugriffsänderungen während einer Sitzung prüfen.
- [x] Prüfen, dass Feature-Daten weiterhin erst beim Öffnen ihres App-Bereichs geladen werden.

#### Schritt 2: Cache-Verhalten der Builds prüfen

- [x] Pur Master, Pur Office und Pur Mitarbeiter auf flüchtigen Firestore-Cache prüfen.
- [x] Pur Filiale auf persistenten Cache, erneuten Start, Cache-Fallback und erzwungenes Neuladen prüfen.
- [x] Abmeldung und anschließende Anmeldung eines anderen Benutzers auf sichere Datentrennung prüfen.
- [x] Sicherstellen, dass durch dieses Todo keine Offline-Schreibfunktion freigegeben wurde.

#### Tests und Abschluss

- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] `npm run build:master`, `npm run build:office`, `npm run build:filiale` und `npm run build:mitarbeiter` erfolgreich
      ausführen.
- [x] Den vollständigen Ablauf mit den vier vorgesehenen Benutzerrollen manuell prüfen:
  - [x] Master anmelden und vollständige Struktur-, Benutzerprofil- und Mitarbeiterdaten prüfen.
  - [x] Office anmelden und die Begrenzung auf zugeordnete Firmen einschließlich ihrer Mitarbeiter prüfen.
  - [x] Filiale online anmelden, vollständig laden, die App beenden und ohne Netzwerk erneut starten.
  - [x] Bei Pur Filiale Cache-Fallback, erzwungenes Neuladen und die verständliche Fehleranzeige ohne Netzwerk prüfen.
  - [x] Mitarbeiter anmelden und die zugeordnete Firma einschließlich ihrer Mitarbeiter prüfen.
  - [x] Abmelden und anschließend einen anderen Benutzer anmelden; es dürfen keine Daten der vorherigen Sitzung sichtbar sein.
- [x] `projekt-stand.md` auf den tatsächlich umgesetzten Stand aktualisieren.
- [x] Abweichungen zwischen Umsetzung und den fachlich zugehörigen Matrixdateien bereinigen.
- [x] Das vollständig abgeschlossene Haupttodo unter Erhalt aller Erledigt-Markierungen nach `todo_erledigt.md` verschieben.

#### Erledigt, wenn

- [x] Der Sitzungsstart ist für alle vier Rollen eindeutig, reproduzierbar und fehlerbehandelt.
- [x] Rollenabhängiger Ladeumfang und buildabhängige Cache-Art entsprechen der dokumentierten Strategie.
- [x] Automatisierte Tests, alle vier Produktionsbuilds und die manuelle Prüfung sind erfolgreich.
- [x] Projektstand und Todo-Dokumentation entsprechen der tatsächlichen Umsetzung.

## 17. Done Todo: Datenmigration je `purCustomer`

Die Legacy-Daten werden kontrolliert für genau einen ausgewählten `purCustomer` migriert. Es gibt keine Aktion, die alle
`purCustomers` gemeinsam migriert. Für jeden ausgewählten Kunden wird ein eigenes Hauptdokument unter
`systemMigrationen/{purCustomerId}` geführt. Der Status jedes migrierten Datenbereichs liegt separat unter
`systemMigrationen/{purCustomerId}/datenbereiche/{datenbereich_v1}`. Der Unternehmer erhält eine dauerhaft im Hauptdokument
gespeicherte Firestore-Auto-ID. Auch Firmen und Filialen erhalten jeweils eine dauerhaft zugeordnete Firestore-Auto-ID.

### 1.1 Migrationsgrundlage und Unternehmer

#### Ziel

Ein aktiver Master kann einen einzelnen `purCustomer` auswählen und ihn sicher wiederholbar zu einem Unternehmer migrieren. Die
Seite zeigt den Status der Unternehmermigration des ausgewählten Kunden und bietet ausschließlich für diesen Kunden eine
Migrationsaktion an.

#### Betroffene Dateien

Änderungen:

- `src/app/app.routes.ts`
- `src/app/app.routes.spec.ts`
- `src/app/commons/constants/firebase.constants.ts`
- `src/app/commons/constants/navigation.constants.ts`
- `src/app/commons/constants/navigation.constants.spec.ts`
- `src/app/commons/models/domain/unternehmer.ts`
- `src/app/components/app-shell/app-sidenav/app-sidenav.spec.ts`
- `src/app/pages/systemverwaltung-page/datenstruktur-page/unternehmer-anlegen-dialog/unternehmer-anlegen-dialog.ts`
- `src/app/pages/systemverwaltung-page/datenstruktur-page/unternehmer-anlegen-dialog/unternehmer-anlegen-dialog.spec.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.html`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.scss`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.spec.ts`
- `src/app/services/firebase/firestore-db.service.ts`
- `src/app/services/firebase/firestore-db.service.spec.ts`
- `firestore.rules`
- `rules-tests/firestore.rules.test.mjs`
- `docs/matrizen/datenmigration.md`
- `docs/projekt-stand.md`

Neu hinzuzufügen:

- `src/app/commons/constants/firebase.constants.spec.ts`
- `src/app/commons/mapper/datenmigration/pur-customer-unternehmer.mapper.ts`
- `src/app/commons/mapper/datenmigration/pur-customer-unternehmer.mapper.spec.ts`
- `src/app/commons/models/legacy/pur-customer.ts`
- `src/app/commons/models/domain/datenmigration.ts`
- `src/app/services/domain/datenmigration.service.ts`
- `src/app/services/domain/datenmigration.service.spec.ts`
- `src/app/stores/domain/datenmigration.store.ts`
- `src/app/stores/domain/datenmigration.store.spec.ts`

#### Schritt 1: Statusstruktur und Legacy-Zugriff

- [x] Reale `purCustomer`-Dokumente prüfen und die Feldzuordnung zum Unternehmermodell festlegen.
- [x] Modelle für `purCustomer`, Migrationsstatus, Ergebniszahlen und Fehler anlegen.
- [x] Pfade für `systemMigrationen/{purCustomerId}` und dessen `datenbereiche` zentral bereitstellen.
- [x] Pro `purCustomer` ein Hauptdokument und pro migriertem Datenbereich ein versioniertes Statusdokument vorsehen.
- [x] Statuswerte und Zeitangaben für nicht begonnen, laufend, abgeschlossen und fehlgeschlagen festlegen.
- [x] Lesenden Zugriff des aktiven Masters auf die benötigten Legacy-Daten und Migrationsstatus sowie den erforderlichen
      Schreibzugriff auf `systemMigrationen` durch Rules-Tests absichern.

#### Schritt 2: Service und Store

- [x] `purCustomers` ausschließlich lesend laden und für die Auswahl aufbereiten.
- [x] Nach der Kundenauswahl alle vorhandenen Statusdokumente dieses Kunden laden.
- [x] Genau den ausgewählten `purCustomer` nach den Regeln der Datenmigrationsmatrix zum Unternehmer migrieren.
- [x] Einmalig eine Firestore-Auto-ID erzeugen und dauerhaft als `unternehmerId` im Hauptdokument speichern.
- [x] Gemappte Quelldaten bei jedem Lauf unter derselben Ziel-ID schreiben und nur im Ziel vorhandene Dokumente erhalten.
- [x] Den Status unter `datenbereiche/unternehmer_v1` nachvollziehbar aktualisieren.
- [x] Abgebrochene und fehlgeschlagene Migrationen sicher wiederholbar machen.
- [x] Den aktuellen Zielbestand beim Öffnen des Migrationsbereichs und nach der Migration direkt aus Firestore laden.

#### Schritt 3: Auswahl und Unternehmerkarte

- [x] Auswahl eines einzelnen `purCustomer` auf der Datenmigrationsseite umsetzen.
- [x] Die Karte in den Zeilen `Status | Quelle | Migriert` und `Fehler | Offen | Ziel` anzeigen.
- [x] Die Migrationsaktion nur für den aktuell ausgewählten Kunden anbieten und während der Ausführung deaktivieren.
- [x] Auf der Seite keine Sammelaktion zur Migration aller `purCustomers` anbieten.
- [x] Erfolg und Fehler verständlich anzeigen und den Kartenstatus anschließend aktualisieren.

#### Tests und Abschluss

- [x] Service- und Store-Tests für Laden, Auswahl, Erfolg, Wiederholung und Fehler ergänzen.
- [x] Seitentests für Kundenauswahl, Kartenstatus und deaktivierte Aktionen ergänzen.
- [x] Firestore Rules und Rules-Tests für Legacy-Lesezugriff und Migrationsstatus vervollständigen.
- [x] `docs/projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] `npm run build:master` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Ein Master kann genau einen `purCustomer` auswählen und zum Unternehmer migrieren.
- [x] Es gibt keine Aktion zur gemeinsamen Migration aller `purCustomers`.
- [x] Der Unternehmer wird bei einer Wiederholung über die gespeicherte Auto-ID aktualisiert und nicht dupliziert.
- [x] Der Status liegt unter `systemMigrationen/{purCustomerId}/datenbereiche/unternehmer_v1`.
- [x] Fehler sind mit ihrer Ursache nachvollziehbar.
- [x] Tests und Build laufen erfolgreich.

### 1.2 Firmen des ausgewählten Kunden migrieren

#### Ziel

Nach erfolgreicher Unternehmermigration können alle Firmen des ausgewählten `purCustomer` in einem eigenen Migrationsschritt in
die neue Unternehmerstruktur übernommen werden. Der Status gilt nur für die Firmen dieses Kunden.

#### Betroffene Dateien

Änderungen:

- `src/app/commons/constants/firebase.constants.ts`
- `src/app/commons/constants/firebase.constants.spec.ts`
- `src/app/commons/models/domain/datenmigration.ts`
- `src/app/commons/models/domain/firma.ts`
- `src/app/services/domain/firma.service.ts`
- `src/app/services/domain/firma.service.spec.ts`
- `src/app/services/domain/datenmigration.service.ts`
- `src/app/services/domain/datenmigration.service.spec.ts`
- `src/app/stores/domain/datenmigration.store.ts`
- `src/app/stores/domain/datenmigration.store.spec.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.html`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.spec.ts`
- `src/app/pages/systemverwaltung-page/datenstruktur-page/firma-anlegen-dialog/firma-anlegen-dialog.ts`
- `src/app/pages/systemverwaltung-page/datenstruktur-page/firma-anlegen-dialog/firma-anlegen-dialog.spec.ts`
- `src/app/pages/verwaltung-page/firma-bearbeiten-dialog/firma-bearbeiten-dialog.ts`
- `src/app/pages/verwaltung-page/firma-bearbeiten-dialog/firma-bearbeiten-dialog.spec.ts`
- `docs/matrizen/datenmigration.md`
- `docs/projekt-stand.md`

Neu hinzuzufügen:

- `src/app/commons/mapper/datenmigration/pur-company-firma.mapper.ts`
- `src/app/commons/mapper/datenmigration/pur-company-firma.mapper.spec.ts`
- `src/app/commons/models/legacy/pur-company.ts`

#### Schritt 1: Firmenmigration

- [x] Reale Legacy-Firmendokumente prüfen und die Feldzuordnung zum Firmenmodell festlegen.
- [x] Firmen ausschließlich aus `purCustomers/{purCustomerId}/company` des ausgewählten Kunden laden.
- [x] Die Firmenmigration erst nach erfolgreicher Unternehmermigration freigeben.
- [x] Für jede Legacy-Firma einmalig eine Firestore-Auto-ID erzeugen und dauerhaft unter `firmenIds` zuordnen.
- [x] Gemappte Firmendaten bei jedem Lauf unter derselben gespeicherten Ziel-ID anlegen oder aktualisieren.
- [x] Den Status unter `datenbereiche/firmen_v1` mit den Ergebniszahlen dieser Firmenmigration speichern.
- [x] Quellen- und Zielbestand bei Auswahl des Bereichs gemeinsam laden und den Zielbestand nach der Migration aktualisieren.

#### Schritt 2: Firmenkarte

- [x] Eine Karte „Firmen migrieren“ mit eigenem Status und eigener Migrationsaktion ergänzen.
- [x] Die Karte in den Zeilen `Status | Quelle | Migriert` und `Fehler | Offen | Ziel` anzeigen.
- [x] Status und Freigabe der Karte nach einer Migration oder einem Kundenwechsel aktualisieren.

#### Tests und Abschluss

- [x] Service-, Store- und Seitentests für Firmenmigration, Abhängigkeit, Wiederholung und Fehler ergänzen.
- [x] `docs/projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] `npm run build:master` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Nur die Firmen des ausgewählten `purCustomer` werden migriert.
- [x] Die Firmenmigration ist ohne erfolgreich migrierten Unternehmer nicht ausführbar.
- [x] Der Status liegt unter `systemMigrationen/{purCustomerId}/datenbereiche/firmen_v1`.
- [x] Wiederholungen verwenden dieselben Firmen-Ziel-IDs und erhalten ausschließlich im Ziel vorhandene Dokumente.
- [x] Tests und Build laufen erfolgreich.

### 1.3 Filialen des ausgewählten Kunden migrieren

#### Ziel

Nach erfolgreicher Firmenmigration können die Filialen aller Firmen des ausgewählten `purCustomer` in die neue Firmenstruktur
übernommen werden. Die gesamte Filialmigration dieses Kunden besitzt einen eigenen Status.

#### Betroffene Dateien

Änderungen:

- `src/app/commons/constants/firebase.constants.ts`
- `src/app/commons/constants/firebase.constants.spec.ts`
- `src/app/commons/models/domain/datenmigration.ts`
- `src/app/commons/models/domain/filiale.ts`
- `src/app/services/domain/filiale.service.ts`
- `src/app/services/domain/filiale.service.spec.ts`
- `src/app/services/domain/datenmigration.service.ts`
- `src/app/services/domain/datenmigration.service.spec.ts`
- `src/app/stores/domain/datenmigration.store.ts`
- `src/app/stores/domain/datenmigration.store.spec.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.html`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.spec.ts`
- `src/app/pages/systemverwaltung-page/datenstruktur-page/filiale-anlegen-dialog/filiale-anlegen-dialog.ts`
- `src/app/pages/systemverwaltung-page/datenstruktur-page/filiale-anlegen-dialog/filiale-anlegen-dialog.spec.ts`
- `src/app/pages/verwaltung-page/filiale-bearbeiten-dialog/filiale-bearbeiten-dialog.ts`
- `src/app/pages/verwaltung-page/filiale-bearbeiten-dialog/filiale-bearbeiten-dialog.spec.ts`
- `docs/matrizen/datenmigration.md`
- `docs/projekt-stand.md`

Neu hinzuzufügen:

- `src/app/commons/mapper/datenmigration/pur-branch-filiale.mapper.ts`
- `src/app/commons/mapper/datenmigration/pur-branch-filiale.mapper.spec.ts`
- `src/app/commons/models/legacy/pur-branch.ts`

#### Schritt 1: Filialmigration

- [x] Reale Legacy-Filialdokumente prüfen und die Feldzuordnung zum Filialmodell festlegen.
- [x] Filialen aus den Legacy-Firmen des ausgewählten Kunden laden.
- [x] Die Filialmigration erst nach erfolgreicher Firmenmigration freigeben.
- [x] Die jeweilige Zielfirma über `systemMigrationen/{purCustomerId}.firmenIds` auflösen.
- [x] Für jede Legacy-Filiale einmalig eine Firestore-Auto-ID erzeugen und dauerhaft unter `filialenIds` zuordnen.
- [x] Gemappte Filialdaten bei jedem Lauf unter derselben gespeicherten Ziel-ID anlegen oder aktualisieren.
- [x] Den Status unter `datenbereiche/filialen_v1` mit den Ergebniszahlen dieser Filialmigration speichern.
- [x] Quellen- und Zielbestand bei Auswahl des Bereichs gemeinsam laden und den Zielbestand nach der Migration aktualisieren.

#### Schritt 2: Filialkarte

- [x] Eine Karte „Filialen migrieren“ mit eigenem Status und eigener Migrationsaktion ergänzen.
- [x] Die Karte in den Zeilen `Status | Quelle | Migriert` und `Fehler | Offen | Ziel` anzeigen.
- [x] Status und Freigabe der Karte nach einer Migration oder einem Kundenwechsel aktualisieren.

#### Tests und Abschluss

- [x] Service-, Store- und Seitentests für Filialmigration, Abhängigkeit, Wiederholung und Fehler ergänzen.
- [x] `docs/projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] `npm run build:master` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Nur die Filialen des ausgewählten `purCustomer` werden migriert.
- [x] Die Filialmigration ist ohne erfolgreich migrierte Firmen nicht ausführbar.
- [x] Der Status liegt unter `systemMigrationen/{purCustomerId}/datenbereiche/filialen_v1`.
- [x] Wiederholungen verwenden dieselben Filial-Ziel-IDs und erhalten ausschließlich im Ziel vorhandene Dokumente.
- [x] Tests und Build laufen erfolgreich.

### 1.4 Mitarbeiter des ausgewählten Kunden migrieren

#### Ziel

Nach erfolgreicher Filialmigration können die Mitarbeiter aus allen Filialen des ausgewählten `purCustomer` als
Firmenmitarbeiter übernommen werden. Mitarbeiter werden nicht automatisch zusammengeführt; potenzielle Dubletten bleiben für
die spätere manuelle Bearbeitung erkennbar.

#### Betroffene Dateien

Änderungen:

- `src/app/commons/constants/firebase.constants.ts`
- `src/app/commons/constants/firebase.constants.spec.ts`
- `src/app/commons/models/domain/datenmigration.ts`
- `src/app/services/domain/datenmigration.service.ts`
- `src/app/services/domain/datenmigration.service.spec.ts`
- `src/app/stores/domain/datenmigration.store.ts`
- `src/app/stores/domain/datenmigration.store.spec.ts`
- `src/app/stores/domain/mitarbeiter.store.ts`
- `src/app/stores/domain/mitarbeiter.store.spec.ts`
- `src/app/services/domain/mitarbeiter.service.ts`
- `src/app/services/domain/mitarbeiter.service.spec.ts`
- `src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.ts`
- `src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-liste-page.spec.ts`
- `src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-zusammenfuehren-dialog/mitarbeiter-zusammenfuehren-dialog.html`
- `src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-zusammenfuehren-dialog/mitarbeiter-zusammenfuehren-dialog.spec.ts`
- `src/app/pages/mitarbeiter-page/mitarbeiter-liste-page/mitarbeiter-zusammenfuehren-dialog/mitarbeiter-zusammenfuehren-dialog.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.html`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.spec.ts`
- `docs/matrizen/datenmigration.md`
- `docs/projekt-plan.md`
- `docs/projekt-stand.md`

Neu hinzuzufügen:

- `src/app/commons/mapper/datenmigration/pur-employee-mitarbeiter.mapper.ts`
- `src/app/commons/mapper/datenmigration/pur-employee-mitarbeiter.mapper.spec.ts`
- `src/app/commons/models/legacy/pur-employee.ts`
- `src/app/commons/utils/mitarbeiter/mitarbeiter-namensaehnlichkeit.ts`
- `src/app/commons/utils/mitarbeiter/mitarbeiter-namensaehnlichkeit.spec.ts`

#### Schritt 1: Mitarbeitermigration

- [x] Reale Legacy-Mitarbeiterdokumente prüfen und die Feldzuordnung zum Mitarbeitermodell festlegen.
- [x] Mitarbeiter aus allen Legacy-Filialen des ausgewählten Kunden laden.
- [x] Die Mitarbeitermigration erst nach erfolgreicher Filialmigration freigeben.
- [x] Für jeden Filialmitarbeiter einmalig eine Firestore-Auto-ID erzeugen und dauerhaft unter `mitarbeiterIds` zuordnen.
- [x] Jeden Filialmitarbeiter zunächst als eigenen Firmenmitarbeiter mit genau seiner neuen Filial-ID in `filialIds` anlegen.
- [x] Gleiche Namen oder Legacy-IDs in unterschiedlichen Filialen getrennt und nachvollziehbar halten.
- [x] Gemappte Mitarbeiterdaten bei jedem Lauf unter derselben gespeicherten Ziel-ID anlegen oder aktualisieren.
- [x] Den Status unter `datenbereiche/mitarbeiter_v1` mit den Ergebniszahlen dieser Mitarbeitermigration speichern.

#### Schritt 2: Mitarbeiterkarte

- [x] Eine Karte „Mitarbeiter migrieren“ mit eigenem Status und eigener Migrationsaktion ergänzen.
- [x] Die Karte in den Zeilen `Status | Quelle | Migriert` und `Fehler | Offen | Ziel` anzeigen.
- [x] Quellen- und Zielbestand bei Auswahl des Bereichs gemeinsam laden und den Zielbestand nach der Migration aktualisieren.
- [x] Status und Freigabe der Karte nach einer Migration oder einem Kundenwechsel aktualisieren.
- [x] Nach erfolgreicher Mitarbeitermigration geladene Mitarbeiterkontexte zurücksetzen, damit die Mitarbeiterliste den neuen
      Firestore-Bestand ohne Seitenneuladen übernimmt.

#### Schritt 3: Rollen und Dublettenverwaltung

- [x] Legacy-Rollen und -Berechtigungen gemeinsam auf die fünf betrieblichen Rollen abbilden und als eindeutiges Array speichern.
- [x] Mitarbeiterformulare für die Mehrfachauswahl betrieblicher Rollen erweitern.
- [x] Potenzielle Dubletten durch einen Master gezielt zusammenführen lassen und den von seiner Card aus gewählten Mitarbeiter
      als bestehen bleibendes Ziel verwenden.
- [x] Die Auswahlliste anhand normalisierter Vor- und Nachnamen sowie der Levenshtein-Distanz auf plausible Kandidaten begrenzen.
- [x] Mehrere Duplikate gemeinsam auswählen und ihre Filialzuordnungen und Rollen in einem Vorgang vereinigen.
- [x] Alle Legacy-IDs der ausgewählten Duplikate auf den Zielmitarbeiter umleiten.
- [x] Die Duplikate nach erfolgreicher Umleitung atomar physisch löschen und verknüpfte Mitarbeiter schützen.
- [x] Auf eine eigenständige Löschaktion in der Mitarbeiteroberfläche verzichten.

#### Tests und Abschluss

- [x] Service-, Store- und Seitentests für Mitarbeitermigration, stabile IDs, Filialzuordnung und Wiederholung
      ergänzen.
- [x] Tests für gleiche Legacy-IDs in unterschiedlichen Filialen ergänzen.
- [x] Service-, Store-, Rules- und Dialogtests für Rollen-Arrays und das Zusammenführen ergänzen.
- [x] Utility-Tests für Normalisierung, vollständige und unvollständige Namen sowie unähnliche Namensbestandteile ergänzen.
- [x] Store- und Dialogtests für die Mehrfachauswahl und das gemeinsame Zusammenführen mehrerer Duplikate ergänzen.
- [x] `docs/projekt-stand.md` nach der Umsetzung aktualisieren.
- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] `npm run build:master` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Nur Mitarbeiter aus den Filialen des ausgewählten `purCustomer` werden migriert.
- [x] Jeder Quellmitarbeiter liegt zunächst als eigener Firmenmitarbeiter mit seiner neuen Quellfilial-ID vor.
- [x] Potenzielle Dubletten werden nicht automatisch zusammengeführt und bleiben über ihre Quellzuordnung nachvollziehbar.
- [x] Ein Master kann mehrere plausible Duplikate auswählen und atomar in den von der Card vorgegebenen Zielmitarbeiter
      zusammenführen.
- [x] Der Status liegt unter `systemMigrationen/{purCustomerId}/datenbereiche/mitarbeiter_v1`.
- [x] Wiederholungen aktualisieren dieselben Mitarbeiter-IDs und erzeugen keine zusätzlichen Mitarbeiter.
- [x] Tests und Build laufen erfolgreich.

### 1.5 Gesamtprüfung einer Kundenmigration

#### Ziel

Für den ausgewählten `purCustomer` sind Status, Abhängigkeiten und Ergebnisse aller vorgesehenen Datenbereiche gemeinsam
prüfbar. Die vollständige Migration kann mit realen Legacy-Daten fachlich abgenommen werden, ohne eine kundenübergreifende
Sammelaktion einzuführen.

#### Betroffene Dateien

Änderungen:

- `src/app/stores/domain/datenmigration.store.ts`
- `src/app/stores/domain/datenmigration.store.spec.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.ts`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.html`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.scss`
- `src/app/pages/systemverwaltung-page/datenmigration-page/datenmigration-page.spec.ts`
- `docs/projekt-stand.md`

#### Schritt 1: Gesamtstatus und Bedienung

- [x] Die Migrationsbereiche im Selektor fachlich in der Reihenfolge Unternehmer, Firmen, Filialen und Mitarbeiter anordnen.
- [x] Die Aktion des ausgewählten Bereichs erst freigeben, wenn der vorherige Datenbereich erfolgreich abgeschlossen ist.
- [x] Den Status aller Datenbereiche beim Wechsel des ausgewählten Kunden vollständig neu laden.
- [x] Unvollständige und fehlgeschlagene Datenbereiche gezielt wiederholbar machen.
- [x] Den Abschluss jedes Datenbereichs des ausgewählten Kunden eindeutig anzeigen, ohne einen zusätzlichen globalen Status über
      alle Kunden zu bilden.

#### Schritt 2: Reale Abnahme

- [x] Eine vollständige Kundenmigration mit realen Legacy-Daten kontrolliert durchführen.
- [x] Unternehmer, Firmen, Filialen und Mitarbeiter mit den jeweiligen Quelldaten vergleichen.
- [x] Fehler und potenzielle Mitarbeiterdubletten auf Nachvollziehbarkeit prüfen.
- [x] Einen erneuten Lauf aller Datenbereiche ausführen und auf unveränderte Zielstruktur prüfen.

#### Tests und Abschluss

- [x] Integrationstests für Reihenfolge, Kundenwechsel, Wiederaufnahme und vollständigen Bereichsstatus ergänzen.
- [x] Responsive Darstellung und Bedienung der Migrationskarte manuell prüfen.
- [x] `docs/projekt-stand.md` nach der fachlichen Abnahme aktualisieren.
- [x] Das abgeschlossene Haupttodo unter Erhalt aller Markierungen nach `docs/todo_erledigt.md` verschieben.
- [x] `npm test` ohne Watch-Modus erfolgreich ausführen.
- [x] `npm run build:master` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Jeder Datenbereich des ausgewählten Kunden besitzt einen eigenen nachvollziehbaren Migrationsstatus.
- [x] Abhängigkeiten und Wiederholungen funktionieren über alle vier Datenbereiche.
- [x] Eine reale Kundenmigration wurde vollständig geprüft.
- [x] Ein erneuter Lauf aktualisiert dieselben Ziel-IDs und erhält ausschließlich im Ziel vorhandene Dokumente.
- [x] Es existiert keine Aktion zur Migration aller `purCustomers`.
- [x] Tests und Build laufen erfolgreich.

## 18. Done Todo: Benutzerverwaltung in getrennte Aktionsdialoge aufteilen

### Ziel

Die Benutzerverwaltung bietet für Office-, Filial- und Mitarbeiterprofile ein kompaktes Menü `Benutzer bearbeiten` an. Die
Einträge `Benutzerdaten bearbeiten`, `Datenzuordnung ändern` und `Benutzerkonto löschen` öffnen jeweils einen eigenständigen
Dialog direkt aus der Benutzerverwaltung. Bei Masterprofilen öffnet der Bearbeiten-Button den einzigen zulässigen Profildialog
direkt. Es werden keine Dialoge aus einem bereits geöffneten Dialog heraus geöffnet. Jeder Dialog enthält nur den zugehörigen
fachlichen Schreibvorgang und besitzt eine eindeutige Abschlussaktion.

### Rollenabhängiges Verhalten

- `master`
  - [x] `Benutzerdaten bearbeiten` direkt anbieten.
  - [x] Anzeigename, Aktivstatus und die optionalen Bereiche bearbeiten; `dashboard` und `systemverwaltung` bleiben
        verpflichtend.
  - [x] Das eigene Masterprofil nicht deaktivierbar machen.
  - [x] Weder `Datenzuordnung ändern` noch `Benutzerkonto löschen` anbieten.
- `office`
  - [x] Alle drei Menüaktionen anbieten.
  - [x] Genau einen Unternehmer und mindestens eine vollständige Firmen-/Filialzuordnung verlangen.
  - [x] Mehrere Firmen und mehrere Filialen innerhalb des ausgewählten Unternehmers zulassen.
- `filiale`
  - [x] Alle drei Menüaktionen anbieten.
  - [x] Genau einen Unternehmer, eine Firma und eine Filiale verlangen.
- `mitarbeiter`
  - [x] Alle drei Menüaktionen anbieten.
  - [x] Genau einen Unternehmer, eine Firma und einen zugehörigen fachlichen Mitarbeiter verlangen.
  - [x] Die Filialliste im Benutzerprofil leer halten und `firmaMitarbeiterId` über die besondere Mitarbeiterzuordnung
        verwalten.
- Für alle Rollen
  - [x] Die Benutzerrolle unveränderlich lassen.
  - [x] `dashboard` als verpflichtenden Bereich erhalten.
  - [x] Nur die für die Rolle zulässigen optionalen Bereiche bearbeiten lassen.

### Betroffene Dateien

Änderungen:

- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-verwaltung.html`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-verwaltung.ts`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-verwaltung.scss`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-verwaltung.spec.ts`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-bearbeiten-dialog/`
- `src/app/stores/domain/benutzer-verwaltung.store.spec.ts`
- `docs/projekt-stand.md`

Neu hinzugefügt:

- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-datenzuordnung-dialog/`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwaltung/benutzer-loeschen-dialog/`

### Schritt 1: Benutzeraktionen im Auswahlbereich bündeln

- [x] Den direkten Bearbeiten-Button für Nicht-Masterprofile durch einen beschrifteten Menü-Trigger `Benutzer bearbeiten`
      ersetzen.
- [x] Die Menüeinträge `Benutzerdaten bearbeiten`, `Datenzuordnung ändern` und `Benutzerkonto löschen` bereitstellen.
- [x] Die Löschaktion im Menü optisch von den beiden Bearbeitungsaktionen trennen.
- [x] Menü-Trigger und Aktionen ohne ausgewähltes Profil sowie während eines laufenden Schreibvorgangs deaktivieren.
- [x] Für Masterprofile den Profildialog direkt und keine unzulässige Löschaktion anbieten.

### Schritt 2: Profildialog auf Benutzerdaten begrenzen

- [x] Im bestehenden Bearbeitungsdialog ausschließlich Anzeigename, Aktivstatus und erlaubte Bereiche bearbeiten.
- [x] Datenzuordnung und Kontolöschung einschließlich ihrer lokalen Aktionszustände aus dem Profildialog entfernen.
- [x] `Änderungen speichern` nur bei gültigen und tatsächlich geänderten Profildaten aktivieren.
- [x] Den bestehenden Selbstschutz gegen die Deaktivierung des eigenen Masterprofils erhalten.

### Schritt 3: Eigenständigen Datenzuordnungsdialog umsetzen

- [x] Einen rollenabhängig betitelten Datenzuordnungsdialog direkt aus der Benutzerverwaltung öffnen.
- [x] Die vorhandenen Komponenten für Office-, Filial- und Mitarbeiterzuordnungen im neuen Dialog wiederverwenden.
- [x] Den Datenzuordnungsdialog direkt mit der vorausgewählten aktuellen Zuordnung in den Select-Feldern öffnen.
- [x] Abbrechen und Speichern vollständig im Datenzuordnungsdialog behandeln.
- [x] Den Dialog erst nach serverseitig bestätigter Aktualisierung schließen und den bestätigten Store-Zustand anzeigen.
- [x] Nicht mehr auflösbare Referenzen weiterhin mit ihrer gespeicherten ID kenntlich machen.

### Schritt 4: Eigenständigen Löschdialog umsetzen

- [x] Einen kompakten Bestätigungsdialog mit dem betroffenen Anzeigenamen und einem eindeutigen Warntext öffnen.
- [x] Die Aktionen `Abbrechen` und `Benutzerkonto endgültig löschen` anbieten.
- [x] Die Löschaktion während des Schreibvorgangs gegen wiederholte Aufrufe schützen.
- [x] Den Dialog nach erfolgreicher Löschung schließen und die gelöschte Auswahl aus der Benutzerverwaltung entfernen.
- [x] Fehler im geöffneten Löschdialog anzeigen, ohne die Bestätigung oder den ausgewählten Benutzer vorzeitig zu verlieren.

### Schritt 5: Veraltete Dialogzustände und Abhängigkeiten bereinigen

- [x] Nicht mehr benötigte Outputs, Signale, Methoden und Imports des bisherigen kombinierten Dialogs entfernen.
- [x] Die bestehenden Zuordnungskomponenten nur soweit für ihren neuen Dialogkontext erforderlich verschieben oder anpassen.
- [x] Dialoge einheitlich mit `pur-dialog__panel` und bei zusätzlichem Platzbedarf mit `pur-dialog__panel--large` öffnen.
- [x] Alle Formulare während ihrer eigenen Schreiboperation vollständig deaktivieren und wiederholte Submit-Aufrufe verhindern.

### Tests und Abschluss

- [x] Die Menüeinträge, deaktivierten Zustände und die rollenabhängig fehlende Löschaktion testen.
- [x] Profildialogtests auf den eigenständigen Profilspeichervorgang begrenzen.
- [x] Datenzuordnungsdialog für Office-, Filial- und Mitarbeiterkonten einschließlich Abbruch, Erfolg und Fehler testen.
- [x] Löschdialog für Sicherheitsabfrage, Masterausschluss, laufenden Schreibvorgang, Erfolg und Fehler testen.
- [x] Store-Zustand und ausgewähltes Profil nach Aktualisierung beziehungsweise Löschung prüfen.
- [x] Die vollständige Testsuite mit `npm test` ausführen.
- [x] Den Office-Build mit `npm run build:office` ausführen.
- [x] Alle drei Dialoge auf Desktop und kleinem Viewport einschließlich Tastaturbedienung manuell prüfen.
- [x] `docs/projekt-stand.md` nach erfolgreichem Abschluss aktualisieren.

### Erledigt, wenn

- [x] Für Nicht-Masterprofile sind die drei zulässigen Aktionen über ein verständliches Menü erreichbar; Masterprofile öffnen
      ihre einzige zulässige Bearbeitungsaktion direkt.
- [x] Profilbearbeitung, Datenzuordnung und Kontolöschung finden in voneinander unabhängigen Dialogen statt.
- [x] Zu keinem Zeitpunkt liegen zwei Anwendungsdialoge übereinander.
- [x] Jeder Dialog besitzt genau die zu seinem Schreibvorgang gehörenden Eingaben, Zustände und Abschlussaktionen.
- [x] Masterkonten können nicht gelöscht und eigene Masterprofile nicht deaktiviert werden.
- [x] Oberfläche und Store zeigen nach jeder bestätigten Aktion unmittelbar den aktuellen Stand.
- [x] Tests, Build und manuelle responsive Prüfung sind erfolgreich.

## 19. Done Todo: Benutzeranlage und Benutzerverwaltung auf eigene Seiten aufteilen

### Ziel

Die bisher gemeinsam unter `/systemverwaltung/benutzer` dargestellten Bereiche `Benutzer anlegen` und `Benutzer verwalten`
werden als eigenständige Routenseiten bereitgestellt. Beide Seiten bleiben ausschließlich für Master erreichbar und verwenden
weiterhin die vorhandenen fachlichen Komponenten, Dialoge und den gemeinsamen `BenutzerVerwaltungStore`. Die Systemnavigation
verlinkt beide Seiten direkt; der bisherige Benutzerpfad bleibt als Weiterleitung erhalten.

### Betroffene Dateien

Änderungen:

- `src/app/app.routes.ts`
- `src/app/app.routes.spec.ts`
- `src/app/commons/constants/navigation.constants.ts`
- `src/app/commons/constants/navigation.constants.spec.ts`
- `src/app/commons/utils/navigation/rollen-navigation.spec.ts`
- `src/app/components/app-shell/app-sidenav/app-sidenav.spec.ts`
- `src/app/components/app-shell/app-sidenav/app-sidenav-nested-navigation/app-sidenav-nested-navigation.spec.ts`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.html`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.scss`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.spec.ts`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-page.ts`
- `docs/projekt-plan.md`
- `docs/projekt-stand.md`

Neu hinzugefügt:

- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-anlegen-page/`
- `src/app/pages/systemverwaltung-page/benutzer-page/benutzer-verwalten-page/`

### Schritt 1: Eigenständige Benutzerseiten und Unterrouten vorbereiten

- [x] Die Routenseite `BenutzerAnlegenPage` unter `benutzer-page/benutzer-anlegen-page` anlegen.
- [x] Die Routenseite `BenutzerVerwaltenPage` unter `benutzer-page/benutzer-verwalten-page` anlegen.
- [x] `/systemverwaltung/benutzer/anlegen` mit dem Toolbar-Titel `Benutzer anlegen` bereitstellen.
- [x] `/systemverwaltung/benutzer/verwalten` mit dem Toolbar-Titel `Benutzer verwalten` bereitstellen.
- [x] `/systemverwaltung/benutzer` auf `/systemverwaltung/benutzer/verwalten` weiterleiten.
- [x] Den bestehenden Schutz durch Authentifizierungs-, Initialisierungs-, Bereichs- und Master-Guard unverändert übernehmen.

### Schritt 2: Benutzeranlage auf die eigene Seite übernehmen

- [x] Die vorhandene Komponente `BenutzerAnlage` ausschließlich auf der neuen Anlegen-Seite darstellen.
- [x] Das Seitenlayout mit `pur-page pur-page--limited` bereitstellen und die bestehende Formularstruktur unverändert erhalten.
- [x] Laden, Auswahl und Zurücksetzen der rollenabhängigen Datenzuordnung unverändert über den gemeinsamen Store abwickeln.
- [x] Erfolgs- und Fehlerrückmeldungen beim Verlassen der Anlegen-Seite bereinigen.
- [x] Die vorhandenen Tests der Benutzeranlage auf die neue Routenseite und ihre fachliche Komponente aufteilen.

### Schritt 3: Benutzerverwaltung auf die eigene Seite übernehmen

- [x] Die vorhandene Komponente `BenutzerVerwaltung` ausschließlich auf der neuen Verwalten-Seite darstellen.
- [x] Profildialog, Datenzuordnungsdialog und Löschdialog unverändert direkt aus der Benutzerverwaltung öffnen.
- [x] Auswahl-, Erfolgs- und Fehlerzustände beim Verlassen der Verwalten-Seite kontrolliert bereinigen.
- [x] Die vorhandenen Tests für Profilauswahl, Aktionsmenü und direkten Master-Aufruf erhalten.

### Schritt 4: Systemnavigation auf zwei Benutzerlinks umstellen

- [x] Den bisherigen Navigationseintrag `Benutzerverwaltung` durch `Benutzer anlegen` und `Benutzer verwalten` ersetzen.
- [x] Für beide Einträge eindeutige IDs, passende Material-Icons und die neuen Routen verwenden.
- [x] Reihenfolge und aktive Hervorhebung beider Links in der aufgeklappten Gruppe `Systemverwaltung` absichern.
- [x] Die rollenabhängige Filterung unverändert beibehalten, sodass beide Links ausschließlich für Master erscheinen.

### Schritt 5: Kombinierte Seite entfernen und Dokumentation aktualisieren

- [x] Den Divider und die nicht mehr benötigte kombinierte Darstellung aus `BenutzerPage` entfernen.
- [x] Nicht mehr benötigte Dateien der bisherigen kombinierten Routenseite löschen, sobald alle Tests migriert sind.
- [x] Veraltete Verweise auf die gemeinsame Benutzerseite in Projektplan und Projektstand anpassen.
- [x] Die beiden eigenständigen Seiten auf Desktop und kleinem Viewport prüfen.

### Tests und Abschluss

- [x] Routentests für beide Zielrouten, ihre Toolbar-Titel und die Weiterleitung ergänzen.
- [x] Navigationstests auf beide Links, Reihenfolge, Master-Sichtbarkeit und aktive Route anpassen.
- [x] Seitentests für getrennte Darstellung und Feedback-Bereinigung ergänzen.
- [x] Sicherstellen, dass Anlage-, Profil-, Datenzuordnungs- und Löschabläufe fachlich unverändert funktionieren.
- [x] Die vollständige Testsuite mit `npm test` ohne Watch-Modus ausführen.
- [x] Den Office-Build mit `npm run build:office` ausführen.
- [x] Beide Seiten einschließlich Tastaturbedienung manuell prüfen.
- [x] `docs/projekt-stand.md` nach erfolgreichem Abschluss aktualisieren.
- [x] Das vollständig abgeschlossene Todo unter Erhalt aller Markierungen nach `docs/todo_erledigt.md` verschieben.

### Erledigt, wenn

- [x] `Benutzer anlegen` und `Benutzer verwalten` sind eigenständige, direkt aufrufbare Seiten.
- [x] Die Systemnavigation enthält für Master zwei eindeutige und korrekt hervorgehobene Benutzerlinks.
- [x] Der bisherige Pfad `/systemverwaltung/benutzer` führt ohne Fehler zur Benutzerverwaltung.
- [x] Die kombinierte Darstellung mit Divider wird nicht mehr verwendet.
- [x] Alle bestehenden Benutzeranlage- und Benutzerverwaltungsabläufe funktionieren unverändert.
- [x] Tests, Office-Build und manuelle responsive Prüfung sind erfolgreich.

## 20. Filialeinstellungen und Öffnungszeiten verwalten

#### Ziel

Filialbezogene Einstellungen werden unabhängig von einzelnen Fachbereichen als gemeinsame Grundlage je Filiale verwaltet. In der
Hauptnavigation entsteht dafür die ausklappbare Gruppe `Einstellungen`. Ihr erster Unterpunkt `Öffnungszeiten` ist unter
`/einstellungen/oeffnungszeiten` erreichbar; weitere Einstellungsseiten können später als gleichrangige Unterpunkte ergänzt
werden. Die gesamte Gruppe wird über den App-Bereich `einstellungen` freigegeben.

Der erste Ausbau umfasst die Feiertagsauflösung für Nordrhein-Westfalen sowie die Kundenöffnungszeiten. Die
Konfiguration wird unterhalb der jeweiligen Filiale in der Collection `einstellung` gespeichert. Das Dokument `allgemein`
enthält die dafür benötigten Grundlagen. Das Dokument `oeffnungszeiten` enthält die regelmäßigen Wochenregeln.
Wiederkehrende oder berechnete besondere Tage werden mit sichtbarer Bezeichnung in der Subcollection `sondertag` verwaltet.
Konkrete Abweichungen für ein einzelnes Datum liegen in der Subcollection `ausnahme`, damit die Listen nicht im zentralen
Einstellungsdokument wachsen.

Die Öffnungszeiten beschreiben ausschließlich den Kundenbetrieb der Filiale. Sie werden nicht mit den Arbeitszeiten eines
Schichtmodells vermischt und begrenzen Mitarbeiterschichten nicht automatisch. Dadurch bleiben Vor- und Nachbereitung sowie
Arbeiten an geschlossenen Tagen grundsätzlich fachlich abbildbar.

Diese damalige Abgrenzung wird für das spätere Schichtraster durch die in Todo 21.9 festgelegte Ableitung konkretisiert und
teilweise ersetzt: Öffnungsbeginn und Öffnungsende bestimmen dort automatisch die äußeren Rastergrenzen; Vor- und
Nachbereitung werden über ausdrückliche Minutenwerte der äußeren Modellschichten abgebildet.

#### Betroffene Dateien

Änderungen:

- functions/src/create-benutzer.ts
- functions/src/create-benutzer.spec.ts
- functions/src/update-benutzer-profil.ts
- functions/src/update-benutzer-profil.spec.ts
- src/app/app.routes.ts
- src/app/app.routes.spec.ts
- src/app/commons/constants/app-kontext-selector.constants.ts
- src/app/commons/constants/app-kontext-selector.constants.spec.ts
- src/app/commons/constants/firebase.constants.ts
- src/app/commons/constants/firebase.constants.spec.ts
- src/app/commons/constants/navigation.constants.ts
- src/app/commons/constants/navigation.constants.spec.ts
- src/app/commons/models/app/app-bereich.ts
- src/app/commons/models/app/firestore-pfad.types.ts
- src/app/commons/utils/benutzer/erlaubte-bereiche.ts
- src/app/commons/utils/benutzer/erlaubte-bereiche.spec.ts
- src/app/components/system/benutzer/benutzer-anlage/benutzer-anlage.ts
- src/app/components/system/benutzer/benutzer-anlage/benutzer-anlage.spec.ts
- src/app/components/system/benutzer/benutzer-verwaltung/benutzer-bearbeiten-dialog/benutzer-bearbeiten-dialog.ts
- src/app/components/system/benutzer/benutzer-verwaltung/benutzer-bearbeiten-dialog/benutzer-bearbeiten-dialog.spec.ts
- src/assets/scss/modules/_list.scss
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/matrizen/berechtigungen.md
- docs/matrizen/kontextselektor.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/commons/models/domain/filialeinstellung.ts
- src/app/commons/utils/filialeinstellung/feiertag.ts
- src/app/commons/utils/filialeinstellung/feiertag.spec.ts
- src/app/commons/utils/filialeinstellung/oeffnungsregel-aufloesung.ts
- src/app/commons/utils/filialeinstellung/oeffnungsregel-aufloesung.spec.ts
- src/app/pages/einstellungen/oeffnungszeiten-page/oeffnungszeiten-page.ts
- src/app/pages/einstellungen/oeffnungszeiten-page/oeffnungszeiten-page.html
- src/app/pages/einstellungen/oeffnungszeiten-page/oeffnungszeiten-page.scss
- src/app/pages/einstellungen/oeffnungszeiten-page/oeffnungszeiten-page.spec.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.html
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.scss
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.spec.ts
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.ts
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.html
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.scss
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.spec.ts
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.ts
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.html
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.scss
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.spec.ts
- src/app/components/shared/eingabe-datum/eingabe-datum.ts
- src/app/components/shared/eingabe-datum/eingabe-datum.html
- src/app/components/shared/eingabe-datum/eingabe-datum.scss
- src/app/components/shared/eingabe-datum/eingabe-datum.spec.ts
- src/app/components/shared/eingabe-zeit/eingabe-zeit.ts
- src/app/components/shared/eingabe-zeit/eingabe-zeit.html
- src/app/components/shared/eingabe-zeit/eingabe-zeit.scss
- src/app/components/shared/eingabe-zeit/eingabe-zeit.spec.ts
- docs/architektur/components/einstellungen.md
- docs/architektur/services/filialeinstellung-service.md
- docs/architektur/stores/filialeinstellung-store.md
- src/app/services/domain/filialeinstellung.service.ts
- src/app/services/domain/filialeinstellung.service.spec.ts
- src/app/stores/domain/filialeinstellung.store.ts
- src/app/stores/domain/filialeinstellung.store.spec.ts

#### [x] Schritt 1: Firestore-Struktur und Einstellungsmodell festlegen

- [x] Die Collection `filiale/{filialeId}/einstellung` als gemeinsamen Ablageort für filialbezogene Konfiguration einführen.
- [x] Im Dokument `einstellung/allgemein` das Bundesland speichern. Die Oberfläche verwendet zunächst fest
      Nordrhein-Westfalen (`DE-NW`); eine Auswahl ist noch nicht vorgesehen. Die deutschlandweit einheitlich verwendete
      Zeitzone `Europe/Berlin` bleibt eine technische Konstante und wird nicht als Filialeinstellung gespeichert.
- [x] Im Dokument `einstellung/oeffnungszeiten` die festen Einträge `montag`, `dienstag`, `mittwoch`, `donnerstag`, `freitag`,
      `samstag` und `sonntag` als regelmäßige Wochenregeln speichern.
- [x] Jede geöffnete Öffnungsregel mit `beginnLokalzeit`, `endeLokalzeit` und `endetAmFolgetag` als genau einen durchgehenden
      Zeitraum modellieren. Pausen und mehrere Öffnungszeiträume innerhalb eines Tages sind nicht vorgesehen. Geschlossene
      Regeln dürfen für eine spätere Wiederaktivierung entweder keine Zeitwerte oder eine vollständige gültige Zeitfolge
      enthalten. Solange sie geschlossen sind, werden vorhandene Zeitwerte fachlich nicht berücksichtigt.
- [x] Besondere Tage unter `einstellung/oeffnungszeiten/sondertag/{sondertagId}` speichern. Jeder Eintrag enthält mindestens
      `bezeichnung`, `aktiv`, eine diskriminierte `datumsregel` und eine eigene `oeffnungsregel`.
- [x] Für `datumsregel` mindestens `jaehrlichFestesDatum` mit Monat und Tag sowie `gesetzlicherFeiertag` mit einem zentral
      definierten Feiertagsschlüssel unterstützen. Dadurch lassen sich beispielsweise Heiligabend und Silvester ebenso wie
      Karfreitag oder Ostermontag eindeutig benennen und auflösen.
- [x] Datumsbezogene Abweichungen unter `einstellung/oeffnungszeiten/ausnahme/{YYYY-MM-DD}` speichern. Ein Ausnahmedokument
      enthält Datum, Bezeichnung und eine vollständige Öffnungsregel für genau dieses Datum.

#### [x] Schritt 2: Auflösungsreihenfolge verbindlich definieren

- [x] Einen zentralen Katalog und eine lokal ausführbare Berechnung für bundeslandspezifische feste und bewegliche gesetzliche
      Feiertage bereitstellen. Feiertagsschlüssel, Bezeichnung und Datum dürfen keine unkontrollierte externe
      Laufzeitabhängigkeit haben.
- [x] Die bekannten gesetzlichen Feiertage sowie übliche feste Sondertage bei der Initialisierung einer Filiale als
      erweiterbare Liste anlegen. Benutzer bearbeiten deren Öffnungsregel und Aktivstatus; berechnete Feiertagsdaten werden
      nicht manuell gepflegt. Weitere feste jährliche Sondertage können ergänzt werden.
- [x] Für ein konkretes Datum zuerst eine datumsbezogene Ausnahme, danach einen passenden aktiven Sondertag und zuletzt die
      regelmäßige Wochenregel auswerten: `Ausnahme → Sondertag → Wochentag`.
- [x] Kollisionen mehrerer aktiver Sondertage für dasselbe Datum als Konfigurationsfehler behandeln. Eine Datumsausnahme darf
      eine solche Kollision bewusst überschreiben; ohne Ausnahme wird keine beliebige Reihenfolge verwendet.
- [x] Eine über Mitternacht reichende Öffnungsregel vollständig dem Datum zuordnen, an dem sie beginnt. Die Regel des Folgetags
      greift erst nach dem Ende dieses Zeitraums.
- [x] Bei einem Bundeslandwechsel gemeinsame systemdefinierte Feiertage mit ihrer angepassten Öffnungsregel erhalten, nicht mehr
      landesweit geltende entfernen und neu geltende inaktiv ergänzen. Benutzerdefinierte Sondertage bleiben
      unverändert.
- [x] Fehlende oder unvollständige Einstellungen nicht stillschweigend als geöffnet interpretieren. Für Laden, Bearbeiten und
      Dienstplananlage einen verständlichen Fehler- beziehungsweise Initialisierungszustand festlegen.
- [x] Öffnungszeiten als Information behandeln. Ob eine konkrete Mitarbeiterschicht außerhalb der Öffnungszeit fachlich
      zulässig ist, wird nicht allein aus der Öffnungsregel abgeleitet.

#### [x] Schritt 3: Service, Store und Sicherheit umsetzen

- [x] Einen `FilialeinstellungService` für das Laden und Speichern der allgemeinen Einstellungen, Wochenregeln, Sondertage und
      datumsbezogenen Ausnahmen einer konkreten Filiale bereitstellen.
- [x] Einen `FilialeinstellungStore` mit getrennten Filialkontexten, Lade- und Schreibzuständen sowie einer öffentlichen
      Auflösung der für ein Datum gültigen Öffnungsregel bereitstellen.
- [x] Schreibvorgänge für die begrenzten Einstellungsdokumente atomar ausführen und Sondertage sowie Ausnahmen als einzelne
      Dokumente unabhängig verwalten.
- [x] Firestore Rules gemäß Berechtigungsmatrix auf berechtigte Rollen, aktive Profile, Filialzugriffe, den Bereich
      `einstellungen` und die vorgesehenen Collection-Pfade begrenzen; fachliche Datenvalidierung im TypeScript-Code halten.
- [x] Bestehende Filialen ohne Einstellungsdokumente kontrolliert initialisieren; Bundesland und Öffnungszeiten dürfen nicht aus
      Postleitzahl oder Ortsname geraten werden.

#### [x] Schritt 4: Einstellungsoberfläche einordnen und umsetzen

- [x] Die komponentenlose Elternroute `/einstellungen` mit dem App-Bereich `einstellungen` und die direkt routbare Page
      `/einstellungen/oeffnungszeiten` anlegen. Die Sidebar zeigt `Einstellungen` als ausklappbare Gruppe und darunter zunächst
      ausschließlich `Öffnungszeiten`.
- [x] Öffnungszeiten je ausgewählter Filiale getrennt laden und bearbeiten; Änderungen einer Filiale dürfen keine andere
      ausgewählte Filiale beeinflussen. Bundesland und Zeitzone werden nicht als Formularfelder dargestellt.
- [x] Alle sieben Wochentage vollständig darstellen. Geschlossene Tage zeigen ihre gespeicherten Zeitfelder deaktiviert;
      geöffnete Tage verlangen genau eine gültige Beginn- und Endzeit und können ausdrücklich am Folgetag enden.
- [x] Neue Filialeinstellungen für alle sieben Wochentage mit `06:00` bis `01:00` Uhr am Folgetag vorbelegen und gesetzliche
      Feiertage sowie Heiligabend und Silvester zunächst inaktiv anlegen. Fehlende Zeitwerte von Feiertagen und jährlichen
      Sondertagen im Bearbeitungsdialog ebenfalls mit `06:00` bis `01:00` Uhr vorbelegen.
- [x] Einen gültigen, noch nicht initialisierten Einstellungsbestand unmittelbar speichern können; bei bestehenden Einstellungen
      weiterhin eine fachliche Änderung verlangen.
- [x] Die Oberfläche in `Wochentage`, `Gesetzliche Feiertage`, `Jährliche Sondertage` und `Einmalige Sondertage` gliedern.
      Heiligabend und Silvester werden als jährliche Sondertage und nicht als gesetzliche Feiertage dargestellt.
- [x] Eigene Sondertage mit Bezeichnung, Öffnungsstatus und gegebenenfalls abweichenden Zeiten anlegen, bearbeiten und löschen.
      Sondertage gelten immer jährlich nach Monat und Tag und können deaktiviert werden. Einmalige Sondertage werden technisch
      als konkrete Datumsausnahmen über eine getrennte Aktion ohne Aktivstatus angelegt, bearbeitet und gelöscht.
- [x] Gesetzliche Feiertage aus dem zentralen Katalog anbieten; ihre Berechnungsregel ist nicht frei editierbar.
- [x] Die wirksame Priorität `Ausnahme → Sondertag → Wochentag` in der Oberfläche verständlich erläutern.

#### [x] Tests und Abschluss

- [x] Modell- und Validierungstests für alle Wochentage, über Mitternacht reichende Zeiten, geschlossene Regeln, beide
      Datumsregeltypen, ungültige Zeiten, Sondertage und Ausnahmen ergänzen.
- [x] Service- und Store-Tests für getrennte Filialkontexte, Initialisierung, Sondertagspflege, Speichern und Löschen von
      Ausnahmen sowie die Datumsauflösung ergänzen.
- [x] Component-Tests für allgemeine Grundlagen, vollständige Wochenöffnung, Sondertage und datumsbezogene Ausnahmen ergänzen.
- [x] Navigation, Route Guard, Benutzeranlage und Profilbearbeitung für den App-Bereich `einstellungen` testen.
- [x] Firestore-Emulator-Tests für erlaubte Filialzugriffe, bekannte Einstellungsdokumente und abgewiesene Fremd- oder
      Fehlschreibzugriffe ergänzen.
- [x] Manuell unterschiedliche Öffnungszeiten für jeden Wochentag, eine Öffnung bis zum Folgetag, einen festen Sondertag,
      einen berechneten Feiertag und eine überschreibende datumsbezogene Ausnahme prüfen.
- [x] Fachkonzept, Architektur, Projektstand und Datenübergang aktualisieren.
- [x] Firestore Rules und Functions mit dem App-Bereich `einstellungen` produktiv deployen und die Profilbearbeitung mit einem
      realen Masterkonto prüfen.
- [x] Die geänderten Firestore Rules ohne gespeichertes Feld `zeitzone` produktiv deployen. Vorhandene ältere
      Einstellungsdokumente bleiben lesbar und entfernen das Feld beim nächsten Speichern.
- [x] `npm test`, `npm run test:rules`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich
      ausführen.

#### Erledigt, wenn

- [x] Jede Filiale besitzt genau eine verbindliche allgemeine Einstellung mit dem zunächst fest verwendeten Bundesland
      Nordrhein-Westfalen.
- [x] Jede Filiale besitzt eine Öffnungsregel für jeden Wochentag und eine erweiterbare, bezeichnete Liste besonderer Tage.
- [x] Feste jährliche Sondertage und zentral berechnete gesetzliche Feiertage können unterschiedliche Öffnungsregeln besitzen.
- [x] Datumsbezogene Ausnahmen überschreiben Sondertags- und Wochentagsregeln nachvollziehbar.
- [x] Geschlossene und geöffnete Tage werden vollständig validiert und verständlich bearbeitet.
- [x] Der berechtigte Benutzer erreicht die Öffnungszeiten über `Einstellungen → Öffnungszeiten`; der App-Bereich
      `einstellungen` schützt die gesamte Gruppe.
- [x] Öffnungszeiten bleiben von den Arbeitszeiten der Schichtmodelle fachlich und technisch getrennt.
- [x] Service, Store, UI und Firestore Rules arbeiten ausschließlich im konkreten Filialpfad.
- [x] Tests, Builds, Dokumentation und der beschlossene Datenübergang sind abgeschlossen.

## 21. Dienst- und Schichtplanung

Der Schichtplan wird schrittweise aus filialbezogenen Monatsplänen aufgebaut, die in einer filialübergreifenden Arbeitsansicht
zusammengeführt werden können. Die erste Ausbaustufe konzentriert sich auf eine manuelle Planung mit klarer Entwurfs- und
Veröffentlichungslogik. Automatische Planung, Urlaubsverwaltung, Zeiterfassung, Schichttausch und Benachrichtigungen bleiben
zunächst außerhalb des vereinbarten Umfangs.

### [x] 21.1 Fachliches Modell und erste Ausbaustufe festlegen

#### Ziel

Vor der technischen Umsetzung werden die Begriffe, Zustände und verbindlichen Regeln einer filialbezogenen Schichtplanung
festgelegt. Die erste Ausbaustufe soll einen überschaubaren, fachlich vollständigen Ablauf von der manuellen Planung bis zur
Veröffentlichung abbilden.

#### Betroffene Dateien

Änderungen:

- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

#### Schritt 1: Planungsgegenstand und Zeitraum festlegen

- [x] `Dienstplan` als Plan einer Filiale für einen eindeutig bestimmten Zeitraum fachlich definieren.
- [x] Festlegen, ob die erste Ausbaustufe ausschließlich vollständige Kalendermonate oder frei wählbare Zeiträume
      unterstützt.
- [x] Zeitzone, Monatsgrenzen und Darstellung von Schichten über Mitternacht verbindlich festlegen.
- [x] Festlegen, ob pro Filiale und Zeitraum genau ein Dienstplan oder mehrere versionierte Pläne existieren dürfen.

#### Schritt 2: Schicht und Mitarbeiterzuordnung definieren

- [x] Pflichtangaben einer Schicht festlegen, mindestens Datum, Beginn, Ende, Pause und zugeordneter Mitarbeiter.
- [x] Entscheiden, ob eine Schicht optional eine Tätigkeit, einen Bereich oder eine kurze interne Notiz enthalten darf.
- [x] Festlegen, ob eine Schicht in der ersten Ausbaustufe genau einem Mitarbeiter oder mehreren Mitarbeitern zugeordnet wird.
- [x] Regeln für Schichten ohne Mitarbeiter sowie für inaktive oder nicht mehr der Filiale zugeordnete Mitarbeiter bestimmen.
- [x] Definieren, dass die Lohnzeit der vollständigen Zeitspanne von Beginn bis Ende entspricht und die bezahlte Pause
      einschließt.

#### Schritt 3: Zustände und fachliche Regeln festlegen

- [x] Mindestens die Zustände `entwurf` und `veroeffentlicht` einschließlich erlaubter Zustandswechsel definieren.
- [x] Festlegen, ob ein veröffentlichter Dienstplan direkt bearbeitet, in den Entwurf zurückgesetzt oder als neue Version
      fortgeführt wird.
- [x] Überlappende Mitarbeiterschichten, ungültige Zeitangaben und unzulässige Pausen als verbindliche Konflikte definieren.
- [x] Entscheiden, welche weiteren Hinweise wie lange Arbeitszeiten oder kurze Ruhezeiten zunächst nur angezeigt werden.
- [x] Festlegen, welche fachlichen Prüfungen das Speichern eines Entwurfs und welche erst die Veröffentlichung verhindern.

#### Tests und Abschluss

- [x] Begriffe, Zustände, Zeitregeln und Abgrenzung der ersten Ausbaustufe in `docs/projekt-plan.md` dokumentieren.
- [x] Die Entscheidungen mit den vorhandenen Filial- und Mitarbeiterdatenmodellen abgleichen.
- [x] Offene fachliche Entscheidungen ausdrücklich markieren und vor Beginn von 21.2 abschließen.

#### Erledigt, wenn

- [x] Dienstplan, Zeitraum, Schicht, Mitarbeiterzuordnung und Veröffentlichungszustände sind eindeutig beschrieben.
- [x] Pflichtangaben, Berechnungen, Konflikte und erlaubte Zustandswechsel sind festgelegt.
- [x] Der Umfang der ersten Ausbaustufe ist gegenüber späteren Erweiterungen klar abgegrenzt.

### [x] 21.2 Rollen, Datenzugriff und Arbeitsablauf festlegen

#### Ziel

Für jede Benutzerrolle wird verbindlich festgelegt, welche Dienstpläne sie in welchem Filialkontext lesen oder verändern darf.
Der Ablauf vom Entwurf bis zur veröffentlichten Ansicht erhält klare Verantwortlichkeiten.

#### Betroffene Dateien

Änderungen:

- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

#### Schritt 1: Rollen und Filialgrenzen festlegen

- [x] Leserechte für `master`, `office`, `filiale` und `mitarbeiter` je Dienstplanzustand festlegen.
- [x] Schreib-, Lösch- und Veröffentlichungsrechte der Rollen getrennt definieren.
- [x] Office-Zugriffe auf ausdrücklich freigegebene Filialen und Filialkonten auf ihre eigene Filiale begrenzen.
- [x] Für Mitarbeiter festlegen, ob sie nur eigene Schichten oder den veröffentlichten Plan ihrer Filialen sehen dürfen.
- [x] Die Rolle `dienstplaner` als zusätzliche Frontend-Bedienberechtigung für aktive Firma-Mitarbeiter der eigenen Filiale
      festlegen, ohne damit Schreibrechte in der Mitarbeiter-App zu gewähren.
- [x] Das Verhalten bei mehreren erlaubten Filialen ohne künstlichen Sammelkontext bestimmen.

#### Schritt 2: Planungsablauf festlegen

- [x] Verantwortliche Rolle für das Erstellen eines Dienstplans und das erstmalige Anlegen von Schichten bestimmen.
- [x] Bearbeitung, Prüfung, Veröffentlichung und gegebenenfalls Zurückziehen als nachvollziehbaren Ablauf definieren.
- [x] Festlegen, ob und wie veröffentlichte Pläne nachträglich geändert werden dürfen.
- [x] Entscheiden, ob Änderungen und Veröffentlichungen mit Benutzer, Zeitpunkt und vorherigem Zustand protokolliert werden.
- [x] Verhalten bei gelöschten, inaktiven oder aus einer Filiale entfernten Mitarbeitern festlegen.

#### Schritt 3: Abgrenzung späterer Funktionen dokumentieren

- [x] Automatische Schichtplanung und Optimierung zunächst ausschließen.
- [x] Urlaubs-, Krankheits- und sonstige Abwesenheitsverwaltung als eigene spätere Fachfunktion behandeln.
- [x] Zeiterfassung, Sollstunden, Lohnabrechnung und gesetzliche Gesamtprüfung zunächst ausschließen.
- [x] Schichttausch, Freigabewünsche und Push-Benachrichtigungen für eine spätere Ausbaustufe vormerken.
- [x] Offline-Schreibvorgänge nur bei konkretem Bedarf über das zurückgestellte Todo 9 planen.

#### Tests und Abschluss

- [x] Eine Rollenmatrix für Lesen, Erstellen, Bearbeiten, Löschen und Veröffentlichen dokumentieren.
- [x] Beispielabläufe für Filiale, Office und Mitarbeiter anhand mindestens eines Dienstplans prüfen.
- [x] Die Rollenentscheidungen mit Navigation, Bereichsfreigaben und vorhandenen Datenzugriffsregeln abgleichen.

#### Erledigt, wenn

- [x] Jede Rolle besitzt eindeutig festgelegte Rechte pro Filialkontext und Dienstplanzustand.
- [x] Der vollständige Arbeitsablauf vom Entwurf bis zur veröffentlichten Ansicht ist beschrieben.
- [x] Spätere Funktionen sind ausdrücklich vom ersten Umsetzungsumfang abgegrenzt.

### [x] 21.3 Datenmodell, Firestore-Pfade und Sicherheitsregeln planen

#### Ziel

Das technische Datenmodell bildet die beschlossenen fachlichen Regeln ohne sprachlich gemischte Firestore-Pfade ab. Datenzugriffe,
gleichzeitige Änderungen und veröffentlichte Stände werden vor der UI-Umsetzung sicher geplant.

#### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/dienstplan.ts
- src/app/commons/models/domain/schicht.ts
- src/app/commons/constants/firebase.constants.ts
- src/app/commons/constants/app-kontext-selector.constants.ts
- src/app/commons/constants/app-kontext-selector.constants.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/matrizen/cache-strategien.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

#### Schritt 1: Domainmodell und Firestore-Struktur entwerfen

- [x] IDs, Referenzen, Zeitwerte, Zustände und Änderungsmetadaten für Dienstplan und Schicht modellieren.
- [x] Entscheiden, ob Schichten im Dienstplandokument oder in einer Untercollection gespeichert werden.
- [x] Einen ausschließlich deutschen Firestore-Pfad innerhalb der bestehenden Unternehmer-, Firmen- und Filialhierarchie
      festlegen.
- [x] Abfragewege für Filiale, Zeitraum, Mitarbeiter und Veröffentlichungszustand bestimmen.
- [x] Pur Filiale auf die vollständige Startladung aller Mitarbeiter mit der bestehenden Stammdatenstrategie `cacheFirst` sowie
      aller Dienstpläne, Versionen und Schichten der eigenen Filiale ohne Jahresbegrenzung mit `networkFirst` und persistentem
      IndexedDB-Cache festlegen.
- [x] Master und Office auf gezieltes Laden einer ausgewählten Filiale und eines Monats sowie Mitarbeiter auf die
      veröffentlichte Version eines ausgewählten Monats mit `networkOnly` festlegen.
- [x] Benötigte Firestore-Indizes und erwartete Dokumentgrößen prüfen.
- [x] Festhalten, dass die erste Ausbaustufe keine zusätzlichen zusammengesetzten Indizes benötigt und die getrennten Dokumente
      nicht mit der Anzahl der Jahre, Versionen oder Schichten anwachsen.

#### Schritt 2: Konsistenz und gleichzeitige Bearbeitung planen

- [x] Festlegen, welche Änderungen atomar in einer Transaktion oder einem Batch gespeichert werden müssen.
- [x] Eine Strategie für konkurrierende Änderungen an demselben Dienstplan bestimmen.
- [x] Sicherstellen, dass die Veröffentlichung nur für einen vollständig geprüften aktuellen Stand möglich ist.
- [x] Entscheiden, ob veröffentlichte Versionen unveränderlich gespeichert oder über ein Änderungsprotokoll nachvollzogen
      werden.
- [x] Verhalten bei teilweise fehlgeschlagenen Schreibvorgängen festlegen.
- [x] Alle Dienstplanaktionen im Angular-Frontend über den Firestore Client ausführen und Cloud Functions sowie andere
      serverseitige Fachaktionen für diesen Bereich ausschließen.
- [x] Jede Schichtänderung über das gemeinsame Versionsdokument serialisieren und dessen Revision genau um eins erhöhen.
- [x] Bei abweichender Revision den Schreib- oder Veröffentlichungsvorgang abbrechen, den aktuellen Stand laden und erneut
      prüfen.

#### Schritt 3: Firestore Rules planen

- [x] Die rekursive Filialregel so begrenzen, dass sie keine der drei konkreten Dienstplanregeln umgehen kann.
- [x] Gemeinsame Hilfsfunktionen für aktives Profil, Auth-Rolle und vollständigen Filialpfad verwenden.
- [x] Je eine Regel für Dienstplan, Version und Schicht anlegen.
- [x] Planer gemäß Berechtigungsmatrix auf erlaubte Filialpfade und CRUD-Aktionen begrenzen; Schema, UID, Zeitstempel, Revision,
      Zustandswechsel und Mitarbeiterreferenz im TypeScript-Code prüfen.
- [x] Mitarbeiterzugänge auf Leserechte in den über den verknüpften Mitarbeiter zugeordneten Filialen begrenzen und sämtliche
      Schreibzugriffe sperren; ausschließlich veröffentlichte Stände im Frontend laden und anzeigen.
- [x] Dokumentieren, dass Firestore Rules den im Filial-Frontend geführten Mitarbeiter nicht als Auth-Identität erkennen und die
      zusätzliche Prüfung auf `dienstplaner` daher bei einem manipulierten Client umgangen werden kann.
- [x] Dokumentieren, dass zeitliche Konflikte ohne serverseitige Fachlogik nur im Frontend geprüft und nicht vollständig gegen
      einen manipulierten Client abgesichert werden können.

#### Tests und Abschluss

- [x] Modelltests für Zeitberechnung, Zustände und Normalisierung vorbereiten.
- [x] Firestore-Emulator-Testfälle für jede Rolle, fremde Filialen und die CRUD-Rechte der Matrix festlegen.
- [x] Das Datenmodell anhand eines Dienstplans mit mehreren Tagen, Mitarbeitern und Schichten probeweise durchspielen.
- [x] Datenmodell, Pfade, Indizes und Sicherheitsentscheidungen in der Projektdokumentation festhalten.

#### Erledigt, wenn

- [x] Domainmodell, Firestore-Pfade, Abfragen und benötigte Indizes sind eindeutig festgelegt.
- [x] Konsistenz- und Konfliktstrategie unterstützen den beschlossenen Veröffentlichungsablauf.
- [x] Rollen- und Filialgrenzen können durch automatisierte Firestore-Emulator-Tests nachgewiesen werden.

### [x] 21.4 Dienstplan-Grundfunktion umsetzen

#### Ziel

Die vorhandene Platzhalterseite wird zu einer bedienbaren filialbezogenen Monatsplanung. Berechtigte Benutzer können einen
Entwurf anlegen, filialbezogene Schichtvorlagen verwalten und Mitarbeiter mithilfe dieser Vorlagen manuell zuordnen.

#### Betroffene Dateien

Änderungen:

- src/app/app.routes.ts
- src/app/app.routes.spec.ts
- src/app/commons/constants/navigation.constants.ts
- src/app/commons/constants/navigation.constants.spec.ts
- src/app/commons/constants/firebase.constants.ts
- src/app/commons/models/app/firestore-lesestrategie.types.ts
- src/app/commons/models/domain/dienstplan.ts
- src/app/commons/models/domain/schicht.ts
- src/app/commons/tokens/firebase.tokens.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- src/app/services/core/app-daten-init.service.ts
- src/app/services/core/app-daten-init.service.spec.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/firebase/firestore-db.service.spec.ts
- src/environments/environment.ts
- src/environments/environment.master-prod.ts
- src/environments/environment.office-prod.ts
- src/environments/environment.filiale-prod.ts
- src/environments/environment.mitarbeiter-prod.ts
- src/environments/environment.spec.ts
- docs/projekt-stand.md
- docs/matrizen/berechtigungen.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- docs/architektur/components/schichtplan.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/services/schichtvorlage-service.md
- docs/architektur/stores/dienstplan-store.md
- docs/architektur/stores/mitarbeiterbelegung-store.md
- docs/architektur/stores/schichtvorlage-store.md
- src/app/commons/models/domain/schichtvorlage.ts
- src/app/commons/utils/dienstplan/dienstplan-zeitraum.ts
- src/app/commons/utils/dienstplan/dienstplan-zeitraum.spec.ts
- src/app/commons/utils/dienstplan/schicht-zeit.ts
- src/app/commons/utils/dienstplan/schicht-zeit.spec.ts
- src/app/commons/utils/dienstplan/schicht-lokalzeit.ts
- src/app/commons/utils/dienstplan/schicht-lokalzeit.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.scss
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.spec.ts
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.ts
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.html
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.scss
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.spec.ts
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.scss
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.spec.ts
- src/app/guards/dienstplan-planung.guard.ts
- src/app/guards/dienstplan-planung.guard.spec.ts
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.ts
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.html
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.scss
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.html
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.scss
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.spec.ts
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.ts
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.html
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.scss
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/schichtvorlage.service.ts
- src/app/services/domain/schichtvorlage.service.spec.ts
- src/app/stores/domain/dienstplan.store.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- src/app/stores/domain/schichtvorlage.store.ts
- src/app/stores/domain/schichtvorlage.store.spec.ts

#### Schritt 1: Dienstpläne laden und Kontext anbinden

- [x] Den Dienstplan-Service für filial- und zeitraumbezogene Lese- und Schreibzugriffe umsetzen.
- [x] Den Dienstplan-Store mit `download`, `isLoaded`, `inProgress`, ausgewähltem Zeitraum und aktuellem Dienstplan aufbauen.
- [x] In Pur Filiale den vollständigen Dienstplanbestand der eigenen Filiale mit `networkFirst` beim Sitzungsstart laden.
- [x] `schichtplan` als komponentenlose Elternroute mit getrennten Pages für Ansicht, Planung und Schichtvorlagen aufbauen.
- [x] Planung und Einstellungen durch einen eigenen Guard zunächst auf aktive Master- und Office-Konten begrenzen.
- [x] Die Seite an den erlaubten Unternehmer-, Firmen- und Filialkontext der Sitzung anbinden.
- [x] Für fehlenden oder uneindeutigen Filialkontext einen verständlichen leeren beziehungsweise gesperrten Zustand anzeigen.

#### Schritt 2: Monatsübersicht umsetzen

- [x] Zeitraumsteuerung für vorherigen, aktuellen und nächsten Monat ergänzen.
- [x] Tage, Schichten und Mitarbeiter in einer auf Desktop und kleinen Viewports bedienbaren Monatsansicht darstellen.
- [x] Ladezustand, leeren Dienstplan, Ladefehler und erneutes Laden sichtbar behandeln.
- [x] Schichtbeginn, Schichtende, Pause und berechnete Lohnzeit verständlich anzeigen.
- [x] Den aktuellen Entwurfs- oder Veröffentlichungszustand eindeutig darstellen.

#### Schritt 3: Schichten manuell verwalten

- [x] Material-Dialog zum Anlegen und Bearbeiten einer Schicht umsetzen.
- [x] In jeder Tageskarte eines bearbeitbaren Entwurfs eine Anlageaktion anbieten und das gewählte Datum an den Schichtdialog
      übergeben.
- [x] Nur Mitarbeiter anbieten, die gemäß Fachmodell für die gewählte Filiale eingeplant werden dürfen.
- [x] Das Schichtformular fachlich vollständig validieren: gültiges Datum im Dienstplanmonat, zulässige Mitarbeiter- und
      Vorlagenzuordnung sowie eine ganzzahlige, nicht negative Pause unterhalb der Schichtdauer; ungültige Zeitpunkte der
      Zeitzonenumrechnung als Formularfehler anzeigen.
- [x] Laufende Schreibvorgänge gegen Mehrfachausführung schützen und das gesamte Formular währenddessen deaktivieren.
- [x] Schichten gemäß Rollen- und Zustandsregeln anlegen, bearbeiten und löschen.
- [x] Erfolgreiche Änderungen ohne unnötiges vollständiges Neuladen in den Store übernehmen.
- [x] `mitarbeiterAnzeigename` aus dem Schichtmodell und den Schreibzugriffen entfernen; ausschließlich `mitarbeiterId` als
      Mitarbeiterzuordnung speichern.
- [x] Für alle Rollen Anzeigename und `farbkennung` über die `mitarbeiterId` aus dem Mitarbeiter-Store auflösen und nur
      fehlende, im geöffneten Dienstplan referenzierte Mitarbeiterdokumente gezielt nachladen.

#### Schritt 4: Filialbezogene Schichtvorlagen umsetzen

- [x] Schichtvorlagen mit Bezeichnung, lokaler Beginn- und Endzeit, automatisch abgeleitetem Folgetag, automatisch berechneter
      Standardpause und Aktivstatus unter dem vollständigen Filialpfad modellieren.
- [x] Lesen und Verwalten der Vorlagen auf berechtigte Planer der konkreten Filiale begrenzen und Mitarbeiterzugänge durch
      Firestore Rules ausschließen.
- [x] Eine kompakte Verwaltung zum Anlegen, Bearbeiten und Deaktivieren filialbezogener Schichtvorlagen bereitstellen.
- [x] Im Schichtdialog eine aktive Vorlage der ausgewählten Filiale statt frei eingegebener regulärer Schichtzeiten auswählen.
- [x] Vorlagen-ID, Bezeichnung, Beginn, Ende und Pause als Momentaufnahme in die konkrete Schicht übernehmen, damit spätere
      Vorlagenänderungen vorhandene Dienstplanstände nicht verändern.
- [x] Beginn und Ende aus Datum, Vorlagenzeiten, automatisch abgeleitetem Folgetag und `Europe/Berlin` zuverlässig in absolute
      Zeitpunkte umwandeln.

#### Tests und Abschluss

- [x] Service-Tests für Laden, Anlegen, Bearbeiten, Löschen und Fehlerweitergabe ergänzen.
- [x] Store-Tests für Zustandsübergänge, Kontextwechsel und Schreibvorgänge ergänzen.
- [x] Component-Tests für Monatswechsel, leere Zustände, Formularvalidierung und rollenabhängige Aktionen ergänzen.
- [x] Service-, Store-, Rules- und Component-Tests für Vorlagenverwaltung, Filialgrenzen, Vorlagenauswahl und unveränderliche
      Schichtmomentaufnahmen ergänzen.
- [x] Service-, Store-, Rules- und Component-Tests für die ID-basierte Mitarbeiterauflösung, gezieltes Nachladen sowie inaktive
      oder nicht mehr der Filiale zugeordnete Mitarbeiter ergänzen.
- [x] Tastaturbedienung, Dialogfokus und Darstellung auf Desktop sowie kleinem Viewport manuell prüfen.
- [x] Verantwortlichkeiten und tatsächliche APIs von Dienstplan- und Schichtvorlagen-Service unter `docs/services`
      dokumentieren.
- [x] Zustand, Ableitungen und tatsächliche APIs von Dienstplan- und Schichtvorlagen-Store unter `docs/stores` dokumentieren.
- [x] Aufbau und Verantwortlichkeiten der Schichtplan-Komponenten unter `docs/components` dokumentieren.
- [x] `npm test` und die vorhandenen Builds für alle vier Auslieferungsvarianten erfolgreich ausführen.
      Beim Abschluss waren `npm test`, `npm run test:rules`, `npm run build:master`, `npm run build:office`,
      `npm run build:filiale` und `npm run build:mitarbeiter` erfolgreich. Der aktuelle lokale Buildstatus ist in
      `docs/projekt-stand.md` dokumentiert.

#### Erledigt, wenn

- [x] Berechtigte Benutzer können einen Dienstplanentwurf für eine erlaubte Filiale und einen Monat öffnen.
- [x] Schichtvorlagen können je Filiale verwaltet und beim Einplanen ausgewählt werden.
- [x] Schichten können mit einer aktiven Vorlage und gültiger Mitarbeiterzuordnung angelegt, bearbeitet und gelöscht werden.
- [x] Änderungen an einer Schichtvorlage verändern keine bereits gespeicherten Schichten.
- [x] Nicht berechtigte Rollen, fremde Filialen und unzulässige Zustände erlauben keine Änderung.
- [x] Monatsansicht, Fehlerzustände und Formulare sind auf Desktop und kleinen Viewports bedienbar.

### [x] 21.5 Filialübergreifenden Arbeitskontext umsetzen

#### Ziel

Mehrere erlaubte Filialdienstpläne können für einen gemeinsam ausgewählten Monat geladen, eindeutig unterschieden und in einer
gemeinsamen Planungsoberfläche bearbeitet werden. Jeder Filialdienstplan bleibt dabei fachlich und technisch eigenständig.

#### Betroffene Dateien

Änderungen:

- src/app/components/data-selectors/app-kontext-selector/app-kontext-selector.ts
- src/app/components/data-selectors/app-kontext-selector/app-kontext-selector.html
- src/app/components/data-selectors/app-kontext-selector/app-kontext-selector.spec.ts
- src/app/components/data-selectors/app-kontext-selector/filiale-selector/filiale-selector.ts
- src/app/components/data-selectors/app-kontext-selector/filiale-selector/filiale-selector.html
- src/app/components/data-selectors/app-kontext-selector/filiale-selector/filiale-selector.spec.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.html
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.scss
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.scss
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/commons/constants/app-kontext-selector.constants.ts
- src/app/commons/constants/app-kontext-selector.constants.spec.ts
- src/app/stores/app/app-kontext.store.ts
- src/app/stores/app/app-kontext.store.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/stores/domain/dienstplan.store.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.ts
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.html
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.scss
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.spec.ts
- src/assets/scss/_main.scss
- src/assets/scss/base/_layout.scss
- src/assets/scss/modules/_dialog.scss
- src/assets/scss/modules/_form.scss
- docs/architektur/components/schichtplan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzugefügt:

- src/app/commons/utils/datum/monat.ts
- src/app/commons/utils/datum/monat.spec.ts
- src/app/components/date-selectors/monat-selector/monat-selector.ts
- src/app/components/date-selectors/monat-selector/monat-selector.html
- src/app/components/date-selectors/monat-selector/monat-selector.scss
- src/app/components/date-selectors/monat-selector/monat-selector.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.html
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.scss
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.ts
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.html
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.scss
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.spec.ts
- src/assets/scss/modules/_scrollbar.scss

#### Schritt 1: Gemeinsamen Auswahlkontext bereitstellen

- [x] Unternehmer-, Firmen- und Filialselektoren während des Stammdatenladens ausblenden und danach nur bei mehr als einem
      fachlich wählbaren Eintrag unmittelbar darstellen.
- [x] Eindeutige Unternehmer, Firmen und Filialen automatisch auswählen und ihre Selektoren ausblenden.
- [x] Rollenabhängig mögliche Selektoren nach dem Laden bereichsübergreifend sichtbar halten und in Bereichen ohne fachliche
      Bearbeitung deaktivieren.
- [x] Den Filialkontext auf eine Mehrfachauswahl konkreter Filialen umstellen und den künstlichen Eintrag `Alle Filialen`
      entfernen.
- [x] Bei vorhandenen Filialen zunächst die erste Filiale auswählen und anschließend die Auswahl einer oder mehrerer konkreter
      Filialen ermöglichen.
- [x] Eine gemeinsame Monatsauswahl bereitstellen, deren ausgewählter Monat für die Dienstpläne aller ausgewählten Filialen
      gilt.

#### Schritt 2: Filialdienstpläne gemeinsam darstellen

- [x] Für den gemeinsam ausgewählten Monat die filialbezogenen Dienstpläne aller ausgewählten Filialen über ihre direkten
      Firestore-Pfade laden.
- [x] Für jede ausgewählte Filiale einen eigenen Monatsplanabschnitt mit filialbezogenem Lade-, Fehler-, Leer- oder Planzustand
      darstellen.
- [x] Einen fehlenden Monatsplan nur im betroffenen Filialabschnitt anlegen und die übrigen Filialpläne davon unberührt lassen.
- [x] Jede dargestellte Schicht eindeutig mit ihrer Filiale kennzeichnen.
- [x] Gemeinsam dargestellte Filialdienstpläne weiterhin als eigenständige Pläne behandeln und Änderungen ausschließlich im
      jeweiligen Filialdienstplan speichern.
- [x] Die Monatspläne und die vorbereitete Mitarbeiterübersicht responsiv anordnen und mit einer gemeinsamen Scrollbar-Lösung
      versehen.

#### Schritt 3: Filialbezogene Planungsaktionen bereitstellen

- [x] Beim Anlegen einer Schicht die Filiale des jeweiligen Monatsplanabschnitts übernehmen und die Auswahl auf deren Mitarbeiter
      und Schichtvorlagen begrenzen.
- [x] In jeder Tageskarte eines bearbeitbaren Entwurfs eine Anlageaktion anbieten und das gewählte Datum an den Schichtdialog
      übergeben.
- [x] Für jede ausgewählte Filiale einen eigenen Schichtvorlagenabschnitt laden und Vorlagen ausschließlich in ihrem jeweiligen
      Filialkontext verwalten.

#### Tests und Abschluss

- [x] Store- und Component-Tests für automatische erste Filialauswahl, Mehrfachauswahl, gemeinsames Laden und eindeutige
      Filialkennzeichnung ergänzen.
- [x] Den filialabhängigen Schichtdialog mit Zielfiliale, Vorlagen und Mitarbeiterbegrenzung testen.
- [x] Monatsauswahl, Arbeitsfläche, Scrollverhalten und responsive Darstellung auf Desktop und kleinen Viewports prüfen.
- [x] Den tatsächlichen Aufbau der Schichtplan-Komponenten und den Umsetzungsstand dokumentieren.

#### Erledigt, wenn

- [x] Benutzer können die Monatspläne mehrerer erlaubter Filialen gemeinsam anzeigen und eindeutig unterscheiden.
- [x] Filialauswahl, Monatsauswahl und direkte Firestore-Zugriffe arbeiten ohne künstlichen Sammelkontext zusammen.
- [x] Änderungen bleiben auf den jeweils betroffenen Filialdienstplan begrenzt.
- [x] Die gemeinsame Planungsoberfläche ist auf Desktop und kleinen Viewports bedienbar.

### [x] 21.6 Schichtmodelle und rasterbasierte Monatsplanung umsetzen

#### Ziel

Die bisherige Auswahl einzelner filialbezogener Schichtvorlagen wird durch vollständige filialbezogene Schichtmodelle ersetzt.
Ein Schichtmodell enthält eigene, automatisch nach Beginnzeit geordnete Modellschichten. Beim Anlegen eines Monatsdienstplans
wird ein Modell als unveränderliche Momentaufnahme übernommen und bestimmt die Schichtspalten des gesamten Monatsrasters.

Hinweis zum abgeschlossenen Stand: Die Momentaufnahme bleibt am Monatsdienstplan und gilt für alle Versionen. 21.8 ergänzt das
Löschen und erneute Anlegen eines leeren, noch nie veröffentlichten Erstentwurfs. Nach der ersten Veröffentlichung bleibt das
Modell für den Monatsplan unveränderlich.

#### Betroffene Dateien

Änderungen:

- src/app/app.routes.ts
- src/app/app.routes.spec.ts
- src/app/commons/constants/firebase.constants.ts
- src/app/commons/constants/navigation.constants.ts
- src/app/commons/constants/navigation.constants.spec.ts
- src/app/commons/models/domain/dienstplan.ts
- src/app/commons/models/domain/schicht.ts
- src/app/commons/models/domain/schichtvorlage.ts
- src/app/commons/utils/dienstplan/schicht-lokalzeit.ts
- src/app/commons/utils/dienstplan/schicht-lokalzeit.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.html
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.spec.ts
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.ts
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.html
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.scss
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.scss
- src/app/components/schichtplan/schichtvorlage-bearbeiten-dialog/schichtvorlage-bearbeiten-dialog.spec.ts
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.ts
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.html
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.scss
- src/app/components/schichtplan/schichtvorlagen-filialabschnitt/schichtvorlagen-filialabschnitt.spec.ts
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.ts
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.html
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.scss
- src/app/pages/schichtplan/schichtvorlagen-page/schichtvorlagen-page.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/schichtvorlage.service.ts
- src/app/services/domain/schichtvorlage.service.spec.ts
- src/app/stores/domain/dienstplan.store.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- src/app/stores/domain/schichtvorlage.store.ts
- src/app/stores/domain/schichtvorlage.store.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/architektur/components/schichtplan.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/services/schichtvorlage-service.md
- docs/architektur/stores/dienstplan-store.md
- docs/architektur/stores/schichtvorlage-store.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/commons/models/domain/schichtmodell.ts
- src/app/commons/utils/dienstplan/modellschicht-sortierung.ts
- src/app/commons/utils/dienstplan/modellschicht-sortierung.spec.ts
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/schichtmodell.service.spec.ts
- src/app/stores/domain/schichtmodell.store.ts
- src/app/stores/domain/schichtmodell.store.spec.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.html
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.scss
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.spec.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.scss
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.spec.ts
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.ts
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.html
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.scss
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.spec.ts
- src/app/pages/schichtplan/schichtmodelle-page/schichtmodelle-page.ts
- src/app/pages/schichtplan/schichtmodelle-page/schichtmodelle-page.html
- src/app/pages/schichtplan/schichtmodelle-page/schichtmodelle-page.scss
- src/app/pages/schichtplan/schichtmodelle-page/schichtmodelle-page.spec.ts
- docs/architektur/services/schichtmodell-service.md
- docs/architektur/stores/schichtmodell-store.md

#### Schritt 1: Datenmodell und Übergang festlegen

- [x] Ein filialbezogenes Schichtmodell mit Bezeichnung, Aktivstatus und geordneten eigenen Modellschichten modellieren.
- [x] Modellschichten mit stabiler ID, Bezeichnung, lokaler Beginn- und Endzeit, abgeleitetem Folgetag, automatisch berechneter
      Standardpause und einer aus der Beginnzeit abgeleiteten Reihenfolge definieren.
- [x] Eine Speicherung der Modellschichten und der Dienstplan-Momentaufnahme festlegen, ohne die Anzahl der Schichten redundant
      zu speichern; fachliche Konsistenz im TypeScript-Code prüfen.
- [x] Den Monatsdienstplan um Modell-ID, Modellbezeichnung und vollständige geordnete Modell-Momentaufnahme erweitern.
- [x] Konkrete Schichten über die ID ihrer Modellschicht mit der Momentaufnahme verbinden und die bisherigen Vorlagenfelder aus
      dem neuen Schreibmodell entfernen.
- [x] Vorhandene Schichtvorlagen und bereits angelegte Entwicklungsdienstpläne erfassen und vor der Datenumstellung verbindlich
      entscheiden, ob sie migriert oder kontrolliert entfernt und neu angelegt werden. Die bisherige Schichtvorlagen-Collection
      wurde entfernt; Entwicklungsdienstpläne werden nicht migriert und nach der Umstellung neu angelegt.

#### Schritt 2: Filialbezogene Schichtmodelle verwalten

- [x] Service und Store für das Laden, Anlegen, Bearbeiten und Deaktivieren der Schichtmodelle einer konkreten Filiale umsetzen.
- [x] Eine Modellverwaltung je ausgewählter Filiale bereitstellen und firmenweite oder filialübergreifende Modelle
      ausschließen.
- [x] Im Modelldialog Bezeichnung und eine dynamische geordnete Liste von mindestens einer Modellschicht bearbeiten können.
- [x] Modellschichten hinzufügen und entfernen; ihre Spaltenreihenfolge automatisch nach der lokalen Beginnzeit bestimmen.
- [x] Beginn, Ende, Folgetag, Schichtdauer und Standardpause jeder Modellschicht nach den bestehenden Zeitregeln validieren.
- [x] Neue Modelle aktiv anlegen und verwendete Modelle bei Bedarf deaktivieren, ohne bestehende Monatspläne zu verändern.
- [x] Navigation, Route und Seitentitel von Schichtvorlagen auf Schichtmodelle umstellen.

#### Schritt 3: Monatsdienstplan mit Modell-Momentaufnahme anlegen

- [x] Beim Anlegen eines Monatsdienstplans ausschließlich aktive Schichtmodelle der konkreten Filiale anbieten.
- [x] Die Anlage verhindern, solange kein gültiges Modell gewählt wurde oder der Plan für den Monat bereits existiert.
- [x] Dienstplan, erste Entwurfsversion und vollständige Modell-Momentaufnahme in einem konsistenten Schreibvorgang anlegen.
- [x] Die Modell-Momentaufnahme für alle späteren Versionen dieses Monatsplans unveränderlich beibehalten.
- [x] Änderungen und Deaktivierung des ursprünglichen Modells ohne Auswirkungen auf bestehende Monatspläne halten.
- [x] Lade- und Cache-Strategien um Schichtmodelle und Modell-Momentaufnahmen ergänzen.

#### Schritt 4: Monatsplanung als Schichtraster darstellen

- [x] Für jede Filiale ein Raster mit einer ersten Spalte für die Kalendertage und je einer weiteren Spalte pro Modellschicht
      darstellen.
- [x] Spaltenbezeichnung und Reihenfolge ausschließlich aus der Modell-Momentaufnahme des Monatsplans ableiten.
- [x] In jeder Rasterzelle die einem Kalendertag und einer Modellschicht zugeordneten Mitarbeiterschichten darstellen.
- [x] In einem bearbeitbaren Entwurf pro Rasterzelle eine Anlageaktion anbieten und Datum sowie Modellschicht automatisch an den
      Schichtdialog übergeben.
- [x] Im Schichtdialog nur den Mitarbeiter auswählen beziehungsweise ändern, Datum, Modellschicht und lokale Uhrzeiten
      schreibgeschützt anzeigen sowie die Pause ohne eigenes Dialogfeld aus der Modellschicht übernehmen.
- [x] Mehrere Mitarbeiter in derselben Modellschicht eines Tages weiterhin als getrennte konkrete Schichten unterstützen.
- [x] Das Raster auf kleinen Viewports horizontal bedienbar halten und Datums- sowie Schichtzuordnung eindeutig darstellen.

#### Schritt 5: Bisherige Schichtvorlagenstruktur ablösen

- [x] Schichtvorlagen-Page, -Components, -Dialog, -Service, -Store und zugehörige Domainmodelle nach erfolgreicher Umstellung
      durch ihre Schichtmodell-Entsprechungen ersetzen.
- [x] Nicht mehr benötigte Vorlagenpfade, Konstanten, Rules und Testdaten entfernen, ohne andere Filialdaten zu verändern.
- [x] Gemischte alte und neue Dokumentformate nach Abschluss des Übergangs ausschließen.
- [x] Bestehende Zeitberechnungs-Utilities weiterverwenden und nur schichtvorlagenspezifische Kopplungen auflösen.
- [x] Projektstand sowie Component-, Service- und Store-Dokumentation auf die tatsächlich umgesetzten APIs und Abläufe
      aktualisieren.

#### Tests und Abschluss

- [x] Modelltests für Reihenfolge, Modellschichtzeiten, Folgetag, Standardpause und Momentaufnahme ergänzen.
- [x] Service- und Store-Tests für filialgetrennte Modellbestände, Schreibvorgänge, Kontextwechsel und Fehlerweitergabe
      ergänzen.
- [x] Component-Tests für Modellformular, Modellauswahl, Rasterdarstellung und zellbezogene Schichtanlage ergänzen.
- [x] Firestore-Emulator-Tests für Schichtmodelle, Modell-Momentaufnahmen, Filialgrenzen und unerlaubte Schreibzugriffe
      ergänzen.
- [x] Den beschlossenen Übergang vorhandener Entwicklungsdaten durchführen und das Ergebnis kontrollieren.
- [x] Modellverwaltung, Monatsanlage und Rasterbedienung mit mehreren Modellen und unterschiedlichen Schichtanzahlen manuell
      prüfen.
- [x] `npm test`, `npm run test:rules`, `npm run build:master`, `npm run build:office`, `npm run build:filiale` und
      `npm run build:mitarbeiter` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Jede Filiale kann mehrere voneinander unabhängige Schichtmodelle mit eigenen Modellschichten verwalten.
- [x] Beim Anlegen eines Monatsdienstplans wird genau ein aktives Modell gewählt und unveränderlich übernommen.
- [x] Das Monatsraster bildet seine Spalten aus der Modell-Momentaufnahme und seine Zeilen aus den Kalendertagen.
- [x] Mitarbeiterschichten können über eine eindeutige Rasterzelle angelegt, bearbeitet und gelöscht werden.
- [x] Spätere Modelländerungen verändern keine bestehenden Entwürfe, veröffentlichten oder archivierten Dienstpläne.
- [x] Die bisherige Schichtvorlagenstruktur wird nicht mehr für neue Dienstpläne verwendet.
- [x] Tests, Rules, Builds, Dokumentation und der beschlossene Datenübergang sind abgeschlossen.

### [x] 21.7 Mitarbeiter per Drag-and-drop im Schichtraster einplanen

#### Ziel

Aktive Mitarbeiter aus allen ausgewählten Filialen werden in der Mitarbeiterübersicht ohne Duplikate zusammengeführt, mit ihren
relevanten Monatswerten dargestellt und können direkt in eine zulässige Rasterzelle gezogen werden. Das Ablegen legt die
konkrete Schicht ohne zusätzliche Auswahl von Datum, Modellschicht oder Zeitwerten an. Die bestehende Anlageaktion bleibt als
gleichwertige Tastatur- und Mobilalternative erhalten.

#### Betroffene Dateien

Änderungen:

- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.html
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.scss
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.html
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.scss
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- docs/architektur/components/schichtplan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

#### Schritt 1: Mitarbeiterübersicht vervollständigen

- [x] Aktive Mitarbeiter aus allen ausgewählten Filialen ohne Duplikate zusammenführen und mit ihrer Farbkennung darstellen.
- [x] Je Mitarbeiter die insgesamt im ausgewählten Monat vergebenen Stunden und weitere für die Planung relevante Informationen
      darstellen.

#### Schritt 2: Drag-and-drop-Planung umsetzen

- [x] Mitarbeiterkarten per Drag-and-drop als kopierbare Planungselemente bereitstellen.
- [x] Rasterzellen als Ablageziele verwenden und beim Ablegen unmittelbar eine Schicht für Mitarbeiter, Datum und Modellschicht
      anlegen.
- [x] Ablageziele auf bearbeitbare Entwürfe und eine gültige Filialzuordnung des Mitarbeiters begrenzen.
- [x] Laufende Schreibvorgänge, erfolgreiche Anlagen und Fehler für die direkte Ablage verständlich behandeln.
- [x] Die bestehende Anlageaktion als gleichwertige Tastatur- und Mobilalternative beibehalten.

#### Tests und Abschluss

- [x] Component-Test für Gruppierung, Aktivstatus, Filialzuordnung und Farbkennung der Mitarbeiter ergänzen.
- [x] Component-Tests für erlaubte Ablagen, unzulässige Ziele, laufende Schreibvorgänge und Fehler ergänzen.
- [x] Drag-and-drop sowie die alternative Anlageaktion auf Desktop und einem kleinen Touch-Viewport manuell prüfen.
- [x] `npm test`, `npm run build:master`, `npm run build:office`, `npm run build:filiale` und
      `npm run build:mitarbeiter` erfolgreich ausführen.

#### Erledigt, wenn

- [x] Aktive Mitarbeiter aus den ausgewählten Filialen und ihre Planungswerte sind eindeutig sichtbar.
- [x] Ein Mitarbeiter kann per Drag-and-drop unmittelbar in einer zulässigen Rasterzelle eingeplant werden.
- [x] Unzulässige Ablagen verändern keine Dienstplandaten und werden verständlich behandelt.
- [x] Die Schichtanlage bleibt ohne Drag-and-drop per Tastatur und auf mobilen Geräten vollständig bedienbar.

### [x] 21.8 Planungsgrundlagen vervollständigen

#### Ziel

Ein leerer, noch nie veröffentlichter Monatsdienstplan kann kontrolliert gelöscht und mit einem anderen aktiven Schichtmodell
neu angelegt werden. Modellschichten begrenzen die Belegung einer Rasterzelle standardmäßig auf einen Mitarbeiter und können
bei fachlichem Bedarf ausdrücklich für Mehrfachbelegungen freigegeben werden.

#### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/dienstplan.ts
- src/app/commons/models/domain/schichtmodell.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.html
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.html
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.spec.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.html
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/schichtmodell.service.spec.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/firebase/firestore-db.service.spec.ts
- src/app/stores/domain/dienstplan.store.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/architektur/components/schichtplan.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/stores/dienstplan-store.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

#### Schritt 1: Leeren Erstentwurf löschen und neu anlegen

- [x] Im noch nie veröffentlichten Entwurf die Aktion `Dienstplan löschen` anbieten und vor der Löschung den allgemeinen
      Bestätigungsdialog anzeigen.
- [x] Die Aktion deaktivieren, sobald der aktuelle Entwurf mindestens eine Schicht enthält, und den Grund verständlich anzeigen.
      Nach dem Löschen aller Schichten wird sie wieder verfügbar.
- [x] Dienstplan, Entwurfsversion und Modellschicht-Momentaufnahme gemeinsam löschen und anschließend wieder `Plan erstellen`
      anbieten, damit ein anderes aktives Schichtmodell gewählt werden kann.
- [x] Vor dem Löschen Dienstplandokument und Entwurfsschichten verbindlich vom Server laden. Die erwartete Versionsrevision
      prüfen, damit eine gleichzeitige Schichtanlage die Löschung verhindert.
- [x] Die Aktion dauerhaft ausblenden, sobald `veroeffentlichteVersionId` gesetzt ist. Neue Versionen verwenden immer die
      bestehende Modell-Momentaufnahme des Monatsplans.
- [x] Firestore Rules gemäß Berechtigungsmatrix auf Filialpfad und Löschrecht begrenzen. Den berechtigten Entwurf ohne
      veröffentlichte Version, die gemeinsame Löschung und die leere Schicht-Subcollection im TypeScript-Code prüfen.

#### Schritt 2: Mehrfachbelegung je Modellschicht begrenzen

- [x] Jede Modellschicht um die standardmäßig deaktivierte Option `mehrfachbelegungErlaubt` ergänzen und sie in die
      Dienstplan-Momentaufnahme übernehmen.
- [x] Die Checkbox `Mehrfachbelegung` im Kopf der Modellschicht direkt vor der Löschaktion anzeigen.
- [x] Weitere Anlagen und Ablagen in einer belegten Rasterzelle sperren, solange die Modellschicht keine Mehrfachbelegung erlaubt.
- [x] Die Begrenzung vor dem Schreiben servernah im Dienstplan-Service erneut prüfen und parallele Anlagen über die vorhandene
      Versionsrevision absichern.
- [x] Domain-, Dialog-, Raster-, Service- und Firestore-Regeltests ergänzen.

#### Tests und Abschluss

- [x] Service-, Store-, Component- und Firestore-Emulator-Tests für die Löschung des leeren, noch nie veröffentlichten
      Dienstplans und die Sperre bei vorhandenen Schichten ergänzen.
- [x] Prüfen, dass die Löschaktion nach dem Löschen aller Entwurfsschichten wieder verfügbar ist und nach der ersten
      Veröffentlichung dauerhaft ausgeblendet bleibt.
- [x] Dialog-, Raster- und Service-Tests für die standardmäßige Einfachbelegung und die freigegebene Mehrfachbelegung ergänzen.
- [x] Firestore-Emulator-Tests für das neue Modellschichtfeld ausführen und den Office-Build erfolgreich prüfen.

#### Erledigt, wenn

- [x] Ein leerer, noch nie veröffentlichter Dienstplan kann nach Bestätigung gelöscht und mit einem anderen aktiven Modell
      derselben Filiale neu angelegt werden; ein belegter Entwurf verhindert die Löschung.
- [x] Nach dem Löschen aller Entwurfsschichten ist die vollständige Löschung wieder möglich.
- [x] Eine Modellschicht erlaubt standardmäßig nur einen Mitarbeiter je Rasterzelle; eine aktivierte Mehrfachbelegung lässt
      weitere Mitarbeiter in derselben Rasterzelle zu.

### [x] 21.9 Tagesabhängige Öffnungs- und Rasterzeiten abbilden

#### Ziel

Ein Schichtmodell gibt mit seinen Modellschichten ein festes Raster für alle Kalendertage vor. Ein Modell mit Früh-, Mittel- und
Spätschicht behält diese drei Rasterplätze an Werktagen, Sonntagen, Feiertagen und sonstigen Sondertagen bei; ein Modell mit
Früh- und Spätschicht bleibt durchgehend zweispaltig. Die Modellschichten behalten dabei ihre IDs, Bezeichnungen, Reihenfolge
und Mehrfachbelegung.

Die Zeiten der Modellschichten sind frei konfigurierbare Grundzeiten. Die wirksame Öffnungsregel passt den Beginn des ersten
Rasterplatzes und das Ende des letzten Rasterplatzes für jeden Kalendertag automatisch an. Bei nur einem Rasterplatz gelten
beide Anpassungen; innere Schichtgrenzen bleiben unverändert. Die erste Modellschicht kann zusätzliche Vorbereitungsminuten und
die letzte zusätzliche Nachbereitungsminuten enthalten, die die angepassten Grenzen ausdrücklich erweitern.

Feiertage, Sondertage und einmalige Datumsausnahmen wirken über ihre jeweils gültige Öffnungsregel automatisch auf die äußeren
Rastergrenzen. Besondere Rasterzeiten bleiben nur für abweichende innere Schichtgrenzen jährlich wiederkehrender Sondertage
erforderlich. Einmalige Datumsausnahmen behalten die inneren Modellgrenzen unverändert. Besondere Rasterzeiten fügen keine
Modellschichten hinzu, entfernen keine und ändern ihre Reihenfolge nicht. Ergibt die Anpassung keine positive Dauer, ist das
Modell für die Öffnungsregel ungeeignet. An geschlossenen Tagen ist keine Schichtanlage möglich.

Die kalendarischen Eigenschaften als Sonntag, gesetzlicher Feiertag oder sonstiger Sondertag bleiben unabhängig von den
verwendeten Rasterzeiten erkennbar. Nacht-, Sonntags- und Feiertagszuschläge werden in dieser Ausbaustufe weder konfiguriert noch
berechnet; sie werden erst bei einem späteren fachlichen Bedarf auf Grundlage der tatsächlichen Schichtzeiten und
Kalendereigenschaften geplant.

Die tagesabhängigen Daten werden beim Anlegen des Monatsdienstplans als unveränderliche Momentaufnahme übernommen. Dadurch
bleiben Entwürfe, veröffentlichte Versionen und historische Ansichten auch dann stabil, wenn das zugrunde liegende
Schichtmodell, Feiertagsregeln oder Filialeinstellungen später geändert werden.

Eine spätere alternative Dienstplanvariante mit je Tag frei veränderbarer Anzahl, Identität und Reihenfolge der Schichten ist
nicht Teil dieser Rasterplanung und wird gesondert in `docs/todo_spaeter.md` geführt.

Die in Todo 21.6 umgesetzte Standardpause je Modellschicht bildet einen historischen Zwischenstand. Todo 21.9 hat sie durch eine
mitarbeiterbezogene Pausenberechnung je zusammenhängendem Arbeitsblock eines Dienstplantags ersetzt. Die erledigten Schritte in
Todo 21.6 bleiben als Umsetzungshistorie erhalten und beschreiben nicht mehr das aktuelle Datenmodell.

#### Betroffene Dateien

Änderungen:

- src/app/commons/constants/firebase.constants.ts
- src/app/commons/models/domain/dienstplan.ts
- src/app/commons/models/domain/schicht.ts
- src/app/commons/models/domain/schichtmodell.ts
- src/app/commons/utils/dienstplan/schicht-zeit.ts
- src/app/commons/utils/dienstplan/schicht-zeit.spec.ts
- src/app/commons/utils/filialeinstellung/oeffnungsregel-aufloesung.ts
- src/app/commons/utils/filialeinstellung/oeffnungsregel-aufloesung.spec.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.html
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.spec.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.html
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/filialeinstellung.service.ts
- src/app/services/domain/filialeinstellung.service.spec.ts
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/schichtmodell.service.spec.ts
- src/app/stores/domain/filialeinstellung.store.ts
- src/app/stores/domain/filialeinstellung.store.spec.ts
- src/app/stores/domain/dienstplan.store.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- src/app/stores/domain/schichtmodell.store.ts
- src/app/stores/domain/schichtmodell.store.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/architektur/components/schichtplan.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/services/schichtmodell-service.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/commons/models/domain/dienstplan-kalendertag.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.spec.ts

#### [x] Schritt 1: Festes Raster, besondere Tage und Abgrenzung festlegen

- [x] Die Modellschichten eines Schichtmodells als festes Raster für alle Kalendertage verwenden. Sonntag und Samstag sind
      reguläre Kalendertage im selben Raster und benötigen keine eigenen Modellschichten.
- [x] Die kalendarischen Eigenschaften als Sonntag, gesetzlicher Feiertag oder sonstiger Sondertag unabhängig von der für diesen
      Tag wirksamen Rasterzeit ermitteln und in der Monatsplan-Momentaufnahme erkennbar halten.
- [x] Nacht-, Sonntags- und Feiertagszuschläge von dieser Ausbaustufe abgrenzen. Eine spätere Zuschlagsbewertung verwendet die
      tatsächlichen Schichtzeiten und Kalendereigenschaften und wird nicht aus einem Schichtprofil abgeleitet.
- [x] Die nach Todo 20 aufgelösten Ausnahmen und Sondertage einschließlich ihrer Priorität gegenüber der Wochentagsregel
      übernehmen. Ein Feiertag am Sonntag bleibt kalendarisch Feiertag und verwendet die für ihn wirksame Öffnungsregel.
- [x] Öffnungsbeginn und Öffnungsende als verbindliche äußere Grenzen des tagesabhängigen Rasters festlegen. Anzahl, IDs,
      Bezeichnungen, Reihenfolge und Mehrfachbelegung der Rasterplätze bleiben dabei unverändert.
- [x] Eine unabhängige Schichtabweichung bei unveränderter Öffnungsregel aus der ersten Ausbaustufe ausschließen und erst bei
      einem konkreten fachlichen Bedarf ergänzen.
- [x] Vorbereitungsminuten an der ersten und Nachbereitungsminuten an der letzten Modellschicht als ausdrückliche Erweiterung
      der äußeren Öffnungsgrenzen festlegen. Bei nur einem Rasterplatz dürfen beide Werte gelten.
- [x] Besondere Rasterzeiten nur für abweichende innere Schichtgrenzen jährlich wiederkehrender Sondertage verwenden.
      Einmalige Datumsausnahmen behalten die inneren Modellgrenzen unverändert. Öffnungsbeginn und Öffnungsende werden nicht
      redundant als zusätzliche Tag-Start- oder Tag-Stopp-Zeiten gespeichert.
- [x] Die Planungsart in Schichtmodell und Monatsdienstplan verpflichtend speichern. Solange nur das Schichtraster umgesetzt ist,
      `schichtraster` automatisch setzen und fehlende oder nicht unterstützte Planungsarten in den Services zurückweisen.
- [x] In Modellanlage und Monatsplananlage die Auswahl der Planungsart vorbereiten. `Schichtraster` ausführbar anbieten und den
      Einstieg `Schichtbausteine` bis zu dessen fachlicher Umsetzung sichtbar, aber deaktiviert darstellen.

#### [x] Schritt 2: Datumsauflösung aus den Filialeinstellungen übernehmen

- [x] Festlegen, dass die Dienstplananlage ohne vollständig geladene und fachlich gültige Filialeinstellungen verhindert wird.
      Mehrere für ein konkretes Datum wirksame aktive Sondertage gelten ohne vorrangige Datumsausnahme als
      Konfigurationsfehler.
- [x] Festlegen, dass eindeutige Kollisionen jährlich fester aktiver Sondertage bereits beim Speichern oder Aktivieren verhindert
      und jahresabhängige Kollisionen mit beweglichen Feiertagen spätestens bei der Monatsauflösung gemeldet werden.
- [x] Für jeden Kalendertag eine vollständig aufgelöste Tagesmomentaufnahme mit Datum, Wochentag, wirksamer Öffnungsregel,
      Quelle, vorhandenen Quell-IDs und Bezeichnungen sowie unabhängigen Kalendereigenschaften festlegen. Die Liste bleibt auf
      die höchstens 31 Tage des Monats begrenzt.
- [x] Die Tagesmomentaufnahmen als begrenzte Liste `kalendertage` direkt im Monatsdienstplandokument speichern. Dadurch werden
      Dienstplan und Kalendertage atomar angelegt und ohne zusätzliche Dokumentlesevorgänge gemeinsam geladen.
- [x] Bundesland und Öffnungsregeln ausschließlich über die nach Todo 20 bereitgestellte Filialeinstellung laden; für
      technische Zeitberechnungen zentral `Europe/Berlin` verwenden.
- [x] Die dort festgelegte Berechnungsregel für bundeslandspezifische feste und bewegliche Feiertage wiederverwenden und keine
      zweite unabhängige Feiertagsauflösung im Dienstplan einführen.
- [x] Feiertage immer in der verbindlichen Filial- beziehungsweise Dienstplan-Zeitzone auflösen und Jahres- sowie Monatsgrenzen
      eindeutig behandeln.
- [x] Die vollständig aufgelösten Tagesmomentaufnahmen als `kalendertage` in den Monatsdienstplan übernehmen, damit spätere
      Änderungen an Öffnungszeiten, Sondertagen, Datumsausnahmen oder Feiertagsregeln bestehende Dienstpläne nicht verändern.

#### [x] Schritt 3: Festes Schichtraster und tagesabhängige Rasterzeiten abbilden

- [x] Anzahl, IDs, Bezeichnungen, Reihenfolge und Mehrfachbelegung der Modellschichten über alle Kalendertage hinweg als festes
      Raster beibehalten. Unterschiedliche Wochentage erhalten keine eigenen Modellschichten.
- [x] Die erste Modellschicht um nicht negative Vorbereitungsminuten und die letzte Modellschicht um nicht negative
      Nachbereitungsminuten erweitern. Bei nur einem Rasterplatz beide Werte zulassen und mittlere Rasterplätze von diesen
      äußeren Minutenwerten ausschließen.
- [x] Für jeden geöffneten Kalendertag den ersten Rasterbeginn aus Öffnungsbeginn abzüglich Vorbereitungsminuten und das
      letzte Rasterende aus Öffnungsende zuzüglich Nachbereitungsminuten ableiten. Bei nur einem Rasterplatz beide Grenzen
      anwenden.
- [x] Innere Schichtgrenzen aus den Modellzeiten übernehmen und besondere Rasterzeiten nur für ihre ausdrückliche Abweichung
      an jährlich wiederkehrenden Sondertagen anwenden. Anzahl, IDs, Bezeichnungen und Reihenfolge bleiben unverändert.
- [x] Eine einmalige Datumsausnahme ausschließlich über ihre Öffnungsregel auf die äußeren Rastergrenzen des betroffenen
      Monatsdienstplans anwenden. Die inneren Grenzen und das dauerhaft wiederverwendbare Schichtmodell bleiben unverändert.
- [x] Das bestehende Monatsraster mit seinen festen Modellschichtspalten beibehalten. Abweichende Uhrzeiten werden in der
      jeweiligen Tageszeile angezeigt, ohne die Spaltenstruktur zu verändern.
- [x] Geschlossene Tage ohne wirksame Rasterzeiten speichern und dort keine Schichtanlage zulassen. Für Rasterplätze, die nach
      der Anpassung keine positive Dauer besitzen, die Modellpflege beziehungsweise Dienstplananlage mit verständlicher
      fachlicher Ursache verhindern.
- [x] Die Pause aus den zusammenhängenden Arbeitsblöcken eines Mitarbeiters am selben Dienstplantag berechnen. Direkt
      aufeinanderfolgende Schichten und Unterbrechungen unter 30 Minuten gehören zu einem Arbeitsblock; eine Unterbrechung ab
      30 Minuten trennt die Arbeitsblöcke. Je Block gelten 0 Minuten bis einschließlich 6 Stunden, 30 Minuten bei mehr als 6 bis
      einschließlich 9 Stunden und 45 Minuten bei mehr als 9 Stunden. Die Pause bleibt bezahlt.
- [x] Beim Deaktivieren einer besonderen Öffnungsregel ihre im Schichtmodell hinterlegten Rasterzeiten erhalten, aber für neu
      angelegte Monatspläne nicht anwenden. Eine spätere Reaktivierung stellt die Konfiguration wieder bereit.
- [x] Beim Anlegen eines Monatsdienstplans für jeden Kalendertag die wirksamen Beginn- und Endzeiten aller Rasterplätze zusammen
      mit den Kalendereigenschaften und der aufgelösten Öffnungsregel vollständig als Momentaufnahme speichern.
- [x] Beginn und Ende einer konkreten Schicht aus ihrem Datum, der stabilen Modellschicht-ID und den für diese Tageszeile
      aufgelösten Rasterzeiten ableiten.
- [x] Festlegen, dass die abgeleitete Gesamtpause des Arbeitsblocks die bisherige verbindliche Standardpause der Modellschicht
      ersetzt. Lücken zwischen den zugehörigen Schichten zählen nicht zur Arbeitsdauer. Ausschließlich die chronologisch letzte
      Schicht soll den Gesamtwert später als technischen Anker speichern; dies legt keinen tatsächlichen Pausenzeitpunkt fest.
- [x] Spätere Änderungen an Öffnungszeiten, regulären Modellzeiten, Vor- und Nachbereitungsminuten, besonderen Rasterzeiten
      oder Feiertagsregeln dürfen einen bestehenden Monatsdienstplan nicht nachträglich verändern.

#### [x] Schritt 4: Verwaltung und Monatsplanung erweitern

- [x] Beim Speichern oder Aktivieren jährlich fester Sondertage direkte Datumskollisionen verhindern und die betroffenen
      Sondertage in der sichtbaren Fehlermeldung benennen.
- [x] Im Schichtmodelldialog das feste Raster wie bisher bearbeiten können. Feiertage und Sondertage mit aktiver abweichender
      Öffnungsregel werden davon getrennt und nur für optionale Abweichungen innerer Schichtgrenzen angeboten.
- [x] An der ersten Modellschicht Vorbereitungsminuten und an der letzten Modellschicht Nachbereitungsminuten bearbeiten können.
      Bei einer einzelnen Modellschicht beide Felder anbieten und bei einer geänderten Reihenfolge die äußeren Rollen eindeutig
      aktualisieren.
- [x] Bei der Anlage eines Monatsdienstplans einmalige Datumsausnahmen automatisch aus den Filialeinstellungen übernehmen,
      ohne im Anlegen-Dialog zusätzliche datumsbezogene Schichtgrenzen anzubieten.
- [x] Die wirksamen Öffnungszeiten aus den Filialeinstellungen neben den Modellschichten anzeigen. Die Bedienung muss deutlich
      machen, dass sie die äußeren Rastergrenzen automatisch bestimmen und Vor- beziehungsweise Nachbereitungsminuten diese
      Grenzen ausdrücklich erweitern.
- [x] Keine gesonderten Tag-Start- oder Tag-Stopp-Felder für Schichten anbieten. Die äußeren Grenzen werden aus der
      Öffnungsregel und den Minutenwerten der äußeren Modellschichten abgeleitet.
- [x] Im Monatsraster je Datum den Wochentag, die Kalendereigenschaften, eine vorhandene Sondertags- oder Feiertagsbezeichnung,
      die Öffnungszeiten sowie die für diese Tageszeile wirksamen Zeiten der festen Modellschichtspalten darstellen.
- [x] Anlage, Drag-and-drop und Bearbeitung einer Schicht auf die stabile Modellschicht-ID und die für das konkrete Datum
      gespeicherten Rasterzeiten begrenzen.
- [x] Geschlossene Tage eindeutig darstellen und die Schichtanlage dort deaktivieren.

#### [x] Schritt 5: Services, Stores und Datenzugriffe absichern

- [x] Die Anlage eines Monatsdienstplans über eine Transaktion gegen eine parallele zweite Anlage desselben Filialmonats
      absichern. Existiert der Monatsplan bereits, den Schreibvorgang ohne Änderungen abbrechen und zum erneuten Laden des Monats
      auffordern.
- [x] Schichtmodell- und Dienstplan-Service um Vor- und Nachbereitungsminuten sowie die automatische Anpassung der äußeren
      Rastergrenzen erweitern, die Filialeinstellungen verbindlich laden und alle Zeiten vor dem Schreiben fachlich validieren.
- [x] Die konkrete Schichtzeit ausschließlich aus Datum, stabiler Modellschicht-ID und der für diesen Tag gespeicherten
      Rasterzeit ableiten.
- [x] Stores so erweitern, dass Kalendereigenschaften, wirksame Rasterzeiten und Feiertagsinformationen ohne erneute Berechnung
      aus dem geladenen Monatsplan bereitgestellt werden.
- [x] Zeitüberschreibungen nur für vorhandene Modellschicht-IDs zulassen und im TypeScript-Code validieren. Rules bleiben
      gemäß Berechtigungsmatrix auf Profil, Rolle, Filialpfad und CRUD-Aktion begrenzt.
- [x] Schichtmodelle in der neuen Struktur anlegen und besondere Rasterzeiten auch ohne konfigurierte Abweichung als leere Liste
      speichern. Eine Kompatibilitätsbehandlung für ältere Schichtmodelle oder Monatspläne ist nicht erforderlich.

#### [x] Tests und Abschluss

- [x] Unit-Tests für feste und bewegliche Feiertage, unterschiedliche Bundesländer, Jahresgrenzen und einen Feiertag am Sonntag
      ergänzen.
- [x] Model-, Service- und Store-Tests für stabile Rasterplätze, automatische äußere Zeitanpassung, Vor- und
      Nachbereitungsminuten, besondere innere Rasterzeiten sowie unterschiedliche Öffnungs- und Schichtzeiten ergänzen.
- [x] Die Öffnungszeitenverwaltung auf direkte Kollisionen jährlich fester aktiver Sondertage testen und die Dienstplananlage
      bei einer jahresabhängigen Kollision ohne überschreibende Datumsausnahme prüfen.
- [x] Component-Tests für Rasterzeitverwaltung, tagesabhängige Zeitdarstellung, Vor- und Nachbereitungsminuten sowie gesperrte
      Schichtanlagen bei geschlossener Kundenöffnung ergänzen.
- [x] Firestore-Emulator-Tests für die laut Berechtigungsmatrix erlaubten atomaren Schreibzugriffe auf Monatsplan,
      Rasterzeit-Momentaufnahme, Version und Schicht ergänzen. Datumsgültige Modellschichtreferenzen im TypeScript-Code testen.
- [x] Manuell einen Monat mit Werktagen, Sonntagen, einem Feiertag am Werktag und einem Feiertag am Sonntag prüfen.
- [x] Fachkonzept, Architektur, Projektstand und Datenübergang nach der Umsetzungsentscheidung aktualisieren.
- [x] `npm test`, `npm run test:rules`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich
      ausführen.

#### [x] Erledigt, wenn

- [x] Jeder Kalendertag eines Monatsplans verwendet dieselben stabilen Modellschichtspalten und nachvollziehbar aufgelöste
      Beginn- und Endzeiten für seine Tageszeile.
- [x] Sonntag wird im festen Raster wie jeder andere Kalendertag behandelt; Feiertage und Sondertage mit aktiver abweichender
      Öffnungsregel verändern automatisch die äußeren Grenzen der vorhandenen Rasterplätze.
- [x] Ein Feiertag am Sonntag bleibt kalendarisch Feiertag und verwendet eindeutig die aus seiner wirksamen Öffnungsregel
      abgeleiteten Rasterzeiten.
- [x] Der erste Rasterplatz beginnt am Öffnungsbeginn abzüglich seiner Vorbereitungsminuten; der letzte endet am Öffnungsende
      zuzüglich seiner Nachbereitungsminuten. Innere Schichtgrenzen bleiben ohne ausdrückliche Abweichung unverändert.
- [x] Abweichende Öffnungszeiten verändern die äußeren Rasterzeiten automatisch und erfordern keine zusätzlichen Tag-Start-
      oder Tag-Stopp-Zeiten für den Schichtbetrieb.
- [x] An geschlossenen Tagen kann keine Mitarbeiterschicht angelegt werden.
- [x] Bundesland, Feiertagsauflösung und Monatsplan-Momentaufnahme führen auch nach späteren Stammdatenänderungen zu stabilen
      historischen Dienstplänen.
- [x] UI, Services und Stores akzeptieren nur die stabilen Modellschicht-IDs des Monatsrasters und die für das konkrete Datum
      gespeicherten Rasterzeiten; Rules sichern ausschließlich die Rechte der Berechtigungsmatrix.
- [x] Nacht-, Sonntags- und Feiertagszuschläge werden nicht berechnet; die für eine spätere Bewertung notwendigen
      tatsächlichen Schichtzeiten und Kalendereigenschaften bleiben eindeutig erhalten.
- [x] Eine besondere Öffnungsregel erzeugt keine Mitarbeiterschichten automatisch, bestimmt aber die äußeren Rastergrenzen.
- [x] Eine einmalige Datumsausnahme bestimmt über ihre Öffnungsregel ausschließlich die äußeren Rastergrenzen. Die inneren
      Grenzen und das wiederverwendbare Schichtmodell bleiben unverändert.
- [x] Tests, Builds, Dokumentation und der beschlossene Datenübergang sind abgeschlossen.

### [x] 21.10 Schichtrastermodell auf tagesabhängige Außengrenzen umstellen

#### Ziel

Das Schichtrastermodell speichert keine feste Beginnzeit für den ersten und keine feste Endzeit für den letzten Rasterplatz.
Diese Außengrenzen werden für jeden Kalendertag aus seiner wirksamen Öffnungsregel sowie den Vor- und Nachbereitungsminuten
abgeleitet. Innere Beginn- und Endzeiten bleiben unabhängig bearbeitbar, sodass lückenlose Übergaben, bewusste Lücken und
beliebige Überlappungen mehrerer Rasterplätze möglich sind. Eigene Sondertags-Rasterzeiten entfallen. Passt ein Rasterplatz
nicht zu den wirksamen Tagesgrenzen, wird er an diesem Tag nicht zur Belegung angeboten.

#### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/dienstplan-kalendertag.ts
- src/app/commons/models/domain/schichtmodell.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.spec.ts
- src/app/commons/utils/dienstplan/modellschicht-sortierung.ts
- src/app/commons/utils/dienstplan/modellschicht-sortierung.spec.ts
- src/app/commons/utils/dienstplan/schicht-lokalzeit.ts
- src/app/commons/utils/dienstplan/schicht-lokalzeit.spec.ts
- src/app/commons/utils/dienstplan/schicht-zeit.spec.ts
- src/app/commons/validators/schicht-zeitfolge.validator.ts
- src/app/commons/validators/schicht-zeitfolge.validator.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.html
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.spec.ts
- src/app/components/schichtplan/rasterzeit-abweichungen/rasterzeit-abweichungen.ts
- src/app/components/schichtplan/rasterzeit-abweichungen/rasterzeit-abweichungen.html
- src/app/components/schichtplan/rasterzeit-abweichungen/rasterzeit-abweichungen.scss
- src/app/components/schichtplan/rasterzeit-abweichungen/rasterzeit-abweichungen.spec.ts
- src/app/components/schichtplan/schicht-bearbeiten-dialog/schicht-bearbeiten-dialog.spec.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.scss
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.spec.ts
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.ts
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.html
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/schichtmodell.service.spec.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- src/app/stores/domain/schichtmodell.store.spec.ts
- docs/architektur/components/schichtplan.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/services/schichtmodell-service.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/commons/validators/schichtmodell.validator.ts
- src/app/commons/validators/schichtmodell.validator.spec.ts

#### [x] Schritt 1: Modellschichten und Reihenfolge neu modellieren

- [x] Jede Modellschicht mit einer innerhalb des Modells eindeutigen, ausdrücklich gespeicherten Reihenfolge versehen. Die
      fachliche Reihenfolge darf nicht länger aus der Beginnzeit abgeleitet werden, weil die erste Modellschicht keine feste
      Beginnzeit besitzt und mehrere Rasterplätze gleichzeitig beginnen dürfen.
- [x] Beginn und Ende einer Modellschicht als getrennte Grenzen modellieren und für jede feste innere Grenze die eindeutige
      Zuordnung zum Start- oder Folgetag speichern.
- [x] Bei der ersten Modellschicht keine feste Beginnzeit und bei der letzten Modellschicht keine feste Endzeit speichern. Bei
      einer einzelnen Modellschicht beide festen Außengrenzen weglassen.
- [x] Vorbereitungsminuten ausschließlich an der ersten und Nachbereitungsminuten ausschließlich an der letzten Modellschicht
      zulassen. Bei einer einzelnen Modellschicht beide Minutenwerte erlauben.
- [x] `IBesondereRasterzeit` und `besondereRasterzeiten` vollständig aus Schichtrastermodell, Schreibdaten und Firestore-
      Dokumenttyp entfernen.
- [x] Keine Migration oder Kompatibilitätslogik für bereits gespeicherte Schichtmodelle vorsehen; die vorhandenen Testmodelle
      werden vor der Umstellung gelöscht und anschließend in der neuen Struktur angelegt.

#### [x] Schritt 2: Modellvalidierung und Lückenhinweis anpassen

- [x] Reihenfolge, eindeutige Modellschicht-IDs, erforderliche innere Grenzen, Folgetagszuordnung sowie nicht negative Vor- und
      Nachbereitungsminuten im TypeScript-Code validieren.
- [x] Für jeden Rasterplatz nur die seinem Platz in der Reihenfolge entsprechenden Außengrenzen weglassen und unvollständige
      innere Zeitangaben als fachlich ungültig ablehnen.
- [x] Innere Beginn- und Endzeiten unabhängig voneinander zulassen. Gleichzeitige Überlappungen von zwei oder mehr
      Rasterplätzen sind fachlich erlaubt.
- [x] Lücken zwischen dem Ende einer Modellschicht und dem Beginn der folgenden Modellschicht erkennen, aber das Speichern nicht
      blockieren. Vor dem Speichern einen kurzen fachlichen Hinweis anzeigen, den der Benutzer bewusst bestätigen kann.
- [x] Eine zeitliche Überschneidung verschiedener Rasterplätze nicht mit `mehrfachbelegungErlaubt` vermischen. Diese Option
      begrenzt weiterhin ausschließlich die Anzahl der Mitarbeiter innerhalb derselben Rasterzelle.

#### [x] Schritt 3: Tagesabhängige Rasterzeiten neu ableiten

- [x] Für jeden geöffneten Kalendertag den Beginn des ersten Rasterplatzes aus Öffnungsbeginn abzüglich Vorbereitung und das
      Ende des letzten Rasterplatzes aus Öffnungsende zuzüglich Nachbereitung ableiten.
- [x] Die festen inneren Zeitgrenzen anhand ihrer Start- oder Folgetagszuordnung in den konkreten Tageszeitraum einordnen und
      daraus für jeden Rasterplatz eine vollständige lokale Beginn- und Endzeit berechnen.
- [x] Nur Rasterplätze mit positiver Dauer und vollständig zu den wirksamen Tagesgrenzen passenden inneren Zeiten in die
      Tagesmomentaufnahme übernehmen. Einen unpassenden Rasterplatz für diesen Tag auslassen, statt die gesamte
      Dienstplananlage abzubrechen.
- [x] Wenn an einem geöffneten Tag kein Rasterplatz passt, eine leere Rasterzeitliste speichern und dort keine Schichtanlage
      anbieten. Geschlossene Tage bleiben ebenfalls ohne Rasterzeiten.
- [x] Feiertage, jährliche Sondertage und einmalige Datumsausnahmen ausschließlich über ihre wirksame Öffnungsregel auf die
      tagesabhängigen Außengrenzen anwenden. Keine gesonderten inneren Sondertagszeiten mehr auswerten.
- [x] Die tatsächlich aufgelösten Rasterzeiten weiterhin als unveränderliche Tagesmomentaufnahme im Monatsdienstplan speichern,
      damit spätere Modell- oder Öffnungszeitänderungen bestehende Pläne nicht verändern.

#### [x] Schritt 4: Schichtmodellverwaltung umstellen

- [x] Im Modelldialog den Beginn der ersten und das Ende der letzten Modellschicht nicht bearbeitbar darstellen. Bei einer
      einzelnen Modellschicht beide Zeitfelder als tagesabhängig kennzeichnen und keine noch nicht berechenbare Dauer anzeigen.
- [x] Bei mittleren Modellschichten beide Zeitgrenzen bearbeiten können. Im Modelldialog keine berechneten Schichtdauern
      anzeigen und die gemeinsame Spaltenaufteilung durch einen leeren Platzhalter erhalten.
- [x] Sobald der Beginn einer neu hinzugefügten Modellschicht erstmals eingegeben wird, diesen Wert als Ende der vorherigen
      Modellschicht vorbelegen. Beide Grenzen anschließend unabhängig bearbeitbar lassen; spätere Änderungen werden nicht
      automatisch gekoppelt.
- [x] Für innere Beginn- und Endzeiten nur die Uhrzeit anzeigen und ihre interne Zuordnung zum Start- oder Folgetag automatisch
      aus der Standardöffnungszeit der Filiale ableiten.
- [x] Vorbereitungsminuten sichtbar bei der ersten und Nachbereitungsminuten sichtbar bei der letzten Modellschicht halten und
      diese Rollen beim Hinzufügen, Entfernen oder Umordnen eindeutig übertragen. Beide Werte über die gemeinsame maskierte
      Minuteneingabe als ganze Zahlen von 0 bis 999 erfassen.
- [x] Die sichtbare Einfügeposition neuer Modellschichten als reine Bedienentscheidung behandeln. Unabhängig davon
      ausschließlich die gespeicherte fachliche Reihenfolge verwenden.
- [x] Die Component `RasterzeitAbweichungen` und den gesamten Abschnitt für besondere Sondertags-Rasterzeiten aus dem
      Modelldialog entfernen.
- [x] Modellübersicht und Detaildarstellung so anpassen, dass tagesabhängige Außengrenzen nicht als feste Uhrzeiten ausgegeben
      werden.

#### [x] Schritt 5: Monatsplanung, Belegung und Pausen absichern

- [x] Im Monatsraster die stabilen Modellschichtspalten beibehalten. Besitzt eine Tageszeile für einen Rasterplatz keine
      wirksame Rasterzeit, dessen Zelle verständlich als nicht verfügbar darstellen und Anlage sowie Drag-and-drop sperren.
- [x] Konkrete Schichten weiterhin ausschließlich aus einer am betreffenden Tag vorhandenen Rasterzeit erzeugen. Fehlende
      Rasterzeiten im Service als fachlich nicht belegbare Zelle behandeln.
- [x] Zulassen, dass derselbe Mitarbeiter mehrere direkt aufeinanderfolgende Rasterplätze desselben Tages belegt. Diese
      Schichten weiterhin als gemeinsamen Arbeitsblock behandeln und die bezahlte Gesamtpause aus der summierten Arbeitszeit
      ableiten.
- [x] Lücken unter 30 Minuten weiterhin demselben Arbeitsblock zuordnen und Lücken ab 30 Minuten als neuen Block behandeln.
      Überschneidende konkrete Schichten desselben Mitarbeiters bleiben trotz erlaubter Rasterplatzüberlappungen unzulässig.
- [x] Die verbindliche filialübergreifende Konfliktprüfung und atomare Pausenspeicherung weiterhin in Todo 21.11 umsetzen.

#### [x] Schritt 6: Dokumentation und Datenübergang abschließen

- [x] Fachkonzept, Projektplan, Projektstand und die Architekturtexte an das umgesetzte Rastermodell anpassen.
- [x] In der Architektur dokumentieren, dass besondere Rasterzeiten entfallen, Modellreihenfolgen gespeichert und nicht
      passende Tageszellen ohne Rasterzeit dargestellt werden.
- [x] Festhalten, dass Firestore Rules gemäß Berechtigungsmatrix nur Pfad- und CRUD-Rechte prüfen. Die neue Feldstruktur und
      alle Zeitregeln ausschließlich im TypeScript-Code und dessen Tests validieren.
- [x] Alte Schichtmodelle vor der manuellen Abnahme löschen und die benötigten Modelle vollständig neu anlegen.

#### [x] Tests und Abschluss

- [x] Model-, Validator- und Service-Tests für eine einzelne Modellschicht, mehrere geordnete Rasterplätze, Tages- und
      Folgetagsgrenzen, Vorbereitung, Nachbereitung, Lücken und beliebige Überlappungen ergänzen.
- [x] Kalendertagtests für unterschiedliche Wochenöffnungen, Sondertage, Datumsausnahmen, geschlossene Tage, einzelne
      unpassende Rasterplätze und einen geöffneten Tag ohne passenden Rasterplatz ergänzen.
- [x] Component-Tests für gesperrte Außengrenzen, ausgeblendete tagesabhängige Dauer, das Hinzufügen und Entfernen von
      Modellschichten, den bestätigbaren Lückenhinweis und nicht belegbare Tageszellen ergänzen.
- [x] Pausentests für denselben Mitarbeiter in direkt aufeinanderfolgenden Rasterplätzen sowie für Lücken unter und ab 30
      Minuten ausführen. Überlappende konkrete Schichten desselben Mitarbeiters weiterhin als unzulässig prüfen.
- [x] Prüfen, dass neu angelegte Monatspläne nur tatsächlich passende Rasterzeiten als Momentaufnahme enthalten und spätere
      Änderungen am Schichtmodell diese Momentaufnahme nicht verändern.
- [x] Manuell ein Modell mit einer Schicht, ein lückenloses Mehrschichtmodell, ein Modell mit Lücke und ein Modell mit
      mindestens drei gleichzeitig überlappenden Rasterplätzen prüfen.
- [x] `npm test`, `npm run test:rules`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich
      ausführen.

#### [x] Erledigt, wenn

- [x] Beginn der ersten und Ende der letzten Modellschicht werden je Kalendertag aus dessen Öffnungsregel und den Vor- oder
      Nachbereitungsminuten abgeleitet und nicht als feste Modellzeiten gepflegt.
- [x] Innere Grenzen ermöglichen lückenlose Übergaben, bestätigte Lücken und beliebige Rasterplatzüberlappungen.
- [x] Sondertage benötigen keine eigenen Rasterzeitkonfigurationen; ihre Öffnungsregel bestimmt ausschließlich die
      tagesabhängigen Außengrenzen.
- [x] Unpassende Rasterplätze sind nur an den betroffenen Tagen nicht belegbar; ohne passenden Rasterplatz werden dort keine
      Schichten angeboten.
- [x] Derselbe Mitarbeiter kann direkt aufeinanderfolgende Schichten übernehmen und erhält eine passend zum gesamten
      Arbeitsblock berechnete Pause; eigene zeitliche Überschneidungen bleiben ausgeschlossen.
- [x] Neue Schichtmodelle, Monatsplan-Momentaufnahmen, UI, Services, Tests und Dokumentation verwenden ausschließlich die neue
      Struktur.

### [x] 21.11 Konfliktprüfung, Verschieben und Veröffentlichung umsetzen

#### Ziel

Auf Grundlage der Filialeinstellungen und der tagesabhängigen Monatsplan-Momentaufnahme aus Todo 20, 21.9 und 21.10 werden
filialübergreifende Doppelbelegungen eines Mitarbeiters bereits beim Einplanen zuverlässig verhindert. Ein Dienstplan kann erst
nach nachvollziehbarer fachlicher Prüfung veröffentlicht werden. Mitarbeiterzugänge erhalten ausschließlich die für sie
freigegebene veröffentlichte Ansicht. Berechtigte Master- und Office-Konten arbeiten mit Entwürfen und historischen Versionen;
Filialkonten bleiben bis zur Umsetzung des betrieblichen `dienstplaner`-Sitzungszustands rein lesend.

#### Betroffene Dateien

Änderungen:

- src/app/commons/constants/firebase.constants.ts
- src/app/commons/models/domain/dienstplan.ts
- src/app/commons/models/domain/schicht.ts
- src/app/commons/models/domain/schichtmodell.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.html
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.spec.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.ts
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.html
- src/app/components/schichtplan/dienstplan-planungsbereich/dienstplan-planungsbereich.spec.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.ts
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.html
- src/app/components/schichtplan/dienstplan-monatstabelle/dienstplan-monatstabelle.spec.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.html
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/schichtmodell-bearbeiten-dialog.spec.ts
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.ts
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.html
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.scss
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.html
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.scss
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/schichtmodell.service.spec.ts
- src/app/services/firebase/firestore-db.service.ts
- src/app/services/firebase/firestore-db.service.spec.ts
- src/app/stores/domain/dienstplan.store.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- firestore.rules
- rules-tests/firestore.rules.test.mjs
- docs/architektur/components/schichtplan.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/stores/dienstplan-store.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/commons/models/domain/mitarbeiterbelegung.ts
- src/app/commons/utils/dienstplan/mitarbeiterbelegung.ts
- src/app/commons/utils/dienstplan/mitarbeiterbelegung.spec.ts
- docs/architektur/stores/mitarbeiterbelegung-store.md
- src/app/pages/schichtplan/dienstplan-ansicht-page/dienstplan-ansicht-page.spec.ts
- src/app/stores/domain/mitarbeiterbelegung.store.ts
- src/app/stores/domain/mitarbeiterbelegung.store.spec.ts

#### [x] Schritt 1: Firmenweiten Belegungsindex aufbauen

- [x] Unterhalb der Firma einen Belegungsindex mit einem Dokument je Mitarbeiter und Kalendertag vorsehen, damit eine
      Konfliktprüfung keine vollständigen Dienstpläne aller berechtigten Filialen laden muss.
- [x] Jede Belegung mit Filiale, Dienstplan, Version, Schicht, Planungsstatus sowie Beginn und Ende eindeutig auf ihren
      filialbezogenen Dienstplan zurückführen können.
- [x] Beim Anlegen, Ändern und Löschen einer Schicht die filialbezogene Schicht und alle betroffenen Tagesdokumente des
      Belegungsindex atomar aktualisieren.
- [x] Bei Schichten über Mitternacht jeden berührten Kalendertag in der Zeitzone des Dienstplans berücksichtigen und veraltete
      Indexeinträge bei Zeitänderungen zuverlässig entfernen.
- [x] Parallele Einplanungen desselben Mitarbeiters durch transaktionales Lesen und Schreiben der betroffenen Tagesdokumente
      verhindern.
- [x] Belegungseinträge im TypeScript-Code nur gemeinsam mit einer berechtigten Dienstplanänderung anlegen, ändern oder löschen;
      Rules gemäß Berechtigungsmatrix auf den zugehörigen Pfad und die CRUD-Aktion begrenzen.

#### [x] Schritt 2: Belegungsindex live in die Planung übernehmen

- [x] Die für den ausgewählten Planungszeitraum und die sichtbaren Mitarbeiter relevanten Belegungstage mit begrenzten
      Firestore-Snapshot-Listenern beobachten, ohne einen unbeschränkten firmenweiten Listener zu öffnen.
- [x] Initiale und nachfolgende Listener-Stände unmittelbar in einen fachlichen Belegungs-Store übernehmen, damit Änderungen
      einer Filiale in anderen geöffneten Filialplanungen zeitnah sichtbar werden.
- [x] Listener beim Wechsel von Firma, Filialauswahl, Monat oder relevanter Mitarbeitermenge ersetzen und beim Verlassen der
      Planung vollständig beenden.
- [x] Lade- und Listener-Fehler im Store abbilden und die Planung sperren, wenn der für eine Aktion erforderliche Belegungsstand
      nicht zuverlässig verfügbar ist.
- [x] Live-Daten ausschließlich für aktuelle Darstellung und frühzeitige Konflikthinweise verwenden; vor jedem Schreibzugriff
      weiterhin die transaktionale Prüfung der gemeinsamen Tagesdokumente als verbindliche Absicherung ausführen.

#### [x] Schritt 3: Konflikte berechnen und darstellen

- [x] Ungültige Zeitfolgen, Pausen und überlappende Schichten eines Mitarbeiters filialübergreifend erkennen.
- [x] Arbeitsblöcke und bezahlte Pausen eines Mitarbeiters bei Anlage, Änderung und Löschung aus allen relevanten
      filialübergreifenden Belegungen des Dienstplantags neu ableiten. Freie Zeiten ab 30 Minuten trennen die Arbeitsblöcke.
- [x] Den berechneten Pausenwert ausschließlich auf der chronologisch letzten konkreten Schicht jedes Arbeitsblocks als
      `pauseMinuten` speichern und die Werte aller anderen Blockschichten auf `0` setzen. Alle betroffenen Schichten innerhalb
      des berechtigten Schreibablaufs atomar aktualisieren.
- [x] Die berechnete bezahlte Gesamtpause auf der letzten Blockschicht anzeigen, ohne damit einen tatsächlichen Pausenzeitpunkt
      festzulegen.
- [x] Für Anlage und Änderung die relevanten Belegungen aller Filialen des betroffenen Mitarbeiters über den
      firmenweiten Belegungsindex berücksichtigen, auch wenn die sichtbare Filialauswahl zuvor eingeschränkt wurde.
- [x] Überschneidungen mit einem veröffentlichten Plan und mit einem relevanten Entwurf fachlich eindeutig behandeln; den zu
      ersetzenden veröffentlichten Stand desselben Filialdienstplans nicht fälschlich als Fremdkonflikt werten.
- [x] Anlage und Änderung sperren, wenn relevante Belegungsdaten wegen fehlender Berechtigung oder eines
      Ladefehlers nicht vollständig in die Konfliktprüfung einbezogen werden können.
- [x] Blockierende Konflikte von nicht blockierenden Hinweisen unterscheiden.
- [x] Konflikte an der betroffenen Rasterzelle und Mitarbeiterschicht verständlich anzeigen.
- [x] Konfliktberechnung mit Schichten über Mitternacht und an Zeitraumgrenzen prüfen.

#### [x] Schritt 4: Bestehende Schichten verschieben

- [x] Schichtkarten in einem bearbeitbaren Entwurf als eigene Drag-Quellen kennzeichnen und beim Ablegen in einer anderen
      Rasterzelle Mitarbeiterzuordnung und Schicht-ID beibehalten.
- [x] Den Zieltag und die stabile Modellschicht-ID aus der Rasterzelle übernehmen und Beginn, Ende sowie Folgetag aus den für
      die Zielzeile gespeicherten Rasterzeiten neu ableiten. Anschließend die Arbeitsblöcke und Pausen des Mitarbeiters für
      Ausgangs- und Zieltag neu berechnen; eine freie Eingabe dieser Werte bleibt ausgeschlossen.
- [x] Das Ablegen in der bisherigen Rasterzelle ohne Schreibzugriff beenden und Schichten veröffentlichter oder archivierter
      Versionen nicht als verschiebbar anbieten.
- [x] Vor dem Verschieben die Zielzelle auf Einfach- oder Mehrfachbelegung sowie den Mitarbeiter auf zeitliche Konflikte prüfen.
      Eine unzulässige Zielzelle darf weder per Drag-and-drop noch über die alternative Aktion übernommen werden.
- [x] Das Verschieben im Dienstplan-Service als eine Firestore-Transaktion umsetzen, die den aktuellen Versionsstand und die
      Zielbelegung verbindlich liest, die Schicht aktualisiert und die Revision genau einmal erhöht.
- [x] Die Belegungstage des bisherigen und des neuen Zeitraums innerhalb derselben Transaktion aus dem firmenweiten
      Belegungsindex entfernen beziehungsweise ergänzen. Schichten über Mitternacht müssen alle berührten Tage
      berücksichtigen.
- [x] Datum, Modellschicht und daraus abgeleitete Zeitwerte im TypeScript-Code nur bei einem vollständigen, berechtigten
      Verschiebevorgang in einem Entwurf ändern.
- [x] Im Bearbeitungsdialog eine gleichwertige, tastatur- und touchbedienbare Aktion `Schicht verschieben` anbieten, über die
      Zieltag und Zielmodellschicht gewählt werden, ohne reguläre Schichtzeiten frei bearbeiten zu können.
- [x] Zulässige und unzulässige Ablageziele während des Ziehens verständlich darstellen und Fehler am bisherigen
      Filialdienstplan anzeigen, ohne die bestehende Schicht bei einem fehlgeschlagenen Vorgang zu verändern.

#### [x] Schritt 5: Veröffentlichung umsetzen

- [x] Veröffentlichungsaktion nur für berechtigte Rollen und einen konfliktfreien aktuellen Entwurf anbieten.
- [x] Für die Veröffentlichung die relevanten Belegungen aller Filialen des betroffenen Mitarbeiters über den firmenweiten
      Belegungsindex berücksichtigen und bei blockierenden Konflikten auch im Schreibablauf zuverlässig abbrechen.
- [x] Veröffentlichung sperren, wenn relevante Belegungsdaten wegen fehlender Berechtigung oder eines Ladefehlers nicht
      vollständig in die Konfliktprüfung einbezogen werden können.
- [x] Versionierung für jeden Filialdienstplan getrennt fortführen.
- [x] Statuswechsel, Versionswechsel und das Löschen eines Dienstplans so behandeln, dass der Belegungsindex ausschließlich
      relevante Entwürfe und veröffentlichte Planungsstände enthält.
- [x] Veröffentlichung einschließlich Benutzer, Zeitpunkt und Version ausschließlich für den betreffenden Filialdienstplan
      gemäß Datenkonzept atomar speichern.
- [x] Die berechneten Pausenwerte mit der veröffentlichten Dienstplanversion als Planungsmomentaufnahme festhalten. Eine
      tatsächliche Pausenbestätigung wird im Dienstplan nicht vorweggenommen.
- [x] Beim Erzeugen einer neuen Entwurfsversion die Schichten des veröffentlichten Stands kopieren und die bestehende
      Modell-Momentaufnahme des Monatsplans unverändert weiterverwenden.
- [x] Bestätigung vor der Veröffentlichung und verständliche Rückmeldung bei Erfolg oder Fehler anzeigen.
- [x] Zurückziehen oder nachträgliche Änderung ausschließlich nach dem beschlossenen Zustandsablauf erlauben.
- [x] Gleichzeitige Änderungen zwischen Prüfung und Veröffentlichung zuverlässig erkennen.

#### [x] Schritt 6: Veröffentlichte Mitarbeiteransicht bereitstellen

- [x] Veröffentlichte Dienstpläne für Mitarbeiter aus allen ausgewählten und fachlich erlaubten Filialen laden und gemeinsam
      darstellen.
- [x] Aus den Schichten des geöffneten Monats eindeutige Mitarbeiter-IDs ermitteln, vorhandene Store-Einträge wiederverwenden
      und nur fehlende Mitarbeiterdokumente mit `networkOnly` gezielt laden.
- [x] Entwürfe und interne Notizen für Mitarbeiter im Frontend vollständig ausblenden; die Rules gewähren weiterhin die in der
      Matrix festgelegten Leserechte auf Dienstplanpfade.
- [x] Zeitraum, Schichten, Pausen und relevante Veröffentlichungsinformationen mobil verständlich darstellen.
- [x] Verhalten bei noch nicht veröffentlichten, zurückgezogenen oder nachträglich ersetzten Plänen festlegen und anzeigen.

#### [x] Tests und Abschluss

- [x] Das Erzeugen einer neuen Entwurfsversion als Kopie des veröffentlichten Stands mit unveränderter Modell-Momentaufnahme
      testen.
- [x] Unit-Tests für alle blockierenden Konflikte und Hinweise ergänzen.
- [x] Pausentests für einzelne Schichten, unmittelbar folgende Schichten, Lücken unter 30 Minuten, Lücken ab 30 Minuten,
      Schwellenwerte von 6 und 9 Stunden, filialübergreifende Arbeitsblöcke sowie die Speicherung ausschließlich auf der
      letzten Blockschicht ergänzen.
- [x] Service- und Firestore-Emulator-Tests für Anlage, Änderung und Entfernung der täglichen Belegungseinträge
      einschließlich Schichten über Mitternacht ergänzen.
- [x] Mit konkurrierenden Schreibzugriffen prüfen, dass ein Mitarbeiter nicht gleichzeitig in zwei Filialen eingeplant werden
      kann.
- [x] Store- und Service-Tests für initiale Live-Daten, nachfolgende Änderungen, Kontextwechsel, Listener-Abmeldung und
      Listener-Fehler ergänzen.
- [x] Component-, Service- und Firestore-Emulator-Tests für das Verschieben innerhalb eines Tages und auf einen anderen Tag,
      belegte Einfachschichten, erlaubte Mehrfachbelegung, Zeitkonflikte und Schichten über Mitternacht ergänzen.
- [x] Prüfen, dass ein Verschieben die vorhandene Schicht-ID und Mitarbeiterzuordnung erhält, die Revision genau einmal erhöht
      und bei einem Fehler weder die Schicht noch den Belegungsindex teilweise verändert.
- [x] Drag-and-drop und die alternative Verschiebeaktion auf Desktop sowie einem kleinen Touch-Viewport manuell prüfen.
- [x] Service- und Store-Tests für Veröffentlichung, konkurrierende Änderung und Fehlerfälle ergänzen; den beschlossenen
      Verzicht auf einen eigenständigen Zurückziehungsablauf dokumentieren.
- [x] Component-Tests für Konfliktanzeige, deaktivierte Veröffentlichung und Bestätigungsablauf ergänzen.
- [x] Firestore-Emulator-Tests für die laut Berechtigungsmatrix erforderlichen Dienstplanpfade und die Mitarbeiteransicht
      ergänzen; fachliche Veröffentlichungszustände gemäß Projektregel im TypeScript-Code testen.
- [x] Den Gesamtprozess mit realen Testkonten für Filiale, Office und Mitarbeiter manuell prüfen.
- [x] `npm test`, `npm run test:rules`, `npm run build:master`, `npm run build:office`, `npm run build:filiale` und
      `npm run build:mitarbeiter` erfolgreich ausführen.

#### [x] Erledigt, wenn

- [x] Nach der ersten Veröffentlichung bleibt die Modell-Momentaufnahme des Monatsplans unveränderlich und wird von allen
      späteren Versionen verwendet.
- [x] Eine neue Entwurfsversion übernimmt die Schichten des veröffentlichten Stands, ohne das Schichtmodell zu wechseln.
- [x] Blockierende Konflikte verhindern zuverlässig eine Veröffentlichung und werden verständlich angezeigt.
- [x] Die filialübergreifende Prüfung benötigt keine vollständig geladenen Monatsdienstpläne aller Filialen.
- [x] Gleichzeitige Schreibzugriffe können für einen Mitarbeiter keine überlappenden Belegungen in verschiedenen Filialen
      erzeugen.
- [x] Eine erfolgreich gespeicherte Belegung wird in einer parallel geöffneten berechtigten Filialplanung ohne manuelles
      Neuladen zeitnah sichtbar.
- [x] Eine bestehende Entwurfsschicht kann per Drag-and-drop oder über die alternative Aktion in eine zulässige Rasterzelle
      verschoben werden; Mitarbeiterzuordnung und Schicht-ID bleiben dabei erhalten.
- [x] Die bezahlte Pause wird je zusammenhängendem filialübergreifendem Arbeitsblock eines Mitarbeiters und Dienstplantags
      berechnet. Ausschließlich die letzte Blockschicht speichert und zeigt den berechneten Gesamtwert, ohne damit einen
      tatsächlichen Pausenzeitpunkt festzulegen.
- [x] Ein unzulässiges Verschieben verändert weder die bestehende Schicht noch Version oder Belegungsindex.
- [x] Eine unvollständige filialübergreifende Konfliktprüfung verhindert die Veröffentlichung.
- [x] Ein berechtigter Benutzer kann einen konfliktfreien aktuellen Entwurf nachvollziehbar veröffentlichen.
- [x] Mitarbeiter sehen ausschließlich die für sie freigegebenen veröffentlichten Dienstplandaten.
- [x] Gleichzeitige und nachträgliche Änderungen folgen dem festgelegten konsistenten Ablauf.

## 24. Filialbezogenen Schließzeitraum für Öffnungszeiten umsetzen

> Historischer Umsetzungsstand: Der hier beschriebene Schließzeitraum wurde mit Todo 25 wieder vollständig entfernt, nachdem
> die bisherigen Öffnungszeitendaten vor der Umstellung in Firestore gelöscht worden waren.

Der täglich geltende Schließzeitraum wird als bearbeitbare Filialeinstellung eingeführt. Er begrenzt ausschließlich die
Kundenöffnungszeiten und bildet die Grundlage für deren Vorbelegung. Vorbereitungs- und Nachbereitungszeiten von Schichten
dürfen weiterhin in diesen Zeitraum hineinreichen.

### [x] 24.1 Schließzeitraum modellieren, verwalten und validieren

#### Ziel

Jede Filiale besitzt im Dokument `einstellung/oeffnungszeiten` einen täglich geltenden Schließzeitraum. Bei der
Initialisierung wird er mit `01:00` bis `06:00` Uhr vorbelegt und kann anschließend durch berechtigte Benutzer geändert werden.
Aus seinem Komplement wird der größtmögliche tägliche Öffnungsrahmen abgeleitet. Jede geöffnete Wochen-, Sondertags- und
Ausnahmeregel muss vollständig außerhalb des Schließzeitraums liegen. Schichtzeiten werden durch diese Prüfung nicht begrenzt.

#### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/filialeinstellung.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/services/domain/filialeinstellung.service.ts
- src/app/services/domain/filialeinstellung.service.spec.ts
- src/app/stores/domain/filialeinstellung.store.ts
- src/app/stores/domain/filialeinstellung.store.spec.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.html
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.scss
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.spec.ts
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.ts
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.html
- src/app/components/einstellungen/sondertag-bearbeiten-dialog/sondertag-bearbeiten-dialog.spec.ts
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.ts
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.html
- src/app/components/einstellungen/datumsausnahme-bearbeiten-dialog/datumsausnahme-bearbeiten-dialog.spec.ts
- src/assets/scss/modules/_form.scss
- docs/architektur/components/einstellungen.md
- docs/architektur/services/filialeinstellung-service.md
- docs/architektur/stores/filialeinstellung-store.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md
- docs/todo_erledigt.md

Neu hinzuzufügen:

- src/app/commons/constants/filialeinstellung.constants.ts
- src/app/commons/utils/filialeinstellung/schliesszeitraum.ts
- src/app/commons/utils/filialeinstellung/schliesszeitraum.spec.ts
- src/app/commons/validators/oeffnungsregel-zeitraum.validator.ts

#### Schritt 1: Datenmodell und Pflichtfeld festlegen

- [x] Im Dokument `einstellung/oeffnungszeiten` einen Schließzeitraum mit lokaler Beginn- und Endzeit sowie eindeutiger
      Abbildung eines gegebenenfalls über Mitternacht reichenden Zeitraums ergänzen.
- [x] Neue Filialeinstellungen mit `01:00` bis `06:00` Uhr vorbelegen und daraus den maximalen Öffnungsrahmen `06:00` bis
      `01:00` Uhr am Folgetag ableiten.
- [x] Den Schließzeitraum als verbindliches Pflichtfeld behandeln. Bestehende Firestore-Einstellungsdokumente werden für diese
      Umstellung nicht übernommen, sondern anschließend neu angelegt.
- [x] Den Schließzeitraum ausschließlich als Grenze der Kundenöffnung behandeln. Vorbereitungs- und Nachbereitungsminuten der
      äußeren Modellschichten bleiben davon unberührt.

#### Schritt 2: Öffnungsregeln gegen den Schließzeitraum validieren

- [x] Sicherstellen, dass jede geöffnete Wochen-, Sondertags- und Ausnahmeregel den Schließzeitraum nicht überschneidet.
- [x] Die Vorbelegung neuer Wochenregeln und initialer besonderer Tage aus dem aktuellen Schließzeitraum ableiten.
- [x] Beim Ändern des Schließzeitraums alle gespeicherten geöffneten Regeln prüfen und den Schreibvorgang bei einem
      Widerspruch mit einem konkreten Hinweis auf die betroffene Regel verhindern.
- [x] Vorhandene Öffnungsregeln bei einer Änderung des Schließzeitraums weder kürzen noch anderweitig automatisch anpassen.
- [x] Ungültige oder nicht eindeutig ableitbare Schließzeiträume als fachlichen Fehler behandeln und dem Benutzer mit der
      fehlgeschlagenen Aktion und konkreten Ursache anzeigen.

#### Schritt 3: Einstellungsoberfläche erweitern

- [x] Den Schließzeitraum im Bereich `Einstellungen → Öffnungszeiten` je ausgewählter Filiale anzeigen und bearbeiten lassen.
- [x] Während des Speicherns das vollständige betroffene Formular deaktivieren und wiederholte Schreibzugriffe verhindern.
- [x] Den maximalen Öffnungsrahmen intern aus dem Schließzeitraum ableiten und für Vorbelegung sowie Validierung verwenden,
      ohne ihn redundant in der Oberfläche anzuzeigen.
- [x] Bei widersprechenden Öffnungsregeln die fehlgeschlagene Aktion und die konkrete betroffene Regel sichtbar benennen.

#### Tests und Abschluss

- [x] Modell- und Validierungstests für den initialen, verkürzten und über Mitternacht reichenden Schließzeitraum ergänzen.
- [x] Service- und Store-Tests für Initialisierung, Pflichtfeld, Änderung und Fehlerweitergabe ergänzen.
- [x] Component-Tests für Bearbeitung, abgeleitete Vorbelegungen und blockierende Regelkonflikte ergänzen.
- [x] Prüfen, dass Vor- und Nachbereitungszeiten weiterhin in den Schließzeitraum hineinreichen dürfen.
- [x] Fachkonzept, Architektur und Projektstand nach der Umsetzung auf den tatsächlichen Stand aktualisieren.
- [x] 69 gezielte Tests sowie `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich ausgeführt.

#### Erledigt, wenn

- [x] Jede Filiale besitzt einen gültigen, bearbeitbaren Schließzeitraum mit der initialen Vorgabe `01:00–06:00 Uhr`.
- [x] Der größtmögliche Öffnungsrahmen und alle davon abhängigen Vorbelegungen werden aus diesem Zeitraum abgeleitet.
- [x] Keine geöffnete Öffnungsregel überschneidet den Schließzeitraum.
- [x] Widersprechende bestehende Regeln werden konkret benannt und niemals automatisch verändert.
- [x] Vorbereitungs- und Nachbereitungszeiten bleiben außerhalb der Kundenöffnung zulässig.
- [x] Neu angelegte Filialeinstellungen enthalten den Schließzeitraum als Pflichtfeld.
- [x] Tests, Builds und Dokumentation sind abgeschlossen.

## 25. Standardöffnungszeit mit Wochentagsvererbung umsetzen

### Ziel

Jede Filiale erhält eine verpflichtende Standardöffnungszeit für den regulären Wochenbetrieb. Jeder Wochentag verwendet
entweder diese Standardöffnungszeit, eine eigene abweichende Öffnungszeit oder ist geschlossen. Eine spätere Änderung der
Standardöffnungszeit wirkt automatisch auf alle Wochentage im Modus `standard`; abweichende und geschlossene Tage bleiben
unverändert.

Feiertage, jährliche Sondertage und einmalige Datumsausnahmen behalten ihre bestehende Priorität und ihre eigenen
Öffnungsregeln. Bereits angelegte Dienstpläne bleiben durch ihre gespeicherten Tagesmomentaufnahmen unverändert.

### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/filialeinstellung.ts
- src/app/commons/utils/filialeinstellung/oeffnungsregel-aufloesung.ts
- src/app/commons/utils/filialeinstellung/oeffnungsregel-aufloesung.spec.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.spec.ts
- src/app/services/domain/filialeinstellung.service.ts
- src/app/services/domain/filialeinstellung.service.spec.ts
- src/app/stores/domain/filialeinstellung.store.ts
- src/app/stores/domain/filialeinstellung.store.spec.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.ts
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.html
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.scss
- src/app/components/einstellungen/oeffnungszeiten-filiale/oeffnungszeiten-filiale.spec.ts
- docs/architektur/components/einstellungen.md
- docs/architektur/services/filialeinstellung-service.md
- docs/architektur/stores/filialeinstellung-store.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

### [x] Schritt 1: Standard und Wochentagsmodi modellieren

- [x] Eine verpflichtende geöffnete `standardoeffnungsregel` mit Beginn, Ende und eindeutiger Folgetagszuordnung im
      filialbezogenen Öffnungszeitendokument speichern.
- [x] Jeden Wochentag eindeutig als `standard`, `abweichend` oder `geschlossen` modellieren. Nur der Modus `abweichend`
      speichert eine eigene geöffnete Öffnungsregel.
- [x] Die Standardöffnungszeit initial mit `06:00–01:00 Uhr` vorbelegen und alle sieben Wochentage auf `standard` setzen.
- [x] Den bisherigen Schließzeitraum aus Dokumentmodell, Speicherung und Validierung entfernen.
- [x] Auf eine Überführung alter Öffnungszeitendokumente verzichten, da die vorhandenen Daten vor der Umstellung in Firestore
      gelöscht wurden.

### [x] Schritt 2: Wirksame Wochenöffnung auflösen und validieren

- [x] Für einen Wochentag im Modus `standard` die aktuelle Standardöffnungszeit, im Modus `abweichend` seine eigene Regel und
      im Modus `geschlossen` eine geschlossene Regel als wirksame Wochenöffnung auflösen.
- [x] Sicherstellen, dass eine Änderung der Standardöffnungszeit nur vererbende Wochentage beeinflusst und individuelle Regeln
      weder überschreibt noch automatisch anpasst.
- [x] Die bestehende Priorität `Ausnahme → Sondertag → wirksame Wochenöffnung` unverändert beibehalten.
- [x] Standardöffnungszeit, sieben vollständige Wochentagsmodi und abweichende Zeitfolgen vor jedem Schreibzugriff im
      TypeScript-Code validieren.
- [x] Für jede geöffnete Regel eine positive Öffnungsdauer sicherstellen und Öffnungszeiten über Mitternacht unterstützen.
- [x] Die wirksame Wochenöffnung wie bisher als absolute Öffnungsregel in die unveränderliche Tagesmomentaufnahme eines neu
      angelegten Monatsdienstplans übernehmen.

### [x] Schritt 3: Öffnungszeitenverwaltung anpassen

- [x] Die Standardöffnungszeit als eigenen Formularbereich vor den Wochentagen anzeigen.
- [x] Jeden Wochentag über ein kompaktes Auswahlmenü zwischen `Standard`, `Abweichend` und `Geschlossen` umschalten lassen.
- [x] Bei `Standard` die aktuell geerbte Zeit sichtbar, aber nicht individuell bearbeitbar anzeigen; bei `Abweichend` eigene
      Zeiten mit einer Stiftaktion anzeigen und über einen eigenen Dialog bearbeiten; bei `Geschlossen` keine wirksame
      Kundenöffnung anzeigen.
- [x] Den Öffnungszeitbereich einschließlich Stiftaktion bei höchstens `500px` Breite des Wochentagsbereichs geschlossen in die
      nächste Zeile umbrechen.
- [x] Beim erstmaligen Initialisieren die Standardöffnungszeit mit `06:00–01:00 Uhr` vorbelegen und alle sieben Wochentage auf
      `Standard` setzen.
- [x] Während eines Schreibvorgangs das vollständige Formular einschließlich Standard- und Modusauswahl deaktivieren und
      wiederholte Schreibzugriffe zusätzlich im Submit-Handler verhindern.
- [x] Fehler für ungültige Zeitfolgen auf Standard und individuelle Wochenregeln anwenden, ohne gültige Formulareingaben nach
      einem Fehler zu verlieren.

### [x] Tests und Abschluss

- [x] Modell- und Auflösungstests für Standard, Abweichung, geschlossene Tage, Folgetagszeiten und alle sieben Wochentage
      ergänzen.
- [x] Testen, dass eine Standardänderung alle und ausschließlich die vererbenden Wochentage beeinflusst.
- [x] Service- und Store-Tests für Initialisierung, Laden, Speichern und Validierungsfehler ergänzen.
- [x] Component-Tests für die Moduswechsel und ihre fachlich beobachtbaren Formularfolgen ergänzen, ohne Styling oder exakte
      Beschriftungen zum Testgegenstand zu machen.
- [x] Den Dialog für abweichende Wochenöffnungszeiten mit positiver Zeitspanne, Änderungsvergleich und Ergebnisübergabe
      testen.
- [x] Dienstplantests ergänzen, die Standard- und abweichende Wochenöffnungen als unveränderliche Tagesmomentaufnahme prüfen.
- [x] Standardöffnung und Wochentagsmodi auf Desktop sowie kleinem Touch-Viewport manuell prüfen.
- [x] Architektur, Projektstand und erledigte Todo-Dokumentation nach der Umsetzung aktualisieren.
- [x] `npm test`, `npm run build:master` und `npm run build:office` erfolgreich ausführen.

### [x] Erledigt, wenn

- [x] Jede Filiale besitzt eine gültige Standardöffnungszeit, die initial mit `06:00–01:00 Uhr` vorbelegt ist.
- [x] Jeder Wochentag verwendet eindeutig die Standardöffnung, eine eigene abweichende Regel oder ist geschlossen.
- [x] Eine Standardänderung wirkt automatisch und ausschließlich auf die vererbenden Wochentage.
- [x] Feiertage, Sondertage und Datumsausnahmen überschreiben die wirksame Wochenöffnung weiterhin nach der bestehenden
      Priorität.
- [x] Der nicht mehr benötigte Schließzeitraum und die zugehörige Altkompatibilität sind vollständig entfernt.
- [x] Bestehende Dienstplan-Momentaufnahmen bleiben unverändert; neue Monatspläne speichern die korrekt aufgelösten Zeiten.
- [x] Automatisierte Tests, Produktionsbuilds, Dokumentation und manuelle Prüfung sind erfolgreich.

## 26.1 Abweichende Wochentage bei der Monatsplananlage konfigurieren

### Ziel

Das Schichtmodell behält seine wiederverwendbare Wochentags- und Sonntagsvorlage. Beim Anlegen eines Monatsplans werden jedoch
nicht nur abweichend geöffnete Feier- und Sondertage, sondern auch regelmäßig abweichend geöffnete Wochentage frei
konfiguriert. Ein solcher Wochentag wird innerhalb eines Monats nur einmal bearbeitet; die gewählte Schichtaufteilung wird
anschließend auf alle regulären Vorkommen dieses Wochentags im Monat übertragen.

Standardmäßig geöffnete Tage von Montag bis Samstag verwenden weiterhin die Wochentagsvorlage. Reguläre Sonntage und Tage mit
`Wie Sonntag` verwenden weiterhin die Sonntagsvorlage. Geschlossene Tage besitzen keine Tagesschichten. Fällt ein regelmäßig
abweichender Wochentag zusätzlich auf einen wirksamen Feier- oder Sondertag, hat dessen konkrete Tagesregel Vorrang und der Tag
wird nicht zusätzlich über die Wochentagsgruppe konfiguriert.

### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/dienstplan-kalendertag.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.spec.ts
- src/app/commons/utils/dienstplan/dienstplan-tagesschichten.ts
- src/app/commons/utils/dienstplan/dienstplan-tagesschichten.spec.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/
- src/app/components/schichtplan/dienstplan-abweichende-tage-dialog/
- src/app/components/schichtplan/dienstplan-monatsliste/dienstplan-monatsliste.spec.ts
- src/app/pages/schichtplan/dienstplan-planung-page/dienstplan-planung-page.spec.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/stores/domain/dienstplan.store.ts
- docs/matrizen/oeffnungszeiten.md
- docs/architektur/components/schichtplan.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/stores/dienstplan-store.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

### [x] Schritt 1: Abweichende Tagesstrukturen fachlich bestimmen

- [x] Geöffnete Wochentage mit dem Modus `Abweichend` als frei zu konfigurierende Wochentagsgruppen des Monats bestimmen.
- [x] Reguläre Vorkommen desselben abweichenden Wochentags innerhalb eines Monats gemeinsam konfigurieren.
- [x] Abweichend geöffnete Feier- und Sondertage weiterhin als einzelne konkrete Kalendertage konfigurieren.
- [x] Wirksame Feier- und Sondertage aus der wiederkehrenden Wochentagsgruppe ausschließen, damit jede konkrete Tagesstruktur
  genau einmal bestimmt wird.
- [x] Standardtage, reguläre Sonntage, Tage mit `Wie Sonntag` und geschlossene Tage unverändert aus ihren bisherigen Regeln
  ableiten.

### [x] Schritt 2: Dialog für alle abweichenden Tage verallgemeinern

- [x] Den bisherigen Sondertagsdialog fachlich und technisch zu einem Dialog für abweichende Tage verallgemeinern.
- [x] Für jede abweichende Wochentagsgruppe Wochentag, wirksame Öffnung und alle betroffenen Monatsdaten anzeigen.
- [x] Für jeden einzelnen abweichenden Feier- oder Sondertag weiterhin Bezeichnung, Datum und wirksame Öffnung anzeigen.
- [x] Anzahl, Bezeichnung, Kernzeiten, Vor- und Nachbereitung sowie Mehrfachbelegung mit der bestehenden freien
  Schichtbearbeitung erfassen.
- [x] Den Monatsplan erst anlegen, wenn sämtliche erforderlichen abweichenden Tagesstrukturen vollständig und gültig sind.

### [x] Schritt 3: Freie Strukturen in konkrete Monatsdaten auflösen

- [x] Die einmal erfasste Struktur einer abweichenden Wochentagsgruppe auf alle zugehörigen regulären Kalendertage des Monats
  kopieren.
- [x] Für jeden betroffenen Kalendertag eigene stabile Tagesschicht-IDs und datumsgebundene Zeitstempel erzeugen.
- [x] Freie Strukturen unabhängig davon verwenden, ob ihre Öffnungsregel aus einem Wochentag oder einem Feier- und Sondertag
  stammt.
- [x] Kernzeiten gegen die jeweilige wirksame Tagesöffnung validieren und weiterhin nur Vor- und Nachbereitung außerhalb der
  Öffnung zulassen.
- [x] Monatsplan, Kalender-Momentaufnahme, erste Entwurfsversion und alle Tagesschichten weiterhin atomar anlegen.

### [x] Schritt 4: Dokumentation an das erweiterte Verhalten anpassen

- [x] Fachkonzept und Projektplan um frei konfigurierte regelmäßig abweichende Wochentage ergänzen.
- [x] Komponenten-, Service- und Store-Dokumentation auf den verallgemeinerten Dialog und die Auflösung je Kalendertag
  aktualisieren.
- [x] In der Öffnungszeitenmatrix für jede Öffnungsart die verwendete Vorlage oder freie Tagesstruktur eindeutig festhalten.
- [x] Den umgesetzten Stand im Projektstand dokumentieren; den erfolgreichen Prüfstand nach der manuellen Abnahme ergänzen.

### [x] Tests und Abschluss

- [x] Unit-Tests für einen einzelnen abweichenden Wochentag mit mehreren regulären Vorkommen im Monat ergänzen.
- [x] Prioritätsfälle testen, bei denen ein abweichender Wochentag auf einen geöffneten oder geschlossenen Feier- oder
  Sondertag fällt.
- [x] Standardtage, reguläre Sonntage, `Wie Sonntag`, abweichende Sondertage und geschlossene Tage als unveränderte
  Vergleichsfälle absichern.
- [x] Dialogtests für Gruppierung, Hinzufügen und Entfernen von Schichten, Validierung und vollständige Rückgabe der freien
  Tagesstrukturen ergänzen.
- [x] Einen Monatsplan mit abweichendem Montag, regulärem Sonntag und mehreren Sondertagen manuell anlegen und die erzeugten
  Schichtzeiten kontrollieren.
- [x] `npm test`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich ausführen.

### [x] Erledigt, wenn

- [x] Jeder regelmäßig abweichend geöffnete Wochentag kann bei der Monatsplananlage mit einer eigenen Schichtaufteilung
  konfiguriert werden.
- [x] Eine Wochentagsgruppe muss pro Monat nur einmal bearbeitet werden und erzeugt für jedes reguläre Vorkommen eigene
  datumsgebundene Tagesschichten.
- [x] Feier- und Sondertage besitzen Vorrang und werden weder ausgelassen noch doppelt konfiguriert.
- [x] Tage ohne freie Konfiguration verwenden weiterhin zuverlässig die Wochentags- oder Sonntagsvorlage beziehungsweise
  bleiben geschlossen.
- [x] Alle erzeugten Kernzeiten liegen innerhalb der jeweiligen wirksamen Öffnung und vorhandene Monatspläne bleiben
  unveränderliche Momentaufnahmen.
- [x] Unit-Tests, betroffene Produktionsbuilds, Dokumentation und manuelle Monatsprüfung sind erfolgreich.

## 26.2 Abweichende Tagesvorlagen im Schichtmodell pflegen

### Ziel

Das Schichtmodell enthält neben der allgemeinen Wochentags- und Sonntagsvorlage alle zusätzlichen Tagesvorlagen, die sich aus
den aktuell geöffneten Filialregeln mit dem Modus `Abweichend` ergeben. Dazu gehören regelmäßig abweichende Wochentage sowie
abweichend geöffnete gesetzliche Feiertage und jährlich wiederkehrende Sondertage. Die Vorlagen werden anhand des Wochentags
beziehungsweise der stabilen Sondertag-ID mit der zugehörigen Öffnungsregel verknüpft; konkrete Kalenderdaten werden nicht im
Schichtmodell gespeichert.

`Standard` verwendet weiterhin die allgemeine Wochentags- oder Sonntagsvorlage, `Wie Sonntag` die Sonntagsvorlage und
`Geschlossen` keine Tagesvorlage. Beim Anlegen eines Monatsplans werden daher keine freien Tagesstrukturen mehr abgefragt.
Stattdessen werden sämtliche Tagesschichten aus dem vollständig geprüften Schichtmodell und den wirksamen Öffnungen des Monats
abgeleitet und anschließend als unveränderliche Momentaufnahme gespeichert.

Wird eine Öffnungsregel später auf `Abweichend` umgestellt oder zeitlich verändert, bleiben vorhandene Monatspläne
unverändert. Ein betroffenes Schichtmodell gilt für neue Monatspläne so lange als anpassungsbedürftig, bis die fehlende Vorlage
ergänzt beziehungsweise ihre Schichtgrenzen an die aktuelle Öffnung angepasst wurden.

### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/schichtmodell.ts
- src/app/commons/models/domain/dienstplan-kalendertag.ts
- src/app/commons/utils/dienstplan/dienstplan-kalendertage.ts
- src/app/commons/utils/dienstplan/dienstplan-tagesschichten.ts
- src/app/commons/validators/schichtmodell.validator.ts
- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/
- src/app/components/schichtplan/schichtmodelle-filiale/
- src/app/components/schichtplan/dienstplan-anlegen-dialog/
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/stores/domain/schichtmodell.store.ts
- src/app/stores/domain/dienstplan.store.ts
- zugehörige `.spec.ts`-Dateien
- docs/matrizen/oeffnungszeiten.md
- docs/architektur/components/schichtplan.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/stores/dienstplan-store.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Zu löschen:

- src/app/components/schichtplan/dienstplan-abweichende-tage-dialog/

### [x] Schritt 1: Abweichende Modellvorlagen fachlich und technisch abbilden

- [x] Die allgemeine Wochentags- und Sonntagsvorlage um zusätzliche Vorlagen für geöffnete Wochentagsregeln mit
  `Abweichend` ergänzen.
- [x] Für jeden aktiven, abweichend geöffneten gesetzlichen Feiertag oder jährlichen Sondertag eine eigene Modellvorlage über
  dessen stabile Sondertag-ID abbilden.
- [x] Konkrete Kalenderdaten aus den Modellvorlagen heraushalten; die Zuordnung eines Sondertags zu einem Monatsdatum weiterhin
  über seine Datumsregel auflösen.
- [x] Eindeutige Vorlagenreferenzen festlegen, sodass Wochentage, systemdefinierte Sondertage und benutzerdefinierte jährliche
  Sondertage kollisionsfrei unterschieden werden.
- [x] `Standard`, `Wie Sonntag` und `Geschlossen` weiterhin ohne zusätzliche Modellvorlage behandeln.

### [x] Schritt 2: Modellanlage und Modellbearbeitung erweitern

- [x] Beim Öffnen des Anlegen- oder Bearbeiten-Dialogs die aktuellen Wochenregeln und aktiven Sondertagsdokumente der Filiale
  vollständig bereitstellen.
- [x] Für alle aktuell erforderlichen abweichenden Vorlagen eigene Schichtbereiche mit Bezeichnung, Öffnung, Vorlauf, Nachlauf,
  Schichten und Mehrfachbelegung anzeigen.
- [x] Neue Modelle nur speichern, wenn alle aktuell erforderlichen abweichenden Vorlagen vollständig und gültig sind.
- [x] Bei vorhandenen Modellen neu erforderliche Vorlagen als fehlend anzeigen und erst nach bewusster Bearbeitung speichern;
  keine fachlichen Schichtaufteilungen stillschweigend erzeugen.
- [x] Nicht mehr erforderliche Vorlagen beim Bearbeiten erkennbar behandeln und kontrolliert entfernen, ohne vorhandene
  Monatspläne zu verändern.

### [x] Schritt 3: Vollständigkeit und Gültigkeit gegen Öffnungszeiten prüfen

- [x] Für jedes Schichtmodell dynamisch prüfen, ob alle aktuell erforderlichen Vorlagen vorhanden sind und ihre Kernzeiten
  innerhalb der zugehörigen Öffnung liegen.
- [x] In der Modellübersicht anpassungsbedürftige Modelle erkennbar kennzeichnen und die Bearbeitung direkt anbieten.
- [x] Vor der Monatsplananlage dieselbe fachliche Prüfung erneut ausführen und bei einem unvollständigen oder ungültigen Modell
  die bestehende Meldebox mit einer verständlichen Ursache anzeigen.
- [x] Die Meldung so formulieren, dass sowohl eine fehlende Vorlage als auch nicht mehr passende Schichtgrenzen abgedeckt sind.
- [x] Änderungen an Öffnungszeiten oder Sondertagsmodi nicht rückwirkend auf bereits gespeicherte Monatsmomentaufnahmen
  anwenden.

### [x] Schritt 4: Monatsplan ausschließlich aus Modellvorlagen erzeugen

- [x] Für jeden geöffneten Kalendertag anhand der wirksamen Öffnungsregel die allgemeine oder abweichende Modellvorlage
  bestimmen.
- [x] Abweichende Wochentage und abweichende Feier- oder Sondertage ohne erneute freie Eingabe in konkrete datumsgebundene
  Tagesschichten überführen.
- [x] Den Dialog für abweichende Tage aus der Monatsplananlage entfernen und die Service- sowie Store-Schnittstellen um freie
  Tagesstrukturen bereinigen.
- [x] Plan, erste Entwurfsversion, Kalender-Momentaufnahme und sämtliche Tagesschichten weiterhin erst nach vollständiger
  Validierung atomar anlegen.
- [x] Bestehende Monatspläne und ihre Tagesschichten unverändert lesbar und bearbeitbar halten.

### [x] Schritt 5: Dokumentation an den neuen Modellablauf anpassen

- [x] Fachkonzept und Projektplan auf vollständig wiederverwendbare Modellvorlagen für alle geöffneten Abweichungen umstellen.
- [x] Öffnungszeitenmatrix sowie Komponenten-, Service- und Store-Dokumentation auf die Vorlagenauswahl ohne freien
  Monatsdialog aktualisieren.
- [x] Den umgesetzten Stand im Projektstand ergänzen und die bisherige Monatskonfiguration als abgelöst
  kennzeichnen.

### [x] Tests und Abschluss

- [x] Modelltests für abweichende Wochentage, systemdefinierte Sondertage und benutzerdefinierte jährliche Sondertage ergänzen.
- [x] Fehlende, zeitlich ungültige und nach einer Einstellungsänderung neu erforderliche Vorlagen testen.
- [x] Die Ableitung für `Standard`, `Wie Sonntag`, `Abweichend` und `Geschlossen` sowie die Priorität eines Sondertags vor dem
  Wochentag absichern.
- [x] Component-Tests für vollständige Modellanlage, nachträgliche Anpassung und die Kennzeichnung anpassungsbedürftiger Modelle
  ergänzen.
- [x] Einen Monatsplan ohne zusätzlichen Tagesdialog aus einem vollständigen Modell anlegen und alle erzeugten Schichtzeiten
  manuell kontrollieren.
- [x] `npm test`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich ausführen.
- [x] Fachkonzept, Architektur, Matrix, Projektplan und Projektstand abschließend mit der Implementierung abgleichen.

### [x] Erledigt, wenn

- [x] Ein neues Schichtmodell enthält alle zu den aktuell geöffneten Regeln mit `Abweichend` gehörenden Tagesvorlagen.
- [x] `Standard`, `Wie Sonntag` und `Geschlossen` benötigen weiterhin keine zusätzliche Vorlage.
- [x] Neu hinzugekommene oder zeitlich geänderte Abweichungen machen ein Modell für neue Monatspläne erkennbar
  anpassungsbedürftig.
- [x] Die Monatsplananlage benötigt keine freie Konfiguration abweichender Tage mehr und erzeugt alle Tagesschichten aus dem
  geprüften Modell.
- [x] Vorhandene Monatspläne bleiben von späteren Änderungen an Öffnungszeiten und Schichtmodellen unberührt.
- [x] Unit-Tests, betroffene Produktionsbuilds, Dokumentation und manuelle Monatsprüfung sind erfolgreich.

## 26.3 Schichtmodellverwaltung auf die Seite verlagern

### Ziel

Die Schichtmodelle einer Filiale werden nicht mehr in einer Modellliste mit nachgelagertem Bearbeitungsdialog verwaltet.
Stattdessen wählt der Benutzer das zu bearbeitende Modell über ein `mat-select` im Kopf der Schichtmodellseite aus. Sämtliche
allgemeinen, sonntäglichen und abweichenden Tagesvorlagen des ausgewählten Modells werden unmittelbar darunter in einem
vollständigen Seitenformular angezeigt und bearbeitet.

Die Neuanlage eines Modells erfolgt weiterhin über eine eigene Aktion im Seitenkopf, führt anschließend jedoch direkt in das
neue Seitenformular. Änderungen werden erst durch eine bewusste Speicheraktion übernommen. Ein Modellwechsel, eine Neuanlage
oder das Verlassen der Seite darf ungespeicherte Änderungen nicht unbemerkt verwerfen. Lade-, Leer-, Fehler- und
Schreibzustände bleiben je ausgewählter Filiale nachvollziehbar.

### Betroffene Dateien

Änderungen:

- src/app/app.routes.ts
- src/app/components/schichtplan/schichtmodelle-filiale/
- src/app/pages/schichtplan/schichtmodelle-page/
- src/app/stores/domain/schichtmodell.store.ts
- zugehörige `.spec.ts`-Dateien
- docs/architektur/components/schichtplan.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

Neu hinzuzufügen:

- src/app/components/schichtplan/schichtmodell-formular/
- src/app/guards/schichtmodelle-aenderungen.guard.ts
- src/app/guards/schichtmodelle-aenderungen.guard.spec.ts

Zu löschen:

- src/app/components/schichtplan/schichtmodell-bearbeiten-dialog/

### [x] Schritt 1: Seitenaufbau und Modellauswahl umstellen

- [x] Die vorhandene Modellliste durch ein `mat-select` im Kopf des Filialbereichs ersetzen und das ausgewählte Modell als
      eigenen Auswahlzustand führen.
- [x] Aktive und inaktive Modelle eindeutig auswählbar halten und anpassungsbedürftige Modelle in der Auswahl verständlich
      kennzeichnen.
- [x] Für eine Filiale ohne Modelle einen verständlichen Leerzustand mit direkter Anlageaktion anzeigen.
- [x] Die Aktion `Schichtmodell hinzufügen` im Seitenkopf beibehalten und ein neu angelegtes Modell unmittelbar auswählen.

### [x] Schritt 2: Schichtmodellformular in die Seite übernehmen

- [x] Die Formularlogik des bisherigen Bearbeitungsdialogs in eine wiederverwendbare, nicht routbare
      `SchichtmodellFormular`-Component unter `src/app/components/schichtplan` überführen.
- [x] Bezeichnung, Aktivstatus, allgemeine Wochentagsvorlage, Sonntagsvorlage und sämtliche aktuell erforderlichen
      abweichenden Tagesvorlagen direkt auf der Seite darstellen.
- [x] Hinzufügen, Bearbeiten und Entfernen von Vorlagenschichten einschließlich Vorlauf, Nachlauf, Mehrfachbelegung und
      fachlicher Zeitvalidierung unverändert unterstützen.
- [x] Eine bewusste Speicheraktion unterhalb beziehungsweise in einer dauerhaft erreichbaren Aktionsleiste anbieten und sie
      nur bei einer gültigen fachlichen Änderung aktivieren.
- [x] Während eines Schreibvorgangs das gesamte Modellformular sowie Modellauswahl und weitere datenverändernde Aktionen
      deaktivieren.

### [x] Schritt 3: Neuanlage und ungespeicherte Änderungen absichern

- [x] Die Neuanlage ohne Bearbeitungsdialog in das Seitenformular integrieren und erst beim Speichern dauerhaft anlegen.
- [x] Beim Wechsel des ausgewählten Modells, bei einer weiteren Neuanlage und beim Verlassen der Seite vor dem Verwerfen
      ungespeicherter Änderungen eine verständliche Bestätigung verlangen.
- [x] Nach erfolgreichem Speichern das gespeicherte Modell ausgewählt lassen und Ausgangszustand, Formularstatus sowie
      Schreibzustand vollständig aktualisieren.
- [x] Bei einem Speicherfehler die Eingaben und die Auswahl erhalten, den Schreibzustand beenden und die verständliche
      Fehlermeldung auf der Seite anzeigen.

### [x] Schritt 4: Dialog entfernen und Dokumentation aktualisieren

- [x] Nach vollständiger Übernahme aller Formularfunktionen den `SchichtmodellBearbeitenDialog` einschließlich seiner nicht
      mehr benötigten Dateien und Dialogaufrufe entfernen.
- [x] Die Komponentenarchitektur auf Modellauswahl und direkte Seitenbearbeitung aktualisieren.
- [x] Projektstand und Todo-Dokumentation an den umgesetzten, noch nicht abschließend geprüften Stand anpassen.

### [x] Schritt 5: Template- und Testkorrekturen abschließen

- [x] Die optionale Auswahl in der `[value]`-Bindung des `mat-select` so ausdrücken, dass die strikte Angular-
      Templateprüfung weder einen unnötigen Nullish-Coalescing-Operator noch einen möglicherweise undefinierten Bestand
      meldet.
- [x] Die Formular-Track-Liste stabil ableiten, damit Angular die Formular-Component nur bei einem bewussten Modell- oder
      Zustandswechsel neu erzeugt und keine `NG0956`-Warnung ausgibt.
- [x] Den Test für einen Modellwechsel ohne Änderungen mit einem fachlich vollständigen Modellbestand ausführen und einen
      separaten unvollständigen Bestand für die Anpassungsprüfung verwenden.
- [x] Anschließend den betroffenen Produktionsbuild erneut ausführen und erst nach erfolgreicher Prüfung den Buildabschluss
      markieren.

### [x] Tests und Abschluss

- [x] Component-Tests für Modellauswahl, Leerzustand, Neuanlage, Bearbeitung, Aktivstatus und erfolgreiche Speicherung
      ergänzen beziehungsweise anpassen.
- [x] Modellwechsel, Neuanlage und Navigation mit ungespeicherten Änderungen sowie Verwerfen und Abbrechen gezielt testen.
- [x] Gültigkeits-, Fehler- und Schreibzustände einschließlich deaktivierter Bedienelemente während eines Schreibvorgangs
      absichern.
- [x] Die vollständige Modellverwaltung mit mehreren aktiven und inaktiven Modellen sowie vielen abweichenden Tagesvorlagen
      auf Desktop und kleinem Touch-Viewport manuell prüfen.
- [x] `npm test`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich ausführen.
- [x] Architektur-, Projektstand- und Todo-Dokumentation abschließend mit der Implementierung abgleichen.

### [x] Erledigt, wenn

- [x] Ein Schichtmodell wird über das `mat-select` im Seitenkopf gewählt und vollständig direkt auf der Seite dargestellt.
- [x] Modelle können ohne Bearbeitungsdialog angelegt, geändert und aktiviert oder deaktiviert werden.
- [x] Sämtliche allgemeinen und abweichenden Tagesvorlagen behalten ihre bisherige Bearbeitungs- und Validierungslogik.
- [x] Ungespeicherte Änderungen können weder durch Modellwechsel noch durch Neuanlage oder Navigation unbemerkt verloren gehen.
- [x] Lade-, Leer-, Fehler- und Schreibzustände sind auf der Seite verständlich und verhindern unzulässige Mehrfachaktionen.
- [x] Der bisherige Schichtmodell-Bearbeitungsdialog und seine Aufrufe sind vollständig entfernt.
- [x] Unit-Tests, betroffene Produktionsbuilds, Dokumentation und manuelle UI-Prüfung sind erfolgreich.

## 26.4 Vor- und Nachbereitungszeit je Schichtmodell festlegen

### Ziel

Vorbereitungs- und Nachbereitungszeit werden nicht mehr je Tagesvorlage beziehungsweise Vorlagenschicht gepflegt, sondern
einmal verbindlich für das gesamte Schichtmodell festgelegt. Damit verwenden die allgemeine Wochentagsvorlage, die
Sonntagsvorlage und sämtliche abweichenden Tagesvorlagen eines Modells dieselben Randzeiten.

Das Schichtmodell-Dokument speichert die nicht negativen `vorbereitungsminuten` und `nachbereitungsminuten`. Die
Vorlagenschichten enthalten ausschließlich ihre fachlichen Schichtdaten und keine eigenen Randminuten mehr. Beim Anlegen eines
Monatsplans wird die modellweite Vorbereitungszeit auf die erste konkrete Tagesschicht und die modellweite
Nachbereitungszeit auf die letzte konkrete Tagesschicht des geöffneten Tages übertragen. Besteht eine Tagesstruktur nur aus
einer Schicht, erhält diese beide Werte.

Die erzeugten Tagesschichten speichern die übernommenen Minuten weiterhin als unveränderliche Momentaufnahme. Spätere
Änderungen am Schichtmodell verändern dadurch keine vorhandenen Monatspläne. Eine Migration oder Kompatibilitätslogik für
bereits gespeicherte Schichtmodelle ist nicht erforderlich; vorhandene Modelle werden vor der Umstellung gelöscht und danach
vollständig neu angelegt.

### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/schichtmodell.ts
- src/app/commons/utils/dienstplan/dienstplan-tagesschichten.ts
- src/app/commons/utils/dienstplan/dienstplan-tagesschichten.spec.ts
- src/app/commons/validators/schichtmodell.validator.ts
- src/app/commons/validators/schichtmodell.validator.spec.ts
- src/app/components/schichtplan/schichtmodell-formular/schichtmodell-formular.ts
- src/app/components/schichtplan/schichtmodell-formular/schichtmodell-formular.html
- src/app/components/schichtplan/schichtmodell-formular/schichtmodell-formular.spec.ts
- src/app/components/schichtplan/schichtmodelle-filiale/schichtmodelle-filiale.spec.ts
- src/app/components/schichtplan/dienstplan-anlegen-dialog/dienstplan-anlegen-dialog.spec.ts
- src/app/services/domain/schichtmodell.service.ts
- src/app/services/domain/dienstplan.service.ts
- src/app/services/domain/dienstplan.service.spec.ts
- src/app/stores/domain/dienstplan.store.spec.ts
- docs/architektur/components/schichtplan.md
- docs/architektur/services/dienstplan-service.md
- docs/architektur/services/schichtmodell-service.md
- docs/fachkonzepte/dienst-und-schichtplanung.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md

### [x] Schritt 1: Datenmodell und Validierung auf modellweite Randzeiten umstellen

- [x] `vorbereitungsminuten` und `nachbereitungsminuten` als nicht negative ganzzahlige Werte am Schichtmodell-Dokument
  speichern.
- [x] Vorbereitungs- und Nachbereitungsminuten aus den gespeicherten Vorlagenschichten entfernen.
- [x] Modell-, Mapper- und Validatorlogik so umstellen, dass die Randzeiten genau einmal je Schichtmodell geprüft und
  geschrieben werden.
- [x] Keine Migration, Ableitung oder Kompatibilitätsbehandlung für bestehende Schichtmodelle umsetzen.
- [x] Firestore Rules unverändert auf Pfad- und CRUD-Berechtigungen beschränken; die fachliche Feldvalidierung im
  TypeScript-Code und dessen Tests halten.

### [x] Schritt 2: Schichtmodellformular vereinfachen

- [x] Vorbereitungs- und Nachbereitungszeit einmal im allgemeinen Modellbereich neben Bezeichnung und Aktivstatus erfassen.
- [x] Die beiden Eingaben aus den Köpfen aller Tagesvorlagen entfernen.
- [x] Neuanlage, Bearbeitung, Änderungsvergleich, Zurücksetzen und Schreibsperre um die modellweiten Werte ergänzen.
- [x] Beim Hinzufügen, Entfernen oder Neuverteilen von Vorlagenschichten keine Randminuten mehr zwischen Schichten
  übertragen.

### [x] Schritt 3: Modellweite Werte in die Monatsmomentaufnahme übernehmen

- [x] Bei jedem geöffneten Kalendertag die modellweite Vorbereitungszeit auf die erste erzeugte Tagesschicht übertragen.
- [x] Die modellweite Nachbereitungszeit auf die letzte erzeugte Tagesschicht übertragen; bei genau einer Schicht beide Werte
  auf derselben Tagesschicht speichern.
- [x] Innere Tagesschichten weiterhin ohne Vor- und Nachbereitungsminuten erzeugen.
- [x] Die konkreten Tagesschichten einschließlich der übernommenen Randminuten als unveränderliche Monatsmomentaufnahme
  speichern.
- [x] Spätere Änderungen der Modellwerte nicht auf vorhandene Monatspläne oder Dienstplanversionen anwenden.

### [x] Schritt 4: Bestehende Modelldaten kontrolliert ersetzen und Dokumentation abschließen

- [x] Vorhandene Schichtmodelle vor der manuellen Abnahme kontrolliert aus Firestore löschen.
- [x] Benötigte Modelle anschließend vollständig mit den neuen modellweiten Vor- und Nachbereitungszeiten anlegen.
- [x] Fachkonzept, Architektur, Projektplan und Projektstand abschließend mit der Implementierung abgleichen.

### [x] Tests und Abschluss

- [x] Modell- und Validator-Tests für gültige Randzeiten, negative Werte, Dezimalwerte und fehlende Pflichtwerte ergänzen.
- [x] Formular-Tests für Neuanlage, Bearbeitung, unveränderten Zustand und modellweite Anzeige der beiden Werte ergänzen.
- [x] Die Übernahme auf erste und letzte Tagesschicht bei einer, zwei und mehreren Schichten absichern.
- [x] Prüfen, dass unterschiedliche allgemeine, sonntägliche und abweichende Tagesvorlagen immer dieselben Modellwerte
  übernehmen.
- [x] Prüfen, dass vorhandene Monatsmomentaufnahmen nach einer späteren Modelländerung unverändert bleiben.
- [x] `npm test`, `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich ausführen.
- [x] Die Schichtmodellverwaltung und einen neu angelegten Monatsplan auf Desktop sowie einem kleinen Touch-Viewport manuell
  prüfen.
- [x] Architektur-, Fach-, Projektstand- und Todo-Dokumentation abschließend mit der Implementierung abgleichen.

### [x] Erledigt, wenn

- [x] Jedes Schichtmodell besitzt genau eine Vorbereitungs- und eine Nachbereitungszeit.
- [x] Tagesvorlagen und Vorlagenschichten besitzen keine eigenen Randminuten mehr.
- [x] Erste und letzte konkrete Tagesschicht übernehmen die Modellwerte korrekt; eine einzelne Schicht übernimmt beide Werte.
- [x] Vorhandene Monatspläne bleiben nach einer Änderung des Schichtmodells unverändert.
- [x] Alte Schichtmodelle wurden ohne Migration gelöscht und die benötigten Modelle in der neuen Struktur angelegt.
- [x] Unit-Tests, betroffene Produktionsbuilds, Dokumentation und manuelle Prüfung sind erfolgreich.

## 31. Firmenweite Filialübersicht für Filialkonten bereitstellen

### Ziel

Ein Filialkonto bleibt operativ genau der im Benutzerprofil zugeordneten Filiale zugeordnet, lädt beim Sitzungsstart jedoch die
obersten Filialstammdokumente aller Filialen seiner Firma. Diese read-only Firmenübersicht liegt mit der bestehenden
`networkFirst`-Strategie im persistenten Firestore-Cache von Pur Filiale und stellt in den Mitarbeiterdialogen die IDs und
Anzeigenamen zusätzlicher aktiver Einsatzfilialen bereit. Die eigene Filiale bleibt verpflichtend ausgewählt. Untercollections
und operative Daten fremder Filialen bleiben unzugänglich; Mitarbeiter der anderen Filialen werden nicht pauschal geladen.

### Betroffene Dateien

Änderungen:

- firestore.rules
- rules-tests/firestore.rules.test.mjs
- src/app/services/core/app-daten-init.service.ts
- src/app/services/core/app-daten-init.service.spec.ts
- src/app/stores/app/stammdaten.store.ts
- src/app/stores/app/stammdaten.store.spec.ts
- src/app/pages/mitarbeiter/mitarbeiter-liste-page/mitarbeiter-liste-page.ts
- src/app/pages/mitarbeiter/mitarbeiter-liste-page/mitarbeiter-liste-page.spec.ts
- src/app/components/mitarbeiter/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.ts
- src/app/components/mitarbeiter/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.html
- src/app/components/mitarbeiter/mitarbeiter-anlegen-dialog/mitarbeiter-anlegen-dialog.spec.ts
- src/app/components/mitarbeiter/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.ts
- src/app/components/mitarbeiter/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.html
- src/app/components/mitarbeiter/mitarbeiter-bearbeiten-dialog/mitarbeiter-bearbeiten-dialog.spec.ts
- docs/matrizen/berechtigungen.md
- docs/matrizen/datenladen.md
- docs/matrizen/cache-strategien.md
- docs/projekt-plan.md
- docs/projekt-stand.md
- docs/todo_naechste.md
- docs/todo_erledigt.md

### [x] Schritt 1: Firmenweiten Filial-Lesezugriff absichern

- [x] Die Firestore Rules so erweitern, dass ein aktives Filialkonto die obersten Filialstammdokumente der zugeordneten Firma
  lesen kann.
- [x] Einstellungen, Schichtmodelle, Dienstpläne und alle anderen Untercollections fremder Filialen weiterhin sperren.
- [x] Rules-Tests für erlaubte Firmenfilialen sowie Filialen fremder Firmen und fremde Untercollections ergänzen.

### [x] Schritt 2: Filialübersicht beim Sitzungsstart laden

- [x] Beim Filial-Sitzungsstart alle obersten Filialstammdokumente der eigenen Firma mit `networkFirst` laden und im
  Stammdatenbestand halten.
- [x] Bei einem erfolgreichen Online-Start die vollständige Filialübersicht im persistenten Firestore-Cache aktualisieren und
  bei einem technischen Serverfehler auf den vorhandenen Cachebestand zurückfallen.
- [x] Den operativen App-Kontext und die ausgewählte Filiale unverändert auf die Profilzuordnung begrenzen.
- [x] Mitarbeiter und Feature-Daten weiterhin ausschließlich im bisher erlaubten Filialkontext laden.
- [x] Lade-, Cache-, Fehler- und Resetverhalten durch Service- und Store-Tests absichern.

### [x] Schritt 3: Zusätzliche Einsatzfilialen bei der Mitarbeiteranlage und -bearbeitung anbieten

- [x] Den Mitarbeiterdialogen die aktiven Filialen der eigenen Firma mit ID und Anzeigename bereitstellen.
- [x] Die eigene Filiale vorauswählen, verpflichtend beibehalten und weitere aktive Filialen optional auswählbar machen.
- [x] Fremde Filialzuordnungen bei späterer Bearbeitung durch ein Filialkonto unverändert erhalten.
- [x] Rollenabhängige Dialog- und Seitentests für Master, Office und Filiale ergänzen.

### [x] Tests und Abschluss

- [x] `npm test` mit 962 von 962 Unit-Tests und `npm run test:rules` mit 63 von 63 Firestore-Emulator-Tests erfolgreich
  ausgeführt.
- [x] `npm run build:master`, `npm run build:office` und `npm run build:filiale` erfolgreich ausgeführt.
- [x] Mit einem realen Filialkonto geprüft, dass die Firmenfilialen nach erfolgreichem Online-Start offline in den
  Mitarbeiterdialogen verfügbar sind, ohne fremde operative Filialdaten zu öffnen.
- [x] Mit einem bereits vorhandenen Cache geprüft, dass ein Online-Start die vollständige Filialübersicht mit `networkFirst`
  aktualisiert.
- [x] Die aktualisierten Firestore Rules erfolgreich im Projekt `pur-system` veröffentlicht.
- [x] Den umgesetzten und geprüften Stand in `docs/projekt-stand.md` dokumentiert und das abgeschlossene Todo verschoben.

### [x] Erledigt, wenn

- [x] Ein Filialkonto kann alle obersten Filialstammdokumente seiner Firma lesen, aber keine fremden Filial-Untercollections.
- [x] Der Sitzungsstart lädt die firmenweite Filialübersicht und hält sie im persistenten Cache, ohne den eigenen operativen
  Filialkontext zu erweitern.
- [x] Ein Online-Start aktualisiert die vollständige Filialübersicht mit `networkFirst`; ein technischer Serverfehler verwendet
  den zuvor vollständig aufgebauten Cachebestand.
- [x] Bei der Mitarbeiteranlage und -bearbeitung ist die eigene Filiale verpflichtend; weitere aktive Firmenfilialen sind,
  sofern vorhanden, optional auswählbar.
- [x] Mitarbeiter-, Dienstplan- und andere Feature-Daten fremder Filialen bleiben außerhalb des geladenen und erlaubten
  Datenraums.
- [x] Rules-Tests, Unit-Tests, betroffene Produktionsbuilds, Offline-Prüfung und Dokumentation sind erfolgreich.

## 32. Fachmodulfreigaben für Benutzer einführen

### Ziel

Benutzer erhalten rollenabhängig Fachmodule statt einzeln zugewiesener App-Bereiche. Navigation und erreichbare Funktionen
werden daraus abgeleitet; Datenzuordnung und CRUD-Rechte bleiben gesondert geregelt. Die Functions und Rules sind veröffentlicht;
die App-Version ist noch nicht veröffentlicht.

### Betroffene Dateien

Änderungen:

- src/app/commons/models/domain/benutzer.ts
- src/app/commons/utils/benutzer/
- src/app/commons/utils/navigation/ und src/app/commons/utils/mitarbeiter/
- src/app/components/system/benutzer/benutzer-anlage/
- src/app/components/system/benutzer/benutzer-verwaltung/benutzer-bearbeiten-dialog/
- src/app/components/app-shell/app-sidenav/
- src/app/guards/ und src/app/app.routes.ts
- src/app/services/domain/benutzer.service.ts und zugehörige Tests
- src/app/services/firebase/benutzer-verwaltung.service.ts und zugehörige Tests
- src/app/stores/app/benutzer.store.ts und src/app/stores/domain/benutzer-verwaltung.store.ts sowie zugehörige Tests
- functions/src/create-benutzer.ts, functions/src/update-benutzer-profil.ts, functions/src/index.ts und zugehörige Tests
- firestore.rules und rules-tests/firestore.rules.test.mjs
- docs/matrizen/berechtigungen.md, docs/system-grundlagen.md, docs/projekt-plan.md und docs/projekt-stand.md

Neu hinzuzufügen:

- src/app/commons/utils/benutzer/fachmodule.ts und zugehörige Tests
- functions/src/fachmodule.ts und zugehörige Tests

Die Fachmoduldateien wurden im Feature-Branch ergänzt.

### [x] Schritt 1: Ausgangslage und Fachregeln klären

- [x] Bereits vorgenommene Änderungen und verbleibende Compilerfehler prüfen und den Zwischenstand konsistent weiterführen.
- [x] Mitarbeiter erhalten mit Personalplanung ausschließlich die Dienstplanansicht; weitere Funktionen bleiben gesperrt.
- [x] Alle sechs Fachmodule sind auswählbar; für noch nicht umgesetzte Module werden keine leeren Navigationsgruppen angelegt.
- [x] Master automatisch alle sechs Module zuweisen; Office und Filiale erhalten mit Personalplanung Dienstplan, Mitarbeiter
      und Einstellungen. Gemeinsam benötigte Bereiche bleiben bei mindestens einer entsprechenden Freigabe erreichbar.
- [x] Bestehende Profile ohne `erlaubteFachmodule` in der Benutzerverwaltung mit leerer Auswahl öffnen und beim Speichern
      ergänzen; Master erhalten automatisch alle sechs Module.
- [x] Keine Kompatibilität mit der veröffentlichten Anwendung vorsehen; `erlaubteBereiche` im neuen Modell nicht mehr auswerten.

### [x] Schritt 2: Berechtigungsmatrix und Benutzerverwaltung ausrichten

- [x] Rollenabhängige Modulfreigaben und Ableitung der App-Bereiche in der Berechtigungsmatrix verbindlich festlegen.
- [x] Die Ausnahme für Filialeinstellungen und den Mitarbeiterzugriff ausdrücklich festlegen, bevor Rules angepasst werden.
- [x] Profilmodell, Anlage und Bearbeitung auf `erlaubteFachmodule` ausrichten und Masterauswahl gegen Abwahl schützen.
- [x] Checkboxen, Rollenwechsel, Schreibzustände und Erhalt vorhandener Eingaben fachlich prüfen.

### [x] Schritt 3: Navigation, Functions und Rules umstellen

- [x] Sidebar, Guards und fachliche Zugriffsprüfungen auf eine gemeinsame rollenabhängige Ableitung ausrichten.
- [x] Functions validieren und speichern die Modulfreigaben rollenabhängig und stellen Masterfreigaben sicher.
- [x] Firestore Rules gemäß aktualisierter Matrix anpassen; Datenzuordnungen und CRUD-Rechte bleiben wirksam.
- [x] Profile ohne Fachmodulfeld sicher behandeln und die Ergänzung über die Benutzerbearbeitung ermöglichen.

### [x] Tests und Abschluss

- [x] Bestehende Tests und Testprofile fachlich auf Fachmodule umstellen; Rollen, Freigabe und Entzug, Navigation und
      Fehlerfälle gezielt prüfen.
- [x] Functions- und Rules-Tests für erlaubte und verbotene Zugriffe einschließlich Filialeinstellungen ergänzen.
- [x] `npm test`, `npm run test:functions` und `npm run test:rules` erfolgreich ausführen.
- [x] `npm run build:master`, `npm run build:office`, `npm run build:filiale` und `npm run build:mitarbeiter` erfolgreich ausführen.
- [x] Anlage, Bearbeitung und Navigation mit Master-, Office- und Filialkonten sowie den beschlossenen Mitarbeiterrechten prüfen.
- [x] Dokumentation und Projektstand aktualisieren; Functions und Rules veröffentlicht, App-Veröffentlichung noch offen.

### [x] Erledigt, wenn

- [x] Fachmodule werden rollenabhängig gespeichert und steuern die vereinbarten erreichbaren Funktionen.
- [x] Datenzugriffe entsprechen der Berechtigungsmatrix; bestehende Profile können in der Benutzerverwaltung ergänzt werden.
- [x] Tests, Builds und manuelle Rollenprüfung sind erfolgreich und der Übergang ist dokumentiert.
