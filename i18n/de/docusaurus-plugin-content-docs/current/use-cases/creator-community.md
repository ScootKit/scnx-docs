---
title: "Creator-Server: Live-Alerts und Gewinnspiele"
sidebar_label: "Creator-Community"
description: "Für Streamer und Video-Creator: Twitch- und YouTube-Benachrichtigungen, Ping-Rollen, Live-Rolle, Gewinnspiele, Level und Vorschläge."
---

# Community für Creator und Streamer

Für Twitch-Streamer, YouTuberinnen und YouTuber und ihre Communitys. Am Ende wählen Fans selbst, welche Benachrichtigungen sie pingen, Live-Meldungen kommen automatisch und Gewinnspiele belohnen Leute, die mitmachen.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Die Kanäle `#live`, `#videos`, `#rollen`, `#gewinnspiele` und `#ideen` sowie die Rollen "Stream-Ping", "Video-Ping" und "Live".
- Wie viele YouTube-Kanäle du verfolgen kannst, hängt von deinem Plan ab, siehe [Planbeschränkungen](/de/docs/scnx/guilds/plans#features).

## So richtest du es ein {#setup}

### 1. Zuerst die Ping-Rollen {#ping-roles}

Sende über [Als Bot anmelden](/de/docs/custom-bot/login-as-bot) eine Nachricht mit **Selbst-Rollen-Knöpfe** für "Stream-Ping" und "Video-Ping" in `#rollen`. So brauchst du nie @everyone.

### 2. Live-Meldungen für Twitch {#twitch}

Aktiviere die [Twitch-Benachrichtigungen](https://scnx.app/de/glink?page=bot/modules?query=twitch) und füge einen Streamer hinzu:

| Feld                  | Beispielwert                                                       |
| --------------------- | ------------------------------------------------------------------ |
| Streamer              | dein Login-Name aus `twitch.tv/name`, kein Link                    |
| Kanal                 | #live                                                              |
| Live-Nachricht        | "@Stream-Ping `%streamer%` ist live: `%title%` (`%game%`) `%url%`" |
| Live-Rolle Aktivieren | An, mit deiner Discord-Nutzer-ID und der Rolle "Live"              |

Wähle die Rollenerwähnung im Nachrichten-Editor aus. Der Bot prüft alle drei Minuten.

### 3. Uploads auf YouTube {#youtube}

Aktiviere die [YouTube-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/youtube-notifications). Trage dein @-Handle für Videos ein und in der zweiten Datei für Livestreams. Shorts kannst du ignorieren lassen. Angekündigt werden nur Videos der letzten 24 Stunden.

### 4. Faire Gewinnspiele {#giveaways}

Aktiviere [Gewinnspiele](/de/docs/custom-bot/modules/community/giveaways) und starte zum Beispiel so:

`/gmanage start channel:#gewinnspiele prize:Game-Key duration:3d winner-count:2 required-messages:20`

- `required-messages` zählt Nachrichten ab dem Start. Stille Mitleser, die nur für Preise kommen, sind so nicht sofort dabei.
- Stelle **Nachrichten-Zähl-Modus** so ein, dass nur echte Chatkanäle zählen, sonst wird für die Teilnahme gespammt.
- Mit **Zusätzliche Gewinnchancen** bekommen Abo- oder Booster-Rollen mehr Lose.
- Bedingungen werden bei der Auslosung erneut geprüft. Schreib die Regeln in den Preistext oder den Kanal.

Belohne keine Einladungen mit Losen. Das verstößt gegen die Regeln von Discord und unsere Bedingungen.

### 5. Level und Ideen {#levels}

Aktiviere [Level](/de/docs/custom-bot/modules/community/levels) und vergib bei Level 5 oder 10 eine Rolle, etwa mit Zugang zu `#stammgäste`. Mit [Vorschlägen](/de/docs/custom-bot/modules/administration/suggestions) in `#ideen` stimmen Fans über deine nächsten Themen ab.

## Häufige Fragen {#questions}

**Kann der Bot auch TikTok, Reddit oder Blogbeiträge ankündigen?** Dafür gibt es eigene Module für [TikTok](/de/docs/custom-bot/modules/integrations/tiktok-notifications), [Reddit](/de/docs/custom-bot/modules/integrations/reddit-notifications) und [RSS-Feeds](/de/docs/custom-bot/modules/integrations/rss-notifications). Richte sie einzeln ein und gib jedem den passenden Kanal und die passende Ping-Rolle.

**Kann er mehrere Streamer beobachten?** Ja. Lege in den Twitch-Einstellungen pro Streamer einen Eintrag an. Jeder hat seine eigene Nachricht, seinen eigenen Kanal und auf Wunsch eine Live-Rolle.

**Kommt die Live-Meldung sofort?** Nein. Der Bot prüft alle paar Minuten, rechne also nach dem Streamstart mit etwas Verzögerung.

**Kann ich neu auslosen, wenn sich jemand nicht meldet?** Ja, mit `/gmanage reroll` und der Nachrichten-ID des Gewinnspiels. Mit `prevent-duplicates` werden frühere Gewinner nicht erneut gezogen. Gewinner-Rollen bleiben bei der ersten Person, entferne sie selbst.

**Wer darf Gewinnspiele starten?** Standardmäßig Mitglieder mit **Nachrichten verwalten**. Für deine Moderation änderst du das in den Befehlsrechten von Discord.

**Brauche ich für die Meldungen einen eigenen Kanal pro Plattform?** Nein, das entscheidest du. Ein gemeinsamer Kanal reicht für kleine Communitys. Postest du oft, trenne Streams und Videos, dann lässt sich jeder Kanal einzeln stummschalten und die Ping-Rollen bleiben sinnvoll.

## Mit einem zweiten Account testen {#test}

1. Klick beide Ping-Buttons und prüfe die Rollen.
2. Starte einen kurzen Stream oder warte auf den nächsten und prüfe Meldung und Rolle "Live".
3. Starte ein Gewinnspiel mit `duration:5m` und `required-messages:3`, nimm mit dem zweiten Account teil und prüfe die Auslosung.
4. Rufe nach ein paar Nachrichten `/profile` auf.
5. Nutze `/suggestion` und stimme ab.

## Was oft schiefgeht {#problems}

**Keine Live-Meldung.** Du hast einen Link statt des Login-Namens eingetragen, oder dem Bot fehlt in `#live` **Nachrichten senden** oder **Links einbetten**. Warte mindestens drei Minuten.

**Die Rolle wird nicht gepingt.** Die Rolle ist nicht erwähnbar und dem Bot fehlt das Recht, Rollen zu erwähnen.

**Die Rolle "Live" fehlt.** Die Bot-Rolle muss darüber stehen, die Nutzer-ID muss stimmen und du musst auf dem Server sein.

**Jemand kann nicht teilnehmen.** Es fehlen Nachrichten in gezählten Kanälen. `/gmessages` zeigt den Stand.

## Was du als Nächstes ergänzen kannst {#next}

- [Automatische Nachrichten](/de/docs/custom-bot/modules/tools/auto-messager) für den wöchentlichen Streamplan.
- Eigene Befehle, etwa eine Zitateliste oder Wunschliste, mit [Custom Commands](/de/docs/custom-commands/intro).

## Weiterführende Seiten {#related}

- [Neue Mitglieder](/de/docs/use-cases/member-onboarding)
- [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection)
- [Temporäre Kanäle](/de/docs/custom-bot/modules/community/temp-channels)
