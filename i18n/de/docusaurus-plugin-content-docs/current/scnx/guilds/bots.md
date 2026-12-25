---
sidebar_position: 1
title: "Discord-Bot: Name, Profilbild, Token, Updates"
sidebar_label: "Bots auf SCNX"
description: "Name, Profilbild oder Token deines SCNX-Bots ändern, Bot einladen, aktualisieren oder löschen, Host und Sprache wechseln, Logs teilen."
---

# Bots auf SCNX

Diese Dokumente beinhalten anwendbare Hilfen für den [Eigenen Bot](/docs/custom-bot/intro) und den
[Modmail Bot](/de/docs/support-bot/modmail/intro) - wenn du diese Bots einstellen willst, befolge bitte den
[mit dem eigenen Bot loslegen](/docs/custom-bot) oder den [mit dem Modmail-Bot loslegen](/de/docs/support-bot/modmail/intro) Artikel.

## Fehlerbehebung {#troubleshooting}

Die Schritte, um Fehler zu beheben, sind bei den beiden Bots unterschiedlich. Bitte schaue dir den passenden Abschnitt an:

- [Eigener Bot](/docs/custom-bot/troubleshooting)
- [Support-Bot](/docs/support-bot/troubleshooting)

## Die Grundlagen {#basics}

Jeder Bot auf SCNX ist ein eigener Prozess, der auf einem echten Server ausgeführt wird. Du kannst den Status im
Bot-Status-Panel von deinem [Modmail-](https://scnx.app/glink?page=modmail/manage)
oder [Eigenen-Bot-](https://scnx.app/glink?page=bot/manage) Dashboard einsehen.

Hier ist ein Beispiel von einem eigenen Bot-Status-Panel:

![Statusfeld eines Custom-Bots mit Branch, Version, Server, Sprache und den Knöpfen zum Neuladen, Neustarten und Stoppen](@site/docs/assets/scnx/guilds/bots/bot-status-example.png)

Wie du sehen kannst, gibt es hier bereits einige Möglichkeiten. Hier sind die wichtigsten Informationen über das Panel:

- Der Tag und das Profilbild deines Bots (nur sichtbar, wenn dein Bot online ist). Um das Profil deines Bots zu verändern,
  klicke auf dieses oder befolge [diesen Artikel](#change-profile).
- "Konfiguration neuladen": Wenn du deine Konfiguration neulädst, wird dein Bot alle ausstehenden Änderungen an Konfigurationsdateien übernehmen (auch Modul-Änderungen)
  ohne dass der Bot offline geht. Generell solltest du lieber die Konfiguration neuladen, als den Bot neuzustarten.
- "Bot neustarten": Dies wird den Prozess deines Bots neustarten. Dies wird eventuell einige Minuten in Anspruch nehmen,
  zusätzlich wird der Bot für eine kurze Zeit offline sein, in welcher der Bot nicht erreichbar sein wird.
  Du solltest deinen Bot nur neustarten, wenn du dazu aufgefordert wirst, seltsame Fehler auftreten oder du ein [Update durchführen willst](#bot-updates).
- "Bot anhalten": Dies wird den Prozess deines Bots beenden. Er wird nicht auf Discord erreichbar sein. Es kann bis zu 5 Minuten dauern, bis der Bot in Discord als offline angezeigt wird.
- "Log" / "Fehler-Log": In diesen Log-Dateien wird dein Bot dokumentieren, was er macht und wird die Gründe von Fehlern und Problemen aufschreiben. Unser Team (und technische Experten) benötigen diese Logs, um eventuelle Probleme zu analysieren und dir eine Lösung vorzuschlagen - oder, falls es Fehler im Bot selbst sind, diese zu reparieren. Eventuell wirst du gefragt, die [Logs zu teilen](#sharing-logs).
- Sprache: Das ist die (menschliche) Sprache die dein Bot für alle Standardkonfigurationswerte und Nachrichten, die nicht konfiguriert werden können, nutzt. Der Modmail kann in manchen Fällen die Sprache des ausführenden Nutzer benutzen, statt der hier eingestellten Sprache. Du kannst jederzeit [die Sprache deines Bots ändern](#bot-language).
- Server: Dies ist der physische Server - auch Bot-Host genannt - auf dem dein Bot betrieben wird. Du kannst den [Bot-Host wechseln](#bot-host), wenn du möchtest.
- Branch (nur beim eigenen Bot verfügbar): Der aktuelle Zweig (englisch "branch") ist eine Version deines eigenen Bots auf einer anderen Programmier-Basis. Du solltest es diesen bei "v3" (Stabile Version) belassen, aber wenn du willst, kannst du auch zu dem "Beta"-Branch wechseln (das ist die öffentliche Beta; kann aber instabil sein).
- Version (nur bei eigenen Bots sichtbar): Dies ist die aktuelle Version des Codes deines Bots. Abhängig von deiner Version wird dein Bot eventuell neue Funktionen nicht nutzen können. Wenn deine Version nicht aktuell ist, wird eine Warnung angezeigt. Dein Modmail-Bot wird immer automatisch auf den neusten Stand aktualisiert. Erfahre mehr über [Updates & Versionen](#bot-updates).
- RAM / CPU: Dies wird direkt unter dem "Online"-Status angezeigt. Du kannst sie ohne Sorgen ignorieren, sie zeigen nur die RAM / CPU Nutzung deines Bots an. Diese sind irrelevant, da SCNX automatisch deinen Bot optimiert, falls dein Bot zu viel RAM friss[t](https://www.linuxatemyram.com/) als er tun sollte.

### Bot-Updates {#bot-updates}

<Tabs groupId="scnx-bot-type-k">
    <TabItem value="customBot" label="Eigener Bot">
        <ul>
            <li>Wir veröffentlichen regelmäßig Updates für Discord-Bots - wir fassen meist mehrere Funktionen in einem Update für die stabile Version zusammen. Für die <a href="#beta">Öffentliche Beta</a> gibt es viele Veröffentlichungen mit weniger Änderungen pro Veröffentlichung, manchmal mehrere an einem Tag.</li>
            <li>Dein Bot wird eine Nachricht in deinen Bot-Log-Channel (falls eingestellt) senden, wenn ein neues Update verfügbar ist.</li>
            <li>Wir kündigen jedes Update auf unserem <a href="https://scootk.it/dc">Discord-Server</a> an und senden einen Link zu einem Änderungsbericht.</li>
            <li>Du findest alle Änderungsberichte in deinem <a href="https://scnx.app/glink?page=bot/manage">Bot-Dashboard</a> und auf unserer <a href="https://scnx.app/changelogs?branch=v3&type=CUSTOM_BOT">Änderungsberichte-Seite</a>.</li>
            <li>Gibt es eine neue Version für deinen Bot, klicke in deinem <a href="https://scnx.app/de/glink?page=bot/manage">Bot-Dashboard</a> auf "Bot aktualisieren". Dein Bot startet neu und ist kurz offline. Deine Konfiguration und Daten bleiben erhalten. Updates sind immer kostenlos.</li>
            <li>Du wirst keine neuen Funktionen nutzen können, wenn dein Bot nicht auf der aktuellsten Version ist, bis du deinen Bot auf die neuste Version bringst.</li>
            <li><b>„Version ... wird auf deinem Server gerade zurückgehalten":</b> Das Update wird vorerst nicht angewendet und dein Bot nicht neu gestartet. Er läuft mit der bisherigen Version weiter. Versuch es später noch einmal oder <a href="https://scnx.app/de/help">frag uns</a>.</li>
        </ul>
    </TabItem>
    <TabItem value="modmailBot" label="Modmail-Bot">
        <ul>
          <li>Wir veröffentlichen regelmäßig Updates für den Modmail Bot, manchmal mehrere an einem Tag. Alle Updates sind kostenlos.</li>
          <li>Dein Modmail Bot wird sich immer auf der neusten ihm verfügbaren Version befinden.</li>
          <li>Wenn ein neues Update für deinen Modmail Bot verfügbar ist, wird dein Bot das Update automatisch installieren.</li>
          <li>Wir kündigen größere Updates auf unserem <a href="https://scootk.it/dc">Discord-Server</a> an und posten einen Link zu dem Änderungsbericht.</li>
          <li>Manche Updates oder Fehlerbehebungen werden nicht angekündigt - dein Modmail Bot wird sie einfach installieren.</li>
          <li>Du findest alle Änderungsberichte in deinem <a href="https://scnx.app/de/glink?page=modmail/manage">Bot-Dashboard</a> und auf unserer <a href="https://scnx.app/de/changelogs?type=MODMAIL">Änderungsberichte Seite</a>.</li>
          <li>Wenn dein Bot ein Update durchführt, wird er für eine kurze Zeit offline sein, während dein Bot einige Datenbanken-Änderungen durchführt. Dies wird normalerweise unter einer Minute dauern und dein Bot arbeitet danach wieder wie davor. </li>
        </ul>
    </TabItem>
</Tabs>

### Teilnahme an der öffentlichen Beta {#beta}

<Tabs groupId="scnx-bot-type-k">
    <TabItem value="customBot" label="Eigener Bot">
        Bevor du die öffentliche Beta verwendest, beachte bitte:
        <ul>
          <li>Die öffentliche Beta kann instabil sein. Das bedeutet, dass es passieren kann, dass dein Bot abstürzt oder neue Funktionen nicht korrekt funktionieren.</li>
          <li>Manche neue Funktionen in der Beta sind noch nicht übersetzt. Das bedeutet, dass dein Bot eventuell Englisch spricht, anstatt deine voreingestellte Sprache.</li>
          <li>Da du die öffentliche Beta jederzeit verlassen kannst, kann es sein, dass dein Bot kaputt geht wenn die Beta-Version eine höhere Veröffentlichungsnummer als die ältere Version hat. Darüber hinaus könnten Konfigurationsdateien nach dem Zurückschalten beschädigt sein und müssen zurückgesetzt werden, was zu Datenverlust führt.</li>
        </ul>
        So kannst du die eigene Bot Beta verwenden:
        <ol>
          <li>Öffne das <a href="https://scnx.app/de/glink?page=bot/manage">Bot-Dashboard</a>.</li>
          <li>In dem Status-Panel, klicke auf "Wechseln" dann auf "Branch"-Einstellungen.</li>
          <li>Wähle "Öffentliche Beta (kann instabil sein)" aus.</li>
          <li>Bestätige die Änderung, indem du auf "Speichern" klickst.</li>
          <li>Um Benachrichtigungen über die Veröffentlichung von neuen Beta-Version auf unserem <a href="https://scootk.it/dc">Discord</a> zu erhalten, aktiviere die Beta-Kanäle in #beta.</li>
        </ol>
        Ein Zurückwechseln ist nicht immer möglich: Das Dashboard warnt dich vor einem Wechsel ohne Rückweg und kann den Weg zurück zur stabilen Version sperren.
        So verlässt du die Beta, sofern das Dashboard es anbietet:
        <ol>
          <li>Öffne das <a href="https://scnx.app/de/glink?page=bot/manage">Bot-Dashboard</a>.</li>
          <li>Klicke in dem Status-Panel auf "Ändern" dann auf "Branch"-Einstellung.</li>
          <li>Wähle "Stabile Version (empfohlen)" aus.</li>
          <li>Bestätige die Änderung, indem du auf "Speichern" klickst.</li>
        </ol>
    </TabItem>
    <TabItem value="modmailBot" label="Modmail-Bot">Momentan gibt es keine öffentliche Beta Version für unseren Modmail Bot. Ausgewählte Nutzer erhalten Zugriff auf die private Beta, aber sonst werden alle neuen Funktionen für alle Nutzer sofort verfügbar. Im Gegensatz zu unserem eigenen Bot testen wir die Modmail Funktionen ausführlich und stellen sicher, dass jede neue Version vollkommend sicher und stabil ist. </TabItem>
</Tabs>

### Den Bot-Host wechseln {#bot-host}

Der Bot-Host ist der physische Server, auf dem dein Bot läuft. Wir bieten viele rund um die Welt verteilte Bot-Hosts an. So kannst du den Bot-Host wechseln:

1. Öffne das [Modmail-](https://scnx.app/de/glink?page=modmail/manage)
   oder das [eigene Bot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Klicke als Nächstes auf "Wechseln" in dem "Status" Bereich.
3. Wähle den Bot-Host aus, auf den du Wechseln willst.
4. Klicke auf "Bestätigen".

<details>
  <summary>Was ist der Unterschied zwischen dem "Premium" und den anderen Bot-Hosts?</summary>
  <ul>
    <li>Die meisten premium Bot-Hosts liegen in Nord Amerika und haben eine schnellere Verbindung zu der Infrastruktur von Discord.</li>
    <li>Die Infrastruktur von Premium-Hosts haben höhere Zuverlässigkeit, höhere Bandbreite und mehr.</li>
    <li>Jedem Bot auf Premium Bot-Hosts werden mehr Ressourcen zugewiesen.</li>
    <li>Premium Bot-Hosts können doppelt so viele Backups speichern und lagern sie wo anders als die anderen Bot-Hosts.</li>
  </ul>
</details>

<details>
  <summary>Welcher Bot-Host ist der beste? / Welchen Bot-Host sollte ich nehmen?</summary>

Letzten Endes ist es egal (bis auf die Premium-Server). Jeder Bot-Host ist dafür da, Bots wie deinen, zu hosten.
Wir haben hohe Standards bei den Bot-Hosts und können versichern, dass alle das gleiche Erlebnis bieten. Eventuell werden wir deinen Bot zwischen den Bot-Hosts verschieben, wenn du keinen bezahlten Plan hast, um Ressourcen zu sparen.

</details>

<details>
    <summary>Was bedeutet ein Umzug meines Bots außerhalb der EU für den Datenschutz?</summary>

    Ziehst du deinen Bot auf einen Bot-Host außerhalb der Europäischen Union um, werden die Daten deines Bots (zum Beispiel Level, Konfiguration und das Hosting selbst) außerhalb der EU gespeichert. Für sie gilt dann zusätzlich das Datenschutzrecht des jeweiligen Landes. Wenn die DSGVO für dich gilt, gilt sie auch nach dem Umzug weiter, und du musst deine Mitglieder möglicherweise über die Übermittlung informieren.

    Du kannst deinen Bot später wieder auf einen Bot-Host in der EU umziehen, sofern dort einer verfügbar ist.

</details>

### Die Bot-Sprache ändern {#bot-language}

Die (menschliche) Sprache wird für alle Standardtkonfigurationwerte und Nachrichten, die nicht eingestellt werden können, verwendet. Es kann vorkommen, dass der Modmail Bot nicht diese, sondern die Sprache des ausführenden Nutzers verwendet.
:::info
Beachte bitte, dass du beim Wechseln der Bot-Sprache nicht bereits erstellte Dateien neu generierst - du müsstest die Datei zurücksetzen oder es selbst übersetzen.
:::

Um die Sprache deines Bots zu ändern,

1. Öffne das [Modmail-](https://scnx.app/glink?page=modmail/manage)
   oder das [eigene Bot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Klicke im "Status"-Bereich neben der Sprache deines Bots auf "Wechseln".
3. Wähle die Sprache aus, zu welcher du wechseln möchtest.
4. Speichere die Änderungen. Dein Bot wird automatisch neustarten, um die Änderungen anzunehmen.

![Dialog zum Wechseln der Bot-Sprache mit Englisch und Deutsch zur Auswahl und den Buttons Abbrechen und Bestätigen](@site/docs/assets/scnx/guilds/bots/change-language-de.png)

<details>
    <summary>Die Sprache von meinem Server wird nicht unterstützt</summary>

    Neben Deutsch und Englisch gibt es viele weitere Sprachen, teils maschinell oder von der Community übersetzt. Die
    Sprachauswahl im Dashboard zeigt, was du wählen kannst und wie vollständig die Übersetzung ist. Fehlende Texte erscheinen auf
    Englisch. Fehlt deine Sprache und du möchtest beim Übersetzen helfen, <a href="https://scnx.app/help">melde dich bei uns</a>.

</details>

## Erwähnung von SCNX entfernen {#offbrand}

<IncludedInPlan data={{PROFESSIONAL: true, UNLIMITED: false, STARTER: false}} />

Du kannst die Fußzeile jeder Nachricht, die du auf SCNX bearbeiten kannst, anpassen. Um nicht immer manuell die Fußzeile zu ändern oder die Fußzeile von voreingestellte Nachricht, die du nicht Bearbeiten kannst, anzupassen, kannst du einen globalen Standard-Fußzeilenwert setzen.

Um das "Powered by scnx.xyz ⚡" von _jedem_ Embed von deinem Bot zu entfernen, folge bitte diesen Schritten:

<Tabs groupId="scnx-bot-type-k">
    <TabItem value="customBot" label="Eigener Bot">
        <ol>
            <li>Öffne die <a href="https://scnx.app/de/glink?page=bot/configuration?file=bot%7Cstrings">Nachrichten & Aussehen</a> Konfigurationsdatei von der Eingebauten-Konfiguration deines Bots.</li>
            <li>Verändere den Wert des Felder "Embed-Footer" und "Embed-Footer-Image-URL" nach deinen Wünschen.</li>
            <li>Speichere die Änderungen & starte deinen Bot neu um die Änderungen anzunehmen.</li>
        </ol>
    </TabItem>
     <TabItem value="modmailBot" label="Modmail-Bot">
        <ol>
            <li>Öffne die <a href="https://scnx.app/de/glink?page=modmail/configuration?show=branding">Bot Branding</a> Kategorie deiner Modmail Konfiguration.</li>
            <li>Ändere den "Standard-Embed-Fußzeile" und das "Standard-Fußzeilen-Bild" nach deinen Wünschen. Du kannst ganz einfach ein Bild hinzufügen oder entfernen, falls du kein Bild angezeigt haben möchtes.</li>
            <li>Sichere die Änderungen & lade die Konfiguration neu um die Änderungen zu übernehmen. </li>
        </ol>
    </TabItem>
</Tabs>

## Wie ändere ich Name, "Über mich" oder Profilbild meines Bots? {#change-profile}

:::info Bevor du weiterliest:

- Damit dies funktioniert muss dein Bot auf SCNX online sein. Wenn dein Bot nicht auf SCNX online sein sollte, schaue bitte in die [Anleitung zur Fehlerbehebung](#troubleshooting).
- Wenn du nicht der Inhaber von dem Server bist, musst du die [Trusted-Admin Berechtigung](/docs/scnx/guilds/trusted-admins#permissions) "Bot verwalten" auf dem Produkt haben, dessen Einstellungen du ändern möchtest.
  :::

So kannst du das Profil-Bild und den Nutzernamen deines Bots ändern, ohne SCNX zu verlassen:

1. Öffne das [Modmail-](https://scnx.app/de/glink?page=modmail/manage?showEditProfile=true)
   oder [Eigener Bot-](https://scnx.app/de/glink?page=bot/manage?showEditProfile=true) Dashboard.
2. Als Nächstes klicke auf den Namen des Bots in deinem Bot-Status-Panel (wenn du einen der Links oben nutzt, kannst du diesen Schritte überspringen, das Pop-Out wird sich automatisch öffnen).
3. Nun kannst du an dem Bot ändern, was du möchtest. Du wirst eine Vorschau des Profils sehen.
4. Speichere die Änderungen.
5. Es kann ein paar Minuten dauern, bis deine Änderungen auch auf Discord angezeigt werden, also gedulde dich bitte.

![Dialog zum Anpassen des Bot-Nutzers mit Feldern für Name, Profilbild, Banner und "Über mich" neben einer Live-Vorschau](@site/docs/assets/scnx/guilds/bots/edit-profile-de.png)

<details>
    <summary>Ein Fehler erscheint, wenn ich versuche, das Profil meines Bots zu ändern</summary>
    <ul>
        <li>Bitte stelle sicher, dass dein Bot online ist und ohne Fehler läuft. Wenn dies nicht der Fall sein sollte, schaue dir bitte unsere <a href="#troubleshooting">Anleitung zur Fehlerbehebung</a> an.</li>
        <li>Manche Namen sind reserviert oder wurden bereits zu oft genutzt und können nicht für deinen Bot verwendet werden. Versuche es bitte mit einem anderen, weniger beliebten, Namen erneut.</li>
        <li>Wenn du ein Profilbild für deinen Bot hochlädst, verbraucht dies deinen Nutzerspeicher. Bitte öffne das <a href="https://scnx.app/user/files">Datein-Dashboard</a> und schaue nach ob genug Platz für dein neues Profil-Bild vorhanden ist.</li>
        <li>Du (oder dein Bot) könnten rate-limitiert sein. Bitte versuche es in 1-4 Stunden erneut.</li>
        <li>Du wirst den genauen Grund in dem Log deines Bots finden. Bitte <a href="#sharing-logs">teile deine Logs</a> und versuche den Fehler darin zu finden. Wenn du ihn nicht findest, <a href="https://scnx.app/help">kontaktiere bitte unser Team</a>.</li>
    </ul>
</details>

## Wie lade ich meinen Bot auf meinen Server ein? {#invite-bot}

:::info Bevor du weiterliest

Dafür muss dein Bot online sein. Wenn dein Bot nicht auf SCNX online ist, öffne bitte den Abschnitt „Der Bot ist nicht auf meinem Server" im unserem [Leitfaden zur Fehlerbehebung](#troubleshooting).

:::

:::caution
Dein Bot **wird nicht auf anderen Servern funktionieren**, als auf dem Server, für den der Bot erstellt wurde. Wenn du deinen Server wechseln willst, befolge bitte die Anleitung zum [Übertragen von SCNX-Daten](/docs/scnx/guilds/faq#transfer) in unserem FAQ. Wenn du einen seperaten Bot für einen anderen Server erstellen möchtest, [füge deinen Server zu SCNX hinzu](/docs/setup) und [erstelle dann einen eigenen Bot](/docs/custom-bot).
:::

1. Öffne das [Modmail-](https://scnx.app/glink?page=modmail/manage)
   oder das [eigene Bot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Wenn dein Bot noch nicht auf deinem Server ist, zeigt der "Status"-Bereich "Dein Bot läuft, ist aber noch nicht auf deinem Server".
   Klicke dort auf "Lade den Bot ein". Wenn du nur "So behebst du das" siehst, klicke darauf und dann auf der folgenden Seite auf "Lade den Bot ein".
3. Discord öffnet sich in einem neuen Tab. Wähle deinen Server aus und bestätige. Der Hinweis verschwindet von selbst, sobald der Bot auf dem Server ist.

## Benachrichtigung, wenn dein Bot offline geht {#notifications}

SCNX kann dich informieren, wenn dein Eigener Bot oder Support-Bot ausfällt. Klicke im Dashboard des Bots im Status-Bereich neben "Benachrichtigungen" auf "Wechseln", füge einen Kanal hinzu, schalte "Ausfall-Benachrichtigungen aktivieren" ein und speichere.

- **Wohin die Meldung gehen kann:** Discord-Webhook, E-Mail, Telegram, ntfy und die Glocke im Dashboard. Für Pushover brauchst du unseren Professional-Plan.
- **Worüber du informiert wirst:** "Bot ausgefallen", "Bot wiederhergestellt" und "Tarif abgelaufen".
- Manche Kanäle funktionieren erst, wenn der Empfänger sie bestätigt hat.

Steht auf der Seite "Auf diesem Host nicht verfügbar", läuft dein Bot noch nicht auf unserer neuesten Hosting-Generation. Dann lassen sich keine Benachrichtigungen einrichten.

## Logs teilen {#sharing-logs}

Bevor wir loslegen, eine kurze Erklärung darüber, was Logs überhaupt sind und warum du sie teilen solltest. Jeder Bot hat seinen eigenen Prozess auf SCNX, der auf einem echten, physischen Server verwaltet wird. Während dein Bot läuft, produziert dieser Prozess solche Log-Datein. In diesen Datein dokumentiert dein Bot, alles, was was er macht und schreibt den Grund für Fehlern auf. Unser Team benötigt diese Logs. um eventuelle Probleme zu diagnostizieren und dir eine Lösung anzubieten - oder um, wenn es Fehler direkt am Bot, ist - diese zu beheben.

:::info
Bot Logs zu teilen, ist eine „Einmalige Erfassung" davon - geteilte Logs werden nicht aktualisiert, wenn dein Bot etwas Neues dokumentiert. Geteilte Logs laufen nach 7 Tagen ab. Logs beinhalten meist keine privaten Informationen, aber bitte schaue trotzdem darüber, bevor du sie veröffentlichst.
:::

:::caution
Bitte verschwende nicht die Zeit unseres Teams, falls du einen Fehler in den Logs findest. Es ist normal, dass dein Bot manchmal Fehler dokumentiert. Wir erhalten diese automatisch, und werden diese beheben. Teile Logs bitte nur, wenn du wirklich Probleme am Bot feststellst.
:::

So kannst du die Bot Logs teilen:

1. Öffne das [Modmail-](https://scnx.app/de/glink?page=modmail/manage)
   oder das [eigene Bot-](https://scnx.app/de/glink?page=bot/manage) Dashboard.
2. Als Nächstes klicke auf "Mehr Optionen" in deinem Bot-Status-Panel.
3. Klicke auf "Teile deine Bot Logs" und danach auf "Logs teilen". Dein Bot-Host wird nun die Logs auf [paste.scootkit.com](https://paste.scootkit.com) hochladen, dies kann ein paar Sekunden dauern.
4. Kopiere **beide** Log-URLs (Log und Fehler-Log) und sende **beide** an unser Team. Wenn du technische Erfahrung hast, kannst eventuell Fehler durch die Logs selbst beheben.

![Erweiterte Optionen des Bots mit geöffnetem Punkt Teile deine Bot Logs und markiertem Button Logs teilen](@site/docs/assets/scnx/guilds/bots/share-logs-de.png)

## Wie ändere ich den Bot-Token? {#change-token}

:::danger
Du kannst deinen Bot Token **nur** in deinem Bot Dashboard ändern. Sende **niemals** deinen Token an einem anderen Nutzer, Trusted-Admin oder einen unserer Teammitglieder. Behandele deinen Token wie ein Passwort - Nutzer mit dem Zugriff auf deinen Token können Änderungen an deinem Bot und Server vornehmen.
:::

:::caution

- Nur der Server-Owner und [Co-Owner](/docs/scnx/guilds/trusted-admins#permissions) können den Bot-Token ändern.
- Das Ändern deines Bot Tokens wird **keine Probleme lösen**. Bitte nutze die [Anleitung zur Fehlerbehebung](#troubleshooting), um Fehler zu erkennen und zu beheben.
- Wenn du den Namen oder das Profilbild deines Bots ändern willst, folge [dieser Anleitung](#change-profile).
- Das Wechseln des Bot-Tokens kann neue Fehler produzieren. Vermeide deswegen bitte das Wechseln des Tokens.

:::

Du kannst den Bot Token ändern, ohne deinen Bot von SCNX löschen zu müssen. Befolge dazu bitte folgende Schritte:

1. Öffne das [Discord Developer Panel](https://discord.com/developers/applications) und erhalte einen neuen Token: Als Erstes wählst du die "Application" aus, dann gehst du auf die "Bot"-Seite und klickst auf "Generate new token", und kopierst ihn.
2. Öffne das [Modmail-](https://scnx.app/de/glink?page=modmail/manage)
   oder das [eigene Bot-](https://scnx.app/de/glink?page=bot/manage) Dashboard.
3. Klicke auf "Mehr Optionen" in dem "Status"-Panel von deinem Bot.
4. Klicke auf "Bot-Token ändern".
5. Füge deinen neuen Bot-Token ein und bestätige die Änderung, indem du auf "Bot-Token ändern" klickst.
6. Dein Bot Token wird gespeichert und dein Bot wird neu gestartet, um die Änderungen zu speichern.

![Erweiterte Optionen des Bots mit geöffnetem Punkt Bot-Token ändern, dem Feld für den neuen Token und markiertem Button Bot-Token ändern](@site/docs/assets/scnx/guilds/bots/change-token-de.png)

Nimm einen neuen Token derselben Applikation. SCNX schaltet die privilegierten Intents beim Einrichten eines Bots ein, nicht beim Ändern des Tokens. Gibst du den Token einer anderen Applikation ein, schalte für sie **Presence Intent**, **Server Members Intent** und **Message Content Intent** selbst im Discord Developer Portal ein (Seite "Bot"), starte deinen Bot neu und lade die neue Applikation auf deinen Server ein.

Falls dein Bot danach nicht mehr Funktionieren sollte, befolge bitte die [Anleitung zur Fehlerbehebung](#troubleshooting).

**„Dein Bot-Token wurde geändert, aber der Neustart ist fehlgeschlagen":** Der neue Token ist gespeichert. Gib ihn nicht erneut ein, sondern starte deinen Bot manuell neu.

## Wie lösche ich meinen Bot? {#delete-bot}

Ein Bot kann nur einmal alle 48 Stunden gelöscht werden.

:::danger

Wenn du deinen Bot löschst, wird dies nicht nur für immer die Bot Konfiguration löschen, sondern wird auch alle Daten löschen (wie Level von Nutzern oder Ticket-Daten).

:::

:::caution

- Nur der Server-Owner und [Co-Owner](/docs/scnx/guilds/trusted-admins#permissions) können den Bot löschen.
- Löschen des Bots wird höchstwahrscheinlich **keine Probleme lösen**. Bitte nutze die [Anleitung zur Fehlerbehebung](#troubleshooting), um Fehler zu diagnostizieren und zu beheben.
- Wenn du den Nutzernamen oder das Profilbild deines Bots ändern willst, folge [dieser Anleitung](#change-profile).

:::

Es tut uns leid, dass du SCNX verlassen willst - wenn du Probleme mit SCNX hast, [helfen wir dir gerne](https://scnx.app/de/help) auf unserem [Discord](https://scootk.it/dc).

Um deinen Bot (für immer) zu löschen, folge dieser Anleitung:

1. Öffne das [Modmail-](https://scnx.app/de/glink?page=modmail/manage)
   oder das [eigene Bot-](https://scnx.app/de/glink?page=bot/manage) Dashboard.
2. Als Nächstes, klicke auf "Mehr Optionen" in dem Bot-Status-Panel.
3. Wähle "Bot löschen" aus.
4. Falls gefragt, klicke auf "Mit Discord bestätigen". Du wirst ab- und wieder angemeldet, damit klar ist, dass du noch Zugriff auf den Server hast.
5. Wähle optional einen Grund, gib zur Bestätigung den Namen deines Servers ein und klicke auf "Anfrage zum Löschen des Bots einleiten". Hat dein Server [Backups](/docs/scnx/guilds/backups), die nur dieser Bot öffnen kann, warnt dich das Fenster. Exportiere sie vorher, wenn du sie behalten willst.
6. Eine Fortschrittsseite zeigt die Löschung. Sie läuft im Hintergrund, du musst die Seite nicht offen lassen.

### Kündigt das Löschen des Bots mein Abo? {#delete-bot-subscription}

Nein. Pläne hängen an deinem Server, nicht am Bot. Dein Abo läuft also weiter und wird weiter abgebucht. Willst du nicht mehr zahlen, [kündige das Abo](/docs/scnx/account-and-billing/faq#manage-subscription) auf deiner [Zahlungsseite](https://scnx.app/de/user/payments).

### Werden meine Daten gelöscht, wenn ich den Bot vom Server kicke? {#kick-bot}

Nein. Mit dem Kick ist der Bot nur aus Discord raus. Konfiguration und gespeicherte Daten bleiben, und das Dashboard meldet "Dein Bot wurde von deinem Server entfernt", bis du ihn wieder einlädst. Zum Löschen der Daten löschst du den Bot wie oben beschrieben oder [entfernst deinen Server aus SCNX](/docs/scnx/guilds/faq#deletion). Weder der Kick noch das Löschen des Bots kündigt ein Abo.
