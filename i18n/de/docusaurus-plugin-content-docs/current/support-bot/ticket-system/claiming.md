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

- Erstelle einen privaten Textkanal für Zuweisungsbenachrichtigungen auf deinem Discord-Server.
- Besuche die Seite [Ticket-Claiming](https://scnx.app/glink?page=support-system/ticket-system/claiming) in deinem Dashboard.
- [Konfiguriere](#configuration) verfügbare Optionen.

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                                                                                     | Beschreibung                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ticket-Claiming aktivieren?                                                                              | Aktiviert oder deaktiviert die Funktion für das Ticket-System.                                                                                                                                                                                |
| Ticket-Zuweisungsbenachrichtigung                                                                        | In diesen Kanal wird die Zuweisungsbenachrichtigung bei Erstellung eines neuen Tickets gesendet.                                                                                                                                              |
| Ticket-Kanal sperren, bevor ein Ticket zugewiesen wird?                                                  | Wenn aktiviert, wird der Ticket-Kanal vor Zuweisen eines Tickets gesperrt.                                                                                                                                                                    |
| Tickets, die einem Teammitglied nicht zugewiesen sind, ausblenden                                        | Wenn aktiviert, werden Teammitgliedern nur zugewiesene Tickets angezeigt.                                                                                                                                                                     |
| Teammitgliedern erlauben, zugewiesene Teammitglieder zu entfernen oder andere Teammitglieder zuzuweisen? | Wenn aktiviert, können Teammitglieder andere Teammitglieder mit dem Befehl `/ticket assign` dem Ticket zuweisen oder die Zuweisung entfernen.                                                                                                 |
| Tickets umbenennen, wenn sie geclaimt werden?                                                            | Wenn aktiviert, wird der Name des Ticket-Kanals nach einer erfolgreichen Zuweisung umbenannt.                                                                                                                                                 |
| Name, zu welchem das Ticket beim Claim umbenannt werden soll                                             | Dieser Text wird als Name für den Ticket-Kanal verwendet.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Tickets umbenennen, wenn sie geclaimt werden?" aktiviert ist._</blockquote></details></small> |

### Erweiterte Nachrichten-Konfiguration {#advanced-message-configuration}

| Feld                                                | Beschreibung                                                                                                                                                                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zuweisung Ausstehend Nachricht                      | Diese Nachricht wird bei ausstehender Zuweisung in den Ticket-Kanal gesendet.                                                                                                                                                                           |
| Zuweisungsknopf im Ticket anzeigen                  | Wenn aktiviert, wird ein Knopf zum Zuweisen zur Ticket-Nachricht hinzugefügt.                                                                                                                                                                           |
| Zuweisungsknopf-Text                                | Dieser Text wird auf dem Zuweisungsknopf unter der Ticket-Nachricht angezeigt.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn „Zuweisungsknopf im Ticket anzeigen" aktiviert ist._</blockquote></details></small> |
| Zuweisungsnachricht                                 | Diese Nachricht wird bei erfolgreicher Zuweisung in den Ticket-Kanal gesendet.                                                                                                                                                                          |
| Ticketbenachrichtigungsnachricht für Teammitglieder | Diese Nachricht wird bei Erstellung eines neuen Tickets in den [konfigurierten](#main-configuration) Kanal gesendet.                                                                                                                                    |
