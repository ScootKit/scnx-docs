---
sidebar_position: 4
title: "Support-Bot-Formulare: Ticket-Fragen, Dropdowns, Datei-Upload"
description: Frag Mitglieder vor oder während eines Discord-Support-Tickets mit Formularen ab, inklusive Textfeldern, Dropdowns, Checkboxen und Datei-Upload.
sidebar_label: "Formulare"
---

# Formulare

## Funktionen {#features}

- Richte Formulare ein, um Informationen von Nutzern abzufragen.
- Passe Fragen und Erscheinungsbild des Dialogs selbst an.
- Sende ein Formular ohne viel Aufwand per Befehl in ein Ticket.
- Erfordere optional das Ausfüllen eines Formulars, bevor Nutzer in Modmail oder dem Ticket-System fortfahren können.
- Sperre Ticket-Kanäle, bis das Formular abgesendet wurde (nur Ticket-System).

## Einrichtung {#setup}

- Besuche die Seite [Formulare](https://scnx.app/glink?page=support-system/forms) in deinem Dashboard.
- [Konfiguriere](#main-configuration) verfügbare Optionen.
- Erstelle ein neues Formular, indem du auf den Knopf "Neues Formular erstellen" klickst.
- [Konfiguriere](#manage-forms) verfügbare Optionen für das entsprechende Formular.
- Erstelle eine neue Formular-Frage, indem du in der [Konfiguration](#main-configuration) auf den Knopf "Formular bearbeiten" und anschließend auf "Feld hinzufügen" klickst.
- [Konfiguriere](#manage-forms-questions) verfügbare Optionen für die entsprechende Formular-Frage.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                             | Beschreibung                                     |
| ------------------------------------------------------------------ | ------------------------------------------------ |
| `/ticket form form:<FormName>`<br/>`/modmail form form:<FormName>` | Sendet ein Formular in das entsprechende Ticket. |

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                                         | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dialog-Öffnen-Knopf                                          | Dieser Text wird im Knopf zum Öffnen des Formulars angezeigt, der an die Nachricht vom [`/ticket form`](#commands)-Befehl angehängt wird.                                                                                                                                                                                                                                                                                                             |
| Dialog-Nachricht (Modmail)                                   | Diese Nachricht wird gesendet, wenn ein Nutzer in einem Modmail-Ticket aufgefordert wird, ein Formular auszufüllen.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn Modmail aktiviert ist._</blockquote></details></small>                                                                                                                                                                                       |
| Formular-Absendung erfordern (Modmail)                       | Wenn aktiviert, können Nutzer in Modmail nicht fortfahren, bis das Formular abgesendet wurde.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn Modmail aktiviert ist._</blockquote></details></small>                                                                                                                                                                                                             |
| Ticket-Formular-Nachricht (Ticket-System)                    | Diese Nachricht wird im Ticket-Kanal gesendet, wenn ein Formular angefordert wird.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn das Ticket-System aktiviert ist._</blockquote></details></small>                                                                                                                                                                                                              |
| Kanal bis zum Absenden des Formulars sperren (Ticket-System) | Wenn aktiviert, kann der Nutzer im Ticket-Kanal keine Nachrichten senden, bis das Formular abgesendet wurde.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn das Ticket-System aktiviert ist._</blockquote></details></small>                                                                                                                                                                                    |
| Zusätzliche Ticket-Mitglieder dürfen Formulare absenden      | Wenn aktiviert, können zusätzliche Ticket-Mitglieder (nicht nur der Ticket-Ersteller) Formulare im Ticket absenden.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn das Ticket-System aktiviert ist und "Zusätzliche Ticket-Mitglieder erlauben" in der [Ticket-System-Konfiguration](/de/docs/support-bot/ticket-system/configuration#additional-ticket-members) aktiviert ist._</blockquote></details></small> |

### Formulare verwalten {#manage-forms}

| Feld                       | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Formular-Name              | Dieser Text wird als Titel deines Formulars und im Formular-Auswahlmenü angezeigt.                                                                                                                                                                                                                                                                                                                                                                                                                |
| Dialog                     | Diese Fragen werden im Formular angezeigt. Mehr Infos zum Einstellen der Formular-Fragen findest du [hier](#manage-forms-questions).                                                                                                                                                                                                                                                                                                                                                              |
| Eigene Absendungsnachricht | Falls gesetzt, wird diese Nachricht dem Nutzer nach dem Absenden des Formulars angezeigt. Falls nicht gesetzt, wird eine Standard-Bestätigungsnachricht verwendet.<br/><small><details><summary>Verfügbare Platzhalter</summary><blockquote>`%formName%` (Formularname), `%field1%` / `%field2%` / ... (Feldwerte), `%field1_name%` / `%field2_name%` / ... (Feldbezeichnungen), `%userID%`, `%tag%`, `%username%`, `%avatarUrl%`, `%mention%` (Ticket-Ersteller).</blockquote></details></small> |

### Formular-Fragen verwalten {#manage-forms-questions}

| Feld                       | Beschreibung                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| Label                      | Dieser Text wird als Titel deiner Frage angezeigt.                                             |
| Feld-Typ                   | Was das Mitglied ausfüllt, siehe [Feldtypen](#question-types).                                 |
| Platzhalter                | Dieser Text wird als Platzhalter im Eingabe-Feld verwendet.                                    |
| Ist dieses Feld notwendig? | Wenn aktiviert, muss der Nutzer dieses Feld ausfüllen.                                         |
| Minimale Eingabelänge      | Diese Anzahl an Zeichen muss der Nutzer mindestens eingeben, um den Dialog absenden zu können. |
| Maximale Eingabelänge      | Diese Anzahl an Zeichen darf der Nutzer maximal eingeben, um den Dialog absenden zu können.    |

![Der Formular-Editor mit den Einstellungen der Fragen links und einer Vorschau des Fehlerbericht-Formulars rechts](@site/docs/assets/support-bot/form-editor-de.png)

## Welche Feldtypen kann ein Formular haben? {#question-types}

| Feldtyp                                                    | Wofür                                                          | Grenzen                                |
| ---------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------- |
| Texteingabe                                                | Kurze Antworten oder längere Beschreibungen                    |                                        |
| Dropdown                                                   | Auswahl aus deiner eigenen Liste, etwa ein Produkt             | Bis zu 25 Optionen                     |
| Optionsfeld-Gruppe                                         | Genau eine Auswahl, direkt im Formular sichtbar                | Bis zu 10 Optionen                     |
| Checkbox-Gruppe                                            | Mehrere Auswahlen                                              | Bis zu 10 Optionen                     |
| Checkbox                                                   | Ein einfaches Ja oder Nein, etwa "Ich habe die Regeln gelesen" | Kann nicht als Pflicht markiert werden |
| Nutzer-, Rollen-, Kanal- oder "Nutzer oder Rollen"-Auswahl | Jemanden oder etwas auf deinem Server auswählen                | Siehe Hinweis unten                    |
| Datei-Upload                                               | Screenshots, Rechnungen oder Logdateien                        | Bis zu 10 Dateien pro Feld             |
| Textanzeige                                                | Eine Erklärung zwischen deinen Fragen, ohne Antwort            |                                        |

Ein Formular kann bis zu fünf Felder haben, Textanzeigen mitgezählt. Das ist eine Grenze von Discord. Brauchst du mehr, sende mit `/ticket form` oder `/modmail form` ein zweites Formular ins Ticket.

In einer Modmail-DM gibt es keinen Server zum Auswählen, deshalb erscheinen Nutzer-, Rollen- und Kanal-Auswahl dort als einfaches Textfeld.

## Beispiel: ein Formular für Fehlerberichte {#example}

1. Lege auf der Seite [Formulare](https://scnx.app/glink?page=support-system/forms) ein Formular `Fehlerbericht` an.
2. Füge ein **Dropdown** "Wo tritt der Fehler auf?" mit den Optionen `Spiel`, `Website` und `Discord` hinzu und mache es zur Pflicht.
3. Füge eine **Texteingabe** "Was ist passiert?" hinzu (langes Feld, Pflicht).
4. Füge einen **Datei-Upload** "Screenshot" hinzu (keine Pflicht).
5. Wähle das Formular in deinem [Ticket-Thema](/de/docs/support-bot/ticket-system/ticket-topics) für Fehler aus und aktiviere **Absendung eines Formulars vor Öffnen verlangen**, damit Mitglieder es beim Öffnen des Tickets ausfüllen.
6. Speichere und lade deinen Bot neu.

## Warum erscheint das Formular nicht? {#form-not-appearing}

- **Das Thema verlangt es nicht:** Beim Öffnen eines Tickets erscheint ein Formular nur, wenn im Thema das Formular ausgewählt **und** **Absendung eines Formulars vor Öffnen verlangen** aktiviert ist. Sonst sendest du es mit `/ticket form` oder `/modmail form`.
- **Ein Feld fehlt:** Ein Dropdown, eine Optionsfeld- oder Checkbox-Gruppe ohne Optionen wird weggelassen, ebenso alles nach dem fünften Feld.
- **Änderungen sind nicht zu sehen:** Speichere und lade deinen Bot neu.
