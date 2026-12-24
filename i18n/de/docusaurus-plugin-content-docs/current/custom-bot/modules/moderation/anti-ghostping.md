---
title: "Was ist ein Ghost-Ping? Ghost-Pings in Discord erkennen"
sidebar_label: "Anti-Ghostping"
description: "Ein Ghost-Ping ist eine Erwähnung in einer Discord-Nachricht, die wieder gelöscht wird: Du bekommst den Hinweis, findest aber nichts. So erkennt ihn das Modul."
---

# Anti-Ghostping

**Ein Ghost-Ping ist eine Erwähnung in einer Discord-Nachricht, die kurz nach dem Senden gelöscht wird.** Du bekommst die
Benachrichtigung oder siehst die rote Zahl, findest im Kanal aber keine Nachricht. Das Anti-Ghostping-Modul deines
SCNX-Bots bemerkt das und postet, wer wen gepingt hat und was in der Nachricht stand.

<ModuleOverview moduleName="anti-ghostping" />

## Funktionen {#features}

- Postet im selben Kanal eine Nachricht mit Verfasser, gepingten Mitgliedern und gelöschtem Text.
- Kann auf Ersatz-Bots warten, damit ein Bot, der Nachrichten neu postet, nicht als Ghost-Ping zählt.
- Kanäle und Kategorien lassen sich [ausnehmen](#configuration).

## Was erkennt das Modul und was nicht? {#catches}

| Situation                                                                             | Wird gemeldet?                                     |
| ------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Ein Mitglied pingt jemanden und löscht die Nachricht innerhalb einer Minute           | Ja                                                 |
| Eine Antwort, die die andere Person pingt, wird innerhalb einer Minute gelöscht       | Ja                                                 |
| Ein Teammitglied oder ein anderer Bot löscht so eine Nachricht innerhalb einer Minute | Ja, außer "Botnachrichten abwarten" unterdrückt es |
| Die Nachricht wird erst nach mehr als einer Minute gelöscht                           | Nein                                               |
| Ein Rollen-Ping, `@everyone` oder `@here` wird gelöscht                               | Nein, nur Pings an einzelne Mitglieder zählen      |
| Die Nachricht wird bearbeitet, um den Ping zu entfernen, aber nicht gelöscht          | Nein                                               |
| Mehrere Nachrichten werden auf einmal entfernt, zum Beispiel durch ein Purge          | Nein                                               |
| Der Bot wurde zwischen Nachricht und Löschung neu gestartet                           | Nein                                               |
| Ein Bot hat die Nachricht gesendet, oder der Ping gilt einem Bot oder dem Verfasser   | Nein                                               |
| Ghost-Pings in Direktnachrichten                                                      | Nein, das Modul arbeitet nur auf deinem Server     |

Wer eine Nachricht gelöscht hat, kann das Modul nicht erkennen, und es bestraft niemanden. Gegen Wiederholungstäter
helfen Verwarnungen und Timeouts aus dem [Moderationsmodul](/de/docs/custom-bot/modules/moderation/). Sollen bestimmte
Mitglieder gar nicht gepingt werden, nutze den [Ping-Schutz](/de/docs/custom-bot/modules/moderation/ping-protection).

## Einrichtung {#setup}

1. Stelle sicher, dass dein Bot in den Kanälen, in denen Ghost-Pings erkannt werden sollen, die Berechtigungen „Kanal ansehen" und „Nachrichten senden" hat.
2. Aktiviere das Modul – dein Bot sollte nun in der Lage sein, Ghost-Pings zu erkennen.
3. Optional kannst du die Nachricht, ignorierte Kanäle und die Option „Botnachrichten abwarten" [konfigurieren](#configuration).

## Verwendung {#usage}

Wenn das Modul einen Ghost-Ping in einem Kanal erkennt, wird eine Nachricht in den Kanal gesendet, die den gepingten Nutzer über den Verfasser und den Inhalt der gelöschten Nachricht informiert.

Wenn die [Option](#configuration) „Botnachrichten abwarten" aktiviert ist, wartet dein Bot nach der Erkennung eines Ghost-Pings etwa zwei Sekunden.
Falls ein Bot oder Webhook in diesem Zeitraum eine Nachricht sendet, wird die Erkennung für diese Nachricht deaktiviert und keine Benachrichtigung versendet.
Das ist nützlich für andere Bots, die Original-Nachrichten durch Webhook-Nachrichten ersetzen.

## Konfiguration {#configuration}

Du kannst einige Optionen (unter anderem die Erkennungs-Nachricht) in der [Konfiguration](https://scnx.app/de/glink?page=bot/configuration?query=anti%26file=anti-ghostping|config) dieses Moduls einstellen:

| Option                  | Beschreibung                                                                                                                                                                                                                |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Botnachrichten abwarten | Wenn aktiviert, wartet dein Bot nach der Erkennung eines Ghost-Pings etwa zwei Sekunden. Falls in diesem Zeitraum eine Nachricht von einem anderen Bot oder Webhook gesendet wird, wird keine Erkennungsnachricht gesendet. |
| Ignorierte Kanäle       | In den angegebenen Kanälen und Kategorien werden keine Ghost-Pings erkannt.                                                                                                                                                 |
| Ghostping-Nachricht     | Diese Nachricht sendet dein Bot in den Kanal des Ghost-Pings. Platzhalter: `%mentions%`, `%authorMention%`, `%msgContent%`.                                                                                                 |

## Beispiel: Ghost-Ping-Hinweis für einen Community-Server {#example}

Jemand pingt im allgemeinen Chat eine Person aus dem Team, löscht die Nachricht Sekunden später und behauptet, es sei
nichts gewesen. Mit diesen Einstellungen steht im Kanal, was geschrieben wurde:

| Option                  | Wert                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| Botnachrichten abwarten | Deaktiviert, wenn kein Bot bei dir Nachrichten neu postet                                 |
| Ignorierte Kanäle       | Dein Zählkanal und deine Bot-Befehle                                                      |
| Ghostping-Nachricht     | `%mentions%: %authorMention% hat euch gepingt und die Nachricht gelöscht: "%msgContent%"` |

## Fehlerbehebung {#troubleshooting}

**Warum wurde ein Ghost-Ping nicht gemeldet?**

- Stelle sicher, dass dein Bot im Kanal die Berechtigungen „Kanal ansehen" und „Nachrichten senden" hat.
- Ist "Botnachrichten abwarten" aktiv, unterdrückt jede Bot-Nachricht, die innerhalb von zwei Sekunden nach dem Löschen
  im Kanal erscheint, den Hinweis, etwa von einem Willkommens- oder Level-Bot. Schalte die Option ab, wenn du sie nicht
  brauchst.
- Überprüfe, ob die gelöschte Nachricht die Voraussetzungen für einen Ghost-Ping erfüllt:
  - Die Nachricht muss einen Ping zu einem anderen Server-Mitglied enthalten. Beachte, dass nicht alle Erwähnungen (@username) Pings sind (z. B. stille Nachrichten).
  - Die Nachricht wurde innerhalb von einer Minute nach dem Senden gelöscht.
  - Der Verfasser ist kein Bot. Pings an Bots oder an sich selbst zählen nicht.
  - Die Nachricht wurde nicht in einem [ignorierten Kanal](#configuration) gesendet.
- Beachte, dass auch Nachrichten, die von Team-Mitgliedern gelöscht wurden, als Ghost-Pings erkannt werden können, da der Bot nicht erkennen kann, wer die Nachricht gelöscht hat.

:::info Auf der Suche nach etwas anderem?
Wenn du den Inhalt aller Nachrichten loggen möchtest, kannst du das Modul [Fortgeschrittenes Logging](/de/docs/custom-bot/modules/administration/logging) verwenden.
:::
