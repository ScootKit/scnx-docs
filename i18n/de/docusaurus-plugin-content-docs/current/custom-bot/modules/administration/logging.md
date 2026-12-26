---
title: "Fortgeschrittenes Logging: Felder und Log-Kanäle"
sidebar_label: "Fortgeschrittenes Logging"
description: "Alle Felder des Moduls Fortgeschrittenes Logging: Protokolle für Kanal-, Rollen-, Mitglieder-, Nachrichten-, Server- und Emoji-Änderungen, Bot-Berechtigungen."
---

# Fortgeschrittenes Logging

Lass deinen Bot alle Änderungen an deinem Server und deinen Kanälen protokollieren.

<ModuleOverview moduleName="logging" />

## Wofür ist das gut? {#use-case}

Jemand sagt, eine Nachricht sei grundlos gelöscht worden, oder eine Kanalberechtigung hat sich geändert und niemand war es. Die Log-Kanäle zeigen, was passiert ist, und bei Serveränderungen auch, wer es war.

## Funktionen {#features}

Mit dem fortgeschrittenen Logging-Modul kannst du folgendes ganz einfach tun:

- Protokolliere Kanalaktualisierungen (wie Kanalbearbeitungen, Kanalberechtigungsänderungen und mehr) in jedem gewünschten Kanal.
- Protokolliere Rollenaktualisierungen (wie Rollenänderungen, Berechtigungsänderungen und mehr) in jedem gewünschten Kanal. Auch Änderungen an den Rollen eines Mitglieds (eine Rolle, die einem Mitglied hinzugefügt oder entfernt wird) werden hier neben Änderungen an der Rolle selbst protokolliert.
- Protokolliere Mitgliederaktualisierungen (wie Nicknamen-Änderungen, Mitglieder-Beitritte und -Austritte und mehr) in jedem gewünschten Kanal. Austritts-Einträge zeigen, wie lange das Mitglied auf dem Server war und welche Rollen es beim Verlassen hatte; Kicks und Bans sind ausgeschlossen, um doppelte Protokollierung zu vermeiden. Hinzufügen und Entfernen von Rollen werden stattdessen im Rollen-Updates-Kanal protokolliert.
- Protokolliere Nachrichtenaktualisierungen (wie Nachrichtenänderungen oder -löschungen) in jedem gewünschten Kanal.
- Protokolliere Serveränderungen (z. B. Änderungen an Servereinstellungen und mehr) in jedem gewünschten Kanal.
- Protokolliere Sprachkanalaktualisierungen (z. B. Mitglieder, die dem Kanal beitreten oder ihn verlassen) in jedem gewünschten Kanal.
- Protokolliere Emoji-Änderungen (wie das Hochladen, Umbenennen oder Löschen von Emojis) in jedem gewünschten Kanal.

## Einrichtung {#setup}

1. Erstelle einen Kanal, in dem der Bot Änderungen protokollieren soll. Stelle sicher, dass der Bot über die Berechtigungen „Kanal ansehen", „Nachrichten senden" und „Links einbetten" verfügt.
2. Stelle sicher, dass dein Bot über die erforderlichen Berechtigungen auf deinem Server verfügt („Audit-Log einsehen"). Wenn du Nachrichtenaktualisierungen protokollieren möchten, benötigt der Bot die Berechtigungen „Kanal anzeigen" und „Nachrichtenverlauf anzeigen" auf jedem Kanal, welchem der Bot Änderungen dokumentieren soll.
3. Öffne die [Fortgeschrittene Logging-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=logging%7Cconfig)
   und [konfiguriere das Modul](#configuration).
4. Lade die Konfiguration deines Bots neu, um die Änderungen zu übernehmen.

## Verwendung {#usage}

Sobald dieses Modul [konfiguriert](#configuration) und aktiviert ist, protokolliert es automatisch die konfigurierten Änderungen in den angegebenen Kanälen.
Es sind keine weiteren Aktionen erforderlich.

Bitte beachte, dass deine Administratoren die protokollierten Nachrichten möglicherweise löschen
(oder mithilfe der Funktion [Als Bot anmelden](/docs/custom-bot/login-as-bot) bearbeiten und fälschen) können. Dies ist mit dem Discord-Audit-Log nicht möglich.
Wenn du also sicherstellen möchten, dass eine Aktion korrekt ist, überprüfe bitte den Discord-Audit-Log.
Änderungen in der Nachrichtenprotokollierung werden auch nie automatisch bearbeitet. Wenn du also in einer der Protokollnachrichten die Bezeichnung „Bearbeitet" siehst, wurde sie wahrscheinlich mit der Funktion
[Als Bot anmelden](/docs/custom-bot/login-as-bot) geändert.

## Was genau wird protokolliert? {#what-is-logged}

Die Bereiche des Logging-Moduls halten diese Ereignisse fest. Was hier nicht steht, etwa das Nutzerlimit eines Sprachkanals oder ob eine Rolle separat angezeigt wird, erzeugt keinen Eintrag. Das findest du im Audit-Log in den Servereinstellungen von Discord.

| Bereich      | Eintrag für                                                                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nachrichten  | Bearbeiteten Text (alt und neu, mit Button zur Nachricht), gelöschte Nachrichten samt Anhängen und Massenlöschungen als eine Zusammenfassung                              |
| Mitglieder   | Beitritte (mit Alter des Kontos), Austritte (mit Dauer der Mitgliedschaft und Rollen), Kicks, Bans, Entbannungen, Spitznamen-Änderungen und Timeouts                      |
| Rollen       | Erstellte und gelöschte Rollen, Änderungen an Name, Farbe, Position oder Berechtigungen sowie Rollen, die Mitglieder bekommen oder verlieren                              |
| Kanäle       | Erstellte und gelöschte Kanäle, Änderungen an Name, Typ, Thema, Slowmode oder Altersbeschränkung und geänderte Kanalberechtigungen                                        |
| Sprachkanäle | Beitreten, Verlassen und Wechseln, auf Wunsch auch Stummschalten und Taubstellen durch den Server                                                                         |
| Server       | Änderungen an Servername, Icon, Banner, Einladungshintergrund, AFK-Kanal und -Zeit, Kanal für Systemnachrichten, Standard-Benachrichtigungen und Boost-Fortschrittsbalken |
| Emojis       | Erstellte, umbenannte und gelöschte Emojis                                                                                                                                |

Eine Massenlöschung, etwa durch einen Purge-Befehl, ergibt einen Eintrag im Kanal für gelöschte Nachrichten. Er zeigt, wie viele Nachrichten entfernt wurden, sowie Autor und Anfang jeder Nachricht, die der Bot noch kannte.

## Konfiguration {#configuration}

Öffne die Einstellungen in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=logging%7Cconfig). Sie
sind nach Bereichen sortiert: Nachrichten, Mitglieder, Rollen, Kanäle, Sprachkanäle, Server und Emojis. Jeder Bereich ist
anfangs aus.

In jedem eingeschalteten Bereich wählst du einen Log-Kanal und kannst "Stumm senden" aktivieren, dann kommen die
Log-Nachrichten ohne Benachrichtigung. Jeder Bereich hat auch "Bots ignorieren" (standardmäßig an). Schaltest du das aus,
kannst du unter "Bestimmte Bots ignorieren" einzelne Bots eintragen. Werden Bot-Aktionen protokolliert, füllt sich der
Log-Kanal schnell.

### Nachrichten {#messages}

"Nachrichten-Änderungen" protokolliert bearbeitete und gelöschte Nachrichten. Bearbeitungen und Löschungen haben jeweils
einen eigenen Kanal und eine eigene Option "Stumm senden".

| Feld                                           | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanäle für Nachrichten-Änderungen ignorieren   | Kanäle und Kategorien, deren Nachrichten nicht protokolliert werden.                                                                                                                                                                                                                                                                                                                                                                                                    |
| Anhänge aus gelöschten Nachrichten archivieren | Standardmäßig aus. Lädt Anhänge gelöschter Nachrichten in die [Dateibibliothek](/docs/scnx/guilds/files) deines Servers hoch, damit sie im Log sichtbar bleiben, wenn die Discord-Links ablaufen. Aktiviere das nur, wenn eure Serverregeln das Aufbewahren gelöschter Inhalte zulassen. Die Dateien zählen auf deinen [Dateispeicher](/docs/scnx/guilds/files#understanding-storage-limits), und die Bot-Einstellung **Anhang-Archivierung deaktivieren** hat Vorrang. |

### Mitglieder {#members}

"Mitglieder-Änderungen" protokolliert Spitznamen-Änderungen, Timeouts, Beitritte, Austritte, Kicks und Bans.
Austritts-Einträge zeigen, wie lange jemand auf dem Server war und welche Rollen die Person hatte. Einzeln abschalten
kannst du "Spitznamen-Änderungen dokumentieren", "Timeout-Änderungen dokumentieren", "Beitritte dokumentieren" und
"Austritte dokumentieren".

### Rollen {#roles}

"Rollen-Änderungen" protokolliert erstellte, bearbeitete und gelöschte Rollen sowie Rollen, die Mitglieder bekommen oder
verlieren. Mehrere Änderungen derselben Person am selben Mitglied innerhalb weniger Sekunden werden zu einem Eintrag
zusammengefasst, deshalb können diese Logs bis zu etwa 10 Sekunden später kommen.

| Feld                                       | Beschreibung                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Reine Positionsänderungen ignorieren       | Standardmäßig an. Änderungen, die eine Rolle nur in der Liste verschieben, werden nicht protokolliert.       |
| Rollenzuweisungen dieser Rollen ignorieren | Ändern sich bei einem Mitglied nur diese Rollen, etwa Level- oder Auto-Rollen, wird das nicht protokolliert. |

### Kanäle, Sprachkanäle, Server und Emojis {#other-areas}

| Einstellung            | Was protokolliert wird                                                                                                                                                                                                                    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal-Änderungen       | Erstellte, bearbeitete und gelöschte Kanäle und geänderte Kanalberechtigungen. Mit "Kanäle für Kanal-Änderungen ignorieren" nimmst du Kanäle und Kategorien aus.                                                                          |
| Sprachkanal-Änderungen | Beitreten, Verlassen und Wechseln von Sprachkanälen. Mit "Sprachkanäle ignorieren" nimmst du Kanäle aus, etwa den AFK-Kanal. "Reine Stummschalt-/Taubstell-Änderungen ignorieren" (standardmäßig an) blendet Server-Stummschaltungen aus. |
| Server-Änderungen      | Änderungen an den Servereinstellungen.                                                                                                                                                                                                    |
| Emoji-Änderungen       | Erstellte, umbenannte und gelöschte Emojis.                                                                                                                                                                                               |

## Beispiel-Einrichtung {#example}

Logs für ein Team, auf zwei private Kanäle verteilt:

| Einstellung                                  | Wert                                                            |
| -------------------------------------------- | --------------------------------------------------------------- |
| Nachrichten-Änderungen                       | Aktiviert, Bearbeitungen und Löschungen nach `#log-nachrichten` |
| Mitglieder-Änderungen                        | Aktiviert, nach `#log-server`                                   |
| Rollen-Änderungen                            | Aktiviert, nach `#log-server`                                   |
| Rollenzuweisungen dieser Rollen ignorieren   | Deine Level-Rollen                                              |
| Kanäle für Nachrichten-Änderungen ignorieren | Deine Team-Kanäle                                               |

## Was kann das Modul nicht? {#limits}

- Festgehalten wird nur, was passiert, während der Bot online ist. Ältere Änderungen zeigt er nicht.
- Es bestraft niemanden. Dafür gibt es die [Moderation](/de/docs/custom-bot/modules/moderation/), gegen Massenlöschungen [Anti-Nuke](/de/docs/custom-bot/modules/moderation/anti-nuke).
- Die Logs sind Discord-Nachrichten. Wer den Kanal verwalten darf, kann sie löschen.

## Fehlerbehebung {#troubleshooting}

### Warum zeigt das Log nicht, wer eine Nachricht gelöscht hat? {#who-deleted}

Der Eintrag zu einer gelöschten Nachricht nennt Autor, Kanal und Text, aber nicht, wer sie gelöscht hat. Das siehst du im Audit-Log in deinen Discord-Servereinstellungen. Einträge zu Änderungen am Server, etwa an Rollen und Kanälen oder zu Kicks und Bans, zeigen dagegen, wer es war, samt Begründung, falls eine angegeben wurde.

### Warum fehlt eine gelöschte oder bearbeitete Nachricht im Log? {#message-missing}

Discord schickt den alten Text nicht mit, wenn eine Nachricht geändert oder entfernt wird. Der Bot kann nur Nachrichten protokollieren, die er noch kennt: Nachrichten von vor seinem letzten Neustart und ältere Nachrichten in sehr aktiven Kanälen fehlen unter Umständen. Prüfe außerdem, ob der Kanal unter "Kanäle für Nachrichten-Änderungen ignorieren" steht, ob der Autor ein Bot ist, während "Bots ignorieren" an ist, und ob der Bot den Kanal sehen kann.

### Beitritte und Sprachkanäle werden geloggt, Rollen- oder Kanaländerungen nicht {#audit-permission}

Dem Bot fehlt die Berechtigung "Audit-Log einsehen". Ohne sie fehlen Änderungen an Rollen, Kanälen, Emojis und Server, Bans, Spitznamen-Änderungen und Timeouts, und ein Kick sieht wie ein normaler Austritt aus. Gib der Rolle des Bots die Berechtigung in den Discord-Servereinstellungen.

### Im Log-Kanal kommt gar nichts an {#nothing-logged}

- Jeder Bereich ist anfangs aus. Schalte ihn in der [Konfiguration](#configuration) ein, wähle den Log-Kanal und lade die Konfiguration neu.
- Der Bot braucht im Log-Kanal "Kanal ansehen", "Nachrichten senden" und "Links einbetten", für Anhänge gelöschter Nachrichten auch "Dateien anhängen".
- Änderungen durch Bots werden übersprungen, solange "Bots ignorieren" für den Bereich an ist.
- Das Verschieben einer Rolle in der Liste wird übersprungen, solange "Reine Positionsänderungen ignorieren" an ist.
- Was passiert, während der Bot offline ist, wird nicht nachgeholt.
