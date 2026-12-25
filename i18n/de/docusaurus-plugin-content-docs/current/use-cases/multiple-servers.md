---
title: "Mehrere Server: Bots, Pläne und Zugriff"
sidebar_label: "Mehrere Server"
description: "SCNX auf mehreren Discord-Servern nutzen: ein Bot je Server, günstigere Pläne für weitere Server, Teamzugriff und was du wiederverwenden kannst."
---

# Mehrere Discord-Server betreiben

Für alle mit mehr als einem Server, etwa einer öffentlichen Community und einem eigenen Team- oder Partnerserver, oder je einem Server pro Sprache oder Spiel. Hier steht, was du je Server einrichtest, was du wiederverwenden kannst und was nicht geht.

## Was ist auf jedem Server getrennt? {#separate}

| Je Server                                               | Hinweis                                                       |
| ------------------------------------------------------- | ------------------------------------------------------------- |
| Custom-Bot und Support-Bot                              | Höchstens je einer, jeder arbeitet nur auf seinem Server      |
| Module, Einstellungen und Custom Commands               | Änderungen auf einem Server ändern auf dem anderen nichts     |
| Level, Verwarnungen, Tickets und weitere Daten des Bots | Werden nicht zwischen Servern geteilt                         |
| Plan                                                    | Ein bezahlter Plan gilt für einen Server                      |
| Trusted Admins                                          | Werden je Server vergeben                                     |
| [Dateibibliothek](/de/docs/scnx/guilds/files) und Backups | Gehören zum Server                                          |

Dein SCNX-Login ist für alle derselbe. Du wechselst im Dashboard zwischen den Servern.

## Den zweiten Server einrichten {#setup}

1. [Füge den Server zu SCNX hinzu](/de/docs/setup). Du musst ihn besitzen oder **Administrator** haben.
2. [Richte dort einen eigenen Custom-Bot ein](/de/docs/custom-bot). Den Bot anlegen können nur Serverbesitzer oder Co-Owner. Erstelle dafür eine neue Discord-Anwendung und verwende nicht das Token deines ersten Bots. Name und Bild dürfen bei beiden gleich sein.
3. Aktiviere und konfiguriere dort die Module, die du brauchst.
4. Trag deine Helfer auch auf diesem Server als [Trusted Admins](/de/docs/scnx/guilds/trusted-admins#permissions) ein.

## Pläne für mehrere Server {#plans}

Jeder Server hat seinen eigenen Plan. Nicht alle brauchen denselben, ein kleiner Server kann in unserem Starter-Plan bleiben.

Beim Upgrade kannst du [zusätzliche Server](/de/docs/scnx/guilds/plans#additional-servers) zu einem günstigeren Preis ins Abo nehmen. [Lifetime-Pläne](/de/docs/scnx/guilds/plans#lifetime) gehören zu deinem Account und lassen sich zwischen Servern verschieben.

Willst du einen Server aus einem gemeinsamen Abo nehmen oder einen Plan umziehen, [melde dich bei uns](https://scnx.app/help), bevor du kündigst oder etwas löschst.

## Was kannst du wiederverwenden? {#reuse}

- **Nachrichtendesigns:** Nutze im Nachrichten-Editor [Nachricht teilen](/de/docs/scnx/guilds/message-editor#share), öffne den Link und kopiere dort die Nachricht. Füge sie dann mit **Nachricht einfügen** im Editor auf deinem anderen Server ein und prüfe Kanäle und Rollen darin. Es ist eine Kopie, spätere Änderungen werden nicht übernommen.
- **Nachrichten aus Modulen:** Mit einer Organisation im Marketplace kannst du die Nachrichten einer Konfigurationsdatei eines Moduls als [Konfigurationsvorlage](/de/docs/scnx-api/marketplace/shared-content#configuration-templates) speichern und auf deinen anderen Server anwenden. Sie überschreibt dort diese Nachrichten und ändert keine anderen Einstellungen.
- **Moduleinstellungen mit einem KI-Assistenten:** Verbinde [deinen KI-Assistenten](/de/docs/custom-commands/mcp#bot-modules) und erlaube ihm die Bot-Module beider Server. Er kann die Einstellungen auf einem Server lesen und auf dem anderen setzen. Sag ihm, welche Kanäle und Rollen er dort nehmen soll. Nachrichten mit Embeds oder Buttons bleiben Sache des Editors.
- **Eigene Automationen:** Mit [Custom Commands V3](/de/docs/custom-commands/intro) (Beta) kannst du [ein Modul veröffentlichen](/de/docs/custom-commands/sharing) und über den Teilen-Link auf deinem anderen Server installieren. Zum Veröffentlichen brauchst du eine Organisation, die Schritte stehen dort.
- **Kanäle und Rollen:** [Stelle ein Backup auf einem anderen Server wieder her](/de/docs/scnx/guilds/backups#restore-other-server), der dir gehört. Er braucht einen eigenen Bot, der läuft und Backups erstellt. Ein Backup kopiert den Discord-Server, nicht deine Bot-Einstellungen. Lies vorher, was dabei überschrieben wird.
- **Ankündigungen:** Lass den anderen Server in Discord deinem Ankündigungskanal folgen. [Automatische Veröffentlichung](/de/docs/custom-bot/modules/tools/auto-publisher) schickt neue Beiträge an die Folgenden.

Eine Synchronisierung, die Moduleinstellungen auf zwei Servern gleich hält, gibt es nicht. Plane Zeit für die Einrichtung und spätere Änderungen ein.

## Was nicht geht {#limits}

- **Ein Bot auf zwei Servern.** Ein Bot arbeitet nur auf dem Server, für den er angelegt wurde.
- **Gemeinsame Level, Verwarnungen oder Economy.** Jeder Bot führt seine eigenen Daten.
- **Moderation, die mitwandert.** Ein Bann auf einem Server bannt die Person nicht auf deinem anderen.
- **Ein Support-Bot für zwei Server.** Jeder Server hat seinen eigenen Support-Bot mit eigenen Tickets.

Willst du auf einen neuen Server **umziehen**, statt beide zu betreiben, lies [Daten übertragen](/de/docs/scnx/guilds/faq#transfer), bevor du dort etwas einstellst, denn eine vollständige Übertragung überschreibt die Einstellungen. Brauchst du mehr, frag nach unserem [Enterprise-Plan](/de/docs/scnx/guilds/plans#enterprise).

## Den zweiten Server prüfen {#test}

1. Prüfe vor dem Speichern, ob im Dashboard der richtige Server ausgewählt ist.
2. Tritt dem neuen Server mit einem zweiten Account bei und teste jedes aktive Modul.
3. Bitte eine Person aus deinem Team, sich anzumelden, und prüft gemeinsam, dass sie nur das sieht, was du freigegeben hast.

## Was oft schiefgeht {#problems}

**Dein erster Bot funktioniert auf dem zweiten Server nicht.** Er gehört zum ersten. Richte auf dem zweiten Server einen neuen Bot ein.

**Eine Bezahlfunktion fehlt auf einem Server.** Der Plan liegt auf einem anderen. Sieh auf der Preisseite dieses Servers nach.

**Jemand aus dem Team sieht den neuen Server nicht.** Der Trusted-Admin-Zugriff wurde nur auf dem ersten vergeben.

## Weiterführende Seiten {#related}

- [Bots auf SCNX](/de/docs/scnx/guilds/bots#invite-bot)
- [Pläne und Abos](/de/docs/scnx/guilds/plans)
- [Große Umbauten](/de/docs/use-cases/before-big-changes)
