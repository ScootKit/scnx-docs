---
sidebar_position: 5
title: "Modmail-Claiming: Befehle und Einstellungen"
description: "Ticket-Claiming für Modmail: Befehle zum Zuweisen von Tickets, automatische Zuweisung bei der ersten Antwort und Sichtbarkeit geclaimter Tickets."
sidebar_label: "Ticket-Claiming"
---

# Ticket-Claiming

## Funktionen {#features}

- Aktiviere das Claimen von Tickets, um zu verhindern, dass Tickets doppelt bearbeitet werden.
- Weise dem ersten Teammitglied, das antwortet, automatisch das Ticket zu.
- Verlange einen Claim, bevor jemand antworten kann.
- Konfiguriere, ob nicht zugewiesene Teammitglieder geclaimte Tickets einsehen oder darin schreiben können.

:::tip
Soll dein Team Tickets der Reihe nach bearbeiten? Verwende die [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue).
:::

## Einrichtung {#setup}

- Besuche die Seite [Ticket-Claiming](https://scnx.app/glink?page=support-system/modmail/claiming) in deinem Dashboard.
- [Konfiguriere](#configuration) verfügbare Optionen.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                        | Beschreibung                                                |
| ----------------------------- | ----------------------------------------------------------- |
| `/modmail claim`              | Claimt das aktuelle Ticket und weist es dir zu.             |
| `/modmail remove-claim`       | Entfernt deine Zuweisung vom aktuellen Ticket.              |
| `/modmail assign user:<User>` | Weist einem bestimmten Teammitglied das aktuelle Ticket zu. |

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                                                     | Beschreibung                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ticket-Claiming aktivieren?                                              | Aktiviert oder deaktiviert die Claiming-Funktion für dein Modmail-System.                                                                                                                                                                                                                                             |
| Ticket-Claiming verlangen?                                               | Wenn aktiviert, müssen Teammitglieder ein Ticket claimen, bevor sie darauf antworten können.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small>                                                        |
| Zugewiesene Tickets sind für alle Team-Mitglieder sichtbar               | Wenn aktiviert, können alle Teammitglieder geclaimte Ticket-Kanäle sehen. Wenn deaktiviert, kann nur das zugewiesene Teammitglied sie sehen.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small>        |
| Nicht-Zugewiesene Teammitglieder können in zugewiesene Tickets schreiben | Wenn aktiviert, können nicht-zugewiesene Teammitglieder in geclaimten Ticket-Kanälen schreiben (Nachrichten werden nicht an den Nutzer übertragen).<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small> |
| Entferne zugewiesenes Teammitglied bei /transfer                         | Wenn aktiviert, wird das zugewiesene Teammitglied entfernt, wenn das Ticket in ein anderes Thema verschoben wird.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small>                                   |
| Automatisch Teammitglied zuweisen, der als Erstes eine Nachricht schickt | Wenn aktiviert, wird das erste Teammitglied, das im Ticket-Kanal antwortet, automatisch als verantwortliches Teammitglied zugewiesen.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small>               |

### Erweiterte Nachrichten-Konfiguration {#advanced-message-configuration}

| Feld                                                                                | Beschreibung                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nachricht an den Nutzer senden, wenn ein Teammitglied seinem Ticket zugewiesen wird | Wenn aktiviert, wird dem Nutzer eine Nachricht gesendet, wenn ein Teammitglied zugewiesen wird.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small>                                                        |
| Zuweisungsnachricht                                                                 | Diese Nachricht wird dem Nutzer gesendet, wenn ein Teammitglied seinem Ticket zugewiesen wird.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Nachricht an den Nutzer senden, wenn ein Teammitglied seinem Ticket zugewiesen wird" aktiviert ist._</blockquote></details></small> |
| Nachricht an Nutzer senden, wenn Teammitglied von seinem Ticket entfernt wird       | Wenn aktiviert, wird dem Nutzer eine Nachricht gesendet, wenn ein Teammitglied vom Ticket entfernt wird.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming aktivieren?" aktiviert ist._</blockquote></details></small>                                               |
| Entfernungsnachricht                                                                | Diese Nachricht wird dem Nutzer gesendet, wenn die Zuweisung entfernt wird.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Nachricht an Nutzer senden, wenn Teammitglied von seinem Ticket entfernt wird" aktiviert ist._</blockquote></details></small>                          |
| Nachricht an Nutzer senden, wenn kein Teammitglied zugewiesen ist                   | Wenn aktiviert, wird dem Nutzer eine Nachricht gesendet, während noch kein Teammitglied zugewiesen wurde.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Ticket-Claiming verlangen?" aktiviert ist._</blockquote></details></small>                                               |
| Zuweisung-Ausstehend-Nachricht                                                      | Diese Nachricht wird gesendet, während das Ticket darauf wartet, von einem Teammitglied geclaimed zu werden.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Nachricht an Nutzer senden, wenn kein Teammitglied zugewiesen ist" aktiviert ist._</blockquote></details></small>     |
