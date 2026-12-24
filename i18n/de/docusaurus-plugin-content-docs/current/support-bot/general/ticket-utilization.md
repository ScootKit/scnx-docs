---
sidebar_position: 6
title: "Ticketauslastung: Warnstufen und Einstellungen"
description: Überwache die Kapazität deiner Discord-Support-Tickets mit einem zweistufigen Warnsystem und informiere Nutzer bei hoher Auslastung.
sidebar_label: "Ticketauslastung"
---

# Ticketauslastung

## Funktionen {#features}

- Behalte die Auslastung deiner Support-Systeme im Blick und informiere Mitglieder über mögliche Wartezeiten.
- Lege Warnstufen fest, die ab einer bestimmten Auslastung eigene Nachrichten auslösen.
- Lege je System (Modmail und Ticket-System) fest, wie viele offene Tickets dein Team bearbeiten kann. Das ist ein Kapazitätswert: Tickets werden auch darüber hinaus erstellt.
- Überschreibe die Einstellungen für einzelne Ticket-Themen.

## Einrichtung {#setup}

- Besuche die Seite [Ticketauslastung](https://scnx.app/glink?page=support-system/ticket-utilization) in deinem Dashboard.
- [Konfiguriere](#main-configuration) verfügbare Optionen.
- Optional: [Konfiguriere Einstellungen pro Thema](#ticket-topics), um globale Limits zu überschreiben.
- [Konfiguriere Nachrichten](#advanced-message-configuration), um Nutzer über die aktuelle Auslastung zu informieren.

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                                           | Beschreibung                                                                                                                                                                            |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ticketauslastung aktivieren?                                   | Schaltet die Auslastung ein und stellt ihre Platzhalter bereit.                                                                                                                         |
| Grenzwert der Warnstufe 1                                      | Auslastung in Prozent, ab der Warnstufe 1 gilt (1 bis 100).                                                                                                                             |
| Grenzwert der Warnstufe 2                                      | Dasselbe für Stufe 2. Muss höher als Stufe 1 sein. Nur sichtbar, wenn Stufe 1 nicht 100 ist.                                                                                            |
| Globales Limit für offene Tickets (Modmail bzw. Ticket-System) | Wie viele offene Tickets dein Team bearbeiten kann. Daraus wird die Auslastung berechnet. Geschlossene und pausierte Tickets zählen nicht. 0 schaltet die Auslastung für das System ab. |

### Ticket-Themen {#ticket-topics}

Du kannst die globalen Einstellungen je Ticket-Thema überschreiben. Tickets in Themen mit eigenem Limit oder deaktivierter Auslastung zählen nicht zum globalen Limit.

| Feld                                                          | Beschreibung                                                                                                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Ticketauslastung für dieses Thema deaktivieren?               | Keine Auslastung und keine Warnnachrichten für dieses Thema.                                                 |
| Die Limits für offene Tickets für dieses Thema überschreiben? | Berechnet das Thema separat mit eigenem Limit. Nur, wenn die Auslastung für das Thema nicht deaktiviert ist. |
| Ticketlimit für dieses Thema überschreiben                    | Wie viele offene Tickets dein Team in diesem Thema bearbeiten kann.                                          |

### Erweiterte Nachrichten-Konfiguration {#advanced-message-configuration}

Wird für Modmail und das Ticket-System getrennt eingestellt. Die Nachricht wird in ein neues Ticket gesendet, wenn die Stufe erreicht ist, ohne das neue Ticket mitzuzählen. Du kannst `%utilization%`, `%openTicketCount%` und `%topicName%` verwenden.

| Feld                                                                             | Beschreibung                                                                                        |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Informationsnachricht in neue Tickets senden, wenn die Warnstufe 1 erreicht ist? | Schaltet die Nachricht für Stufe 1 ein.                                                             |
| Informationsmeldung zur Warnstufe 1                                              | Die Nachricht für Stufe 1.                                                                          |
| Informationsnachricht in neue Tickets senden, wenn die Warnstufe 2 erreicht ist? | Schaltet die Nachricht für Stufe 2 ein. Nur sichtbar, wenn der Grenzwert der Stufe 1 nicht 100 ist. |
| Informationsmeldung zur Warnstufe 2                                              | Die Nachricht für Stufe 2.                                                                          |

## Häufige Probleme {#common-problems}

- **Es wird keine Warnnachricht gesendet:** Prüfe, ob das Limit nicht 0 ist, die Nachricht eingeschaltet ist und die Auslastung für das Thema nicht deaktiviert wurde. Speichere und lade deinen Bot neu.
