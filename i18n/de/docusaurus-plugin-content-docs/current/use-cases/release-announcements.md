---
title: "Releases und Störungen: Nutzer informieren"
sidebar_label: "Releases und Störungen"
description: "Für Software-Anbieter: Ping-Rollen, Release-Feeds, Meldungen der Statusseite, Veröffentlichen an folgende Server und Support-Antworten bei Störungen."
---

# Releases und Störungen ankündigen

Für Teams, die den Discord-Server zu einer Software, einer API oder einem gehosteten Dienst betreiben. Am Ende erscheinen neue Releases von selbst, Nutzer wählen, wofür sie gepingt werden, und bei einer Störung finden sie eine klare Antwort.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Die Kanäle `#ankündigungen` (ein Ankündigungskanal in Discord), `#changelog` und `#status`.
- **Kanal ansehen**, **Nachrichten senden** und **Links einbetten** für den Bot in allen dreien.
- Nutzt du SCNX kommerziell, brauchst du unseren Professional-Plan, siehe [kommerzielle Nutzung](/de/docs/scnx/guilds/faq#commercial-usage).

Mach alle drei Kanäle für Mitglieder schreibgeschützt, damit Meldungen nicht in Antworten untergehen.

## So richtest du es ein {#setup}

### 1. Nutzer wählen ihre Pings {#ping-roles}

Poste über [Als Bot anmelden](/de/docs/custom-bot/login-as-bot) eine Nachricht mit je einem **Selbstrollen-Button** für "Releases" und "Störungen", die die jeweilige Rolle umschalten. Der Bot braucht **Rollen verwalten**, und seine Rolle muss über beiden stehen.

### 2. Releases automatisch posten {#release-feed}

Aktiviere [RSS-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/rss-notifications) und lege einen Feed an. Für Releases eines öffentlichen GitHub-Repositorys lautet die Adresse `https://github.com/OWNER/REPOSITORY/releases.atom`.

| Feld             | Beispielwert                                       |
| ---------------- | -------------------------------------------------- |
| Kanal            | #changelog                                         |
| RSS-/Atom-Feed-URL | dein Release- oder Changelog-Feed                |
| Nachricht        | `<@&ROLLEN_ID> Neues Release: %title% %url%`       |

Die Rollenerwähnung gehört in den Nachrichtentext, nicht in ein Embed. Der Bot prüft alle fünfzehn Minuten und meldet nur Einträge, die in den letzten dreißig Minuten erschienen sind. Wie viele Feeds du anlegen kannst, hängt von deinem Plan ab.

### 3. Große Releases selbst ankündigen {#announcements}

Schreib die Release Notes für `#ankündigungen` in "Als Bot anmelden" und [plane sie](/de/docs/custom-bot/login-as-bot#scheduling) auf die Minute deines Releases.

Aktiviere [Automatische Veröffentlichung](/de/docs/custom-bot/modules/tools/auto-publisher). So bekommen Kunden, die deinem Kanal folgen, die Beiträge auf ihren eigenen Servern. Schalte **Bots ignorieren?** aus, denn diese Beiträge kommen von deinem Bot.

### 4. Störungen in `#status` anzeigen {#status}

Bietet deine Statusseite einen RSS- oder Atom-Feed, trag ihn als zweiten Feed ein, mit `#status` als Kanal und der Rolle "Störungen" in der Nachricht. Das Modul meldet neue Einträge im Feed. Ändert sich später ein bereits gemeldeter Eintrag, wird er nicht erneut gepostet. Updates schreibst du also selbst in "Als Bot anmelden".

Ein Feed ersetzt kein Monitoring: Er zeigt nur, was deine Statusseite veröffentlicht, und das ein paar Minuten später.

### 5. Die Frage "Ist es down?" beantworten {#support}

Poste während einer Störung den aktuellen Stand in `#status` und verweise darauf. Nutzt du unseren [Support-Bot](/de/docs/support-bot) mit der [KI-FAQ](/de/docs/support-bot/ai-faq/intro) (in der Beta, ab unserem Unlimited-Plan, verbraucht KI-Guthaben):

1. Lege einen [FAQ-Eintrag](/de/docs/support-bot/ai-faq/faq-entries) "Aktuelle Störung" an: was betroffen ist, was Nutzer tun können und wo Updates erscheinen.
2. Mit dem [Gatekeeper vor dem Ticket](/de/docs/support-bot/ai-faq/pre-ticket-gatekeeper) sehen Nutzer bei einem Ticket mit Thema zuerst die Antwort und können das Ticket trotzdem öffnen.
3. Archiviere den Eintrag, wenn die Störung vorbei ist.

Die komplette Ticket-Einrichtung steht unter [Produktsupport](/de/docs/use-cases/product-support).

### 6. Optional: Werkzeuge direkt anbinden {#flows}

Mit [Custom Commands V3](/de/docs/custom-commands/intro), derzeit in der Beta, kann ein Ablauf starten, sobald [GitHub ein Release meldet](/de/docs/custom-commands/reference/triggers/bot-integrations/collection-github#github-release-changed), ohne auf den Feed zu warten. Außerdem gibt es [Statuspage-Aktionen](/de/docs/custom-commands/reference/actions/bot-integrations/collection-statuspage), zum Beispiel um offene Störungen per Slash-Befehl anzuzeigen. Welche externen Hosts Abläufe ansprechen dürfen, hängt von deinem Plan ab, siehe [erlaubte Dienste](/de/docs/custom-commands/integrations#allowed-services).

Nutzt du für Releases sowohl einen Ablauf als auch einen Feed, schalte eines davon aus, damit nichts doppelt erscheint.

## Was deine Nutzer sehen {#users}

Zwei Buttons für die Pings, Release-Meldungen in `#changelog`, deine Notizen in `#ankündigungen` (auch auf Servern, die dem Kanal folgen) und Störungen in `#status`.

## Testen, bevor du dich darauf verlässt {#test}

1. Klick die Rollen-Buttons mit einem zweiten Account.
2. Prüfe die Statuszeile über jedem Feed auf der Konfigurationsseite: Sie zeigt, ob der Feed überwacht wird, und nennt Probleme.
3. Plane eine Testnotiz für einen privaten Ankündigungskanal und prüfe, ob sie veröffentlicht wird.
4. Stell die Frage zur Störung im **Test-Chat** der KI-FAQ.

## Was oft schiefgeht {#problems}

**Nach dem Anlegen eines Feeds erscheint nichts.** Ältere Einträge werden nicht gesendet. Warte auf den nächsten neuen Eintrag.

**Die Rolle wird nicht gepingt.** Die Erwähnung steht in einem Embed, oder die Rolle ist nicht erwähnbar und der Bot darf nicht alle Rollen erwähnen.

**Folgende Server bekommen nichts.** **Bots ignorieren?** ist an, der Kanal ist kein Ankündigungskanal, oder das Veröffentlichungslimit von Discord ist erreicht.

**Ein Feed bleibt leer.** Er verlangt eine Anmeldung, ist nur in deinem Netz erreichbar oder sperrt Rechenzentren.

## Weiterführende Seiten {#related}

- [Game-Community](/de/docs/use-cases/game-studio)
- [Produktsupport](/de/docs/use-cases/product-support)
- [Referenz zu RSS-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/rss-notifications)
