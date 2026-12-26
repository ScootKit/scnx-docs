---
title: "Discord Twitch-Benachrichtigungen: Live-Meldung und Live-Rolle"
sidebar_label: "Twitch-Benachrichtigungen"
description: "Nachricht auf Discord, wenn ein Twitch-Streamer live geht: Rolle pingen, Live-Rolle vergeben und fehlende oder doppelte Live-Meldungen beheben."
---

# Twitch-Benachrichtigungen

Sende eine Nachricht in einen Kanal, wenn ein Streamer auf Twitch live geht.

<ModuleOverview moduleName="twitch-notifications" />

## Funktionen {#features}

- Erhalte Benachrichtigungen in einem Discord-Kanal, wenn ein konfigurierter Twitch-Streamer live geht.
- Passe die Benachrichtigungsnachricht mit Stream-Details wie Streamername, Spiel, Titel, Thumbnail und URL an.
- Weise dem Discord-Account des Streamers optional eine "Live"-Rolle zu, solange er streamt, und entferne sie, sobald er offline geht.
- Überwache mehrere Streamer gleichzeitig, jeweils mit eigenem Benachrichtigungskanal, Nachrichtenformat und eigener Live-Rolle.

## Einrichtung {#setup}

1. Öffne die [Konfiguration der Streamer](https://scnx.app/de/glink?page=bot/configuration?file=twitch-notifications%7Cconfigs%2Fstreamers).
2. Klicke auf "Neues Element hinzufügen" und konfiguriere den Streamer und den Benachrichtigungskanal wie im [Konfigurationsabschnitt](#configuration) beschrieben.
3. Stelle sicher, dass der Bot im konfigurierten Benachrichtigungskanal die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" hat.
4. Wenn du die Live-Rolle nutzen möchtest, stelle sicher, dass der Bot die Berechtigung "Rollen verwalten" hat und seine Rolle höher positioniert ist als die konfigurierte Live-Rolle.
5. Lade die Konfiguration deines Bots neu, um die Änderungen zu übernehmen.

## Beispiel: Eigene Streams mit Ping ankündigen {#example}

| Einstellung           | Wert                                                          |
| --------------------- | ------------------------------------------------------------- |
| Streamer              | dein Twitch-Login-Name, zum Beispiel `deinname`               |
| Kanal                 | #live                                                         |
| Live-Nachricht        | `<@&ROLLEN_ID> %streamer% ist live mit %game%: %title% %url%` |
| Live-Rolle Aktivieren | an, mit deiner Discord-Benutzer ID und einer "Live Rolle"     |

Gehst du live, sendet der Bot innerhalb weniger Minuten die Nachricht und gibt dir die Rolle. Endet der Stream, nimmt er sie wieder weg. Wie viele Streamer du eintragen kannst, hängt von deinem Plan ab.

## Nutzung {#usage}

Nach der [Einrichtung](#setup) und [Konfiguration](#configuration) dieses Moduls sind keine weiteren Aktionen erforderlich. Der Bot prüft automatisch alle drei Minuten, ob die konfigurierten Streamer live sind. Wenn ein Streamer live geht (oder einen neuen Stream startet), wird die konfigurierte Benachrichtigungsnachricht in den angegebenen Discord-Kanal gesendet.

Ist die Live-Rolle für einen Streamer aktiviert, wird die konfigurierte Rolle dem Discord-Account des Streamers hinzugefügt, sobald er live geht, und entfernt, sobald er den Stream beendet.

## Wie pinge ich eine Rolle, wenn jemand live geht? {#ping-role}

Bearbeite die Live-Nachricht des Streamers im Dashboard und schreibe die Rollenerwähnung als `<@&ROLLEN_ID>` in den Nachrichtentext außerhalb des Embeds. Die ID bekommst du, wenn du in Discord den Entwicklermodus aktivierst und die ID der Rolle kopierst. Eine Erwähnung in einem Embed benachrichtigt niemanden. Die Rolle muss erwähnbar sein, oder der Bot braucht das Recht "@everyone, @here und alle Rollen erwähnen". `@everyone` und `@here` pingen mit den Standardeinstellungen nicht.

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du die zu überwachenden Twitch-Streamer festlegen. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=twitch-notifications%7Cconfigs%2Fstreamers).

| Feld                  | Beschreibung                                                                                                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Live-Nachricht        | Die Nachricht, die in den konfigurierten Kanal gesendet wird, wenn der Streamer live geht. Unterstützt Embeds.<br/><i>Die verfügbaren Parameter findest du in deinem Dashboard.</i> |
| Kanal                 | Der Discord-Kanal, in den die Live-Benachrichtigung gesendet werden soll.                                                                                                           |
| Streamer              | Der Twitch-Benutzername des zu überwachenden Streamers.                                                                                                                             |
| Live-Rolle Aktivieren | Ob die Live-Rolle für diesen Streamer aktiviert werden soll.                                                                                                                        |
| Discord-Benutzer ID   | Die Discord-Benutzer-ID des Streamers. Nur erforderlich, wenn die Live-Rolle aktiviert ist.                                                                                         |
| Live Rolle            | Die Rolle, die dem Streamer zugewiesen wird, solange er live ist. Nur erforderlich, wenn die Live-Rolle aktiviert ist.                                                              |

### Nachrichten-Parameter {#parameters}

| Parameter        | Wird ersetzt durch        |
| ---------------- | ------------------------- |
| `%streamer%`     | Anzeigename des Streamers |
| `%game%`         | Spiel oder Kategorie      |
| `%title%`        | Titel des Streams         |
| `%url%`          | Link zum Kanal            |
| `%thumbnailUrl%` | Vorschaubild des Streams  |

## Fehlerbehebung {#troubleshooting}

<details>
<summary>Benachrichtigungen werden nicht gesendet</summary>
<ul>
    <li>Stelle sicher, dass der Twitch-Benutzername korrekt geschrieben ist.</li>
    <li>Prüfe, ob der Twitch-Account existiert.</li>
    <li>Stelle sicher, dass der Bot im Benachrichtigungskanal die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" hat.</li>
    <li>Das Modul prüft den Live-Status alle drei Minuten. Bitte warte auf den nächsten Prüfdurchlauf.</li>
    <li>Trage den Namen aus der Kanaladresse ein (<code>twitch.tv/name</code>), keinen Link.</li>
</ul>
</details>

<details>
<summary>Die Live-Rolle wird nicht zugewiesen oder entfernt</summary>
<ul>
    <li>Stelle sicher, dass die Option "Live-Rolle Aktivieren" für diesen Streamer aktiviert ist.</li>
    <li>Prüfe, ob die Discord-Benutzer-ID und die Live-Rolle korrekt konfiguriert sind.</li>
    <li>Stelle sicher, dass der Bot die Berechtigung "Rollen verwalten" hat und seine Rolle in den Servereinstellungen höher positioniert ist als die konfigurierte Live-Rolle.</li>
    <li>Der Streamer muss Mitglied deines Discord-Servers sein.</li>
</ul>
</details>

## Warum wurde derselbe Stream zweimal angekündigt? {#double}

Eine neue Startzeit gilt als neuer Stream. Beendest du einen Stream und startest ihn erneut, kommt eine zweite Nachricht.

## Was können die Twitch-Benachrichtigungen nicht? {#limits}

Der Bot bearbeitet oder löscht die Nachricht nicht, wenn der Stream endet, und sendet keine Offline-Meldung.

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden zu jedem überwachten Streamer gespeichert:

- Der Twitch-Benutzername des Streamers (wird als eindeutige Kennung verwendet)
- Der Zeitstempel, zu dem der aktuelle Stream gestartet wurde (wird verwendet, um neue Streams zu erkennen)
- Metadaten zum Eintrag (Datum der Erstellung und der letzten Aktualisierung)

Um alle von diesem Modul gespeicherten Daten zu entfernen, [lösche die Modul-Datenbank](/de/docs/custom-bot/additional-features#reset-module-database).
