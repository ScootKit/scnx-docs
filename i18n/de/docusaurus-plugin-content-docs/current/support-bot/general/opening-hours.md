---
sidebar_position: 2
title: "Öffnungszeiten im Support-Bot: Einstellungen"
description: Erstelle und verwalte Öffnungszeiten für deinen Support und plane Feiertage und Schließungen im Kalender.
sidebar_label: "Öffnungszeiten"
---

# Öffnungszeiten

## Funktionen {#features}

- Sag Mitgliedern, wann dein Team nicht da ist, und lege je Support-System fest, was dann passiert.
- Lege deine eigenen Öffnungszeiten für jeden Tag fest, auch mehrere Abschnitte an einem Wochentag sind möglich.
- Plane Feiertage, Urlaube und andere Schließungen im [Kalender](/de/docs/support-bot/general/calendar).

## Einrichtung {#setup}

- Öffne die Seite [Öffnungszeiten](https://scnx.app/de/glink?page=support-system/opening-hours) in deinem Dashboard.
- [Konfiguriere](#configuration) die verfügbaren Optionen, speichere und lade den Bot neu.

## Konfiguration {#configuration}

| Feld                                | Beschreibung                                                                                                                                                                                                                                                             |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Öffnungszeiten aktivieren?          | Schaltet die Öffnungszeiten für deinen Support-Bot ein.                                                                                                                                                                                                                  |
| Wochenplan                          | Deine Zeiten für jeden Wochentag, im Abschnitt **Globale Öffnungszeiten**. Ein Tag kann mehrere Zeiträume haben.                                                                                                                                                         |
| An Feiertag komplett schließen      | Behandelt gesetzliche Feiertage als geschlossen. Wähle das **Land für Feiertage** und, falls dein Land das unterscheidet, die Region.                                                                                                                                    |
| Nachricht außerhalb Öffnungszeiten  | Im Abschnitt **Wenn wir geschlossen haben**. Diese Nachricht bekommen Mitglieder, wenn sie den Support außerhalb der Zeiten kontaktieren.                                                                                                                                |
| Während der Support geschlossen ist | _Nur Modmail._ **Tickets weiter annehmen** (Standard): Mitglieder bekommen die Schließnachricht, ihr Ticket wird trotzdem eröffnet. **Nichts verarbeiten**: keine neuen Tickets, Nachrichten in offenen Tickets kommen nicht an und auch dein Team kann nicht antworten. |
| Überschreibungen pro System         | Gibt Modmail, dem Ticket-System, Voice Support oder Forum-Support einen eigenen Wochenplan. Eine aktive Überschreibung ersetzt für dieses System die globalen Zeiten. Pro System kann nur eine aktiv sein. Dafür müssen die globalen Öffnungszeiten eingeschaltet sein.  |

:::info
Feiertage, Urlaube und andere Schließungen verwaltest du im [Kalender](/de/docs/support-bot/general/calendar). Wenn du bereits eigene Feiertage hinzugefügt hast, funktionieren sie weiterhin und können [in Kalendereinträge umgewandelt](/de/docs/support-bot/general/calendar#migration) werden.
:::

## Was passiert, während der Support geschlossen ist? {#while-closed}

| Support-System | Außerhalb der Öffnungszeiten                                                                                                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Modmail        | Mitglieder bekommen die Schließnachricht. Das Ticket wird trotzdem eröffnet, außer **Während der Support geschlossen ist** steht auf **Nichts verarbeiten**.                                                                   |
| Ticket-System  | Mitglieder bekommen die Schließnachricht, es wird kein Ticket eröffnet.                                                                                                                                                        |
| Voice Support  | Richtet sich nur nach den Öffnungszeiten, wenn du das statt der Anwesenheit deines Teams eingestellt hast, siehe [Voice Support](/de/docs/support-bot/voice-support/configuration#main-configuration-configuration).           |
| Forum-Support  | Mitglieder können weiter posten. Ist **Hinweis außerhalb der Öffnungszeiten senden** aktiv, sagt der Bot dem Ersteller im neuen Thread Bescheid, siehe [Forum-Support](/de/docs/support-bot/forum-support/configuration#main). |

Beim Ticket-System gibt es keine Einstellung, um außerhalb der Zeiten trotzdem Tickets anzunehmen. Soll es das tun, gib ihm unter **Überschreibungen pro System** einen eigenen Wochenplan mit längeren Zeiten.

## In welcher Zeitzone gelten die Öffnungszeiten? {#timezone}

Es zählt die Zeitzone des Bots, nicht die deines Browsers und nicht die des Mitglieds. Du stellst sie unter **Zeitzone deines Bots** in der [Bot-Konfiguration](/de/docs/support-bot/general/bot-configuration) ein. Der Platzhalter `%openingHours%` zeigt die Zeiten in der Ortszeit jedes Mitglieds an.

## Beispiel: werktags nachmittags und abends {#example}

1. Aktiviere **Öffnungszeiten aktivieren?**.
2. Trage im **Wochenplan** von Montag bis Freitag `14:00-22:00` und am Samstag `12:00-18:00` ein. Den Sonntag lässt du leer, er gilt dann als geschlossen.
3. Aktiviere **An Feiertag komplett schließen** und wähle dein Land.
4. Schreib in die Schließnachricht, wann ihr wieder da seid, zum Beispiel mit `%openingHours%`.
5. Speichere und lade deinen Bot neu.

Ein Zeitraum kann nicht über Mitternacht laufen. Seid ihr von 20:00 bis 02:00 Uhr da, trägst du am ersten Tag `20:00-23:59` und am nächsten `00:00-02:00` ein.

## Warum meldet der Bot "geschlossen", obwohl wir da sind? {#wrongly-closed}

- Die [Zeitzone](#timezone) des Bots ist nicht die, die du erwartest.
- Heute ist ein Feiertag und **An Feiertag komplett schließen** ist aktiv.
- Ein Eintrag im [Kalender](/de/docs/support-bot/general/calendar) schließt den Support oder ersetzt die Zeiten.
- Für dieses Support-System ist eine Überschreibung mit anderen Zeiten aktiv.
- Ein Zeitraum läuft über Mitternacht, so ein Zeitraum passt nie.
