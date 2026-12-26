---
title: "Ticket-System-Modul: Themen und Konfiguration"
sidebar_label: "Ticket-System"
description: "Felder und Befehle des Ticket-System-Moduls im Eigenen Bot: Ticket-Themen, Erstellungs-Nachricht, Ticketrollen, Log-Kanal, Protokolle und Kontextmenü-Befehle."
---

# Ticket-System

Erlaube deinen Mitgliedern, das Serverteam deines Servers zu kontaktieren!

<ModuleOverview moduleName="tickets" />

:::info
Du suchst nach einem professionellen Support-System mit Ticket-Zuweisungen, Ticket-Themen, Formularen und mehr?
Siehe dir unseren [SCNX Modmail Bot](https://modmail.net) an - ab <PlanPrice plan="UNLIMITED" type="MONTHLY"/> (oder <PlanPrice plan="UNLIMITED" type="YEARLY"/>).
:::

## Wofür ist das gut? {#use-case}

Mitglieder fragen im öffentlichen Chat um Hilfe oder melden dort andere. Mit Tickets bekommt jeder Fall einen privaten Kanal für die Person und dein Team, und beim Schließen ein Transkript.

## Funktionen {#features}

- Nutzer können ein Ticket öffnen, indem sie einen Knopf unter einer einstellbaren Nachricht klicken.
- Erstelle mehrere Ticket-Themen mit unabhängiger Konfiguration.
- Lasse automatisch Ticket-Protokoll erstellen.
- Kopiere optional die Berechtigungsüberschreibungen der Ticket-Kategorie auf neue Ticket-Kanäle.

## Einstellung {#setup}

1. Erstelle eine Kategorie auf deinem Server, in der die Tickets erstellt werden sollen. Der Bot muss in dieser Kategorie Kanäle erstellen und verwalten können und braucht dort die Berechtigung **Nachrichten anpinnen**. Über den Einladungslink von SCNX bekommt dein Bot die Berechtigung **Administrator**. Lass sie ihm: Ticket-Kanäle sind privat, und der Bot ist darauf angewiesen, um darin arbeiten zu können.
2. Erstelle einen Kanal, in welchem deine Nutzer ein Ticket erstellen können, indem sie einen Knopf unter einer Nachricht klicken.
3. [Stelle das Modul ein](#configuration).
4. Sobald du das Modul fertig eingestellt hast, kannst du einfach die Konfiguration neuladen, um die Ticket-Erstellungs-Nachricht automatisch senden zu lassen.

## Nutzung {#usage}

- Nutzer können ein neues Ticket öffnen, indem sie auf einen Knopf unter der Ticket-Erstellungs-Nachricht klicken. Pro Ticket-Kategorie kann jeder Nutzer ein offenes Ticket haben.
- Wenn ein Ticket erstellt wird, erstellt der Bot einen neuen Kanal in der eingestellten Kategorie mit den eingestellten Berechtigungen und Erwähnungen.
- Teammitglieder und der Nutzer, der das Ticket erstellt hat, kann das Ticket mit dem Knopf "Ticket schließen" unter der ersten (und angepinnten) Nachricht des Kanals schließen.
- Ticket-Teilnehmer (dein Team und der Nutzer, der das Ticket geöffnet hat) können im Ticket-Kanal Dateien anhängen und Links einbetten.
- Nachdem das Ticket geschlossen wurde, wird der Bot ein [Protokoll](#transcript-limits) mit den letzten Nachrichten erstellen. Es wird in den eingestellten Log-Kanal (sonst in den allgemeinen Log-Kanal des Bots) und an den Nutzer gesendet (falls aktiviert). Der Ticket-Kanal wird 20 Sekunden nach dem Schließen gelöscht.

## Befehle {#commands}

| Befehl                        | Typ                       | Beschreibung                                                                                                                                                                                    |
| ----------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Create Ticket About Message` | Nachrichten-Kontextbefehl | Öffnet ein Ticket zur ausgewählten Nachricht, mit dem ersten konfigurierten Ticket-Typ. Das Ticket verlinkt auf die Nachricht und zitiert ihren Inhalt. Für alle verfügbar.                     |
| `Close Ticket`                | Nachrichten-Kontextbefehl | Schließt das Ticket, in dem sich die ausgewählte Nachricht befindet, wie der "Close Ticket"-Knopf. Erfordert die Berechtigung **Kanäle verwalten**. Funktioniert nur in offenen Ticket-Kanälen. |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

In dieser Datei kannst du die Ticket-Kategorie einstellen. Jede Kategorie hat ihre eigene Ticket-Erstellungs-Nachricht, welche in den eingestellten Kanal gesendet wird. Die Ticket-Kategorie wird unabhängig von den anderen Kategorien agieren. Du kannst die [Datei in deinem Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=tickets|config) öffnen, um loszulegen.

Es ist nicht möglich, mehrere Ticket-Kategorien in einer Ticket-Erstellungs-Nachricht zu senden. Wenn du kein PRO Nutzer bist und die Felder eine andere Sprache haben sollten, kannst du die [Sprache von deinem Bot wechseln](/docs/scnx/guilds/bots#bot-language).

| Feld                                                            | Beschreibung                                                                                                                                                                                                                                                                                               |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                                                            | Name der Ticket Kategorie. Dies wird deinen Nutzer und deine Team-Mitglieder angezeigt.                                                                                                                                                                                                                    |
| Ticketerstellungs-Kategorie                                     | Neue Ticket-Kanäle werden in der hier ausgewählten Kategorie auf deinem Discord-Server erstellt.                                                                                                                                                                                                           |
| Ticketerstellungs-Kanal                                         | Die Ticket-Erstellungsnachricht wird in diesen Kanal gesendet. Nutzer können ein Ticket erstellen, indem sie auf den Knopf unter der Nachricht klicken.                                                                                                                                                    |
| Ticketrollen                                                    | Diese Rollen werden erwähnt, wenn ein neues Ticket geöffnet wurde und diesen Rollen wird Zugriff auf erstellte Ticket-Kanäle gegeben.                                                                                                                                                                      |
| Kategorieberechtigungen kopieren                                | Wenn aktiviert, werden beim Öffnen eines Tickets die Berechtigungsüberschreibungen der "Ticketerstellungs-Kategorie" auf den neuen Ticket-Kanal kopiert (`@everyone` bleibt weiterhin ausgeschlossen). Standardmäßig deaktiviert. Spätere Änderungen an der Kategorie werden nicht automatisch übernommen. |
| Log-Kanal                                                       | Das Protokoll wird in diesen Kanal gesendet, nachdem ein Ticket geschlossen wurde.                                                                                                                                                                                                                         |
| Log-Nachrichten stumm senden                                    | Wenn aktiviert, wird die Log-Nachricht eines geschlossenen Tickets weiterhin gesendet, löst aber keine Benachrichtigungen aus. Gilt auch, wenn diese Kategorie keinen Log-Kanal hat und der bot-weite Log-Kanal verwendet wird. Standardmäßig aus.                                                         |
| Ticketerstellungs-Nachricht                                     | Diese Nachricht wird in den "Ticketerstellungs-Kanal" gesendet und Nutzer können mit einem Knopf unter der Nachricht ein neues Ticket öffnen.                                                                                                                                                              |
| Nach Schließen des Tickets PN an Nutzer senden                  | Falls aktiviert, werden die Nutzer eine PN nach Schließung des Tickets erhalten.                                                                                                                                                                                                                           |
| Nutzer PN                                                       | <i>Nur sichbar wenn "Nach Schließen des Tickets PN an Nutzer senden" aktiviert ist.</i><br/>Diese Nachricht wird der Nutzer per Privatnachricht erhalten, nachdem sein Ticket geschlossen wurde. Platzhalter: `%transcriptURL%` (Link zum Protokoll) und `%type%` (Name der Ticket-Kategorie).             |
| Ticket-Erstellt Nachricht                                       | Diese Nachricht wird in ein Ticket gesendet, nachdem es erstellt wurde. Darunter kommt der Knopf zum Schließen. Platzhalter: `%id%`, `%userMention%`, `%userTag%`, `%rolePings%` (erwähnt die Ticketrollen), `%ticketTopic%` (Name der Kategorie). Zum Ändern brauchst du unseren Professional-Plan.       |
| Ticketerstellungs-Button                                        | Dies wird der Inhalt des Knopfes unter der Ticketerstellungs-Nachricht sein.                                                                                                                                                                                                                               |
| Ticketschließungs-Button                                        | Dies wird der Inhalt des Knopfes unter der Ticketschließungs-Nachricht sein, der das Ticket schließt.                                                                                                                                                                                                      |
| Emoji des Ticketerstellungs-Buttons / Ticketschließungs-Buttons | Optionales Emoji auf den beiden Buttons. Leer lassen für keines.                                                                                                                                                                                                                                           |
| Farbe des Ticketerstellungs-Buttons / Ticketschließungs-Buttons | Blau (Standard), Grau, Grün oder Rot.                                                                                                                                                                                                                                                                      |

## Wer kann ein Ticket sehen? {#who-can-see}

Der neue Kanal heißt wie das Mitglied. Das Mitglied und die "Ticketrollen" sehen ihn, können schreiben, Dateien anhängen, Links einbetten und den Verlauf lesen. `@everyone` sieht ihn nicht. Wer die Berechtigung "Administrator" hat, sieht jedes Ticket, weil Discord diesen Zugriff immer gewährt.

Ist "Kategorieberechtigungen kopieren" aktiv, werden auch Rollen und Mitglieder mit eigenen Rechten auf der Kategorie übernommen. Prüfe die Kategorie also, bevor du die Option einschaltest.

## Beispiel-Einrichtung {#example}

Eine Support- und eine Melde-Kategorie:

| Einstellung                                    | Wert             |
| ---------------------------------------------- | ---------------- |
| Name                                           | `Support`        |
| Ticketerstellungs-Kategorie                    | `Offene Tickets` |
| Ticketerstellungs-Kanal                        | `#hilfe`         |
| Ticketrollen                                   | `Supporter`      |
| Log-Kanal                                      | `#ticket-log`    |
| Nach Schließen des Tickets PN an Nutzer senden | Aktiviert        |

Lege eine zweite Kategorie `Meldung` mit eigenem Kanal und eigenen Rollen an.

## Was steht im Ticket-Protokoll? {#transcript-limits}

- **Nur die letzten 100 Nachrichten** des Tickets. Ältere Nachrichten eines längeren Tickets fehlen im Protokoll.
- **Nur Text.** Anhänge, Bilder und Embeds sind nicht enthalten.
- Der Link läuft **nach einem Jahr** ab.

Der Ticket-Kanal wird 20 Sekunden nach dem Schließen gelöscht, eine Option dagegen gibt es nicht. Brauchst du den ganzen Verlauf eines langen Tickets, etwa für einen Streitfall, sichere ihn, bevor du das Ticket schließt. Unser [Support Bot](/de/docs/support-bot/ticket-system/intro) hat eigene Ticket-Logs.

## Was kann das Modul nicht? {#limits}

Dieses Modul öffnet und schließt Tickets. Übernehmen, Zuweisen, Prioritäten, Wiedereröffnen und automatisches Schließen inaktiver Tickets gibt es nicht. Solche Abläufe bietet unser [Support Bot](/de/docs/support-bot/feature-comparison).

## Fehlerbehebung {#troubleshooting}

### Warum fehlt die Nachricht mit dem Button zum Erstellen eines Tickets? {#no-panel}

Der "Ticketerstellungs-Kanal" jeder Kategorie muss ein normaler Textkanal sein, den der Bot sieht. Fehlt einer, wird das ganze Modul deaktiviert. Korrigiere den Kanal, prüfe, dass keine leere Kategorie in der Konfiguration steht, und lade die Konfiguration neu.

### Warum passiert beim Klick auf den Button nichts oder es kommt ein Fehler? {#no-channel}

- **Dem Bot fehlt eine Berechtigung:** Prüfe, ob seine Rolle noch "Administrator" aus dem Einladungslink von SCNX hat. Ohne sie kann er den privaten Ticket-Kanal nicht einrichten oder nicht darin schreiben.
- **Die Kategorie oder der Server ist voll:** Discord erlaubt 50 Kanäle pro Kategorie und 500 pro Server. Schließe alte Tickets oder wähle eine andere Kategorie.
- **Der Button gehört zu einer entfernten Kategorie:** Lösche diese alte Nachricht.

### Warum meldet der Bot, dass schon ein Ticket offen ist? {#existing-ticket}

Jedes Mitglied kann pro Kategorie ein offenes Ticket haben. Die Antwort verlinkt darauf. Schließe es, um ein neues zu öffnen. Wurde der Kanal von Hand gelöscht, kann das Mitglied einfach ein neues Ticket öffnen.

### Warum erscheint kein Protokoll im Log-Kanal? {#no-transcript}

Prüfe den "Log-Kanal" der Kategorie und ob der Bot ihn sieht, dort schreiben und Links einbetten darf. Ohne eigenen Log-Kanal wird der allgemeine Log-Kanal des Bots genutzt. Ist der Kanal des geschlossenen Tickets noch da, korrigiere den Log-Kanal, sichere, was du aus dem Ticket brauchst, und lösche den Kanal von Hand.

### Warum bekam das Mitglied keine PN? {#no-dm}

"Nach Schließen des Tickets PN an Nutzer senden" muss in der Kategorie aktiv sein, und das Mitglied muss Direktnachrichten vom Server zulassen.

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jedes neue Ticket gespeichert, das durch das Klicken des Knopfes erstellt wird:

- Eine eindeutige Identifikationsnummer des Datenbankeintrags.
- Ob das Ticket geschlossen wurde.
- Die Discord-ID des Nutzers, der das Ticket erstellt hat.
- Die Discord-ID des Kanals, in welchem die Nachricht gesendet wurde.
- Wenn das Ticket bereits geschlossen wurde: Die URL des Ticket-Protokolls.
- Die Anzahl der Nachrichten in dem Ticket.
- Jeder zusätzlicher Nutzer, der zum Ticket hinzugefügt wurde (momentan nicht unterstützt).
- Die Kategorie des Tickets.
- Metadata über den Eintrag (wann er erstellt und zuletzt geändert wurde).

Die folgenden Daten werden über die Ticketerstellungs-Nachricht (mit denen Nutzer Tickets öffnen können) gespeichert:

- Eine eindeutige Identifikationsnummer des Datenbankeintrags.
- Die ID der Nachricht.
- Die ID des Kanals, in welchem die Nachricht gesendet wurde.
- Die Kategorie des Tickets.
- Metadata über den Eintrag (wann er erstellt und zuletzt geändert wurde).

Ticket-Protokolle werden verschlüsselt und dann auf [ScootKit Paste](https://paste.scootkit.com) hochgeladen, einem Dienst, der auf [PrivateBin](https://github.com/PrivateBin/PrivateBin) basiert. Das bedeutet, dass Scootkit Ticket-Protokolle nicht entschlüsseln kann. Ticket-Protokolle werden in deinem Browser entschlüsselt, wenn du auf die URL klickst. Das dient der Sicherheit deiner Nutzer. Ticket-Protokolle werden nach einem Jahr automatisch gelöscht.

Du kannst keine Tickets aus der Datenbank löschen.
Um alle Daten über Tickets zu löschen, [lösche die Modul-Datenbank](/docs/custom-bot/additional-features#reset-module-database).
