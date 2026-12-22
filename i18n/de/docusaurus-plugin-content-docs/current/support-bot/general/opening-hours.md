---
sidebar_position: 2
title: "Öffnungszeiten im Support-Bot: Einstellungen"
description: Erstelle und verwalte Öffnungszeiten für deinen Support und plane Feiertage und Schließungen im Kalender.
sidebar_label: "Öffnungszeiten"
---

# Öffnungszeiten

## Funktionen {#features}

- Aktiviere Öffnungszeiten, um deine Mitglieder über längere Wartezeiten außerhalb deiner Öffnungszeiten zu informieren.
- Lege deine eigenen Öffnungszeiten für jeden Tag fest, auch mehrere Abschnitte an einem Wochentag sind möglich.
- Plane Feiertage, Urlaube und andere Schließungen im [Kalender](/de/docs/support-bot/general/calendar).

## Einrichtung {#setup}

- Besuche den Abschnitt [Öffnungszeiten](https://scnx.app/glink?page=support-system/bot-configuration?show=opening-hours) in deinem Dashboard.
- [Konfiguriere](#configuration) verfügbare Optionen.

## Konfiguration {#configuration}

| Feld                                                                     | Beschreibung                                                                                                                                                                   |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Öffnungszeiten aktivieren?                                               | Aktiviert oder deaktiviert die Funktion für deinen Support-Bot.                                                                                                                |
| Nachrichten-Verarbeitung außerhalb Öffnungszeiten komplett deaktivieren? | _Ausschließlich für das Modmail-System verfügbar._<br/>Wenn aktiviert, werden Nachrichten des Nutzers an den Support-Bot außerhalb der eingestellten Öffnungszeiten ignoriert. |
| Nachricht außerhalb Öffnungszeiten                                       | Diese Nachricht wird dein Bot an den Nutzer senden, wenn dieser dem Support-Bot außerhalb der Öffnungszeiten eine Nachricht schreibt.                                          |
| Öffnungszeiten am Montag                                                 | Diese Öffnungszeiten werden für den Wochentag "Montag" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).           |
| Öffnungszeiten am Dienstag                                               | Diese Öffnungszeiten werden für den Wochentag "Dienstag" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).         |
| Öffnungszeiten am Mittwoch                                               | Diese Öffnungszeiten werden für den Wochentag "Mittwoch" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).         |
| Öffnungszeiten am Donnerstag                                             | Diese Öffnungszeiten werden für den Wochentag "Donnerstag" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).       |
| Öffnungszeiten am Freitag                                                | Diese Öffnungszeiten werden für den Wochentag "Freitag" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).          |
| Öffnungszeiten am Samstag                                                | Diese Öffnungszeiten werden für den Wochentag "Samstag" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).          |
| Öffnungszeiten am Sonntag                                                | Diese Öffnungszeiten werden für den Wochentag "Sonntag" gelten. Der Zeitraum muss im 24-Stunden-Format `HH:MM-HH:MM` angegeben werden (beispielsweise `18:00-21:00`).          |

:::info
Feiertage, Urlaube und andere Schließungen verwaltest du im [Kalender](/de/docs/support-bot/general/calendar). Wenn du bereits eigene Feiertage hinzugefügt hast, funktionieren sie weiterhin und können [in Kalendereinträge umgewandelt](/de/docs/support-bot/general/calendar#migration) werden.
:::
