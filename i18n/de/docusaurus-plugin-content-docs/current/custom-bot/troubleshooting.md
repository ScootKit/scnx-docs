---
title: "Discord-Bot offline oder ohne Befehle: Lösungen"
sidebar_label: "Fehlerbehebung"
description: "Warum dein SCNX-Bot offline ist, nicht reagiert oder keine Slash-Befehle zeigt. Dazu fehlende Berechtigungen, Konfigurationsfehler und Fehler-Log."
---

# Fehlerbehebung

Diese Anleitung hilft dir, häufige Probleme mit deinem SCNX-Eigenem-Bot zu lösen. Falls dein Problem ein bestimmtes Modul betrifft, schau bitte im Bereich [Modulspezifische Fehlerbehebung](#module-troubleshooting) weiter unten.

Diese Seite gilt für Bots, die auf SCNX eingerichtet wurden. Gehört der Bot zu einem fremden Server oder einem anderen Dienst, kann nur dessen Betreiber helfen.

## Allgemeine Probleme {#general}

Fang hier an: Öffne das [Dashboard deines Bots](https://scnx.app/de/glink?page=bot/manage) und schau dir den Status und
eventuelle Warnboxen oben an. Danach lohnt sich die Seite "Probleme" deines Bots. Dort werden die meisten Fehler mit
Lösung benannt.

### Warum ist mein Discord-Bot offline? {#bot-offline}

<details>
  <summary>Der Bot wird auf Discord nicht als online angezeigt</summary>
  <ul>
    <li>Öffne das <a href="https://scnx.app/de/glink?page=bot/manage">Dashboard deines Bots</a> und prüfe den Status.</li>
    <li>Ist der Bot gestoppt, klicke auf "Bot starten".</li>
    <li>Im Starter-Plan stoppt der Bot, wenn die kostenlose Zeit abläuft. <a href="/docs/custom-bot#keep-online">Verlängere den Plan</a> mit einem Werbevideo und starte den Bot.</li>
    <li>Läuft der Bot laut Dashboard, ist in Discord aber offline? Warte kurz. Discord braucht bis zu 5 Minuten, um den Status zu übernehmen.</li>
    <li>Kommt er trotzdem nicht online, klicke auf "Bot neustarten" und öffne das "Fehler-Log" im Dashboard.</li>
  </ul>
</details>

Du willst Bescheid bekommen, wenn dein Bot ausfällt? Richte [Benachrichtigungen bei Ausfällen](/docs/scnx/guilds/bots#notifications) ein.

### Das Dashboard sagt dir, warum der Bot nicht läuft {#blocked}

<details>
  <summary>Eine Warnbox sagt, dass der Bot nicht starten kann oder nicht funktioniert</summary>

| Meldung                                                                                         | Das hilft                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Dein Bot läuft, ist aber noch nicht auf deinem Server"                                         | Lade den Bot über den Einladen-Button ein und wähle deinen Server.                                                                                                                                                                                                                                 |
| "Dein Bot kann sich nicht bei Discord anmelden" oder "Discord hat deinen Bot-Token abgelehnt"   | Der gespeicherte Token ist falsch oder wurde zurückgesetzt. Setze den Token im [Discord Developer Portal](https://discord.com/developers/applications) unter "Bot" zurück, trage ihn mit "Bot-Token ändern" ein und starte den Bot. Siehe [Bot-Token ändern](/docs/scnx/guilds/bots#change-token). |
| "Discord hat den Start deines Bots abgelehnt", oder im Log "intents were not enabled correctly" | SCNX schaltet die privilegierten Intents bei der Einrichtung ein, einer wurde also später ausgeschaltet. Aktiviere im Developer Portal unter "Bot" wieder "Presence Intent", "Server Members Intent" und "Message Content Intent", speichere und starte den Bot.                                   |
| "Dein Bot wurde von deinem Server entfernt"                                                     | Lade den Bot wieder ein und starte ihn.                                                                                                                                                                                                                                                            |
| "SCNX akzeptiert deinen Bot nicht mehr"                                                         | Klicke auf "Zugriffstoken neu abgleichen und starten". Stoppt er sofort wieder, [melde dich beim Support](https://scnx.app/help).                                                                                                                                                                  |
| "Die Konfiguration deines Bots ist ungültig"                                                    | Öffne die Seite "Probleme", korrigiere die genannte Einstellung und starte den Bot.                                                                                                                                                                                                                |

</details>

### Ich kann meinen Bot nicht einladen: Fehler mit "Code Grant" {#invite-code-grant}

Meldet Discord etwas mit "Code Grant", oder sagt das Dashboard, dass dein Bot nicht eingeladen werden kann, ist bei deiner Applikation die Option "Requires OAuth2 Code Grant" eingeschaltet. Öffne das [Discord Developer Portal](https://discord.com/developers/applications), wähle deine Applikation, geh zu "Bot", schalte "Requires OAuth2 Code Grant" **aus**, speichere und [lade den Bot erneut ein](/docs/scnx/guilds/bots#invite-bot).

### Warum reagiert mein Bot nicht auf Befehle? {#not-responding}

<details>
  <summary>Befehle tun nichts, oder Discord meldet, dass die Anwendung nicht reagiert</summary>
  <ul>
    <li>Prüfe, ob der Bot online ist (siehe <a href="#bot-offline">Der Bot wird als offline angezeigt</a>).</li>
    <li>Öffne im Developer Portal deine Applikation unter "General Information" und lass das Feld "Interactions Endpoint URL" komplett leer. Starte den Bot danach neu. Steht dort etwas, bekommt dein Bot keine Befehle.</li>
    <li>Starte den Bot neu und prüfe das "Fehler-Log".</li>
  </ul>
</details>

<details>
  <summary>Der Bot antwortet auf einen Befehl mit einer Warnung</summary>

Die Meldungen erscheinen in der Sprache deines Bots. Hier auf Englisch:

| Der Bot schreibt                                                                        | Das bedeutet es                                                                                                                                                                                    |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The bot is currently starting up. Please try again in a few minutes."                  | Der Bot startet noch. Versuch es gleich nochmal.                                                                                                                                                   |
| "Not enough permissions"                                                                | Der Befehl ist nur für Server-Eigentümer und Trusted Admins, zum Beispiel `/reload`.                                                                                                               |
| "This command is currently disabled by the server configuration."                       | Der Befehl ist in deinen Einstellungen ausgeschaltet.                                                                                                                                              |
| "Command not found"                                                                     | Der Befehl gehört zu einem ausgeschalteten Modul oder einem gelöschten eigenen Befehl. Prüfe die [Module](https://scnx.app/de/glink?page=bot/modules), speichere und starte deine Discord-App neu. |
| "You can't use this here - you don't have permission to send messages in this channel." | Nutze den Befehl in einem Kanal, in dem du schreiben darfst.                                                                                                                                       |
| "Command execution failed"                                                              | Prüfe die Seite "Probleme" und das "Fehler-Log". Kommst du nicht weiter, schick dem [Support](https://scnx.app/help) einen Screenshot der Meldung.                                                 |

</details>

### Warum werden die Slash-Befehle nicht angezeigt? {#missing-commands}

<details>
  <summary>Slash-Befehle werden in der Befehlsauswahl nicht angezeigt</summary>
  <ul>
    <li>Prüfe unter <a href="https://scnx.app/de/glink?page=bot/modules">Module</a>, ob das Modul zum Befehl eingeschaltet ist und du gespeichert hast.</li>
    <li>Klicke im Dashboard auf "Konfiguration neu laden" (oder nutze <code>/reload</code>).</li>
    <li>Starte deine Discord-App neu oder lade sie mit Strg+R (Cmd+R am Mac) neu.</li>
    <li>Discord zeigt dir nur Befehle, die du nutzen darfst. Prüfe Servereinstellungen > Integrationen > dein Bot und lies <a href="/docs/custom-bot/slash-commands">Berechtigungen für Slash-Befehle</a>.</li>
    <li>Fehlen alle Befehle deines Bots, lade ihn über das Dashboard erneut ein, damit er Befehle anlegen darf.</li>
    <li>Discord begrenzt, wie viele Befehle pro Tag neu angelegt werden können. Die Seite "Probleme" sagt dir das. Lade den Bot dann nach 24 Stunden neu.</li>
  </ul>
</details>

## Fehler bei den Berechtigungen {#permissions}

### Missing Access / Missing Permissions {#missing-access}

Viele Probleme mit dem Eigenen-Bot werden durch fehlende Berechtigungen verursacht. Wenn der Bot nicht wie erwartet funktioniert, zeigt der Fehler-Log in deinem Dashboard oft Fehler wie „Missing Access" oder „Missing Permissions" an.

Hier findest du die häufigsten Probleme mit Berechtigungen und deren Lösungen:

<details>
  <summary>Missing Access</summary>

Der Bot hat keinen Zugriff auf den Kanal, in dem er agieren soll. Um dies zu beheben:

  <ol>
    <li>Öffne die Kanaleinstellungen in Discord.</li>
    <li>Klicke auf den Bereich „Berechtigungen"</li>
    <li>Füge die Rolle des Bots (oder den Bot selbst) hinzu und gewähre die <code>Kanal anzeigen</code> Berechtigung.</li>
    <li>Wenn der Kanal einer Kategorie untergeordnet ist, vergewissere dich, dass der Bot auch auf die entsprechende Kategorie Zugriff hat.</li>
  </ol>
</details>

<details>
  <summary>Missing Permissions to send messages</summary>

Falls der Bot den Kanal sehen, aber nicht darin schreiben kann: Erteile dem Bot in den Kanaleinstellungen folgende Rechte:

  <ul>
    <li><code>Nachrichten senden</code></li>
    <li><code>Links einbetten</code> (für Embeds benötigt)</li>
    <li><code>Dateien anhängen</code> (falls der Bot Bilder oder Dateien senden soll)</li>
  </ul>
</details>

<details>
  <summary>Missing Permissions to manage roles</summary>

Dem Bot fehlt die Berechtigung, Rollen zu vergeben oder zu entziehen. Zur Problemlösung:

  <ol>
    <li>Stelle sicher, dass der Bot über die Berechtigung <code>Rollen verwalten</code> auf deinem Server verfügt</li>
    <li>In der Rollenhierarchie des Servers (Servereinstellungen > Rollen) muss die Rolle des Bots <strong>über</strong> den Rollen stehen, die er verwalten soll.</li>
    <li>Der Bot kann niemals Rollen verwalten, die höher als seine eigene höchste Rolle eingestuft sind oder auf derselben Ebene liegen.</li>
  </ol>
</details>

<details>
  <summary>Missing Permissions to manage channels</summary>

Der Bot kann die Kanaleinstellungen nicht ändern (z. B. für Kanalstatistiken, temporäre Kanäle oder zum Sperren). Gewähre dem Bot die Berechtigung <code>Kanäle verwalten</code> auf deinem Server oder in den spezifischen Kanälen.

</details>

<details>
  <summary>Missing Permissions to moderate members</summary>

Der Bot kann Mitglieder nicht stummschalten (Muten). Stelle sicher:

  <ul>
    <li>Dass der Bot die <code>Mitglieder in Timeout</code> Berechtigung besitzt.</li>
    <li>Die Rolle des Bots in der Rollenhierarchie über der höchsten Rolle des Zielnutzers steht.</li>
  </ul>
</details>

<details>
  <summary>Missing Permissions to kick or ban members</summary>

Stelle sicher, dass:

  <ul>
    <li>Der Bot über die <code>Mitglieder kicken, annehmen oder ablehnen</code> und/oder <code>Mitglieder bannen</code> Berechtigungen verfügt.</li>
    <li>Die Rolle des Bots in der Rollenhierarchie über der höchsten Rolle des Zielnutzers steht.</li>
    <li>Der Zielnutzer nicht der Server-Eigentümer ist (der Server-Eigentümer kann niemals gekickt oder gebannt werden).</li>
  </ul>
</details>

### Der Bot kann den Nicknamen des Server-Eigentümers nicht ändern {#owner-nickname}

Der Bot kann den Nicknamen des Server-Eigentümers nicht ändern. Dies ist eine Einschränkung von Discord, die für alle Bots gilt – unabhängig von deren Berechtigungen oder ihrer Position in der Rollenhierarchie. Hierfür gibt es keine Umgehungsmöglichkeit.

## Fehler bei der Konfiguration {#configuration}

<details>
  <summary>Ein Modul hat einen roten Punkt und funktioniert nicht mehr</summary>
  <ul>
    <li>Der rote Punkt bedeutet, dass im Modul ein Fehler aufgetreten ist und es sich selbst deaktiviert hat.</li>
    <li>Öffne die Problem-Seite deines Bots und klick auf das Modul, um seine Probleme zu filtern. Behebe, was dort steht, und lade deinen Bot neu.</li>
  </ul>
</details>

<details>
  <summary>Der Bot zeigt Konfigurationsprobleme in der Problemliste an</summary>
  <ul>
    <li>Dein Bot prüft alle eingestellten Rollen und Kanäle darauf, ob er sie verwenden kann, zum Beispiel ob eine Belohnungsrolle über seiner höchsten Rolle steht oder ob er in einen Log-Kanal schreiben darf.</li>
    <li>Jedes Problem wird mit dem betroffenen Modul und der Einstellung aufgelistet. Behebe die Ursache (verschiebe zum Beispiel die Rolle des Bots weiter nach oben oder erteile die fehlende Kanalberechtigung), dann verschwindet der Hinweis automatisch.</li>
    <li>Die Prüfung läuft beim Start des Bots, nach jedem Neuladen der Konfiguration und wenn sich ein Kanal oder eine Rolle ändert. Deaktivierte Funktionen werden übersprungen.</li>
  </ul>
</details>

<details>
  <summary>Ein Modul ist wegen eines fehlenden privilegierten Intents deaktiviert</summary>
  <ul>
    <li>Ist <strong>Server Members</strong>, <strong>Presence</strong> oder <strong>Message Content</strong> im Discord Developer Portal deaktiviert, startet der Bot trotzdem, aber Module, die den fehlenden Intent benötigen, werden deaktiviert. Module, die ihn nur für optionale Funktionen nutzen, laufen weiter.</li>
    <li>SCNX schaltet diese Intents bei der Einrichtung ein. Meldet die Seite "Probleme", dass einer aus ist, wurde er später im Discord Developer Portal ausgeschaltet: Schalte ihn dort wieder ein und starte den Bot neu. Das Problem verlinkt direkt auf die richtige Seite. Das passiert auch, wenn du <a href="/de/docs/scnx/guilds/bots#change-token">den Bot-Token</a> gegen den einer anderen Applikation getauscht hast.</li>
    <li>Bei sehr großen Servern muss Discord diesen Zugriff erst freigeben. <a href="https://scnx.app/de/help">Schreib uns</a>, wir helfen dir dabei.</li>
  </ul>
</details>

<details>
  <summary>Änderungen an der Konfiguration werden nicht übernommen</summary>
  <ul>
    <li>Speichere und lade den Bot dann neu: mit "Konfiguration jetzt neu laden" im Fenster nach dem Speichern oder mit "Konfiguration neu laden" im <a href="https://scnx.app/de/glink?page=bot/manage">Dashboard deines Bots</a>.</li>
    <li>Änderungen an den Grundeinstellungen des Bots brauchen einen Neustart ("Bot neustarten").</li>
    <li>Prüfe die Seite "Probleme" und das "Fehler-Log".</li>
  </ul>
</details>

<details>
  <summary>Ungültige Konfigurationswerte</summary>
  <ul>
    <li>Stelle sicher, dass alle Pflichtfelder ausgefüllt sind.</li>
    <li>Stelle sicher, dass alle verwendeten IDs für Kanäle und Rollen korrekt sind und die entsprechenden Kanäle oder Rollen nicht gelöscht wurden.</li>
    <li>Achte bei Embed-Konfigurationen darauf, dass du einen gültigen Hex-Farbcode verwendest (z. B. #7289DA). Siehe: <a href="/de/docs/custom-bot/additional-features/#embed-colors">Unterstützte Farbwerte</a>.</li>
    <li>Überprüfe den Fehler-Log in deinem Dashboard auf spezifische Fehlermeldungen bezüglich ungültiger Konfigurationen.</li>
  </ul>
</details>

## Häufige Fehlermeldungen in den Logs {#log-errors}

Hier findest du häufige Fehler, die du im Fehler-Log deines Bots finden kannst, und deren Bedeutung:

| Fehler                   | Bedeutung                                                                  | Lösung                                                                                                       |
| ------------------------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `Missing Access`         | Der Bot hat keinen Zugriff auf den Kanal.                                  | Gewähre dem Bot im betroffenen Kanal die Berechtigung „Kanal anzeigen".                                      |
| `Missing Permissions`    | Dem Bot fehlt eine erforderliche Berechtigung, für eine Handlung           | Überprüfe, welche Berechtigung fehlt, und teile sie dem Bot zu.                                              |
| `Unknown Channel`        | Der in den Einstellungen hinterlegte Kanal wurde gelöscht.                 | Passe deine Einstellungen an und wähle einen existierenden Kanal aus.                                        |
| `Unknown Role`           | Die in den Einstellungen hinterlegte Rolle wurde gelöscht.                 | Passe deine Einstellungen an und wähle eine existierende Rolle aus.                                          |
| `Unknown Message`        | Die in der Konfiguration verknüpfte Nachricht ist nicht mehr vorhanden.    | Konfiguriere das Modul neu oder lass den Bot die Nachricht neu erstellen.                                    |
| `Invalid Form Body`      | Eine Nachricht oder ein Embed überschreitet die Zeichenlimits von Discord. | Kürze deine konfigurierten Nachrichten oder den Inhalt des Embeds.                                           |
| `DiscordAPIError[50013]` | Dem Bot fehlen die Berechtigungen für diese Aktion.                        | Überprüfe und korrigiere die Berechtigungen des Bots. (siehe [Fehler bei den Berechtigungen](#permissions)). |
| `DiscordAPIError[50001]` | Der Bot kann nicht auf die Ressource zugreifen.                            | Gewähre dem Bot Zugriff auf den Kanal oder die Ressource.                                                    |
| `DiscordAPIError[30005]` | Es gibt zu viele Rollen auf dem Server.                                    | Discord begrenzt die Anzahl der Rollen. Entferne ungenutzte Rollen.                                          |

## Verwendung des Fehler-Logs {#error-log}

Der Fehler-Log ist dein wichtigstes Werkzeug zur Diagnose von Problemen. Du findest es in deinem [„Bot-Status"-Panel](https://scnx.app/de/glink?page=bot/manage).

1. Öffne das [Dashboard deines Bots](https://scnx.app/de/glink?page=bot/manage) und klappe in der Statuskarte das "Fehler-Log" auf.
2. Suche nach aktuellen Fehlermeldungen, die dem Zeitraum deines Problems entsprechen.
3. Die Fehlermeldung enthält in der Regel den Namen des Moduls und eine Beschreibung dessen, was genau den Fehler verursacht hat
4. Kommst du nicht weiter, [teile deine Logs](/docs/scnx/guilds/bots#sharing-logs) mit dem [SCNX Support Team](https://scnx.app/help).

## Modulspezifische Fehlerbehebung {#module-troubleshooting}

Sollte der Fehler im Zusammenhang mit einem speziellen Modul stehen, schaue in den entsprechenden Fehlerbehebungs-Bereich für direkte Unterstützung:

### Administration-Module

- [Admin-Tools](/de/docs/custom-bot/modules/administration/admin-tools/#troubleshooting) - Verschieben von Kanälen/Rollen, Importieren von Emojis, temporäre Rollen
- [Automatisches Löschen](/de/docs/custom-bot/modules/administration/auto-delete/#troubleshooting) - Automatisches Löschen von Nachrichten
- [Kanal-Statistiken](/de/docs/custom-bot/modules/administration/channel-stats/#troubleshooting) - Statistik-Kanäle
- [Fortgeschrittenes Logging](/de/docs/custom-bot/modules/administration/logging/#troubleshooting) - Protokollierung von Serveränderungen
- [Partner-Liste](/de/docs/custom-bot/modules/administration/partner-list/#troubleshooting) - Partner-Liste
- [Status-Rollen](/de/docs/custom-bot/modules/administration/status-roles/#troubleshooting) - Rollen basierend auf dem Discord-Status
- [Vorschläge](/de/docs/custom-bot/modules/administration/suggestions/#troubleshooting) - Vorschlags-System
- [Teammitglieder-Ziele](/de/docs/custom-bot/modules/administration/team-goals/#troubleshooting) - Wöchentliche Nachrichtenziele für Teammitglieder
- [Teammitglieder-Liste](/de/docs/custom-bot/modules/administration/team-list/#troubleshooting) - Automatisch aktualisierendes Team-Embed
- [Willkommen und Boosts](/de/docs/custom-bot/modules/administration/welcomer/#troubleshooting) - Willkommens-, Abschieds- und Boost-Nachrichten

### Bot-Module

- [Betterstatus](/de/docs/custom-bot/modules/bot/betterstatus/#troubleshooting) - Benutzerdefinierter Bot-Status
- [Reaction Roles](/de/docs/custom-bot/modules/bot/reaction-roles/#troubleshooting) - Selbstzuweisbare Rollen via Reaktionen

### Community-Module

- [Aktivitäts-Streaks](/de/docs/custom-bot/modules/community/activity-streak/#troubleshooting) - Verfolgung von Aktivitäts-Streaks
- [Anonymer Chat](/de/docs/custom-bot/modules/community/anonymous-chat/#troubleshooting) - Anonyme Nachrichten
- [Geburtstags-Kalender](/de/docs/custom-bot/modules/community/birthday/#troubleshooting) - Verfolgung von Geburtstagen
- [Color me](/de/docs/custom-bot/modules/community/color-me/#troubleshooting) - Benutzerdefinierte Farbrollen
- [Economy](/de/docs/custom-bot/modules/community/economy-system/#troubleshooting) - Virtuelles Economy-System
- [Gewinnspiele](/de/docs/custom-bot/modules/community/giveaways/#troubleshooting) - Gewinnspiele-System
- [Sammel die Codes](/de/docs/custom-bot/modules/community/hunt-the-code/#troubleshooting) - Code-Suche Spiel
- [Level-System](/de/docs/custom-bot/modules/community/levels/#troubleshooting) - XP und Leveling
- [Live-Nachrichten](/de/docs/custom-bot/modules/community/live-messages/#troubleshooting) - Dynamische Statistik-Nachrichten
- [Rollen-Nicknamen](/de/docs/custom-bot/modules/community/nicknames/#troubleshooting) - Rollen-basierte Nicknames
- [Umfragen](/de/docs/custom-bot/modules/community/polls/#troubleshooting) - Umfragen-System
- [Erinnerungen](/de/docs/custom-bot/modules/community/reminders/#troubleshooting) - Erinnerungen-System
- [Serverinformationen](/de/docs/custom-bot/modules/community/serverinfo/#troubleshooting) - Kanal mit Serverinformationen
- [Starboard](/de/docs/custom-bot/modules/community/starboard/#troubleshooting) - Nachrichten Starboard
- [Sticky-Nachrichten](/de/docs/custom-bot/modules/community/sticky-messages/#troubleshooting) - Sticky-Nachrichten
- [Temporäre Channel](/de/docs/custom-bot/modules/community/temp-channels/#troubleshooting) - Temporäre Voice-Channel

### Spiele & Spaß-Module

- [Automatisches Reagieren](/de/docs/custom-bot/modules/fun/auto-react/#troubleshooting) - Automatisches Reagieren
- [Zähl-Spiel](/de/docs/custom-bot/modules/fun/counter/#troubleshooting) - Zähl-Spiel
- [Duel](/de/docs/custom-bot/modules/fun/duel/#troubleshooting) - Duell-Spiel
- [Emoji-Quiz](/de/docs/custom-bot/modules/fun/emoji-quiz/#troubleshooting) - Emoji-Quiz
- [Errate die Flagge!](/de/docs/custom-bot/modules/fun/flag-quiz/#troubleshooting) - Flaggen-Quiz
- [Fun-Befehle](/de/docs/custom-bot/modules/fun/#troubleshooting) - Soziale Interaktions-Befehle
- [Errate die Nummer](/de/docs/custom-bot/modules/fun/guess-the-number/#troubleshooting) - Errate die Nummer-Spiel
- [Winterliche Feiertage](/de/docs/custom-bot/modules/fun/holidays/#troubleshooting) - Feiertage Feature
- [Quiz-Modul](/de/docs/custom-bot/modules/fun/quiz/#troubleshooting) - Quiz
- [Schere Stein Papier](/de/docs/custom-bot/modules/fun/rock-paper-scissors/#troubleshooting) - Schere Stein Papier Spiel
- [Tic-Tac-Toe](/de/docs/custom-bot/modules/fun/tic-tak-toe/#troubleshooting) - Tic-Tac-Toe Spiel
- [UNO](/de/docs/custom-bot/modules/fun/uno/#troubleshooting) - UNO Spiel

### Integrationen-Module

- [Minecraft Server Status](/de/docs/custom-bot/modules/integrations/minecraft-status/#troubleshooting) - Minecraft Server Status
- [Reddit-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/reddit-notifications/#troubleshooting) - Reddit-Benachrichtigungen
- [RSS-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/rss-notifications/#troubleshooting) - Benachrichtigungen bei RSS-Beiträgen
- [Threads-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/threads-notifications/#troubleshooting) - Benachrichtigungen bei Thread-Beiträgen
- [TikTok-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/tiktok-notifications/#troubleshooting) - TikTok-Video-Benachrichtigungen
- [Twitch-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/twitch-notifications/#troubleshooting) - Twitch-Stream-Benachrichtigungen
- [YouTube-Benachrichtigungen](/de/docs/custom-bot/modules/integrations/youtube-notifications/#troubleshooting) - YouTube-Video/Stream-Benachrichtigungen

### Moderation-Module

- [Anti-Ghostping](/de/docs/custom-bot/modules/moderation/anti-ghostping/#troubleshooting) - Ghost-Ping Erkennung
- [Info-Befehle](/de/docs/custom-bot/modules/moderation/info-commands/#troubleshooting) - Info-Befehle
- [Invite-Tracking](/de/docs/custom-bot/modules/moderation/invite-tracking/#troubleshooting) - Invite-Tracking
- [Moderation & Sicherheit](/de/docs/custom-bot/modules/moderation/#troubleshooting) - Umfassendes Moderations-System
- [Ping-Schutz](/de/docs/custom-bot/modules/moderation/ping-protection/#troubleshooting) - Ping-Schutz

### Support-Module

- [Bewerbungen](/de/docs/custom-bot/modules/support/applications/#troubleshooting) - Bewerbungs-System
- [Forum Support](/de/docs/custom-bot/modules/support/forum-support/#troubleshooting) - Foren-basierter Support
- [Sprachkanal-Aktionen](/de/docs/custom-bot/modules/support/ping-on-vc-join/#troubleshooting) - Sprachkanal-Beitrittsmeldungen
- [Ticket-System](/de/docs/custom-bot/modules/support/tickets/#troubleshooting) - Ticket-System

### Werkzeug-Module

- [AFK-System](/de/docs/custom-bot/modules/tools/afk-system/#troubleshooting) - AFK-Status-System
- [Automatische Nachrichten](/de/docs/custom-bot/modules/tools/auto-messager/#troubleshooting) - Automatisierte Nachrichten
- [Automatische Veröffentlichung](/de/docs/custom-bot/modules/tools/auto-publisher/#troubleshooting) - Automatische Veröffentlichung
- [Automatisches Thread-Erstellen](/de/docs/custom-bot/modules/tools/auto-thread/#troubleshooting) - Automatisches Thread-Erstellen
- [Massrole](/de/docs/custom-bot/modules/tools/massrole/#troubleshooting) - Massen-Rollen-Zuweisung
- [Namenslisten Cleaner](/de/docs/custom-bot/modules/tools/name-list-cleaner/#troubleshooting) - Automatische Namensbereinigung

## Benötigst du weitere Hilfe? {#help}

Falls keine der oben genannten Lösungen dein Problem behebt:

1. Kontrolliere den Fehler-Log deines [Dashboards](https://scnx.app/de/glink?page=bot/manage) auf spezifische Fehlermeldungen.
2. Versuche, die Konfiguration deines Bots neu zu laden oder den Bot neu zu starten.
3. Kontaktiere das [SCNX Support Team](https://scnx.app/help) und teile deinen Fehler-Log, um weitere Hilfe zu erhalten.
