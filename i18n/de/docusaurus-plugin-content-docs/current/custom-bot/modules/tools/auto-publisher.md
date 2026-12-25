---
title: "Automatische Veröffentlichung: Modi und Felder"
sidebar_label: "Automatische Veröffentlichung"
description: "Legt fest, in welchen Ankündigungskanälen der Bot Nachrichten veröffentlicht: Modus, Whitelist, Blacklist und Umgang mit Bot-Nachrichten. Mit Berechtigungen."
---

# Automatische Veröffentlichung

Veröffentliche Nachrichten in Ankündigungskanälen

<ModuleOverview moduleName="auto-publisher" />

## Wofür ist das gut? {#use-case}

Andere Server folgen deinem Ankündigungskanal, und dein Team vergisst das "Veröffentlichen". Der Bot erledigt das bei jeder neuen Nachricht.

Für Release- und Störungsmeldungen zu einer Software: [Releases und Störungen ankündigen](/de/docs/use-cases/release-announcements).

## Funktionen {#features}

- Veröffentliche automatisch Nachrichten, die in Ankündigungskanäle geschickt werden.
- Lege per Whitelist oder Blacklist fest, welche Kanäle automatisch veröffentlicht werden.
- Ignoriere Nachrichten, die von Bots gesendet wurden (optional).

## Einrichtung {#setup}

1. Stelle sicher, dass der Bot in allen Ankündigungskanälen, in denen er veröffentlichen soll, die Berechtigungen "Kanal ansehen", "Nachrichten senden", "Nachrichten verwalten", "Nachrichtenverlauf anzeigen" und "Reaktionen hinzufügen" hat.
2. [Konfiguriere](#configuration) das Modul.
3. Lade die Konfiguration neu, um die Änderungen zu übernehmen.

## Nutzung {#usage}

Nachrichten, welche in hierfür verfügbare Ankündigungskanäle gesendet werden (basierend auf deiner [Konfiguration](#configuration)), werden automatisch
für alle Server veröffentlicht, die diesem Kanal folgen.
Wenn das Modul eine Nachricht bearbeitet hat, reagiert der Bot mit `✅` und entfernt die Reaktion nach ein paar Sekunden
wieder. Die Reaktion ist kein Beleg dafür, dass Discord die Veröffentlichung angenommen hat. Schau im Zweifel an der
Nachricht nach.

Nachrichten, die mit dem Präfix deines Bots beginnen (standardmäßig `!`), werden nie veröffentlicht.

## Konfiguration {#configuration}

Ohne Konfigurieren wird der Bot automatisch jede Nachricht veröffentlichen, die in einen Ankündigungskanal gesendet wird. Mit der Konfiguration
kannst du das auf deinen Anwendungsfall anpassen.
Öffne [diese Datei in deinem Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-publisher|config).

| Feld                               | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nachrichten-Veröffentlichung-Modus | Dies legt fest, in welchen Ankündigungskanälen das Modul neue Nachrichten veröffentlicht. Die folgenden Optionen stehen zur Auswahl: <ul><li><code>all</code>: Das ist die Standardvariante. Nachrichten aus allen Ankündigungskanälen werden automatisch veröffentlicht.</li><li><code>whitelist</code>: Wenn diese Option gesetzt ist, werden nur Nachrichten aus Kanälen, die in das Feld "whitelist" hinzugefügt wurden, automatisch veröffentlicht.</li><li><code>blacklist</code>: Wenn diese Option gesetzt ist, werden nur Nachrichten aus Kanälen veröffentlicht, die nicht in das Feld "blacklist" hinzugefügt wurden.</li></ul> |
| Blacklist                          | _Dies funktioniert nur, wenn "Nachrichten-Veröffentlichung-Modus" auf "blacklist" gesetzt ist._<br/>Nachrichten aus Kanälen, die in diesem Feld aufgelistet sind, werden nicht veröffentlicht.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Whitelist                          | _Dies funktioniert nur, wenn "Nachrichten-Veröffentlichung-Modus" auf "whitelist" gesetzt ist._<br/>Nachrichten aus Kanälen, die in diesem Feld aufgelistet sind, werden automatisch veröffentlicht.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Bots ignorieren?                   | Wenn aktiviert, werden Nachrichten von Bots nicht automatisch veröffentlicht.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

## Beispiel-Einrichtung {#example}

Nur den News-Kanal veröffentlichen, auch Beiträge von Feed-Bots:

| Einstellung                        | Wert        |
| ---------------------------------- | ----------- |
| Nachrichten-Veröffentlichung-Modus | `whitelist` |
| Whitelist                          | `#news`     |
| Bots ignorieren?                   | Deaktiviert |

So werden auch Beiträge anderer Module veröffentlicht, etwa [YouTube-](/de/docs/custom-bot/modules/integrations/youtube-notifications) oder [Twitch-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/twitch-notifications).

## Was kann das Modul nicht? {#limits}

- Alte Nachrichten kann es nicht veröffentlichen, nur neue.
- Den Inhalt prüft es vorher nicht, eine Freigabe gibt es nicht.
- Discords eigenes Limit fürs Veröffentlichen umgeht es nicht.

## Fehlerbehebung {#troubleshooting}

Wenn du denkst, dass der Bot Nachrichten nicht automatisch veröffentlicht, stelle bitte sicher dass

- der aktuelle Kanal in das "Whitelist"-Feld hinzugefügt ist (wenn "Nachrichten-Veröffentlichung-Modus" in deiner [Konfiguration](#configuration) auf `whitelist`
  gesetzt ist).
- der aktuelle Kanal NICHT in das "Blacklist"-Feld hinzugefügt ist (wenn "Nachrichten-Veröffentlichung-Modus" in deiner [Konfiguration](#configuration) auf `blacklist`
  gesetzt ist).
- der Bot im aktuellen Kanal die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Nachrichten verwalten" hat.
- die Nachricht nicht mit dem Präfix deines Bots beginnt (standardmäßig `!`).
- die Nachricht, die du veröffentlichen möchtest, nicht von einem Bot gesendet wurde (außer du hast "Bots ignorieren?"
  in deiner [Konfiguration](#configuration) deaktiviert).
- die Nachricht in einen Ankündigungskanal gesendet wurde und nicht bereits veröffentlicht wurde.
- die Anzahl der in den Ankündigungskanal gesendeten Nachrichten relativ gering ist (Discord erlaubt nur eine limitierte Anzahl an
  Nachrichten, die veröffentlicht werden können).
