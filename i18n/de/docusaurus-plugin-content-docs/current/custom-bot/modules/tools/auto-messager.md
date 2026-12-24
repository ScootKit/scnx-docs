---
title: "Automatische Nachrichten: Zeitpläne und Felder"
sidebar_label: "Automatische Nachrichten"
description: "Übersicht der drei Zeitplan-Arten für geplante Nachrichten: stündlich, täglich und per Cron-Ausdruck. Mit allen Feldern, Sendezeiten und Fehlerquellen."
---

# Automatische Nachrichten

Sende automatische Nachrichten nach Zeitplan - stündlich, täglich oder mit eigenen Cron-Ausdrücken.

<ModuleOverview moduleName="auto-messager" />

Wie viele automatische Nachrichten du je Zeitplan-Art anlegen kannst, hängt von deinem Tarif ab, siehe [Tarifbeschränkungen](/docs/scnx/guilds/plans#features). Das sind andere Nachrichten als die [geplanten Nachrichten](/docs/custom-bot/login-as-bot#scheduling-limits), die du im Bot Log-In anlegst.

## Wofür ist das gut? {#use-case}

Du willst jeden Abend an die Regeln erinnern oder jeden Freitag ein Event ankündigen, ohne dass jemand daran denken muss.

## Funktionen {#features}

- Sende automatische Nachrichten auf [stündlicher](#hourly) Basis, optional mit Filterung nach Stunden.
- Sende automatische Nachrichten auf [täglicher](#daily) Basis, optional mit Filterung nach Wochentag oder Tag des Monats.
- Plane Nachrichten mit [Cron-Ausdrücken](#cronjob) für volle Kontrolle über den Zeitpunkt.
- Unterstützung für reine Textnachrichten und Embeds.
- Konfiguriere mehrere automatische Nachrichten, die jeweils in unterschiedliche Kanäle und nach unterschiedlichen Zeitplänen gesendet werden.

## Einrichtung {#setup}

1. [Aktiviere das Modul](https://scnx.app/de/glink?page=bot/modules?query=auto-messager) auf deinem Server.
2. Öffne je nach gewünschtem Zeitplan die Konfiguration für eine der drei Zeitplan-Arten:
   - [Stündliche Basis](https://scnx.app/de/glink?page=bot/configuration?file=auto-messager%7Chourly) - für Nachrichten, die jede Stunde oder zu bestimmten Stunden gesendet werden.
   - [Tägliche Basis](https://scnx.app/de/glink?page=bot/configuration?file=auto-messager%7Cdaily) - für Nachrichten, die jeden Tag oder an bestimmten Wochentagen/Tagen des Monats gesendet werden.
   - [Cronjobs (fortgeschritten)](https://scnx.app/de/glink?page=bot/configuration?file=auto-messager%7Ccronjob) - für erweiterte Zeitpläne mit Cron-Ausdrücken.
3. Erstelle ein neues Konfigurationselement und lege den Kanal, die Nachricht und gewünschte Zeitbeschränkungen fest.
4. Stelle sicher, dass der Bot die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" im Zielkanal hat.

## Nutzung {#usage}

Sobald das Modul konfiguriert ist, läuft es automatisch. Nachrichten werden entsprechend der konfigurierten Zeitpläne gesendet, ohne dass Benutzer etwas tun müssen.

### Stündliche Nachrichten {#hourly}

Stündliche Nachrichten werden einmal pro Stunde gesendet. Du kannst einschränken, zu welchen Stunden die Nachricht gesendet wird, indem du die erlaubten Stunden (0-23) angibst. Sind keine Stunden angegeben, wird die Nachricht jede Stunde gesendet. Stündliche Nachrichten werden in Minute 1 der Stunde gesendet (zum Beispiel 14:01).

### Tägliche Nachrichten {#daily}

Tägliche Nachrichten werden einmal pro Tag gesendet. Du kannst einschränken, an welchen Tagen die Nachricht gesendet wird, indem du erlaubte Wochentage (1 = Sonntag, 2 = Montag, ..., 7 = Samstag) und/oder erlaubte Tage des Monats (1-31) angibst. Sind keine Einschränkungen gesetzt, wird die Nachricht jeden Tag gesendet. Tägliche Nachrichten werden um 06:01 Uhr gesendet.

### Cron-Nachrichten {#cronjob}

Für erweiterte Zeitpläne kannst du Cron-Ausdrücke verwenden. Damit hast du volle Kontrolle darüber, wann Nachrichten gesendet werden. Das Format des Cron-Ausdrucks folgt dem Standardformat mit fünf Feldern: `Minute Stunde Tag-des-Monats Monat Wochentag`. Der Standardausdruck ist `1 6 1-31 * *` (jeden Tag um 06:01 Uhr).

Nachrichten können etwas nach der geplanten Minute rausgehen (bis zu etwa einer Minute). Die Zeiten richten sich nach der
Zeitzone in den Einstellungen deines Bots. Ist der Bot zum geplanten Zeitpunkt offline, fällt die Nachricht aus. Wie viele
Nachrichten du pro Zeitplan-Art anlegen kannst, hängt von deinem Tarif ab.

## Konfiguration {#configuration}

### Stündliche Basis {#configuration-hourly}

Öffne diese Konfiguration in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-messager%7Chourly).

| Feld                  | Beschreibung                                                                                                                             |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal                 | Der Kanal, in dem die Nachricht gesendet werden soll.                                                                                    |
| Nachricht             | Der Inhalt der Nachricht, die gesendet werden soll. Unterstützt Embeds.                                                                  |
| Stunden begrenzen auf | Sind eine oder mehrere Stunden (0-23) gesetzt, wird die Nachricht nur zu diesen Stunden gesendet. Leer lassen, um jede Stunde zu senden. |

### Tägliche Basis {#configuration-daily}

Öffne diese Konfiguration in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-messager%7Cdaily).

| Feld                     | Beschreibung                                                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal                    | Der Kanal, in dem die Nachricht gesendet werden soll.                                                                                    |
| Nachricht                | Der Inhalt der Nachricht, die gesendet werden soll. Unterstützt Embeds.                                                                  |
| Wochentage begrenzen auf | Sind ein oder mehrere Werte gesetzt (1 = Sonntag, 7 = Samstag), wird die Nachricht nur an diesen Wochentagen gesendet.                   |
| Tage begrenzen auf       | Sind Werte gesetzt (1-31), wird die Nachricht nur an diesen Tagen des Monats gesendet. Sind auch Wochentage gesetzt, muss beides passen. |

### Cronjobs (fortgeschritten) {#configuration-cronjob}

Öffne diese Konfiguration in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-messager%7Ccronjob).

| Feld      | Beschreibung                                                                                                                      |
| --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Kanal     | Der Kanal, in dem die Nachricht gesendet werden soll.                                                                             |
| Nachricht | Der Inhalt der Nachricht, die gesendet werden soll. Unterstützt Embeds.                                                           |
| Ausdruck  | Ein Cron-Ausdruck, der festlegt, wann die Nachricht gesendet werden soll. Format: `Minute Stunde Tag-des-Monats Monat Wochentag`. |

## Beispiel-Einrichtung {#example}

Eine Nachricht jeden Freitag um 18:00 in der Zeitzone deines Bots, angelegt unter Cronjob:

| Einstellung | Wert                                       |
| ----------- | ------------------------------------------ |
| Kanal       | `#ankündigungen`                           |
| Nachricht   | "In einer Stunde startet der Spieleabend!" |
| Ausdruck    | `0 18 * * 5`                               |

## Was kann das Modul nicht? {#limits}

- Die Nachricht ist fester Text oder ein Embed. Platzhalter wie Mitgliederzahlen gibt es nicht.
- Einmalige Nachrichten zu einem Datum gehen nicht. Dafür gibt es [geplante Nachrichten](/de/docs/custom-bot/login-as-bot).
- Die vorherige Nachricht wird nicht gelöscht. Soll etwas unten stehen bleiben, nimm [Sticky-Nachrichten](/de/docs/custom-bot/modules/community/sticky-messages).

## Fehlerbehebung {#troubleshooting}

- **Nachrichten werden nicht gesendet**: Stelle sicher, dass der Bot die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" im Zielkanal hat. Überprüfe außerdem, ob die Kanal-ID in der Konfiguration korrekt ist.
- **Nachrichten werden zu unerwarteten Zeiten gesendet**: Der Bot verwendet die Zeitzone aus den Einstellungen deines Bots. Überprüfe deine Werte für Stunde, Tag oder Cron-Ausdruck noch einmal. Bei stündlichen Nachrichten werden die Stunden im 24-Stunden-Format (0-23) angegeben.
- **Cron-Ausdruck funktioniert nicht**: Stelle sicher, dass der Cron-Ausdruck dem Standardformat mit fünf Feldern folgt. Zum Beispiel sendet `0 9 * * 1-5` eine Nachricht um 9:00 Uhr an Wochentagen.
