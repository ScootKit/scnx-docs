---
title: "Invite-Tracking-Modul: Befehl, Log-Kanal, Daten"
sidebar_label: "Invite-Tracking"
description: "Beschreibt /trace-invites, den Log-Kanal für neue Beitritte, benötigte Berechtigungen und gespeicherte Einladungsdaten. Mit Hinweis zu den Discord-Richtlinien."
---

# Invite-Tracking

Überprüfe, wer wen eingeladen hat

<ModuleOverview moduleName="invite-tracking" />

:::warning Informationen zu Richtlinien
Die Verwendung dieses Moduls, um Nutzer für das Einladen anderer Nutzer zu belohnen, verstößt gegen die [Discord Entwickler-Richtlinie](https://discord.com/developers/docs/policies-and-agreements/developer-policy) und unsere [Nutzungsbedingungen](https://scootk.it/scnx-tos).
Verstöße werden dazu führen, dass dein Server und Account von SCNX gesperrt werden. Missbrauch kannst du an [abuse@scnx.xyz](mailto:abuse@scnx.xyz) melden.
:::

## Wofür ist das gut? {#use-case}

Ein neuer Account postet Scam-Links, und du willst wissen, über wessen Einladung er kam, um sie zu widerrufen, bevor weitere folgen.

## Funktionen {#features}

- Verfolge die Beitritte neuer Nutzer, wer sie eingeladen hat und entferne bei Bedarf die Einladung mit nur einem Klick auf den Knopf unter der Nachricht.
- Verfolge die Einladungs-Aktivitäten eines Nutzers, einschließlich:
  - wer den Nutzer eingeladen hat.
  - wen der Nutzer eingeladen hat.
  - welche Einladungen der Nutzer erstellt hat.
- Entferne alle erstellten Einladungen eines Nutzers.
- Unterscheidet zwischen aktiven Einladungen und Einladungen, bei denen der eingeladene Benutzer den Server bereits verlassen hat.
- Arbeitet mit dem [Info-Befehle-](/de/docs/custom-bot/modules/moderation/info-commands) und [Moderation & Sicherheits-](/de/docs/custom-bot/modules/moderation)Modul zusammen.

## Einrichtung {#setup}

- Gib deinem Bot die Berechtigung "Server verwalten". Nur damit darf er laut Discord die Einladungen des Servers lesen.
- Aktiviere das Modul, um Einladungen zu verfolgen - möglicherweise musst du deinen Bot anschließend einmal neustarten.
- Standardmäßig dürfen nur Mitglieder mit der Berechtigung "Mitglieder moderieren" [`/trace-invites`](#commands) nutzen. Ändern kannst du das in den [Befehlsberechtigungen](/de/docs/custom-bot/slash-commands). Für den Knopf, mit dem man alle Einladungen eines Nutzers widerruft, braucht man die Berechtigung "Server verwalten".
- Um Beitritte und Austritte zu protokollieren, lege einen Log-Kanal in deiner [Konfiguration](#configuration) fest. Der Bot braucht dort "Kanal ansehen", "Nachrichten senden" und "Links einbetten". Mitglieder mit der Berechtigung "Server verwalten" können eine Einladung mit dem Knopf "Diesen Invite entfernen" unter der Beitrittsmeldung entfernen.

## Verwendung {#usage}

- Wenn [konfiguriert](#configuration), wird der Bot im Log-Kanal feststellen, wer den Nutzer eingeladen hat.
- Der Bot wird automatisch Einladungsdaten über jeden beigetretenen Nutzern speichern.
- Um dir die Einladungs-Aktivitäten (von welchem Nutzer eingeladen, welche Nutzer eingeladen, wie viele Einladungen erstellt, ...) anzusehen, führe den Befehl [`/trace-invites`](#commands) aus.
- Um alle Einladungen eines Nutzers zu entfernen, führe den Befehl [`/trace-invites`](#commands) aus und klicke auf den Knopf "Alle Einladungen dieses Nutzers entfernen" unter der Antwort.
- Wenn dieses Modul aktiviert ist, werden andere Module (wie [Info-Befehle](/de/docs/custom-bot/modules/moderation/info-commands) und [Moderation & Sicherheit](/de/docs/custom-bot/modules/moderation)) automatisch Daten über erfasste Einladungen nutzen, um ihre Funktionalität zu verbessern.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                         | Beschreibung                                                                                                                                                                                                                                                                                                                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/trace-invites user:<Nutzer>` | Dieser Befehl zeigt dir die Einladungsaktivitäten eines Nutzers. Du erhältst Informationen wie: wer den Nutzer eingeladen hat, wen der Nutzer eingeladen hat und wie viele Einladungen der Nutzer erstellt hat. Außerdem steht dir ein Knopf zur Verfügung, welcher dir erlaubt, alle Einladungen eines Nutzers zu entfernen. |

### Kontextmenü-Aktionen {#context-menu-actions}

Die folgenden Aktionen sind auch verfügbar, indem du mit der rechten Maustaste auf einen Nutzer klickst (auf dem Handy lange drücken) und **Apps** wählst. Sie sind standardmäßig ausgeschaltet, siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus).

| Aktion         | Typ    | Beschreibung                                                     | Standardberechtigung  |
| -------------- | ------ | ---------------------------------------------------------------- | --------------------- |
| `View Invites` | Nutzer | Zeigt die Einladungsaktivität des Nutzers, wie `/trace-invites`. | Mitglieder moderieren |

## Konfiguration {#configuration}

Nutze diese Konfiguration, um einen Log-Kanal festzulegen - [öffne die Seite in deinem Dashboard](https://scnx.app/de/glink?page=bot/configuration?query=invit%26file=invite-tracking|config).

| Feld             | Beschreibung                                                                                                                                                                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Invite-Log-Kanal | In diesem Kanal protokolliert der Bot, über welche Einladung ein Mitglied beigetreten ist, und wenn jemand geht. Beitrittsmeldungen haben einen Knopf zum Widerrufen der Einladung (für Mitglieder mit "Server verwalten"). |

## Beispiel-Einrichtung {#example}

Ein Beitritts-Log für dein Team:

| Einstellung      | Wert                            |
| ---------------- | ------------------------------- |
| Invite-Log-Kanal | Ein privater Kanal `#beitritte` |

Jeder Beitritt zeigt, wer eingeladen hat und mit welchem Invite. Zusammen mit dem [Join Gate](/de/docs/custom-bot/modules/moderation/#join-gate) stoppst du verdächtige Accounts automatisch.

## Was kann das Modul nicht? {#limits}

- Es gibt keine Einladungs-Rangliste und keine Belohnungen oder Rollen für Einladungen.
- Für Beitritte von vor dem Aktivieren gibt es keine Invite-Daten.

## Fehlerbehebung {#troubleshooting}

Wenn Fehler mit dem Modul auftreten, stelle sicher, dass:

- der Bot auf deinem Server die Berechtigung "Server verwalten" besitzt.
- du deinen Bot nach Aktivierung des Moduls und/oder der Berechtigung "Server verwalten" neu gestartet hast.
- der Bot die Berechtigungen "Nachrichten senden" und "Links einbetten" im [konfigurierten](#configuration) Log-Kanal besitzt.
- du keine Informationen über einen Nutzer mit nicht verfolgter Einladung anforderst - der Bot ist nur in der Lage Daten eines Nutzers zu speichern, nachdem das Modul aktiviert wurde.

## Gespeicherte Daten {#data-usage}

Wenn neue Nutzer deinem Server beitreten und das Modul aktiviert ist, werden folgende Daten gespeichert:

- Eine eindeutige Zahl zur Identifizierung in der Datenbank.
- Die ID des beigetretenen Nutzers.
- Ob der Nutzer den Server in der Zwischenzeit verlassen hat.
- Den Code des Einladungslinks.
- Die Art der Einladung (z.B. Vanity-Einladung).
- Die ID des Nutzers, welcher den Einladungslink erstellt hat, mit welchem der neue Nutzer beigetreten ist.
- Metadaten über den Eintrag (Datum der Erstellung und der letzten Aktualisierung).

Wenn ein Nutzer deinen Server verlässt, wird der Einladungs-Eintrag nicht gelöscht, sondern nur als "Inaktiv" markiert.

Um einen Missbrauch der Daten zu verhindern, können die gespeicherten Daten nicht fallspezifisch gelöscht werden.
Stattdessen kannst du die [Modul-Datenbank löschen](/de/docs/custom-bot/additional-features#reset-module-database), um alle gespeicherten Daten über Einladungen zu löschen.
