---
sidebar_position: 7
title: "Geschätzte Wartezeit: Support-Bot-Einstellungen"
description: Berechne und zeige geschätzte Wartezeiten für deine Discord-Support-Tickets automatisch an.
sidebar_label: "Geschätzte Wartezeit"
---

# Geschätzte Wartezeit

## Funktionen {#features}

- Berechne geschätzte Wartezeiten automatisch basierend auf historischen Ticket-Daten - ohne manuellen Aufwand.
- Zeige Nutzern beim Öffnen eines Tickets an, wie lange sie voraussichtlich warten müssen - für mehr Transparenz und Vertrauen.
- Konfiguriere den Rückblickzeitraum, die Mindestanzahl an Tickets und die maximale Anzeige in Stunden für genaue Vorhersagen.
- Aktiviere oder deaktiviere geschätzte Wartezeit-Nachrichten pro System (Modmail und Ticket-System) unabhängig voneinander.
- Überschreibe die Einstellungen pro Ticket-Thema für detailliertere Kontrolle.
- Sieh dir live geschätzte Wartezeiten pro System und pro Thema direkt in deinem Dashboard an.

## Einrichtung {#setup}

- Besuche die Seite [Geschätzte Wartezeit](https://scnx.app/glink?page=support-system/estimated-wait-time) in deinem Dashboard.
- [Konfiguriere](#main-configuration) die verfügbaren Optionen.
- Optional kannst du [pro-Thema Überschreibungen](#ticket-topics) konfigurieren, um die geschätzte Wartezeit für bestimmte Themen anzupassen.
- [Konfiguriere Nachrichten](#message-configuration), um die Nachricht an Nutzer anzupassen.

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                             | Beschreibung                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| Geschätzte Wartezeit aktivieren? | Berechnet Wartezeiten aus früheren Tickets.                                         |
| Rückblickzeitraum (Tage)         | Wie weit zurück geschlossene Tickets ausgewertet werden (1 bis 365).                |
| Mindeststichprobengröße          | So viele Antwortzeiten braucht es, bevor eine Schätzung angezeigt wird (1 bis 100). |
| Maximale Schätzung (Stunden)     | Die Schätzung wird auf diesen Wert begrenzt (1 bis 168).                            |

### Ticket-Themen {#ticket-topics}

Für jedes Ticket-Thema (sowohl in Modmail als auch im Ticket-System) kannst du die globalen Einstellungen für die geschätzte Wartezeit überschreiben.

| Feld                                                 | Beschreibung                                                                |
| ---------------------------------------------------- | --------------------------------------------------------------------------- |
| Geschätzte Wartezeit für dieses Thema deaktivieren?  | Keine Schätzung für dieses Thema.                                           |
| Geschätzte Wartezeit für dieses Thema überschreiben? | Zeigt einen festen Wert statt des berechneten. Nur, wenn nicht deaktiviert. |
| Feste Wartezeit (Minuten)                            | Der feste Wert in Minuten.                                                  |

:::info Pausierungszeit ausgeschlossen
Die Zeit, die ein Ticket pausiert war, wird automatisch aus den historischen Daten ausgeschlossen, die zur Berechnung der geschätzten Wartezeit verwendet werden. Bewusste Pausen verfälschen die den Nutzern angezeigte Schätzung nicht.
:::

Solange dein Support laut [Öffnungszeiten](/de/docs/support-bot/general/opening-hours) geschlossen ist, wird die Zeit bis zur nächsten Öffnung zur Schätzung addiert.

### Nachrichten-Konfiguration {#message-configuration}

Diese Einstellungen werden separat für jedes aktivierte System (Modmail und Ticket-System) konfiguriert.

| Feld                                                   | Beschreibung                                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Geschätzte Wartezeit-Nachricht in neue Tickets senden? | Sendet die Nachricht beim Öffnen eines Tickets, wenn eine Schätzung vorliegt.    |
| Geschätzte Wartezeiten Nachricht                       | Platzhalter: `%estimatedWaitTime%`, `%estimatedWaitTimeMinutes%`, `%topicName%`. |

## Häufige Probleme {#common-problems}

- **Es wird keine Schätzung angezeigt:** Im Rückblickzeitraum gibt es noch nicht genug geschlossene Tickets, oder die Schätzung ist für das Thema deaktiviert. Senke die Mindeststichprobengröße oder warte auf mehr Tickets.
