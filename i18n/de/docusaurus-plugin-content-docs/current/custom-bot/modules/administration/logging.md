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

Wenn Änderungen nicht protokolliert werden, stelle bitte folgendes sicher:

- Der Bot hat die Berechtigung, diese Änderungen zu sehen. Dies bedeutet normalerweise, dass der Bot die Berechtigungen „Audit-Log einsehen" benötigt, bei
  Nachrichtenaktualisierungen sind jedoch auch „Kanal anzeigen" und „Nachrichtenverlauf anzeigen" erforderlich.
- Der Bot verfügt über die erforderlichen Berechtigungen, um die Änderungen im konfigurierten Log-Kanal zu protokollieren: „Nachrichten senden"
  und „Kanal ansehen".
- Der Bot kann keine Änderungen an gesendeten Nachrichten protokollieren, während er offline ist.
- Die Änderung stammt nicht von einem Bot, während für den Bereich „Bots ignorieren" aktiviert ist.
- Die [Konfiguration](#configuration) für diese bestimmte Änderung ist aktiviert und der richtige Kanal ist ausgewählt.
