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
- Erstelle eine neue Feedback-Frage, indem du in der [Konfiguration](#main-configuration) auf den Knopf "Feedback-Fragen bearbeiten" und anschließend auf "Feld hinzufügen" klickst.
- [Konfiguriere](#manage-feedback-questions) verfügbare Optionen für die entsprechende Feedback-Frage.

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                              | Beschreibung                                                                                                   |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Aktiviere Support-Bewertungen                     | Fragt Mitglieder nach dem Schließen ihres Tickets nach einer Bewertung. Die Anfrage kommt als Direktnachricht. |
| Feedback-Nachricht                                | Die Direktnachricht mit dem Bewertungsmenü (1 bis 5 Sterne).                                                   |
| Einreichungsnachricht                             | Ersetzt die Feedback-Nachricht, nachdem bewertet wurde.                                                        |
| Feedback-Fragen bearbeiten                        | Fragen im Dialog, bevor die Bewertung abgeschickt wird. Ein Discord-Dialog fasst bis zu 5 Felder.              |
| Anonymisiere Feedback                             | Der Bot speichert nicht, wer bewertet hat, und postet Antworten in Zehnerpaketen in deinen Kanal.              |
| Antworten in einen Kanal senden                   | Postet Antworten in einen Kanal.                                                                               |
| Kanal in den die Antworten gesendet werden sollen | Nur sichtbar, wenn das Senden aktiv ist.                                                                       |
| Benachrichtigungsnachricht anpassen?              | Eigene Nachricht statt der automatisch erzeugten.                                                              |
| Feedback-Benachrichtigungsnachricht               | Deine Nachricht für neue Bewertungen.                                                                          |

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

## Häufige Probleme {#common-problems}

- **Ein Mitglied hat keine Bewertungsanfrage bekommen:** Wahrscheinlich sind Direktnachrichten von Servermitgliedern deaktiviert, oder das Ticket wurde still geschlossen.
- **Im Kanal erscheint nichts:** Bei anonymem Feedback werden Antworten erst gepostet, wenn zehn zusammengekommen sind. Prüfe auch, ob der Bot im Kanal schreiben darf.
