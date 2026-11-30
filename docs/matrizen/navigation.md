<!-- pur-system/docs/matrizen/navigation.md -->

# Matrix: Navigation

Diese Matrix beschreibt das geplante Zielbild der Sidebar. Sie ordnet Navigationsgruppen, Fachmodule und Seiten zu und hält
deren Sichtbarkeit je Auth-Rolle fest. Die dargestellte Struktur ist noch nicht vollständig umgesetzt. Den aktuellen Stand
beschreibt der [Projektstand](../projekt-stand.md).

## Legende

| Wert    | Bedeutung                                                                          |
| ------- | ---------------------------------------------------------------------------------- |
| `ja`    | Der Eintrag ist bei freigegebenem Fachmodul für die Rolle sichtbar und erreichbar. |
| `nein`  | Der Eintrag ist für die Rolle nicht sichtbar und nicht erreichbar.                 |
| `offen` | Die Freigabe ist noch nicht festgelegt.                                            |

Das jeweilige Fachmodul muss für jede Rolle im Benutzerprofil freigegeben sein. Dashboard und System bleiben für aktive
Master unabhängig davon erreichbar. Eine Navigationsgruppe erscheint, sobald mindestens ein zugehöriger Eintrag für den
Benutzer sichtbar ist. In der aktuell flachen Navigation der Mitarbeiter-App wird der Dienstplan direkt angezeigt und nicht
innerhalb der Gruppe Personal.

## Personal

| Navigationsgruppe | Fachmodul       | Bereich / Seite | `master` | `office` | `filiale` | `mitarbeiter` |
| ----------------- | --------------- | --------------- | -------- | -------- | --------- | ------------- |
| Personal          | Personalplanung | Dienstplan      | ja       | ja       | ja        | ja            |
| Personal          | Personalplanung | Dienstplanung   | ja       | ja       | nein      | nein          |
| Personal          | Zeiterfassung   | Anmelden        | nein     | nein     | ja        | nein          |
| Personal          | Zeiterfassung   | Stundenzettel   | ja       | ja       | ja        | nein          |

## Filialkasse

| Navigationsgruppe | Fachmodul   | Bereich / Seite  | `master` | `office` | `filiale` | `mitarbeiter` |
| ----------------- | ----------- | ---------------- | -------- | -------- | --------- | ------------- |
| Filialkasse       | Filialkasse | Belegerfassung   | offen    | offen    | offen     | offen         |
| Filialkasse       | Filialkasse | Kassenabrechnung | offen    | offen    | offen     | offen         |

## Geräte

| Navigationsgruppe | Fachmodul   | Bereich / Seite  | `master` | `office` | `filiale` | `mitarbeiter` |
| ----------------- | ----------- | ---------------- | -------- | -------- | --------- | ------------- |
| Geräte            | Gerätedaten | Geräteumsätze    | offen    | offen    | offen     | offen         |
| Geräte            | Gerätedaten | Gerätekassierung | offen    | offen    | offen     | offen         |
| Geräte            | Gerätedaten | Gerätekassen     | offen    | offen    | offen     | offen         |

## Spielerschutz

| Navigationsgruppe | Fachmodul           | Bereich / Seite  | `master` | `office` | `filiale` | `mitarbeiter` |
| ----------------- | ------------------- | ---------------- | -------- | -------- | --------- | ------------- |
| Spielerschutz     | Sozialkonzept       | noch festzulegen | offen    | offen    | offen     | offen         |
| Spielerschutz     | OASIS-Spielersperre | noch festzulegen | offen    | offen    | offen     | offen         |

## Stammdaten

| Navigationsgruppe | Fachmodul       | Bereich / Seite | `master` | `office` | `filiale` | `mitarbeiter` |
| ----------------- | --------------- | --------------- | -------- | -------- | --------- | ------------- |
| Stammdaten        | Personalplanung | Mitarbeiter     | ja       | ja       | ja        | nein          |
| Stammdaten        | Zeiterfassung   | Mitarbeiter     | offen    | offen    | offen     | offen         |

## Einstellungen

| Navigationsgruppe | Fachmodul       | Bereich / Seite | `master` | `office` | `filiale` | `mitarbeiter` |
| ----------------- | --------------- | --------------- | -------- | -------- | --------- | ------------- |
| Einstellungen     | Personalplanung | Öffnungszeiten  | ja       | ja       | ja        | nein          |
| Einstellungen     | Personalplanung | Schichtmodelle  | ja       | ja       | nein      | nein          |

## Hinweise

Die Seiten für Filialkasse und Geräte sind Beispiele für die langfristige Planung; ihre Namen, Funktionen und Rollenfreigaben
sind noch nicht festgelegt oder umgesetzt. Für Spielerschutz sind Seiten und Rollenfreigaben ebenfalls noch festzulegen.

Für Mitarbeiter unter Stammdaten benötigen Office und Filiale zusätzlich eine passende Datenzuordnung mit mindestens einer
erlaubten Filiale; für Filialkonten muss genau eine Filiale zugeordnet sein.

„Anmelden“ und „Stundenzettel“ werden im erkennbaren Kontext der Zeiterfassung angeboten. Personalplanung benötigt für Office
und Filiale zusätzlich die Mitarbeiterliste unter Stammdaten und die passenden Einstellungen. Zeiterfassung benötigt ebenfalls
die Mitarbeiterliste; der genaue Umfang ist offen.
Gemeinsam benötigte Gruppen erscheinen nur einmal. Fachliche Abläufe und offene Entscheidungen stehen im
[Projektplan](../projekt-plan.md#projektstruktur-und-navigation).

## Abgrenzung der Datenrechte

Die Matrix legt die Sichtbarkeit und Erreichbarkeit der Navigation fest. Welche Firestore-Daten eine Rolle lesen, anlegen,
ändern oder löschen darf, steht verbindlich in der [Berechtigungsmatrix](./berechtigungen.md). Die Fachmodulfreigabe ersetzt
keine dort geforderten Datenzuordnungen oder CRUD-Rechte.
