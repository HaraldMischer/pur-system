<!-- pur-system/docs/matrizen/berechtigungen.md -->

# Matrix: Berechtigungen

Diese Matrix bestimmt verbindlich, welche Zugriffe und CRUD-Aktionen für jede Auth-Rolle auf jedem Firestore-Datenpfad erlaubt
oder verboten sind. Ein Zugriff ist nur erlaubt, wenn zusätzlich ein aktives Benutzerprofil und die erforderliche
Datenzuordnung vorliegen; ausdrücklich dokumentierte Ausnahmen bleiben vorbehalten. Sie enthält außerdem
App-Bereichsfreigaben. Globale Sicherheitsgrundsätze stehen in den [Projektregeln](../projekt-regeln.md), Rollen und Identitäten
in den [Systemgrundlagen](../system-grundlagen.md). Das
[Fachkonzept Dienst- und Schichtplanung](../fachkonzepte/dienst-und-schichtplanung.md) beschreibt die fachlichen Abläufe; der
[Projektstand](../projekt-stand.md) dokumentiert ausschließlich deren aktuellen Umsetzungs-, Prüf- und Deploymentstand.

## 1. Collection-Matrix

### Legende

Die Collection-Matrix zeigt, welche Aktionen eine Benutzerrolle grundsätzlich auf einer Firestore-Collection ausführen darf.

| Wert | Bedeutung            |
| ---- | -------------------- |
| `R`  | Dokumente lesen      |
| `C`  | Dokumente anlegen    |
| `U`  | Dokumente bearbeiten |
| `D`  | Dokumente löschen    |
| `–`  | kein Zugriff         |

### Matrix

Die Pfadkürzel bauen aufeinander auf:

- `{firmaPfad}` = `unternehmer/{unternehmerId}/firma/{firmaId}`
- `{filialPfad}` = `{firmaPfad}/filiale/{filialId}`

| Collection                                                                | `master` | `office` | `filiale` | `mitarbeiter` | Legacy-Konto |
| ------------------------------------------------------------------------- | -------- | -------- | --------- | ------------- | ------------ |
| `benutzerprofil/{uid}`                                                    | R/C/U/D  | R        | R         | R             | –            |
| `benutzerprofil/{uid}/{subcollection}/{document=**}`                      | R/C/U/D  | –        | –         | –             | –            |
| `unternehmer/{unternehmerId}`                                             | R/C/U/D  | R        | R         | R             | –            |
| `{firmaPfad}`                                                             | R/C/U/D  | R        | R         | R             | –            |
| `{firmaPfad}/mitarbeiter/{mitarbeiterId}`                                 | R/C/U/D  | R/C/U    | R/C/U     | R             | –            |
| `{firmaPfad}/mitarbeiterbelegung/{mitarbeiterIdDatum}`                    | R/C/U/D  | R/C/U/D  | R/C/U/D   | –             | –            |
| `{filialPfad}`                                                            | R/C/U/D  | R        | R         | R             | –            |
| `{filialPfad}/einstellung/{dokumentId}`                                   | R/C/U    | R/C/U    | R/C/U     | –             | –            |
| `{filialPfad}/einstellung/oeffnungszeiten/sondertag/{sondertagId}`        | R/C/U/D  | R/C/U/D  | R/C/U/D   | –             | –            |
| `{filialPfad}/schichtmodell/{modellId}`                                   | R/C/U    | R/C/U    | R/C/U     | –             | –            |
| `{filialPfad}/schichtmodell/{modellId}/tagesvorlagenschicht/{id}`         | R/C/U/D  | R/C/U/D  | R/C/U/D   | –             | –            |
| `{filialPfad}/dienstplan/{monat}`                                         | R/C/U/D  | R/C/U/D  | R/C/U/D   | R             | –            |
| `{filialPfad}/dienstplan/{monat}/tagesschicht/{tagesschichtId}`           | R/C/D    | R/C/D    | R/C/D     | R             | –            |
| `{filialPfad}/dienstplan/{monat}/version/{versionId}`                     | R/C/U/D  | R/C/U/D  | R/C/U/D   | R             | –            |
| `{filialPfad}/dienstplan/{monat}/version/{versionId}/schicht/{schichtId}` | R/C/U/D  | R/C/U/D  | R/C/U/D   | R             | –            |
| `systemMigrationen/{purCustomerId}`                                       | R/C/U    | –        | –         | –             | –            |
| `systemMigrationen/{purCustomerId}/datenbereiche/{datenbereichId}`        | R/C/U    | –        | –         | –             | –            |
| `purCustomers/{document=**}`                                              | R        | –        | –         | –             | R/C/U/D      |
| `purUser/{document=**}`                                                   | –        | –        | –         | –             | R/C/U/D      |

### Zusatzbedingungen

#### Übergreifende Grundregel

Bei jedem Datenzugriff gelten grundsätzlich diese vier Prüfungen:

1. Das Benutzerprofil ist aktiv.
2. Die Benutzerrolle ist für den Datenpfad berechtigt.
3. Der Datenpfad liegt innerhalb der im Benutzerprofil hinterlegten `zugriffe`.
4. Die Collection-Matrix erlaubt der Benutzerrolle die konkrete CRUD-Aktion.

Was nicht in der Collection-Matrix erlaubt ist, bleibt gesperrt.

Fachmodule, technische Funktionsbereiche, Navigationsgruppen und Menüeinträge strukturieren Produkt und Oberfläche. Sie
verleihen keine Datenrechte. Auch ein für eine Rolle freigegebenes Fachmodul erlaubt einen Firestore-Zugriff nur, wenn die vier
Prüfungen dieser Grundregel erfüllt sind.

#### Fachliche Validierung

Die Firestore Rules prüfen keine Feldinhalte, Dokument-IDs, Referenzen oder Statuswechsel. Diese fachlichen Prüfungen übernimmt
der TypeScript-Code.

#### Technische Durchsetzung

- Greift das Frontend direkt auf Firestore zu, erzwingen die Firestore Rules die vier Prüfungen.
- Greift eine Cloud Function auf Firestore zu, werden die Firestore Rules technisch umgangen. Deshalb muss die Cloud Function die
  erforderlichen Berechtigungen selbst prüfen.
- Ausnahmen von den vier Grundprüfungen werden in den folgenden Bereichen ausdrücklich beschrieben.

#### Benutzerprofile und Zugang

- Das eigene Profil bleibt als ausdrückliche Ausnahme auch bei inaktivem Profil lesbar.
- Benutzerprofile werden durch Cloud Functions angelegt, bearbeitet und gelöscht. Clientseitig sind sie nur lesbar.

#### System und Unternehmensstruktur

- `master` ist als ausdrückliche Ausnahme nicht durch `zugriffe` begrenzt.
- Strukturdatensätze werden nur durch die Cloud Function rekursiv gelöscht; vorhandene Referenzen verhindern das Löschen.
- Firmen- und Filialstammdaten dürfen ausschließlich von `master` angelegt oder bearbeitet werden. Für `office`, `filiale` und
  `mitarbeiter` sind diese Dokumente rein lesbar.
- `filiale` ist genau einem Unternehmer, einer Firma und einer Filiale zugeordnet.
- Als ausdrückliche Ausnahme von der konkreten Filialzuordnung darf `filiale` die obersten Filialstammdokumente aller Filialen
  der zugeordneten Firma lesen. Dieses firmenweite Leserecht gilt nicht für Einstellungen, Schichtmodelle, Dienstpläne oder
  andere Untercollections fremder Filialen.

#### Mitarbeiter

- `office` und `filiale` besitzen innerhalb zugewiesener Firmen die in der Matrix aufgeführten Rechte. Das Filial-Frontend lädt
  und bearbeitet über `filialIds` ausschließlich Mitarbeiter der eigenen Filiale; Feldinhalte und Filialzuordnungen validiert
  der TypeScript-Code.
- Bei der Anlage eines Mitarbeiters durch `filiale` bleibt die eigene Filiale verpflichtend zugeordnet. Zusätzlich dürfen
  weitere aktive Filialen derselben Firma als vorgesehene Einsatzfilialen ausgewählt werden. Bestehende Zuordnungen zu anderen
  Filialen darf ein Filialkonto nicht entfernen.
- Der Aktivstatus eines fachlichen Mitarbeiters schränkt diese Lese- und Bearbeitungsrechte nicht ein. `aktiv: false` beschreibt
  einen inaktiven Beschäftigungsstatus; berechtigte Rollen können den Mitarbeiter später wieder aktivieren.
- Die betrieblichen Mitarbeiterrollen `filialkasse`, `servicekraft`, `administrator`, `kassierer`, `techniker` und
  `dienstplaner` werden als Array `rollen` gespeichert. Sie beschreiben Tätigkeiten und gewähren unabhängig von `TUserRole`
  keine eigenen Firestore-Datenrechte.
- Nur Master dürfen Dubletten zusammenführen. Dabei wird das nicht mit einem Benutzerkonto verknüpfte Duplikat physisch
  gelöscht; eine eigenständige Löschaktion wird in der Mitarbeiteroberfläche nicht angeboten.
- Mit einem Benutzerkonto verknüpfte Mitarbeiter dürfen weder gelöscht noch zusammengeführt werden.

#### Einstellungen

- Fachmodulfreigaben beeinflussen grundsätzlich keine Datenrechte. Filialeinstellungen bilden eine ausdrückliche Ausnahme:
  Office- und Filialkonten benötigen zusätzlich das Fachmodul `personalplanung`; Masterkonten bleiben rollenbedingt berechtigt.

#### Schichtplan

- `dienstplaner` ist für die spätere clientseitige Bedienbegrenzung im Filial-Frontend vorgesehen. Der dafür erforderliche
  betriebliche Sitzungszustand ist noch nicht umgesetzt; aktuell verwenden Filialkonten ausschließlich die veröffentlichte
  Dienstplanansicht. Die laut Matrix vorhandenen Pfad- und CRUD-Rechte der Auth-Rolle `filiale` bleiben davon unberührt.
- Der firmenweite Belegungsindex ist für `office` und `filiale` mit einem Zugriff auf die Firma les- und schreibbar. Er dient
  ausschließlich dazu, filialübergreifende Mitarbeiterschichten innerhalb eines berechtigten Dienstplan-Schreibvorgangs
  konsistent zu prüfen und zu aktualisieren. Mitarbeiterzugänge erhalten keinen direkten Zugriff auf den Index.
- Die fachliche Steuerung von Entwürfen, Veröffentlichungen, Archivierungen, Revisionen, Referenzen und Löschvorgängen erfolgt
  ausschließlich im TypeScript-Code. Die Rules prüfen dafür keine Felder oder Zustandswechsel.
- `mitarbeiter` liest entsprechend der Matrix alle Dienstplanpfade einer zugeordneten Filiale und erhält keine Schreibrechte.
  Weil Mitarbeiterprofile keine direkten Filialzugriffe enthalten, wird die Filialzuordnung als ausdrückliche Ausnahme über den
  aktiven verknüpften Mitarbeiter und dessen `filialIds` bestimmt. Welche Planstände die Oberfläche lädt und anzeigt, steuert
  das Frontend.
- Schichtmodelle selbst besitzen gemäß Matrix kein Löschrecht. Tagesschicht-Momentaufnahmen eines Dienstplans besitzen
  kein Aktualisierungsrecht. Diese Einschränkungen sind Pfad-/CRUD-Rechte und keine fachliche Feldvalidierung.

#### Datenmigration und Legacy-Konten

- `master` liest `purCustomers` und dessen Untercollections ausschließlich für die Datenmigration; Schreibzugriffe bleiben
  gesperrt.
- Legacy-Konten sind als ausdrückliche Ausnahme authentifizierte Konten ohne `benutzerprofil` und greifen ausschließlich auf
  `purCustomers` und `purUser` einschließlich ihrer Untercollections zu.

## 2. Fachmodule und App-Bereiche

Die folgenden Regeln beschreiben das verbindliche Zielbild der laufenden Umstellung. Der aktuelle Umsetzungsstand steht im
[Projektstand](../projekt-stand.md). Das Benutzerprofil speichert Fachmodule in `erlaubteFachmodule`; die erreichbaren
App-Bereiche und Funktionen werden aus Fachmodulen und Auth-Rolle abgeleitet.

### Fachmodulfreigabe

Die sechs Fachmodule `personalplanung`, `zeiterfassung`, `filialkasse`, `geraetedaten`, `sozialkonzept` und `oasis` sind bei
der Benutzeranlage und -bearbeitung für alle Rollen auswählbar; auch Master können Fachmodule abwählen.
Noch nicht umgesetzte Fachmodule erzeugen keine leeren Navigationsgruppen; ihre konkreten Funktionen und Rollenrechte werden
vor ihrer Umsetzung festgelegt.

Bestehende Profile ohne `erlaubteFachmodule` können in der Benutzerverwaltung mit leerer Auswahl geöffnet und durch Speichern
ergänzt werden. Das frühere Feld `erlaubteBereiche` wird im neuen Modell nicht mehr ausgewertet; Kompatibilität mit der
veröffentlichten Anwendung ist nicht erforderlich.

Eine bestehende Freigabe `technikerkasse` wird beim Laden als `geraetedaten` behandelt und bei der nächsten Profiländerung
unter diesem Schlüssel gespeichert. Eine automatische Änderung bestehender Firestore-Dokumente findet nicht statt.

### Ableitung der Funktionen

| Rolle | Freigabe | Erreichbare Funktionen |
| --- | --- | --- |
| `master` | `personalplanung` | Dienstplan, Mitarbeiter und Einstellungen; System unabhängig von Fachmodulen |
| `office` | `personalplanung` | Dienstplan, Mitarbeiter und Einstellungen |
| `filiale` | `personalplanung` | Dienstplan, Mitarbeiter und Einstellungen gemäß den für Filiale verfügbaren Funktionen |
| `mitarbeiter` | `personalplanung` | ausschließlich Dienstplanansicht; keine Planung, Mitarbeiterverwaltung oder Einstellungen |

Dashboard und persönliche Kontofunktionen bleiben unabhängig von einer Fachmodulauswahl erreichbar. Der Systembereich bleibt
aktiven Mastern ebenfalls unabhängig davon zugänglich. Benötigen mehrere
freigegebene Fachmodule denselben Bereich, bleibt dieser erreichbar, solange mindestens eines dieser Module freigegeben ist.
Für Mitarbeiterverwaltung benötigen Office und Filiale zusätzlich mindestens einen gültigen Firmen- und Filialzugriff.
Die Sichtbarkeit einer Funktion ersetzt keine Datenberechtigung. Die Collection-Matrix und ihre Zusatzbedingungen gelten
weiterhin; insbesondere benötigen Office und Filiale für Filialeinstellungen zusätzlich `personalplanung`.
