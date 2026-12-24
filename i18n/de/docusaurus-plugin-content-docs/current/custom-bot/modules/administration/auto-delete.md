---
title: "Discord: Nachrichten automatisch löschen"
sidebar_label: "Automatisches Löschen"
description: "Lass deinen Bot Nachrichten in Textkanälen und Sprachkanal-Chats nach einer Zeit löschen. Außerdem: eigene Nachrichten oder eine DM selbst löschen."
---

# Automatisches Löschen

**Eigene Nachricht löschen:** Fahr mit der Maus darüber (mobil: gedrückt halten) und wähle "Nachricht löschen". In einer
DM kannst du nur deine eigenen Nachrichten entfernen, nicht die der anderen Person. DM schließen blendet sie nur aus.

Das Modul Automatisches Löschen ist für Serverkanäle: Es löscht dort Nachrichten nach einer Zeit, die du festlegst. In
DMs arbeitet es nicht.

<ModuleOverview moduleName="auto-delete" />

## Funktionen {#features}

- Lösche Nachrichten in Kanälen nach einer bestimmten Zeit automatisch
  - Optional kannst du immer eine bestimmte Anzahl an Nachrichten in einem Kanal behalten
  - Angepinnte Nachrichten werden nicht gelöscht
- Automatische Löschung von Nachrichten aus Sprachkanälen, nachdem jedes Mitglied den Kanal verlassen hat
  - Füge optional eine Verzögerung vor dem Löschen der Nachrichten hinzu

## Wofür ist das gut? {#use-case}

Dein Kanal `#mitspieler-suche` füllt sich mit Gesuchen, die nach einer Stunde veraltet sind, oder im Textchat eines
Sprachkanals stehen noch Links von letzter Woche. Das Modul räumt sie weg, ohne dass jemand putzen muss.

## Einrichtung {#setup}

- Stelle sicher, dass dein Bot über die Berechtigungen „Nachrichten verwalten", „Kanal anzeigen" und „Nachrichtenverlauf anzeigen" für den von dir verwendeten Kanal verfügt
- Um das automatische Löschen von Nachrichten einzurichten, öffne
  die [Text-Kanäle](https://scnx.app/de/glink?page=bot/configuration?file=auto-delete%7Cchannels)-Konfigurationsdatei und
  1. Klicke auf „Neues Konfigurationselement hinzufügen".
  2. Wähle den Kanal aus, für den dieses Konfigurationselement gelten soll.
  3. Konfiguriere das Element wie [hier](#config-channels) beschrieben.
  4. Lade deinen Bot neu, um die Änderungen zu übernehmen.
- Um das automatische Löschen von Nachrichten in Sprachkanälen einzurichten, nachdem jeder Benutzer den Kanal verlassen hat, öffne
  die [Sprach-Kanäle](https://scnx.app/de/glink?page=bot/configuration?file=auto-delete%7Cvoice-channels)-Konfigurationsdatei und
  1. Klicke auf „Neues Konfigurationselement hinzufügen".
  2. Wähle den Kanal aus, für den dieses Konfigurationselement gelten soll.
  3. Konfiguriere das Element wie [hier](#config-voice-channels) beschrieben.
  4. Lade deinen Bot neu, um die Änderungen zu übernehmen.

## Nutzung {#usage}

Nach dem Einrichten arbeitet der Bot automatisch im Hintergrund. Um eine Nachricht in einem Textkanal vor dem Löschen zu schützen, pinne sie an.

:::caution
Der Bot räumt auch beim Start und nach jedem Neuladen der Konfiguration auf. In eingerichteten Textkanälen löscht er dann
die neuesten Nachrichten sofort, ohne das Timeout abzuwarten. Angepinnte Nachrichten und die Anzahl, die du behalten
willst, bleiben stehen. In eingerichteten Sprachkanälen löscht er die neuesten Nachrichten, wenn niemand verbunden ist,
**auch angepinnte**.
:::

## Welche Grenzen hat das automatische Löschen? {#limits}

- Nachrichten, die älter als 14 Tage sind, kann das Modul nicht löschen, weil Discord sie nicht gesammelt löschen lässt.
- Jedes Aufräumen betrachtet nur die letzten Nachrichten (ungefähr 50 bis 100). Zum Leeren eines alten Kanals ist es
  nicht gedacht. Willst du einen Kanal komplett leeren, erstelle ihn in Discord neu, oder nutze für neuere Nachrichten
  `/moderate clear` aus dem [Moderationsmodul](/de/docs/custom-bot/modules/moderation/).
- Du kannst das Löschen nicht auf bestimmte Mitglieder, Rollen, Wörter oder Anhänge beschränken. Für inhaltliche Regeln
  gibt es das Automod im [Moderationsmodul](/de/docs/custom-bot/modules/moderation/).
- Nachrichten, die andere Module im Kanal halten, etwa Sticky- oder Live-Nachrichten, werden nicht gelöscht.

## Beispiel: eine aufgeräumte Mitspieler-Suche {#example}

| Einstellung                           | Wert                |
| ------------------------------------- | ------------------- |
| Kanal                                 | `#mitspieler-suche` |
| Timeout                               | `60`                |
| Anzahl von zu behaltenden Nachrichten | `5`                 |

Gesuche, die älter als eine Stunde sind, verschwinden, die fünf neuesten bleiben, damit der Kanal nie leer wirkt. Pack
deine Regeln in eine angepinnte Nachricht, sie bleibt auch stehen. Soll dein Team Gelöschtes nachlesen können, aktiviere
das [Logging](/de/docs/custom-bot/modules/administration/logging).

## Konfiguration {#configuraiton}

### Textkanäle {#config-channels}

Mit dieser Konfigurationsdatei kannst du festlegen, von welchen Kanälen Nachrichten automatisch gelöscht werden sollen. Öffne
sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-delete%7Cchannels).

| Konfigurationsoption                  | Beschreibung                                                                                                                                                                                                                                        |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal                                 | Der Text- oder Ankündigungskanal, für den dieses Element gilt.                                                                                                                                                                                      |
| Timeout                               | Dies ist die Zeitspanne (in Minuten), nach der in diesen Kanal gesendete Nachrichten automatisch gelöscht werden sollen. Um langsamen Geräten (und langsamen Lesern) gerecht zu werden, empfehlen wir, die Zeit auf über zwei Minuten einzustellen. |
| Anzahl von zu behaltenden Nachrichten | So viele der neuesten Nachrichten bleiben im Kanal. Kommen mehr dazu, löscht der Bot nach dem Timeout die ältesten. `0` (Standard) behält keine. Nutze eine Zahl unter 50.                                                                          |

### Sprachkanäle {#config-voice-channels}

Mit dieser Konfigurationsdatei kannst du einstellen, von welchen Kanälen Nachrichten automatisch gelöscht werden sollen, sobald alle Benutzer den Sprachkanal verlassen haben.
Du kannst diese Datei in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-delete%7Cvoice-channels) öffnen.

| Konfigurationsoption | Beschreibung                                                                                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kanal                | Der Sprachkanal, für den dieses Element gilt. Ist er auch bei den Textkanälen eingetragen, gilt nur die Sprachkanal-Einstellung.                                                                                               |
| Timeout              | Verzögerung in Minuten zwischen dem Verlassen des letzten Mitglieds und dem Löschen, `0` löscht sofort. Gelöscht werden die Nachrichten, die in diesem Moment da sind, auch wenn während der Wartezeit wieder jemand beitritt. |

## Fehlerbehebung {#troubleshooting}

Wenn die automatische Löschung nicht durchgeführt wird, überprüfe bitte Folgendes:

- Dein Bot benötigt folgende Rechte auf den Kanal, in dem die automatische Löschung durchgeführt werden soll: „Kanal anzeigen", „Nachrichten verwalten", „Nachrichtenverlauf anzeigen".
- Bitte stelle sicher, dass die Anzahl der zu behaltenden Nachrichten unter 50 liegt.
- Bitte stelle sicher, dass die Nachricht jünger als 14 Tage ist.
- Bitte stelle sicher, dass die Nachricht, die du löschen möchtest, nicht angepinnt ist.

**Warum hat der Bot direkt nach einem Neustart oder Speichern Nachrichten gelöscht?** Er räumt eingerichtete Kanäle bei
jedem Start und Neuladen auf, ohne das Timeout abzuwarten. Pinne in Textkanälen an, was bleiben soll.

**Warum wird nichts gelöscht, obwohl eine Anzahl zu behaltender Nachrichten gesetzt ist?** Es passiert erst etwas, wenn
mehr Nachrichten als diese Zahl da sind und eine neue Nachricht so lange wie das Timeout im Kanal steht.
