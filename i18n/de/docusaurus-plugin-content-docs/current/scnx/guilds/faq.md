---
sidebar_position: 7
toc_max_heading_level: 3
title: "Server auf SCNX: FAQ zu Bots, Plänen, Verwaltung"
sidebar_label: "Häufig gestellte Fragen"
description: "Antworten zu Servern auf SCNX: Einrichtung und Zugriff, Custom Bot und Support Bot, Funktionen, Pläne, gewerbliche Nutzung, AVV, Datenübertragung und Löschung."
---

# Häufig gestellte Fragen

Häufig gestellte Fragen dazu, wie Server auf SCNX funktionieren.

**Schnellnavigation:**

- **Einrichtung:** [Owner-Anforderung](#owner) | [Administrator-Zugriff](#administrator) | [Servereinstellungen](#settings) | [SCNX Bot entfernen](#scnx-manager-bot)
- **Bots:** [Mehrere Bots](#multiple-bots) | [Bot funktioniert nicht](#bot-issues) | [Custom Bot vs. Support Bot](#bot-comparison)
- **Funktionen:** [Enhanced Security](#enhanced-security) | [Trusted Admins](#trusted-admins) | [Backups](#backups) | [dcserver.link](#dcserver-link) | [Bildspeicher](#images) | [Analytics](#analytics)
- **Pläne:** [Verfügbare Pläne](#plans) | [Gewerbliche Nutzung](#commercial-usage) | [Limits des kostenlosen Plans](#starter-limits)
- **Verwaltung:** [Daten übertragen](#transfer) | [Server löschen](#deletion) | [Gesperrt/deaktiviert](#banned)

## Servereinrichtung & Zugriff

### Warum muss ich Owner sein, um einen Server zu SCNX hinzuzufügen? {#owner}

Das ist nicht mehr nötig! Jede Person mit Administrator-Berechtigungen auf einem Server kann SCNX einrichten. Server-Owner können Server weiterhin beanspruchen und Administratoren den Zugriff entziehen. Lies mehr über [von Administratoren verwaltete Server](/docs/scnx/guilds/trusted-admins/#administrator).

### Kann ein Administrator SCNX für einen Server einrichten? {#administrator}

Ja! Jeder Discord-Nutzer mit der Berechtigung **Administrator** kann einen Server zu SCNX hinzufügen. Der Server-Owner kann jederzeit die exklusive Kontrolle zurückfordern und den Administrator-Zugriff entfernen. Weitere Informationen findest du in der [Trusted Admins Dokumentation](/docs/scnx/guilds/trusted-admins/#administrator).

### Wo finde ich meine Servereinstellungen? {#settings}

Öffne deinen Server im SCNX-Dashboard und klicke in der Seitenleiste auf **Einstellungen**. Dort kannst du Berechtigungen, Trusted Admins, Enhanced Security, dcserver.link und vieles mehr verwalten.

### Kann ich den SCNX Management Bot entfernen? {#scnx-manager-bot}

Ja. Kicke den Bot einfach von deinem Server. [Backups](/docs/scnx/guilds/backups) und [Analytics](/docs/scnx/guilds/analytics) laufen jetzt über den eigenen Bot deines Servers und funktionieren weiter. Den SCNX Bot brauchst du nur noch, um [ältere Backups, die er erstellt hat](/docs/scnx/guilds/backups#legacy), wiederherzustellen. Alle Hosting-Funktionen, einschließlich aller Funktionen deiner Bots, sind davon nicht betroffen.

## Bots

### Kann ich mehrere Discord-Bots für einen Server erstellen? {#multiple-bots}

Sozusagen – du kannst einen [Custom Bot](/docs/custom-bot/intro) und einen [Support Bot](/docs/support-bot/intro) pro Server erstellen. Du kannst die Funktionen des Custom Bots nicht auf mehrere Bots aufteilen (z. B. einen Bot nur für Temp-Channels).

SCNX ist dafür gedacht, mehrere generische Bots auf einem Server durch einen vollständig anpassbaren Bot zu ersetzen.

Du hast mehr als einen Server? Siehe [Mehrere Discord-Server betreiben](/de/docs/use-cases/multiple-servers).

### Mein Bot funktioniert nicht / ist offline {#bot-issues}

Wenn dein Bot offline ist oder nicht reagiert, schau in den Troubleshooting-Leitfaden für deinen Bot-Typ:

- [Custom Bot Troubleshooting](/docs/custom-bot/troubleshooting)
- [Support Bot Troubleshooting](/docs/support-bot/troubleshooting)

Du kannst auch das Bot-Statuspanel in deinem Dashboard überprüfen, um zu sehen, ob dein Bot läuft, und ihn bei Bedarf neu starten. Weitere Informationen findest du unter [Bots auf SCNX](/docs/scnx/guilds/bots).

### Was ist der Unterschied zwischen Custom Bot und Support Bot? {#bot-comparison}

- **[Custom Bot](/docs/custom-bot/intro):** Ein vielseitiger Discord-Bot mit Moderations-, Community-, Fun- und Utility-Funktionen. Auf allen Plänen verfügbar (kostenloser Plan erfordert wöchentliche Verlängerung).
- **[Support Bot](/docs/support-bot/intro):** Ein dediziertes Support-System mit Modmail- und Ticket-Funktionen, entwickelt für professionelles Ticket-Management. Erfordert einen bezahlten Plan (Unlimited oder höher).

Beide Bots werden vollständig auf SCNX gehostet und können über das Dashboard angepasst werden.

## Funktionen

### Warum kann mein Admin keine Integration mit Lizenz-Schlüssel hinzufügen, und ist das sicher? {#integrations}

Neue Integrationen kann nur der Server-Inhaber hinzufügen. Trusted Admins können vorhandene ansehen und bearbeiten, wenn sie die Berechtigung dafür haben. Gib nur Lizenz-Schlüssel von Entwicklern ein, denen du vertraust, denn eine Integration kann eingeschränkten Zugriff auf deinen Server oder dein Konto bekommen. Jeder Schlüssel kann nur einmal verwendet werden.

### Was ist Enhanced Security? {#enhanced-security}

Enhanced Security erfordert, dass alle Administratoren ihre Identität per Zwei-Faktor-Authentifizierung bestätigen, bevor sie Konfigurationsänderungen vornehmen können. Es ist auf allen bezahlten Plänen verfügbar und wird schrittweise eingeführt. Weitere Informationen findest du in der [Enhanced Security Dokumentation](/docs/scnx/guilds/enhanced-security).

### Was sind Trusted Admins? {#trusted-admins}

Trusted Admins ermöglichen es Server-Ownern, anderen Nutzern Zugriff auf das SCNX-Dashboard ihres Servers mit anpassbaren Berechtigungen zu gewähren. Du kannst genau festlegen, welche Funktionen jeder Admin nutzen darf. Weitere Informationen findest du in der [Trusted Admins Dokumentation](/docs/scnx/guilds/trusted-admins).

### Wie funktionieren Backups? {#backups}

SCNX kann Kanäle, Rollen, Einstellungen, Nachrichten und mehr deines Servers sichern. Die Backups erstellt der eigene Bot deines Servers, automatisch oder wann immer du willst. Wiederherstellen kannst du sie im Dashboard. Weitere Informationen findest du in der [Backups Dokumentation](/docs/scnx/guilds/backups).

### Was ist dcserver.link? {#dcserver-link}

dcserver.link ermöglicht es dir, eine benutzerdefinierte Vanity-URL für deinen Discord-Server zu erstellen (z. B. `https://dcserver.link/deinserver`). Weitere Informationen findest du in der [dcserver.link Dokumentation](/docs/scnx/guilds/dcserver-link).

### Was ist der Guild Image Storage? {#images}

Der Guild Image Storage ermöglicht es dir, Bilder hochzuladen, zu organisieren und in allen Bot-Konfigurationen wiederzuverwenden. Kein manuelles Hochladen in deinen persönlichen Speicher und kein Teilen von Links mehr. Weitere Informationen findest du in der [Guild Image Storage Dokumentation](/docs/scnx/guilds/files).

### Wie funktioniert die Server-Analytics? {#analytics}

SCNX bietet Analysen zur Aktivität deines Servers, einschließlich Mitgliederstatistiken und mehr. Der eigene Bot deines Servers sammelt die Daten und speichert sie in seiner eigenen Datenbank. Weitere Informationen findest du in der [Analytics Dokumentation](/docs/scnx/guilds/analytics).

## Pläne & gewerbliche Nutzung

### Welche Pläne gibt es? {#plans}

SCNX bietet vier Pläne an: **Starter** (kostenlos), **Unlimited**, **Professional** und **Enterprise**. Eine vollständige Übersicht der Funktionen und Preise findest du in der [Pläne & Abonnements Dokumentation](/docs/scnx/guilds/plans).

### Was sind die Limits des kostenlosen Starter-Plans? {#starter-limits}

Mit dem Starter-Plan:

- Muss dein Custom Bot **alle 7 Tage** durch das Ansehen einer kurzen Werbung verlängert werden
- Kein Zugang zum Support Bot
- Keine Linked Roles
- Begrenzte Custom Commands (10)
- Begrenzte KI-Credits (25/Monat)
- Keine gewerbliche Nutzung erlaubt

Upgrade auf Unlimited oder höher, um diese Einschränkungen aufzuheben.

### Was gilt als gewerbliche Nutzung? {#commercial-usage}

Um SCNX auf irgendeine gewerbliche Weise oder in einer gewerblichen Situation zu nutzen, musst du den [Professional Plan](https://scnx.xyz/plans) erwerben. Lies diesen [FAQ-Artikel](https://faq.scnx.app/commercial-usage-of-scnx/), um mehr zu erfahren, gewerbliche Nutzung auf SCNX zu melden oder dagegen Einspruch zu erheben.

### Wie bekomme ich eine Auftragsverarbeitungsvereinbarung (AVV / DPA) für meinen Server? {#dpa}

SCNX erstellt eine unterzeichnete AVV (Data Processing Agreement) auf Anfrage im Tab [**Richtlinien & Compliance**](https://scnx.app/glink?page=policy) deines Servers. Trage einmalig die Daten deiner Rechtsperson ein, und SCNX erzeugt ein archivierfertiges, unterschriebenes PDF. Der gleiche Tab bietet zudem den Generator für die EU-AI-Act-Offenlegung, falls du KI-Funktionen auf deinem Server betreibst.

## Serververwaltung

### Kann ich alle meine SCNX-Daten von einem Server auf einen anderen übertragen? {#transfer}

Du willst Daten, einen Plan oder ein Abo auf einen anderen Server umziehen? [Kontaktiere unser Team](https://scnx.app/de/help). Fragen lohnt sich auch, wenn dein Fall die Bedingungen unten nicht erfüllt.

Du kannst eine „vollständige Datenübertragung" beantragen, wenn beide Server derzeit auf SCNX aktiv sind (bitte füge den neuen Server hinzu, bevor du eine Anfrage erstellst), und du Owner beider Server bist.

Da dieser Vorgang manuellen Aufwand auf unserer Seite erfordert, werden dir 4,99 EUR (inkl. MwSt.) für eine Übertragung berechnet.

:::danger
ALLE Daten werden vollständig auf deinen neuen Server übertragen. Dabei werden bestehende Einstellungen für deinen neuen Server überschrieben.
:::

Um eine vollständige Datenübertragung zu beantragen, [kontaktiere bitte unser Team](https://scnx.app/help).

### Wie kann ich meinen Server von SCNX entfernen? {#deletion}

Es tut uns leid, dass du SCNX verlassen möchtest – falls du nur ein Problem mit SCNX hast, helfen wir dir gerne auf [unserem Discord](https://scootk.it/dc) oder über [unseren Support](https://scnx.app/help).

:::danger
Das Löschen eines Servers auf SCNX ist unwiderruflich. Nur der Server-Owner und [Co-Owner](/docs/scnx/guilds/trusted-admins#permissions) können einen Server aus SCNX löschen. Ein aktiver Plan oder Kauf für den gelöschten Server geht verloren. Ein Abo, das nur dieser Server nutzt, wird zum Ende des bezahlten Zeitraums beendet. Ein Abo, das noch andere Server abdeckt, läuft weiter und wird weiter abgebucht. Schau nach dem Löschen auf deine [Zahlungsseite](https://scnx.app/de/user/payments).
:::

So löschst du deinen Server:

1. Öffne deine [Servereinstellungen](https://scnx.app/glink?page=settings)
2. Scrolle nach unten zur Karte **Einhaltung von Richtlinien**
3. Klicke auf **Server aus SCNX löschen**
4. Falls gefragt, bestätige mit Discord. Du wirst ab- und wieder angemeldet, damit klar ist, dass du noch Zugriff hast.
5. Wähle einen Grund und schreibe optional einen Kommentar
6. Gib den Namen deines Servers exakt ein
7. Schicke die Löschanfrage ab

Eine Fortschrittsseite zeigt dir dann, wie weit die Löschung ist. Sie läuft im Hintergrund, du musst die Seite nicht offen lassen.

:::warning Vor dem Löschen beachten

- **Das Löschen eines Servers erstattet keinen bezahlten Plan.** Willst du eine Erstattung oder den Plan bzw. das Abo für einen anderen Server behalten, [melde dich bei uns](https://scnx.app/de/help), _bevor_ du löschst. Erstattungen richten sich nach unserer [Erstattungsrichtlinie](https://scootk.it/scnx-refund-policy).
- **Serverspezifische Käufe** (wie Marketplace-Module) gehen dauerhaft verloren. Übertrage sie vorher auf einen anderen Server, falls nötig.
- Du kannst einen Server nur **einmal alle 48 Stunden** löschen, um Missbrauch zu verhindern.
  :::

**Wird die Löschung nicht fertig**, versuch es später erneut oder schreib an [compliance@scnx.xyz](mailto:compliance@scnx.xyz), damit der Server manuell gelöscht wird.

### Mein Server wurde auf SCNX gesperrt / deaktiviert / markiert {#banned}

Jede Durchsetzungsmaßnahme, die SCNX gegen einen Server ergreift, wird mit einer Begründung per E-Mail zugestellt. Dieselbe Begründung sowie Art, Status, Umfang und Entscheidungsdatum sind im Tab [**Richtlinien & Compliance**](https://scnx.app/glink?page=policy) deines Servers einsehbar.

Falls du die Entscheidung für falsch hältst, kannst du innerhalb von **6 Monaten** ab dem Entscheidungsdatum eine **freiwillige Wiederbetrachtung** beantragen, indem du auf der Durchsetzungs-Karte auf **Diese Entscheidung anfechten** klickst. Damit wird ein Kunden-Supportticket an SCNX mit dem passenden Thema vorausgewählt eröffnet. Die Wiederbetrachtung ist einmalig - das Ergebnis hebt die Entscheidung entweder auf (Maßnahme aufgehoben) oder bestätigt sie (Maßnahme bleibt bestehen, Wiederbetrachtung damit abgeschlossen).

Falls du weiterhin Hilfe benötigst, [wende dich an unser Team](https://scnx.app/help).
