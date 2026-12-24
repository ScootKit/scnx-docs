---
title: "Eigenen Discord-Bot einrichten: Token, Invite"
sidebar_label: "Eigenen Bot einrichten"
description: "Kostenlos und ohne Programmieren zum eigenen Discord-Bot: Applikation anlegen, Token kopieren, Bot einladen, Module aktivieren und 24/7 online halten."
inline_guides: [create-discord-bot]
---

# Eigenen Bot einrichten

Deinen eigenen Discord-Bot bekommst du bei SCNX kostenlos und ohne Programmieren. Du brauchst einen Server, der dir gehört (oder auf dem du Trusted Admin mit Co-Owner-Recht bist), und ein paar Minuten: Applikation im Discord Developer Portal anlegen, Token bei SCNX einfügen, Bot einladen und die gewünschten Module aktivieren. Das Hosting übernimmt SCNX.

:::tip Schritt-für-Schritt-Anleitung
Du willst den ganzen Weg samt den ersten sinnvollen Funktionen? Lies unsere [Anleitung, um einen Discord-Bot zu erstellen](https://scnx.xyz/de/guides/create-discord-bot).
:::

<IncludedInPlan data={{PROFESSIONAL: true, UNLIMITED: true, STARTER: true}} additionalDetails={{
STARTER: "24/7 gehosted, muss jede Woche durch das Anschauen von Werbung verlängert werden.",
UNLIMITED: "24/7 gehosted, solange dein Abonnement aktiv ist.",
PROFESSIONAL: "24/7 gehosted, solange dein Abonnement aktiv ist."}} />

## 0. Vorbereitungs-Checkliste 🛫 {#step-0}

Bevor du deinen Eigenen Bot auf SCNX erstellen kannst, stelle sicher, dass

- du [deinen Server zu SCNX hinzugefügt](/docs/setup) hast.
- du der Besitzer des Servers oder ein [Trusted Admin mit der Co-Owner-Berechtigung](/docs/scnx/guilds/trusted-admins) bist.
- du einige Minuten Zeit hast (nach unseren Schätzungen dauert die Einrichtung am Computer etwa zwei Minuten, am Handy
  könnte
  es etwas länger dauern), um dieser Anleitung zur folgen - stoppe nicht mittendrin; dein Fortschritt wird nicht
  gespeichert.

## 1. Erstelle deine Discord-Applikation & deinen -Bot 🤖 {#step-1}

:::caution
Verwende **keine** vorhandene Applikation. Du brauchst eine neue für deinen Eigenen Bot. SCNX unterstützt das
gleichzeitige
Verwenden von Modmail, Eigener Bot und einem weiteren Drittanbieter-Bot (wie txadmin) mit demselben Token / Applikation
nicht - bitte
erstelle eine neue für jeden Bot.
:::

Als erstes, besuche das [Discord-Developer-Portal](https://discord.com/developers/applications). Dort kannst du eine
neue
Applikation erstellen, indem du auf den "New Application"-Button auf der oberen rechten Seite des Entwicklerportals
klickst, wodurch sich ein Popup öffnet.
Gib den Namen der Applikation (kannst du später ändern), lies & stimme
den [Discord-Entwickler-Nutzungsbedingungen](https://discord.com/developers/docs/policies-and-agreements/terms-of-service)
und
der [Discord-Entwickler-Vereinbarung](https://discord.com/developers/docs/policies-and-agreements/developer-policy) (
diese
Bedingungen treffen auch auf deine Verwendung der Discord-API als Teil von SCNX zu) und erstelle deinen Bot durch
Bestätigen mit "Create".

![](@site/docs/assets/setup/custom-bot-1.png)

Öffne als Nächstes die "Bot"-Einstellungen in der Navigationsleiste am linken Bildschirmrand.
Dort kannst du den Avatar und den Benutzernamen anpassen - musst du aber nicht,
weil du das auch [direkt in SCNX tun kannst](/docs/scnx/guilds/bots#change-profile) und SCNX dich dazu direkt nach
Erstellung deines Bots auffordert.

Als letzten Schnitt im Developer Dashboard musst du ein Token generieren und diesen kopieren.
Öffne dazu die "Bot"-Seite deiner Anwendung und klicke auf "Reset token" (immer noch auf der Bot-Seite) und bestätige
deine Anfrage im Popup.
Möglicherweise wirst
du nach einem 2FA-Code für deinen Discord-Account gefragt.

Sobald du damit fertig bist, **kopiere den Token deines Bots**. Du brauchst diesen im nächsten Schritt.

![Bot-Token auf der Seite "Bot" im Discord Developer Portal zurücksetzen und kopieren](@site/docs/assets/setup/custom-bot-3.png)

:::danger
Füge deinen Token **nur** im Dashboard ein. Sende **niemals** einen Token zu einem anderen Nutzer, Trusted Admins oder
einem unserer
Teammitglieder. Geh mit Tokens wie mit einem Passwort um - Nutzer mit Zugriff auf deinen Token können deinen Bot
verwenden, um
schädliche Aktionen auszuführen.
:::

## 2. Erstelle deinen Bot auf SCNX 🚀 {#step-2}

Öffne das [SCNX-Dashboard](https://scnx.app/de/user/guilds/) und wähle den Server aus, auf dem du den Bot erstellen
willst.
Wähle dann "Discord-Bot" in der Sidebar aus.

![Server-Dashboard, "Discord-Bot" ist in der Seitenleiste markiert](@site/docs/assets/setup/custom-bot-4.png)

Hier findest du ein Video, was dir zeigt, wie du deinen Discord-Bot erstellst. Wenn du dieser Anleitung gefolgt bist
kannst du
das Video sicher mit dem Button "Ich habe einen Bot erstellt" überspringen. Als Nächstes wirst du nach deinem Token
gefragt, den
du in [Schritt 1](#step-1) erhalten hast. Bestätige mit dem Häkchen die Bot-Hosting-Dienstanbietervereinbarung und klicke auf "Überprüfe meinen Token & erstelle Bot".
SCNX prüft nun deinen Token und richtet dann Hosting für deinen Discord-Bot ein - das kann einige Sekunden dauern.

![Die beiden Schritte der Bot-Einrichtung: Anwendung und Bot erstellen, dann Bot-Token eingeben und Vereinbarung anhaken](@site/docs/assets/setup/custom-bot-5.png)

Sobald SCNX deinen Bot erstellt hat, musst du nur noch auf den Button "Bot zu deinem Discord hinzufügen" drücken. Damit öffnest du Discord's
OAuth2-Grant-Seite
(das ist, wie Nerds den Bereich unten nennen 🤓). SCNX hat bereits den Server für dich ausgewählt. Klick einfach auf "
Weiter" und
"Authorisieren", um den Prozess abzuschließen. Wenn du willst, kannst du die "Administrator"-Berechtigung entfernen,
aber
dadurch wird
es
schwieriger, den Bot ohne Probleme zu verwenden, weil SCNX aktuell noch nicht in der Lage ist (die Nerds arbeiten immer
noch da dran 🤓), die
Berechtigungen einzelner Funktionen anzuzeigen und Fehler, die mit Berechtigungen zusammenhängen, richtig zu behandeln.

![](@site/docs/assets/setup/custom-bot-6.png)

Sobald dein Bot auf deinem Server ist, kann es losgehen. Zurück in der Einrichtung kannst du mit "Bot-Profil bearbeiten"
Name und Bild anpassen ([geht auch später](/docs/scnx/guilds/bots#change-profile)), mit "Module aktivieren" direkt bei
[Schritt 4](#step-4) weitermachen oder mit "Weiter zu meinem Dashboard" abschließen.

![Abschlussseite der Bot-Einrichtung mit Knöpfen zum Einladen, für das Bot-Profil, die Module und das Dashboard](@site/docs/assets/setup/custom-bot-7.png)

:::tip Es läuft nicht alles wie geplant?
Wir haben einen [Leitfaden zur Fehlerbehebung für Eigene Bots](/docs/custom-bot/troubleshooting) für dich. Wenn das
nicht
geholfen hat,
wir sind immer da, um zu helfen, besuche
einfach [scnx.app/de/help](https://scnx.app/de/help).
:::

## 3. Feiere deinen neuen Bot 🎉 {#done}

Wenn du alles richtig gemacht hast sollte dein Bot jetzt auf Discord online sein. Klopf dir selbst auf die Schulter. Du
hast einen guten Job gemacht und
bist jetzt bereit, das Universum eines sehr konfigurierbaren Discord-Bots für deine Community zu bereisen - nicht nur
irgendein Discord-Bot,
_dein_ Discord-Bot[.](https://cdn.scderox.de/IUopj39jjiOPASDioh/7xpodw.jpg)

## 4. Module wählen und einstellen {#step-4}

Am Anfang kann dein Bot noch nicht viel. Du schaltest Modul für Modul das ein, was du brauchst.

1. Öffne [Module](https://scnx.app/de/glink?page=bot/modules), schalte die gewünschten Module ein und speichere. Dein Bot
   lädt einmal neu und die Änderungen gelten. Gut zum Starten sind
   [Willkommen und Boosts](/docs/custom-bot/modules/administration/welcomer),
   [Moderation](/docs/custom-bot/modules/moderation) oder [Tickets](/docs/custom-bot/modules/support/tickets). Alle
   Module findest du in der [Modul-Dokumentation](/docs/custom-bot/modules).
2. Öffne [Konfiguration](https://scnx.app/de/glink?page=bot/configuration), wähle ein Modul und fülle die Pflichtfelder
   aus, zum Beispiel den Kanal, in den es schreiben soll.
3. Speichere. Wenn das Dashboard fragt "Möchtest du deine Konfiguration neu laden?", klicke auf
   "Konfiguration jetzt neu laden". Ohne Neuladen arbeitet dein Bot mit den alten Einstellungen weiter. Bei den
   Grundeinstellungen des Bots fragt es stattdessen nach einem Neustart.
4. Probiere es in Discord aus. Neue Befehle erscheinen, wenn du `/` tippst. Falls nicht, starte deine Discord-App neu.
5. Schau auf die Seite "Probleme" deines Bots. Dort stehen fehlende Berechtigungen, Kanäle und Rollen samt Lösung.

Für Befehle gelten die Berechtigungen von Discord. Wie du einschränkst, wer sie nutzen darf, steht unter
[Berechtigungen für Slash-Befehle](/docs/custom-bot/slash-commands).

## 5. Deinen Bot online halten {#keep-online}

Im Starter-Plan braucht dein Bot ab und zu ein kurzes Werbevideo, in der Regel alle 7 Tage:

1. Öffne die [Preisseite](https://scnx.app/de/glink?page=pricing) deines Servers oder das Dashboard deines Bots.
2. Klicke auf den Button zum Verlängern deines kostenlosen Plans und sieh dir das Video an. Mit zwei Videos
   hintereinander kommst du auf bis zu 14 Tage.
3. Wähle unter "Kostenfreien Starter-Plan verwalten" -> "Benachrichtigungen verwalten" einen Kanal. Dort erinnert dich
   dein Bot 24 Stunden vor Ablauf.

Läuft die Zeit ab, stoppt dein Bot. Es wird nichts gelöscht. Verlängere den Plan und klicke auf "Bot starten", falls er
noch gestoppt ist. Bezahlte Pläne laufen ohne Werbung. Vergleiche sie unter
[Pläne & Abonnements](/docs/scnx/guilds/plans).

## Ist ein Discord-Bot bei SCNX kostenlos? {#is-it-free}

Ja. Mit unserem Starter-Plan wird dein Bot kostenlos gehostet, du verlängerst ihn regelmäßig mit einem kurzen Werbevideo, siehe [Deinen Bot online halten](#keep-online). Bezahlte Pläne laufen ohne Werbung, siehe [Pläne & Abonnements](/docs/scnx/guilds/plans).

## Muss ich programmieren oder den Bot selbst hosten? {#no-coding}

Nein. Du stellst alles im Dashboard ein, und SCNX betreibt den Bot auf eigenen Servern. Dein PC kann also aus sein. Eigene Funktionen baust du ohne Code als [Eigene Befehle](/docs/custom-bot/custom-commands).

## Wie geht es weiter? {#next}

- [Erstelle eigene Befehle](/docs/custom-bot/custom-commands).
- Nutze den [Bot-Login](/docs/custom-bot/login-as-bot), um als dein Bot Nachrichten mit Self-Roles zu senden.
- Lass [Trusted Admins](/docs/scnx/guilds/trusted-admins) beim Verwalten helfen.
- Etwas klappt nicht? Schau in die [Fehlerbehebung](/docs/custom-bot/troubleshooting).
- Stöbere in der [Dokumentation zum Eigenen Bot](/docs/custom-bot/intro).

## Anwendungsbeispiel {#use-cases}

- [Umzug von einem anderen Bot](/de/docs/use-cases/switching-bots)
