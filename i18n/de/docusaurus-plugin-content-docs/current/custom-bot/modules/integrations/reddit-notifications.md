---
title: "Discord Reddit-Benachrichtigungen: neue Threads posten"
sidebar_label: "Reddit-Benachrichtigungen"
description: "Neue Threads eines Subreddits in einen Discord-Kanal senden: Rolle pingen, Nachricht anpassen und fehlende Reddit-Meldungen beheben."
---

# Reddit-Benachrichtigungen

Erhalte Benachrichtigungen, wenn in deinem Lieblings-Subreddit neue Threads erstellt werden.

<ModuleOverview moduleName="reddit-notifications" />

## Funktionen {#features}

- Erhalte Benachrichtigungen in einem Discord-Kanal, wenn in den konfigurierten Subreddits neue Threads gepostet werden.
- Passe die Benachrichtigungsnachricht mit Details zum Thread an, z. B. Titel, Autor, URL und Medien.
- Überwache mehrere Subreddits gleichzeitig, jeweils mit eigenem Benachrichtigungskanal und eigenem Nachrichtenformat.

## Einrichtung {#setup}

1. Öffne die [Subreddits-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=reddit-notifications%7Csubreddits).
2. Klicke auf "Neues Element hinzufügen" und lege den Subreddit und den Benachrichtigungskanal fest, wie im [Konfigurationsabschnitt](#configuration) beschrieben.
3. Stelle sicher, dass der Bot im konfigurierten Benachrichtigungskanal die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" hat.
4. Lade die Konfiguration deines Bots neu, um die Änderungen zu übernehmen.

## Nutzung {#usage}

Nachdem du dieses Modul [eingerichtet](#setup) und [konfiguriert](#configuration) hast, sind keine weiteren Aktionen nötig. Der Bot prüft die konfigurierten Subreddits automatisch alle zehn Minuten auf neue Threads. Wird ein neuer Thread gefunden, wird die konfigurierte Benachrichtigungsnachricht in den angegebenen Discord-Kanal gesendet.

Nur Threads, die innerhalb der letzten zehn Stunden veröffentlicht wurden, lösen Benachrichtigungen aus. Ältere Threads werden also nicht rückwirkend gesendet.

## Wie pinge ich eine Rolle, wenn ein neuer Reddit-Thread erscheint? {#ping-role}

Bearbeite die Nachricht des Subreddits im Dashboard und schreibe die Rollenerwähnung als `<@&ROLLEN_ID>` in den Nachrichtentext außerhalb des Embeds. Die ID bekommst du, wenn du in Discord den Entwicklermodus aktivierst und die ID der Rolle kopierst. Eine Erwähnung in einem Embed benachrichtigt niemanden. Die Rolle muss erwähnbar sein, oder der Bot braucht das Recht "@everyone, @here und alle Rollen erwähnen". `@everyone` und `@here` pingen mit den Standardeinstellungen nicht.

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du Subreddits einrichten, die auf neue Threads überwacht werden sollen. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=reddit-notifications%7Csubreddits).

| Feld                           | Beschreibung                                                                                                                                                                                       |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal                          | Der Discord-Kanal, in dem die Benachrichtigung gesendet werden soll.                                                                                                                               |
| Subbredit-Name (r/\<NameHier>) | Der Name des Subreddits, der überwacht werden soll (der Teil nach `r/`).                                                                                                                           |
| Nachricht                      | Die Nachricht, die in den konfigurierten Kanal gesendet wird, wenn ein neuer Thread gepostet wird. Unterstützt Embeds.<br/><i>Bitte sieh dir die verfügbaren Parameter in deinem Dashboard an.</i> |

Bei jedem Durchlauf werden nur die 10 neuesten Threads eines Subreddits geprüft.

Dein Bot liest dafür selbst den öffentlichen RSS-Feed des Subreddits. Wie viele Subreddits du eintragen kannst, hängt von deinem Plan ab.

### Nachrichten-Parameter {#parameters}

| Parameter             | Wird ersetzt durch             |
| --------------------- | ------------------------------ |
| `%title%`             | Titel des Threads              |
| `%url%`               | Link zum Thread                |
| `%authorName%`        | Verfasser des Threads          |
| `%subredditName%`     | Name des Subreddits            |
| `%subredditTitle%`    | Titel des Subreddit-Feeds      |
| `%subredditSubtitle%` | Untertitel des Subreddit-Feeds |
| `%mediaURL%`          | Vorschaubild, kann leer sein   |

## Fehlerbehebung {#troubleshooting}

<details>
<summary>Benachrichtigungen werden nicht gesendet</summary>
<ul>
    <li>Stelle sicher, dass der Name des Subreddits korrekt geschrieben ist (ohne das Präfix <code>r/</code>).</li>
    <li>Prüfe, dass der Subreddit existiert und öffentlich erreichbar ist.</li>
    <li>Stelle sicher, dass der Bot im Benachrichtigungskanal die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" hat.</li>
    <li>Das Modul prüft alle zehn Minuten auf neue Threads. Bitte warte auf den nächsten Prüfdurchlauf.</li>
    <li>Gibt es ein Subreddit nicht, versucht es der Bot sechs Stunden später erneut. Nach anderen Fehlern probiert er es bei den nächsten Prüfungen wieder und pausiert nach mehreren Fehlschlägen in Folge für 30 Minuten. Ein Neuladen der Konfiguration versucht es sofort erneut.</li>
</ul>
</details>

## Gespeicherte Daten {#data-usage}

Zu jeder gesendeten Benachrichtigung werden folgende Daten gespeichert:

- Die Reddit-Thread-ID
- Die Discord-Nachrichten-ID der Benachrichtigung
- Die Discord-Kanal-ID, in den die Benachrichtigung gesendet wurde

Um alle von diesem Modul gespeicherten Daten zu entfernen, [lösche die Modul-Datenbank](/de/docs/custom-bot/additional-features#reset-module-database).
