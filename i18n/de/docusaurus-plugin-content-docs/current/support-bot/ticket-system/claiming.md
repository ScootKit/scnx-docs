---
sidebar_position: 5
title: "Ticket-System-Claiming: Optionen und Nachrichten"
description: Weise Discord-Support-Tickets Teammitgliedern zu, sende Claim-Benachrichtigungen, verstecke nicht zugewiesene Tickets und benenne Kanäle beim Claim um.
sidebar_label: "Ticket-Claiming"
---

# Ticket-Claiming

## Funktionen {#features}

- Aktiviere das Claimen von Tickets, um zu verhindern, dass Tickets doppelt bearbeitet werden.
- Blende nicht zugewiesene Tickets für ein Teammitglied aus.
- Sperre den Kanal vor dem Claimen eines Tickets.
- Sende Zuweisungsbenachrichtigungen in einen Kanal, um Teammitglieder über neue Tickets zu informieren.

:::tip
Soll dein Team Tickets der Reihe nach bearbeiten? Verwende die [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue).
:::

## Einrichtung {#setup}

Du brauchst ein eingerichtetes [Ticket-System](/de/docs/support-bot/ticket-system/intro#getting-started). Für Benachrichtigungen über neue Tickets legst du zusätzlich einen privaten Textkanal an, den nur dein Team sieht.

1. Öffne die Seite [Ticket-Claiming](https://scnx.app/glink?page=support-system/ticket-system/claiming) in deinem Dashboard.
2. Aktiviere "Ticket-Claiming aktivieren?".
3. Wähle unter "Kanal für Ticket-Zuweisungsbenachrichtigungen" deinen Kanal aus.
4. Speichere und lass das Dashboard deinen Bot neu laden.
5. Öffne ein Testticket und klicke auf "Ticket beanspruchen".

## So übernimmt dein Team ein Ticket {#claim}

- Klicke unter der Benachrichtigung im Benachrichtigungskanal auf den Zuweisungsknopf. Die Benachrichtigung wird danach gelöscht.
- Oder klicke im Ticket unter der Ausstehend-Nachricht auf den Knopf, wenn "Zuweisungsknopf im Ticket anzeigen" aktiv ist.
- Wenn das Zuweisen anderer Teammitglieder erlaubt ist, weist `/ticket assign` mit einem Mitglied dieses Teammitglied zu. Ohne Mitglied entfernt `/ticket assign` die Zuweisung.

Nur Teammitglieder des Tickets können es übernehmen.

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                                                                                     | Beschreibung                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Ticket-Claiming aktivieren?                                                                              | Aktiviert das Claiming für das Ticket-System.                                                                                                                                                                      |
| Kanal für Ticket-Zuweisungsbenachrichtigungen                                                            | Hier werden neue Tickets mit einem Zuweisungsknopf angekündigt. Leer lassen, um Benachrichtigungen abzuschalten. Wird bei aktiver [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue) nicht genutzt. |
| Ticket-Kanal sperren, bevor ein Ticket zugewiesen wird?                                                  | Das Mitglied kann erst schreiben, wenn ein Teammitglied das Ticket übernommen hat.                                                                                                                                 |
| Tickets, die einem Teammitglied nicht zugewiesen sind, ausblenden                                        | Teammitglieder sehen nur ihnen zugewiesene Tickets. Ohne Warteschlange brauchst du einen Benachrichtigungskanal, damit sie neue Tickets übernehmen können.                                                         |
| Teammitgliedern erlauben, zugewiesene Teammitglieder zu entfernen oder andere Teammitglieder zuzuweisen? | Fügt den Befehl `/ticket assign` hinzu.                                                                                                                                                                            |
| Tickets umbenennen, wenn sie geclaimt werden?                                                            | Benennt den Ticket-Kanal nach der Übernahme um.                                                                                                                                                                    |
| Name, zu welchem das Ticket beim Claim umbenannt werden soll                                             | Der neue Kanalname. Nur sichtbar, wenn das Umbenennen aktiv ist.                                                                                                                                                   |

### Erweiterte Nachrichten-Konfiguration {#advanced-message-configuration}

| Feld                                            | Beschreibung                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Zuweisung Ausstehend Nachricht                  | Wird im Ticket gesendet, während das Mitglied auf ein Teammitglied wartet.                                   |
| Zuweisungsknopf im Ticket anzeigen              | Fügt den Zuweisungsknopf unter der Ausstehend-Nachricht hinzu. Wird bei aktiver Warteschlange nicht genutzt. |
| Zuweisungsnachricht                             | Wird nach der Übernahme im Ticket gesendet.                                                                  |
| Teammitglieder Ticketbenachrichtigungsnachricht | Wird in den Benachrichtigungskanal gesendet. Nur sichtbar, wenn ein Kanal ausgewählt ist.                    |

## Häufige Probleme {#common-problems}

- **Keine Benachrichtigung bei neuen Tickets:** Prüfe, ob ein Benachrichtigungskanal ausgewählt ist und der Bot ihn sehen und darin schreiben kann. Mit aktiver [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue) werden Tickets stattdessen über die Warteschlange verteilt.
- **`/ticket assign` fehlt:** Aktiviere die Zuweisungs-Einstellung oben, speichere und lade deinen Bot neu.
- **Teammitglieder sehen neue Tickets nicht:** Das ist mit dem Ausblenden nicht zugewiesener Tickets gewollt. Sie übernehmen Tickets über den Benachrichtigungskanal.
- **Der Kanal wird nicht umbenannt:** Discord begrenzt, wie oft ein Kanal umbenannt werden kann. Der neue Name kann daher später erscheinen.

## Verwandte Seiten {#related}

- [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue)
- [Ticket-Themen](/de/docs/support-bot/ticket-system/ticket-topics)
- [Starter-Guide für dein Team](/de/docs/support-bot/ticket-system/basics)
