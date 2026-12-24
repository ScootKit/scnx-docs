---
title: "Admin-Tools-Modul: Befehle und temporäre Rollen"
sidebar_label: "Admin-Tools"
description: "Befehle des Admin-Tools-Moduls zum Verschieben von Kanälen und Rollen, zum Emoji-Import und für temporäre Rollen, dazu nötige Berechtigungen und Fehlerbehebung."
---

# Admin-Tools

Einfache Werkzeuge für Administratoren - verschiebe Kanäle und Rollen mit Befehlen oder kopiere ein Emoji von einem anderem zu deinem Server.

<ModuleOverview moduleName="admin-tools" />

## Wofür ist das gut? {#use-case}

Du vergibst für ein paar Tage eine Rolle wie `Probe-Mod` oder `Event-Zugang` und willst nicht ans Entfernen denken müssen. Oder Spambots klicken im Onboarding jede Rolle an, und du willst ihnen eine Fallen-Rolle stellen.

## Funktionen {#features}

- Verschiebe Kanäle und Rollen mit Befehlen
- Setze die Kategorie eines Kanals mit Befehlen
- Importiere Emojis von anderen Servern in deinen Server
- Weise Nutzern temporäre Rollen zu, die nach einer bestimmten Dauer automatisch hinzugefügt oder entfernt werden.
- Konfiguriere "Immer-temporäre" Rollen, die automatisch nach einer festgelegten Dauer entfernt werden, wann immer sie einem Nutzer zugewiesen werden.
- Lege "Rollen-Bans" fest: Rollen, die ein Mitglied beim Erhalten automatisch bannen. Mitglieder mit "Rollen verwalten" sind ausgenommen.

## Einrichtung {#setup}

1. Standardmäßig können nur Mitglieder mit der Berechtigung "Administrator" `/admin` und `/roles` nutzen, `/stealemote`
   nur Mitglieder, die Ausdrücke verwalten dürfen. Ändern kannst du das in den
   [Befehlsberechtigungen](/docs/custom-bot/slash-commands) deines Servers.
2. Stelle sicher, dass dein Bot folgende Berechtigungen auf deinem Server hat:
   - Um Emojis von anderen Servern zu importieren (`/stealemote`): "Ausdrücke erstellen"
   - Um Kanäle zu verändern (alle `/admin`-Befehle): "Kanäle verwalten"
   - Um Rollen zuzuweisen oder zu entfernen (`/roles`-Befehle): "Rollen verwalten" (die Rolle des Bots muss über den Zielrollen stehen)
   - Um Mitglieder per Rollen-Ban zu bannen: "Mitglieder bannen"

## Nutzung {#usage}

- Um ein Emoji von einem anderem Server zu importieren, nutze [`/stealemote`](#commands).
- Um die Position eines Kanals zu sehen oder zu verändern, nutze [`/admin movechannel`](#commands).
- Um eine Rolle zu verschieben, nutze [`/admin moverole`](#commands).
- Um die Kategorie eines Kanals zu ändern, nutze [`/admin setcategory`](#commands).

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                        | Beschreibung                                                                                                                             |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `/admin movechannel channel:<Kanal>`                          | Zeigt die API-Position des angegebenen Kanals.                                                                                           |
| `/admin movechannel channel:<Kanal> new-position:<Zahl>`      | Verschiebt den angegebenen Kanal zu der angegebenen API-Position.                                                                        |
| `/admin moverole role:<Rolle>`                                | Zeigt die API-Position der angegebenen Rolle.                                                                                            |
| `/admin moverole role:<Rolle> new-position:<Zahl>`            | Verschiebt die angegebene Rolle zu der angegebenen API-Position.                                                                         |
| `/admin setcategory channel:<Kanal> category:<Kategorie>`     | Aktualisiert die Kategorie des angegebenen Kanals zu der angegebenen Kategorie.                                                          |
| `/stealemote emote:<Emoji>`                                   | Kopiert ein Emoji von einem anderem Server zu deinem Server.                                                                             |
| `/roles give user:<Nutzer> role:<Rolle> [duration:<Dauer>]`   | Weist einem Nutzer eine Rolle zu. Optional kann eine Dauer angegeben werden, nach der die Rolle automatisch entfernt wird.               |
| `/roles remove user:<Nutzer> role:<Rolle> [duration:<Dauer>]` | Entfernt eine Rolle von einem Nutzer. Optional kann eine Dauer angegeben werden, nach der die Rolle automatisch wieder hinzugefügt wird. |
| `/roles status user:<Nutzer>`                                 | Zeigt alle ausstehenden temporären Rollenänderungen für einen Nutzer an.                                                                 |

Mit `/roles` kannst du nur Rollen verwalten, die unter deiner höchsten Rolle und unter der höchsten Rolle des Bots liegen.
Für den Server-Eigentümer zählt nur die Rolle des Bots. Eine Dauer muss mindestens 20 Sekunden lang sein, siehe
[Dauer-Format](/docs/custom-bot/additional-features#durations).

## Konfiguration {#configuration}

### Immer-temporäre Rollen {#always-temporary-roles}

Diese Konfiguration ermöglicht es dir, Rollen zu definieren, die immer temporär sein sollen. Wenn ein Nutzer eine dieser Rollen erhält - egal ob manuell, per Befehl oder durch einen anderen Bot - wird sie nach der konfigurierten Dauer automatisch entfernt.

Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=admin-tools%7Calways-temporary-roles).

| Feld  | Beschreibung                                                                                                                                                                                         |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rolle | Die Rolle, die immer temporär sein soll. Wenn ein Nutzer diese Rolle erhält, wird sie nach der konfigurierten Dauer automatisch entfernt.                                                            |
| Dauer | Wie lange die Rolle bestehen soll, bevor sie automatisch entfernt wird. Verwende das [Dauer-Format](/docs/custom-bot/additional-features#durations) (z.B. `24h`, `7d`, `30m`). Minimum: 20 Sekunden. |

Wenn ein Nutzer dieselbe immer-temporäre Rolle erneut erhält, bevor sie abläuft, wird der vorherige Timer durch einen neuen ersetzt.

### Rollen-Bans {#role-bans}

Hier legst du Rollen fest, die ein Mitglied automatisch bannen. Bekommt jemand eine davon, egal ob von Hand, per Befehl oder
durch einen anderen Bot, wird er sofort gebannt. Mitglieder mit der Berechtigung "Rollen verwalten" sind ausgenommen.

Öffne die Einstellung in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=admin-tools%7Crole-bans).

| Feld                    | Beschreibung                                                                |
| ----------------------- | --------------------------------------------------------------------------- |
| Rolle                   | Wer diese Rolle bekommt, wird sofort gebannt.                               |
| Ban-Grund               | Grund im Audit-Log. Standard: "Received a banned role".                     |
| Nachrichtentage löschen | Wie viele Tage an Nachrichten beim Bann gelöscht werden (0-7). Standard: 0. |

## Beispiel-Einrichtung {#example}

Eine Tageskarte und eine Fallen-Rolle:

| Einstellung                           | Wert                   |
| ------------------------------------- | ---------------------- |
| Immer temporäre Rollen: Rolle / Dauer | `Event-Zugang` / `24h` |
| Rollen-Bans: Rolle                    | `Ich bin ein Bot`      |
| Rollen-Bans: Nachrichtentage löschen  | `1`                    |

Biete die Fallen-Rolle nur dort an, wo Menschen ausdrücklich gewarnt werden. Wer sie bekommt, wird sofort gebannt, außer Mitglieder mit "Rollen verwalten". Für Einzelfälle nimm `/roles give` mit Dauer.

## Was kann das Modul nicht? {#limits}

- Vielen Mitgliedern auf einmal gibt es keine Rolle. Dafür ist [Mass-Role](/de/docs/custom-bot/modules/tools/massrole) da.
- Mitglieder können damit keine Rollen selbst wählen. Nimm dafür [Reaktionsrollen](/de/docs/custom-bot/modules/bot/reaction-roles) oder Self-Roles.

## Fehlerbehebung {#troubleshooting}

<details>
  <summary>Der Rollen-Ban funktioniert nicht</summary>
  <ul>
    <li>Stelle sicher, dass der Bot die Berechtigung "Mitglieder bannen" hat.</li>
    <li>Die Rolle des Bots muss über der höchsten Rolle des Mitglieds stehen.</li>
    <li>Mitglieder mit "Rollen verwalten" sind absichtlich ausgenommen.</li>
    <li>Prüfe, ob die Rolle in der Einstellung <a href="#role-bans">Rollen-Bans</a> eingetragen ist.</li>
  </ul>
</details>

<details>
  <summary>Fehler beim Importieren eines Emojis</summary>
  <ul>
    <li>Stelle sicher, dass du das Emoji beim Emoji-Picker auswählst, anstatt es auszuschreiben.</li>
    <li>Stelle sicher, dass du <i>nur</i> das Emoji und nichts weiteres eingegeben hast.</li>
    <li>Stelle sicher, dass dein Bot die Berechtigung "Ausdrücke erstellen" auf deinem Server hat.</li>
  </ul>
</details>

<details>
  <summary>Das Verschieben eines Kanals funktioniert nicht / Der Bot verschiebt den Kanal zur falschen Position</summary>
  <ul>
    <li>Stelle sicher, dass dein Bot die Berechtigung "Kanäle verwalten" auf deinem Server hat.</li>
    <li>Discord schränkt einige Positionen ein. So kannst du z. B. keinen Sprachkanal über einen Textkanal schieben.</li>
    <li>Stelle sicher, dass du die richtige Position eingegeben hast. Um dies zu überprüfen, führe den Befehl ohne den "new-position"-Parameter aus und berechne die neue
     Position mithilfe der jetzigen.</li>
  </ul>
</details>
