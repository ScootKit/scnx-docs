---
sidebar_position: 6
title: "Ticket-Bewertungen: Optionen und Feedback-Fragen"
description: Sammle Sternebewertungen und eigenes Feedback von Nutzern nach dem Schließen von Support-Tickets  - mit optionaler Anonymisierung.
sidebar_label: "Support-Bewertungen"
---

# Support-Bewertungen

## Funktionen {#features}

- Gib deinen Mitgliedern die Möglichkeit, ihre Support-Erfahrung zu bewerten.
- Sende die Antworten in einen Kanal, um Teammitgliedern ihre Bewertungen zur Verfügung zu stellen.
- Erstelle deine eigenen Fragen und passe die Nachrichten an.
- Anonymisiere Feedback, um Nutzern eine privatere Feedback-Möglichkeit zu bieten.

## Einrichtung {#setup}

- Besuche die Seite [Support-Bewertungen](https://scnx.app/glink?page=support-system/ticket-system/support-feedback) in deinem Dashboard.
- [Konfiguriere](#main-configuration) verfügbare Optionen.
- Erstelle eine neue Feedback-Frage, indem du in der [Konfiguration](#main-configuration) auf den Knopf "Fragen bearbeiten" und anschließend auf "Feld hinzufügen" klickst.
- [Konfiguriere](#manage-feedback-questions) verfügbare Optionen für die entsprechende Feedback-Frage.

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                               | Beschreibung                                                                                                                                                                                                                                                                |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aktiviere Support-Bewertungen                      | Aktiviert oder deaktiviert die Funktion für das Ticket-System.                                                                                                                                                                                                              |
| Feedback-Nachricht                                 | Diese Nachricht wird nach Schließen eines Tickets an den Nutzer gesendet.                                                                                                                                                                                                   |
| Eingereichte Nachricht                             | Diese Nachricht wird nach Abgabe der Bewertung aus der Feedback-Nachricht editiert.                                                                                                                                                                                         |
| Feedback-Fragen bearbeiten                         | Diese Fragen werden im Bewertungs-Dialog angezeigt.<br/><small><details><summary>Hinweis</summary><blockquote>_Wie du Feedback-Fragen bearbeitest, erfährst du [hier](#manage-feedback-questions)._</blockquote></details></small>                                          |
| Anonymisiere Feedback                              | Wenn aktiviert, werden Bewertungen nicht mit Nutzer-IDs verknüpft.                                                                                                                                                                                                          |
| Antworten in einen Kanal senden                    | Wenn aktiviert, werden eingereichte Bewertungen in einen Kanal gesendet.                                                                                                                                                                                                    |
| Kanal, in den die Antworten gesendet werden sollen | In diesen Kanal werden eingereichte Bewertungen gesendet.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Antworten in einen Kanal senden" aktiviert ist._</blockquote></details></small>                                             |
| Benachrichtigungsnachricht anpassen?               | Wenn aktiviert, kann die Benachrichtigungsnachricht für eingereichte Bewertungen angepasst werden.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Antworten in einen Kanal senden" aktiviert ist._</blockquote></details></small>    |
| Feedback-Benachrichtigungsnachricht                | Diese Nachricht wird bei einer neu eingereichten Bewertung in den konfigurierten Kanal gesendet.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Benachrichtigungsnachricht anpassen?" aktiviert ist._</blockquote></details></small> |

### Feedback-Fragen verwalten {#manage-feedback-questions}

| Feld                       | Beschreibung                                                                                                |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Label                      | Dieser Text wird als Titel der Frage angezeigt.                                                             |
| Feld-Typ                   | Je nach Auswahl haben Nutzer ein kleines oder großes Feld (erlaubt Umbrüche) für die Eingabe zur Verfügung. |
| Platzhalter                | Dieser Text wird als Platzhalter im Eingabe-Feld angezeigt.                                                 |
| Ist dieses Feld notwendig? | Wenn aktiviert, müssen Nutzer dieses Feld ausfüllen.                                                        |
| Minimale Eingabelänge      | Diese Anzahl an Zeichen müssen Nutzer zum Absenden mindestens eingeben.                                     |
| Maximale Eingabelänge      | Diese Anzahl an Zeichen dürfen Nutzer zum Absenden maximal eingeben.                                        |

## Bewertungen ansehen {#view-ratings}

Alle Bewertungen findest du auf der Seite [Feedback](/de/docs/support-bot/general/feedback) in deinem Dashboard.
